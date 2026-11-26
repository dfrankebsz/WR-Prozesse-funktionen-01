/** Gesprächs- und Detektivmechanik. Die Rätsel dienen nur zur Erschließung einer Schul-Fiktionswelt. */
import {PUZZLE_PIN} from './adventure-data.js';
const option=(label,next,clue='',finish='',choice='')=>({label,next,clue,finish,choice});
const scene=(title,text,options,mission=null,tag='ERKUNDEN')=>({title,text,options,mission,tag});
export function getScene(id,node='start',state={}){
 const has=f=>state.clues?.includes(f);
 switch(id){
  case 'regal':
   if(node==='start')return scene('Materialregal','Sie stehen vor Hoodies, Druckfarben und Verpackungen. Eine Lieferung wurde noch nicht bestätigt. Auf einem Regalbrett liegt eine Kiste mit Stoffmustern. Was sehen Sie sich an?',[
    option('Bestandszettel lesen','bestand','shelf'),option('Unter der Stoffmusterkiste nachsehen','kiste','key'),option('Welche Funktion erfüllt diese Abteilung?','funktion'),option('Zurück in den Raum','close')],'regal','GEGENSTAND');
   if(node==='bestand')return scene('Bestandszettel','„Leere Hoodies: 60 Stück. Für den Auftrag werden 180 benötigt. Druckfarben sind knapp. Für die Druckmaschine ist außerdem eine Wartung zu organisieren.“ Es geht also nicht nur um Ware: Auch eine Dienstleistung wird eingekauft.',[
    option('Was folgt daraus für den Einkauf?','funktion'),option('Weitere Gegenstände untersuchen','start')],'regal','FUNDSTÜCK');
   if(node==='kiste')return scene('Unter der Stoffkiste',has('key')?'Die Kiste wurde bereits bewegt. Den kleinen Schlüssel haben Sie sicher verwahrt.':'Zwischen zwei Stoffmustern liegt ein kleiner Schlüssel mit Anhänger: „Büro · Schublade“. Er wandert in Ihre Inventartasche.',[
    option('Wieder zum Regal','start'),option('Zur verschlossenen Schublade','go:schublade')],'regal','INVENTAR');
   if(node==='funktion')return scene('Was macht der Einkauf?','Wenn Hoodies, Farbe oder Wartung fehlen, kann CampusPrint nicht produzieren. Das Team muss herausfinden, was gebraucht wird, passende Angebote auswählen und rechtzeitig geeignete Waren und Leistungen bereitstellen.',[
    option('Verstanden – Auftrag notieren','done','shelf','regal'),option('Noch einmal ans Regal','start')],'regal','SCHLUSSFOLGERUNG');
   break;
  case 'plan':
   if(node==='start')return scene('Planungstafel','Maja Roth, Einkaufsdisponentin, zeigt auf den Fertigungsplan: „Ein Großauftrag ist da. Wenn wir einfach drauflos bestellen, gibt es teure Fehlkäufe. Wie würden Sie beginnen?“',[
    option('Maja nach ihrer Arbeit fragen','maja'),option('Die drei Haftnotizen sortieren','ordnen'),option('Zur Pinnwand gehen','go:notiz'),option('Zurück in den Raum','close')],'plan','GESPRÄCH');
   if(node==='maja')return scene('Maja Roth · Einkaufsdisposition','„Ich prüfe die benötigten Mengen und die Liefertermine. Unsere Einkäuferin vergleicht anschließend mögliche Anbieter. Im Einkauf werden dann Angebote, Bestellungen und Lieferungen bearbeitet. Heute fehlen für den Kundenauftrag noch 120 leere Hoodies.“',[
    option('Die drei Haftnotizen ordnen','ordnen'),option('Andere Orte erkunden','close')],'plan','BERUF IM ALLTAG');
   if(node==='ordnen')return {title:'Drei Haftnotizen',tag:'MINI-RÄTSEL',mission:'plan',text:'Bringen Sie die Schritte in eine sinnvolle Reihenfolge. Die Haftnotizen sind durcheinandergeraten.',puzzle:'order',options:[option('Zurück zu Maja','maja')]};
   if(node==='sortiert')return scene('Ablauf geklärt','Maja nickt: „Erst den Bedarf kennen, dann Lieferanten prüfen und danach Angebote bzw. Bestellungen bearbeiten. Genau so vermeiden wir, dass zu viel oder das Falsche bestellt wird.“',[
    option('Als Erkenntnis festhalten','done','tasks','plan'),option('Zurück in den Raum','close')],'plan','ERGEBNIS');
   break;
  case 'notiz':
   return scene('Pinnwand','Auf der öffentlich zugänglichen Pinnwand hängt eine Notiz: „Für 180 Hoodies liegen 60 Stück bereit. Den fehlenden Bedarf zuerst ermitteln.“ Daneben: „Der Büro-PC enthält Arbeitsunterlagen. Vor dem Öffnen bei Herrn Neumann fragen. Die Zugangskarte liegt in der Büroschublade.“',[
    option('Zur Planungstafel','go:plan'),option('Zum Büro-PC','go:terminal'),option('Zurück','close')],'plan','NOTIZ');
  case 'gespraech':
   if(node==='start')return scene('Frau Kaya · Einkauf','„Guten Tag! Ich vergleiche Angebote und spreche mit Lieferanten“, erklärt Frau Kaya. „Zwei Anbieter sind im Rennen: A ist günstig, allerdings gibt es wenig Angaben zur Stoffqualität und zu den Arbeitsbedingungen. B ist teurer, kann aber Prüfberichte vorlegen.“',[
    option('Fragen, was Frau Kaya beruflich macht','beruf','buyer'),option('Über die beiden Angebote entscheiden','wahl'),option('Lieferantenbrief ansehen','go:brief'),option('Zurück','close')],'gespraech','GESPRÄCH');
   if(node==='beruf')return scene('Frau Kaya · Einkäuferin','„Als Einkäuferin prüfe ich Lieferanten, Preise, Qualität und Konditionen. Herr Neumann übernimmt viele Bestellunterlagen; Maja plant Mengen und Termine. Bei einem niedrigen Preis allein werde ich skeptisch – besonders bei Stoffen, die später bedruckt werden.“',[
    option('Eine Lieferantenentscheidung treffen','wahl'),option('Zurück ins Büro','close')],'gespraech','BERUF IM ALLTAG');
   if(node==='wahl')return scene('Zwei Angebote – ein Entschluss','Der Kunde wartet. Der Vertrieb möchte eine schnelle Lieferung. Die Produktion warnt zugleich vor Ausschuss durch schlecht bedruckbare Stoffe. Wie gehen Sie vor?',[
    option('Nur wegen des niedrigen Preises sofort bei A bestellen','billig','','','cheap'),
    option('Preis, Lieferzeit, Qualität und Arbeitsbedingungen gemeinsam prüfen','abgewogen','fair','','balanced'),
    option('Ohne Vergleich die Bestellung ganz aufgeben','absagen','','','cancel')],'gespraech','ENTSCHEIDUNG');
   if(node==='billig')return scene('Was kostet wirklich weniger?','Frau Kaya: „Das klingt kurzfristig gut. Aber wenn die Hoodies beim Bedrucken beschädigt werden, steigen Ausschuss- und Reklamationskosten. Die Produktion ist noch nicht überzeugt.“',[
    option('Entscheidung überdenken','wahl'),option('Trotzdem zur Buchhaltung gehen','go:budget')],'gespraech','FOLGE');
   if(node==='absagen')return scene('Kein Material – kein Auftrag','Frau Kaya: „Wir dürfen Risiken prüfen, aber eine ungeprüfte Absage verhindert die Produktion. Vielleicht können wir erst Muster anfordern und die Angebote nachvollziehbar vergleichen.“',[
    option('Entscheidung überdenken','wahl')],'gespraech','FOLGE');
   if(node==='abgewogen')return scene('Lieferantenauswahl mit Augenmaß','Frau Kaya: „Gute Entscheidung. Ich bestelle vor einer großen Menge Materialmuster und lasse die Druckqualität prüfen. Der Preis bleibt wichtig – aber er ist nicht das einzige Ziel. Die Bedingungen bei den Lieferanten spielen ebenfalls eine Rolle.“',[
    option('Gespräch als Mission abschließen','done','supplier','gespraech'),option('Kollegin aus Qualität besuchen','go:qualitaet')],'gespraech','ERGEBNIS');
   break;
  case 'qualitaet':
   return scene('Jule aus der Qualitätssicherung','„Die billigsten Hoodies sind nicht automatisch die besten“, sagt Jule. „Bei schlechter Stoffqualität kann der Druck abblättern. Der Einkauf möchte Kosten sparen; wir brauchen dagegen verlässliche Qualität, damit die Kunden zufrieden sind.“',[
    option('Nachhaltigkeitsecke ansehen','go:umwelt'),option('Frau Kaya noch einmal sprechen','go:gespraech'),option('Zurück','close')],'gespraech','KOLLEGIN');
  case 'schublade':
   if(node==='start')return scene('Verschlossene Schublade','An Herrn Neumanns Schreibtisch befindet sich eine verschlossene Arbeitsschublade. Sie wissen nicht, ob Sie sie durchsuchen dürfen. Wie gehen Sie vor?',[
    option('Einfach ungefragt darin herumwühlen','ungefragt','','','desk-nosy'),
    option('Herrn Neumann um Erlaubnis fragen','fragen','drawerok','','desk-ask'),
    option('Den gefundenen Schlüssel benutzen','oeffnen'),
    option('Zurück','close')],'terminal','GEGENSTAND');
   if(node==='ungefragt')return scene('Nicht alles ist frei zugänglich','Herr Neumann unterbricht: „Bitte fragen Sie zuerst! Auch im Betrieb gehören vertrauliche Unterlagen nicht in fremde Hände. Die Arbeitsmaterialien für dieses Lernprojekt zeige ich Ihnen gern.“',[
    option('Um Erlaubnis bitten','fragen','drawerok'),option('Zurück','close')],'terminal','FOLGE');
   if(node==='fragen')return scene('Erlaubnis eingeholt','„Sie dürfen die Schublade mit den freigegebenen Lernunterlagen öffnen“, sagt Herr Neumann. „Ein kleiner Schlüssel liegt irgendwo bei den Materialmustern. Private Unterlagen bleiben selbstverständlich zu.“',[
    option('Schublade öffnen','oeffnen'),option('Schlüssel im Materialregal suchen','go:regal')],'terminal','GESPRÄCH');
   if(node==='oeffnen'){
    if(!has('drawerok'))return scene('Erst um Erlaubnis fragen','Die Schublade gehört zum Arbeitsplatz. Bevor Sie darin Arbeitsmaterialien lesen, sollten Sie den zuständigen Mitarbeiter um Erlaubnis bitten.',[option('Herrn Neumann fragen','fragen','drawerok')],'terminal','HINWEIS');
    if(!has('key'))return scene('Die Schublade ist abgeschlossen','Das Schloss bewegt sich nicht. Der passende Schlüssel ist angeblich bei den Stoffmustern zu finden.',[option('Materialregal untersuchen','go:regal')],'terminal','RÄTSEL');
    return scene('Die Schublade öffnet sich',`In der freigegebenen Lernmappe finden Sie die Zugangskarte für den Demo-PC: „Projektkonto – PIN ${PUZZLE_PIN}“. Daneben stehen die Rollen „Bestellung“, „Disposition“ und „Lieferantenverhandlung“.`,[
     option('Zugangskarte ins Inventar legen','karte','accesscard'),option('Zum Büro-PC','go:terminal')],'terminal','FUNDSTÜCK');
   }
   if(node==='karte')return scene('Zugangskarte gesichert',`Sie haben die Demo-Zugangskarte im Inventar: PIN ${PUZZLE_PIN}. Echte betriebliche Zugangsdaten dürfen nicht offen herumliegen – diese Karte ist ausdrücklich ein Teil des fiktiven Lernspiels.`,[
    option('Zum Bestell-PC gehen','go:terminal'),option('Zurück','close')],'terminal','INVENTAR');
   break;
  case 'terminal':
   if(node==='start')return scene('Bestell-PC · Herr Neumann','Herr Neumann, Sachbearbeiter im Einkauf, prüft Unterlagen am Rechner. Auf dem Bildschirm ist eine Anmeldemaske des Demo-Systems. Wie wollen Sie vorgehen?',[
    option('Herrn Neumann nach seiner Arbeit fragen','beruf'),
    option('Ungefragt auf seinen Bildschirm schauen','bildschirm','','','peek'),
    option('Um Erlaubnis für den Demo-PC bitten','freigabe','permission','','ask'),
    option('Demo-PC entsperren','login'),option('Zurück','close')],'terminal','GESPRÄCH');
   if(node==='beruf')return scene('Herr Neumann · Sachbearbeitung','„Ich bearbeite Bestellformulare, prüfe Unterlagen und verfolge Lieferungen. Maja achtet auf Mengen und Zeitpunkte. Frau Kaya verhandelt mit den Lieferanten. An unserem PC werden diese Aufgaben getrennt dokumentiert.“',[
    option('Zugang zum Demo-PC erfragen','freigabe','permission'),option('Zurück zum Schreibtisch','go:schublade')],'terminal','BERUF IM ALLTAG');
   if(node==='bildschirm')return scene('Ein kurzer Blick?','Herr Neumann klappt die sensiblen Fenster zu. „Bitte zuerst fragen. Hier könnten auch Kundendaten sichtbar sein. Den freigegebenen Demo-Bildschirm dürfen Sie gern verwenden.“',[
    option('Um Erlaubnis bitten','freigabe','permission'),option('Zurück','close')],'terminal','FOLGE');
   if(node==='freigabe')return scene('Der Demo-PC ist freigegeben','„Sie dürfen den Lernrechner benutzen“, sagt Herr Neumann. „Den vierstelligen Projekt-PIN finden Sie auf einer Karte in meiner Schublade. Die dürfen Sie nach Rückfrage mit dem passenden Schlüssel öffnen.“',[
    option('Demo-PC entsperren','login'),option('Zur Schublade','go:schublade')],'terminal','ERLAUBNIS');
   if(node==='login'){
    if(!has('permission'))return scene('Keine Freigabe','Zuerst muss der zuständige Mitarbeiter die Nutzung des Demo-PCs erlauben. Mit dem Zugangscode allein wäre der Zugriff nicht in Ordnung.',[option('Herrn Neumann fragen','freigabe','permission')],'terminal','HINWEIS');
    return {title:'Anmeldung am Demo-PC',tag:'PASSWORT-RÄTSEL',mission:'terminal',text:has('accesscard')?'Sie haben die Zugangskarte gefunden. Geben Sie den darauf notierten vierstelligen Demo-PIN ein.':'Eine vierstellige PIN ist erforderlich. Sie liegt auf der Zugangskarte in der verschlossenen Schublade.',puzzle:'pin',options:[option('In der Schublade nachsehen','go:schublade'),option('Zurück zu Neumann','start')]};
   }
   if(node==='offen')return scene('Bestell-PC · Rollenübersicht','Sie sehen ein freigegebenes Übungssystem. Drei Rollen sind eingetragen. Wer plant den Bedarf, wer bearbeitet Bestellungen, und wer führt Lieferantengespräche?',[
    option('Die Rollen zuordnen','zuordnen'),option('Mit Neumann darüber sprechen','beruf'),option('Zurück','close')],'terminal','DOKUMENT');
   if(node==='zuordnen')return {title:'Wer macht was?',tag:'ZUORDNUNGSRÄTSEL',mission:'terminal',text:'Lesen Sie die drei Berufsaufgaben aus dem Gespräch und ordnen Sie die typischen Jobbezeichnungen zu.',puzzle:'jobs',options:[option('Zur Rollenübersicht','offen')]};
   if(node==='zugeordnet')return scene('Team kennengelernt','„So arbeiten wir“, fasst Herr Neumann zusammen. „Die Zuständigkeiten unterscheiden sich je nach Betrieb. Aber die drei Jobbezeichnungen passen zu den Aufgaben, die Sie gerade gesehen haben.“',[
    option('Berufskarten als Mission abschließen','done','jobs','terminal'),option('Zurück','close')],'terminal','ERGEBNIS');
   break;
  case 'brief':
   if(node==='start')return scene('Brief auf dem Besprechungstisch','Zwei Umschläge liegen nebeneinander: „An Einkauf – Lieferantenangebot“ und „Privat – Personalabteilung“. Keiner ist geöffnet. Wie verhalten Sie sich?',[
    option('Den privaten Umschlag öffnen','privat','','','private-open'),
    option('Frau Kaya fragen, ob das Einkaufsangebot geöffnet werden darf','fragen','letterok','','letter-ask'),
    option('Das Einkaufsangebot öffnen','oeffnen'),option('Zurück','close')],'budget','FUNDSTÜCK');
   if(node==='privat')return scene('Privat bleibt privat','Der Umschlag gehört nicht zum Einkauf. Eine Kollegin weist darauf hin: „Private Post und Personalunterlagen sind vertraulich.“ Sie lassen ihn verschlossen.',[
    option('Zum Einkaufsangebot zurück','start'),option('Frau Kaya um Erlaubnis fragen','fragen','letterok')],'budget','FOLGE');
   if(node==='fragen')return scene('Erlaubnis zum Lesen','Frau Kaya: „Ja, der an den Einkauf gerichtete Angebotsbrief ist für diese Schulung freigegeben. Lesen Sie ihn. Dann verstehen Sie, warum die Buchhaltung manchmal Einwände hat.“',[
    option('Angebotsbrief öffnen','oeffnen'),option('Zurück','close')],'budget','GESPRÄCH');
   if(node==='oeffnen'){
    if(!has('letterok'))return scene('Vor dem Öffnen Rücksprache halten','Der Brief ist an den Einkauf adressiert. Holen Sie dennoch das Okay der zuständigen Einkäuferin ein, bevor Sie die Schulungsunterlagen lesen.',[option('Frau Kaya fragen','fragen','letterok')],'budget','HINWEIS');
    return scene('Das Angebot',`„1000 Hoodies – 12 % Mengenrabatt; vollständige Vorauszahlung.“ Im kleinen Ausdruck steht: „Benötigte Menge im aktuellen Auftrag: 120 Stück.“ Ein günstiger Stückpreis bedeutet also nicht automatisch eine günstige Gesamtentscheidung.`,[
     option('Angebot mit Budgetmappe abgleichen','go:budget','letter'),option('Angebot als Spur sichern','sichern','letter')],'budget','DOKUMENT');
   }
   if(node==='sichern')return scene('Angebot notiert','Sie haben die Informationen für Ihre Fallakte gesichert. Ein Mengenrabatt könnte Kosten senken – allerdings würde eine Vorauszahlung viel Geld binden.',[
    option('Zur Budgetmappe','go:budget'),option('Zurück','close')],'budget','INVENTAR');
   break;
  case 'budget':
   if(node==='start')return scene('Budgetmappe · Nachricht aus der Buchhaltung','Auf einer freigegebenen Mappe steht: „Bitte Liquidität beachten – große Vorratsbestellungen sind nur bei ausreichender Finanzierung sinnvoll.“ Außerdem warnt die Produktion: Ohne Hoodies steht die Druckmaschine still.',[
    option('Ziele von Einkauf und Buchhaltung vergleichen','ziele','budget'),
    option('Eine Einkaufsentscheidung treffen','wahl'),
    option('Lieferantenangebot lesen','go:brief'),option('Zurück','close')],'budget','DOKUMENT');
   if(node==='ziele')return scene('Was muss gleichzeitig gelingen?','Die Einkaufsleitung möchte möglichst günstige Konditionen. Die Produktionsleitung braucht verlässliche Materiallieferungen. Die Buchhaltung mahnt: Für den Alltag müssen Geldmittel verfügbar bleiben. Ein hoher Mengenrabatt kann die Liquidität belasten.',[
    option('Eine Entscheidung treffen','wahl'),option('Zurück zur Mappe','start')],'budget','SCHLUSSFOLGERUNG');
   if(node==='wahl')return scene('Mengenrabatt oder Liquidität?','CampusPrint benötigt jetzt 120 Hoodies. Der Lieferant gewährt nur bei 1000 Stück einen hohen Rabatt und verlangt sofortige Vorauszahlung. Was schlagen Sie vor?',[
    option('Ohne Prüfung sofort alle 1000 Stück bezahlen','risk','','','cash-risk'),
    option('Benötigte Menge bestellen und Staffelpreise oder Zahlungsziel verhandeln','smart','budget','','cash-smart'),
    option('Gar kein Material bestellen','stop','','','cash-stop')],'budget','ENTSCHEIDUNG');
   if(node==='risk')return scene('Viel Vorrat, wenig Geld','Die Buchhaltung meldet Bedenken an. Geld wäre gebunden, und überschüssige Hoodies müssten gelagert werden. Außerdem droht Materialmangel an anderen Stellen.',[option('Einkaufsentscheidung ändern','wahl')],'budget','FOLGE');
   if(node==='stop')return scene('Die Maschine wartet','Die Produktion meldet Stillstand, weil Material fehlt. Selbst günstige Kosten helfen nicht, wenn Kundenaufträge nicht erfüllt werden können.',[option('Einkaufsentscheidung ändern','wahl')],'budget','FOLGE');
   if(node==='smart')return scene('Kompromiss gefunden','Die Buchhaltung stimmt zu, dass CampusPrint kleinere Teilmengen und bessere Zahlungsbedingungen prüft. So kann der Einkauf Kosten beachten und die Materialversorgung sicherstellen – ohne die Liquidität unnötig zu belasten.',[option('Entscheidung festhalten','done','cash','budget'),option('Zurück','close')],'budget','ERGEBNIS');
   break;
  case 'umwelt':
   if(node==='start')return scene('Nachhaltigkeitsecke','Neben der Pflanze stehen Stoffmuster und eine Karte „Ressourcen schonen“. Im Gespräch fällt der Satz: „Nicht alles, was kurzfristig billig ist, ist langfristig gut für Beschäftigte und Umwelt.“',[
    option('Hinweise zu Rohstoffen lesen','rohstoffe','eco'),
    option('Über faire Lieferbedingungen nachdenken','fair'),
    option('Eine Beschaffungsentscheidung treffen','wahl'),option('Zurück','close')],'umwelt','GEGENSTAND');
   if(node==='rohstoffe')return scene('Stoffmuster und Recyclingbox','Eine Karte informiert: „Sorgfältig ausgewählte Materialien können Abfall verringern. Bei der Lieferantenauswahl achten wir nach Möglichkeit auf nachvollziehbare Herkunft und Umweltauswirkungen.“',[
    option('Faire Arbeitsbedingungen untersuchen','fair'),option('Eine Entscheidung treffen','wahl')],'umwelt','FUNDSTÜCK');
   if(node==='fair')return scene('Herkunft und Arbeitsbedingungen','Frau Kaya hat eine Notiz hinterlassen: „Nichtwirtschaftliche Ziele spielen ebenfalls eine Rolle: Umweltfreundlichere Materialien und faire Bedingungen bei unseren Lieferanten fördern. Belege und Nachweise prüfen, nicht nur Werbeversprechen glauben.“',[
    option('Jetzt entscheiden','wahl'),option('Zurück zur Ecke','start')],'umwelt','NOTIZ');
   if(node==='wahl')return scene('Letzte Entscheidung','Zwei Lieferanten bieten ähnliche Preise. Einer kann Herkunft und Arbeitsbedingungen nicht erklären. Beim anderen gibt es nachvollziehbare Nachweise. Was passt zu den Unternehmenszielen?',[
    option('Nur auf Werbesprüche hören','versprechen','','','eco-ads'),
    option('Angaben und Nachweise prüfen, Umwelt und Fairness berücksichtigen','bewusst','eco','','eco-smart')],'umwelt','ENTSCHEIDUNG');
   if(node==='versprechen')return scene('Werbung ist noch kein Nachweis','Eine Kollegin fragt: „Wie können wir beurteilen, ob der Anbieter wirklich umweltfreundlich arbeitet?“ Sie sollten die Aussagen zunächst prüfen.',[option('Entscheidung überdenken','wahl')],'umwelt','FOLGE');
   if(node==='bewusst')return scene('Verantwortungsbewusste Beschaffung','Sie prüfen Umweltinformationen und Arbeitsbedingungen der Lieferanten und achten zugleich auf Preis, Qualität und Versorgung. Nicht alle Ziele lassen sich immer gleichzeitig vollständig erreichen.',[option('Mission abschließen','done','climate','umwelt'),option('Zurück','close')],'umwelt','ERGEBNIS');
   break;
 }
 return scene('Spur im Einkaufsbüro','Diese Stelle ist noch nicht Teil der Testgeschichte.',[option('Zurück','close')],null,'HINWEIS');
}
export const ORDER_TASKS=['Material- und Warenbedarf ermitteln','Lieferanten vergleichen und auswählen','Angebote einholen, Bestellungen auslösen und Lieferungen überwachen'];
export const JOB_ROLES=['Einkäufer/in','Sachbearbeiter/in Einkauf','Einkaufsdisponent/in'];
export const JOB_TASKS=['Verhandelt mit Lieferanten und vergleicht Konditionen.','Bearbeitet Bestellungen und Lieferunterlagen.','Plant erforderliche Mengen und Liefertermine.'];
