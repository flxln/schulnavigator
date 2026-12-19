---
issue: 282
erstellt: 2026-12-19
prompt: 00_issue-triage-pipeline-routing
---

## Triage: Issue #282: Demo-Instanz, synthetischer Content und erster Redeploy

**Score:** A=2 B=2 C=1 D=1 → 6/8
**Stufe:** VOLL
**Prompt-Variante:** klassisch
**Empfohlener Pfad:** Qualität. B=2 betrifft Entry-Tokens und die Trennung der Schuldateien, dafür trägt 01b die hohe GLM-Stufe und die Härtung Opus.
**Aktiv:** Pfad A (Optimal)
**LIGHT-Pre-Mortem:** entfällt bei VOLL
**Datensensitivität:** intern (Repo und synthetischer Seed; der Gegenstand ist, Schuldaten von der Demo fernzuhalten)
**Doku-Root:** `dokumentation/`
**Branch:** feature/282-demo-synthetischer-content (aus `pipeline-git start`)
**Verifikationsprofil:** Erhöht (B=2)
**Kontingent-Refresh:** ok · 2026-12-19 00:42 CET
**Kontingentlage:** ⌘ First-party: ok, 25,4 % · ⌘ API: ok, 33,7 % · ◆ 5h: knapp, 98 % (Reset 2026-12-19 01:00) · ◆ 7d: ok, 13 % · ‡ 5h: ok, 1 % · ‡ Woche: ok, 25 % · ◇ Gemini: stale, Stand 2026-11-25 (damals 5h 21 %, Woche 7 %) · ◇ Claude+GPT: stale, Stand 2026-11-25 (damals 5h 0 %, Woche 51 %) · ◎: unbekannt · ⬡: nicht eingerichtet · stale: ja
**Stale:** `stammdaten.md`, Pfad `~/Projekte/hilfreiche-tools/feature-pipeline/_account/stammdaten.md`, Alter 31 Tage (aktualisiert 2026-11-18). Routing folgt dem Issue-Score, eine Portfolio-Policy liegt nicht vor. Die Prozentwerte von ⌘, ◆ und ‡ stammen aus dem Refresh. Die ◇-Zeilen in `kontingent.md` stehen auf dem 25. November 2026.
**Harness-Inventar:** stale (47 Tage, Stand 2026-11-02), Stand unbestätigt. ⬡ ist nicht eingeplant. Modellnamen aus der Triage-Vorlage vom 13. Dezember 2026 (GLM 5.4, Hydrogen). Das Inventar nennt noch GLM 5.3 und Gemini 3.8 Flash.
**Verifikationsinventar:** stale (47 Tage, Stand 2026-11-02), kein Blocker. Browser-Zugriff laut Datei ja (Claude in Chrome), Stand unbestätigt.
**Grok 4.7:** verfügbar (First-party ok). Keine Zelle in der Aktiv-Tabelle. Fallback für 01a und Simplify, falls ◆ 5h nach 01:00 noch knapp ist.
**Fable-Budget:** kein Lauf (C und D unter 2, Fable pausiert)
**GLM-Spur (Cline):** ja (01b, GLM 5.4)
**Gemini-Abo ◇:** Hydrogen für Semgrep, 4, 5a und 5b. Quote unbestätigt. Stammdaten: Google AI Pro, deshalb kein Carbon.
**Gemini Free Tier (◎):** nein (nicht eingerichtet)
**IONOS MPZ (⬡):** nein (Inventar, nicht bestätigt)
**Unknowns-Exploration vorab:** nein (C=1, D=1). Ablageweg und Fallback stehen in der Issue-Datei.

