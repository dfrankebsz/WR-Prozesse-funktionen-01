# CampusPrint – Einkaufs-Adventure V3

**Spielbarer Prototyp mit einem Raum: Einkauf.** Entwickelt für WR UE 1 und das Gruppenpuzzle; Stand: 26.11.2026.

## Spielprinzip: drei klar getrennte Angebote

### 1 · Interviews mit Mitarbeitenden – für das Skript

Die Lernenden befragen **Frau Kaya (Einkäuferin)**, **Herrn Roth (Einkaufsdisponent)**, **Frau Neumann (Sachbearbeiterin im Einkauf)** und optional **Jule (Qualitätssicherung)**. Je nach Person können sie folgende Fragen stellen:

- Was ist die Hauptaufgabe Ihrer Abteilung?
- Was sind die Kernaufgaben?
- Wie heißt Ihre Jobbezeichnung?
- Welche Ziele verfolgt Ihre Abteilung?

**Nicht jede Person kann alles beantworten.** Die Hauptaufgabe erklärt Kaya. Die Kernaufgaben ergeben sich erst aus den Gesprächen mit Kaya, Roth und Neumann. Die Ziele werden ebenfalls an unterschiedlichen Stellen deutlich. Jule beschreibt ergänzend den Zielkonflikt zwischen niedrigen Einkaufskosten und Qualität. Die Antworten sind bewusst natürlich und kontextbezogen. Die Lernenden übertragen die Erkenntnisse **selbst** in ihre Lücken auf **Folie 6** von `WR-Betriebliche Grundfunktionen_Ablatt.pptx`.

Zu jedem Bereich ist eine freiwillige Hilfe verfügbar: **„Hinweis zum Skript“** zeigt erst nach einem weiteren Klick die **genaue Formulierung** aus dem Unterrichtsskript. Die Hilfe gibt es direkt nach passenden Interviewantworten und über die separate Skriptübersicht.

### 2 · Sechs Mini-Missionen – Wissen anwenden

Die eigenständigen Mini-Missionen aus V1 sind zurück. Sie erscheinen in einem separaten Mission-Board und können ohne Gespräch, Schlüssel oder Rätsel direkt gestartet werden:

| Nr. | Mini-Mission | Mechanik |
| --- | --- | --- |
| 1 | Was gehört zum Einkauf? | Mehrfachauswahl |
| 2 | Ein Auftrag muss geplant werden | Schritte ordnen |
| 3 | Die Lieferantenentscheidung | Entscheidung / Einzelauswahl |
| 4 | Wer macht welchen Job? | Zuordnen |
| 5 | Rabatt oder Lieferfähigkeit? | Entscheidung / Einzelauswahl |
| 6 | Verantwortung beim Einkauf | Mehrfachauswahl |

Pro erstmalig richtig gelöster Mission **75 XP und 12 Coins**. Wiederholen ist möglich, bringt aber keine zusätzlichen Punkte. Die Aufgaben sind von den Interviews und Bonusrätseln vollständig **unabhängig**.

### 3 · Gegenstände und Point-and-Click-Boni – freiwillig

Materialregal, Planungstafel, Pinnwand, verschlossene Lernschublade, freigegebener Demo-PC, Briefumschläge, Budgetnotiz und Nachhaltigkeitsecke können erkundet werden. Die Rätselkette lautet:

**Stoffmuster untersuchen → Schlüssel finden → Lernschublade öffnen → PIN 7392 auf Zugangskarte finden → Demo-PC öffnen.**

Ein vertraulicher Personalbrief wird nicht für das Spiel geöffnet. Stattdessen ist ein ausdrücklich für Lernende bestimmter Musterbrief zugänglich. Budget- und Nachhaltigkeitsnotizen bieten Entscheidungen und verdeckte Zielkonflikte. **Keine Bonusaktivität sperrt notwendige Skriptinformationen oder die Mini-Missionen.**

### Spielwelt und Bedienung

