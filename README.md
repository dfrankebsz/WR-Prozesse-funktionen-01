# CampusPrint – Unternehmensabteilungen-Adventure (V5)

**GitHub-/Netlify-Projekt mit fünf spielbaren Abteilungen** für Wirtschaftslehre/Recht (Berufliches Gymnasium). Die Schülerinnen und Schüler erkunden ihre zugewiesene Abteilung zunächst allein und vervollständigen parallel das Arbeitsblatt `WR-Betriebliche Grundfunktionen_Ablatt.pptx`.

## Spielinhalt

| Raum | Skriptfolie | Interviews | Untersuchbare Dokumente | Mini-Missionen |
|---|---:|---:|---:|---:|
| Einkauf | 6 | 4 Personen | Lieferantenübersicht, Bestandskarte | 6 |
| Vertrieb | 7 | 4 Personen | Kundenanfrage, Reklamationsnotiz | 6 |
| Personal | 8 | 4 Personen | Teamübersicht, Weiterbildungsplan | 6 |
| Buchhaltung | 9 | 4 Personen | Rechnungsmappe, Liquiditätsübersicht | 6 |
| Produktion und Qualitätsmanagement | 10 | 4 Personen | Maschinenbelegungsplan, Prüfprotokoll | 6 |

**Ablauf:** Erst Gerätemodus (Handy / PC/Tablet) und zugewiesene Expertenabteilung auswählen. In dieser Abteilung mit Beschäftigten sprechen und die vier möglichen Fragen gezielt stellen: Hauptaufgabe, Kernaufgaben, Beruf, Ziele. Die Antworten sind auf unterschiedliche Personen verteilt. Bereits gestellte Fragen werden **violett mit Häkchen** markiert. Daneben können **genau zwei Dokumente pro Raum** für vertiefende Informationen untersucht werden. Die **sechs eigenständigen Mini-Missionen pro Raum** prüfen das Wissen unabhängig von den Interviews. Die freiwillige Skripthilfe blendet auf Knopfdruck die exakten Fachformulierungen ein.

Vorzeitiger Raumwechsel ist trotz noch unvollständiger Expertenarbeit möglich (nur eine Warnung). Der Fortschritt wird pro Abteilung geführt und im Lehrerbereich pro Raum angezeigt. XP, Coins, Level und Outfit-Auswahl gelten übergreifend für alle fünf Räume.

Die Gesprächsbeispiele beziehen sich auf das fiktive Textildruckunternehmen **CampusPrint**. Konflikte zwischen Einkauf/Produktion, Vertrieb/Produktion, Personal/Produktion, Einkauf/Buchhaltung sowie Buchhaltung/Vertrieb werden im Kontext angebahnt.

**Fachliche Prüfung:** In der bereitgestellten Lösungs-PowerPoint sind auf den Folien 6 und 7 die Texte zu den **Hauptaufgaben von Einkauf und Vertrieb vertauscht**. Im Lernspiel wurden diese fachlich korrekt zugeordnet. Die Klassenunterlagen sollten vor Unterrichtseinsatz entsprechend korrigiert werden. Produktion und Qualitätsmanagement sind hier aus didaktischen Gründen zu einer Expertengruppe zusammengefasst; organisatorisch kann das Qualitätsmanagement abteilungsübergreifend sein.

## In GitHub hochladen und mit Netlify bereitstellen

1. ZIP entpacken und die **enthaltenen Projektdateien direkt ins Stammverzeichnis** eines GitHub-Repositories hochladen. **Nicht die ZIP-Datei als eine einzige Datei** hochladen. Der Ordner `dist/` und lokale `node_modules/` sind bewusst nicht enthalten.
2. In Netlify **Add new project → Import an existing project → GitHub** wählen und das Repository verbinden.
3. Build-Vorgaben sind in `netlify.toml` eingerichtet: `npm run build`, Veröffentlichungsordner `dist`, Netlify Functions aus `netlify/functions`.
4. In Netlify unter **Project configuration → Environment variables** die Variable `TEACHER_ACCESS_CODE` als geheimen Wert von **mindestens 12 Zeichen** setzen. Den Code nicht in GitHub schreiben.
5. Neu deployen. Erst danach Schülerregistrierungen und Lehrerdashboard auf der echten Netlify-Seite testen.

