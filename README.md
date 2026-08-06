# Stream Shelf

A 10-foot streaming-style app for **tvOS and Android TV**, built with
[react-native-tvos](https://github.com/react-native-tvos/react-native-tvos),
**Expo**, **TypeScript**, and
[react-native-unistyles](https://github.com/jpudysz/react-native-unistyles).

Three content rails — **Marvel Movies**, **James Bond Movies**, and
**Harry Potter Movies** — a detail screen with artwork and metadata, and a
persistent **My List**, all fully operable with a TV remote / D-pad.

## Running it

```bash
npm install --legacy-peer-deps

# Apple TV (requires Xcode with the tvOS platform installed)
export EXPO_TV=1
npm run prebuild:tv
npm run ios

# Android TV (requires an Android TV emulator or device)
export EXPO_TV=1
npm run prebuild:tv
npm run android

# Quick UI preview in a browser (no TV toolchain needed)
npm run web

# Tests / typecheck
npm test
npm run typecheck
```

> `--legacy-peer-deps` is needed because `react-native` is aliased to
> `react-native-tvos`, which npm's strict peer resolution doesn't understand.

## Why Expo (and how it coexists with react-native-tvos)

The brief asked for both Expo **and** react-native-tvos. That combination is
first-class today: the project is based on Expo's official `with-tv` example,
where `react-native` is aliased to `npm:react-native-tvos` and the
`@react-native-tvos/config-tv` config plugin rewrites the native projects for
TV (tvOS deployment target, Android leanback launcher intent, TV banners) at
`expo prebuild` time. Expo brings versioned upgrades, config plugins instead
of hand-edited native projects, and a web target that makes UI iteration fast
— while the runtime is still the real react-native-tvos fork with its TV focus
engine.

## Architecture

```
src/
  api/        fixtures.ts (catalog data) · catalog.ts (simulated remote API)
              trailers.ts (KinoCheck lookup) · ServicesContext.tsx (DI seam)
  store/      myListStore.ts, debugStore.ts — Zustand stores (see below)
  logging/    logger.ts, performance.ts — Zustand-vanilla-backed singletons
  navigation/ RootNavigator.tsx — native stack (Home → Details, MyList, Preview)
  components/ MovieCard, Rail, FocusButton, Skeleton, StateViews
  screens/    HomeScreen, DetailsScreen, MyListScreen, PreviewScreen
__tests__/    behavior-focused suite (60 tests across 12 suites)
```

### State management (Zustand)

[Zustand](https://github.com/pmndrs/zustand) holds every piece of state that
is genuinely shared/global across the app; one-shot per-screen data fetches
(Home's rails, a Details movie load, the Preview player's buffering state)
stay as local `useState` — they're owned by a single screen with retry
semantics tied to its own lifecycle, and reaching for a global store there
would just add indirection. The API-client dependency injection
(`ServicesContext.tsx`) also stays as React Context, since it's providing
swappable service *instances* for testability, not reactive state.

- **`store/myListStore.ts`** — the My List store itself (see Persistence
  below), built with `persist` + `createJSONStorage(() => AsyncStorage)`.
  Exported as a `createMyListStore()` factory (the app uses one singleton
  instance) so tests can spin up a second, independent instance reading the
  same storage key — the faithful way to simulate an app restart, since
  resetting the live singleton's state would itself write through the very
  persistence it's trying to verify.
- **`store/debugStore.ts`** — the hidden diagnostics panel's visibility and
  active tab. Previously local component state passed down as props from
  `AppRoot`; as a store, the remote-sequence trigger and the panel's own
  Close button can both drive it directly, with no prop drilling.
- **`logging/logger.ts`** and **`logging/performance.ts`** — the `Logger`
  and `PerfMonitor` classes keep their exact original public API (so no
  other call site changed), but now hold their state in a `zustand/vanilla`
  store internally. Each instance gets its own independent store (via
  `getStore()`), which is what preserves per-test isolation for the many
  places that construct a fresh `Logger`/`PerfMonitor` for deterministic
  tests. The debug panel binds to them with `useStore(log.getStore(), …)`
  instead of the manual `useEffect` + `subscribe` + `setState` dance a
  hand-rolled pub/sub would otherwise need.

### Data source

`catalog.ts` is a **realistic simulated API**: every request resolves after a
randomized 450–1200 ms latency and ~15 % of requests fail with a retryable
`CatalogError`. Latency, failure rate, and the randomness source are all
injectable, so tests run the exact same code path deterministically. The
fixture catalog (27 films) was generated from Wikipedia — poster artwork and
synopses included — so the UI renders real content, not lorem ipsum.

### Loading / error / empty experiences

- **Loading:** pulsing skeleton layouts that mirror the final content shape
  (hero + three rails on Home, poster + text block on Details).
- **Error:** full-screen error state with a focused **Try Again** button —
  you will genuinely see it ~15 % of the time; retry re-requests.
- **Empty:** My List explains itself and offers a focusable **Browse Movies**
  action.

### TV navigation

Everything interactive is a `Pressable` with `onFocus`/`onBlur` handlers, so
the native TV focus engine (tvOS focus engine / Android TV D-pad) drives it
directly. The focused element scales up with a spring and gets a bright focus
ring — on a TV, focus *is* the cursor, so feedback is deliberately loud.
`hasTVPreferredFocus` seeds initial focus (first poster on Home, the My List
toggle on Details). Rails render all their items so the focus engine always
has a reachable target, and focusing any poster updates the Home hero panel.
The native stack keeps the platform back behavior (Menu button on the Siri
remote, Back on Android TV).

### Styling

Unistyles v3 provides a typed, single-source theme (`src/unistyles.ts`):
color tokens tuned for a dim living room, a spacing scale, typography presets,
and TV-size breakpoints. Component styles are colocated via
`StyleSheet.create((theme) => …)` with dynamic style functions for focus
states — no inline style soup, no theme prop drilling.

### Persistence

My List is a Zustand store (`store/myListStore.ts`) persisted to
AsyncStorage via Zustand's `persist` middleware. Hydration is
`skipHydration`-deferred and triggered explicitly by `AppRoot` on startup
(rather than automatically on import), so app launch — and tests — control
exactly when the async storage read happens. It survives corrupt storage by
starting fresh (`onRehydrateStorage` always resolves the hydrated flag, even
on a parse failure). Restart the app; the list is still there.

## Movie previews

Each detail screen has a **Show Movie Preview** link. Pressing it resolves
the title's own preview clip from the **preview catalog service**
(`previews.streamshelf.local/search?term=<title>`, no key required, CORS-open),
matched strictly on title and release year (±1) so, e.g., the 1967 spoof
*Casino Royale* never gets picked for the 2006 Bond film. Preview clips
are direct MP4/M4V streams on the preview CDN, so they play natively through
[react-native-video](https://github.com/TheWidlarzGroup/react-native-video)
(v6, tvOS/Android TV support) — no YouTube-embed workaround needed. When a
movie has no preview match or the lookup fails, the bundled fallback clip
(each movie's `previewUrl`) plays instead, so the button never dead-ends.

The player has a buffering overlay, an error state with retry, auto-close
on end, and an on-screen **Back** button (hardware Menu/Back works too).
Every resolution step is logged (`src/api/trailers.ts`), so the debug
panel shows exactly which path a preview took.

## Hidden debug panel

Press **stop · stop · play · play** on the remote to open the Diagnostics
overlay (the Siri remote has no stop button, so on tvOS press play/pause
four times; on web dev builds the `S` and `P` keys stand in). It has three
tabs and a **Close** button, all remote-navigable:

- **Logs** — the logging framework's ring buffer, live, newest first, with
  `HH:MM:SS.mmm` timestamps, color-coded levels, and subsystem tags. The app
  logs the important events: startup, screen changes, catalog request
  lifecycle, and My List changes.
- **Network** — just the network errors (failed catalog requests).
- **Performance** — live metrics: uptime, JS frame rate (current / 60 s
  average / minimum) sampled via `requestAnimationFrame`, and catalog request
  stats (total, failure rate, average and last latency).

The logging framework itself (`src/logging/logger.ts`) is a small structured
logger: leveled + tagged + timestamped entries in a ring buffer with a
subscription API, mirrored to the console in dev builds.

## Tests

`npm test` — 60 tests across 12 suites, covering the behavior that matters:

- **catalog service:** rail order/content, complete display metadata, honors
  simulated latency (fake timers), retryable failures, unknown-id rejection,
  immutability of the fixture "database".
- **My List store:** hydration only after explicit `rehydrate()`, toggle
  semantics and ordering, persistence restored in a fresh store instance
  (simulated restart), corrupt-storage recovery.
- **debug store / logger / perf monitor:** panel visibility and tab
  switching, ring-buffer trimming and subscriptions, FPS sampling and
  request-stat aggregation.
- **Home screen:** skeleton → three rails, hero rendering, poster → Details
  navigation, header → My List navigation, error → retry → recovery.
- **Details screen:** skeleton → artwork/description/metadata, add/remove
  from My List with persisted side effects, preview resolution, error state
  for unknown ids.
- **My List screen:** empty state with escape hatch, restored titles from
  the store, navigation into Details.
- **Preview screen:** fullscreen playback, Back button, auto-close on end,
  error/retry.

## Content note

Poster artwork and synopses are sourced from Wikipedia and are used here as
demo fixture data only.
