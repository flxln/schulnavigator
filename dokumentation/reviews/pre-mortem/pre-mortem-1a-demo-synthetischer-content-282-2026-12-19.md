---
ziel-artefakt: /Users/felixlein/Projekte/App-Ideen/2_in-arbeit/schulnavigator/.cursor/plans/issue_282_demo-synthetischer-content_d9677554.plan.md
artefakt-typ: plan
issue: "#282"
modell: Sonnet 5.5
harness: Claude Code
gegenstück: pre-mortem-1b-demo-synthetischer-content-282-2026-12-19.md
erstellt: 2026-12-19
---

# Pre-Mortem 01a: #282 Demo-Instanz, synthetischer Content (Code-Praxis)

## Kurzfassung
**Issue:** #282 Demo-Instanz, synthetischer Content und erster Redeploy
**Schritt:** 1a Pre-Mortem Code-Praxis. Status: fertig
**Ergebnis:** 4 Funde: 1 kritisch, 1 hoch, 2 mittel. Kritisch: Die Live-Demo liefert ohne Cookie `/qr/manifest.json` mit den Entry-Tokens der Schule aus, weil `removeSchoolMedia` nur Medien-Endungen löscht.
**Blocker:** Fund 1 ist ein offener Abfluss auf der Live-Demo. Der Plan nennt ihn nicht. Schritt 2 muss ihn aufnehmen, und Felix entscheidet über die Rotation der Schul-Token.
**Nächster Schritt:** Härte den Plan in Schritt 2, sobald beide Spuren fertig sind.

Gelesen mit Zeilenbezug: `app/scripts/apply-demo-instance.mjs` (1–111), `app/scripts/validate-access-shared.mjs` (63–84), `app/scripts/validate-runtime.mjs` (1–57), `app/Dockerfile` (13–47), `app/middleware.ts` (38–130), `app/lib/access-tokens.ts` (40–125), `app/.dockerignore`, `app/.gitattributes`, `app/scripts/apply-demo-instance.test.ts`, `anleitungen/fuer-entwickler.md` (293, 683–716). Dazu lesende Abfragen (HEAD und GET ohne Cookie) gegen `https://schulnavigator.mpz.schule`. Token-Werte stehen nicht in diesem Bericht.

---

### 1. `public/qr/manifest*.json` bleibt im Demo-Image und ist öffentlich — Entry-Tokens der Schule liegen auf der Demo
- **Warum später teuer:** `removeSchoolMedia` (`apply-demo-instance.mjs` Z. 38–49) löscht nur Dateien mit Endung aus `MEDIA_EXT` (Z. 5–15: Bilder, mp3/mp4/wav, pdf) und drei feste Brand-Dateien. `public/qr/manifest.json` und `manifest-schulfest.json` sind getrackt (`git ls-files public/qr`), haben die Endung `.json` und bleiben stehen. Beide enthalten `baseUrl` und `url`/`token` der Schul-Entry-QRs. `middleware.ts` Z. 43 lässt `/qr/` ohne Cookie durch. Folge: Wer die Demo-URL kennt, bekommt gültige Tokens für `39-gs.mpz.schule`. Der Token-Guard (`assertDemoTokensSeparate`) schützt davor nicht, er prüft nur die Env-Variable beim Containerstart.
- **Wann es beißt:** Heute, nicht erst nach Schritt 3. Am 19. Dezember 2026 geprüft:
  - `GET /qr/manifest.json` → 200, 2380 Bytes, enthält 15× `39-gs.mpz.schule`, den Fest-Token 2×, den Heft-Token 2×.
  - `GET /qr/manifest-schulfest.json` → 200, 2200 Bytes, 14× Schul-URL, Fest-Token 2×.
  - `GET /qr/README.md` und `/brand/README.md` → 200. Die Brand-README nennt „GS39 Jubiläum 2026“. `.dockerignore` hält sie nicht draußen: `*.md` greift in Docker nur im Kontext-Root.
  - `GET /demo/musik-info.txt` und `/demo/ssa-hinweis.txt` → 200. `public/demo` wird nur auf Medien-Endungen geleert, `.txt` bleibt. Die Texte selbst sind harmlos.
  Der Plan prüft im Smoke nur `/qr/entry-fest.png` (404) und behauptet als Invariante „kein Entry-Token der 39. GS ist gültig“. Beides stimmt auf der Demo aktuell nicht, und der geplante Smoke würde es nicht finden. Auch Akzeptanzkriterium 3 („Keine Datei der 39. GS ist erreichbar“) ist verletzt. Der Unit-Test in `apply-demo-instance.test.ts` hat im Fixture keine `manifest.json`, deshalb ist er grün.
