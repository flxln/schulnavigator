# Schulnavigator — Architekturentscheidungen (Index)

Jede wichtige Entscheidung wird als eigenständiger ADR (Architecture Decision Record) im Ordner [`adr/`](./adr/) abgelegt. Diese Datei dient als Übersicht und Pflegeort.

## Übersicht

| Nr. | Titel | Status | Datum |
|---|---|---|---|
| [001](./adr/001-hosting-coolify.md) | Hosting: MPZ-VPS (IONOS) mit Coolify | entschieden | 2026-05-07 |
| [002](./adr/002-frontend-nextjs.md) | Frontend: Next.js (App Router), TypeScript, Tailwind | entschieden | 2026-05-21 |
| [003](./adr/003-content-mvp-json-directus.md) | Content: JSON (MVP), Directus langfristig; kein Custom-Admin. **Directus-Zielbild und Admin-Verbot ersetzt durch ADR-032** | entschieden, teilweise ersetzt durch ADR-032 | 2026-05-21 |
| [004](./adr/004-video-hosting-mpz.md) | Video: MPZ-Server; YouTube optional nach Rechtsklärung | entschieden | 2026-05-21 |
| [005](./adr/005-zugangskontrolle-token.md) | Zugang: Entry-Token, Modi fest/heft, In-App-Scanner | entschieden | 2026-05-21 |
| [006](./adr/006-raum-viewer-gyro-hotspots.md) | Raum-Viewer: Gyro (Standard), Hotspots, Tap-Fallback; Portrait `alpha`/Armschwenk, Mobil-Härtung (#56), Gimbal-Lock (#85) in [architektur.md](./architektur.md) | entschieden | 2026-05-22 |
| [007](./adr/007-zugangskontrolle-cookie.md) | Zugang: HttpOnly-Cookie + Middleware (ergänzt ADR-005 Speicher/Durchsetzung) | entschieden | 2026-05-22 |
| [008](./adr/008-eintritt-in-app-scanner.md) | Eintritt: In-App-Scanner auf `/eintritt/scan` (ergänzt ADR-005 Entry-UX; Nachtrag 2026-05-30) | entschieden | 2026-05-22 |
| [009](./adr/009-hub-isometrisch.md) | Startseite: isometrischer Schulhaus-Hub + GS39 UI; Nachträge #83/#84 — **Hub-Darstellung ersetzt durch ADR-016** | ersetzt durch ADR-016 | 2026-05-27 |
| [016](./adr/016-hub-frontansicht-39gs.md) | Startseite: Frontansicht GS39 als Schulhaus-Hub (SVG-Outline, Slot-Map); Portal = klassenzimmer | entschieden | 2026-06-10 |
| [010](./adr/010-dialog-cutscene-gated-audio.md) | Dialog: gated Audio (`/api/dialog/…`), Playlist ein `<audio>`; UI-Cutscene → ADR-011 | entschieden | 2026-05-27 |
| [011](./adr/011-dialog-mascot-hotspots.md) | Dialog-UI: Maskottchen-Hotspots, Gyro an, Sprechblase; Steuerung TopBar/Chip ([#72](https://github.com/flxln/schulnavigator/issues/72)) — Punkt 6 ergänzt durch ADR-013 | entschieden | 2026-05-28 |
| [012](./adr/012-tablet-ipad-responsive-layout.md) | Tablet/iPad: responsive Layout per Breakpoints (Epic #74–#78) | entschieden | 2026-06-14 |
| [013](./adr/013-dialog-blase-mitpan.md) | Dialog-Blase folgt Maskottchen beim Panning (Option C, ergänzt ADR-011 Pkt. 6) | entschieden | 2026-05-28 |
| [014](./adr/014-mascot-size-json.md) | Dialog-Maskottchen: `mascotSize` normiert in JSON, px-Render via `effectiveDisplayH` (ergänzt ADR-011 Pkt. 2) | entschieden | 2026-06-10 |
| [015](./adr/015-dialog-bubble-json.md) | Dialog-Sprechblase: `dialog.bubble` (Position/Größe, `followPan`), optional `segmente[].tail` (ergänzt ADR-011/013) | entschieden | 2026-06-10 |
| [017](./adr/017-externe-medien-hotspot-marker.md) | Externe Medien (`link`, `embed`), Hotspot-Icons; Stufe 1–3 live (#98–#100, #109) | entschieden | 2026-06-10 |
| [018](./adr/018-360-sphere-viewer.md) | 360°-Sphere-Viewer (PSV v5) + Flat-Viewer-Koexistenz per `viewer`-Flag; Spike-first | entschieden | 2026-06-11 |
| [019](./adr/019-coach-fortschritt-einblendung.md) | Coach: fortschritts-getriggerte Maskottchen-Einblendungen (getrennt vom Dialog); Schwellwert-Trigger, `duo-split`, modus-getrennter Seen-State, Layer-Vertrag; keine Migration | entschieden | 2026-06-14 |
| [020](./adr/020-hub-wegweiser-aussen-stationen.md) | Hub: Wegweiser-Slots für Schulhof + Turnhalle; 12 Stationen; Slot-Vertrag frame/hitFrame/chipAnchor/rotation | entschieden | 2026-06-14 |
| [021](./adr/021-zugangsmodus-konfigurierbar.md) | Zugang: Modus `open`/`gated` konfigurierbar, Tokens aus ENV, Embedding/CSP (ergänzt ADR-005/007) | entschieden | 2026-06-15 |
| [022](./adr/022-mpz-studio-internes-ingest-tool.md) | MPZ Studio: internes Ingest-/Pflege-Werkzeug, Dev-only, Secret-Header (Ausnahme/ergänzt ADR-003 „kein Custom-Admin"; nur MPZ, nicht Lehrkräfte); Produktionsmodus ergänzt durch ADR-032 | entschieden | 2026-06-16 |
| [023](./adr/023-sphere-startblick.md) | Sphere-Viewer: optionaler Startblick `startYaw` / `startPitch` (ergänzt ADR-018) | entschieden | 2026-06-16 |
| [024](./adr/024-flat-startpan.md) | Flat-Viewer: optionaler horizontaler Startausschnitt `startPanX` (ergänzt ADR-006) | entschieden | 2026-06-16 |
| [025](./adr/025-coach-audio-autoplay.md) | Coach-Audio: Autoplay mit iOS-Fallback, `quelle` + gated API (ergänzt ADR-019) | entschieden | 2026-06-20 |
| [026](./adr/026-dialog-text-only-segmente.md) | Dialog: Text-only-Segmente (`quelle` optional), Tap-Advance, Studio-Default ohne Audio (ergänzt ADR-010/011) | entschieden | 2026-06-24 |
| [027](./adr/027-schuelermedien-nicht-in-git.md) | Schüler-Medien nicht in Git; Deploy-Trennung Code (GitHub) vs. Medien (rsync → IONOS-VPS) | entschieden | 2026-06-24 |
| [028](./adr/028-main-und-release-39-gs.md) | `main` ist der Stamm; die Schule deployt von `release/39-gs` (Auto-Deploy aus). Ersetzt die Branch-Freeze-Regel; Punkt 4 ersetzt durch ADR-033 | entschieden | 2026-11-02 |
| [029](./adr/029-runtime-datenpfad-directus.md) | Runtime-Datenpfad: Directus per Fetch + Data-Cache (Option b); Fallback `stations.json` | ersetzt durch ADR-032 (Directus-Teil) | 2026-11-02 |
| [030](./adr/030-migrationsstrategie-content-freeze.md) | Migrationsstrategie JSON ↔ Directus und Content-Freeze (Pilot-Liste, Merge, Commit-Klassen) | ersetzt durch ADR-032 (Directus-Teil) | 2026-11-02 |
| [031](./adr/031-medien-storage-directus-proxy.md) | Medien-Storage: Directus-Uploads hinter Cookie-gated App-Proxy (b-Proxy); koexistierend mit Bahn B | ersetzt durch ADR-032 (Directus-Teil) | 2026-11-03 |
| [032](./adr/032-mpz-studio-produktions-admin.md) | MPZ Studio als schmales Produktions-Admin statt Directus: Konten pro Person, Content-Volume, Lesen zur Request-Zeit, Medien hinter dem Cookie; CMS-Umfang ausgeschlossen | entschieden | 2026-11-03 |
| [033](./adr/033-demo-instanz-schulnavigator-mpz-schule.md) | `schulnavigator.mpz.schule` als Demo- und Testinstanz (Branch `main`, nur synthetische Daten, eigene Volumes); Host-Pfade der Schule nur an der GS39-Application. Zugang ergänzt durch ADR-034 | entschieden | 2026-11-03 |
| [034](./adr/034-demo-ohne-eintritts-qr.md) | Demo ohne Eintritts-QR: `SN_ACCESS_MODE=open` auf `schulnavigator.mpz.schule`; Schule bleibt `gated` | entschieden | 2026-12-19 |

## Konventionen

- **Dateinamen:** `NNN-kebab-case-titel.md`, fortlaufend nummeriert
- **Status:** `offen` → `entschieden` → ggf. `ersetzt durch ADR-XXX`
- **Vorlage:** [`adr/000-template.md`](./adr/000-template.md)
- Einmal getroffene und entschiedene ADRs werden **nicht überschrieben**, sondern bei Bedarf durch neue ADRs ersetzt (Status: `ersetzt durch …`).

## Architektur-Zielbild (Kurz)

```
MVP (bis 26.06.):     Next.js  ←  JSON + Medien im Repo
Ab ADR-032:          Next.js  ←  Content-Volume (Studio-Produktionsmodus), Fallback JSON im Image

Zugang:  /eintritt?t=…  →  Cookie sn_access (mode: fest | heft, ADR-007, #23)
Fest:    Entry (Kamera/In-App) → Frontansicht-Hub (ADR-016) + Scanner für Räume
Heft:    Entry im Heft → Hub mit allen Stationen (alle Fenster klickbar)

Station: /raum/[slug] → Gyro-Viewer + Hotspots (Tap-Fallback); normales Querformat-Foto
/stationen → Stationsliste (ADR-016, Epic #58)
```

Offen: YouTube-Freigabe (Recht, siehe ADR-004); H5P (Domain + DSB); Datenschutzerklärung um Drittanbieter-Absatz (Delightex, Book Creator); Mandanten-Modell für weitere Schulen. Echtes Kamera-AR: Post-Fest (nicht ADR-006). ADR-017 Stufe 1–3 live; Book Creator Lesewelt (#128); Delightex Demo `pc-raum`.
