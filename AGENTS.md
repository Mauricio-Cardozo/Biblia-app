# Iglesia Digital — Project Guide

## Commands

```bash
# Dev (workdir: AppMovil/)
npm start                   # expo start
npm run android             # expo start --android
npm run ios                 # expo start --ios
npm run web                 # expo start --web
npm run lint                # expo lint (flat config, eslint-config-expo)
npx expo start -c           # clear Metro cache + start
```

No tsc/typecheck command available — `npm run lint` is the only static check.

## Agent Workflow (applies to every AI agent)

This file is the single source of truth for any AI agent working on the repo (Claude Code loads it through `CLAUDE.md`, which only imports it). Update project knowledge here, not in tool-specific files.

- **Lint after every edit**: after changing any `.ts/.tsx/.js/.jsx` file under `AppMovil/`, run `npx eslint --max-warnings=0 <file>` from `AppMovil/` (or `npm run lint` for the whole project) and fix every error and warning before continuing. The baseline is 0 errors, 0 warnings. Claude Code does this automatically via a hook (`.claude/hooks/lint.sh`); other agents must run it manually.
- **Tests**: run `npm test` from `AppMovil/` before finishing a change that touches `db/`, `data/`, `utils/` or `hooks/`.
- **Don't hand-edit binary assets**: `AppMovil/assets/iglesia_digital.db` is only changed through migrations in `db/init.ts` or the scrapers in `archive/`.
- **Git Flow**: never commit directly to `main` or `develop`. New work goes in `feature/<short-description>` (or `bugfix/<short-description>`) branched from `develop`; releases use `release/X.Y.Z`, urgent fixes `hotfix/X.Y.Z` from `main`. Branch names are lowercase with hyphens. ⚠️ `develop` does not exist yet — ask the owner before creating it.
- **Conventional Commits**: `<type>(<scope>): <description>` with types `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Imperative, lowercase, no trailing period, ≤72 chars. One logical change per commit. PR titles use the same format.
- **No AI attribution**: no `Co-Authored-By`, "Generated with…" lines, signatures or comments mentioning an AI in commits, PRs, code or docs.

## Architecture

- **Entrypoint**: `expo-router/entry` (in `package.json` `main` field). Routes in `app/`.
- **Stack**: Expo SDK 56 / RN 0.85.3 / TS 5.9 / Fabric (`newArchEnabled: true`) / React Compiler (`experiments.reactCompiler: true`) / `edgeToEdgeEnabled` on Android.
- **Routing**: expo-router 6 file-based. `app/_layout.tsx` = root layout (SQLiteProvider + FontSizeProvider + Stack). `app/(tabs)/_layout.tsx` = JS tab navigator (Liturgia/Home, Biblia, Calendario, Oración). Routes inside `(tabs)` get the tab bar; routes outside (`evangelio.tsx`, `rosario/`, `oraciones/`, `devociones/`, `favoritos.tsx`, `test.tsx`, `santo/[id].tsx`) don't. La UI de Catecismo (YOUCAT/CIC) y Misal fue removida (tema ABM).
- **DB**: Single `iglesia_digital.db` shipped in `AppMovil/assets/`, copied via `SQLiteProvider databaseName assetSource` with `useSuspense`. `metro.config.js` adds `db` to `assetExts` so Metro resolves `.db` files.
- **DB Migrations**: `db/init.ts` uses `PRAGMA user_version` (latest: v11). V1 drops old FTS triggers. V2 (no-op, YOUCAT dropped in v4). V3 creates `novenas` + `novena_dias`. V4 creates `lecturas`. V5 creates misal tables. V6 creates `santos`. V7 creates `misal_santos`. V8 creates `youcat`. V9 creates `misal_guia`. V10 adds `segunda_lectura_ref`/`segunda_lectura` to `lecturas`. V11 creates `biblia_navarra`. FTS creation on every launch if missing.
- **DB module**: Split into domain files in `db/` — `biblia.ts`, `catecismo.ts`, `lecturas.ts`, `misal.ts`, `santos.ts` + barrel `db.ts`. Each exports domain-specific query functions.
- **DB API** (v16 `expo-sqlite`): `db.getAllAsync<T>`, `db.getFirstAsync<T>`, `db.runAsync`. FTS5 join: `JOIN table_fts f ON source.rowid = f.rowid WHERE table_fts MATCH ? ORDER BY f.rank` (⚠️ use `rowid`, NOT `id`). `GROUP BY ... ORDER BY MIN(id)` for dedup. `forceReCopy()` in `db/init.ts` uses `expo-file-system` File/Paths API (NOT raw `documentDirectory` strings). `getMisalPropioPorSemana()` matches liturgical day to misal_propio by season + week number + isSunday.
- **DB queries**: `hooks/use-db-query.ts` provides `useDbQuery<T>(fn, deps)` — wraps async DB calls with loading/error state. Used by 7 screens.
- **DB tests**: `db/test-utils.ts` — sql.js adapter for in-memory testing. `__tests__/db.test.ts` — 20 integration tests (Biblia, YOUCAT, Lecturas, Misal, Santos).
- **Error handling**: Zero `catch(e: any)`. All catches use `instanceof Error`.
- **Color palette**: `import { C } from '@/constants/theme'`. `C.*` = Navy/Gold (`#0D1B2A` / `#C9A84C`) — use for all UI. `Fonts` and `Colors` were removed (no theme toggle, fixed palette).
- **Icons**: Dual-platform files. `components/ui/icon-symbol.ios.tsx` (SF Symbols via `expo-symbols`), `components/ui/icon-symbol.tsx` (MaterialIcons fallback for Android/web). Both export `IconSymbol({ name, size, color })`. SF→Material mapping dict in `icon-symbol.tsx`.
- **State**: No state management lib. `useState`/`useCallback` + `useSQLiteContext()` for DB access. FontSizeContext for global UI state. Bible version is a local state in `biblia.tsx` persisted to AsyncStorage (`biblia_version`), no context needed.
- **TS path alias**: `@/` → `AppMovil/` (e.g. `@/db/db`, `@/constants/theme`).
- **Haptics**: `process.env.EXPO_OS === 'ios'` check (not `Platform.OS`) in `haptic-tab.tsx`.