- Begehbarer Einkaufsraum mit einer Spielfigur, Interviews (violette Symbole) und Bonusgegenständen (blaue Symbole).
- Erste Frage: **Handy** oder **PC/Tablet**. Umstellen später in der Hilfe möglich.
- Bewegung über **WASD/Pfeiltasten**, Klick/Touch auf Boden oder Gegenstände, Taste **E** und auf Handys per Steuerkreuz.
- XP, Coins, Avatar-Outfits, Level, Erfolge und Inventar; Notiz-Checkliste zur selbstständigen Kontrolle.
- Nur der **Einkaufsraum** ist implementiert. Die anderen vier Unternehmensabteilungen folgen erst nach Prüfung des Prototyps.

## GitHub und Netlify

1. ZIP **entpacken** und Inhalt **mit Ordnerstruktur** in ein GitHub-Repository hochladen. Im Repository müssen `package.json` und `netlify.toml` auf oberster Ebene liegen. `dist` und `node_modules` wurden bewusst nicht ins ZIP gepackt.
2. In Netlify das GitHub-Repository importieren (oder bei bestehender Site das aktualisierte Repository bereitstellen). `netlify.toml` setzt Build und Functions-Pfad automatisch.
3. Unter den Netlify-Umgebungsvariablen `TEACHER_ACCESS_CODE` als geheimen Wert von **mindestens zwölf Zeichen** anlegen. Nicht ins GitHub-Repository eintragen.
4. Bereitstellung ausführen. Für lokale statische Tests `npm run build`; für lokale Function-Tests `netlify dev` nutzen.

**Keine Supabase-Datenbank, kein SQL-Editor und keine allgemeine AUTH-Variable erforderlich.** Die Speicherung erfolgt mit **Netlify Functions und Netlify Blobs**.

### Benutzer und Fortschritt

- **Gastmodus** ohne Login mit lokalem Speicher im Browser.
- **Schülerzugang** mit Klasse, Nickname und Passwort (mindestens acht Zeichen). Angemeldete Lernende können von verschiedenen Geräten weiterspielen; Änderungen werden serverseitig gespeichert.
- **Lehrerzugang** über `TEACHER_ACCESS_CODE`. Pro Klasse können Fortschritte eingesehen, einzelne oder alle Fortschritte zurückgesetzt, Passwörter neu vergeben und Nutzerkonten gelöscht werden.
- Sicherheitsmechanismen aus V2 bleiben erhalten: scrypt-Passworthashes, HTTP-only-Sitzungscookies, serverseitige Login-Ratenbegrenzung. Keine Schüler-Klarnamen verlangen.
- **Bei der Umstellung von V2 auf V3** sind die Fachmissionen jetzt *andere* eigenständige Aufgaben. Bereits in V2 als abgeschlossen markierte gleichnamige Missionen können technisch weiter als abgeschlossen erscheinen; **vor einer neuen Unterrichtserprobung den Fortschritt im Lehrerzugang zurücksetzen**.

## Fachlicher Abgleich

Grundlage ist `WR-Betriebliche Grundfunktionen_Skript.pptx`, Folie 6 (Einkauf), und das dazugehörige Arbeitsblatt. In der Lehrkraft-PowerPoint sind die Hauptaufgaben der Folien **6 (Einkauf)** und **7 (Vertrieb)** gegeneinander vertauscht. Im Adventure ist die **fachlich richtige** Hauptaufgabe hinterlegt.

Zielkonflikte werden angedeutet: **Einkauf ↔ Produktion/Qualität** (Preis/Qualität), **Einkauf ↔ Buchhaltung** (Rabatt/Liquidität), **Einkauf ↔ Vertrieb** (Preis/Liefertermin). Der Schwerpunkt der Interviews bleibt jedoch *Abteilungswissen*, nicht die Lösung dieser Konflikte.

## Tests

```sh
npm install
npm run build
npm test
```

Das Spiel kann ohne Netlify-Backend als Gast in einem lokalen Webserver getestet werden. Die echten Netlify-Blobs-Datenbankfunktionen müssen nach dem Deployment geprüft werden; Tests mit simuliertem Backend beweisen kein produktives Netlify-Deployment. Vor schulweitem Einsatz Datenschutz, Auftragsverarbeitung, Aufbewahrungs-/Löschfristen und die Regelungen der Schule prüfen: Auch Klasse + Nickname + Fortschritt können personenbezogene Daten sein.

Die Raumgrafik wurde für den Prototyp eigens generiert. KI-gestützte Implementierung GPT-6, 26.11.2026. **Fachliche Freigabe durch die Lehrkraft.**
