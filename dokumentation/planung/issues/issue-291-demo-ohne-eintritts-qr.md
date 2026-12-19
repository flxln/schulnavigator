## Demo ohne Eintritts-QR

**Labels:** `tech`

`https://schulnavigator.mpz.schule` verlangt nach dem Redeploy vom 19. Dezember 2026 weiter einen Eintritts-QR. Ohne Cookie antworten `/` und `/raum/…` mit 307 nach `/eintritt`. Die Demo hat nur synthetische Daten (ADR-033, #282). Ein Entry-Gate schützt dort keine Schüler-Medien.

ADR-021 kennt `SN_ACCESS_MODE=open` bereits. Ohne Cookie ist der Hub-Modus `heft`. Die Schule auf `39-gs.mpz.schule` bleibt `gated`.

**Aufgaben:**
- [x] ADR-034: Demo läuft `open`, Schule bleibt `gated`
- [x] Doku und Agenten-Regel anpassen (ADR-033 Punkt Zugang, `fuer-entwickler.md`, `release-39-gs.mdc`)
- [ ] Coolify-Demo `q1a8t4zswynvgutbw9og5l7n`: `SN_ACCESS_MODE=open`, Redeploy von `main`
- [ ] Smoke: `/` ohne Cookie 200, Medien ohne Cookie erreichbar, GS39 weiter 307 nach `/eintritt`

**Akzeptanzkriterium:** Die Demo ist ohne Eintritts-QR nutzbar. `39-gs.mpz.schule` verlangt weiter den Entry-Token.

---

## Kontext

- ADR-033, ADR-021, #282
- Entscheidung Felix, 19. Dezember 2026: Eintritts-QR auf der Demo ist nicht nötig
- GitHub: [#291](https://github.com/flxln/schulnavigator/issues/291)
