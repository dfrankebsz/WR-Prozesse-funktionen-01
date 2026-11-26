# CampusPrint – Einkaufs-Adventure V4 (Interviews & Mini-Missionen)

**Lehrkräfte-Prototyp mit einem Raum: Einkauf.** Entwickelt für das WR-Gruppenpuzzle mit dem Lückenskript `WR-Betriebliche Grundfunktionen_Ablatt.pptx`, Folie 6. Stand: 26.11.2026.

## Spielprinzip

### 1 · Mitarbeitende interviewen und Skript ausfüllen

Im **neu illustrierten Einkaufsbüro sind alle vier Gesprächspartner tatsächlich sichtbar**. Ein Klick auf eine Person oder deren Sprechblase startet das Interview. Die Seitenleiste bietet denselben Zugriff. Die Lernenden wählen aus vier Fragen:

- Was ist die Hauptaufgabe Ihrer Abteilung?
- Was sind die Kernaufgaben?
- Wie heißt Ihre Jobbezeichnung?
- Welche Ziele verfolgt Ihre Abteilung?

**Bereits gestellte Fragen werden violett markiert**, mit einem Häkchen und der Kennzeichnung „gefragt“. Der Status ist bei Anmeldung geräteübergreifend gespeichert; im Gastmodus im lokalen Browser.

Frau Kaya erklärt übergreifende Beschaffung und Lieferantenauswahl; Herr Roth Bedarf, Mengen und Versorgung; Frau Neumann Bestellungen, Lieferungen und Dokumentation; Herr Brandt von der Qualitätssicherung schildert Zielkonflikte. Nicht alle Personen können alle Fragen beantworten. Die Schülerinnen und Schüler erschließen damit Hauptaufgabe, drei Kernaufgaben, drei Jobs, zwei wirtschaftliche Ziele und ökologische/soziale Ziele. Die Antworten sind erzählerisch. Bei Bedarf zeigt **„Hinweis zum Skript“** die genaue Formulierung aus dem Unterrichtsskript, erst nach einem zusätzlichen Klick.

### 2 · Sechs Mini-Missionen

Alle sechs bewährten Aufgaben bleiben als zweiter, eigenständiger Lernweg bestehen:

| Mini-Mission | Mechanik |
| --- | --- |
| Was gehört zum Einkauf? | Mehrfachauswahl |
| Ein Auftrag muss geplant werden | Reihenfolge |
| Die Lieferantenentscheidung | Einzelauswahl |
| Wer macht welchen Job? | Zuordnung |
| Rabatt oder Lieferfähigkeit? | Einzelauswahl |
| Verantwortung beim Einkauf | Mehrfachauswahl |

Erstmaliger Abschluss: 75 XP und 12 Coins, erneutes Üben jederzeit möglich.

**Es gibt keinerlei interaktive Gegenstände, Schubladen, Briefe, Bildschirme, Schlüssel oder Bonusgegenstände.** Die Raumgrafik zeigt zur realistischen Atmosphäre Möbel, Muster und Computer, diese sind aber nicht anklickbar. Interaktiv sind nur vier Personen und die sechs Mini-Missionen im Aufgabenboard.

## Bedienung

- Startauswahl **Handy** oder **PC/Tablet**.
- Bewegung über **WASD/Pfeiltasten**, Mausklick auf Boden, oder **Touch-Steuerkreuz**. Mit **E** bzw. AKTION eine Person in Reichweite ansprechen.
- Person direkt im Bild, Sprechblase oder Eintrag in der Interviewliste anwählen. Beim Auswählen bewegt sich die Figur zu einem erreichbaren Gesprächspunkt.
- XP, Coins, Level, Erfolge und Avatar-Outfits als spielerische Motivation.
- Gastmodus ohne Konto; Schülerkonten mit Klasse, Nickname und Passwort für synchronisierten Fortschritt.

## Github-Upload & Netlify

1. ZIP **entpacken** und Inhalt ins GitHub-Repository hochladen, wobei `package.json` und `netlify.toml` im Repo-Stammverzeichnis liegen. Das generierte `dist/` und `node_modules/` gehören nicht ins Repository.
2. In Netlify das GitHub-Repository importieren oder die bestehende Site damit aktualisieren. Die `netlify.toml` enthält die Build-, Publish- und Functions-Pfade.
3. Unter Netlify-Umgebungsvariablen `TEACHER_ACCESS_CODE` als geheimen Wert von **mindestens 12 Zeichen** festlegen. Nicht im Repo speichern.
4. Netlify deployen und Schülerlogin/Lehrerübersicht in der tatsächlichen Umgebung prüfen.

Keine Supabase-Datenbank, kein SQL-Editor und keine allgemeine AUTH-Variable: Die Serverfunktionen verwenden **Netlify Functions und Netlify Blobs**.

**Lehrkraftfunktionen:** Klassenübersicht, gestellte Fragen, Missionen und XP, Fortschritte löschen, Schülerkonten entfernen, Passwörter zurücksetzen. Im Browser wird ausschließlich Nickname und Klasse verlangt, keine Klarnamen. Prüfen Sie vor schulinternem Einsatz den Datenschutz und die Schulvorgaben (auch pseudonyme Nutzungsdaten können personenbezogen sein).

## Fachlicher Abgleich

Basis: `WR-Betriebliche Grundfunktionen_Skript.pptx` Folie 6 und das korrespondierende Arbeitsblatt. Die Hauptaufgaben von Einkauf und Vertrieb sind in der Lösungspowerpoint auf den Folien 6 und 7 gegeneinander vertauscht. Hier wird die fachlich korrekte Einkaufsaufgabe verwendet.

Zielkonflikte zwischen Einkauf und Produktion/Qualität (Preis / Qualität), Einkauf und Vertrieb (Termintreue) und Einkauf und Buchhaltung (Kapitalbindung) klingen in Interviews und Missionen an.

## Projekt prüfen

```sh
npm install
npm run build
npm test
```

Für einen wirklichen Cloud-End-to-End-Test müssen Netlify Functions und Blobs nach Deployment überprüft werden. Lokale Simulationen ersetzen keinen Test auf Netlify oder mit einem echten iPhone/Safari.

KI-Unterstützung: GPT-6, 26.11.2026. **Fachliche Freigabe und Einsatzverantwortung: Lehrkraft.**
