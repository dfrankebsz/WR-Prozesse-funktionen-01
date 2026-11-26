/** Freiwillige Point-and-Click-Bonusabenteuer. Kein Zugang zu Skriptinfos ist hiervon abhängig. */
import {PUZZLE_PIN} from './adventure-data.js';
const option=(label,next,clue='',choice='')=>({label,next,clue,choice});
const scene=(title,text,options,tag='GEGENSTAND',puzzle='')=>({title,text,options,tag,puzzle});
export function getScene(id,node='start',state={}){
 const has=x=>(state.clues||[]).includes(x);
 switch(id){
  case 'regal':
   if(node==='start')return scene('Materialregal','Zwischen Hoodies, Druckfarben und Versandkartons liegt eine Stoffmusterkiste. Daneben hängt eine Bestandsliste. Wo sehen Sie nach?',[
    option('Die Bestandsliste lesen','bestand','shelf'),option('Unter die Stoffmusterkiste schauen','kiste','key'),option('Wieder in den Raum','close')]);
   if(node==='bestand')return scene('Bestandsliste','Auftrag: 180 Hoodies. Bestand: 60 Hoodies. 120 fehlen. Die Liste verrät auch: Nicht nur Stoffe und Verpackungen werden beschafft – sogar die Wartung einer Druckmaschine muss organisiert werden.',[option('Zurück zum Regal','start')],'NOTIZ');
   if(node==='kiste')return scene('Eine kleine Entdeckung',has('key')?'Der kleine Schlüssel liegt bereits in Ihrem Inventar.':'Unter der Kiste liegt ein Schlüssel mit einem Etikett „Lernschublade“. Er passt wahrscheinlich zum Schreibtisch.',[option('Zur Schublade gehen','go:schublade'),option('Zum Regal','start')],'FUNDSTÜCK');
   break;
  case 'plan':
   if(node==='start')return scene('Planungstafel','Auf der Tafel steht der Auftrag „180 bedruckte Hoodies“. Die Produktion hat nur 60 leere Hoodies gemeldet. Die Materialbeschaffung muss vor dem Druckstart organisiert werden.',[
     option('Haftnotiz am Rand lesen','haftnotiz','board'),option('Zurück','close')],'PINNWAND');
   if(node==='haftnotiz')return scene('Haftnotiz zur Zusammenarbeit','„Vertrieb: Kundenwunsch und Liefertermin. Disposition: Menge. Einkauf: Lieferanten. Produktion: Qualität und Druck.“ Vier Abteilungen müssen zusammenarbeiten – unterschiedliche Prioritäten sind normal.',[option('Zurück','close')],'HINWEIS');
   break;
  case 'notiz':
   return scene('Pinnwand','Zwischen Fotos hängt ein Hinweis für die freiwillige Detektivmission: „Zur Übungssoftware führt eine vierstellige PIN. Die Zugangskarte ist in der Lernschublade am Schreibtisch.“',[
    option('Schublade suchen','go:schublade','note'),option('Zurück','close')],'SPURENSUCHE');
  case 'schublade':
   if(node==='start')return scene('Schublade am Schreibtisch','An der Schublade hängt gut lesbar „Lernmaterial – für Besucher freigegeben“. Sie ist verschlossen. Was tun Sie?',[
    option('Versuchen, die Schublade ohne Schlüssel aufzuziehen','zu'),option('Den gefundenen Schlüssel verwenden','oeffnen'),option('Zurück','close')],'BONUS-RÄTSEL');
   if(node==='zu')return scene('Abgeschlossen','Die Schublade lässt sich nicht ohne Schlüssel öffnen. Vielleicht liegt er bei den Stoffmustern.',[option('Zum Regal','go:regal'),option('Zurück','close')],'HINWEIS');
   if(node==='oeffnen'&&!has('key'))return scene('Ein Schlüssel fehlt','Die Schublade bleibt zu. Auf dem Schlüsselanhänger in der Nähe der Stoffmuster könnte ein Hinweis stehen.',[option('Zum Materialregal','go:regal'),option('Zurück','close')],'RÄTSEL');
   if(node==='oeffnen')return scene('Lernschublade geöffnet',`Sie finden die Zugangskarte für den Demo-PC mit dem Code ${PUZZLE_PIN}. Daneben liegt eine Karte „Keine echten Zugangsdaten – nur für das Lernspiel“.`,[
     option('Zugangskarte mitnehmen','karte','accesscard'),option('Zum Demo-PC gehen','go:terminal')],'BONUS-FUNDSTÜCK');
   if(node==='karte')return scene('Zugangskarte gesichert',`Der PIN ${PUZZLE_PIN} liegt in Ihrer Inventartasche. Sie können damit den freigegebenen Übungs-PC entsperren.`,[option('Zum Demo-PC','go:terminal'),option('Zurück','close')],'INVENTAR');
   break;
  case 'terminal':
   if(node==='start')return scene('Übungs-PC','Auf dem Bildschirm steht: „CampusPrint-Trainingssystem – ohne persönliche Daten“. Eine vierstellige PIN wird verlangt. Wo finden Sie sie?',[
     option('PIN eingeben','login'),option('Pinnwand ansehen','go:notiz'),option('Zurück','close')],'BONUS-RÄTSEL');
   if(node==='login')return scene('Demo-PC entsperren','Geben Sie die vier Ziffern von der Zugangskarte ein.',[option('Zurück','start')],'CODE-RÄTSEL','pin');
   if(node==='offen')return scene('Trainingssystem geöffnet','Auf dem Monitor sehen Sie einen Vergleich: Lieferant A bietet geringe Preise, aber unklare Materialqualität. Lieferant B liefert geprüfte Stoffmuster, verlangt jedoch einen höheren Preis. Die Entscheidung muss Preis, Zuverlässigkeit und Qualität berücksichtigen.',[
     option('Zum Briefumschlag','go:brief'),option('Zurück','close')],'BONUS GESCHAFFT');
   break;
  case 'brief':
   if(node==='start')return scene('Zwei Briefumschläge','Auf dem Tisch liegen zwei Briefe: einer mit der Aufschrift „Schulungsmaterial: Musterangebot“, der andere „PERSONAL – VERTRAULICH“. Welchen möchten Sie öffnen?',[
    option('Vertraulichen Personalbrief öffnen','privat'),option('Öffentliches Musterangebot lesen','muster','letter'),option('Vertraulichen Brief ungeöffnet liegen lassen','respekt','private'),option('Zurück','close')],'ENTSCHEIDUNG');
   if(node==='privat')return scene('Vertrauliche Unterlagen','Die Kennzeichnung zeigt, dass dieser Brief nicht für Sie bestimmt ist. Sie entscheiden sich, ihn nicht zu öffnen. Im Betrieb ist ein verantwortungsvoller Umgang mit Informationen wichtig.',[option('Stattdessen das Musterangebot lesen','muster','letter'),option('Zurück','close')],'FOLGE');
   if(node==='respekt')return scene('Diskretion','Sie lassen den vertraulichen Brief zu. Das öffentlich beschriftete Musterangebot ist für das Lernspiel vorgesehen.',[option('Musterangebot öffnen','muster','letter'),option('Zurück','close')],'BONUS');
   if(node==='muster')return scene('Fiktives Lieferantenangebot','Für 1.000 Hoodies bietet der Lieferant einen Mengenrabatt, verlangt aber Vorkasse. Benötigt werden derzeit lediglich 120 Hoodies. Wäre die große Bestellung klug?',[
    option('Budgetnotiz prüfen','go:budget'),option('Zurück','close')],'DOKUMENT');
   break;
  case 'budget':
   if(node==='start')return scene('Budgetnotiz','Eine Notiz aus der Buchhaltung warnt vor zu großen Vorauszahlungen. Die Produktion benötigt aber rechtzeitig Materialien. Welchen Weg schlagen Sie vor?',[
    option('Ohne Prüfung 1.000 Hoodies bestellen','viel','budget','cash-risk'),
    option('Benötigte Menge bestellen, bessere Zahlungsbedingungen prüfen','klug','budget','cash-smart'),
    option('Vorerst nichts bestellen','keine','budget','cash-stop')],'BONUS-ENTSCHEIDUNG');
   if(node==='viel')return scene('Zu viel Kapital gebunden','Die Buchhaltung mahnt: Für andere Ausgaben wäre weniger Geld verfügbar. Außerdem müssten überschüssige Hoodies gelagert werden.',[option('Noch einmal entscheiden','start')],'FOLGE');
   if(node==='keine')return scene('Produktionsstillstand','Die Produktion kann nicht beginnen, weil Material fehlt. Auch das kann hohe Kosten verursachen.',[option('Noch einmal entscheiden','start')],'FOLGE');
   if(node==='klug')return scene('Abgewogen','Sie berücksichtigen günstige Einkaufskosten und eine zuverlässige Versorgung. Der Vertrieb wünscht schnelle Lieferung, die Buchhaltung achtet auf finanzielle Spielräume.',[option('Zurück','close')],'BONUS GESCHAFFT');
   break;
  case 'umwelt':
   if(node==='start')return scene('Materialmuster & Nachhaltigkeit','Neben Stoffmustern liegen Herstellerangaben zur Herkunft und zu Arbeitsbedingungen. Einige Werbeaussagen haben keine überprüfbaren Nachweise. Was tun Sie?',[
    option('Dem günstigsten Werbeversprechen glauben','werbung','eco','eco-ads'),
    option('Material und Nachweise vergleichen','nachweise','eco','eco-smart'),option('Zurück','close')],'BONUS-ENTSCHEIDUNG');
   if(node==='werbung')return scene('Ein Werbeversprechen genügt nicht','Die Kollegin aus der Qualitätssicherung fragt, ob Herkunft, Qualität und Arbeitsbedingungen tatsächlich belegt sind.',[option('Erneut entscheiden','start')],'FOLGE');
   if(node==='nachweise')return scene('Bewusst entscheiden','Sie prüfen Herkunft und Arbeitsbedingungen und achten auch auf die Eignung des Stoffes. Ökologische, soziale und wirtschaftliche Ziele können in Spannung geraten.',[option('Zurück','close')],'BONUS GESCHAFFT');
   break;
 }
 return scene('Einkaufsbüro','Diese Stelle ist noch nicht fertig eingerichtet.',[option('Zurück','close')]);
}
export const ORDER_TASKS=['Material- und Warenbedarf ermitteln','Lieferanten vergleichen und auswählen','Angebote einholen, Bestellungen auslösen und Lieferungen überwachen'];
export const JOB_ROLES=['Einkäufer/in','Sachbearbeiter/in Einkauf','Einkaufsdisponent/in'];
export const JOB_TASKS=['Vergleicht Lieferanten und verhandelt Konditionen.','Bearbeitet Bestellungen und Lieferunterlagen.','Plant benötigte Mengen und Liefertermine.'];
