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
              ServicesContext.tsx (DI seam so tests inject a deterministic API)
  store/      MyListContext.tsx — My List state + AsyncStorage persistence
  navigation/ RootNavigator.tsx — native stack (Home → Details, MyList)
  components/ MovieCard, Rail, FocusButton, Skeleton, StateViews
  screens/    HomeScreen, DetailsScreen, MyListScreen
__tests__/    behavior-focused suite (22 tests)
```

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

My List lives in a context backed by AsyncStorage. It hydrates on launch,
persists on every change, never lets the pre-hydration empty state clobber a
saved list, and survives corrupt storage by starting fresh. Restart the app;
the list is still there.

## Movie previews

Each detail screen has a **Show Movie Preview** link. Pressing it resolves
the title's real trailer through the **KinoCheck API**
(`/movies?imdb_id=…`, trying English then German — KinoCheck's catalog is
strongest in German). Every fixture movie carries its IMDb id (sourced
from Wikidata) as the lookup key.

KinoCheck trailers are YouTube-hosted, so playback is platform-aware:

- **Web** embeds the resolved YouTube trailer fullscreen — verified live
  (the real No Time to Die trailer plays).
- **TV OSes ship no web view** (tvOS has none at all), so native builds
  play the bundled H.264 clip via
  [react-native-video](https://github.com/TheWidlarzGroup/react-native-video)
  (v6, tvOS/Android TV support) — as does any miss or lookup failure, so
  the preview never dead-ends. The player has a buffering overlay, an
  error state with retry, auto-close on end, and an on-screen **Back**
  button (hardware Menu/Back works too).

API notes (`src/api/trailers.ts`): native builds send the documented
`X-Api-Key`/`X-Api-Host` headers; browser builds omit them because
KinoCheck's CORS preflight rejects those header names — the keyless free
tier serves the same data. Every resolution step is logged, so the debug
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

`npm test` — 22 tests across 5 suites, covering the behavior that matters:

- **catalog service:** rail order/content, complete display metadata, honors
  simulated latency (fake timers), retryable failures, unknown-id rejection,
  immutability of the fixture "database".
- **My List store:** hydration, toggle semantics and ordering, persistence
  across a simulated restart, corrupt-storage recovery, no pre-hydration
  overwrite.
- **Home screen:** skeleton → three rails, hero rendering, poster → Details
  navigation, header → My List navigation, error → retry → recovery.
- **Details screen:** skeleton → artwork/description/metadata, add/remove
  from My List with persisted side effects, error state for unknown ids.
- **My List screen:** empty state with escape hatch, restored titles from
  storage, navigation into Details.

## Content note

Poster artwork and synopses are sourced from Wikipedia and are used here as
demo fixture data only.