- **Billige Gegenmaßnahme jetzt:**
  1. `removeSchoolMedia` auf Verzeichnis-Löschung umstellen statt auf Endungsliste: In `public/stations`, `public/demo`, `public/qr`, `public/media` alle Dateien löschen außer `.gitkeep`. Der Seed legt `public/stations/*.jpg` und `public/media/<slug>/texte/beispiel.md` danach neu an. Ergänzend `public/brand/README.md`, `public/brand/hub/README.md` und `public/qr/README.md` entfernen oder auf der Demo neutralisieren.
  2. Test erweitern: Fixture um `public/qr/manifest.json`, `manifest-schulfest.json`, `public/qr/README.md`, `public/demo/x.txt` ergänzen und nach `applyDemoInstance` auf `false` prüfen. Zusätzlich ein Test, der nach dem Lauf den ganzen `public/`-Baum nach den beiden Schul-Token-Strings aus `ENTRY_QR_SPECS` durchsucht (`readFileSync` je Datei, Tokens aus der Konstante, nicht hartkodiert). So fängt ein neuer Dateityp den Abfluss.
  3. Smoke im Plan ergänzen: `/qr/manifest.json`, `/qr/manifest-schulfest.json`, `/qr/README.md`, `/brand/README.md`, `/demo/musik-info.txt` → 404 oder der erwartete Demo-Inhalt.
  4. Vor dem Build-Fix gibt es eine Entscheidung für Felix: Die Tokens waren öffentlich lesbar. Ob die Schul-Token rotiert werden (`rotate:access-tokens`, #141), verbrennt die gedruckten Entry-QRs der Schule. Das ist keine Agenten-Entscheidung und gehört vor Schritt 3 geklärt. Die Demo-Application bleibt bis zum Fix mit den heutigen Dateien erreichbar. Ein Stopp oder Zugriffsschutz auf `/qr/` in Coolify wäre ein manueller Zwischenschritt.

### 2. Die Unit-Tests aus dem Plan belegen das Akzeptanzkriterium „Container startet nicht mit Schul-Token“ nicht
- **Warum später teuer:** Der Plan testet nur die reine Funktion `assertDemoTokensSeparate`. Die Bedingung, die das Kriterium trägt, steht in `validate-runtime.mjs` Z. 47–52: `process.env.SN_INSTANCE === 'demo'`. Diese Datei ruft auf Top-Level `process.exit` auf und lässt sich nicht importieren. Zwei Pfade bleiben ungetestet: (a) `SN_ACCESS_MODE=open` beendet das Skript in Z. 24–27 mit Exit 0, bevor der Guard läuft. Eine Demo mit `open` hat keine Token-Prüfung, auch nicht die Trennung. (b) Wer die Bedingung auf `=== 'gs39'` oder `!== 'demo'` umbaut, bricht keinen der geplanten Tests.
- **Wann es beißt:** Beim ersten Refactor von `validate-runtime.mjs`, oder wenn jemand Coolify auf `SN_ACCESS_MODE=open` stellt, um schneller zu testen. Ein zweiter Fall: Ein Test mit hartkodierten Token-Strings bricht nach der nächsten Schul-Rotation, weil die Strings nicht mehr in `ENTRY_QR_SPECS` stehen. Dann ist er grün, obwohl er nichts mehr prüft, wenn er auf „wirft nicht“ geprüft wird.
- **Billige Gegenmaßnahme jetzt:**
  - Neue Datei `app/scripts/validate-access-shared.test.ts`, Muster wie `apply-demo-instance.test.ts` (Import `../scripts/validate-access-shared.mjs`, `allowJs` ist an). Die Schul-Token aus `ENTRY_QR_SPECS` importieren (`FEST_DEV_TOKEN`, `HEFT_DEV_TOKEN`), nie als Literal.
  - Zusätzlich 3 Fälle mit `child_process.spawnSync(process.execPath, ['scripts/validate-runtime.mjs'], { env, cwd: appRoot })` und explizit gebautem `env` (kein Erbe von `process.env`, damit CI-Variablen nichts verfälschen): (1) `SN_INSTANCE=demo` plus Schul-Token → Exit 1, stderr enthält `Schul-Instanz`; (2) `SN_INSTANCE=demo` plus fremder Token → Exit 0; (3) `SN_INSTANCE=demo` plus `SN_ACCESS_MODE=open` → Exit 0, damit das Verhalten dokumentiert ist. Der dritte Fall ist eine Entscheidung für Schritt 2: entweder so lassen und in `fuer-entwickler.md` als „Demo nie auf open“ notieren, oder den Guard vor die `open`-Abkürzung ziehen.
  - Der Plan schreibt „Kein skip/fixme“ und nennt zwei Unit-Fälle. Auf diese 2 + 3 Fälle erweitern.

### 3. Der Datenschutz-Satz ist ein Image-Inhalt, der Plan koppelt ihn trotzdem an einen bedingten Redeploy
- **Warum später teuer:** `app/content/legal/demo-datenschutz.ts` wird beim Build in die Seite gebacken. Die Textkorrektur (Todo `datenschutz-fotos`) ist live erst nach einem Redeploy sichtbar. Der Plan sagt aber: Redeploy „nur, wenn Coolify-Prüfung oder Smoke fehlschlägt“. Smoke-Punkt 3 erwartet „keinen Satz zu Platzhalterbildern“ erst nach neuem Deploy und schreibt den Live-Satz sonst auf. Das widerspricht sich: Entweder deployed man, oder Punkt 3 bleibt dauerhaft rot und das Akzeptanzkriterium 2 („Texte stimmen“) wird nie verifiziert. Mit Fund 1 ist der Redeploy ohnehin nötig, denn der Fix am Seed-Skript wirkt nur im neuen Image.
  Zweitens fehlt die Herkunft der Raumfotos: Aus dem Repo (`demo-seed/images/*.jpg`, PR #287) geht nicht hervor, ob sie generiert, Stock oder selbst fotografiert sind. Ein neuer Satz „zeigt Fotos“ oder „KI-generierte Bilder“ kann falsch sein.
- **Wann es beißt:** Beim Smoke-Lauf nach Schritt 3, wenn Punkt 3 nicht grün werden kann, ohne dass jemand die Regel „nur bei Fehlschlag“ bricht. Zweiter Fall: Eine Demo-Datenschutzseite behauptet etwas über Bildquellen, das nicht stimmt.
- **Billige Gegenmaßnahme jetzt:**
  - Plan ändern: Der Redeploy der Demo ist **geplant**, nicht bedingt. Er enthält Seed-Fix (Fund 1) und Datenschutz-Satz. Der Smoke läuft einmal davor (Ist) und einmal danach (Soll).
  - Den neuen Satz vor Schritt 3 mit Felix klären (Herkunft der Bilder). Bis dahin neutral formulieren, ohne Aussage zur Quelle, z. B. „mit erfundenen Texten und Beispielbildern“. Die Wörter „einfarbig“ und „Platzhalter“ dürfen im Text nicht mehr vorkommen, dann ist `curl … | grep -c einfarbig` → 0 ein eindeutiger Smoke-Befehl. `git grep einfarbig` findet heute nur diese eine Stelle, es gibt keinen Test, der den Satz festschreibt.

### 4. Smoke mit Schul-Token: kein sicherer Weg beschrieben, und die Doku existiert schon
- **Warum später teuer:** Smoke-Fehler Punkt 2 verlangt den Test mit dem Schul-Token, schreibt aber „Token-Werte nicht in Logs, Issue oder Plan schreiben“. Wer den Token von Hand ins Terminal oder in eine Chat-Zeile kopiert, landet in der Shell-History oder im Agenten-Log. Zusätzlich beschreibt das Todo `doku-entwickler` einen neuen Demo-Abschnitt in `anleitungen/fuer-entwickler.md`, aber Zeile 293, die Tabelle ab Zeile 683 und der Absatz „Feature-QA“ in Zeile 695 enthalten schon `SN_INSTANCE=demo`, den Token-Hinweis und Branch/Auto-Deploy. Ein neuer Abschnitt macht drei Stellen aus vier, die sich bei der nächsten Änderung widersprechen. Der Absatz nennt zudem nicht, dass `rotate:access-tokens` für die Demo tabu ist (der Plan nennt es).
- **Wann es beißt:** Bei der Ausführung des Smoke, und beim nächsten Leser der Anleitung, der zwei Demo-Abschnitte findet.
- **Billige Gegenmaßnahme jetzt:**
  - Schul-Token aus der Konstante lesen, nie anzeigen. Zeile für Zeile aus `app/`:
    ```bash
    node --input-type=module -e "import {ENTRY_QR_SPECS as S} from './lib/access-token-constants.mjs'; for (const s of S) console.log(s.token)" \
      | while read -r t; do curl -s -o /dev/null -D - "https://schulnavigator.mpz.schule/eintritt?t=$t" | grep -ci '^set-cookie: *sn_access'; done
    ```
    Erwartung: zweimal `0`. Der Token erscheint nicht in der Ausgabe. Das Skript als Zeile im Smoke-Block der Anleitung ablegen.
  - `doku-entwickler` umformulieren: bestehende Zeilen 293 und 695 ändern, keinen vierten Abschnitt anlegen. Ergänzen: Verbot `rotate:access-tokens` für die Demo, Smoke-Liste (inkl. Funde 1 und 3), Coolify-Soll, Ergebnis des Redeploys. Smoke-Block darf die Schul-Token nicht als Literale enthalten.

---

### Solide, kein Fund

- **Fehlerbehandlung im Seed-Skript:** `applyDemoInstance` bricht hart ab (Z. 53–57, 62–64, 75–77, 83–85, 92–94), kein stilles Weitermachen mit halbem Seed. Der Schalter `APPLY_DEMO_INSTANCE=1` plus `SN_INSTANCE=demo` ist doppelt gesichert und getestet.
- **IO-Abgrenzung:** `applyDemoInstance(appRoot, env)` nimmt Wurzel und Env als Parameter. Der Test läuft in einem `mkdtemp`-Verzeichnis, kein `fs`-Mock nötig.
- **Dockerfile:** `ARG SN_INSTANCE` steht in `builder` und `runner`, `ENV` ist in beiden gesetzt. Fehlt der Build-Wert in Coolify, bleibt der Default `gs39` und der Smoke auf Bildgröße (Plan, Smoke Erfolg Punkt 4) fängt das.
- **Runtime fail-closed:** `getAccessTokens()` liefert in Production bei fehlender oder fehlerhafter `SN_ACCESS_TOKENS` eine leere Liste (`access-tokens.ts` Z. 100–109). `DEV_FALLBACK_TOKENS` greift nur außerhalb von Production. Kein Weg von der Demo-Env zu den Schul-Token über den Fallback.
- **LFS:** `.gitattributes` trifft nur `public/stations/*.jpg` und `360/*`. Die Seed-Bilder unter `demo-seed/images/` sind normale Blobs, ein fehlender LFS-Smudge in Coolify macht sie nicht zu Pointern.
- **Dateien des Plans:** `validate-access-shared.mjs` exportiert `assertDemoTokensSeparate(tokens, specs)` mit injizierbarem `specs`. Kein Export-Problem, kein Refactor nötig.
