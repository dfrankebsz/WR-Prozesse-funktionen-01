# CampusPrint – Einkaufs-Adventure (Prototyp 01)

**Stand:** 26.11.2026 · Für WR UE 1 / Gruppenpuzzle am beruflichen Gymnasium

Ein **spielbarer Testraum** zur Erkundung der Abteilung **Einkauf**. Die Schüler bewegen ihre Spielfigur im Raum und lösen sechs Lernstationen. Auf dem Mobilgerät erscheint eine Touch-Steuerung mit vergrößertem Bildausschnitt, am PC/Tablet die Raumübersicht mit Pfeiltasten/WASD, Maus und Touch. Beim Spielstart kann die Darstellung gewählt werden.

**Wichtige Abgrenzung:** Dies ist **eine erste Testversion mit genau einem Raum**, nicht die vollständige Sammlung von fünf Lernspielen. Die übrigen Abteilungen sind noch nicht eingebaut. Die Qualität der Aufgaben kann nun im Unterricht getestet und überarbeitet werden.

## 1. ZIP nach GitHub hochladen

1. ZIP-Datei **entpacken**. Nicht die ZIP selbst als eine einzige Datei ins Repository legen.
2. GitHub öffnen und ein **neues Repository** anlegen (beispielsweise `campusprint-adventure`).
3. Im Repository **Add file → Upload files** wählen und **alle Dateien und Unterordner aus dem entpackten Projekt** hochladen. Die Datei `netlify.toml` muss im Repository-Hauptverzeichnis liegen.
4. Änderungen mit **Commit changes** speichern. Der Ordner `dist` ist bewusst **nicht enthalten**; Netlify baut ihn automatisch. Auch `node_modules` darf nicht hochgeladen werden.

## 2. Netlify verbinden

