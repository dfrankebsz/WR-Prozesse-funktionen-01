/** CampusPrint: fachliche Inhalte für genau einen Testraum (Einkauf, WR UE 1).
 * Skriptgrundlage: WR-Betriebliche Grundfunktionen_Skript.pptx, Folie 6.
 * Die in dieser Folie vertauschte Hauptaufgabe wurde fachlich richtiggestellt. */
export const STATIONS = [
 {id:'regal',icon:'📦',label:'Materialregal',topic:'Hauptaufgabe'},
 {id:'plan',icon:'🗓️',label:'Planungstafel',topic:'Kernaufgaben'},
 {id:'gespraech',icon:'🤝',label:'Lieferantengespräch',topic:'Lieferantenwahl'},
 {id:'terminal',icon:'💻',label:'Bestell-PC',topic:'Typische Jobs'},
 {id:'budget',icon:'📊',label:'Budgetmappe',topic:'Wirtschaftliche Ziele'},
 {id:'umwelt',icon:'🌿',label:'Nachhaltigkeitsecke',topic:'Soziale / ökologische Ziele'}
];
export const HOTSPOTS = [
 {id:'regal',icon:'📦',label:'Materialregal',x:481,y:423,mission:'regal'},
 {id:'plan',icon:'🗓️',label:'Planungstafel',x:767,y:356,mission:'plan'},
 {id:'gespraech',icon:'🤝',label:'Frau Kaya',x:990,y:480,mission:'gespraech'},
 {id:'terminal',icon:'💻',label:'Herr Neumann',x:493,y:620,mission:'terminal'},
 {id:'budget',icon:'📊',label:'Budgetmappe',x:736,y:689,mission:'budget'},
 {id:'umwelt',icon:'🌿',label:'Nachhaltigkeit',x:1008,y:788,mission:'umwelt'},
 {id:'schublade',icon:'🗝️',label:'Schublade',x:568,y:747,mission:'terminal'},
 {id:'brief',icon:'✉️',label:'Briefumschlag',x:900,y:481,mission:'budget'},
 {id:'notiz',icon:'📌',label:'Pinnwand',x:849,y:380,mission:'plan'},
 {id:'qualitaet',icon:'👩‍🔧',label:'Kollegin Qualität',x:889,y:643,mission:'gespraech'}
];
export const CATEGORIES = [
 ['haupt','Hauptaufgabe des Einkaufs'],
 ['aufgaben','Drei Kernaufgaben'],
 ['jobs','Drei typische Jobs'],
 ['oekonomisch','Zwei wirtschaftliche Ziele'],
 ['nachhaltig','Soziale / ökologische Ziele']
];
// Explizite Formulierungen erst auf Wunsch über den Hinweis-Button sichtbar machen.
export const SCRIPT_HINTS = {
 regal:[['Hauptaufgabe der Abteilung','Der Einkauf sorgt dafür, dass das Unternehmen benötigte Materialien, Waren und Dienstleistungen zur richtigen Zeit und in geeigneter Qualität erhält.']],
 plan:[['Kernaufgabe 1','Material- und Warenbedarf ermitteln'],['Kernaufgabe 2','Lieferanten vergleichen und auswählen'],['Kernaufgabe 3','Angebote einholen, Bestellungen auslösen und Lieferungen überwachen']],
 gespraech:[['Kernaufgabe (Lieferanten)','Lieferanten vergleichen und auswählen'],['Soziales / ökologisches Ziel','Umweltfreundliche Materialien und faire Lieferbedingungen fördern']],
 terminal:[['Typischer Job 1','Einkäufer/in'],['Typischer Job 2','Sachbearbeiter/in Einkauf'],['Typischer Job 3','Einkaufsdisponent/in']],
 budget:[['Wirtschaftliches Ziel 1','Einkaufskosten möglichst gering halten'],['Wirtschaftliches Ziel 2','Materialversorgung zuverlässig sicherstellen']],
 umwelt:[['Soziale / ökologische Ziele','Umweltfreundliche Materialien und faire Lieferbedingungen fördern']]
};
export const CLUE_NAMES = {
 shelf:'Materialliste',key:'Schlüssel',board:'Ablaufplan',note:'Pinnwandnotiz',buyer:'Gespräch mit Kaya',fair:'Vergleich der Lieferanten',
 permission:'Freigabe des Büro-PCs',drawerok:'Erlaubnis für die Schublade',drawer:'Geöffnete Schublade',accesscard:'Zugangskarte 7392',pc:'Bestell-PC geöffnet',jobs:'Berufskarten',
 letterok:'Erlaubnis für Brief',letter:'Lieferantenangebot',budget:'Budgetabgleich',eco:'Nachhaltigkeitsnotizen',quality:'Qualitätshinweis',private:'Datenschutz-Entscheidung',
 tasks:'Drei Aufgaben geordnet',supplier:'Lieferanten begründet gewählt',cash:'Liquiditätslösung',climate:'Verantwortung berücksichtigt'
};
export const PUZZLE_PIN = '7392';
export const OUTFITS = {
 classic:{name:'Classic',color:'#5fb9fe',cost:0},mint:{name:'Mint',color:'#54dba5',cost:24},
 sunset:{name:'Sunset',color:'#f68f8b',cost:48},violet:{name:'Violet',color:'#aa8dff',cost:72}
};
