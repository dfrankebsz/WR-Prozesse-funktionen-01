# CampusPrint · Einkaufs-Adventure V2

**Spielbarer Prototyp mit einem Raum – Einkauf** · 26.11.2026 · WR UE 1 / Gruppenpuzzle

In diesem Lernspiel bewegen sich Lernende wie in einem einfachen Adventure durch ein illustrierbares Einkaufsbüro. Fachinformationen zu den Aufgaben, drei Berufen und drei Abteilungszielen werden überwiegend aus **Gesprächen, Dokumenten, Schreibtisch- und Pinnwanduntersuchungen sowie Entscheidungen** erschlossen. Die Schüler übertragen die Ergebnisse eigenständig in **Folie 6** der PowerPoint `WR-Betriebliche Grundfunktionen_Ablatt.pptx`.

**Wichtig:** Dieser Prototyp enthält **nur den Einkaufsraum**. Vertrieb, Personal, Buchhaltung und Produktion/Qualität werden erst nach einer gemeinsamen Erprobung ausgestaltet.

## 1. Was ist gegenüber V1 neu?

- **10 Interaktionspunkte**, darunter Mitarbeitende und untersuchbare Gegenstände; **6 Fachmissionen** für das Arbeitsblatt.
- Verzweigte Gespräche mit **Frau Kaya (Einkäuferin)**, **Maja Roth (Einkaufsdisponentin)**, **Herrn Neumann (Sachbearbeiter Einkauf)** und **Jule (Qualitätssicherung)**.
- Entscheidungen, etwa über Lieferantenauswahl, vertrauliche Dokumente, ungefragtes Öffnen oder Einsehen von Arbeitsunterlagen, Mengenrabatt und Liquidität.
- Kleine Adventure-Rätselkette: **Schlüssel beim Materialregal → Erlaubnis für Schublade → Zugangskarte → PIN für fiktiven Übungs-PC → Berufszuordnung**.
- Untersuchung von **Pinnwand, Arbeitsbrief, Budgetmappe und Nachhaltigkeitsecke**.
- **Inventar** sammelt gefundene Spuren; dafür gibt es zusätzliche XP und Coins. Missionsabschluss schaltet weitere Belohnungen und Erfolge frei.
- **Hinweis zum Skript** ist absichtlich zunächst **versteckt**: Erst ein Knopfdruck zeigt die fachlichen Formulierungen in ausfüllbarer Reihenfolge. So bleibt eigenständiges Erschließen das erste Angebot, Abschreiben bei Bedarf aber möglich.
- Zielkonflikte sind in die Handlung eingebaut, insbesondere **Einkauf ↔ Produktion/Qualität** (Preis versus Qualität) und **Einkauf ↔ Buchhaltung** (Mengenrabatt versus Liquidität).

Das Öffnen privater Post bzw. die ungefragte Einsicht in Geräte wird **nicht** als erfolgreicher Spielweg belohnt; die Figuren erläutern Datenschutz und gegenseitige Rücksichtnahme. Der PIN gehört ausschließlich zu einem **fiktiven Demo-System** der Spielwelt, nicht zu echten Unternehmensdaten.

## 2. Entpackte Dateien zu GitHub hochladen

1. Die ZIP-Datei lokal **entpacken**.
2. Auf GitHub ein **neues Repository** erstellen oder – beim Upgrade – die bisherigen Projektdateien ersetzen. Im Repository-Hauptverzeichnis müssen `package.json`, `netlify.toml` und `README.md` liegen.
3. GitHub: **Add file → Upload files** → **alle Dateien samt Ordnerstruktur** aus der ZIP hochladen → **Commit changes**.
4. `dist` und `node_modules` sind absichtlich **nicht** in der ZIP: Netlify erstellt den Build selbst. Es sind weniger als 100 Repository-Dateien.

## 3. Netlify verbinden / aktualisieren

