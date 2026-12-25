# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

„Pömpgeck“: installierbare Spiele-App (PWA) für Eltern mit kleinen Kindern – über 1100 Spielideen mit Filtern, Favoriten, Spiel des Tages und interaktiven Werkzeugen. Vite, React 19, TypeScript strict, React Router (Library-Modus), Zustand, CSS Modules. Kein Backend; alles läuft offline aus dem Service Worker.

**Sprache:** Oberfläche, Spieltexte, Kommentare, Testnamen und Commit-Messages sind Deutsch in **Schweizer Schreibweise** („ss“ statt „ß“: „draussen“, „schliessen“, „Strasse“). Typografische Anführungszeichen „…“ bzw. «…» verwenden.

## Befehle

```sh
pnpm install
pnpm dev                          # Dev-Server, http://localhost:5173/
pnpm lint                         # ESLint
pnpm format:check                 # Prettier (läuft in der CI!)
pnpm exec prettier --write .      # formatieren
pnpm test                         # Vitest, alle Unit-/Komponententests
pnpm exec vitest run src/lib/filter.test.ts      # eine Testdatei
pnpm exec vitest run -t "hat eindeutige IDs"      # einzelner Test nach Name
pnpm build                        # tsc -b, Vite-Build, dist/index.html -> dist/404.html
pnpm e2e                          # Playwright: baut und startet preview auf Port 4173
pnpm generate-pwa-assets          # Icons aus assets/icon.svg nach public/ (eingecheckt)
```

- Für `pnpm e2e` einmalig `pnpm exec playwright install chromium`. E2E läuft bewusst **nicht** in der CI.
- CI (`.github/workflows/deploy.yml`, bei Push auf `main`): `format:check`, `lint`, `test`, `build`, dann Deploy von `dist` auf GitHub Pages. Vor einem Commit diese vier lokal laufen lassen.
- Prettier-Stil: ohne Semikolons, Single Quotes, Trailing Commas.
- `any` ist per ESLint verboten; `noUnusedLocals`/`noUnusedParameters` sind an.

## Architektur

### Spiele sind Daten-Dateien

- Jedes Spiel ist eine Datei `src/games/<kategorie>/<id>.ts` mit `export default defineGame({...})` (Typ `Game` in `src/games/types.ts`).
- `src/games/index.ts` sammelt alle per `import.meta.glob` ein – keine Registrierung nötig. `GAMES` ist nach Kategorie-Reihenfolge (Schlüsselreihenfolge von `CATEGORIES` in `categories.ts`) und dann `order` sortiert.
- **`id` = Dateiname, Ordner = `category`.** IDs nie ändern: Favoriten und Verlauf in `localStorage` hängen daran, und geteilte Links nutzen `?spiel=<id>`.
- `order` in 10er-Schritten, damit man dazwischen einfügen kann.
- Material (`items`) ist ein geschlossener Typ: neue Gegenstände zuerst in `src/games/items.ts` (`ITEM_NAMES`) **und** in `src/games/itemGroups.ts` (`ITEM_GROUP`, sonst Typfehler) eintragen.
- Optionale Felder steuern Features: `place` (Default drinnen, bzw. draussen bei Kategorie `draussen`), `maxAge` (Kleinkind-Spiele), `seasons`/`occasions` (Spiel des Tages, Anlässe aus `occasions.ts`), `adultNote` (Hinweis für Erwachsene), `tool` (interaktives Werkzeug).
- **`src/games/games.test.ts` prüft die Gesamtzahl und die Anzahl je Kategorie hart.** Beim Hinzufügen/Entfernen von Spielen diese Zahlen anpassen. Der Test „behält die Reihenfolge“ sichert, dass das Spiel des Tages für ein Datum stabil bleibt – Einfügen vorne im Katalog verschiebt es.

### Werkzeuge (`src/tools/`)