## Coding Conventions

These reflect actual codebase patterns, not aspirational rules:

- Lists → `FlashList` from `@shopify/flash-list`. `ScrollView` is used for page layouts (Home, Rosario, Oraciones), not for data lists.
- `TouchableOpacity` is the default pressable component used throughout. `Pressable` is not used. `HapticTab` wraps `PlatformPressable` for tab bar buttons.
- `SafeAreaView` is used sparingly (`biblia.tsx`), but `useSafeAreaInsets()` on a plain `View` is more common.
- Images → `expo-image` (not RN `Image`).
- Platform padding: `Platform.OS === "android"` checks in headers for status bar insets.
- SQL fetch patterns: `useCallback` wrappers around async DB functions, called from `useEffect` or inline handlers. Loading/error states managed per-component. For simple queries, `useDbQuery` hook from `hooks/use-db-query.ts` wraps this pattern automatically.
- Error handling: All async DB calls have explicit `.catch()` with `instanceof Error` checks. Zero `catch(e: any)` in the codebase.

## DB Schema (condensed)

| Table | Purpose | Key columns |
|-------|---------|-------------|
| `biblia_pueblo_dios` | Bible verses (Pueblo de Dios) | `id`, `libro`, `capitulo`, `versiculo`, `texto`, `testamento` |
| `biblia_navarra` | Bible verses (Biblia Navarra, EWTN) | `id`, `libro`, `capitulo`, `versiculo`, `texto`, `testamento` |
| `youcat` | YOUCAT | `id`, `parte_id`, `parte`, `seccion`, `capitulo`, `pregunta`, `respuesta`, `comentario` |
| `lecturas` | Daily readings | `fecha` (UNIQUE), `titulo_misa`, `primera_lectura_ref`, `primera_lectura`, `segunda_lectura_ref`, `segunda_lectura`, `salmo`, `aleluia`, `evangelio_ref`, `evangelio`, `comentario_papal`, `url` |
| `misal_propio` | Proper of Time | `id`, `temporada`, `temporada_label`, `dia`, `colecta`, `oracion_ofrendas`, `postcomunion`, `prefacio`, `antifona_entrada`, `antifona_comunion` |
| `misal_ordinario` | Ordinary of Mass | `id`, `seccion`, `subseccion`, `rol`, `texto`, `orden` |
| `misal_prefacios` | Prefaces | `id`, `titulo`, `texto` |
| `misal_plegarias` | Eucharistic Prayers | `id`, `nombre`, `texto` |
| `misal_santos` | Saint Mass Propers | `id`, `mes`, `dia`, `nombre`, `titulo`, `rango`, `colecta`, `oracion_ofrendas`, `postcomunion`, `prefacio`, `antifona_entrada`, `antifona_comunion` |
| `santos` | Saint biographies | `id`, `mes`, `dia`, `nombre`, `titulo`, `biografia` |
| `novenas` | Novenas list | `id`, `titulo`, `url` |
| `novena_dias` | Novena day prayers | `id`, `novena_id`, `dia`, `titulo`, `texto` |