1. In Netlify das GitHub-Repository über **Add new project → Import an existing project** verbinden. Wenn das Repository bereits verbunden ist, löst ein Commit eine neue Bereitstellung aus.
2. Build-Konfiguration (bereits in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
   - **Node-Version:** 22
3. Unter **Project configuration → Environment variables** für die Functions-Laufzeit setzen:

   | Variable | Wert |
   | --- | --- |
   | `TEACHER_ACCESS_CODE` | Eigener geheim gehaltener Code mit **mindestens zwölf Zeichen** |

4. Danach bereitstellen (**Deploy**). Der Code gehört **nie** in GitHub, `.env` oder Quelltext.

**Nicht erforderlich:** Supabase, SQL-Editor oder eine allgemeine `AUTH`-Variable. Benutzer- und Spielfortschritte werden durch **Netlify Functions + Netlify Blobs** verwaltet. Der Gastmodus ist auch ohne Cloud-Funktionen spielbar.

Beim Aktualisieren einer bestehenden V1-Site werden dieselben Netlify-Blobs-Stores weiterverwendet. Vorhandene Nutzer und bereits abgeschlossene Missionen bleiben grundsätzlich erhalten; neue Fundstücke starten leer. Für einen frischen Test kann die Lehrkraft den Fortschritt zurücksetzen.

## 4. Schüler und Lehrkräfte

### Lernende
- **Vor dem Start:** Handy oder PC/Tablet auswählen; die Darstellung wird entsprechend angepasst. Wechsel über „Hilfe“.
- **Steuerung:** WASD/Pfeiltasten, Klick/Tippen auf Stationen und Boden, Taste **E** bzw. **AKTION**. Auf dem Handy: eingeblendetes Steuerkreuz.
- **Spielweg:** sechs Fachmissionen, vier weitere Orte mit Spuren, verzweigte Gespräche, drei Rätselarten.
- **Abschreiben als Hilfestufe:** Pro Station „**Hinweis zum Skript – genaue Formulierung anzeigen**“ anklicken. Das PowerPoint-Arbeitsblatt wird **nicht automatisch ausgefüllt**.
- **Speicherung:** Gastmodus im Browser; Schülerkonto mit Klasse, Nickname und Passwort ab acht Zeichen ermöglicht Fortsetzung auf verschiedenen Geräten. Zur Sicherheit wird der lokale Spielstand bei der Abmeldung vom Schülerkonto gelöscht.

### Lehrkräfte
- **Profil → Lehrerzugang** mit dem in Netlify hinterlegten Code.
- Klasse, Nickname, Zahl abgeschlossener Fachmissionen, gefundene Spuren, XP und letzte Speicherung einsehen.
- Fortschritt einzeln oder für alle Nutzer zurücksetzen; Nutzerkonten entfernen; Schülerpasswörter neu setzen. Neue Passwörter werden nur einmal angezeigt.
- Passwort- und Sitzungsschutz: HTTP-only-Cookies, scrypt-gehashte Passwörter, einfache serverseitige Anmelderatenbegrenzung und Versionskennung für Progress-Resets.

## 5. Fachlicher Bezug zum hochgeladenen Skript

| Spielstation | Auszufüllender Bereich auf Folie 6 | Erschließungsform |
| --- | --- | --- |
| Materialregal | Hauptaufgabe | Bestandsliste lesen, Materialien und Dienstleistungen erschließen |
| Planungstafel | Drei Kernaufgaben | Gespräch mit Einkaufsdisponentin, Reihenfolge-Rätsel |
| Lieferantengespräch | Auswahl von Lieferanten / nichtwirtschaftliche Ziele | Gespräch und Entscheidung zu Qualität und Fairness |
| Bestell-PC | Drei typische Berufe | Mitarbeitergespräch, Schlüssel, Zugangskarte, PIN, Zuordnung |
| Budgetmappe | Zwei wirtschaftliche Ziele | Risikoabwägung zu Kosten, Versorgung und Liquidität |
| Nachhaltigkeitsecke | Soziale / ökologische Ziele | Hinweise lesen, Nachweise bewerten, Entscheidung treffen |

**Abgleichhinweis:** In der bereitgestellten **Lösungsversion** `WR-Betriebliche Grundfunktionen_Skript.pptx` sind auf **Folie 6 (Einkauf)** und **Folie 7 (Vertrieb)** die Texte zur **Hauptaufgabe vertauscht**. Im Spiel steht die fachlich richtige Einkaufshauptaufgabe. Dies sollte vor dem Unterricht in der Lehrkraft-PowerPoint korrigiert werden.

Bei Lernenden, die eine Station nicht selbstständig lösen, soll der **Hinweis-Knopf** helfen. Die Stationen und Gespräche können anschließend für das Experten-Gruppenpuzzle kurz zusammengefasst werden.

## 6. Testpfad und Technik

In `docs/Lehrkraft_Testpfad.md` steht ein kompakter Testablauf einschließlich Rätsellösung und aller sechs Stationen. Die wichtigsten Inhalte stehen in `public/adventure-data.js` (Fachinformationen) und `public/story.js` (Gespräche und Entscheidungen), die Spiellogik in `public/app.js`.

```bash
npm install
npm run build
npm test
```

Für lokale Tests der Functions kann die Netlify CLI mit **`netlify dev`** verwendet werden. Eine rein lokale HTML-Datei kann zwar den Gastmodus demonstrieren, **nicht** aber zuverlässig die Netlify-Blobs-Speicherung. Letztere ist erst in einer Netlify-Umgebung bzw. passend konfigurierten Netlify-Dev-Umgebung verfügbar.

**Interne Prüfungen der V2:** Statischer Build, 5 Inhalts-/Konfigurationstests, alle sechs Fachmissionen durchgespielt, PIN- und Schubladenrätsel sowie der Umgang mit privater Post in Chromium in Desktop- und Handy-Größe. Funktionen für Schülerkonten, Cloud-Fortschritt, Lehrerzugang, Rücksetzungen und Passwortwechsel wurden mit einem **simulierten Netlify-Blobs-Datenspeicher** getestet. **Nicht verifiziert** ist ein tatsächliches Deployment auf einer Netlify-Domain oder ein Gerätetest auf iOS/Safari; dies muss nach Veröffentlichung erfolgen.

## 7. Sicherheit und Datenschutz

- Für die Erprobung nur **Nicknames** verwenden, möglichst keine Klarnamen.
- Für den schulischen Einsatz die geltenden Datenschutzregelungen, nötige Vereinbarungen mit externen Dienstleistern, Datenschutzinformationen, Speicherung, Löschfristen und Datenstandorte prüfen. Nicknames in Verbindung mit Klassen und Lernfortschritt können **personenbezogene Daten** sein.
- Die Zugangskette im Spiel enthält **ausschließlich erfundene Zugangsdaten**. Sie ist kein Ratgeber zum Zugriff auf fremde Systeme.
- Lehrercode sicher verwahren. Für einen großflächigen öffentlichen Betrieb sind ergänzende Sicherheitsprüfungen sinnvoll.
- Spielpunkte dienen der Motivation, nicht der Leistungsbewertung.

**Grafik:** Die illustrierte Einkaufsraum-Szene wurde eigens für diesen Prototyp generiert und als WebP beigelegt. Weitere externe Bildrechte sind für diese Spielszene nicht erforderlich.

*Unterrichtsfachliche Verantwortung und Freigabe durch die Lehrkraft. KI-gestützte Implementierung mit GPT-6, 26.11.2026.*
