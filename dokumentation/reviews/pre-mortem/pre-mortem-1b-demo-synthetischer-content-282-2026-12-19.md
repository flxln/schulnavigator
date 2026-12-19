---
tags:
  - pre-mortem
  - 01b-logik-spec
  - issue-282
erstellt: 2026-12-19
ziel-artefakt: /Users/felixlein/Projekte/App-Ideen/2_in-arbeit/schulnavigator/.cursor/plans/issue_282_demo-synthetischer-content_d9677554.plan.md
artefakt-typ: plan
issue: "#282"
modell: GLM 5.4
harness: Cline (effort high)
gegenstück: pre-mortem-1a-demo-synthetischer-content-282-2026-12-19.md
typ: wissen
---

# Pre-Mortem 1b — #282 Demo-Instanz, synthetischer Content (Logik, Spec-Konsistenz & API-Vertrag)

## Kurzfassung
**Issue:** #282 Demo-Instanz, synthetischer Content und erster Redeploy
**Schritt:** 1b Pre-Mortem Logik. Status: fertig
**Ergebnis:** 3 Funde: 1 kritisch, 1 hoch, 1 mittel. Kritisch: Issue, ADR-033 und Plan versprechen „keine Datei der 39. GS erreichbar", der Code löscht nur Medien-Endungen, und der geplante Smoke prüft zwei URLs statt das Kriterium.
**Blocker:** Keine für Schritt 2. Vor Schritt 3 entscheidet Felix über die Rotation der Schul-Token (Leak auf der Live-Demo, 1a Fund 1).
**Nächster Schritt:** Härte den Plan in Schritt 2, sobald beide Spuren fertig sind.

**Geprüft:** Plan `issue_282_demo-synthetischer-content_d9677554.plan.md` (246 Zeilen) als System mit Issue-Datei `issue-282-demo-synthetischer-content.md` (Z. 5–14), ADR-033 (Punkte 3–6, Tabelle), ADR-021 (Sub-Entscheidungen, `open`-Modus), Triage `triage-#282-demo-synthetischer-content.md` (B=2-Begründung Z. 37), `anleitungen/fuer-entwickler.md` (Z. 402–414, 618–632, 683–695) und Ist-Code: `app/scripts/apply-demo-instance.mjs` (Z. 5–15, 38–49), `app/scripts/validate-runtime.mjs` (Z. 24–27, 47–52), `app/scripts/validate-access-shared.mjs` (Z. 63–83), `app/scripts/validate-access-config.mjs`, `app/middleware.ts` (Z. 38–49, 94–106, 140–187), `app/lib/access-tokens.ts` (Z. 19–28, 116–143), `app/lib/access-token-constants.mjs` (nur Namen und Datumswerte gelesen), `app/lib/instance-profile.ts`, `app/lib/stations.ts` (Z. 3), `app/Dockerfile` (Z. 14–23, 27–30, 40–47), `app/vitest.config.ts`, `app/package.json` (`build`). Dazu lesende Abfragen (HEAD und GET ohne Cookie) gegen `https://schulnavigator.mpz.schule` und `git show` auf `main` und `release/39-gs`. Token-Werte stehen nicht in diesem Bericht.

**Gesamturteil:** Der Zugang-Vertrag stimmt zwischen Plan und Code (Cookie, 307, 403, Guard-Meldungen). Der Widerspruch sitzt eine Ebene höher: Das Akzeptanzkriterium „keine Datei der 39. GS erreichbar" ist als Aussage richtig, als Prüfmenge aber zu klein. Der Plan erbt die Lücke und würde das Issue mit falschem Beleg schließen (L1). Den Vertrag „Demo-Token" definiert der Plan nur negativ; `mode` und `expiresAt` sind auf der Demo bindend, die Anleitung sagt das Gegenteil (L2). Und der Start-Ablauf hat im Code drei Pfade, im Plan zwei (L3). Alle drei Gegenmaßnahmen sind Text im Plan, plus Zeilen in den Tabellen „Berührte Dateien" und „Coolify-Soll". Kein Fund erweitert den Scope.

---

### L1 — „Keine Datei der 39. GS erreichbar": Issue und ADR sagen A, der Plan sagt B, der Code tut C, der Smoke prüft D