## Notable Gaps & Known Issues

### Bugs
- ~~`data/prayers.ts` — `T.letanias` uses literal `\n`~~ ✅ fixed
- ~~`app/favoritos.tsx` — navigation to `/evangelio` doesn't pass `?fecha=YYYY-MM-DD`~~ ✅ fixed
- ~~`misal/ordinario/[id].tsx`, `misal/prefacios/[id].tsx`, `misal/plegarias/[id].tsx` — `find()` client-side~~ ✅ fixed
- ~~`app/_layout.tsx` — hardcoded `"#D4AF37"`~~ ✅ fixed
- ~~`evangelio.tsx` — `catch` uses `any` type~~ ✅ fixed
- ~~`misal/ordinario/[id].tsx`, `misal/plegarias/[id].tsx`, `misal/prefacios/[id].tsx` — `R`/`S` imports missing~~ ✅ fixed
- ~~**`app/evangelio.tsx`** — header cut off (rightSlot too wide)~~ ✅ fixed (removed FontSizeControl + calendar button)
- ~~**`app/misal/hoy.tsx`** — tappings season navigates to Propio list instead of drilling in~~ ✅ fixed (passes `temporada` param, auto-selects)
- ~~**`db/init.ts` + `app/evangelio.tsx`** — missing `segunda_lectura` and `comentario_papal`~~ ✅ fixed (migration v10, scraper, UI)
- ~~**`db/biblia.ts`** — FTS5 search returns empty silently~~ ✅ fixed (LIKE fallback added)
- ~~**`app/oraciones/[id].tsx`** — prayers rendered as one block (no section breaks)~~ ✅ fixed (split by `\n\n`)
- ~~**`app/oraciones/novena/[id].tsx`** — some novena texts cut/garbled~~ ✅ fixed (split by paragraphs, clean titles)
- ~~**`components/prayer-runner.tsx`** — bottom area too small~~ ✅ fixed (increased paddingBottom)
- ~~**`app/(tabs)/calendario.tsx`** — saints section hidden when empty; fechas sin lectura no cargan santos~~ ✅ fixed (always show saints section)
- ~~**`app/misal/guia/index.tsx`** — `misal_guia` table empty (no data seeded)~~ ✅ fixed (show empty state message)
- ~~**`SECCIONES_MISAL.busqueda`** — search unnecessary for small dataset~~ ✅ removed

### Dead Code
- ~~`app/modal.tsx`~~ ✅ removed
- ~~`components/ui/collapsible.tsx`~~ ✅ removed
- ~~`db/init.ts` — `hasColumn` function~~ ✅ removed
- ~~`hooks/use-color-scheme.ts`, `hooks/use-color-scheme.web.ts`, `hooks/use-theme-color.ts`~~ ✅ removed (no consumers)
- ~~`assets/images/react-logo*`, `assets/images/partial-react-logo.png`, `assets/screenshots/`~~ ✅ removed (template/legacy)
- ~~`constants/theme.ts` — `Colors`, `Fonts` exports~~ ✅ removed (app has fixed palette)
- ~~`types/index.ts` — `CICSearchResult`, `FTS5Query`~~ ✅ removed (unused)
- ~~`db/db.ts` — `getMisalOrdinario` export~~ ✅ removed (unused)
- ~~`db/init.ts` — `areFTSReady`, `logTables` exports~~ ✅ removed (internal only)
- ~~`data/notifications.ts` — 4-line stub~~ ✅ removed
- ~~`db/misal.ts:92-141` — `searchMisal` + `MisalSearchResult`~~ ✅ removed (no consumers)
- ~~`scripts/reset-project.js` — Expo init template scaffolding~~ ✅ removed
- ~~`components/themed-view.tsx` — dead wrapper~~ ✅ removed (replaced with `<View>`)
- ~~`assets/iglesia_digital.db-shm`, `assets/iglesia_digital.db-wal` — WAL artifacts~~ ✅ gitignored