**Kein Supabase, kein SQL-Editor, kein allgemeiner AUTH-Schlüssel.** Die serverseitige Speicherung nutzt `@netlify/blobs` innerhalb der Netlify Functions. Anmeldedaten und Sitzungen liegen serverseitig in Blobs; Passwörter werden mit `scrypt` und individuellen Salts geprüft. Sitzungen verwenden HttpOnly-Cookies. Der Lehrercode wird nur als Netlify-Umgebungsvariable benötigt.

## Rollen und Fortschritt

- **Gast:** Lokaler Fortschritt nur in diesem Browser, keine geräteübergreifende Speicherung.
- **Schülerkonto:** Klasse + Nickname + Passwort (mindestens acht Zeichen). Fortsetzen auf anderen Geräten ist nach Anmeldung möglich.
- **Lehrerzugang:** Über Profil → Lehrerzugang, mit dem Netlify-Code. Überblick je Klasse und Nutzer mit Fortschritt pro Raum; Fortschritt eines Nutzers oder aller Nutzer zurücksetzen, Konto entfernen, neues einmalig angezeigtes Passwort vergeben.
- Beim Wechsel von Gast zu neuem Schülerkonto bleiben Fortschritt, Interviews, bearbeitete Missionen und Auswahl der Expertenabteilung erhalten.
- Eine Lehrkraft sollte vor einer Kursdurchführung Testkonten und Testfortschritte zurücksetzen.

**Datenschutz-Hinweis:** Ausschließlich pseudonyme Nicknames verwenden, keine Klarnamen oder sensiblen personenbezogenen Angaben in Nicknames/Passwörtern. Vor realem Schuleinsatz müssen die organisatorischen Datenschutz- und Nutzungsanforderungen geklärt sein. Das Projekt ist ein Unterrichtsprototyp, kein geprüftes Schulverwaltungssystem.

## Steuerung

- PC/Mac: Pfeiltasten oder WASD, **E** für nahe Stationen, Klick auf Person/Dokument zum Hinlaufen; alle Gespräche und Missionen auch direkt über die Seitenleiste erreichbar.
- Android/iOS: Geräteauswahl „Handy“, sichtbares Touch-Steuerkreuz, Aktionstaste und klickbare Hotspots. Die Seitenleiste liegt unter dem Raum, Raumwechsel horizontal scrollbar.
- Über „? Hilfe“ kann die Darstellung jederzeit geändert werden.

## Technische Tests

- `npm run build` – kopiert `public/` in `dist/`.
- `npm test` – prüft fünf Räume, 20 Personen, zehn Dokumente, 30 Missionen sowie die akzeptierten Spielstände und Netlify-Konfiguration.
- Spielablauf in Chromium auf Desktop- und Handy-Bildschirmgröße durchgetestet, inklusive Raumwechsel, Fragenmarkierung und untersuchbaren Dokumenten.
- Registrierung, Anmeldung, Netlify-Blobs-Fortschritt und Lehreraktionen in simuliertem Backend geprüft. **Ein produktiver Netlify-Test sowie ein Test auf realen Apple-/Android-Geräten stehen noch aus.**

## Projektstruktur

```text
public/
  index.html                Browseroberfläche
  app.js                    Spiellogik, Interviews, Navigation, Benutzerbereich
  rooms-data.js             Alle fünf Räume, Gespräche, Missionsaufgaben, Hinweise
  adventure-data.js         Bestehende Einkauf-Missionen und Kleidung
  interviews.js             Bestehende Einkauf-Interviews
  mission-data.js           Einkaufsberufe für Zuordnungsaufgabe
  styles.css                Responsives Styling
  assets/                   Raumbilder und Icon
netlify/functions/          Auth, Fortschritt, Lehrerbereich
netlify/lib/shared.mjs      Validierung, Netlify Blobs, Sicherheit
scripts/build.mjs          Netlify-Build
netlify.toml                Deploy-Konfiguration
docs/Lehrkraft_Testpfad.md  Vorgehensweise für Inhaltsabnahme
```

**Redaktion und fachliche Abnahme:** Die Inhalte wurden aus den bereitgestellten CampusPrint/WR-Skriptfolien und der zuvor abgestimmten Abteilungsauswahl übernommen bzw. für Spielhandlungen didaktisch erweitert. Vor dem Unterricht mit den Lernenden prüfen. Entwicklung mit Unterstützung durch GPT-6, 26.11.2026.
