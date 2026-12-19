# ADR-034: Demo ohne Eintritts-QR

**Datum:** 2026-12-19
**Status:** entschieden
**Issue:** [#291](https://github.com/flxln/schulnavigator/issues/291)
**Entscheider:** Felix, 19. Dezember 2026
**Ergänzt:** [ADR-033](./033-demo-instanz-schulnavigator-mpz-schule.md) Punkt 4 (Zugang); [ADR-021](./021-zugangsmodus-konfigurierbar.md) Sub-Entscheidung 3
**Bezug:** [ADR-021](./021-zugangsmodus-konfigurierbar.md) (`SN_ACCESS_MODE`)

## Kontext

ADR-033 hat `https://schulnavigator.mpz.schule` zur Demo- und Testinstanz gemacht. Punkt 4 verlangte eigene Entry-Tokens, weil die Domain vorher die Schul-Instanz war und ADR-021 den damaligen Pilot auf `gated` festgelegt hatte. Nach #282 zeigt die Demo nur synthetische Texte und Medien. Es gibt keine Schüler-Medien und keine personenbezogenen Schuldaten.

Am 19. Dezember 2026 leitete die Live-Demo ohne Cookie `/` und `/raum/…` weiter nach `/eintritt`. Für einen Beispielrundgang mit erfundenen Inhalten ist dieser Eintritts-QR unnötig. Die Schule auf `https://39-gs.mpz.schule` bleibt davon unberührt.

## Entscheidung

1. **Die Demo läuft mit `SN_ACCESS_MODE=open`.** Besucherinnen und Besucher öffnen `https://schulnavigator.mpz.schule` ohne Eintritts-QR. Hub, Räume, synthetische Medien und Dialog-Audio sind ohne Cookie `sn_access` erreichbar.
2. **Die Schule bleibt `gated`.** `https://39-gs.mpz.schule` behält Entry-Token, Cookie und Media-Gate. `release/39-gs` wird für diese Entscheidung nicht verschoben.
3. **`SN_INSTANCE=demo` bleibt Pflicht.** Build und Laufzeit der Demo-Application `q1a8t4zswynvgutbw9og5l7n` setzen weiter `SN_INSTANCE=demo`. `open` ersetzt das Gate, nicht den synthetischen Seed.
4. **Demo-Tokens dürfen in Coolify stehen bleiben.** Sie werden im Modus `open` nicht geprüft. Wer die Demo wieder schließt, setzt `SN_ACCESS_MODE` zurück auf `gated` und braucht dann die Demo-Tokens, nicht die der Schule.
5. **Hub-Modus ohne Cookie ist `heft`.** Das folgt ADR-021: alle Stationen sind von Anfang an wählbar.

## Begründung

- Das Gate aus ADR-005/007 schützt den Einladungslink-Charakter der Schule. Auf der Demo gibt es nichts Einzuladendes außer erfundenem Content.
- ADR-021 hat `open` genau für Deployments ohne Token-Gate vorgesehen. Die Demo ist ein solches Deployment.
- Ein eigener Demo-QR wäre Pflege ohne Schutzwirkung und blockiert Vorführungen.

## Verworfene Alternativen

- **Demo weiter `gated` mit eigenem Token:** Entspricht ADR-033 Punkt 4, verlangt aber weiter einen QR oder Einladungslink für öffentliche synthetische Inhalte.
- **Gate im Code nur für `SN_INSTANCE=demo` abschalten:** Umgeht den vorhandenen Schalter `SN_ACCESS_MODE` und vermischt Instanzprofil mit Zugang.
- **Schule ebenfalls öffnen:** Die Schul-Instanz hat Schüler-Medien hinter dem Cookie. Das bleibt `gated`.

## Konsequenzen

- **Coolify Demo:** `SN_ACCESS_MODE=open` als Laufzeitvariable. Danach bewusster Redeploy von `main`. Auto-Deploy bleibt aus.
- **Coolify GS39:** `SN_ACCESS_MODE` unverändert weglassen oder `gated`.
- **`validate-runtime.mjs`:** Bei `open` endet der Start vor dem Token-Guard. Die Trennung der Schul-Tokens greift auf der offenen Demo nicht. Der Seed hängt weiter an `SN_INSTANCE=demo`.
- **Doku:** `anleitungen/fuer-entwickler.md`, `.cursor/rules/release-39-gs.mdc`, `dokumentation/architektur.md`, `dokumentation/dsgvo.md`, ADR-033 Statuszeile.
- **ADR-021 Sub-Entscheidung 3** galt für `schulnavigator.mpz.schule` als damaligen Pilot. Der Pilot ist `39-gs.mpz.schule` und bleibt `gated`.