### Design System
- ~~**Spacing/radius tokens** — `constants/spacing.ts` (S.*) y `constants/radius.ts` (R.*) creados y refactorizados en ~30 archivos (Home, Biblia, Catecismo, Misal, Oración, componentes).~~ ✅ sin valores numéricos remanentes.
- ~~**`themed-text.tsx` simplified** — `type` prop (5 variants), `lightColor`/`darkColor` props, `useThemeColor` dependency, y hardcoded `#0a7ea4` link color removed.~~ ✅ ya es un wrapper simple de `<Text>` con color C.text.
- ~~**`themed-view.tsx` simplified**~~ ✅ removed (replaced with `<View>` in biblia.tsx, catecismo.tsx)
- ~~**Header pattern duplicated** — `borderBottomWidth: 1, borderBottomColor: C.goldDim, backgroundColor: C.navyMid` repeated across 10+ screens instead of using `ScreenHeader`.~~ ✅ solo queda en `screen-header.tsx` (reutilizable).

### Architecture
- ~~**`formatoFecha` / `hoy()` duplicated**~~ ✅ extracted to `utils/date.ts`
- ~~**`BibliaVersionContext` — multi-version infra for 1 version**~~ ✅ simplified (removed `setVersion`, `versiones` array, version picker UI)
- ~~**Season emoji map + season/day detection helpers**~~ ✅ extracted to `utils/seasons.ts`
- ~~**Reading section layout duplicated**~~ ✅ extracted to `components/reading-section.tsx`
- ~~**`getLecturaDelDia` misplaced**~~ ✅ moved to `// LECTURAS` block
- ~~**`Lectura` type incomplete**~~ ✅ completed (`comentario_papal`, `segunda_lectura`, `url`, `creado_en`)
- ~~**Missing `.catch()` on DB calls**~~ ✅ added to all 8 affected screens
- ~~**`db/init.ts`** — version gap (v2 no-op skipped without comment)~~ ✅ comentario agregado.

### Scrapers (`archive/`)
- 7 Python scrapers: `scraper_youcat.py`, `popular_cic.py`, `scraper_cic.py`, `scraper_vaticano.py` (writes directly to AppMovil/assets/iglesia_digital.db), `scraper_misal.py`, `scraper_novenas.py`, `scraper_oraciones_vatican.py`.
- `scraper_novenas.py` requires explicit `--db` flag (no default guardrail).
- `scraper_msantos.py` parses `Msantos3.{01-12}.htm` from curas.com.ar → `misal_santos` table. 207 entries, 200 with colecta, 43 with prefacio.
- `scraper_oraciones_vatican.py` outputs to stdout only (not integrated with DB).
- `scraper_cic.py`/`scraper_misal.py` require `pdfplumber` (documented).
- `youcat.pdf` + `catecismoDeLaIglesia.pdf` are source PDFs for scrapers — keep.
- `misal_pdfs/` contains 17 source PDFs for `scraper_misal.py`.
- `biblia_pueblo_dios.db` is the pre-scraper legacy Bible DB — keep for reference.
- All pipeline artifacts (10+ files targeting intermediate DBs, youcat files) deleted.

