/** Jede Person verfügt über begrenztes Expertenwissen; Fragen sind jederzeit freiwillig wiederholbar. */
export const INTERVIEWS={
 kaya:{name:'Frau Kaya',role:'Einkäuferin',intro:'„Ich bin oft mit unseren Lieferanten im Gespräch. Bei CampusPrint sollen die Hoodies günstig sein – aber nicht auf Kosten der Qualität oder fairer Bedingungen.“',
  answers:{
   main:{text:'„Unsere Abteilung sorgt dafür, dass benötigte Dinge rechtzeitig und in passender Qualität da sind: leere Hoodies, Druckfarben, Verpackungen – aber auch Leistungen wie eine Maschinenwartung. Ohne Beschaffung kann die Produktion nicht anfangen.“',clues:['script-main']},
   job:{text:'„Ich bin Einkäuferin. Ich vergleiche Lieferanten, frage nach Preisen, prüfe Qualität und verhandle die Bedingungen. In größeren Betrieben arbeiten daneben die Einkaufsdisposition und die Sachbearbeitung.“',clues:['script-job-kaya']},
   tasks:{text:'„Ich prüfe Angebote und wähle Lieferanten aus. Dabei reicht ein Preisvergleich nicht: Liefertermin, Stoffqualität und Zuverlässigkeit sind genauso wichtig. Die anderen Arbeitsschritte erklären meine Kollegen genauer.“',clues:['script-taskanbieter']},
   goals:{text:'„Wir möchten die Einkaufskosten niedrig halten. Gleichzeitig möchten wir bei unseren Lieferanten faire Arbeitsbedingungen und möglichst umweltfreundliche Materialien fördern. Billig ist nicht automatisch gut: Die Qualitätssicherung hat schon vor Ausschuss gewarnt.“',clues:['script-goal-cost','script-goal-fair']}
  }},
 roth:{name:'Herr Roth',role:'Einkaufsdisponent',intro:'„Heute fehlen uns Hoodies für einen Schulauftrag. Ich rechne gerade aus, wie viele wir tatsächlich nachbestellen müssen.“',
  answers:{
   job:{text:'„Meine Jobbezeichnung ist Einkaufsdisponent. Ich plane Mengen und Termine, damit das benötigte Material zur richtigen Zeit verfügbar ist.“',clues:['script-job-roth']},
   tasks:{text:'„Ich ermittle den Material- und Warenbedarf. Bei 180 bestellten Hoodies und 60 Stück im Lager fehlen 120 Stück. Erst wenn die Menge feststeht, kann sinnvoll bestellt werden.“',clues:['script-taskbedarf']},
   goals:{text:'„Für mich ist entscheidend, dass die Materialversorgung zuverlässig funktioniert. Wenn der Einkauf zu spät liefert, stehen die Druckmaschinen still – selbst wenn der Einkaufspreis sensationell war.“',clues:['script-goal-supply']}
  },missing:{main:'„Die Hauptaufgabe des gesamten Einkaufs kann Frau Kaya am besten erklären.“'}},
 neumann:{name:'Frau Neumann',role:'Sachbearbeiterin Einkauf',intro:'„Ich halte die Bestellungen und Lieferunterlagen im Blick. Wenn ein Lieferschein fehlt, muss ich nachfragen.“',
  answers:{
   job:{text:'„Ich bin Sachbearbeiterin im Einkauf. Ich bearbeite Angebote und Bestellungen und überwache, ob die Lieferungen vollständig und pünktlich eintreffen.“',clues:['script-job-neumann']},
   tasks:{text:'„Ich hole Angebote ein, erfasse Bestellungen und überwache Lieferungen. Wenn Ware nicht ankommt, nehme ich Kontakt mit dem Lieferanten auf. Den Bedarf hat zuvor Herr Roth berechnet.“',clues:['script-taskbestellung']},
   goals:{text:'„Ein guter Preis ist nützlich, aber eine verpasste Lieferung kostet uns häufig mehr: Die Produktion wartet und der Vertrieb muss den Kunden vertrösten. Wir versuchen beides im Blick zu behalten.“',clues:['script-goal-cost','script-goal-supply']}
  },missing:{main:'„Frau Kaya kann die Aufgabe des Einkaufs insgesamt besser zusammenfassen.“'}},
 jule:{name:'Herr Brandt',role:'Qualitätssicherung · zu Besuch',intro:'„Ich komme aus der Qualitätssicherung und prüfe, ob die bestellten Textilien gut bedruckbar sind.“',
  answers:{
   job:{text:'„Ich arbeite in der Qualitätssicherung, nicht im Einkauf. Meine Aufgabe ist die Kontrolle der Produktqualität. Über die drei typischen Einkaufsberufe fragen Sie bitte die Beschäftigten dort.“',clues:['talk-jule']},
   goals:{text:'„Wenn der Einkauf nur die billigsten Hoodies auswählt, kann bei uns viel Ausschuss entstehen. Dann spart man beim Preis, verliert aber Zeit und Material. Wir brauchen geeignete Stoffe, auch wenn sie etwas mehr kosten.“',clues:['quality']}
  },missing:{main:'„Die Kollegin aus dem Einkauf kann Ihnen das beantworten – ich arbeite in der Qualitätssicherung.“',tasks:'„Fragen Sie Frau Kaya, Herrn Roth und Frau Neumann: Jede Person übernimmt andere Aufgaben.“'}}
};
export const QUESTIONS=[['main','Was ist die Hauptaufgabe Ihrer Abteilung?'],['tasks','Was sind die Kernaufgaben?'],['job','Wie heißt Ihre Jobbezeichnung?'],['goals','Welche Ziele verfolgt Ihre Abteilung?']];