- Interaktive Komponenten im Spiel-Dialog (Würfel, Farben, Stopptanz, Zeichnen, Begriffskarten …). Ein Spiel bindet eines über `tool: '<id>'` ein.
- Neues Werkzeug: ID in `src/tools/ids.ts` (`TOOL_IDS`) und Komponente in `src/tools/registry.ts` (`TOOLS`, `Record<ToolId, …>` – fehlt eines, ist es ein Typfehler). Alle Werkzeuge sind statisch gebündelt (offline). Props: `{ game, color }` (`ToolProps.ts`). `games.test.ts` verlangt, dass jedes Werkzeug von mindestens einem Spiel benutzt wird.
- Werkzeuge werden mit `key={game.id}` gemountet. Timer immer über `useTimers()` (`src/hooks/useTimers.ts`) anlegen, damit beim Schliessen/Blättern sofort Ruhe ist (Musik, Sprachausgabe, Countdowns). Audio/Sprache über `src/lib/audio.ts`.
- **Keine Wiederholungen pro Session:** Zufällige Aufgaben und Karten immer über `src/lib/session.ts` ziehen (`pickFresh`, `drawFresh`, bei erzeugten Aufgaben `makeFresh`), nicht direkt mit `pick`/`shuffle`. Das Gedächtnis gilt, solange die App offen ist, und überlebt Schliessen und Stufenwechsel. `useRound` macht das selbst (braucht `id: game.id` und einen passenden `taskKey`).
- Das Werkzeug `term` wählt seinen Kartenstapel per Spiel-ID (`TERM_DECKS[game.id]` in `src/tools/term/decks.ts`); Begriffslisten liegen kompakt als Strings in `term/catalog/` („Emoji Wort | Hinweis“, geparst von `term/parse.ts`).

### Routing und Zustand in der URL

- Routen in `src/router.tsx`: `/` (Entdecken), `/k/:cat`, `/suche`, `/zufall`, `/favoriten`; alle unter `Layout`, das `BottomNav` und `GameSheet` rendert. `basename` = `import.meta.env.BASE_URL`.
- **Ein offenes Spiel ist der Such-Parameter `?spiel=<id>` auf jeder Route** (`src/hooks/useGameNav.ts`). Öffnen pusht einen Verlaufseintrag mit `state.fromApp`, Schliessen geht dann `navigate(-1)` – so schliesst die Zurück-Taste des Handys den Dialog. Direkt aufgerufene Links schliessen per `replace`. Unbekannte IDs dürfen nicht abstürzen.
- Filter der Suche leben ebenfalls in der URL (`useFilterParams`, Parse/Write in `src/lib/filter.ts`), damit Zurück, Neuladen und Teilen funktionieren.
- `useVisibleGames` leitet aus der URL die gerade sichtbare Liste ab – die Grundlage für Zufall und das seitliche Blättern im Spiel-Dialog.

### Weitere Bausteine

- `src/lib/` enthält die reine, getestete Logik (Filter, Suche, Spiel des Tages `daily.ts`, Anlässe, Teilen, Updates, Zufall). Neue Logik dorthin und mit `*.test.ts` daneben.
- `src/store/progress.ts`: Zustand-Store mit `persist` unter dem Key `play-app:progress` (Favoriten, zuletzt angesehen). Bei Formatänderungen `VERSION` erhöhen und `migrate` erweitern. `legacy.ts` übernimmt Favoriten der alten Einzeldatei-App (Key `hs2`). `localStorage`-Zugriffe sind abgefangen (privater Modus).
- PWA-Updates (`src/lib/updates.ts`, `main.tsx`): `registerType: 'prompt'`; eine neue Version wird erst angewendet, wenn die App im Hintergrund ist – nie mitten im Spiel.
- Bilder: `Art` (`src/components/Art.tsx`) zeigt für ein Emoji das Fluent-Emoji-3D-Bild aus `public/img/emoji/<slug>.webp` (Zuordnung in `src/lib/emojiImages.ts`, Schlüssel ohne U+FE0F) und fällt sonst auf das normale Emoji zurück.
- Styling: CSS Modules je Komponente, Design-Tokens als CSS-Variablen in `src/styles/tokens.css` (Dark Mode per `prefers-color-scheme`). Kategoriefarben (`color`, `soft`) in `categories.ts`. Mobile first.

### Hosting

- GitHub Pages mit eigener Subdomain, App an der Wurzel (`base` = `BASE_PATH ?? '/'`). Interne Pfade immer über `import.meta.env.BASE_URL`, nie hart `/`.
- Pages hat keinen SPA-Fallback, deshalb `dist/404.html` als Kopie von `index.html`.
- Ohne eigene Domain: `BASE_PATH=/play-app/ pnpm build`.

### Tests

- Vitest mit jsdom, `globals: true`, Setup in `src/test/setup.ts` (jest-dom, Canvas-Mock, `scrollTo`-Stub). Touch-Helfer in `src/test/touch.ts`.
- Playwright-Tests in `e2e/` laufen mit Mobile-Viewport (375×812) gegen den Production-Build, Service Worker blockiert.