### Tests
```bash
npm test                    # jest (49 tests, 6 suites)
npm run lint                # 0 errors, 0 warnings
```
- **Setup**: Jest + ts-jest, `jest.config.js` + `tsconfig.test.json` (extends base, adds `"types": ["jest"]`).
- **`__tests__/db.test.ts`** — 23 integration tests with sql.js in-memory DB: Biblia (4), Biblia Navarra (3), YOUCAT (3), Lecturas (2), Misal (8), Santos (3).
- **`__tests__/seasons.test.ts`** — `romanToInt`, `detectSeason`, `parseWeekNumber`, `isSunday` (12 tests).
- **`__tests__/date.test.ts`** — `formatoFecha`, `fechaActualLarga`, `hoy` (3 tests).
- **`__tests__/streaks.test.ts`** — `calcularRacha`, `obtenerStats` with mocked AsyncStorage (4 tests).
- **`__tests__/favoritos.test.ts`** — `addFavorito`, `removeFavorito`, `isFavorito`, `getFavoritos` with mocked AsyncStorage (4 tests).
- **`__tests__/use-db-query.test.tsx`** — `useDbQuery` hook rendered with `@testing-library/react` + mocked `expo-sqlite` (3 tests).
- **Mock pattern**: Inline `jest.mock` with `mockStore` object; `beforeEach` clears store.
- **E2E**: 8 Maestro flows in `maestro/flows/` — `maestro test maestro/flows/` on Android device/emulator.
- DB health: 12 tables (+ FTS), 35,852 Bible verses (Pueblo), 35,617 (Navarra), 109 readings, 526 YOUCAT questions, 157 misal propios, 207 misal santos, 919 santos. FTS5 not pre-built (created on launch).

## Other
- `app/evangelio.tsx` — fully working, accepts `?fecha=YYYY-MM-DD`. Uses `getLecturaDelDia`.
- Streak cards on Home (`🔥 N días`) — real data from `data/streaks.ts` via AsyncStorage (`racha_rosario_ultima`, `racha_coronilla_ultima`). `calcularRacha()` counts consecutive days backwards.
- No pagination on list screens — all data fits in memory.
- **FTS5 en misal**: 4 virtual tables (`misal_propio_fts`, `misal_ordinario_fts`, `misal_prefacios_fts`, `misal_plegarias_fts`) creadas en `ensureFTS()` en `init.ts`. Sin interfaz de búsqueda por ahora — no necesario.
- **Biblia Navarra**: segunda traducción (`biblia_navarra`, scrapeada de EWTN). 73 libros / 35,617 versículos. Selector de versión (pills Pueblo de Dios/Navarra) persistido en AsyncStorage (`biblia_version`). Nota: numeración de Ester (10 cap) y Joel (4 cap) difiere de Pueblo de Dios — canon propio de la traducción, no error.
- Novenas: 18 scraped from `devocionario.com` (single-page format); ~28 more exist on devocionario.com with multi-page or numeric-day format — not yet scraped.
- YOUCAT: 526 preguntas scrapeadas de mscperu.org (4 páginas HTML) via `archive/scraper_youcat.py`. Migración V8 crea `youcat` table. Sin FTS5 (usa LIKE search, ~130 preguntas/parte).
- Lecturas coverage: current data through 2026-09-02 (via Vatican scraper). Run `python3 archive/scraper_vaticano.py` to extend.

## Floating Tab Bar

- `components/ui/floating-tab-bar.tsx` — absolute-positioned bottom bar with SF Symbols (iOS) / MaterialIcons (Android).
- 4 tabs (index/Liturgia, biblia, calendario, oracion). Las secciones Catecismo y Misal fueron removidas.
- **Scroll-to-hide**: On scroll > 50px down, the bar slides down out of view via `translateY`. On scroll up, it reappears.
- Scroll position shared across screens via `utils/scroll-state.ts` (module-level `Animated.Value`). Each screen writes to it via `Animated.event` or `tabBarScrollY.setValue()`.
- ⚠️ `Animated.event` with `useNativeDriver: true` returns an object, not a function, on RN 0.85 Fabric. All screens currently use `tabBarScrollY.setValue()` directly to avoid this.

## React Compiler Violations (all resolved)

~~The project had `experiments.reactCompiler: true` in app.json with 27 violations across 3 categories. All fixed:~~
- ~~`Cannot access refs during render` (3 files)~~ ✅ `useMemo`→`useRef`
- ~~`Calling setState() within an effect` (13 screens)~~ ✅ async/await inline or `useDbQuery` hook
- ~~`Cannot call impure function during render` (index.tsx)~~ ✅ module-level constant

Note: These violations were never surfaced by `npm run lint` — `eslint-plugin-react-compiler` is not in the ESLint config. They only appeared during Metro/Babel compilation.

## GitHub Issues