- **Befund:**
  - **A (Issue und ADR):** Akzeptanzkriterium „keine Datei der 39. GS ist dort erreichbar" (Issue-Datei Z. 14); ADR-033 Punkt 3: „nur synthetische Daten".
  - **B (Plan):** Datenfluss Schritt 5: „Dieselbe Funktion löscht Schulmedien unter `public/stations`, `public/demo`, `public/qr`, `public/media`" (Z. 115). Tabelle „Berührte Dateien": `apply-demo-instance.mjs` — „keine" (Z. 97). Ist-Stand: „Live-Demo zeigt Demo-Copy und Seed-Bilder" (Z. 66), „Ein erneuter Redeploy ist nur nötig, wenn Coolify-Prüfung oder Smoke fehlschlagen" (Z. 73).
  - **C (Code):** `removeSchoolMedia` löscht nur Dateien mit Endung aus `MEDIA_EXT` (Bilder, Audio, Video, PDF; `apply-demo-instance.mjs` Z. 5–15, 41–43) und drei feste Brand-Dateien. `.json`, `.md`, `.txt` bleiben. `/qr/`, `/demo/`, `/brand/`, `/stations/` sind ohne Cookie erreichbar (`middleware.ts` Z. 41–44).
  - **D (Smoke):** Kriterium 3 prüft nur `/brand/logos/badge.svg` und `/qr/entry-fest.png` auf 404 (Z. 81, 183–184). Beide sind heute 404. Der Smoke wäre grün.
  - **Live am 19.12.2026, ohne Cookie:** `/qr/manifest.json` → 200, 2380 Bytes, 15× `39-gs.mpz.schule`, 2× `"token"`; `/qr/manifest-schulfest.json` → 200, 2200 Bytes; `/qr/README.md`, `/brand/README.md`, `/brand/hub/README.md`, `/stations/README.md` → 200; `/demo/musik-info.txt`, `/demo/ssa-hinweis.txt` → 200. Die beiden Manifeste sind die Quelle, aus der `fuer-entwickler.md` die Token-Werte für Coolify nennt (Z. 622, 661). `fuer-entwickler.md` Z. 695 behauptet zudem, das Image ersetze „QR-Druckdateien".
  - **Einordnung:** Das GitHub-Repo ist öffentlich (GitHub-API 19.12.2026; ADR-021, Kontext). Die Token waren damit schon lesbar. Der Pfad über die Demo ist neu, der zusätzliche Geheimnisverlust begrenzt. Kritisch ist der Widerspruch: Kriterium und Invariante (Z. 196) sind unerfüllt, der Plan würde sie als erfüllt abhaken. Gleicher Gegenstand in 1a Fund 1 (Code-Praxis); hier als Spec-Widerspruch.
- **Warum später teuer:** Schritt 3 hakt in der Issue-Datei „Erster bewusster Redeploy … Smoke-Test" ab (Todo `issue-datei`, Z. 15) und trägt das Ergebnis in `fuer-entwickler.md` ein (Todo `doku-entwickler`, Z. 12). Ab dann ist der fehlerhafte Stand der dokumentierte Soll. Die Korrektur braucht später ein eigenes Issue, einen Code-Fix und einen Redeploy, den der Plan heute ausdrücklich nicht einplant (Todo `redeploy-demo`, Z. 27).
- **Wann es beißt:** Schritt 3 beim Abhaken der beiden Checkboxen; Schritt 4 prüft gegen die Invariante Z. 196 und findet sie verletzt; und jetzt, solange die Demo die Manifeste ausliefert.
- **Billige Gegenmaßnahme jetzt:**
  1. Kriterium 3 von einer URL-Liste auf eine prüfbare Regel umformulieren: „Im ausgelieferten `public/`-Baum der Demo steht keiner der Token-Strings aus `ENTRY_QR_SPECS` und keine URL `39-gs.mpz.schule`." Das ist die Invariante aus Z. 196, auf Dateien übertragen.
  2. Smoke Erfolg und Fehler um diese Pfade ergänzen: `/qr/manifest.json`, `/qr/manifest-schulfest.json`, `/qr/README.md`, `/brand/README.md`, `/demo/musik-info.txt` → 404. Dazu `/eintritt` ohne „39. Grundschule", weil Kriterium 2 (Z. 80) die Seite nennt, der Smoke sie aber nie lädt (heute 0 Treffer).
  3. Tabelle „Berührte Dateien": `apply-demo-instance.mjs` und `apply-demo-instance.test.ts` von „keine" auf MODIFY. Die Art des Fixes (Löschen nach Verzeichnis statt nach Endung) gehört 1a.
  4. Z. 73 und Todo `redeploy-demo` umformulieren: Der Redeploy ist geplant, nicht bedingt. Der Fix wirkt nur im neuen Image.

