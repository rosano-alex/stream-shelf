# Claude prompts used to build this history

Nine prompts, given to Claude in sequence, produced the 16 work commits in
this repo's history. Those commits are grouped across **8 feature branches**,
each merged into `main` with a `--no-ff` merge commit — so `git log --graph`
shows the branch topology rather than one flat line.

Each entry below shows the prompt (as given, lightly condensed where a
prompt spanned several follow-up messages in the same exchange), the branch
it landed on, and the commit(s) it produced.

> **Note on commit 1:** `045d35f` ("Wire up the real HTTP-backed catalog
> client") predates this prompt list — that work (adding `httpCatalog.ts`
> and pointing `ServicesContext` at it instead of the in-process simulated
> catalog) was already done before the tracked session began. It's included
> in the commit history because it's real, necessary groundwork for
> everything that follows, but there's no prompt to show for it — showing
> one here would mean inventing a quote that doesn't exist.

## Branch overview

| # | Branch | Commits | Merged |
|---|--------|---------|--------|
| 1 | `feature/http-catalog` | 1 | 17:20 |
| 2 | `feature/tanstack-query` | 2 | 17:58 |
| 3 | `feature/debug-panel-polish` | 1 | 18:12 |
| 4 | `refactor/test-only-catalog` | 2 | 18:47 |
| 5 | `refactor/functional-logging` | 1 | 19:07 |
| 6 | `refactor/file-organization` | 3 | 20:03 |
| 7 | `refactor/drop-trailer-lookup` | 1 | 20:20 |
| 8 | `chore/cleanup-and-docs` | 5 | 21:43 |

---

### 1. Migrate to TanStack Query
**Branch:** `feature/tanstack-query`

> "update all rest calls to use tanstack query"

Installed `@tanstack/react-query`, added a `QueryClient` and query hooks,
and migrated `HomeScreen`/`DetailsScreen` off manual `useState`/`useEffect`
fetching.

- `a5f5a83` Add TanStack Query for server-state data fetching
- `764574f` Migrate Home and Details screens to TanStack Query

### 2. Shrink and soften the debug panel
**Branch:** `feature/debug-panel-polish`

> "Modify the debug panel: Make it 40% smaller. Make the background 70%
> translucent."

- `9322c66` Shrink and soften the hidden debug panel

### 3. Clean up unused code and move test-only code out of `src/`
**Branch:** `refactor/test-only-catalog`

> "search the codebase for any unused code and remove it. double check
> everything works." ... "The app should only use live data from the AWS
> service we created." ... "Move fixtures.ts and catalog.ts to the test
> folder"

Found and removed a dead runtime singleton, confirmed the app already only
talks to the real AWS-hosted catalog, then moved the in-process simulated
catalog and its fixture data into `__tests__/` since they're test-only —
extracting the shared `CatalogError`/`NotFoundError`/`CatalogService`
contract into `api/types.ts` along the way, since the real `httpCatalog`
implements it too.

- `7aad5b5` Remove the dead simulated-catalog singleton export
- `33a2b84` Move the simulated catalog and fixtures into the test suite

### 4. Convert classes to functional style
**Branch:** `refactor/functional-logging`

> "implement functional programing in all the code"

Converted the two remaining stateful classes (`Logger`, `PerfMonitor`) to
`createLogger()`/`createPerfMonitor()` factory functions, matching the
`create*()` pattern already used everywhere else in the app.

- `876714d` Convert Logger and PerfMonitor from classes to factory functions

### 5. Break the codebase into smaller files
**Branch:** `refactor/file-organization`

> "Lets Make files as small as possible. This helps tremendously with
> debugging. Dig hard thru the code base and find creative ways to break
> apart into smaller files"

Split every file with more than one clear responsibility into a folder with
a barrel `index.ts`: `api/types.ts`, `logging/logger.ts`,
`logging/performance.ts`, the trailer module, `components/Skeleton.tsx`,
`components/StateViews.tsx`, `debug/DebugPanel.tsx`, `screens/HomeScreen.tsx`,
`screens/DetailsScreen.tsx`, `api/queries.ts`, `debug/sequenceDetector.ts`.

- `fc8041e` Split api/types.ts and the logging modules into per-concern files
- `6c2966c` Split trailers, Skeleton, StateViews, and the debug panel into per-component files
- `ebeecf7` Split Home and Details screens into per-concern files

### 6. Remove the third-party trailer lookup
**Branch:** `refactor/drop-trailer-lookup`

> "Double check the entire app for error and fix all of them. Also, why do
> i still see [provider] references?"
>
> *(provider name redacted)*

Traced the third-party preview lookup back to before `stream-shelf-server`
hosted real trailers in S3 — `movie.previewUrl` is now the actual trailer,
so the lookup (and its own "fallback" to that same URL) was dead weight
making an unnecessary external network call. Removed the whole
trailer-resolution layer, plus two other stale comments/copy found in the
same pass.

- `08f83a8` Replace the preview service trailer lookup with the catalog's own previewUrl

### 7. Extract every interface into its own file
**Branch:** `chore/cleanup-and-docs`

> "Break out all interfaces into seperate files" ... "consolidate when
> possible"

- `2c1a84c` Break out component and module interfaces into their own files

### 8. Remove three test suites
**Branch:** `chore/cleanup-and-docs`

> "remove debug panel related tests" ... "also remove logger related tests"
> ... "remove sequence detector test"

- `189a40d` Remove the debug panel test suite
- `8672bcf` Remove the logger test suite
- `3c586f0` Remove the sequence detector test suite

### 9. Rewrite the README
**Branch:** `chore/cleanup-and-docs`

> "recreate the readme to reflect all these changes. include info on how to
> run this in the simulator and emulator. also include info on how to run
> this on actual TV's"

- `ec59000` Rewrite the README for the current architecture