22 issues at https://github.com/Mauricio-Cardozo/Biblia-app/issues (18 closed, 4 open):

### Closed (v1 → v2.0.0)
#1–#3 React Compiler bugs · #4 Lint warnings · #5 ScreenHeader migration · #6 Scrape 28 novenas · #7 CIC metadata · #8 Vatican scraper automation · #9 db/init.ts docs · #10 notifications.ts stub · #11 FTS5 misal · #12 Scrape 28 novenas dup · #13 LICENSE · #14 Accesibilidad · #15 CI · #16 Compartir versículos · #17 README · #18 Export/import AsyncStorage

### Open
| # | Title | Type | Status |
|---|-------|------|--------|
| 19 | ~~delete: código muerto (6 archivos, 1 gitignore)~~ | Chore | ✅ Closed (data/notifications.ts, searchMisal, reset-project.js, themed-view.tsx, db-shm/db-wal gitignore, logTables private) |
| 20 | ~~yagni: abstracciones especulativas (2 hallazgos)~~ | Chore | ✅ Closed (BibliaVersionContext simplified, ThemedView removed) |
| 21 | ~~stdlib: reemplazar código manual (2 hallazgos)~~ | Chore | ✅ Cerrado (no prioritario — código funciona, stdlib no mejora) |
| 22 | ~~shrink: simplificar/achicar (5/6 hallazgos)~~ | Chore | ✅ Cerrado (bible-version ✅, themed-view ✅, font-size min/max ✅, SECCIONES_MISAL ✅, 4 layouts idénticos intencional) |

## Key Components

- **ScreenHeader** (`components/ui/screen-header.tsx`) — reusable header with back button (36px circle), superLabel, title, subtitle, rightSlot.
- **ListItemCard** (`components/ui/list-item-card.tsx`) — card with gold badge, press scale animation (0.97), chevron, subtitle.
- **LibroCard** (`components/ui/libro-card.tsx`) — book card with abbreviation + name, used in Biblia grid.
- **HeroSection** (`components/ui/hero-section.tsx`) — gradient hero card with greeting, season badge (liturgical color), gospel quote, navigation to evangelio. Uses `expo-linear-gradient`.
- **StreakCard** (`components/ui/streak-card.tsx`) — reusable card for rosario/coronilla streaks with count + consecutive days.
- **SantoCard** (`components/ui/santo-card.tsx`) — card for saint of the day with name, title, bio, chevron.
- **Buscador** (`components/ui/buscador.tsx`) — shared search input with clear button and optional right slot (used in Biblia + YOUCAT).
- **PrayerRunner** (`components/prayer-runner.tsx`) — generic component for counted prayers (rosario, coronilla). Accepts `pasos`, `storageKey`, `title`, `onBack`. Has beads display, FadeIn/FadeOut animations, AsyncStorage persistence.
- **FavBtn** (`components/fav-btn.tsx`) — heart toggle for favorites with color dot indicator. Uses `data/favoritos.ts` (AsyncStorage CRUD).
- **FontSizeControl** (`components/font-size-control.tsx`) — A-/A+ buttons. Uses `contexts/font-size.tsx`.
- **FontSizeContext** (`contexts/font-size.tsx`) — multiplier state (0.8–1.5, step 0.1). Persisted to AsyncStorage. Wrapped in root `_layout.tsx`.
- **BibliaVersionContext** — removed. Bible version (`pueblo`/`navarra`) is local state in `biblia.tsx`, persisted to AsyncStorage under `biblia_version`. All `db/biblia.ts` queries take a `BibliaVersion` param (default `"pueblo"`). `favoritoId(version, verseId)` builds version-scoped favorite keys (`biblia-<version>-<id>`); legacy `biblia-<id>` keys migrate to `biblia-pueblo-<id>` on read.
- **useDbQuery** (`hooks/use-db-query.ts`) — React hook wrapping async SQLite queries with loading/error state. Used by 7 screens.

## Data Files