1. In Netlify **Add new project → Import an existing project** wählen und GitHub verbinden.
2. Das neu angelegte Repository auswählen.
3. Einstellungen überprüfen (stehen auch in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
   - **Node:** 22 (über Konfigurationsdatei vorgegeben)
4. Vor dem ersten Einsatz unter **Project configuration → Environment variables** folgende Variable anlegen:

   | Name | Wert |
   | --- | --- |
   | `TEACHER_ACCESS_CODE` | Ein **eigener, geheimer Code mit mindestens 12 Zeichen** |

   **Kein** allgemeiner `AUTH`-Schlüssel und **keine** Supabase-/SQL-Konfiguration erforderlich. Den Lehrercode **nicht** in die ZIP-Datei oder in GitHub eintragen. Die Variable muss für die **Functions-Laufzeit** verfügbar sein. Nach Änderungen an der Variable neu bereitstellen (Deploy).
5. **Deploy** ausführen. Erst über die veröffentlichte Netlify-Adresse funktionieren Schülerkonten und der Lehrerbereich. Während der lokalen Vorschau ist der Gastmodus verfügbar; die Netlify-Funktionen benötigen für lokale Kontentests eine Netlify-Dev-Umgebung.

**Technischer Hinweis:** Netlify setzt serverseitige Funktionen mit `@netlify/blobs` ein. Die Installation dieser npm-Abhängigkeit erfolgt bei der Netlify-Bereitstellung. Es ist keine separate Datenbankadministration nötig.

## 3. Funktionen der Testversion

### Lernende

- Anfängliche Geräteauswahl: **Handy** oder **PC/Tablet**; nachträglich über **Hilfe** umstellbar.
- Begehbarer Raum: Pfeile/WASD bzw. Steuerkreuz; Klick/Touch auf eine Station oder auf den Boden. Taste **E** bzw. **AKTION** in Stationsnähe.
- Sechs Missionen mit Fachinformationen und kleinen Interaktionen (Mehrfachauswahl, Reihenfolge, Zuordnung und Entscheidung).
- Aufgaben und Lösungen beziehen sich auf **Folie 6 (Einkauf)** im beigefügten Lückenskript `WR-Betriebliche Grundfunktionen_Ablatt.pptx` (die PowerPoint wird **nicht** verändert oder hochgeladen).
- XP, Coins, vier Outfits, vier Achievements und Level-Anzeige.
- Gastmodus: automatisches lokales Speichern im Browser (auf einem anderen Gerät nicht verfügbar).
- Anmeldung: **Klasse + selbstgewählter Nickname + Passwort** (mindestens acht Zeichen). Speicherung und Wiederaufnahme auf anderen Geräten.
- Persönliches Passwort ändern; Abmeldung.

### Lehrkraft

- Zugang durch `TEACHER_ACCESS_CODE` über **Profil → Lehrerzugang**.
- Lernfortschritt nach Klasse und Nickname, Aufgabenfortschritt und letzte Cloud-Speicherung.
- Einzelnen Fortschritt zurücksetzen, **alle Fortschritte** zurücksetzen, Nutzerkonto entfernen.
- Schülerpasswort zurücksetzen: Ein neues, zufälliges Passwort wird **einmalig** angezeigt und muss vertraulich weitergegeben werden. Alte Sitzungen werden ungültig.
- Lehrer- und Schülersitzungen verwenden sichere HTTP-only-Cookies; Passwörter werden mit scrypt und individuellen Salts gehasht.
- Die Zurücksetzung von Fortschritten wird mit einer serverseitigen Versionskennung abgesichert. Alte, noch im Browser gespeicherte Stände können eine Lehrkraft-Zurücksetzung nicht einfach rückgängig machen.

## 4. Stationen und Zuordnung zur PowerPoint

| Spielstation | Inhalt | PowerPoint-Arbeitsblatt |
| --- | --- | --- |
| Materialregal | Hauptaufgabe des Einkaufs; Material, Waren und Dienstleistungen | Folie 6 – Hauptaufgabe |
| Planungstafel | Drei Kernaufgaben in sinnvoller Reihenfolge | Folie 6 – Kernaufgaben |
| Lieferantengespräch | Lieferantenauswahl; faire Lieferbedingungen | Folie 6 – soziale/ökologische Ziele |
| Bestellterminal | Einkäufer/in, Sachbearbeiter/in Einkauf, Einkaufsdisponent/in | Folie 6 – typische Jobs |
| Budget-Check | Einkaufskosten senken und Materialversorgung sichern | Folie 6 – wirtschaftliche Ziele |
| Nachhaltigkeitsinsel | Umweltfreundliche Materialien und faire Lieferbedingungen | Folie 6 – soziale/ökologische Ziele |

**Quellenabgleich:** Im hochgeladenen *Lösungsskript* sind die Texte zur **Hauptaufgabe auf den Folien 6 (Einkauf) und 7 (Vertrieb) offenbar vertauscht**. Auf der Einkaufsfolie steht die Vertriebshauptaufgabe, auf der Vertriebsfolie die Einkaufshauptaufgabe. Für das Spiel wird die fachlich korrekte Einkaufsdefinition verwendet: „Der Einkauf sorgt dafür, dass das Unternehmen benötigte Materialien, Waren und Dienstleistungen zur richtigen Zeit und in geeigneter Qualität erhält.“ Bitte die PowerPoint-Lösungsversion an dieser Stelle überprüfen bzw. korrigieren.

Die übrigen Inhalte folgen dem bereitgestellten Lösungsskript. Mini-Aufgaben, Rollenspiele und Situationsbeispiele sind didaktische Ergänzungen.

## 5. Didaktischer Ablauf (UE 1)

Die Lernenden erkunden in Einzelarbeit die eigene Abteilung und füllen ihre Lückenfolie aus. In den späteren fünf vollständigen Räumen stellen die Lernenden in Expertengruppen ihre Ergebnisse gegenüber und erläutern diese danach im Gruppenpuzzle. Der Prototyp enthält **nur den Einkauf**. Eine Sperre für andere Räume ist für künftige Versionen nicht vorgesehen; der Fokus auf die zugewiesene Abteilung soll durch Aufgabenstellung und Benutzerführung erreicht werden.

## 6. Entwicklung und Tests

```bash
npm install
npm run build
npm test
```

Für lokale Netlify-Funktionen kann die **Netlify CLI** mit `netlify dev` verwendet werden; `npm run build` erzeugt nur den statischen Ordner `dist`. Die Website funktioniert ohne Netlify-Backend im **Gastmodus**. Die geschützten Konten und Netlify Blobs funktionieren erst in der Netlify-Umgebung bzw. einer korrekt eingerichteten Netlify-Dev-Umgebung.

**Geprüft für diese Lieferung:** JavaScript-Syntax, statischer Build, sechs erfolgreich abschließbare Aufgaben sowie die Bildschirmdarstellung in einem Chromium-Testbrowser (Desktop und Smartphone-Größe). Die serverseitigen Funktionen wurden mit einem **simulierten Netlify-Blobs-Datenspeicher** getestet: Registrierung, Anmeldung, Fortschritt, Passwort- und Gesamtzurücksetzung, Löschen von Nutzern. **Noch nicht geprüft** ist die tatsächliche Deploymentfunktion unter einer Netlify-Domain; sie muss nach Veröffentlichung getestet werden.

## 7. Datenschutz- und Sicherheitshinweise vor dem Unterricht

- Verwenden Sie **keine echten Schülernamen**, sondern nur einen Nicknamen und eine Klassenbezeichnung.
- Bei einer schulischen Nutzung ist zu prüfen, ob die Einrichtung Netlify als externen Hosting- und Speicherdienst nutzen darf; prüfen Sie insbesondere schulische Datenschutzvorgaben, erforderliche Vereinbarungen und Datenstandorte. Nicknames mit Lernfortschritt können dennoch personenbezogene Daten sein.
- Lehrercode geheim halten, nicht weitergeben, nicht in GitHub speichern. Ein individuelles, langes Passwort verwenden.
- Anmeldung und Lehrerbereich sind für die **Erprobung** umgesetzt, nicht als formal sicherheitszertifiziertes Produkt oder als System zur Leistungsbewertung.
- Die Software begrenzt fehlerhafte Anmeldeversuche einfach und schützt Verwaltungsaufrufe serverseitig. Für größeren öffentlichen Betrieb sind weiterführende Sicherheitsprüfung, Monitoring und gegebenenfalls WAF-/Rate-Limits sinnvoll.
- Gespeicherte Daten werden in Netlify Blobs abgelegt; Serverkosten und Limits richten sich nach dem gewählten Netlify-Tarif.

## 8. Projektstruktur

```text
campusprint-adventure/
├── netlify.toml
├── package.json
├── README.md
├── example.env
├── scripts/build.mjs
├── public/
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   └── assets/
│       ├── einkauf-raum.webp
│       └── favicon.svg
├── netlify/
│   ├── functions/
│   │   ├── auth.mjs
│   │   ├── progress.mjs
│   │   └── admin.mjs
│   └── lib/shared.mjs
└── tests/smoke.test.mjs
```

**Künstlerische Gestaltung:** Die Hintergrundgrafik des Einkaufsraums wurde für diesen Prototyp mit generativer KI erstellt; es werden keine externen Fotobibliotheken eingebunden. Der Quellcode, die Aufgaben und die Grafik können in der nächsten Iteration angepasst werden.