**Planungsstand:** `planung-abgleich --check` meldet Gleichstand und überspringt 23 Dateien ohne Frontmatter, darunter `issue-282-demo-synthetischer-content.md` (kein `status:`, kein `depends_on`). Die Abweichung zum GitHub-Body sieht der Abgleich deshalb nicht. GitHub (#282, offen, Labels `tech` und `content`, keine Kommentare) führt alle fünf Aufgaben offen und schreibt „Blockiert durch: #257“. Das Feld `blocked-by` ist leer. Die Issue-Datei auf `main` hat Seed, Ablage und Fallback abgehakt und hält fest, dass #257 den Seed nicht blockiert. #257 selbst ist offen (Lesepfad vom Content-Volume). Keine Triage, kein Plan, kein Pre-Mortem, kein Unknowns-Bericht. Der Seed ist vor dieser Triage auf `main` gelandet: Commit `e367d2c` (#282 Schritt 3), Merge PR #286, Raumfotos PR #287. Offen laut Issue-Datei: eigene Entry-Tokens und der erste Redeploy von `main` samt Smoke-Test in `anleitungen/fuer-entwickler.md`. Im Code liegen `app/scripts/apply-demo-instance.mjs` und `assertDemoTokensSeparate` in `app/scripts/validate-access-shared.mjs`.

### Warum A=2, B=2, C=1, D=1

- **A=2:** Dockerfile, Demo-Seed, Runtime-Prüfung der Tokens, UI- und Rechtstexte, Entwicklerdoku. Mehrere Module, keine neue Abhängigkeit und kein Schema.
- **B=2:** Eigene Entry-Tokens und das Akzeptanzkriterium, dass keine Datei der 39. GS auf `schulnavigator.mpz.schule` erreichbar ist. Ein Build ohne Demo-Seed oder mit den Schul-Tokens legt Schultexte auf die zweite Domain. Ein Image-Revert holt die Dateien zurück, die Frage bleibt Auth und Datenschutz.
- **C=1:** Das Akzeptanzkriterium ist prüfbar. Ablage (Seed im Image, `SN_INSTANCE=demo`, keine Host-Pfade unter `/data/schulnavigator/*`) und Fallback (GS39-JSON ist nicht akzeptabel) sind in der Issue-Datei entschieden. Tokens setzen und der Redeploy sind offen, aber nicht strittig. Der GitHub-Body ist der ältere Text.
- **D=1:** Seed-Skript und Token-Guard sind auf `main` und haben Tests. Der Coolify-Stand der Demo (altes Image, Auto-Deploy aus, Application `q1a8t4zswynvgutbw9og5l7n`, ADR-033) ist Betrieb, nicht nur Code.

Schule ist live (`39-gs.mpz.schule`). Der Score liegt bei 6, ein Abrunden käme nicht in Frage.

### Pfad A: Optimal (Qualität, mit ◆)

| Schritt | Modell | Harness | Effort | Abweichung? |
|---------|--------|---------|--------|-------------|
| 0 Plan | Composer 2.5 | Cursor ⌘ | `—` | Vollplan. Bestand auf `main` (PR #286, #287) als Ist aufnehmen |
| 01a Pre-Mortem | Sonnet 5.5 | Claude Code ◆ | `high` | ◆ 5h knapp (98 %). Erst nach dem Reset um 01:00 starten |
| 01b Pre-Mortem | GLM 5.4 | Cline ‡ | `high` | Inventar nennt noch GLM 5.3. Vorlage vom 13. Dezember 2026 setzt 5.4 |
| 2 Härten | Opus 5.5 | Claude Code ◆ | `high` | erst nach dem Reset des ◆-5h-Fensters. 7-Tage-Pool ist frei (13 %) |
| 3 Implementieren | Composer 2.5 | Cursor ⌘ | `—` | offener Rest: Demo-Tokens, Redeploy, Smoke, Doku |
| Semgrep | Hydrogen | Antigravity ◇ | `high` | ◇-Quote Stand 2026-11-25, unbestätigt |
| Simplify | Sonnet 5.5 | Claude Code ◆ | `high` | erst nach dem Reset des ◆-5h-Fensters |
| 4 Post-Mortem | Hydrogen | Antigravity ◇ | `high` | kein Carbon. Stammdaten: Google AI Pro, 31 Tage alt |
| 5a Abschließen | Hydrogen | Antigravity ◇ | `low` | ◇-Quote unbestätigt. Fallback Composer ⌘, wenn ◇ beim Lauf fehlt |
| 5b Branch schließen | Hydrogen | Antigravity ◇ | `medium` | gleiche Einschränkung wie 5a |

**Geschätzter Overhead:** 4 Modell-Läufe nach der Triage vor neuer Codezeile (0, 01a, 01b, 2). **Risiko wenn gewählt:** gering für Spec und Token-Schnitt. ◆ 5h kann 01a, 2 und Simplify um das Reset-Fenster verschieben.

### Pfad B: Günstig (Kosten, mit ◆)

| Schritt | Modell | Harness | Effort | Abweichung? |
|---------|--------|---------|--------|-------------|
| 0 Plan | Composer 2.5 | Cursor ⌘ | `—` | Vollplan, gleicher Ist-Stand wie in A |
| 01a Pre-Mortem | Sonnet 5.5 | Claude Code ◆ | `medium` | erst nach dem Reset des ◆-5h-Fensters |
| 01b Pre-Mortem | GLM 5.4 | Cline ‡ | `medium` | bei B=2 und C=1 zu niedrig |
| 2 Härten | Opus 5.5 | Claude Code ◆ | `high` | B=2, Härten bleibt |
| 3 Implementieren | Composer 2.5-fast | Cursor ⌘ | `fast` | Redeploy-Diff mit der schwächeren Stufe |
| Semgrep | Hydrogen | Antigravity ◇ | `low` | ◇ unbestätigt |
| Simplify | entfällt |  |  | Kosten-Pfad |
| 4 Post-Mortem | Hydrogen | Antigravity ◇ | `medium` | B=2, Audit dünner als in A |
| 5a Abschließen | Hydrogen | Antigravity ◇ | `low` | ◇ unbestätigt |
| 5b Branch schließen | Hydrogen | Antigravity ◇ | `medium` | keine |

**Geschätzter Overhead:** gleiche Schrittzahl, 01b und 3 und 4 eine Stufe schwächer. **Risiko wenn gewählt:** das Spec-Gutachten zum Token-Schnitt und zum Demo-Build läuft auf `medium`, Simplify entfällt.

### Pfad C: IONOS Sicher

| Schritt | Modell | Harness | Effort | Abweichung? |
|---------|--------|---------|--------|-------------|
| 0 Plan | Composer 2.5 | Cursor ⌘ | `—` | keine |
| 01a Pre-Mortem | Sonnet 5.5 | Antigravity ◇ | `high` | Claude+GPT-Pool, Quote vom 25. November 2026. Fallback Sonnet 5.5 ◆ |
| 01b Pre-Mortem | Qwen3.5-397B-A17B | ⬡ Aider | `—` | ⬡ nicht im Inventar |
| 2 Härten | Opus 5.5 | Claude Code ◆ | `high` | keine |
| 3 Implementieren | Composer 2.5 | Cursor ⌘ | `—` | keine |
| 4 Post-Mortem | Sonnet 5.5 | Antigravity ◇ | `high` | Claude+GPT-Pool, nicht ◆ |
| 5a Abschließen | Qwen3.5-9B | ⬡ Aider | `—` | ⬡ nicht im Inventar. Fallback Mistral-Small-24B |

**Geschätzter Overhead:** gleiche Schrittzahl wie A, ohne GLM-Spur. **Risiko wenn gewählt:** ⬡ ist nicht bestätigt. 01a und 4 liegen in derselben Claude-Familie.

### Pfad D: IONOS Radikal (VOLL)

| Schritt | Modell | Harness | Effort | Abweichung? |
|---------|--------|---------|--------|-------------|
| 0 Plan | Composer 2.5 | Cursor ⌘ | `—` | keine |
| 01a Pre-Mortem | Llama-3.3-70B | ⬡ Aider | `—` | ⬡ nicht im Inventar |
| 01b Pre-Mortem | Qwen3.5-397B-A17B | ⬡ Aider | `—` | andere Familie als 01a. ⬡ nicht im Inventar |
| 2 Härten | Qwen3.5-397B-A17B | ⬡ Aider | `—` | Opus-Ersatz. ⬡ nicht im Inventar |
| 3 Implementieren | Composer 2.5 | Cursor ⌘ | `—` | keine |
| 4 Post-Mortem | Llama-3.3-70B | ⬡ Aider | `—` | ⬡ nicht im Inventar. Fallback Qwen3.8-27B |
| 5a Abschließen | Qwen3.5-9B | ⬡ Aider | `—` | ⬡ nicht im Inventar. Fallback Mistral-Small-24B |

**Geschätzter Overhead:** gleiche Schrittzahl. **Risiko wenn gewählt:** keine GLM- und keine Gemini-Spur, Härtung ohne Opus, ⬡ nicht bestätigt.

### Abweichungen zwischen den Pfaden

| Schritt | Optimal (A) | Günstig (B) | Sicher (C) | Radikal (D) | Trade-off |
|---------|-------------|-------------|------------|-------------|-----------|
| 01a | Sonnet 5.5 ◆ `high` | Sonnet 5.5 ◆ `medium` | Sonnet 5.5 ◇ `high` | Llama-3.3-70B ⬡ | Urteilstopf gegen MPZ |
| 01b | GLM 5.4 ‡ `high` | GLM 5.4 ‡ `medium` | Qwen3.5-397B ⬡ | Qwen3.5-397B ⬡ | Spec-Tiefe gegen z.ai |
| 2 | Opus 5.5 ◆ `high` | Opus 5.5 ◆ `high` | Opus 5.5 ◆ `high` | Qwen3.5-397B ⬡ | Härtung gegen Claude-Abo |
| 3 | Composer 2.5 `—` | Composer 2.5-fast | Composer 2.5 `—` | Composer 2.5 `—` | Tempo beim Diff |
| 4 | Hydrogen ◇ `high` | Hydrogen ◇ `medium` | Sonnet 5.5 ◇ `high` | Llama-3.3-70B ⬡ | Audit-Familie |
| 5a | Hydrogen ◇ `low` | Hydrogen ◇ `low` | Qwen3.5-9B ⬡ | Qwen3.5-9B ⬡ | mechanisch |

### Aktiv: Pfad A (Optimal)

| Schritt | Modell | Harness | Effort | Abweichung? |
|---------|--------|---------|--------|-------------|
| 0 Plan | Composer 2.5 | Cursor ⌘ | `—` | Vollplan unter `.cursor/plans/`. Ist-Stand PR #286 und #287 aufnehmen |
| 01a Pre-Mortem | Sonnet 5.5 | Claude Code ◆ | `high` | parallel zu 01b. Erst nach Reset ◆ 5h (01:00) |
| 01b Pre-Mortem | GLM 5.4 | Cline ‡ | `high` | parallel zu 01a. Spec: Tokens, Demo-Build, keine Schuldatei erreichbar |
| 2 Härten | Opus 5.5 | Claude Code ◆ | `high` | nach 01a und 01b, nach Reset ◆ 5h |
| 3 Implementieren | Composer 2.5 | Cursor ⌘ | `—` | Demo-Tokens, Redeploy, Smoke, Doku |
| Semgrep | Hydrogen | Antigravity ◇ | `high` | nach dem Commit von Schritt 3. ◇ unbestätigt |
| Simplify | Sonnet 5.5 | Claude Code ◆ | `high` | nach Semgrep, nach Reset ◆ 5h |
| 4 Post-Mortem | Hydrogen | Antigravity ◇ | `high` | B=2, erhöhtes Profil. Kein Carbon |
| 5a Abschließen | Hydrogen | Antigravity ◇ | `low` | ◇ unbestätigt, sonst Composer ⌘ |
| 5b Branch schließen | Hydrogen | Antigravity ◇ | `medium` | Merge-Commit, nur dieser Issue-Branch |

Symbole in der Kette: ⌘, ◆, ‡, ◇. Die Verteilungsregel (mindestens zwei) ist erfüllt. ⊕ zählt nicht dagegen.

### Vorbedingungen / Blocker

| Kurztext | Status | Beleg |
|----------|--------|-------|
| Content-Volume #257 | entschieden | Issue-Datei auf `main`: Seed im Image, Volume folgt mit #257 und blockiert diesen Stand nicht. #257 ist offen, `blocked-by` auf GitHub ist leer |
| GitHub-Body älter als die Issue-Datei | entschieden | GitHub listet alle Aufgaben offen und „Blockiert durch: #257“. Die Datei hat Seed, Ablage und Fallback abgehakt. Triage schreibt GitHub nicht um |

### Routing-Gates

| Gate | Status | Beleg/Entscheidung |
|------|--------|--------------------|
| G1 | entfällt | C=1, D=1, keine Unknowns-Exploration. Wird der Token-Schnitt oder der Demo-Build in Schritt 0 strittig (C=2), neu bewerten |
| G2 | passiert | 01a und 01b liegen vor. Opus 5.5 hat den Plan gehärtet, 7/7 Funde. Kein Fable. Rotation der Schul-Token ist E1, nicht Teil von #282 |
| G3 | passiert | Basis `645c985`, Diff `b88a5c8`, 6 Dateien wie im Plan. Schritt 4 lief wegen B=2 auf Hydrogen ◇ `high`. Post-Mortem: 7/13 Todos, 6 Post-Merge offen, 1 Abweichung |

**Gate-Protokoll:** 2026-12-19, G2, Opus bestätigt, kein Fable. Belege: `dokumentation/reviews/pre-mortem/pre-mortem-1a-demo-synthetischer-content-282-2026-12-19.md`, `dokumentation/reviews/pre-mortem/pre-mortem-1b-demo-synthetischer-content-282-2026-12-19.md`, Plan lokal `.cursor/plans/issue_282_demo-synthetischer-content_d9677554.plan.md`. 2026-12-19, G3, Schritt 4 Hydrogen, Beleg `dokumentation/reviews/post-mortem/post-mortem-282-2026-12-19.md`.

### Begründung

Entschieden haben B und der Score 6. Die Demo darf aktuellem `main` folgen und dabei keine Datei und kein Entry-Token der 39. GS ausliefern. LIGHT würde das zweite Pre-Mortem und die eigene Härtung streichen, obwohl der Redeploy genau diese Grenze zieht. Der Seed ist schon auf `main`, der offene Rest (Tokens, Redeploy, Smoke) trägt dasselbe Risiko, deshalb bleibt die Stufe VOLL und der Plan ein Vollplan über den Ist-Stand. Aktiv ist Qualität in der Spalte „mit ◆“, weil ◆ nicht leer ist (5h knapp bis 01:00, 7 Tage bei 13 %). Pfad C und D sind nicht aktiv: ⬡ steht nicht im Inventar. Carbon entfällt, die Stammdaten nennen Google AI Pro.
