# Build- und Laufzeitkontext — Submodule und KI-Agenten

**Zielgruppe:** Entwickler und **Coding-Agenten** (Cursor, Claude Code, …), die am Schulnavigator arbeiten.

**Kurzregel:** Alles, was im **Docker-Image** oder zur **Laufzeit** der App gebraucht wird, muss unter [`app/`](../app/) liegen — nicht über Pfade wie `../auftraggeber/` oder `../protokolle/` angebunden werden.

---

## Auslöser (Coolify-Deploy, Mai 2026)

`npm run build` ruft `validate:tokens` auf. Das Skript las zuerst nur:

`../auftraggeber/material/UI-Vorschläge/colors_and_type.css`

Im Docker-Container ist `WORKDIR` `/app`, der Build-Kontext nur `app/` (`COPY . .`). Der Pfad wurde zu **`/auftraggeber/...`** aufgelöst — existiert im Image nicht → Build-Abbruch:

```text
validate:tokens: ENOENT: no such file or directory, open '/auftraggeber/.../colors_and_type.css'
```

**Fix im Repo:** Fallback auf [`app/scripts/reference/colors_and_type.css`](../app/scripts/reference/colors_and_type.css) (Referenzkopie im App-Verzeichnis).

---

## Repos neben der App

Im Hauptrepo [`flxln/schulnavigator`](https://github.com/flxln/schulnavigator) ist ein **Submodule** eingetragen ([`.gitmodules`](../.gitmodules)):

| Pfad | Repo | Inhalt (typisch) |
|------|------|------------------|
| [`protokolle/`](../protokolle/) | `schulnavigator-protokolle` | Gesprächsprotokolle, Analysen |

Das Archiv [`flxln/schulnavigator-auftraggeber`](https://github.com/flxln/schulnavigator-auftraggeber) (Gesprächsnotizen, Schul-Material, Design-Quellen, Roh-Panoramen) ist ein eigenes Repo. Es steht nicht mehr in `.gitmodules`. Ein Clone des Hauptrepos legt den Ordner `auftraggeber/` nicht an.

Beides ist Dokumentation und Auftraggeber-Material, kein Teil der Next.js-App und nicht im Produktions-Docker-Image.

Coolify klont oft nur das Hauptrepo (Submodules deaktiviert). Der Docker-Build-Kontext bleibt `app/`. `protokolle/` liegt eine Ebene darüber und landet nicht in `COPY . .`.

---

## Was gilt für Docker und Laufzeit

| Bereich | Build-Kontext / Image | `protokolle/`, Archiv `auftraggeber` |
|---------|------------------------|-------------------------------------------|
| Coolify / `docker build` in `app/` | nur `app/` | nicht enthalten |
| Laufzeit-Container (Next.js standalone) | nur gebautes `app/` | nicht mounten oder importieren |
| Lokale Entwicklung | `npm` in `app/` | `protokolle/` liegt im Clone. Das Archiv nur, wenn es separat geklont wurde |

**Deployment** ([ADR-001](./adr/001-hosting-coolify.md), [`anleitungen/fuer-entwickler.md`](../anleitungen/fuer-entwickler.md)): Base Directory **`/app`**, Dockerfile in `app/`.

---

## Pflichtregeln für KI-Agenten

1. **Keine Laufzeit-Abhängigkeit** von `auftraggeber/` oder `protokolle/` — weder in `import`, noch in Build-Skripten, `next.config`, Dockerfile oder Server-Code mit Pfaden wie `join(__dirname, '..', 'auftraggeber', …)` **ohne** Fallback unter `app/`.

2. **Build-Skripte** (`package.json` scripts, `app/scripts/*.mjs`): Wenn eine Quelle außerhalb von `app/` geprüft wird, **immer** eine Kopie oder Referenz **innerhalb** von `app/` vorsehen (wie bei Design-Tokens). Im Container muss der Build **ohne** Submodule durchlaufen.

3. **Assets für die Website** (Bilder, Audio, Video, JSON-Content): unter `app/public/`, `app/data/` o. ä. ablegen — nicht zur Laufzeit aus `auftraggeber/material/` streamen.

4. **Nach Übernahme aus dem Archiv:** Referenz-/Snapshot-Dateien in `app/` pflegen und in einer README unter dem Zielordner kurz dokumentieren (siehe [`app/scripts/reference/README.md`](../app/scripts/reference/README.md)).

5. **Submodule nicht „für Deploy mitdenken“** — kein `COPY ../auftraggeber` im Dockerfile, kein Erweitern des Build-Kontexts auf Repo-Root, außer es gibt einen expliziten, dokumentierten ADR dazu.

6. **`protokolle/`** niemals in Build oder Runtime einbinden — nur für Menschen/Planung.

---

## Wohin kopieren? (Orientierung)

| Bedarf | Ziel unter `app/` | Beispiel |
|--------|-------------------|----------|
| Design-Tokens (Build-Check) | `app/scripts/reference/` | `colors_and_type.css` |
| App-CSS (Runtime) | `app/app/` | `gs39-tokens.css` |
| Stationen-Daten | `app/data/` | `stations.json` |
| Raumbilder (Gyro) | `app/public/stations/` | `public/stations/{slug}.jpg` |
| Öffentliche Medien | `app/public/media/` | `public/media/{slug}/audio/…` |
| Dialog-Audio (geschützt) | `app/content/` | `content/dialog-audio/{slug}/` |
| QR-PNGs (generiert) | `app/public/qr/` | `npm run generate:qr` |

Die App nutzt die kopierte, versionierte Fassung im Hauptrepo. Originale der Auftraggeber-Unterlagen liegen im Archiv-Repo.

---

## Design-Tokens (Referenzimplementierung)

| Rolle | Pfad |
|-------|------|
| Original (Archiv-Repo, nicht im Clone) | `material/UI-Vorschläge/colors_and_type.css` in `schulnavigator-auftraggeber` |
| Eingecheckte Quelle für den Build | `app/scripts/reference/colors_and_type.css` |
| Runtime / Tailwind | `app/app/gs39-tokens.css` |
| Validierung | `npm run validate:tokens`. Liegt ein lokaler Checkout des Archivs unter `auftraggeber/`, wird der verglichen, sonst die Referenzkopie. |

Workflow bei Token-Änderung:

1. `app/scripts/reference/colors_and_type.css` anpassen
2. `app/app/gs39-tokens.css` synchronisieren
3. `cd app && npm run validate:tokens && npm run build`
4. Dieselbe CSS bei Bedarf ins Archiv-Repo übernehmen

---

## Checkliste vor PR / Deploy (Agenten)

- [ ] Kein neuer Code, der **nur** unter `../auftraggeber` oder `../protokolle` liegt und für Build/Runtime nötig ist
- [ ] `cd app && npm run build` erfolgreich (simuliert Coolify)
- [ ] Optional: `cd app && docker build -t schulnavigator-app .`
- [ ] Bei neuer externer Quelle: Kopie oder Referenz unter `app/` + README-Zeile

---

## Git LFS — `public/stations/*.jpg` (Juni 2026)

**Entscheidung (Option B, pragmatisch):** Keine History-Rewrite-Migration (`git lfs migrate import`). Die elf ursprünglichen 4:3-Platzhalter bleiben als normale Git-Blobs in der History; **neue** Panorama-Exporte unter `public/stations/` gehen ab dem ersten LFS-Push als LFS-Pointer ins Repo. Bloat in der History ist für dieses junge Repo akzeptabel.

| Thema | Regel |
|-------|--------|
| `.gitattributes` | `public/stations/*.jpg` → LFS (siehe [`app/.gitattributes`](../app/.gitattributes)) |
| Validierung | `validate:stations` prüft JPEG-Magic-Bytes — LFS-Pointer (~130 B Text) brechen den Build ab |
| Coolify / Docker | `COPY . .` kopiert nur **gesmudgte** Working-Copy-Dateien. Coolify muss LFS beim Clone smudgen (`git lfs pull` o. ä.). **Vor Massen-Rollout:** eine Datei deployen und Live-Room prüfen (siehe unten). |
| Erster LFS-Push | Nach Push: `https://schulnavigator.mpz.schule/raum/musik` — Bild sichtbar? Wenn kaputt: Build um `git-lfs` + `git lfs pull` vor `docker build` ergänzen und in [`anleitungen/fuer-entwickler.md`](../anleitungen/fuer-entwickler.md) dokumentieren. |

**Hinweis:** Roh-Panoramas liegen im Archiv-Repo unter `material/stationen-360-pano/` (nicht im Image). Export-Skript: `app/scripts/export-pano.mjs`, sofern das Archiv lokal unter `auftraggeber/` liegt. Die Kopie geht nach `app/public/stations/`.

---

## Verwandte Dokumente

- [`CLAUDE.md`](../CLAUDE.md) — Agenten-Einstieg, Verweis hierher
- [`anleitungen/fuer-entwickler.md`](../anleitungen/fuer-entwickler.md) — Coolify, Submodule-Fehler, Troubleshooting
- [`dokumentation/architektur.md`](./architektur.md) — UI-Tokens, Deployment
- [`dokumentation/content/verzeichnisstruktur.md`](./verzeichnisstruktur.md) — Content-Ablage (Autorenzone, Laufzeit, Slugs)
- [`app/AGENTS.md`](../app/AGENTS.md) — Regeln im npm-Projektroot