| File | Content |
|------|---------|
| `data/prayers.ts` | Shared prayer texts (Padrenuestro, Avemaría, Gloria, Credo, Salve, Letanías, etc.) |
| `data/rosario-steps.ts` | `generarPasosRosario()` with mysteries by day of week |
| `data/coronilla-steps.ts` | `generarPasosCoronilla()` — Divine Mercy chaplet |
| `data/streaks.ts` | `calcularRacha(key)`, `obtenerStats()` — streak calculation |
| `data/favoritos.ts` | `addFavorito`, `removeFavorito`, `isFavorito`, `getFavoritos`, `updateFavorito` — CRUD via AsyncStorage (incluye `notas`, `tags`, `color`) |
| `data/tags.ts` | `getTags`, `addTag`, `removeTag`, `renameTag` — CRUD de etiquetas via AsyncStorage |
| `data/export-import.ts` | `exportarDatos()`, `importarDatos()` — backup/restore de AsyncStorage vía Share |
| `data/jaculatorias.ts` | Jaculatorias grouped by section (Jesús, Espíritu Santo, María, José, etc.) |
| `data/notifications.ts` | `scheduleBibleNotifications`, `scheduleStreakNotification`, `cancel*`, `requestPermission` — 3 notificaciones diarias (7am evangelio, 12pm versículo, 8pm rachas) via expo-notifications |
| `data/vatican-prayers.ts` | 23 prayers from Vatican News (Angelus, Magnificat, Te Deum, etc.) |
| `data/devociones/estaciones.ts` | `VIA_CRUCIS`, `VIA_LUCIS` — 14 estaciones each (título, cita, meditación original). Rendered by `components/devociones/estaciones-screen.tsx` |
| `data/devociones/confesion.ts` | `PASOS_CONFESION`, `EXAMEN` (por mandamientos), `RITO`, `ACTO_CONTRICION`. ⚠️ `confesion-screen.tsx` keeps checked items in memory only — never persist them |
| `data/devociones/oraciones-latin.ts` | `ORACIONES_LATIN` — 12 oraciones latín/español. Language mode persisted in AsyncStorage (`oraciones_latin_modo`) |

## Android Quirks

- `MIN(id)` inside `GROUP BY` can return wrong ordering on Android. Prefer `MIN(ROWID)` or `ORDER BY MIN(id)`.
- DB replacement: `adb shell "run-as com.iglesiadigital.app rm /data/data/com.iglesiadigital.app/files/ExpoLite/iglesia_digital.db"` then re-launch. Or use the "Expandir DB" button on `/test` screen.
- WAL/SHM files must be deleted too — see `forceReCopy()` in `db/init.ts`.

## Debug Screens

- `/test` — DB diagnosis, YOUCAT search test, "Rebuild FTS" button (no-op since YOUCAT uses LIKE), "Expandir DB" (deletes + recopies from assets). Route: `app/test.tsx` (no tab bar, accessible from Home link).

## Build (APK)

```bash
# First time: install EAS CLI + log in
npm install -g eas-cli
eas login

# Build APK
eas build --platform android --profile preview

# Build AAB (Play Store)
eas build --platform android --profile production

# Or use Expo Application Services dashboard
```

- `app.json`: `android.package = "com.iglesiadigital.app"`, `versionCode = 4`.
- `eas.json`: created at `AppMovil/eas.json` with `preview` (APK) and `production` (AAB) profiles.

## Python Scrapers (`archive/`)

```bash
python3 archive/scraper_vaticano.py                    # current + next month (no deps) — writes to AppMovil/assets/iglesia_digital.db
python3 archive/scraper_vaticano.py --fecha 2026-06-12 # single date
python3 archive/scraper_biblia_navarra.py              # full 73 books from EWTN → biblia_navarra (0.5s sleep, ~30 min)
python3 archive/scraper_biblia_navarra.py --preview    # list book index only
python3 archive/scraper_biblia_navarra.py --libros "Rut,Mateo"  # subset for tests
pip install pdfplumber --break-system-packages          # only for scraper_cic.py / scraper_misal.py
python3 archive/scraper_misal.py --preview           # Misal Romano: 157 propios, 202 ordinario, 67 prefacios, 4 plegarias
python3 archive/scraper_misal.py                     # write to AppMovil/assets/iglesia_digital.db
python3 archive/popular_cic.py                       # extract capitulo/articulo from CIC text markers
python3 archive/scraper_oraciones_vatican.py            # fetch 23 prayers from Vatican News → stdout JSON
python3 archive/scraper_novenas.py --preview            # scrape novenas from devocionario.com, show JSON preview
python3 archive/scraper_novenas.py --db path/to/db.db   # write novenas to existing DB
python3 archive/scraper_youcat.py                      # scrape YOUCAT from mscperu.org → 526 preguntas
```