### L2 — Der Vertrag „Demo-Token" ist nur negativ definiert; `mode` und `expiresAt` sind auf der Demo bindend, die Anleitung sagt das Gegenteil

- **Befund:** Der Plan verlangt „zwei Token-Strings erzeugen" (Todo `demo-tokens-setzen`, Z. 24) und „Format wie ADR-021" (Z. 226). Er nennt keinen Wert für `mode` und `expiresAt`. Der Code legt aber fest:
  - `applyEntryQrHubModes` (`lib/access-tokens.ts` Z. 19–28) überschreibt `mode` nur für Tokens, die in `ENTRY_QR_SPECS` stehen. Demo-Tokens stehen dort nie, der Guard verbietet es (`validate-access-shared.mjs` Z. 63–72). Auf der Demo entscheidet darum `SN_ACCESS_TOKENS.mode` über den Hub-Modus (`app/page.tsx` Z. 24, `app/stationen/page.tsx` Z. 18, `app/raum/[slug]/page.tsx` Z. 48).
  - `fuer-entwickler.md` Z. 632 sagt: „`mode` bei fest-Token in ENV darf `fest` bleiben; effektiver Hub-Modus aus Code". Für die Demo ist der Satz falsch. Wer ihm folgt und `fest-…` mit `mode: "fest"` einträgt, bekommt den Fest-Hub. Die Schule fährt beide Tokens mit `FEST_ENTRY_HUB_MODE = 'heft'` (`access-token-constants.mjs` Z. 11), `open` fällt auf `heft` zurück (ADR-021). Die Demo zeigte dann eine andere App als die Schule und als der `open`-Modus.
  - `expiresAt` ist durchgesetzt: `validateToken` (`lib/access-tokens.ts` Z. 128–143) und Cookie-`Max-Age` (Z. 116–126). Ein abgelaufenes Datum sperrt die Demo aus, Health bleibt `ok`.
  - Warum zwei Token, sagt der Plan nicht. `validate-runtime.mjs` Z. 43–45 verlangt mindestens einen.
  - Die Coolify-Prüfung prüft negativ („`SN_ACCESS_TOKENS` ohne Schul-Token", Z. 21, 226). Der Guard vergleicht mit `ENTRY_QR_SPECS` aus dem Demo-Image, also dem `main`-Stand zum Build-Zeitpunkt. Die Rotation der Schule läuft über `release/39-gs`, `fuer-entwickler.md` Z. 410–414 nennt keinen Merge nach `main`. Der Plan sieht den Fall (Z. 236), die Prüfung nicht. Heute sind beide Stände identisch (`access-token-constants.mjs` auf `main` und `release/39-gs`: gleicher Hash).
- **Warum später teuer:** Die Demo ist die Feature-QA-Instanz (ADR-033 Punkt 6). Ein Demo-Token mit anderem Hub-Modus als die Schule lässt QA-Ergebnisse falsch aussehen, ohne dass jemand die Ursache sucht. Ein `expiresAt` aus dem Schul-Beispiel (`2027-07-31`) sperrt die Demo an einem Datum, an dem niemand mehr an die Entry-Variable denkt.
- **Wann es beißt:** Manueller Schritt `demo-tokens-setzen` in Schritt 3 (Coolify-Env) und jeder spätere QA-Lauf auf der Demo; spätestens am `expiresAt`-Datum mit Redirect auf `/eintritt?reason=expired`.
- **Billige Gegenmaßnahme jetzt:**
  1. Coolify-Soll um eine Zeile ergänzen: „Demo-Einträge: `mode: "heft"` (wie `FEST_ENTRY_HUB_MODE`), `expiresAt: "2099-12-31"` (wie `HEFT_DEV_EXPIRES_AT`); ein Token genügt, ein zweiter mit `mode: "fest"` nur, wenn der Fest-Hub auf der Demo gezeigt werden soll."
  2. Coolify-Prüfung als Positivliste formulieren: „`SN_ACCESS_TOKENS` enthält genau die Demo-Token laut Passwortmanager-Eintrag", nicht „ohne Schul-Token".
  3. Smoke Erfolg Punkt 8 (Z. 185) ergänzen: `Set-Cookie` für `sn_access` mit `Max-Age` größer 0.
  4. In `fuer-entwickler.md` Z. 632 den Satz für Demo-Token einschränken (Teil von Todo `doku-entwickler`).

### L3 — Regelwerk kennt zwei Startpfade, der Code hat drei: `SN_ACCESS_MODE=open` beendet den Start vor dem Guard

- **Befund:** Der Plan beschreibt „Start der Demo" mit zwei Pfaden: `SN_INSTANCE=demo` → `assertDemoTokensSeparate`, andere Instanz → `assertEntryQrSync` (Z. 126–128, 150–151). `validate-runtime.mjs` hat davor einen dritten: `SN_ACCESS_MODE=open` → Ausgabe `validate:runtime OK`, Exit 0, vor jedem Token-Parsing (Z. 24–27). Der Guard läuft dann nicht, egal was `SN_ACCESS_TOKENS` enthält. Drei Stellen im Plan und Issue behaupten das bedingungslos: Kriterium 4 „`validate-runtime` startet den Container nur ohne Schul-Token" (Z. 82), Datenfluss Z. 127, Issue-Datei Z. 11 „Der Container startet nur, wenn `SN_ACCESS_TOKENS` die Schul-Token nicht enthält". Die Coolify-Soll-Tabelle (Z. 219–227) hat keine Zeile für `SN_ACCESS_MODE`. ADR-021 (Sub-Entscheidung 3) und ADR-033 (Tabelle: „Entry-Token aktiv") legen die Demo auf `gated` fest; die Variable ist im Plan nicht fixiert. Die Test-Sicht gehört 1a Fund 2.
- **Warum später teuer:** `open` ist für die Demo kein unwahrscheinlicher Fall: ADR-033 Punkt 6 schaltet den Studio-Produktionsmodus zuerst auf der Demo ein, ADR-021 nennt `open` für Einbettungen. Mit `open` ist Kriterium 4 nicht mehr prüfbar, und Smoke Fehler 1 (307 nach `/eintritt`, Z. 190) schlägt aus, ohne dass der Grund im Plan steht.
- **Wann es beißt:** Beim ersten Versuch, die Demo auf `open` zu stellen (ADR-033 Punkt 6 oder ein Embedding-Test), und beim Smoke, der dann nach einer Ursache sucht, die der Plan nicht nennt.
- **Billige Gegenmaßnahme jetzt:**
  1. Regel-Tabelle (Z. 145–155) um eine Zeile ergänzen: „`SN_ACCESS_MODE=open` → Exit 0 vor dem Token-Parsing, Guard entfällt (Z. 24–27). Kriterium 4 gilt nur im gated-Modus."
  2. Coolify-Soll um eine Zeile ergänzen: „`SN_ACCESS_MODE` nicht gesetzt (Default `gated`)".
  3. Kriterium 4 und den Satz in der Issue-Datei beim Abhaken auf „im gated-Modus" einschränken.
  4. Ob der Guard vor die `open`-Abkürfung rückt, ist eine Code-Entscheidung; 1a Fund 2 bringt sie nach Schritt 2.

---

## Bestätigte Konsistenz (kein Fund, aber explizit geprüft)

- **Zugang-Vertrag:** Plan Z. 132–135 stimmt mit `middleware.ts` überein: Gültiges `?t=` setzt `sn_access` und leitet nach `/` (Z. 94–103), ungültiges bei gated auf `/eintritt?reason=invalid` (Z. 104–106), ohne Cookie 307 nach `/eintritt` (Z. 127–136), `/media/*` 403 (Z. 140–155). Kein API-Client im Plan, `/api/health` liefert `{"status":"ok"}`. Die Klasse „API-Vertrag ohne Format" greift nicht; der Plan sagt zu Recht „keine HTTP-Fehlercodes in diesem Guard" (Z. 143).
- **Guard-Meldungen:** `Token der Schul-Instanz ist auf der Demo nicht erlaubt` und `Entry-QR-Token … fehlt` stehen so im Code (`validate-access-shared.mjs` Z. 68, 79). Die Regel-Tabelle Z. 147–155 stimmt mit `validate-runtime.mjs` Z. 29–52 überein.
- **Guard-Referenz heute richtig:** `access-token-constants.mjs` ist auf `main` und `release/39-gs` bytegleich (gleicher Hash). Der Smoke mit den aktuellen Schul-Token (Z. 191) prüft damit die live gültigen Token.
- **Test-Spec:** `FEST_DEV_TOKEN` und `HEFT_DEV_TOKEN` sind exportiert (`access-token-constants.mjs` Z. 4–5). Die Fehlermeldung passt zu `/Schul-Instanz/`. `vitest.config.ts` nimmt `scripts/**/*.test.ts` auf; `apply-demo-instance.test.ts` zeigt das Muster für den Import einer `.mjs` aus einem `.test.ts`. Kein Export- oder Typ-Problem.
- **Build-Protokoll:** `apply-demo-instance: Demo-Seed eingesetzt (12 Stationen)` (`apply-demo-instance.mjs` Z. 107) stimmt mit Kriterium 1 (Z. 79); der Seed hat 12 Slugs.
- **Build-Abbrüche:** `SN_INSTANCE=demo` ohne `APPLY_DEMO_INSTANCE=1` (Z. 53–56) und unvollständiger Seed (Z. 62–96) stimmen mit der Regel-Tabelle Z. 152–153 überein. `validate-access-config.mjs` prüft nur das JSON-Format (Z. 157 stimmt); `npm run build` ruft es auf.
- **Seed ist zur Laufzeit da:** `lib/stations.ts` importiert `data/stations.json` statisch (Z. 3). Der Seed wird in den Server-Build gebacken. Dass der Runner `data/` nicht kopiert, ist kein Problem.
- **Zwei Schalter, ein Wert:** `Dockerfile` setzt `SN_INSTANCE` als ARG in `builder` und `runner` und als ENV in beiden (Z. 14–23, 27–30). Coolify-Soll „Build-Zeit und Laufzeit" (Z. 225) stimmt mit `fuer-entwickler.md` Z. 695 überein. Fehlt der Build-Wert, fängt der Smoke zur Bildgröße den Schulstand (Z. 229).
- **Schulgröße und Seed-Größe:** `public/stations/klassenzimmer.jpg` 499810 Bytes, Seed 158998 Bytes. Smoke Erfolg Punkt 4 (Z. 181) ist messbar.
- **Datenschutz-Satz:** `demo-datenschutz.ts` Z. 29 nennt „einfarbigen Platzhalterbildern". Der Plan nennt die richtige Stelle.