Vatican scraper: 0.5s sleep between requests, parses 5 HTML `<h2>` sections. Default range = 15d before current month → end of next month. Writes directly to `AppMovil/assets/iglesia_digital.db`.

**Biblia Navarra scraper** (73 books, 1,328 chapters from EWTN Next.js pages):
```bash
python3 archive/scraper_biblia_navarra.py --preview   # list 73 books + chapter counts from index
python3 archive/scraper_biblia_navarra.py             # write biblia_navarra to AppMovil/assets/iglesia_digital.db
python3 archive/scraper_biblia_navarra.py --libros "Rut"  # subset (fast tests)
```
Key patterns: index chapter counts parsed from Next.js flight data (`self.__next_f.push` blocks, `Pentateuco`+`oldTestament` marker, JSON unescape via `json.loads('"'+b+'"')` + brace matching). Verse markup: `<sup>N</sup></span><span class="text-gray-800">texto</span>`. Only name remap: `Hechos` → `Hechos de los Apóstoles`. No chapter-count fix: Ester (10) / Joel (4) legitimately differ from Pueblo de Dios.

**Misal Romano scraper** (17 PDFs from LiturgiaPapal México):
```bash
python3 archive/scraper_misal.py --preview   # print summary (157 propios, 202 ordinario, 67 prefacios, 4 plegarias)
python3 archive/scraper_misal.py             # write to AppMovil/assets/iglesia_digital.db
```
Key patterns: `RE_DAY_LINE = r'^(DÍA\s+|Domingo|Feria|Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Inicio|Octava|I\d+)'`, roman numeral parsing with `[IVXLCDM]{1,6}`. Navidad uses special `parse_propio_navidad()` for date/feast format. Triduo Pascual excluded (ordinario-style rubrics). Dedup removes duplicate Easter Sunday entries and trailing periods.

**CIC capítulo/artículo populator** (extracts from text markers):
```bash
python3 archive/popular_cic.py   # 2359/2865 capitulos, 1964/2865 articulos populated
```
Key patterns: `CAP_PAT` / `ART_PAT` regexes scanning full text, `clean_title()` for trailing chars. Drops FTS triggers before UPDATE (recreated by app migration v1 on launch). Resets at part/section boundaries.

**Novenas scraper** (single-page novenas from devocionario.com):
```bash
python3 archive/scraper_novenas.py --preview        # scrape all + print JSON summary
python3 archive/scraper_novenas.py --db assets/db.db  # write to DB
```

- 46 novenas in source list; 18 successfully parsed (single-page with `DÍA PRIMERO`–`DÍA NOVENO` headers).
- 28 novenas failed — 404 URLs or different day format (`Día 1`, multi-page layout).
- Source: `devocionario.com` (stable static HTML; MDC/Misioneros Digitales returned HTTP 522).
- Parser splits on `<br><strong>DÍA` patterns, limits to 9 days, strips footer noise.
- Uses `requests` + `BeautifulSoup` (no extra deps beyond what's already installed).

## Installed Agent Skills (`.agents/skills/`)

- `iglesia-digital-context` — full DB schema, palette, code rules, known issues
- `expo-sqlite-fts5` — Android SQLite quirks, FTS5 patterns, migration guide
- `scraper-vaticano` — Vatican News HTML structure, parser details
- `async-storage-rachas` — streak key names, date format, integration points
- `liturgia-calendario` — rosary mysteries by day, liturgical colors, Gospel date logic
- `diagnose` — disciplined debug loop for hard bugs
- `tdd` — red-green-refactor workflow
- `vercel-react-native-skills` — RN/Expo performance best practices
- `redesign-existing-projects` / `sleek-design-mobile-apps` — UI design upgrade guides
- `expo-ui` (`expo/skills@expo-ui`) — Official Expo UI patterns
- `expo-react-native-performance` (`pproenca/dot-skills`) — RN/Expo performance optimization
- `supabase-postgres-best-practices` (`supabase/agent-skills`) — SQL optimization (applies to SQLite)