## Nebenbefunde (kein 01b-Fund)

- `public/stations-icons/` liegt außerhalb der vier Wurzeln und bleibt auf der Demo erreichbar (`/stations-icons/musikraum/klaviertasten.png` → 200). Die Dateien sind Icons ohne Schulnamen, der Seed referenziert sie nicht. Schritt 2 entscheidet in einem Satz: belassen und dokumentieren, oder mitlöschen. Sonst öffnet der nächste Review dieselbe Frage.
- `rotate:access-tokens` schreibt auch `public/qr/manifest*.json` (`fuer-entwickler.md` Z. 408). Auf der Demo ist das Werkzeug damit aus zwei Gründen tabu: Es ersetzt die Schul-Konstanten, und es erzeugt genau die Dateien aus L1. Der Plan verbietet es schon (Z. 105, 235); der Grund „Manifeste" kann mit einem Halbsatz dazu.

---

**Empfehlung an Schritt 02 (Plan härten):** L1 zuerst, weil es Kriterium, Smoke, Dateitabelle und Redeploy-Regel gleichzeitig ändert und sonst Schritt 3 das Issue mit falschem Beleg schließt. L2 und L3 sind je drei Zeilen in den Tabellen „Coolify-Soll" und „Fehlercodes & Validierungsregeln" plus eine Einschränkung in Kriterium 4. Kein Fund verlangt eine neue Datei, ein neues Issue oder eine Messung; die Code-Art des L1-Fixes und die Testfälle beschreibt 1a.

---

## Ausführung

- **Commit:** `pipeline-git commit --schritt 1`, Commit `e066d88` (dieser Bericht). Am Plan wurde nur die Kurzfassung ersetzt; `.cursor/` ist gitignored, die Plan-Datei bleibt lokal.
- **Touch-Portal-Sync:** ausgeführt, Exit 0 (19.12.2026; `--issue 282 --triage … --premortem-b …`, kein `--next-step`). Portal-Stand danach: `pm_b_status: fertig`, `next_step: 02 härten`.

