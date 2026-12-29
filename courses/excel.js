/* Cursus Excel (ORAD) — Rekenblad Excel, 4OL, schooljaar 2026-2027
   Per hoofdstuk drie oefeningen: stap voor stap, half begeleid, zelfstandig.
   Antwoorden komen uit de oplossingenbundel van de leraar of zijn met code nagerekend. */
{
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const IMG = (n, alt, cls = "") => `<img class="shot ${cls}" src="img/excel/${n}.jpg" alt="${alt}" loading="lazy">`;
const XS = n => `startbestanden/excel/${n}`;
const K = (...k) => k.map(x => `<kbd>${x}</kbd>`).join(" + ");
/* TABEL(rijen): tabel om te kopiëren naar Excel. De eerste rij is de kopregel. */
const TABEL = rows => `<table class="xltab">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table>`;
const PLAK = "Kopieer de tabel. Klik in Excel in cel <b>A1</b> en plak met ⌘ + V:";
/* invulvakjes: F(label, juiste antwoorden) en OPEN(label, modelantwoord) */
const F = (l, ...a) => ({ l, a });
const OPEN = (l, open) => ({ l, open });
const S = (s, ...v) => ({ s, v });
const BEWAAR = "Sla je werkmap op met ⌘ + S.";
const ZELF = "Lees de opdracht goed en werk zelfstandig. Controleer je antwoorden met de vakjes.";
const T_LEDEN = TABEL([["Voornaam", "Naam", "Leeftijd", "Sport", "Lidgeld"], ["Amber", "Dewulf", "14", "Basket", "95"], ["Noah", "Claeys", "17", "Voetbal", "120"], ["Lotte", "Vermeulen", "12", "Zwemmen", "80"], ["Lars", "Desmet", "15", "Judo", "110"], ["Elise", "Maes", "19", "Tennis", "150"], ["Finn", "Janssens", "13", "Voetbal", "120"], ["Nora", "Willems", "16", "Zwemmen", "80"], ["Kobe", "De Smet", "11", "Judo", "110"], ["Mila", "Pauwels", "18", "Basket", "95"], ["Arne", "Goossens", "15", "Tennis", "150"]]);
const T_BEST = TABEL([["Product", "Prijs", "Aantal"], ["Broodje kaas", "2,50", "14"], ["Broodje ham", "2,50", "9"], ["Appelsap", "1,20", "22"], ["Water", "1,00", "6"], ["Koek", "0,80", "31"], ["Chips", "1,30", "4"], ["Appel", "0,60", "17"], ["Snoep", "0,90", "8"]]);
const T_SPORT = TABEL([["Naam", "Klas", "Sport", "Punten", "Gemeente"], ["Dewulf Amber", "4OL", "Atletiek", "16", "Brugge"], ["Claeys Noah", "4OL", "Voetbal", "12", "Blankenberge"], ["Vermeulen Lotte", "4BO", "Zwemmen", "18", "Knokke-Heist"], ["Desmet Lars", "4BO", "Atletiek", "9", "Brugge"], ["Maes Elise", "4OL", "Basket", "14", "Blankenberge"], ["Janssens Finn", "4HW", "Voetbal", "17", "Zeebrugge"], ["Willems Nora", "4HW", "Zwemmen", "11", "Brugge"], ["De Smet Kobe", "4BO", "Basket", "15", "Blankenberge"], ["Pauwels Mila", "4OL", "Zwemmen", "19", "Brugge"], ["Goossens Arne", "4HW", "Atletiek", "13", "Knokke-Heist"], ["Dumon Lisa", "4BO", "Voetbal", "8", "Blankenberge"], ["Verstraete Emma", "4OL", "Atletiek", "15", "Zeebrugge"], ["Hermans Jonas", "4HW", "Basket", "16", "Brugge"], ["Bauwens Yana", "4OL", "Voetbal", "10", "Blankenberge"], ["Lambert Ruben", "4BO", "Zwemmen", "14", "Brugge"], ["Coppens Fien", "4HW", "Basket", "12", "Blankenberge"]]);
const T_WEB = TABEL([["Bestelnr", "Klant", "Gemeente", "Product", "Bedrag"], ["W101", "Peeters", "Brugge", "Rugzak", "64,95"], ["W102", "Jacobs", "Oostende", "Slaapzak", "89,00"], ["W103", "Maes", "Brugge", "Hoofdlamp", "24,50"], ["W104", "Wouters", "Gent", "Tent", "249,00"], ["W105", "Claes", "Oostende", "Rugzak", "64,95"], ["W106", "Mertens", "Brugge", "Drinkfles", "12,95"], ["W107", "Willems", "Gent", "Slaapzak", "89,00"], ["W108", "Goossens", "Brugge", "Tent", "249,00"], ["W109", "Dubois", "Knokke-Heist", "Hoofdlamp", "24,50"], ["W110", "Lambert", "Oostende", "Drinkfles", "12,95"], ["W111", "Hermans", "Gent", "Rugzak", "64,95"], ["W112", "Aerts", "Brugge", "Slaapzak", "89,00"]]);
const T_REIS = TABEL([["Nr", "Naam", "Klas", "Betaald", "Allergie"], ["1", "Dewulf Amber", "4OL", "ja", ""], ["2", "Claeys Noah", "4BO", "ja", ""], ["3", "Vermeulen Lotte", "4HW", "ja", ""], ["4", "Desmet Lars", "4OL", "nee", ""], ["5", "Maes Elise", "4BO", "ja", "noten"], ["6", "Janssens Finn", "4HW", "ja", ""], ["7", "Willems Nora", "4OL", "ja", ""], ["8", "Peeters Kobe", "4BO", "ja", ""], ["9", "Pauwels Mila", "4HW", "nee", ""], ["10", "Goossens Arne", "4OL", "ja", ""], ["11", "Dumon Lisa", "4BO", "ja", ""], ["12", "Verstraete Emma", "4HW", "ja", "lactose"], ["13", "Hermans Jonas", "4OL", "ja", ""], ["14", "Bauwens Yana", "4BO", "ja", ""], ["15", "Lambert Ruben", "4HW", "ja", ""], ["16", "Coppens Fien", "4OL", "nee", ""], ["17", "Vandamme Seppe", "4BO", "ja", ""], ["18", "Smets Jade", "4HW", "ja", ""], ["19", "Baert Milan", "4OL", "ja", ""], ["20", "Wouters Hanne", "4BO", "ja", "gluten"], ["21", "Dubois Tibo", "4HW", "ja", ""], ["22", "Jacobs Marie", "4OL", "ja", ""], ["23", "Aerts Lukas", "4BO", "nee", ""], ["24", "Martens Nina", "4HW", "ja", ""], ["25", "Mertens Luca", "4OL", "ja", ""], ["26", "Hendrickx Ines", "4BO", "ja", ""], ["27", "Lemmens Robbe", "4HW", "ja", "noten"], ["28", "Michiels Sara", "4OL", "nee", ""], ["29", "Dhondt Wout", "4BO", "ja", ""], ["30", "Verhaeghe Fleur", "4HW", "ja", ""]]);
const T_KANT = TABEL([["Artikel", "Prijs", "Aantal"], ["Balpennen (doos)", "4,50", "6"], ["Schriften A4", "1,80", "25"], ["Mappen", "2,40", "12"], ["Markeerstiften", "3,20", "8"], ["Printerpapier (pak)", "5,90", "10"]]);
const T_KAS = TABEL([["Product", "Inkoopprijs", "Verkoopprijs", "Verkocht"], ["Frisdrank", "0,60", "1,50", "84"], ["Chips", "0,45", "1,00", "57"], ["Wafel", "0,80", "2,00", "36"], ["Hotdog", "1,10", "3,00", "42"], ["Water", "0,30", "1,00", "65"]]);
const T_FRUIT = TABEL([["Naam", "Klas", "Dozen"], ["Amber", "4OL", "24"], ["Noah", "4BO", "18"], ["Lotte", "4OL", "31"], ["Lars", "4BO", "12"], ["Elise", "4OL", "20"], ["Finn", "4BO", "27"], ["Nora", "4OL", "15"], ["Kobe", "4BO", "22"], ["Mila", "4OL", "9"], ["Arne", "4BO", "26"]]);
const T_BTW = TABEL([["Artikel", "Prijs excl. btw"], ["Sporttas", "45,00"], ["Voetbal", "22,00"], ["Scheenbeschermers", "18,00"], ["Trainingspak", "64,00"], ["Waterfles", "8,00"]]);
const T_LOON = TABEL([["Dag", "Uren"], ["maandag", "4"], ["dinsdag", "6"], ["woensdag", "8"], ["donderdag", "5"], ["vrijdag", "7"]]);
const T_LL = TABEL([["Code", "Naam", "Klas"], ["L01", "Amber Dewulf", "4OL"], ["L02", "Noah Claeys", "4OL"], ["L03", "Lotte Vermeulen", "4BO"], ["L04", "Lars Desmet", "4BO"], ["L05", "Elise Maes", "4OL"], ["L06", "Finn Janssens", "4HW"], ["L07", "Nora Willems", "4HW"], ["L08", "Kobe De Smet", "4BO"]]);
const T_SNACK = TABEL([["Code", "Product", "Prijs"], ["S1", "Friet klein", "3,20"], ["S2", "Friet groot", "4,10"], ["S3", "Frikandel", "2,60"], ["S4", "Bitterballen (6)", "4,80"], ["S5", "Cola", "2,50"], ["S6", "Water", "2,00"]]);
const T_BEZ = TABEL([["Maand", "Bezoekers"], ["januari", "145"], ["februari", "132"], ["maart", "168"], ["april", "190"], ["mei", "176"], ["juni", "210"], ["juli", "254"], ["augustus", "238"], ["september", "161"], ["oktober", "149"], ["november", "128"], ["december", "172"]]);
const T_STEM = TABEL([["Bestemming", "Stemmen"], ["Pretpark", "112"], ["Zoo", "64"], ["Zee en strand", "48"], ["Stad bezoeken", "36"]]);

/* ================= 1. KENNISMAKEN MET EXCEL ================= */
const H1 = {
 id: "kennismaken", title: "1. Kennismaken met Excel",
 keys: [["⌘ + A", "Het hele werkblad selecteren"], ["⌘ + S", "Je werkmap bewaren"]],
 intro: "Je leert wat Excel is, hoe het venster eruitziet, wat een cel, celadres en bereik zijn, hoe je selecteert en hoe je werkbladen toevoegt.",
 goals: [
  "Ik kan uitleggen waarom bedrijven Excel gebruiken.",
  "Ik ken de onderdelen van het Excel-venster, zoals het naamvak en de formulebalk.",
  "Ik ken het verschil tussen een werkmap en een werkblad.",
  "Ik weet wat een rij, een kolom en een cel is.",
  "Ik kan een celadres en een bereik opschrijven.",
  "Ik kan cellen, rijen, kolommen en losse stukken selecteren.",
  "Ik kan een werkblad toevoegen en een andere naam geven."],
 theory: `
<h2>1. Waarom Excel?</h2>
<p>Later werk je misschien in een winkel, op een kantoor of in een magazijn. Overal moet je lijsten bijhouden: producten, klanten, facturen, voorraad. Op papier wordt dat snel een bende.</p>
<p><span class="hl">Excel</span> is een programma voor lijsten en cijfers. Excel:</p>
<ul><li>houdt lijsten netjes bij;</li><li>rekent dingen voor je uit;</li><li>maakt mooie overzichten en grafieken.</li></ul>

<h2>2. Het Excel-venster</h2>
${IMG("werkomgeving", "Het Excel-venster met de genummerde onderdelen", "wide")}
<table class="info"><tr><th>Nr.</th><th>Onderdeel</th><th>Wat is het?</th></tr>
<tr><td>1</td><td><b>Werkmap</b></td><td>Het hele Excel-bestand. Zoals een schrift.</td></tr>
<tr><td>2</td><td><b>Werkblad</b></td><td>Eén bladzijde van de werkmap. De tabbladen staan onderaan.</td></tr>
<tr><td>3</td><td><b>Lint</b></td><td>De balk bovenaan met alle knoppen, in tabbladen (Start, Invoegen …).</td></tr>
<tr><td>4</td><td><b>Naamvak</b></td><td>Het vakje linksboven. Het toont op welke cel je staat.</td></tr>
<tr><td>5</td><td><b>Formulebalk</b></td><td>De lange balk naast het naamvak. Hier zie je wat er echt in een cel staat.</td></tr>
<tr><td>6</td><td><b>Kolomletters</b></td><td>De letters bovenaan: A, B, C …</td></tr>
<tr><td>7</td><td><b>Rijnummers</b></td><td>De cijfers links: 1, 2, 3 …</td></tr>
<tr><td>8</td><td><b>Statusbalk</b></td><td>De smalle balk helemaal onderaan.</td></tr>
<tr><td>9</td><td><b>Werkbalk snelle toegang</b></td><td>Een paar knopjes helemaal bovenaan.</td></tr>
<tr><td>10</td><td><b>Titelbalk</b></td><td>De naam van je bestand.</td></tr></table>
<div class="tip"><b>Belangrijk:</b> een <b>werkmap</b> is het hele bestand. Een <b>werkblad</b> is één bladzijde daarvan. Verwar ze niet!</div>
<div class="tip"><b>Ter info:</b> op een Mac staan de menu's van Excel (Archief, Wijzig, Weergave …) helemaal bovenaan je scherm, naast het appeltje.</div>

<h2>3. Rijen, kolommen en cellen</h2>
${IMG("kolom-rij-cel", "Een kolom, een rij en de cel waar ze elkaar kruisen", "wide")}
<ul>
<li>Een <b>kolom</b> loopt van boven naar onder. Ze heeft een <b>letter</b>: A, B, C …</li>
<li>Een <b>rij</b> loopt van links naar rechts. Ze heeft een <b>nummer</b>: 1, 2, 3 …</li>
<li>Een <b>cel</b> is een vakje. Ze ligt waar een kolom en een rij elkaar kruisen.</li>
</ul>
<div class="tip"><b>Belangrijk:</b> klik je op een cel, dan krijgt ze een dikke rand. Dat is de <b>actieve cel</b>. Wat je nu typt, komt in die cel.</div>

<h2>4. Het celadres</h2>
<p>Elke cel heeft een eigen <span class="hl">celadres</span>, net zoals jouw huis. Het celadres is: <b>eerst de letter van de kolom, dan het nummer van de rij</b>.</p>
${IMG("celadres", "De cel in kolom B en rij 4 heeft het celadres B4", "wide")}
<p>Voorbeeld: de cel in kolom B en rij 4 heet <b>B4</b>. Je ziet het celadres altijd in het naamvak.</p>

<h2>5. Een bereik</h2>
<p>Een <span class="hl">bereik</span> is een groep cellen die naast elkaar liggen. Je schrijft: <b>de eerste cel, een dubbele punt, de laatste cel</b>.</p>
${IMG("bereiken", "Drie bereiken: B2:B6, A3:D3 en A1:C3", "wide")}
<div class="tip"><b>Belangrijk:</b> de dubbele punt lees je als “<b>tot en met</b>”. B2:B6 betekent: van B2 tot en met B6.</div>

<h2>6. Selecteren</h2>
<p>Voor je iets aanpast (een kleur, een berekening …), moet je eerst zeggen welke cellen je bedoelt. Dat heet <span class="hl">selecteren</span>. Geselecteerde cellen krijgen een kleurtje.</p>
<table class="info"><tr><th>Wat wil je selecteren?</th><th>Hoe?</th></tr>
<tr><td>Eén cel</td><td>Klik op de cel.</td></tr>
<tr><td>Een hele kolom</td><td>Klik op de kolomletter (bv. B).</td></tr>
<tr><td>Een hele rij</td><td>Klik op het rijnummer (bv. 3).</td></tr>
<tr><td>Een bereik</td><td><b>Slepen:</b> klik op de eerste cel, houd ingedrukt en sleep naar de laatste cel.<br><b>Met Shift:</b> klik op de eerste cel, houd <kbd>Shift</kbd> ingedrukt en klik op de laatste cel.</td></tr>
<tr><td>Meerdere kolommen of rijen naast elkaar</td><td>Sleep over de kolomletters of rijnummers. Of: klik op de eerste, houd <kbd>Shift</kbd> ingedrukt en klik op de laatste.</td></tr>
<tr><td>Losse stukken (niet naast elkaar)</td><td>Selecteer het eerste stuk. Houd <kbd>⌘</kbd> ingedrukt en selecteer de andere stukken.</td></tr>
<tr><td>Het hele werkblad</td><td>${K("⌘", "A")}, of klik op het driehoekje linksboven.</td></tr></table>
${IMG("cmd-selecteren", "Met de Cmd-toets selecteer je twee losse stukken: A2:A6 en C2:C6", "wide")}
<div class="tip"><b>Belangrijk:</b> laat <kbd>⌘</kbd> pas los als je klaar bent. Laat je te vroeg los, dan is je eerste selectie weg.</div>
<div class="tip"><b>Let op op de Mac:</b> gebruik de <kbd>⌘</kbd>-toets, niet <kbd>Control</kbd>. Control + klik is een rechtermuisklik.</div>

<h2>7. Werkbladen</h2>
<p>Met meerdere werkbladen hou je alles netjes apart in één bestand. Bv. één blad voor de prijslijst en één voor de voorraad.</p>
<ul>
<li><b>Werkblad toevoegen:</b> klik onderaan op het plusje (+) naast het laatste tabblad.</li>
<li><b>Andere naam geven:</b> dubbelklik op de naam van het tabblad, typ de nieuwe naam en druk op Enter. Of: rechtermuisklik op het tabblad → <b>Naam wijzigen</b>.</li>
</ul>

<h2>8. Gegevens typen en bewaren</h2>
<ul>
<li>Typ in een cel en druk op <kbd>Tab</kbd> om naar rechts te gaan, of op <kbd>Enter</kbd> om naar de volgende rij te gaan.</li>
<li>Typ een kommagetal met een <b>komma</b>: 2,50 en niet 2.50.</li>
<li>Bewaar je werkmap regelmatig met ${K("⌘", "S")}.</li>
</ul>`,
 quiz: [
  { t: "mc", q: "Wat is het verschil tussen een werkmap en een werkblad?", o: ["De werkmap is het hele bestand, een werkblad is één bladzijde daarvan", "Een werkblad is het hele bestand, de werkmap is één bladzijde", "Er is geen verschil", "Een werkmap is een map op je computer"], a: 0, e: "De werkmap is het hele Excel-bestand. Een werkblad is één bladzijde (een tabblad onderaan)." },
  { t: "mc", q: "Waar zie je wat er écht in een cel staat?", o: ["In de formulebalk", "In het naamvak", "In de statusbalk", "In de titelbalk"], a: 0, e: "De formulebalk toont de echte inhoud van de cel." },
  { t: "mc", q: "Waar zie je op welke cel je staat?", o: ["In het naamvak", "In de formulebalk", "In het lint", "In de statusbalk"], a: 0, e: "Het naamvak linksboven toont het celadres van de actieve cel." },
  { t: "vul", q: "De cel in kolom D en rij 7 heeft het celadres …", a: ["D7"], e: "Eerst de letter van de kolom, dan het nummer van de rij: D7." },
  { t: "mc", q: "Wat betekent het bereik A2:A6?", o: ["Van A2 tot en met A6", "A2 en A6, niet wat ertussen ligt", "A2 gedeeld door A6", "De kolommen A tot en met 6"], a: 0, e: "De dubbele punt lees je als ‘tot en met’." },
  { t: "vul", q: "Schrijf het bereik van B2 tot en met D5.", a: ["B2:D5"], e: "Eerste cel, dubbele punt, laatste cel: B2:D5." },
  { t: "match", q: "Hoe selecteer je dit?", p: [["De hele kolom B", "Klik op de kolomletter"], ["De cellen A2:C6", "Sleep over de cellen of gebruik Shift"], ["De kolommen A en C, maar niet B", "Houd ⌘ ingedrukt en klik op de kolomletters"], ["Het hele werkblad", "⌘ + A"], ["Rij 3", "Klik op het rijnummer"]], e: "Bekijk de tabel bij Selecteren." },
  { t: "tf", q: "Op een Mac selecteer je losse stukken met Control + klik.", a: false, e: "Op een Mac gebruik je ⌘. Control + klik is een rechtermuisklik." },
  { t: "tf", q: "Een kolom heeft een letter en een rij heeft een nummer.", a: true, e: "Juist: kolommen A, B, C … en rijen 1, 2, 3 …" },
  { t: "uitleg", q: "Wat is een celadres? Leg uit en geef een voorbeeld.",
    kern: [{ t: "Elke cel heeft een eigen adres.", w: ["adres", "naam", "plaats", "plek"] },
           { t: "Eerst de letter van de kolom.", w: ["letter", "kolom"] },
           { t: "Dan het nummer van de rij.", w: ["nummer", "rij", "cijfer"] },
           { t: "Met een voorbeeld, zoals B4.", w: ["b4", "a1", "c3", "voorbeeld", "bv", "bijvoorbeeld"] }],
    model: "Een celadres is de naam van een cel. Je schrijft eerst de letter van de kolom en dan het nummer van de rij. Bijvoorbeeld: de cel in kolom B en rij 4 heeft het celadres B4." }
 ],
 exercises: [
  { title: "Oefening 1: Celadressen, bereiken en selecteren",
    task: ["Download het oefenbestand winkel en open het tabblad <b>Winkel</b>.",
     S("In welke cel staat het woord “Chips”?", F("Cel:", "A4")),
     S("Wat staat er in cel A6?", F("Antwoord:", "Snoep")),
     S("Wat staat er in cel B3?", F("Antwoord:", "1,80", "1,8")),
     S("In welke cel staat het getal 25?", F("Cel:", "C5")),
     S("Wat staat er in cel C2?", F("Antwoord:", "48")),
     S("Schrijf de bereiken op.", F("Alle productnamen (zonder titel):", "A2:A6"), F("Alle prijzen (zonder titel):", "B2:B6"), F("De titelrij:", "A1:C1"), F("De hele tabel met titelrij:", "A1:C6"), F("Prijs en aantal van Water en Cola:", "B2:C3")),
     S("Klik op cel B3. Wat zie je in het naamvak?", F("Naamvak:", "B3")),
     "Selecteer de hele kolom C door op de letter C te klikken. Selecteer daarna de hele rij 4.",
     "Selecteer A2:C6 door te slepen. Selecteer daarna hetzelfde bereik met de Shift-toets.",
     "Open het tabblad <b>Kantoor</b>. Selecteer de kolommen A en C tegelijk, zonder B. Gebruik de ⌘-toets.",
     S("Selecteer het hele werkblad met een sneltoets.", F("Welke sneltoets?", "⌘ + A", "cmd + a", "cmd a", "⌘a", "command + a")),
     S("Open het tabblad <b>Magazijn</b>. Selecteer de titelrij A1:C1 én de laatste rij A6:C6.", F("Welke toets heb je nodig?", "⌘", "cmd", "command", "cmd-toets", "⌘-toets", "de cmd-toets")),
     BEWAAR],
    start: XS("oefenbestand_winkel.xlsx") },
  { title: "Oefening 2: De schoolshop",
    task: ["Werk verder in het oefenbestand winkel.",
     "Voeg een nieuw werkblad toe en geef het de naam <b>Schoolshop</b>.",
     "Typ de gegevens hieronder in, vanaf cel A1. Gebruik Tab en Enter. Typ de prijzen met een komma.",
     S("In welke cel staat “Koek”?", F("Cel:", "A5")),
     S("Wat staat er in cel C4?", F("Antwoord:", "20")),
     S("Schrijf het bereik van alle prijzen op (zonder titel).", F("Bereik:", "B2:B6")),
     S("Schrijf het bereik van de hele tabel op.", F("Bereik:", "A1:C6")),
     BEWAAR],
    start: null, startNote: `Typ deze gegevens zelf in:<div class="overtyp">${TABEL([["Product", "Prijs", "Verkocht"], ["Broodje kaas", "2,50", "12"], ["Broodje ham", "2,50", "15"], ["Appelsap", "1,20", "20"], ["Koek", "0,80", "18"], ["Appel", "0,60", "25"]])}</div>` },
  { title: "Oefening 3: De sportclub",
    task: [ZELF,
     "Maak in het oefenbestand winkel een nieuw werkblad <b>Sportclub</b>.",
     "Typ deze gegevens vanaf A1: in kolom A de sporten Voetbal, Basket, Zwemmen, Judo en Tennis met de titel <b>Sport</b>. In kolom B de titel <b>Leden</b> met 45, 28, 33, 19 en 24. In kolom C de titel <b>Lidgeld</b> met 120, 95, 80, 110 en 150.",
     S("Beantwoord de vragen.", F("In welke cel staat Judo?", "A5"), F("Wat staat er in C3?", "95"), F("Celadres van het lidgeld van tennis:", "C6"), F("Bereik van alle ledenaantallen:", "B2:B6"), F("Bereik van de hele tabel:", "A1:C6")),
     "Selecteer de kolommen Sport en Lidgeld tegelijk, zonder Leden.",
     BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand winkel." }
 ]
};

/* ================= 2. CELWAARDEN EN NOTATIES ================= */
const H2 = {
 id: "notaties", title: "2. Celwaarden en notaties",
 keys: [["⌘ + 1", "Het venster Cellen opmaken openen"]],
 intro: "Een cel heeft een inhoud en een weergave. Je leert getallen, bedragen, datums en procenten tonen volgens de NBN-normen.",
 goals: [
  "Ik ken het verschil tussen de inhoud en de weergave van een cel.",
  "Ik ken de NBN-normen voor getallen, bedragen, datums en procenten.",
  "Ik kan het venster Cellen opmaken openen met ⌘ + 1.",
  "Ik kan grote getallen groeperen met # ### ##0.",
  "Ik kan bedragen als valuta tonen.",
  "Ik kan een datum voluit of als jjjj-mm-dd tonen.",
  "Ik kan procenten met een spatie tonen, en ik stel de notatie in vóór ik typ."],
 theory: `
<h2>1. Inhoud en weergave</h2>
<p>Een cel heeft twee kanten:</p>
<table class="info"><tr><th></th><th>Wat is het?</th><th>Waar zie je het?</th></tr>
<tr><td><b>Inhoud</b></td><td>wat je echt getypt hebt</td><td>in de <b>formulebalk</b></td></tr>
<tr><td><b>Weergave</b></td><td>hoe het eruitziet</td><td>in de <b>cel</b></td></tr></table>
<p>Voorbeeld: je typt 15,89 en kiest Valuta. In de cel zie je <b>€ 15,89</b>. In de formulebalk staat nog altijd <b>15,89</b>.</p>
<div class="tip"><b>Belangrijk:</b> een notatie verandert alleen de weergave. Het getal zelf blijft hetzelfde.</div>

<h2>2. Een kant-en-klare notatie kiezen</h2>
<p>Op het tabblad <b>Start</b> vind je de getalnotaties.</p>
<ol class="howto"><li>Selecteer de cellen.</li><li>Klik op het keuzepijltje bij de notaties.</li><li>Kies een notatie.</li></ol>
${IMG("notatie-knoppen", "De getalnotaties op het tabblad Start: keuzelijst Standaard en knoppen voor valuta, procent en decimalen", "small")}
${IMG("notatie-lijst", "De opengeklapte lijst met getalnotaties", "small")}
<p>Die kant-en-klare notaties volgen niet altijd de Belgische afspraken. Daarom stel je ze meestal zelf in.</p>

<h2>3. De NBN-normen</h2>
<p>De <span class="hl">NBN-normen</span> zijn Belgische afspraken over hoe je getallen, bedragen, datums en procenten schrijft. Zo leest iedereen het op dezelfde manier. In deze cursus, op stage en later in je job werk je altijd volgens de NBN-normen.</p>
<table class="info"><tr><th>Soort</th><th>Zo schrijf je het</th><th>Voorbeeld</th></tr>
<tr><td><b>Getallen</b></td><td>Een komma voor de decimalen. Meer dan vier cijfers? Groepeer per drie met een spatie.</td><td>15,89<br>2 356 879<br>4500 (vier cijfers: geen spatie)</td></tr>
<tr><td><b>Valuta</b></td><td>Het €-teken vóór het bedrag, of EUR of euro erachter.</td><td>€ 15,89<br>15,89 EUR<br>15,89 euro</td></tr>
<tr><td><b>Datum</b></td><td>Voluit, of jaar-maand-dag.</td><td>23 september 2017<br>2017-09-23</td></tr>
<tr><td><b>Procent</b></td><td>Een spatie vóór het procentteken.</td><td>15 %</td></tr></table>
<div class="tip"><b>Belangrijk:</b> Excel volgt de NBN-normen niet vanzelf. Jij stelt de juiste notatie in.</div>

<h2>4. Het venster Cellen opmaken</h2>
<p>Selecteer eerst de cellen. Open dan <b>Cellen opmaken</b> op een van deze manieren:</p>
<ul><li>${K("⌘", "1")} (de snelste manier);</li><li>rechtermuisklik op de cellen → <b>Cellen opmaken</b>;</li><li>tabblad Start → keuzelijst van de notaties → <b>Meer getalnotaties</b>.</li></ul>
${SHOT("X4", "het venster Cellen opmaken, tabblad Getal, categorie Aangepast, met # ### ##0 in het vak Type")}

<h2>5. Zo stel je de NBN-notaties in</h2>
<table class="info"><tr><th>Wat?</th><th>Hoe?</th><th>Resultaat</th></tr>
<tr><td><b>Grote getallen</b></td><td>${K("⌘", "1")} → categorie <b>Aangepast</b> → typ bij Type: <code># ### ##0</code></td><td>23 654</td></tr>
<tr><td><b>Valuta</b></td><td>${K("⌘", "1")} → categorie <b>Valuta</b> → controleer het €-teken</td><td>€ 15,89</td></tr>
<tr><td><b>Datum</b></td><td>${K("⌘", "1")} → categorie <b>Datum</b> → locatie <b>Nederlands (België)</b> → kies <b>14 maart 2001</b> (voluit) of <b>2001-03-14</b></td><td>23 september 2017</td></tr>
<tr><td><b>Procent</b></td><td>${K("⌘", "1")} → categorie <b>Aangepast</b> (niet Percentage!) → typ <code># ##0 %</code> of <code># ##0,00 %</code></td><td>15 %</td></tr></table>
<div class="tip"><b>Let op:</b> de voorbeeldcode van Excel, #.##0, is fout. Het scheidingsteken tussen de duizendtallen moet een <b>spatie</b> zijn, geen punt.</div>
<div class="tip"><b>Belangrijk bij procent: eerst opmaken, dan typen!</b> Typ je eerst 15 en kies je daarna procent, dan krijg je 1500 %. Stel de notatie dus in terwijl de cellen nog leeg zijn. Typ daarna 15: je ziet 15 %.</div>
<div class="tip"><b>Ter info:</b> een datum typ je het best als jjjj-mm-dd, bv. 2026-11-02. Excel herkent dat meteen als een datum.</div>`,
 quiz: [
  { t: "mc", q: "Je typt 15,89 en kiest Valuta. Wat staat er in de formulebalk?", o: ["15,89", "€ 15,89", "15,89 EUR", "€15,89"], a: 0, e: "De formulebalk toont de inhoud. De notatie verandert alleen de weergave in de cel." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 15.89", a: false, e: "Een decimaalteken is een komma: 15,89." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 12 356 789", a: true, e: "Juist: meer dan vier cijfers groepeer je per drie met een spatie." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 3 480", a: false, e: "3480 heeft maar vier cijfers. Dan zet je geen spatie." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: € 15,89", a: true, e: "Juist: het €-teken vóór het bedrag, met een spatie." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 15,89 Euro", a: false, e: "Euro schrijf je met een kleine letter: 15,89 euro." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 23/09/2017", a: false, e: "Schrijf 23 september 2017 of 2017-09-23." },
  { t: "tf", q: "Volgens de NBN-normen is dit juist: 15%", a: false, e: "Er hoort een spatie vóór het procentteken: 15 %." },
  { t: "mc", q: "Hoe schrijf je 25/12/2023 volgens de NBN-normen?", o: ["25 december 2023", "25-12-2023", "25.12.2023", "December 25, 2023"], a: 0, e: "Voluit (25 december 2023) of jjjj-mm-dd (2023-12-25)." },
  { t: "mc", q: "Welke code typ je bij Aangepast voor grote getallen volgens de NBN-normen?", o: ["# ### ##0", "#.##0", "0,00", "# ##0 %"], a: 0, e: "# ### ##0 groepeert per drie met een spatie. #.##0 gebruikt een punt en is fout." },
  { t: "mc", q: "Je typt 15 in een cel en kiest daarna een procentnotatie. Wat zie je?", o: ["1500 %", "15 %", "0,15 %", "15"], a: 0, e: "Eerst opmaken, dan typen! Anders maakt Excel er 1500 % van." },
  { t: "mc", q: "Met welke sneltoets open je Cellen opmaken?", o: ["⌘ + 1", "⌘ + O", "⌘ + F", "⌘ + N"], a: 0, e: "⌘ + 1 opent het venster Cellen opmaken." },
  { t: "uitleg", q: "Wat is het verschil tussen de inhoud en de weergave van een cel? Geef een voorbeeld.",
    kern: [{ t: "De inhoud is wat je echt getypt hebt.", w: ["inhoud", "getypt", "echt"] },
           { t: "De inhoud zie je in de formulebalk.", w: ["formulebalk"] },
           { t: "De weergave is hoe het eruitziet in de cel.", w: ["weergave", "eruitziet", "ziet", "cel"] },
           { t: "Met een voorbeeld, zoals 15,89 en € 15,89.", w: ["15,89", "€", "voorbeeld", "bv", "bijvoorbeeld", "valuta"] }],
    model: "De inhoud is wat je echt getypt hebt: die zie je in de formulebalk. De weergave is hoe het eruitziet in de cel. Typ je 15,89 en kies je Valuta, dan zie je in de cel € 15,89, maar in de formulebalk staat nog 15,89." }
 ],
 exercises: [
  { title: "Oefening 1: Notaties in het oefenbestand winkel",
    task: ["Werk in het oefenbestand winkel. <b>Tabblad Winkel:</b>",
     "Selecteer de prijzen B2:B6. Open Cellen opmaken (⌘ + 1) en kies <b>Valuta</b> met het €-teken.",
     S("Klik op cel B2.", F("Wat staat er in de cel?", "€ 1,20"), F("En in de formulebalk?", "1,2", "1,20")),
     "Typ in D1 het woord <b>Korting</b>. Selecteer D2:D6 (nog leeg) en kies Aangepast: <code># ##0 %</code>. Typ dan in D2 tot D6: 5, 10, 0, 15 en 20.",
     "<b>Tabblad Kantoor:</b> typ in D1 de titel <b>Klant sinds</b>. Typ in D2 tot D6: 2019-03-14, 2020-09-01, 2021-05-23, 2022-11-08 en 2023-01-30.",
     S("Kijk naar cel D2.", F("Wat zie je in D2?", "14/03/2019", "14/3/2019", "14/03/19"), F("Is dat volgens de NBN-normen?", "nee", "neen")),
     S("Selecteer D2:D6. Kies Datum, locatie Nederlands (België), type <b>14 maart 2001</b>.", F("Wat zie je nu in D2?", "14 maart 2019")),
     "<b>Tabblad Magazijn:</b> typ in D1 de titel <b>Verbruik per jaar</b>. Typ in D2 tot D6 zonder spaties: 12500, 3480, 24650, 8900 en 125000.",
     S("Welke cellen hebben een getal met meer dan vier cijfers?", F("Cellen:", "D2, D4 en D6", "D2 D4 D6", "D2, D4, D6", "D2;D4;D6", "D2 D4 en D6")),
     S("Selecteer alleen die cellen (met ⌘) en kies Aangepast: <code># ### ##0</code>.", OPEN("Staan D3 en D5 nog zoals ze waren? Waarom?", "Ja. 3480 en 8900 hebben maar vier cijfers. Daar komt geen spatie, dus je hebt ze niet geselecteerd.")),
     S("<b>Tabblad Schoolshop:</b> geef de prijzen B2:B6 de notatie Valuta.", F("Wat toont B2?", "€ 2,50")),
     BEWAAR],
    start: XS("oefenbestand_winkel.xlsx"), startNote: "Je werkt verder in het oefenbestand winkel." },
  { title: "Oefening 2: Vier notaties",
    task: ["Maak een nieuwe werkmap. Plak de tabel in A1 en maak de kolommen breed genoeg.",
     S("Geef het bedrag in B2 de notatie Valuta.", F("Wat zie je in B2?", "€ 649,99"), F("Wat staat er in de formulebalk?", "649,99")),
     S("Geef het getal in B3 de NBN-notatie voor grote getallen.", F("Wat zie je in B3?", "125 430")),
     S("Toon de datum in B4 voluit.", F("Wat zie je in B4?", "14 maart 2026")),
     S("Typ in A5 het woord <b>Korting</b>. Stel in B5 eerst de procentnotatie in en typ dan 15.", F("Wat zie je in B5?", "15 %")),
     S("Typ in B6 het getal 15. Kies daarna dezelfde procentnotatie.", F("Wat zie je in B6?", "1500 %"), OPEN("Waarom?", "Je hebt eerst getypt en daarna pas de procentnotatie gekozen. Excel rekent 15 dan om naar 1500 %. Eerst opmaken, dan typen!")),
     "Bewaar de werkmap als <b>Notaties_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: TABEL([["Omschrijving", "Waarde"], ["Prijs laptop", "649,99"], ["Bezoekers festival", "125430"], ["Startdatum", "2026-03-14"]]), copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: De prijslijst van de fietsenwinkel",
    task: [ZELF,
     "Maak een nieuwe werkmap en plak de tabel in A1.",
     "Zorg dat alles volgens de NBN-normen staat: de prijzen als valuta, de datums voluit en de kilometerstanden correct gegroepeerd.",
     "Maak in kolom E een kolom <b>Korting</b> met de kortingen 10, 15, 5, 0 en 20, als procent volgens de NBN-normen.",
     S("Controleer je werk.", F("Prijs van de racefiets (cel):", "€ 799,00"), F("Kilometerstand van de e-bike:", "18 640"), F("Kilometerstand van de mountainbike:", "9870"), F("Op voorraad sinds (stadsfiets):", "1 maart 2025"), F("Korting van de e-bike:", "15 %")),
     S("Welke kilometerstanden kregen de notatie # ### ##0?", F("Cellen:", "D3 en D4", "D3, D4", "D3 D4", "D3;D4", "D3:D4")),
     "Bewaar de werkmap als <b>Fietsen_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: TABEL([["Fiets", "Prijs", "Op voorraad sinds", "Kilometerstand testfiets"], ["Stadsfiets", "549", "2025-03-01", "1250"], ["E-bike", "949", "2024-11-15", "18640"], ["Racefiets", "799", "2025-06-20", "32500"], ["Kinderfiets", "239", "2025-09-02", "480"], ["Mountainbike", "689", "2024-04-10", "9870"]]), copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 3. GEGEVENS DOORVOEREN ================= */
const H3 = {
 id: "doorvoeren", title: "3. Gegevens doorvoeren",
 keys: [["⌘ + D", "De bovenste cel naar beneden doorvoeren"], ["⌘ + R", "De meest linkse cel naar rechts doorvoeren"]],
 intro: "Met de vulgreep laat je Excel gegevens kopiëren en reeksen aanvullen: dagen, maanden, nummers en datums. Zo hoef je niet alles zelf te typen.",
 goals: [
  "Ik kan de vulgreep vinden en herkennen aan het zwarte plusje.",
  "Ik kan een gegeven kopiëren met de vulgreep, in vier richtingen.",
  "Ik kan een reeks doorvoeren: dagen, maanden, nummers en getallen.",
  "Ik weet dat Excel bij getallen twee cellen nodig heeft.",
  "Ik kan dubbelklikken op de vulgreep om een lange lijst aan te vullen.",
  "Ik kan datums en procenten volgens de NBN-normen doorvoeren.",
  "Ik kan de opties voor automatisch aanvullen gebruiken.",
  "Ik kan doorvoeren met ⌘ + D en ⌘ + R."],
 theory: `
<h2>1. Waarom doorvoeren?</h2>
<p>Je maakt een overzicht voor een hele week of een heel schooljaar. Alle dagen en datums zelf typen? Saai en traag. Excel kan dat voor je doen. Dat heet <span class="hl">doorvoeren</span>.</p>

<h2>2. De vulgreep</h2>
<p>Klik op een cel. Rechtsonder in de dikke rand zie je een klein vierkantje. Dat is de <span class="hl">vulgreep</span>.</p>
${IMG("vulgreep", "De vulgreep rechtsonder in de cel: het dikke witte kruis wordt een dun zwart plusje", "wide")}
<div class="tip"><b>Belangrijk:</b> zet je muis precies op de vulgreep. Het dikke witte kruis wordt dan een <b>dun zwart plusje (+)</b>. Pas dan kan je doorvoeren.</div>

<h2>3. Een gegeven kopiëren</h2>
<ol class="howto">
<li>Klik op de cel.</li>
<li>Zet je muis op de vulgreep tot je het zwarte plusje ziet.</li>
<li>Houd de muis ingedrukt en sleep over de andere cellen.</li>
<li>Laat los.</li>
</ol>
<p>Je kan in vier richtingen slepen: naar beneden, naar rechts, naar boven en naar links.</p>
<div class="tip"><b>Let op:</b> staat er al iets in de cellen? Dan wordt dat overschreven.</div>

<h2>4. Een reeks doorvoeren</h2>
<p>Excel herkent patronen en zet ze zelf verder.</p>
<table class="info"><tr><th>Je typt</th><th>Je sleept</th><th>Je krijgt</th></tr>
<tr><td>maandag</td><td>omlaag</td><td>dinsdag, woensdag, donderdag …</td></tr>
<tr><td>januari</td><td>naar rechts</td><td>februari, maart, april …</td></tr>
<tr><td>Rek 1</td><td>omlaag</td><td>Rek 2, Rek 3, Rek 4 …</td></tr>
<tr><td>K001</td><td>omlaag</td><td>K002, K003, K004 …</td></tr>
<tr><td>1 (één cel)</td><td>omlaag</td><td>1, 1, 1 … (alleen kopieën)</td></tr>
<tr><td>2 en 4 (twee cellen)</td><td>omlaag</td><td>6, 8, 10 …</td></tr></table>
${IMG("reeksen", "Drie reeksen: dagen, tekst met een nummer en getallen", "wide")}
<div class="tip"><b>Belangrijk:</b> bij <b>getallen</b> heeft Excel <b>twee cellen</b> nodig. Selecteer beide cellen en sleep dan. Excel kijkt naar het verschil: bij 2 en 4 is dat 2, dus volgt 6, 8, 10.</div>

<h2>5. Dubbelklikken op de vulgreep</h2>
<p>Een lange lijst slepen is lastig. Dubbelklik op de vulgreep: Excel vult vanzelf aan tot waar de kolom ernaast stopt.</p>
<div class="tip"><b>Ter info:</b> dit werkt alleen als er naast je kolom al gegevens staan.</div>

<h2>6. Datums en procenten doorvoeren</h2>
<p>De opmaak gaat mee met de vulgreep. Stel de eerste cel dus eerst in volgens de NBN-normen. Dan staan alle andere cellen ook goed.</p>
<ol class="howto">
<li>Selecteer de cel en druk op ${K("⌘", "1")}.</li>
<li>Kies Datum, type <b>14 maart 2001</b>, locatie Nederlands (België).</li>
<li>Typ de datum als 2026-11-02. Je ziet 2 november 2026.</li>
<li>Sleep de vulgreep naar beneden. Elke cel krijgt de volgende dag.</li>
</ol>
<p>Bij procent stel je eerst Aangepast <code># ##0 %</code> in, typ je bv. 10 en sleep je. Je krijgt overal 10 %.</p>

<h2>7. Opties voor automatisch aanvullen</h2>
<p>Na het slepen verschijnt een klein knopje. Klik erop om te kiezen wat Excel doorvoert.</p>
${IMG("opties-aanvullen", "Het knopje met opties na het slepen en de lijst met opties", "wide")}
<table class="info"><tr><th>Optie</th><th>Wat doet ze?</th></tr>
<tr><td>Cellen kopiëren</td><td>Elke cel krijgt dezelfde inhoud.</td></tr>
<tr><td>Reeks doorvoeren</td><td>Excel zet het patroon verder.</td></tr>
<tr><td>Alleen opmaak doorvoeren</td><td>Alleen de notatie gaat mee, de inhoud niet.</td></tr>
<tr><td>Doorvoeren zonder opmaak</td><td>Alleen de inhoud gaat mee, de notatie niet.</td></tr>
<tr><td>Snel aanvullen</td><td>Excel raadt een patroon uit jouw voorbeelden.</td></tr></table>

<h2>8. Doorvoeren met sneltoetsen</h2>
<p>Selecteer de cel met het gegeven <b>én</b> de lege cellen eronder of ernaast. Druk dan op:</p>
<ul><li>${K("⌘", "D")}: de bovenste cel gaat naar beneden.</li><li>${K("⌘", "R")}: de meest linkse cel gaat naar rechts.</li></ul>
<p>Het kan ook via tabblad Start → <b>Doorvoeren</b> → Omlaag, Rechts, Omhoog of Links.</p>`,
 quiz: [
  { t: "tf", q: "Met de vulgreep kan je alleen naar beneden slepen.", a: false, e: "Je kan in vier richtingen slepen." },
  { t: "tf", q: "Het zwarte plusje (+) verschijnt als je precies op de vulgreep staat.", a: true, e: "Juist. Pas dan kan je doorvoeren." },
  { t: "tf", q: "Typ je één getal (bv. 5) en sleep je de vulgreep, dan krijg je 6, 7, 8.", a: false, e: "Met één getal krijg je kopieën: 5, 5, 5. Voor een reeks heb je twee cellen nodig." },
  { t: "tf", q: "Met twee getallen (2 en 4) zet Excel het patroon voort.", a: true, e: "Juist: 6, 8, 10 …" },
  { t: "tf", q: "De opmaak (bv. een datum voluit) gaat mee bij het doorvoeren.", a: true, e: "Juist. Stel dus eerst de notatie in." },
  { t: "tf", q: "⌘ + D voert een cel naar rechts door.", a: false, e: "⌘ + D gaat naar beneden. ⌘ + R gaat naar rechts." },
  { t: "match", q: "Hoe pak je dit aan?", p: [["De getallen 10, 20, 30, 40 laten volgen", "Selecteer twee cellen en sleep de vulgreep"], ["Een lange lijst snel aanvullen zonder slepen", "Dubbelklik op de vulgreep"], ["Alleen de notatie doorvoeren, zonder inhoud", "Knopje met opties, dan Alleen opmaak doorvoeren"], ["Een cel naar beneden kopiëren met het toetsenbord", "⌘ + D"], ["Hetzelfde woord in vijf cellen naast elkaar", "Sleep de vulgreep van één cel"]], e: "Bekijk de samenvatting in de theorie." },
  { t: "vul", q: "Je typt woensdag en sleept de vulgreep 1 cel omlaag. Wat verschijnt er?", a: ["donderdag"], e: "Excel kent de weekdagen: na woensdag komt donderdag." },
  { t: "vul", q: "Je typt K001 en sleept 3 cellen omlaag. Wat staat er in de laatste cel?", a: ["K004"], e: "K002, K003, K004." },
  { t: "uitleg", q: "Waarom stel je bij datums de notatie in vóór je doorvoert?",
    kern: [{ t: "De opmaak gaat mee met de vulgreep.", w: ["opmaak", "notatie", "gaat mee", "meegenomen", "mee"] },
           { t: "Dan staan alle datums meteen volgens de NBN-normen.", w: ["nbn", "voluit", "alle", "allemaal", "juist"] },
           { t: "Je moet het maar één keer instellen.", w: ["één keer", "1 keer", "een keer", "niet opnieuw", "niet elke"] }],
    model: "De vulgreep neemt de opmaak mee. Stel je de eerste cel eerst in volgens de NBN-normen (bv. voluit), dan staan alle doorgevoerde datums meteen goed. Je hoeft het maar één keer in te stellen." }
 ],
 exercises: [
  { title: "Oefening 1: Kopiëren en reeksen met de vulgreep",
    task: ["Werk in het oefenbestand winkel. Voeg een nieuw werkblad <b>Doorvoeren</b> toe.",
     "Typ in B3 het woord <b>Koek</b>. Sleep de vulgreep naar beneden tot B6.",
     "Typ in A8 het woord <b>Cola</b>. Sleep de vulgreep naar rechts tot D8.",
     "Typ in H6 het woord <b>Appel</b>. Sleep de vulgreep naar boven tot H3.",
     "Typ in K8 het woord <b>Water</b>. Sleep de vulgreep naar links tot H8.",
     S("Schrijf de bereiken op.", F("Alle cellen met Koek:", "B3:B6"), F("Alle cellen met Cola:", "A8:D8"), F("Alle cellen met Appel:", "H3:H6"), F("Richting van K8 naar H8:", "links", "naar links")),
     "Voeg een werkblad <b>Weekverkoop</b> toe. Typ in A1 tot E1: Dag, Datum, Plaats, Verkocht, Korting.",
     "Typ in A2 <b>maandag</b> en voer door tot A6.",
     S("Typ in D2 het getal 20 en in D3 het getal 25. Selecteer D2:D3 en sleep tot D6.", F("D4:", "30"), F("D5:", "35"), F("D6:", "40")),
     S("Ga naar het tabblad Kantoor. Typ in D1 <b>Nr</b>, in D2 het getal 1 en in D3 het getal 2. Selecteer D2:D3 en dubbelklik op de vulgreep.", F("Tot welke cel loopt de reeks?", "D6"), OPEN("Waarom stopt Excel daar?", "Omdat de kolom ernaast (C) gegevens heeft tot rij 6.")),
     BEWAAR],
    start: XS("oefenbestand_winkel.xlsx"), startNote: "Je werkt verder in het oefenbestand winkel." },
  { title: "Oefening 2: De weekverkoop",
    task: ["Ga verder in het tabblad <b>Weekverkoop</b>.",
     S("Stel B2 in op een datum voluit. Typ 2026-11-02 en sleep tot B6.", F("Wat staat er in B6?", "6 november 2026")),
     S("Typ in C2 <b>Schoolshop</b> en dubbelklik op de vulgreep.", F("Tot welke cel?", "C6")),
     S("Geef E2 de procentnotatie. Typ 10 en sleep tot E6.", F("Wat zie je in E6?", "10 %")),
     S("Typ in F1 <b>Omzet</b> en in F2 het getal 45 met de notatie Valuta. Sleep tot F6 en kies <b>Alleen opmaak doorvoeren</b>.", OPEN("Wat zie je in F3 tot F6?", "Niets: de cellen zijn leeg. Ze hebben wel al de notatie Valuta.")),
     S("Typ in F3 tot F6: 52, 38, 61 en 47.", F("Wat staat er in F3?", "€ 52,00")),
     S("Typ in H2 het woord <b>ja</b>. Selecteer H2:H6 en druk op ⌘ + D.", OPEN("Wat gebeurt er?", "In H2 tot H6 staat nu overal ja.")),
     BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand winkel." },
  { title: "Oefening 3: De planning van de sporthal",
    task: [ZELF,
     "Maak een nieuw werkblad <b>Sporthal</b>. Typ in A1 tot F1 de titels: Dag, Datum, Lokaal, Groep, Bezetting, Nr.",
     "Vul de rijen 2 tot 6 aan. Gebruik altijd de vulgreep of ⌘ + D. Typ zo weinig mogelijk!",
     "Dag: van maandag tot vrijdag. Datum: vanaf 2027-01-04, voluit. Lokaal: overal Sporthal. Groep: G01 tot G05. Bezetting: overal 75 %, volgens de NBN-normen. Nr: 5, 10, 15, 20, 25.",
     S("Controleer rij 6.", F("Dag in A6:", "vrijdag"), F("Datum in B6:", "8 januari 2027"), F("Groep in D6:", "G05"), F("Bezetting in E6:", "75 %"), F("Nr in F6:", "25")),
     S("Hoeveel cellen moest je zelf typen in kolom F?", F("Aantal:", "2")),
     BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand winkel." }
 ]
};

/* ================= 4. OPMAAK VAN JE WERKBLAD ================= */
const H4 = {
 id: "opmaak", title: "4. Opmaak van je werkblad",
 keys: [["⌘ + B", "Vet"], ["⌘ + I", "Cursief"], ["⌘ + U", "Onderstrepen"], ["⌘ + Z", "Ongedaan maken"]],
 intro: "Met een goede opmaak is je werkblad leesbaar en professioneel: een duidelijke titel, een kopregel in kleur, nette bedragen en randen. Met voorwaardelijke opmaak kleurt Excel zelf de belangrijke cellen.",
 goals: [
  "Ik kan tekst vet, cursief en onderstreept maken en een tekstkleur kiezen.",
  "Ik kan tekst uitlijnen en tekstterugloop gebruiken.",
  "Ik kan de kolombreedte en rijhoogte aanpassen.",
  "Ik kan randen en een opvulkleur toevoegen.",
  "Ik kan een titel centreren over selectie.",
  "Ik kan celstijlen en Opmaken als tabel gebruiken.",
  "Ik kan voorwaardelijke opmaak gebruiken om cellen automatisch te kleuren."],
 theory: `
<h2>1. Waarom opmaak?</h2>
<p>Een lijst vol losse cijfers is moeilijk te lezen. Met een titel, een gekleurde kopregel en nette bedragen zie je meteen waar het over gaat.</p>
${IMG("opmaak-voor-na", "Dezelfde tabel zonder en met opmaak", "wide")}
<div class="tip"><b>Belangrijk:</b> opmaak verandert alleen de <b>weergave</b>, nooit de inhoud.</div>

<h2>2. Lettertype en tekst</h2>
<p>Selecteer de cellen. Op het tabblad <b>Start</b>, groep <b>Lettertype</b>, kies je het lettertype en de grootte. Met de letter <b>A</b> met een gekleurd streepje kies je de tekstkleur.</p>
<table class="info"><tr><th>Wat?</th><th>Sneltoets</th></tr>
<tr><td>Vet</td><td>${K("⌘", "B")}</td></tr>
<tr><td>Cursief</td><td>${K("⌘", "I")}</td></tr>
<tr><td>Onderstrepen</td><td>${K("⌘", "U")}</td></tr>
<tr><td>Ongedaan maken</td><td>${K("⌘", "Z")}</td></tr></table>
<div class="tip"><b>Ter info:</b> hou het rustig: één lettertype en hooguit twee kleuren.</div>

<h2>3. Uitlijnen en tekstterugloop</h2>
<ul>
<li>In de groep <b>Uitlijning</b> kies je: links, midden of rechts. En: bovenaan, midden of onderaan in de cel.</li>
<li>Te lange tekst? Klik op <b>Tekstterugloop</b>. De tekst loopt dan over meerdere regels in dezelfde cel.</li>
</ul>
<div class="tip"><b>Belangrijk:</b> tekst staat standaard <b>links</b>, getallen <b>rechts</b>. Staat een getal links? Dan ziet Excel het als tekst. Misschien typte je een punt in plaats van een komma.</div>

<h2>4. Kolombreedte en rijhoogte</h2>
<ul>
<li>Dubbelklik op de rand rechts van de kolomletter. De kolom past zich aan de langste inhoud aan.</li>
<li>Of sleep die rand naar links of rechts.</li>
<li>Voor een rij doe je hetzelfde met de rand onder het rijnummer.</li>
</ul>
<div class="tip"><b>Ter info:</b> zie je <b>#####</b> in een cel? Dan is de kolom te smal. Maak ze breder.</div>

<h2>5. Randen en opvulkleur</h2>
<ol class="howto">
<li>Selecteer de cellen.</li>
<li>Klik op het pijltje naast <b>Randen</b> en kies bv. <b>Alle randen</b>.</li>
<li>Klik op het pijltje naast <b>Opvulkleur</b> (de verfemmer) en kies een kleur.</li>
</ol>
<div class="tip"><b>Belangrijk:</b> donkere tekst op een lichte kleur, witte tekst op een donkere kleur. Zo blijft alles leesbaar.</div>

<h2>6. Een titel centreren</h2>
<p>Een titel hoort in het midden boven je tabel. Gebruik <b>Centreren over selectie</b>:</p>
<ol class="howto">
<li>Typ de titel in de eerste cel, bv. A1.</li>
<li>Selecteer de cellen boven je tabel, bv. A1:I1.</li>
<li>Open Cellen opmaken (${K("⌘", "1")}), tabblad <b>Uitlijning</b>.</li>
<li>Kies bij Horizontaal: <b>Centreren over selectie</b>. Klik op OK.</li>
</ol>
<div class="tip"><b>Belangrijk:</b> gebruik liever niet <b>Samenvoegen en centreren</b>. Samengevoegde cellen geven problemen bij sorteren, filteren en kopiëren.</div>

<h2>7. Snel opmaken</h2>
<ul>
<li><b>Celstijlen</b> (tabblad Start): kies een kant-en-klare stijl, zoals Titel, Kop 1, Goed of Slecht.</li>
<li><b>Opmaken als tabel</b> (tabblad Start): selecteer je lijst, kies een stijl en vink <b>Mijn tabel bevat kopteksten</b> aan. Je krijgt een gekleurde kopregel, om-en-om gekleurde rijen en filterknopjes.</li>
</ul>
<div class="tip"><b>Ter info:</b> een tabel groeit vanzelf mee als je er een rij onder typt.</div>

<h2>8. Voorwaardelijke opmaak</h2>
<p>Met <span class="hl">voorwaardelijke opmaak</span> kleurt Excel cellen <b>automatisch</b> als ze aan een voorwaarde voldoen. Bv. alle aantallen boven 150. Verandert een getal, dan verandert de kleur mee.</p>
<ol class="howto">
<li>Selecteer de cellen met getallen.</li>
<li>Tabblad Start → <b>Voorwaardelijke opmaak</b>.</li>
<li>Kies <b>Regels voor markeren van cellen</b> → <b>Groter dan</b>.</li>
<li>Typ 150 en kies een opmaak, bv. lichtrode opvulling.</li>
<li>Klik op OK.</li>
</ol>
${SHOT("X5", "het menu Voorwaardelijke opmaak, opengeklapt, met Regels voor markeren van cellen en Groter dan")}
<p>Er is nog meer: de <b>hoogste of laagste waarden</b> kleuren, <b>gegevensbalken</b> (hoe groter het getal, hoe langer het balkje) en <b>kleurenschalen</b>. Met <b>Regels wissen</b> haal je alles weer weg.</p>`,
 quiz: [
  { t: "tf", q: "Opmaak verandert de inhoud van een cel.", a: false, e: "Opmaak verandert alleen de weergave." },
  { t: "tf", q: "Met ⌘ + B maak je tekst vet.", a: true, e: "Juist: B van bold." },
  { t: "tf", q: "Een titel centreer je best met Centreren over selectie.", a: true, e: "Juist. Samengevoegde cellen geven problemen bij sorteren en filteren." },
  { t: "tf", q: "Bij voorwaardelijke opmaak moet je de kleur zelf aanpassen als een getal verandert.", a: false, e: "De kleur past zich vanzelf aan." },
  { t: "tf", q: "Zie je ##### in een cel, dan is de kolom te smal.", a: true, e: "Juist. Maak de kolom breder." },
  { t: "mc", q: "Een getal staat links in de cel. Wat is er waarschijnlijk aan de hand?", o: ["Excel ziet het als tekst, bv. omdat je een punt typte", "Het is een heel groot getal", "Het is een datum", "Er is niets aan de hand"], a: 0, e: "Getallen staan rechts. Staat een getal links, dan is het tekst." },
  { t: "mc", q: "Hoe maak je een kolom precies breed genoeg?", o: ["Dubbelklik op de rand rechts van de kolomletter", "Druk op ⌘ + B", "Kies Tekstterugloop", "Klik op de kolomletter"], a: 0, e: "Dubbelklikken op de rand past de breedte aan de langste inhoud aan." },
  { t: "mc", q: "Je wilt dat Excel alle aantallen boven 150 automatisch rood kleurt. Wat gebruik je?", o: ["Voorwaardelijke opmaak", "Opvulkleur", "Celstijlen", "Centreren over selectie"], a: 0, e: "Voorwaardelijke opmaak kleurt automatisch volgens een voorwaarde." },
  { t: "uitleg", q: "Waarom gebruik je voor een titel beter Centreren over selectie dan Samenvoegen en centreren?",
    kern: [{ t: "Samengevoegde cellen geven problemen.", w: ["samengevoegd", "samenvoegen", "problemen", "probleem"] },
           { t: "Bij sorteren, filteren of kopiëren.", w: ["sorteren", "filteren", "kopiëren", "kopieren"] },
           { t: "Bij centreren over selectie blijft de titel in één cel.", w: ["één cel", "1 cel", "een cel", "blijft", "niet samengevoegd"] }],
    model: "Samengevoegde cellen geven problemen bij sorteren, filteren en kopiëren. Met Centreren over selectie blijft de titel gewoon in één cel staan, maar ziet ze er toch gecentreerd uit." }
 ],
 exercises: [
  { title: "Oefening 1: De verkoopcijfers van de schoolshop",
    task: ["Download het oefenbestand verkoop en open het tabblad <b>Verkoop</b>.",
     "Selecteer de kopregel A3:I3. Maak de tekst vet (⌘ + B), geef de cellen een donkere opvulkleur en maak de tekst wit.",
     "Selecteer de prijzen C4:C13 en geef ze de notatie Valuta (⌘ + 1).",
     S("Klik op cel C4.", F("Wat staat er in de cel?", "€ 2,50"), F("En in de formulebalk?", "2,5", "2,50")),
     "Selecteer de maanden D3:I3 en lijn ze rechts uit.",
     "Maak de titel in A1 groter en vet. Selecteer A1:I1 en kies Centreren over selectie.",
     "Selecteer A3:I13 en kies Alle randen. Maak alle kolommen breed genoeg.",
     S("Selecteer D4:I13. Kies Voorwaardelijke opmaak → Groter dan 150.", F("Hoeveel cellen kleuren er?", "5")),
     S("Typ in D4 het getal 200.", OPEN("Wat gebeurt er?", "De cel krijgt vanzelf de kleur, want 200 is groter dan 150.")),
     "Druk op ⌘ + Z om D4 terug te zetten. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx") },
  { title: "Oefening 2: De ledenlijst van de sportclub",
    task: ["Maak een nieuwe werkmap. Plak de tabel in cel <b>A3</b>.",
     "Typ in A1 de titel <b>Ledenlijst sportclub</b>. Maak ze groot en vet en centreer ze over A1:E1.",
     "Geef de kopregel een donkere opvulkleur en witte, vette tekst.",
     S("Geef het lidgeld de notatie Valuta.", F("Wat zie je bij het lidgeld van Elise?", "€ 150,00")),
     "Geef de tabel Alle randen en maak de kolommen breed genoeg.",
     S("Kleur met voorwaardelijke opmaak alle leeftijden <b>kleiner dan 15</b>.", F("Hoeveel cellen kleuren er?", "4")),
     S("Verander de leeftijd van Amber in 16.", OPEN("Wat gebeurt er met haar cel?", "De kleur verdwijnt vanzelf, want 16 is niet kleiner dan 15.")),
     "Bewaar de werkmap als <b>Ledenlijst_voornaam_naam</b>."],
    start: null, copyNote: "Kopieer de tabel. Klik in Excel in cel <b>A3</b> en plak met ⌘ + V:", copyText: T_LEDEN, copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: De bestelling van de schoolshop",
    task: [ZELF,
     "Maak een nieuwe werkmap en plak de tabel in cel A3.",
     "Maak er een professionele lijst van:",
     "– een titel <b>Bestelling schoolshop</b>, gecentreerd boven de tabel;<br>– een opvallende kopregel;<br>– de prijzen als valuta volgens de NBN-normen;<br>– randen rond alle cellen;<br>– kolommen die breed genoeg zijn.",
     S("Kleur automatisch alle aantallen die <b>kleiner dan 10</b> zijn. Die producten moet je bijbestellen.", F("Hoeveel producten moet je bijbestellen?", "4")),
     "Bewaar de werkmap als <b>Bestelling_voornaam_naam</b>."],
    start: null, copyNote: "Kopieer de tabel. Klik in Excel in cel <b>A3</b> en plak met ⌘ + V:", copyText: T_BEST, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 5. SORTEREN EN FILTEREN ================= */
const H5 = {
 id: "sorteren", title: "5. Sorteren en filteren",
 keys: [["⌘ + Shift + F", "Filter aanzetten of uitzetten"]],
 intro: "Met sorteren zet je een lijst in een andere volgorde. Met filteren zie je alleen de rijen die je nodig hebt.",
 goals: [
  "Ik kan het verschil uitleggen tussen sorteren en filteren.",
  "Ik kan een lijst sorteren op één kolom, oplopend en aflopend.",
  "Ik kan sorteren op meerdere niveaus.",
  "Ik kan een filter aanzetten en filteren op een waarde.",
  "Ik kan een getalfilter en een tekstfilter gebruiken.",
  "Ik kan een filter wissen en uitzetten."],
 theory: `
<h2>1. Sorteren of filteren?</h2>
<p>Je beheert de personeelslijst. De baas vraagt: “Wie werkt er in het magazijn? Wie is het langst in dienst?” Dat zoek je niet zelf. Dat laat je Excel doen.</p>
<ul>
<li><span class="hl">Sorteren</span> zet je lijst in een andere volgorde, bv. van A naar Z of van hoog naar laag.</li>
<li><span class="hl">Filteren</span> toont alleen de rijen die je nodig hebt. De andere rijen worden even verborgen.</li>
</ul>

<h2>2. Sorteren op één kolom</h2>
<ol class="howto">
<li>Klik in <b>één cel</b> van de kolom waarop je wilt sorteren, bv. in de kolom Naam.</li>
<li>Ga naar het tabblad <b>Gegevens</b>.</li>
<li>Klik op <b>A naar Z</b> (oplopend) of <b>Z naar A</b> (aflopend).</li>
</ol>
<div class="tip"><b>Belangrijk:</b> klik in één cel. Selecteer niet de hele kolom! Dan sorteert Excel de hele rij mee, en blijven de gegevens van één persoon bij elkaar.</div>
<div class="tip"><b>Ter info:</b> bij getallen betekent A naar Z: van klein naar groot. Bij datums: van oud naar nieuw.</div>

<h2>3. Sorteren op meerdere niveaus</h2>
<p>Wil je eerst per afdeling sorteren en daarbinnen op naam? Dan sorteer je op twee niveaus.</p>
${IMG("sorteren-niveaus", "Eerst sorteren op Afdeling, dan op Naam", "wide")}
<ol class="howto">
<li>Klik in één cel van je lijst.</li>
<li>Tabblad Gegevens → <b>Sorteren</b>.</li>
<li>Controleer of het vakje voor <b>kopteksten</b> aanstaat.</li>
<li>Kies bij <b>Sorteren op</b> de kolom Afdeling, volgorde A naar Z.</li>
<li>Klik op het plusje en kies bij <b>Vervolgens op</b> de kolom Naam.</li>
<li>Klik op OK.</li>
</ol>

<h2>4. Filteren</h2>
<ol class="howto">
<li>Klik in één cel van je lijst.</li>
<li>Tabblad Gegevens → <b>Filter</b>, of ${K("⌘", "Shift", "F")}.</li>
<li>In elke kolomtitel verschijnt een pijltje. Klik op het pijltje van de kolom.</li>
<li>Vink alleen aan wat je wilt zien, bv. Magazijn. Klik op OK.</li>
</ol>
${SHOT("X6", "een lijst met filterpijltjes en het opengeklapte filtermenu van één kolom")}
<p>Je kan ook slimmer filteren: met een <b>getalfilter</b> (bv. groter dan 15), een <b>tekstfilter</b> (bv. begint met V) of een <b>datumfilter</b>.</p>
<div class="tip"><b>Belangrijk:</b> een filter <b>verbergt</b> rijen, maar wist ze niet. De rijnummers worden blauw. Onderaan staat bv. <b>8 van 24 records gevonden</b>.</div>
<ul>
<li><b>Filter wissen:</b> tabblad Gegevens → <b>Wissen</b>.</li>
<li><b>Filter uitzetten:</b> klik opnieuw op <b>Filter</b>.</li>
</ul>`,
 quiz: [
  { t: "tf", q: "Bij sorteren selecteer je best de hele kolom.", a: false, e: "Klik in één cel. Dan sorteert Excel de hele rij mee." },
  { t: "tf", q: "Een filter wist de rijen die je niet nodig hebt.", a: false, e: "Een filter verbergt de rijen alleen. Ze zijn er nog." },
  { t: "tf", q: "Met ⌘ + Shift + F zet je een filter aan.", a: true, e: "Juist." },
  { t: "tf", q: "Je kan op meerdere niveaus sorteren.", a: true, e: "Juist: bv. eerst op Afdeling, dan op Naam." },
  { t: "mc", q: "Op welk tabblad vind je Sorteren en Filter?", o: ["Gegevens", "Start", "Invoegen", "Beeld"], a: 0, e: "Sorteren en filteren staan op het tabblad Gegevens." },
  { t: "mc", q: "Je sorteert een kolom met getallen van A naar Z. Wat krijg je?", o: ["Van klein naar groot", "Van groot naar klein", "Alfabetisch op de eerste cijfers", "Niets: dat kan niet bij getallen"], a: 0, e: "A naar Z = oplopend: van klein naar groot." },
  { t: "mc", q: "Je wilt alle mensen met een uurloon boven € 15. Welk filter gebruik je?", o: ["Een getalfilter: groter dan 15", "Een tekstfilter: begint met 15", "Sorteren van Z naar A", "Een datumfilter"], a: 0, e: "Voor getallen gebruik je een getalfilter." },
  { t: "match", q: "Koppel de vraag aan de juiste aanpak.", p: [["Wie staat alfabetisch eerst?", "Sorteren van A naar Z"], ["Wie verdient het meest?", "Sorteren van Z naar A op loon"], ["Hoeveel mensen werken in het magazijn?", "Filteren op Magazijn"], ["Hoeveel namen beginnen met V?", "Tekstfilter: begint met V"]], e: "Sorteren verandert de volgorde, filteren toont een deel." },
  { t: "uitleg", q: "Wat is het verschil tussen sorteren en filteren?",
    kern: [{ t: "Sorteren verandert de volgorde.", w: ["volgorde", "ordenen", "a naar z", "rangschik"] },
           { t: "Filteren toont alleen bepaalde rijen.", w: ["toont", "alleen", "enkel", "laat zien", "zichtbaar"] },
           { t: "De andere rijen worden verborgen, niet gewist.", w: ["verborgen", "verbergt", "niet gewist", "niet weg", "verdwijnen niet"] }],
    model: "Sorteren zet de lijst in een andere volgorde, bv. van A naar Z. Filteren toont alleen de rijen die aan een voorwaarde voldoen. De andere rijen worden verborgen, maar niet gewist." }
 ],
 exercises: [
  { title: "Oefening 1: De personeelslijst",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Personeel</b>.",
     S("Klik in een cel van de kolom Naam en sorteer van A naar Z.", F("Wie staat bovenaan?", "Baert Hanne"), F("Wie staat onderaan?", "Wouters Tibo")),
     S("Sorteer op Uurloon van Z naar A.", F("Wie verdient het meest?", "Dubois Marie")),
     S("Sorteer op In dienst sinds van oud naar nieuw.", F("Wie is het langst in dienst?", "Dubois Marie")),
     S("Sorteer op twee niveaus: eerst op Afdeling, dan op Naam.", F("Wie staat bovenaan?", "Coppens Lukas")),
     S("Zet een filter aan (⌘ + Shift + F). Filter de kolom Afdeling op Magazijn.", F("Hoeveel mensen werken in het magazijn?", "8")),
     S("Filter daarnaast de kolom Gemeente op Brugge.", F("Hoeveel magazijnmedewerkers wonen in Brugge?", "2")),
     S("Wis de filters. Gebruik een getalfilter op Uurloon: groter dan 15.", F("Hoeveel mensen?", "7")),
     S("Wis de filters. Gebruik een tekstfilter op Naam: begint met V.", F("Hoeveel mensen?", "3")),
     "Wis de filters en zet de filter uit. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: De sportdag",
    task: ["Maak een nieuwe werkmap en plak de tabel in A1. Maak de kolommen breed genoeg.",
     S("Sorteer op Naam van A naar Z.", F("Wie staat bovenaan?", "Bauwens Yana"), F("Wie staat onderaan?", "Willems Nora")),
     S("Sorteer zo dat de hoogste punten bovenaan staan.", F("Wie heeft de meeste punten?", "Pauwels Mila")),
     S("Sorteer op twee niveaus: eerst op Klas, dan op Naam.", F("Wie staat bovenaan?", "De Smet Kobe")),
     S("Zet een filter aan en filter op de klas 4OL.", F("Hoeveel leerlingen?", "6")),
     S("Filter daarnaast op de gemeente Blankenberge.", F("Hoeveel leerlingen van 4OL komen uit Blankenberge?", "3")),
     S("Wis de filters. Gebruik een getalfilter: punten groter dan of gelijk aan 15.", F("Hoeveel leerlingen?", "7")),
     S("Wis de filters. Gebruik een tekstfilter: naam begint met D.", F("Hoeveel leerlingen?", "4")),
     "Wis de filters en zet de filter uit. Bewaar als <b>Sportdag_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_SPORT, copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: De webshop",
    task: [ZELF,
     "Maak een nieuwe werkmap en plak de tabel in A1. Geef de bedragen de notatie Valuta.",
     S("Sorteer de lijst zo dat de gemeenten in alfabetische volgorde staan, en binnen elke gemeente het hoogste bedrag bovenaan.", F("Wie staat bovenaan?", "Goossens")),
     S("Beantwoord met een filter.", F("Hoeveel bestellingen komen uit Brugge?", "5"), F("Hoeveel bestellingen zijn groter dan € 50?", "8"), F("Hoeveel rugzakken werden er besteld?", "3"), F("Hoeveel slaapzakken gingen naar Brugge?", "1")),
     "Wis alle filters. Bewaar als <b>Webshop_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_WEB, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 6. BLOKKEREN EN NOTITIES ================= */
const H6 = {
 id: "blokkeren", title: "6. Blokkeren en notities",
 intro: "Bij een lange lijst verdwijnt de kopregel als je naar beneden scrolt. Door te blokkeren blijft hij altijd zichtbaar. Met een notitie zet je een korte uitleg bij een cel.",
 goals: [
  "Ik kan de bovenste rij of de eerste kolom blokkeren.",
  "Ik kan deelvensters blokkeren vanaf een gekozen cel.",
  "Ik kan het blokkeren weer opheffen.",
  "Ik kan een notitie toevoegen, bekijken en verwijderen."],
 theory: `
<h2>1. Waarom blokkeren?</h2>
<p>Een lijst heeft soms honderden rijen. Scroll je naar beneden, dan verdwijnt de kopregel. Dan weet je niet meer welke kolom wat is. Daarom <span class="hl">blokkeer</span> je de titels: ze blijven altijd zichtbaar.</p>

<h2>2. Zo blokkeer je</h2>
<p>Ga naar het tabblad <b>Beeld</b> en klik op <b>Deelvensters blokkeren</b>. Je hebt drie keuzes:</p>
<table class="info"><tr><th>Keuze</th><th>Wat blijft zichtbaar?</th></tr>
<tr><td><b>Bovenste rij blokkeren</b></td><td>de eerste rij</td></tr>
<tr><td><b>Eerste kolom blokkeren</b></td><td>de eerste kolom</td></tr>
<tr><td><b>Deelvensters blokkeren</b></td><td>alles <b>boven</b> en <b>links</b> van de cel waarin je klikte</td></tr></table>
${SHOT("X7", "het tabblad Beeld met het menu Deelvensters blokkeren opengeklapt")}
<div class="tip"><b>Ter info:</b> wil je de kopregel én de eerste kolom blokkeren? Klik in cel <b>B2</b> en kies Deelvensters blokkeren. Alles boven B2 (rij 1) en links van B2 (kolom A) blijft staan.</div>
<p><b>Opheffen:</b> tabblad Beeld → Deelvensters blokkeren → <b>Blokkering van deelvensters opheffen</b>.</p>

<h2>3. Een notitie</h2>
<p>Een <span class="hl">notitie</span> is een kort geheugensteuntje bij een cel. Ze staat niet in je tabel.</p>
<ol class="howto">
<li>Klik op de cel.</li>
<li>Tabblad <b>Controleren</b> → <b>Nieuwe notitie</b>.</li>
<li>Typ je tekst en klik daarna op een andere cel.</li>
</ol>
<p>Een cel met een notitie herken je aan een <b>klein rood driehoekje</b> rechtsboven. Zet je muis op de cel, dan zie je de notitie. Aanpassen of verwijderen doe je ook op het tabblad Controleren.</p>
<div class="tip"><b>Ter info:</b> er bestaan ook <b>opmerkingen</b>. Daarmee voer je een gesprek met collega's in het bestand. Een notitie is gewoon een geheugensteuntje.</div>`,
 quiz: [
  { t: "mc", q: "Op welk tabblad vind je Deelvensters blokkeren?", o: ["Beeld", "Start", "Gegevens", "Controleren"], a: 0, e: "Blokkeren staat op het tabblad Beeld." },
  { t: "mc", q: "Je wilt rij 1 én kolom A blokkeren. In welke cel klik je voor je Deelvensters blokkeren kiest?", o: ["B2", "A1", "A2", "B1"], a: 0, e: "Alles boven en links van B2 blijft staan: rij 1 en kolom A." },
  { t: "vul", q: "Je wilt rij 1 tot en met 3 én kolom A blokkeren. In welke cel klik je?", a: ["B4"], e: "Alles boven B4 (rij 1 tot 3) en links van B4 (kolom A) blijft staan." },
  { t: "mc", q: "Hoe herken je een cel met een notitie?", o: ["Aan een klein rood driehoekje", "Aan een gele kleur", "Aan een sterretje", "Aan vette tekst"], a: 0, e: "Rechtsboven in de cel staat een klein rood driehoekje." },
  { t: "tf", q: "Een notitie staat zichtbaar in je tabel, net zoals gewone tekst.", a: false, e: "Een notitie zie je pas als je de muis op de cel zet." },
  { t: "tf", q: "Een notitie voeg je toe via het tabblad Controleren.", a: true, e: "Juist: Controleren → Nieuwe notitie." },
  { t: "uitleg", q: "Waarom blokkeer je de bovenste rij bij een lange lijst?",
    kern: [{ t: "Bij scrollen verdwijnt de kopregel anders.", w: ["scroll", "verdwijnt", "weg", "naar beneden"] },
           { t: "Dan weet je niet meer welke kolom wat is.", w: ["welke kolom", "titel", "kopregel", "weet niet"] },
           { t: "Geblokkeerd blijft de kopregel altijd zichtbaar.", w: ["zichtbaar", "blijft", "altijd"] }],
    model: "Scroll je in een lange lijst naar beneden, dan verdwijnt de kopregel en weet je niet meer welke kolom wat is. Blokkeer je de bovenste rij, dan blijft de kopregel altijd zichtbaar." }
 ],
 exercises: [
  { title: "Oefening 1: Blokkeren in de personeelslijst",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Personeel</b>.",
     S("Blokkeer de bovenste rij. Scroll naar beneden.", OPEN("Wat zie je bovenaan?", "De kopregel (Naam, Afdeling, Gemeente …) blijft bovenaan zichtbaar.")),
     S("Hef het blokkeren op. Blokkeer de eerste kolom. Scroll naar rechts.", F("Welke kolom blijft staan?", "A", "kolom A", "Naam", "de kolom Naam")),
     S("Hef het blokkeren op. Klik in cel B2 en kies Deelvensters blokkeren.", OPEN("Wat blijft er nu zichtbaar?", "Rij 1 (de kopregel) en kolom A (Naam).")),
     "Hef het blokkeren op.",
     S("Zet bij cel A2 een notitie met de tekst: <i>Houdt de kassa bij</i>.", OPEN("Hoe herken je een cel met een notitie?", "Aan een klein rood driehoekje rechtsboven in de cel.")),
     "Verwijder de notitie. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: Blokkeren in de verkoopcijfers",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Verkoop</b>.",
     S("Zorg dat de rijen 1 tot en met 3 én kolom A zichtbaar blijven als je scrolt.", F("In welke cel klik je?", "B4")),
     "Scroll naar beneden en naar rechts om te testen. Hef het blokkeren daarna op.",
     S("Zet bij de naam van het product <b>Water</b> een notitie: <i>Best verkochte product</i>.", F("In welke cel staat Water?", "A7")),
     "Zet bij <b>Appel</b> de notitie: <i>Minst verkochte product</i>.",
     BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 3: De schoolreis",
    task: [ZELF,
     "Maak een nieuwe werkmap en plak de tabel in A1. Maak de kolommen breed genoeg.",
     S("Zorg dat de kopregel en de kolommen Nr en Naam altijd zichtbaar blijven.", F("In welke cel klik je?", "C2")),
     S("Zet bij de naam van elke leerling met een allergie een notitie: <i>Let op bij het eten</i>.", F("Hoeveel notities heb je gemaakt?", "4")),
     S("Hoeveel leerlingen hebben nog niet betaald? Gebruik een filter.", F("Aantal:", "5")),
     "Wis de filter. Bewaar als <b>Schoolreis_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_REIS, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= HERHALING: DE SCOUTS ================= */
const HER_SCOUTS = {
 id: "herhaling-scouts", title: "Herhaling: de scouts", review: 10,
 intro: "Geen nieuwe theorie. Je bent secretaris van de scoutsgroep en maakt een nette ledenlijst. Je gebruikt notaties, opmaak, sorteren, filteren, blokkeren, notities en voorwaardelijke opmaak.",
 goals: [
  "Ik kan notaties volgens de NBN-normen instellen (H2).",
  "Ik kan een werkblad netjes opmaken, ook met voorwaardelijke opmaak (H4).",
  "Ik kan sorteren en filteren (H5).",
  "Ik kan blokkeren en notities gebruiken (H6)."],
 theory: null,
 quiz: [
  { t: "mc", q: "Je wilt alle cellen met het woord ‘nee’ automatisch rood kleuren. Wat kies je?", o: ["Voorwaardelijke opmaak → Tekst die bevat", "Opvulkleur", "Filter op nee", "Celstijl Slecht"], a: 0, e: "Voorwaardelijke opmaak kleurt automatisch, ook als er later iets verandert." },
  { t: "mc", q: "Je wilt weten hoeveel leden uit Brugge komen. Wat doe je?", o: ["Filteren op de gemeente Brugge", "Sorteren op gemeente", "De kopregel blokkeren", "Een notitie zetten"], a: 0, e: "Met een filter zie je alleen die rijen. Onderaan staat hoeveel records er gevonden zijn." }
 ],
 exercises: [
  { title: "Herhalingsoefening: de ledenlijst van de scouts",
    task: ["Download het oefenbestand scouts en open het tabblad <b>Leden</b>. De namen zijn verzonnen.",
     "<b>Opmaak.</b> Maak de kopregel A1:G1 vet en wit, met een donkergroene opvulkleur.",
     S("Zet de geboortedatums (kolom D) voluit.", F("Welke notatie stond er eerst?", "dd/mm/jjjj", "dd/mm/jj", "14/03/2015", "dag/maand/jaar")),
     "Geef het lidgeld (kolom F) de notatie Valuta. Maak alle kolommen breed genoeg.",
     "Geef A1:G31 Alle randen. Lijn de kolommen Nr en Betaald in het midden uit.",
     S("Kleur met voorwaardelijke opmaak alle cellen in kolom G met het woord <b>nee</b> rood (Tekst die bevat).", F("Hoeveel leden hebben nog niet betaald?", "8")),
     S("<b>Sorteren, filteren en blokkeren.</b> Blokkeer de bovenste rij en scroll naar beneden.", F("Blijft de kopregel zichtbaar?", "ja")),
     S("Sorteer eerst op Tak en dan op Naam.", F("Wie staat bovenaan?", "Arne Jacobs", "Jacobs Arne")),
     S("Filter op de tak Welpen.", F("Hoeveel welpen zijn er?", "8"), F("Hoeveel daarvan hebben nog niet betaald?", "2")),
     S("Wis de filter. Filter op de gemeente Brugge.", F("Hoeveel leden komen uit Brugge?", "6")),
     S("Wis de filter. Gebruik een getalfilter op Lidgeld: groter dan 50.", F("Hoeveel leden?", "16")),
     "Wis alle filters en zet de filter uit.",
     S("<b>Notities.</b> Zoek het oudste en het jongste lid (tip: sorteer op geboortedatum).", F("Oudste lid:", "Fenne Dhondt", "Dhondt Fenne"), F("Jongste lid:", "Sam Michiels", "Michiels Sam")),
     "Zet een notitie <i>Oudste lid</i> en <i>Jongste lid</i> bij hun namen.",
     "Maak er iets moois van met extra opmaak. " + BEWAAR],
    start: XS("oefenbestand_scouts.xlsx") }
 ]
};

/* ================= 7. REKENEN MET FORMULES ================= */
const H7 = {
 id: "formules", title: "7. Rekenen met formules",
 intro: "Met een formule rekent Excel alles zelf uit. Verandert er een getal, dan verandert de uitkomst mee.",
 goals: [
  "Ik weet dat een formule altijd begint met =.",
  "Ik kan een formule maken door op cellen te klikken.",
  "Ik ken de rekentekens + - * / en ^.",
  "Ik ken de rekenvolgorde en gebruik haakjes.",
  "Ik kan een formule doorvoeren met de vulgreep.",
  "Ik ken de foutmeldingen #DEEL/0!, #NAAM?, #WAARDE!, #VERW! en #####."],
 theory: `
<h2>1. Waarom formules?</h2>
<p>Met een rekenmachine begin je opnieuw als er een getal verandert. Excel is slimmer: met een <span class="hl">formule</span> rekent Excel alles zelf uit. Verandert er een getal? Dan past de uitkomst zich vanzelf aan.</p>
<p>Voorbeeld: de <b>omzet</b> van een product is de prijs maal het aantal verkochte stuks.</p>

<h2>2. Je eerste formule</h2>
<div class="tip"><b>Belangrijk:</b> een formule begint <b>altijd</b> met een gelijkheidsteken (<b>=</b>). Zonder = ziet Excel het als gewone tekst.</div>
<ol class="howto">
<li>Klik op de cel waar de uitkomst moet komen.</li>
<li>Typ <b>=</b>.</li>
<li>Klik op de cel met de prijs. Excel zet het celadres in je formule.</li>
<li>Typ een rekenteken, bv. <b>*</b>.</li>
<li>Klik op de cel met het aantal.</li>
<li>Druk op Enter.</li>
</ol>
<p>In de <b>cel</b> zie je de uitkomst. In de <b>formulebalk</b> zie je de formule, bv. =C4*D4.</p>
<div class="tip"><b>Ter info:</b> klik op cellen in plaats van getallen te typen. Dan rekent de formule mee als er een getal verandert.</div>

<h2>3. De rekentekens</h2>
<table class="info"><tr><th>Bewerking</th><th>Teken</th><th>Voorbeeld</th></tr>
<tr><td>Optellen</td><td><code>+</code></td><td><code>=C4+D4</code></td></tr>
<tr><td>Aftrekken</td><td><code>-</code></td><td><code>=C4-D4</code></td></tr>
<tr><td>Vermenigvuldigen</td><td><code>*</code></td><td><code>=C4*D4</code></td></tr>
<tr><td>Delen</td><td><code>/</code></td><td><code>=C4/D4</code></td></tr>
<tr><td>Macht</td><td><code>^</code></td><td><code>=C4^2</code></td></tr></table>

<h2>4. De rekenvolgorde</h2>
<p>Excel rekent zoals in de wiskunde:</p>
<ol class="howto"><li>wat tussen <b>haakjes</b> staat;</li><li><b>machten</b> (^);</li><li><b>vermenigvuldigen en delen</b> (* en /);</li><li><b>optellen en aftrekken</b> (+ en -).</li></ol>
<p>Voorbeeld: <code>=2+3*4</code> geeft <b>14</b> (eerst 3 × 4). Met haakjes: <code>=(2+3)*4</code> geeft <b>20</b>.</p>
<div class="tip"><b>Belangrijk:</b> twijfel je? Zet haakjes. Dan is het altijd duidelijk.</div>

<h2>5. Een formule doorvoeren</h2>
<p>Moet dezelfde formule in de cellen eronder? Voer ze door met de vulgreep, of dubbelklik op de vulgreep. Excel past de celadressen vanzelf aan: =C4*D4 wordt =C5*D5, =C6*D6 …</p>

<h2>6. Foutmeldingen</h2>
<p>Toont een cel een vreemde melding? Geen ramp. Excel vertelt je wat er mis is.</p>
<table class="info"><tr><th>Melding</th><th>Wat is er mis?</th></tr>
<tr><td><b>#DEEL/0!</b></td><td>Je deelt door 0 of door een lege cel.</td></tr>
<tr><td><b>#NAAM?</b></td><td>Excel kent de naam van de functie niet. Typfout?</td></tr>
<tr><td><b>#WAARDE!</b></td><td>Je rekent met tekst in plaats van getallen.</td></tr>
<tr><td><b>#VERW!</b></td><td>De cel waarnaar je verwijst, bestaat niet meer.</td></tr>
<tr><td><b>#####</b></td><td>Geen echte fout: de kolom is te smal.</td></tr></table>`,
 quiz: [
  { t: "tf", q: "Een formule begint met een gelijkheidsteken.", a: true, e: "Juist. Zonder = ziet Excel het als tekst." },
  { t: "tf", q: "In de formulebalk zie je de uitkomst, in de cel de formule.", a: false, e: "Het is omgekeerd: de uitkomst in de cel, de formule in de formulebalk." },
  { t: "tf", q: "Excel rekent eerst + en - en pas daarna * en /.", a: false, e: "Eerst haakjes, dan machten, dan * en /, en pas dan + en -." },
  { t: "tf", q: "Verandert een getal waarnaar je formule verwijst, dan past de uitkomst zich aan.", a: true, e: "Juist. Dat is het grote voordeel van een formule." },
  { t: "mc", q: "Wat geeft =2+3*4?", o: ["14", "20", "24", "9"], a: 0, e: "Eerst 3 × 4 = 12, dan 2 + 12 = 14." },
  { t: "mc", q: "Wat geeft =(2+3)*4?", o: ["20", "14", "24", "9"], a: 0, e: "Eerst wat tussen haakjes staat: 5 × 4 = 20." },
  { t: "vul", q: "Welk rekenteken gebruik je in Excel om te vermenigvuldigen?", a: ["*", "sterretje", "een sterretje"], e: "Vermenigvuldigen doe je met *." },
  { t: "match", q: "Koppel elke foutmelding aan wat er mis is.", p: [["#DEEL/0!", "Je deelt door 0 of een lege cel"], ["#NAAM?", "Excel kent de naam van de functie niet"], ["#WAARDE!", "Je rekent met tekst"], ["#####", "De kolom is te smal"]], e: "Bekijk de tabel met foutmeldingen." },
  { t: "mc", q: "Je voert =C4*D4 door naar de cel eronder. Welke formule staat daar?", o: ["=C5*D5", "=C4*D4", "=C5*D4", "=D4*E4"], a: 0, e: "Excel schuift de celadressen mee." },
  { t: "uitleg", q: "Waarom klik je in een formule op cellen in plaats van de getallen zelf te typen?",
    kern: [{ t: "De formule verwijst dan naar de cel.", w: ["verwijst", "celadres", "cel"] },
           { t: "Verandert het getal in de cel, dan rekent de formule mee.", w: ["verandert", "past aan", "rekent mee", "mee", "automatisch", "vanzelf"] },
           { t: "Je moet dan niets opnieuw typen.", w: ["opnieuw", "niet aanpassen", "zelf", "fout"] }],
    model: "Als je op cellen klikt, verwijst de formule naar die cellen. Verandert er een getal in de cel, dan rekent de formule vanzelf opnieuw. Typ je het getal zelf, dan moet je de formule telkens aanpassen." }
 ],
 exercises: [
  { title: "Oefening 1: De omzet van januari",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Verkoop</b>.",
     "Typ in J3 de titel <b>Omzet januari</b>.",
     S("Klik op J4 en maak een formule: de prijs (kolom C) maal het aantal in januari (kolom D).", F("Welke formule?", "=C4*D4", "=D4*C4")),
     S("Kijk naar J4.", F("Wat staat er in de cel?", "300", "€ 300,00"), F("En in de formulebalk?", "=C4*D4", "=D4*C4")),
     "Voer de formule door tot J13 (dubbelklik op de vulgreep). Geef J4:J13 de notatie Valuta.",
     S("Zoek de omzet van Water.", F("Omzet van Water in januari:", "€ 150,00")),
     S("Verander het aantal broodjes kaas in januari (D4) naar 200.", F("Wat staat er nu in J4?", "€ 500,00")),
     "Zet D4 terug op 120.",
     S("Typ in een lege cel =2+3*4 en in een andere =(2+3)*4.", F("Uitkomst =2+3*4:", "14"), F("Uitkomst =(2+3)*4:", "20")),
     S("Typ in een lege cel =C4/0.", F("Welke melding krijg je?", "#DEEL/0!", "#deel/0")),
     "Wis de cellen van stap 9 en 10. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: De bestelling voor het kantoor",
    task: ["Maak een nieuwe werkmap en plak de tabel in A1.",
     S("Typ in D1 de titel <b>Totaal</b>. Bereken in D2 de prijs maal het aantal.", F("Formule in D2:", "=B2*C2", "=C2*B2")),
     S("Voer de formule door tot D6. Geef B2:B6 en D2:D6 de notatie Valuta.", F("Totaal van de schriften (D3):", "€ 45,00")),
     S("Typ in A7 <b>Totaal bestelling</b>. Tel in D7 de vijf totalen op met een formule met +.", F("Formule in D7:", "=D2+D3+D4+D5+D6", "=SOM(D2:D6)"), F("Totaal bestelling:", "€ 185,40")),
     S("Er zijn 20 pakken printerpapier nodig in plaats van 10. Pas het aantal aan.", F("Nieuw totaal in D7:", "€ 244,40")),
     S("Typ in een lege cel =(B3+B4)*2 en in een andere =B3+B4*2.", F("Uitkomst =(B3+B4)*2:", "8,4", "8,40"), F("Uitkomst =B3+B4*2:", "6,6", "6,60")),
     "Bewaar als <b>Kantoor_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_KANT, copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: De kassa van de jeugdbeweging",
    task: [ZELF,
     "Maak een nieuwe werkmap en plak de tabel in A1. Geef de prijzen de notatie Valuta.",
     "Maak drie nieuwe kolommen met formules: <b>Winst per stuk</b> (verkoopprijs min inkoopprijs), <b>Omzet</b> (verkoopprijs maal verkocht) en <b>Winst totaal</b> (winst per stuk maal verkocht). Voer alles door en geef de bedragen de notatie Valuta.",
     "Bereken onder de tabel de totale winst met een formule.",
     S("Controleer.", F("Winst per stuk van een hotdog:", "€ 1,90"), F("Omzet van de frisdrank:", "€ 126,00"), F("Winst totaal van de wafels:", "€ 43,20"), F("Totale winst:", "€ 275,45"), F("Welk product brengt de meeste winst op?", "Hotdog", "de hotdog")),
     "Bewaar als <b>Kassa_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_KAS, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 8. FUNCTIES ================= */
const H8 = {
 id: "functies", title: "8. Functies",
 keys: [["⌘ + Shift + T", "AutoSom: de functie SOM invoegen"]],
 intro: "Een functie is een kant-en-klare formule. Je leert optellen, het grootste en kleinste getal zoeken, het gemiddelde berekenen, afronden, tellen en Excel laten kiezen met ALS.",
 goals: [
  "Ik kan uitleggen wat een functie is: een naam met argumenten tussen haakjes.",
  "Ik weet dat ik argumenten scheid met een puntkomma en tekst tussen aanhalingstekens zet.",
  "Ik kan de functie SOM gebruiken, ook met AutoSom.",
  "Ik kan de functies MAX, MIN en GEMIDDELDE gebruiken.",
  "Ik kan afronden met AFRONDEN en ik ken het verschil met een notatie.",
  "Ik kan tellen met AANTAL en AANTALARG.",
  "Ik kan optellen en tellen met een voorwaarde: SOM.ALS en AANTAL.ALS.",
  "Ik kan Excel laten kiezen met de functie ALS."],
 theory: `
<h2>1. Wat is een functie?</h2>
<p>Je wilt twaalf getallen optellen. Typ je dan =B1+B2+B3+…? Dat is veel werk. Met een <span class="hl">functie</span> gaat het sneller. Een functie is een <b>kant-en-klare formule</b>.</p>
<p>Een functie heeft altijd:</p>
<ul><li>een <b>naam</b>, bv. SOM;</li><li>daarna, tussen haakjes, de <b>argumenten</b>: wat Excel moet weten.</li></ul>
<p>Voorbeeld: <code>=SOM(D4:I4)</code> telt de cellen D4 tot en met I4 op.</p>
${IMG("functie-opbouw", "Zo is een functie opgebouwd: de naam, het bereik, het criterium en het som_bereik, gescheiden door puntkomma's", "wide")}
<div class="tip"><b>Belangrijk:</b> op een Belgische Mac scheid je de argumenten met een <b>puntkomma (;)</b>. Tekst zet je tussen <b>aanhalingstekens</b>, zoals "Drank".</div>
<div class="tip"><b>Ter info:</b> typ je =SO, dan toont Excel een lijst met functies. Druk op <kbd>Tab</kbd> om de juiste te kiezen. Via <b>fx</b> naast de formulebalk zie je alle functies.</div>
${SHOT("X1", "de lijst met voorgestelde functies die verschijnt als je =SO typt")}

<h2>2. SOM met AutoSom</h2>
<p>De functie <b>SOM</b> telt getallen op. Het snelst gaat dat met de knop <b>AutoSom</b> (Σ):</p>
<ol class="howto">
<li>Klik op de cel waar de som moet komen.</li>
<li>Klik op het tabblad Start op <b>AutoSom (Σ)</b>, of druk op ${K("⌘", "Shift", "T")}.</li>
<li>Excel zet een stippellijn rond de cellen. <b>Controleer</b> of dat de juiste cellen zijn.</li>
<li>Druk op Enter.</li>
</ol>
${SHOT("X2", "de knop AutoSom (Σ) op het tabblad Start en een formule =SOM(…) met de stippellijn rond het bereik")}
<div class="tip"><b>Belangrijk:</b> Excel raadt het bereik, maar raadt soms fout. Staat de stippellijn niet goed? Sleep dan zelf over de juiste cellen.</div>

<h2>3. MAX, MIN en GEMIDDELDE</h2>
<table class="info"><tr><th>Functie</th><th>Wat doet ze?</th><th>Voorbeeld</th></tr>
<tr><td><b>MAX</b></td><td>zoekt het grootste getal</td><td><code>=MAX(K4:K13)</code></td></tr>
<tr><td><b>MIN</b></td><td>zoekt het kleinste getal</td><td><code>=MIN(K4:K13)</code></td></tr>
<tr><td><b>GEMIDDELDE</b></td><td>berekent het gemiddelde</td><td><code>=GEMIDDELDE(K4:K13)</code></td></tr></table>
<p>Je vindt ze bij het pijltje naast AutoSom, of je typt ze zelf.</p>
${SHOT("X3", "het keuzepijltje naast AutoSom, opengeklapt, met Som, Gemiddelde, Aantal, Max en Min")}

<h2>4. AFRONDEN</h2>
<p>Te veel cijfers na de komma? Met <b>AFRONDEN</b> rond je af op het aantal decimalen dat jij kiest.</p>
<p><code>=AFRONDEN(getal;aantal_decimalen)</code></p>
<p>Voorbeeld: <code>=AFRONDEN(K18;0)</code> rondt af op een geheel getal. 553,7 wordt 554.</p>
<div class="tip"><b>Belangrijk:</b> een <b>notatie</b> verandert alleen de weergave: de inhoud blijft het volledige getal. <b>AFRONDEN</b> verandert de inhoud wél. Kijk maar in de formulebalk!</div>

<h2>5. Tellen: AANTAL en AANTALARG</h2>
<table class="info"><tr><th>Functie</th><th>Wat telt ze?</th><th>Voorbeeld</th></tr>
<tr><td><b>AANTAL</b></td><td>cellen met een <b>getal</b></td><td><code>=AANTAL(D4:I13)</code></td></tr>
<tr><td><b>AANTALARG</b></td><td>alle cellen die <b>niet leeg</b> zijn (getallen én tekst)</td><td><code>=AANTALARG(A4:B13)</code></td></tr></table>

<h2>6. Met een voorwaarde: SOM.ALS en AANTAL.ALS</h2>
<p>Soms wil je alleen optellen of tellen wat aan een <b>voorwaarde</b> voldoet. Bv. alleen de dranken.</p>
<table class="info"><tr><th>Functie</th><th>Wat doet ze?</th><th>Voorbeeld</th></tr>
<tr><td><b>SOM.ALS</b></td><td>telt alleen de waarden op die bij de voorwaarde horen</td><td><code>=SOM.ALS(B4:B13;"Drank";K4:K13)</code></td></tr>
<tr><td><b>AANTAL.ALS</b></td><td>telt hoeveel cellen aan de voorwaarde voldoen</td><td><code>=AANTAL.ALS(B4:B13;"Drank")</code></td></tr></table>
<p>Bij SOM.ALS zeg je: <b>waar</b> zoekt Excel (B4:B13), <b>wat</b> zoekt Excel ("Drank") en <b>wat</b> telt Excel op (K4:K13).</p>
<div class="tip"><b>Ter info:</b> de voorwaarde mag ook een vergelijking zijn, tussen aanhalingstekens. <code>=AANTAL.ALS(C4:C13;"&lt;1")</code> telt alle prijzen onder € 1.</div>

<h2>7. De functie ALS</h2>
<p>Met <b>ALS</b> laat je Excel kiezen. Is iets waar, dan toont Excel het ene. Is het niet waar, dan het andere. Zoals: als het regent, neem ik een paraplu, anders niet.</p>
<p><code>=ALS(test;waarde_als_waar;waarde_als_onwaar)</code></p>
<p>Voorbeeld: de voorraad staat in B2, het minimum in C2. Is de voorraad te klein, dan toont Excel “Bestellen”, anders “OK”:</p>
<p><code>=ALS(B2&lt;C2;"Bestellen";"OK")</code></p>
<table class="info"><tr><th>Teken</th><th>Betekenis</th></tr>
<tr><td><code>=</code></td><td>is gelijk aan</td></tr>
<tr><td><code>&lt;&gt;</code></td><td>is niet gelijk aan</td></tr>
<tr><td><code>&lt;</code></td><td>is kleiner dan</td></tr>
<tr><td><code>&gt;</code></td><td>is groter dan</td></tr>
<tr><td><code>&lt;=</code></td><td>is kleiner dan of gelijk aan</td></tr>
<tr><td><code>&gt;=</code></td><td>is groter dan of gelijk aan</td></tr></table>
<div class="tip"><b>Belangrijk:</b> tekst die Excel moet tonen, zet je tussen aanhalingstekens. Getallen en celadressen niet.</div>`,
 quiz: [
  { t: "match", q: "Koppel de situatie aan de juiste functie.", p: [
     ["Je zoekt de hoogste verkoop.", "MAX"],
     ["Je wilt de omzet van alle dranken optellen.", "SOM.ALS"],
     ["Je wilt tonen of een product besteld moet worden.", "ALS"],
     ["Je wilt weten hoeveel producten goedkoper zijn dan 1 euro.", "AANTAL.ALS"],
     ["Je wilt de uitkomst afronden op twee decimalen.", "AFRONDEN"],
     ["Je wilt het gemiddelde van een rij getallen.", "GEMIDDELDE"],
     ["Je wilt alle aantallen optellen.", "SOM"]], e: "Bekijk de tabellen met functies in de theorie." },
  { t: "mc", q: "Waarmee scheid je de argumenten van een functie op een Belgische Mac?", o: ["Met een puntkomma (;)", "Met een komma (,)", "Met een dubbele punt (:)", "Met een spatie"], a: 0, e: "Argumenten scheid je met een puntkomma. De dubbele punt gebruik je in een bereik, zoals D4:I4." },
  { t: "vul", q: "Vul aan: =…(D4:I4) telt de cellen D4 tot en met I4 op.", a: ["som"], e: "=SOM(D4:I4)." },
  { t: "volgorde", q: "Zet de stappen van AutoSom in de juiste volgorde.", items: ["Klik op de cel waar de som moet komen.", "Klik op AutoSom (Σ) of druk op ⌘ + Shift + T.", "Controleer of de stippellijn om de juiste cellen staat.", "Druk op Enter."], e: "Eerst de cel kiezen, dan AutoSom, controleren en bevestigen." },
  { t: "tf", q: "AutoSom kiest altijd het juiste bereik.", a: false, e: "Excel raadt het bereik. Controleer altijd de stippellijn." },
  { t: "mc", q: "Wat geeft =AFRONDEN(553,7;0)?", o: ["554", "553", "553,7", "550"], a: 0, e: "Afronden op 0 decimalen: 553,7 wordt 554." },
  { t: "tf", q: "Toon je een getal met 0 decimalen via een notatie, dan verandert ook de inhoud.", a: false, e: "Een notatie verandert alleen de weergave. AFRONDEN verandert de inhoud." },
  { t: "mc", q: "In A1:A5 staan: 12, Cola, 7, (leeg), 3. Wat geeft =AANTAL(A1:A5)?", o: ["3", "4", "5", "22"], a: 0, e: "AANTAL telt alleen getallen: 12, 7 en 3." },
  { t: "mc", q: "In A1:A5 staan: 12, Cola, 7, (leeg), 3. Wat geeft =AANTALARG(A1:A5)?", o: ["4", "3", "5", "1"], a: 0, e: "AANTALARG telt alle cellen die niet leeg zijn." },
  { t: "mc", q: "Welke formule telt hoeveel producten in B4:B13 de categorie Drank hebben?", o: ["=AANTAL.ALS(B4:B13;\"Drank\")", "=AANTAL.ALS(B4:B13;Drank)", "=SOM(B4:B13;\"Drank\")", "=AANTAL(B4:B13;\"Drank\")"], a: 0, e: "AANTAL.ALS, met Drank tussen aanhalingstekens." },
  { t: "mc", q: "De voorraad in B2 is 15, het minimum in C2 is 20. Wat toont =ALS(B2<C2;\"Bestellen\";\"OK\")?", o: ["Bestellen", "OK", "15", "ONWAAR"], a: 0, e: "15 is kleiner dan 20: de test is waar." },
  { t: "match", q: "Koppel elk teken aan de betekenis.", p: [["<>", "is niet gelijk aan"], ["<=", "is kleiner dan of gelijk aan"], [">=", "is groter dan of gelijk aan"], ["<", "is kleiner dan"]], e: "Bekijk de tabel bij de functie ALS." },
  { t: "uitleg", q: "Wat is een functie? Hoe is ze opgebouwd? Geef een voorbeeld.",
    kern: [{ t: "Een kant-en-klare formule.", w: ["kant-en-klare", "kant en klare", "klaar", "formule"] },
           { t: "Een naam, bv. SOM.", w: ["naam", "som", "max", "min", "gemiddelde"] },
           { t: "Argumenten tussen haakjes.", w: ["argument", "haakje", "haakjes", "bereik"] },
           { t: "Met een voorbeeld.", w: ["=som(", "=max(", "=min(", "=gemiddelde(", "voorbeeld", "bijvoorbeeld", "bv"] }],
    model: "Een functie is een kant-en-klare formule. Ze heeft een naam en daarna, tussen haakjes, de argumenten. Bijvoorbeeld =SOM(D4:I4) telt de cellen D4 tot en met I4 op." },
  { t: "uitleg", q: "Wat is het verschil tussen afronden met een notatie en met de functie AFRONDEN?",
    kern: [{ t: "Een notatie verandert alleen de weergave.", w: ["weergave", "ziet", "toont"] },
           { t: "De inhoud blijft het volledige getal.", w: ["inhoud", "volledige", "blijft"] },
           { t: "AFRONDEN verandert de inhoud wél.", w: ["afronden", "verandert", "echt"] },
           { t: "Dat zie je in de formulebalk.", w: ["formulebalk"] }],
    model: "Een notatie verandert alleen de weergave: in de cel zie je minder decimalen, maar de inhoud blijft het volledige getal. AFRONDEN verandert de inhoud wél. Dat zie je in de formulebalk." }
 ],
 exercises: [
  { title: "Oefening 1: SOM, MAX, MIN, GEMIDDELDE en AFRONDEN",
    task: ["Ga verder in het tabblad <b>Verkoop</b> van het oefenbestand verkoop.",
     "Typ in K3 de titel <b>Totaal verkocht</b>.",
     S("Bereken in K4 met SOM hoeveel broodjes kaas er in totaal verkocht zijn (D4:I4).", F("Formule in K4:", "=SOM(D4:I4)"), F("Resultaat in K4:", "815")),
     "Voer de formule door tot K13.",
     S("Typ in A15 <b>Totaal alle producten</b>. Bereken in K15 de som van K4:K13.", F("Totaal:", "5537")),
     S("Typ in A16 <b>Meest verkocht</b>. Bereken in K16 het maximum.", F("Hoeveel?", "997"), F("Welk product?", "Water")),
     S("Typ in A17 <b>Minst verkocht</b>. Bereken in K17 het minimum.", F("Hoeveel?", "229"), F("Welk product?", "Appel")),
     S("Typ in A18 <b>Gemiddelde</b>. Bereken in K18 het gemiddelde.", F("Gemiddelde:", "553,7")),
     S("Typ in A19 <b>Gemiddelde afgerond</b>. Rond in K19 af op een geheel getal.", F("Formule in K19:", "=AFRONDEN(K18;0)"), F("Wat zie je?", "554")),
     S("Moet er in K15 een spatie tussen de duizendtallen?", OPEN("Waarom wel of niet?", "Nee: 5537 heeft maar vier cijfers. Pas vanaf vijf cijfers groepeer je per drie.")),
     BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: Tellen met voorwaarden en ALS",
    task: ["Ga verder in het tabblad <b>Verkoop</b>.",
     S("Typ in A23 <b>Aantal dranken</b>. Tel in B23 hoeveel producten de categorie Drank hebben.", F("Formule in B23:", "=AANTAL.ALS(B4:B13;\"Drank\")"), F("Hoeveel?", "3")),
     S("Typ in A24 <b>Verkocht dranken</b>. Tel in B24 op hoeveel dranken er verkocht zijn (kolom K).", F("Formule in B24:", "=SOM.ALS(B4:B13;\"Drank\";K4:K13)"), F("Hoeveel?", "2207")),
     S("Doe hetzelfde in B25 voor <b>Snack</b> en in B26 voor <b>Eten</b>.", F("Snack:", "1538"), F("Eten:", "1792")),
     S("Typ in A27 <b>Producten onder € 1,00</b>. Tel in B27 hoeveel prijzen kleiner zijn dan 1.", F("Hoeveel?", "3"), OPEN("Welke producten?", "Koek, Appel en Snoep.")),
     S("Tel in B28 met AANTAL hoeveel cellen in D4:I13 een getal bevatten.", F("Hoeveel?", "60")),
     "Open het tabblad <b>Voorraad</b>. Typ in D1 de titel <b>Actie</b>.",
     S("Maak in D2 een ALS-functie: <b>Bestellen</b> als de voorraad kleiner is dan het minimum, anders <b>OK</b>. Voer door tot D11.", F("Formule in D2:", "=ALS(B2<C2;\"Bestellen\";\"OK\")", "=ALS(C2>B2;\"Bestellen\";\"OK\")", "=ALS(B2>=C2;\"OK\";\"Bestellen\")", "=ALS(C2<=B2;\"OK\";\"Bestellen\")")),
     S("Tel in F2 met AANTAL.ALS hoeveel producten je moet bestellen.", F("Hoeveel?", "4"), OPEN("Welke producten?", "Broodje kaas, Cola, Chips en Chocoladereep.")),
     S("Verander de voorraad van Cola naar 40.", OPEN("Wat verandert er?", "D6 (Cola) wordt OK en F2 wordt 3. Zet de voorraad daarna terug op 22.")),
     BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 3: De fruitverkoop",
    task: [ZELF,
     "De klassen verkopen dozen fruit voor een goed doel. Maak een nieuwe werkmap en plak de tabel in A1.",
     "Bereken onder de tabel met functies: het totaal, het maximum, het minimum, het gemiddelde en het gemiddelde afgerond op een geheel getal. Zet telkens een duidelijk label ervoor.",
     S("Controleer.", F("Totaal aantal dozen:", "204"), F("Meeste dozen:", "31"), F("Wie verkocht de meeste dozen?", "Lotte"), F("Minste dozen:", "9"), F("Gemiddelde:", "20,4"), F("Gemiddelde afgerond:", "20")),
     S("Bereken met functies met een voorwaarde.", F("Hoeveel leerlingen van 4OL?", "5"), F("Dozen verkocht door 4OL:", "99"), F("Dozen verkocht door 4BO:", "105")),
     S("Maak in kolom D een kolom <b>Doel</b>: wie 20 dozen of meer verkocht, krijgt <b>Doel bereikt</b>, de anderen <b>Nog niet</b>.", F("Formule in D2:", "=ALS(C2>=20;\"Doel bereikt\";\"Nog niet\")", "=ALS(C2<20;\"Nog niet\";\"Doel bereikt\")", "=ALS(20<=C2;\"Doel bereikt\";\"Nog niet\")"), F("Hoeveel leerlingen bereikten het doel?", "6")),
     "Bewaar als <b>Fruitverkoop_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_FRUIT, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 9. CELVERWIJZINGEN ================= */
const H9 = {
 id: "celverwijzingen", title: "9. Celverwijzingen",
 keys: [["⌘ + T", "Het $-teken toevoegen aan een celadres (absoluut maken)"]],
 intro: "Voer je een formule door, dan schuiven de celadressen mee. Soms moet één cel net vast blijven staan. Dat doe je met het $-teken.",
 goals: [
  "Ik weet wat een relatieve celverwijzing is: ze schuift mee.",
  "Ik weet wat een absolute celverwijzing is: ze blijft vast.",
  "Ik kan een cel vastzetten met $, ook met ⌘ + T.",
  "Ik weet wanneer ik een absolute verwijzing nodig heb."],
 theory: `
<h2>1. Relatief: de verwijzing schuift mee</h2>
<p>Typ je in J4 de formule <code>=C4*D4</code> en voer je die door naar beneden? Dan wordt het in J5 <code>=C5*D5</code>, in J6 <code>=C6*D6</code> … Excel past de celadressen aan.</p>
<p>Dat heet een <span class="hl">relatieve celverwijzing</span>: ze <b>schuift mee</b>. Meestal is dat precies wat je wilt.</p>

<h2>2. Absoluut: de verwijzing blijft vast</h2>
<p>Soms moet één cel vast blijven. Voorbeeld: de korting staat in één cel, B21. Elke formule in kolom M moet met díe cel rekenen. Dan zet je een <b>$</b> voor de letter en voor het cijfer: <code>$B$21</code>. Dat heet een <span class="hl">absolute celverwijzing</span>.</p>
${IMG("absoluut-relatief", "L4 schuift mee naar L5 en L6, $B$21 blijft altijd B21", "wide")}
<table class="info"><tr><th>Soort</th><th>Voorbeeld</th><th>Wat gebeurt er bij doorvoeren?</th></tr>
<tr><td><b>Relatief</b></td><td><code>B21</code></td><td>schuift mee</td></tr>
<tr><td><b>Absoluut</b></td><td><code>$B$21</code></td><td>blijft altijd B21</td></tr>
<tr><td><b>Gemengd</b></td><td><code>$B21</code> of <code>B$21</code></td><td>alleen de kolom of alleen de rij blijft vast</td></tr></table>

<h2>3. Zo zet je het $-teken</h2>
<ol class="howto">
<li>Typ je formule. Klik in de formule op het celadres dat vast moet staan.</li>
<li>Druk op ${K("⌘", "T")}. Excel zet de $-tekens er voor je bij.</li>
<li>Druk op Enter en voer de formule daarna pas door.</li>
</ol>
<div class="tip"><b>Belangrijk:</b> zet het $ <b>vóór</b> je de formule doorvoert. Anders schuift de verwijzing mee en klopt de uitkomst niet.</div>
<div class="tip"><b>Ter info:</b> wanneer heb je een $ nodig? Als er één cel is waar <b>alle</b> formules mee rekenen: een korting, een btw-tarief, een uurloon, een wisselkoers …</div>`,
 quiz: [
  { t: "mc", q: "Je voert =L4*(1-$B$21) door naar de rij eronder. Wat wordt het?", o: ["=L5*(1-$B$21)", "=L5*(1-$B$22)", "=L4*(1-$B$21)", "=L5*(1-B22)"], a: 0, e: "L4 schuift mee naar L5. $B$21 blijft vast." },
  { t: "mc", q: "Hoe heet een verwijzing die meeschuift bij het doorvoeren?", o: ["Relatief", "Absoluut", "Gemengd", "Vast"], a: 0, e: "Een relatieve verwijzing schuift mee." },
  { t: "vul", q: "Schrijf B21 als absolute celverwijzing.", a: ["$B$21"], e: "Een $ voor de letter en voor het cijfer: $B$21." },
  { t: "mc", q: "Met welke sneltoets zet je het $-teken in Excel op de Mac?", o: ["⌘ + T", "⌘ + 4", "⌘ + $", "⌘ + D"], a: 0, e: "Klik op het celadres in de formule en druk op ⌘ + T." },
  { t: "tf", q: "Je zet het $-teken best nadat je de formule doorgevoerd hebt.", a: false, e: "Eerst het $ zetten, dan doorvoeren." },
  { t: "match", q: "Wat blijft vast bij het doorvoeren?", p: [["$B$21", "De kolom én de rij"], ["$B21", "Alleen de kolom"], ["B$21", "Alleen de rij"], ["B21", "Niets: alles schuift mee"]], e: "Het $ staat voor wat vast blijft." },
  { t: "mc", q: "In welke situatie heb je een absolute verwijzing nodig?", o: ["Alle formules rekenen met één btw-tarief in E1", "Je telt de cellen van één rij op", "Je typt een titel", "Je sorteert een lijst"], a: 0, e: "Als alle formules met één en dezelfde cel rekenen, zet je die cel vast." },
  { t: "uitleg", q: "Wat is het verschil tussen een relatieve en een absolute celverwijzing?",
    kern: [{ t: "Een relatieve verwijzing schuift mee bij het doorvoeren.", w: ["relatief", "schuift", "mee", "verandert"] },
           { t: "Een absolute verwijzing blijft vast.", w: ["absoluut", "vast", "blijft", "verandert niet"] },
           { t: "Je maakt ze absoluut met $.", w: ["$", "dollar"] }],
    model: "Een relatieve verwijzing (bv. B21) schuift mee als je een formule doorvoert. Een absolute verwijzing (bv. $B$21) blijft altijd naar dezelfde cel wijzen. Je maakt een verwijzing absoluut met het $-teken." }
 ],
 exercises: [
  { title: "Oefening 1: De korting voor leerlingen",
    task: ["Ga verder in het tabblad <b>Verkoop</b> van het oefenbestand verkoop.",
     S("Typ in L3 <b>Omzet totaal</b>. Bereken in L4 de prijs (kolom C) maal het totaal verkocht (kolom K). Voer door tot L13 en kies Valuta.", F("Formule in L4:", "=C4*K4", "=K4*C4")),
     S("Typ in A21 <b>Korting leerlingen</b>. Stel B21 in als procent volgens de NBN-normen en typ dan 10.", F("Wat zie je in B21?", "10 %")),
     "Typ in M3 <b>Omzet na korting</b>. Bereken in M4 de omzet min de korting: <code>=L4*(1-$B$21)</code>. Gebruik ⌘ + T voor het $. Kies Valuta.",
     S("Voer de formule door tot M13. Klik op M5.", F("Welke formule staat in de formulebalk?", "=L5*(1-$B$21)")),
     S("Vergelijk M4 en M5.", F("Welk celadres is meegeschoven?", "L4", "L", "L4 naar L5"), F("Welk celadres bleef staan?", "$B$21", "B21")),
     S("Zoek de omzet na korting van Water.", F("Water:", "€ 897,30")),
     S("Typ in B21 het getal 20.", F("Wat wordt de omzet na korting van Water?", "€ 797,60")),
     "Zet B21 terug op 10. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: Prijzen met btw",
    task: ["Maak een nieuwe werkmap en plak de tabel in A1. Geef de prijzen de notatie Valuta.",
     "Typ in G1 <b>Btw-tarief</b>. Stel H1 in als procent volgens de NBN-normen en typ 21.",
     S("Typ in C1 <b>Btw</b>. Bereken in C2 de prijs maal het btw-tarief. Zet H1 vast.", F("Formule in C2:", "=B2*$H$1", "=$H$1*B2")),
     "Voer door tot C6 en kies Valuta.",
     S("Typ in D1 <b>Prijs incl. btw</b>. Bereken in D2 de prijs plus de btw. Voer door en kies Valuta.", F("Btw op de voetbal:", "€ 4,62"), F("Trainingspak incl. btw:", "€ 77,44")),
     S("Verander het btw-tarief in H1 naar 6.", F("Sporttas incl. btw:", "€ 47,70")),
     "Zet H1 terug op 21. Bewaar als <b>Btw_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_BTW, copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: Het loon van een jobstudent",
    task: [ZELF,
     "Je werkt een week als jobstudent. Maak een nieuwe werkmap en plak de tabel in A1.",
     "Zet het uurloon (€ 12,80) in één aparte cel, met een label ernaast. Bereken in kolom C het loon per dag. Gebruik een absolute verwijzing.",
     "Bereken onder de tabel het totale weekloon met SOM. Zet alle bedragen in Valuta.",
     S("Controleer.", F("Loon op woensdag:", "€ 102,40"), F("Totaal weekloon:", "€ 384,00")),
     S("Je krijgt opslag: het uurloon wordt € 13,20. Pas alleen die ene cel aan.", F("Nieuw weekloon:", "€ 396,00"), OPEN("Waarom moest je maar één cel aanpassen?", "Alle formules verwijzen met een absolute verwijzing naar de cel met het uurloon. Verandert die cel, dan rekenen alle formules vanzelf opnieuw.")),
     "Bewaar als <b>Loon_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_LOON, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 10. VERT.ZOEKEN ================= */
const H10 = {
 id: "vertzoeken", title: "10. Gegevens opzoeken met VERT.ZOEKEN",
 intro: "Je typt één code, en Excel zoekt de naam en de prijs zelf op in een andere tabel. Zoals een kassa die een product herkent. Dat doe je met VERT.ZOEKEN.",
 goals: [
  "Ik kan uitleggen wat VERT.ZOEKEN doet.",
  "Ik ken de vier argumenten: zoekwaarde, tabelmatrix, kolomindex en benaderen.",
  "Ik zet de tabelmatrix vast met $ en gebruik ONWAAR.",
  "Ik weet wat #N/B betekent.",
  "Ik kan met ALS een lege cel tonen als er geen code staat."],
 theory: `
<h2>1. Waarom opzoeken?</h2>
<p>Aan de kassa van de schoolshop scan je een code. De kassa toont meteen de naam en de prijs. Niemand typt de prijs zelf in: de kassa zoekt ze op in een lijst.</p>
<p>Excel kan dat ook, met de functie <span class="hl">VERT.ZOEKEN</span>. Je typt één code en Excel zoekt de rest op. Zo hoef je niets dubbel te typen.</p>

<h2>2. Hoe werkt VERT.ZOEKEN?</h2>
<p>Excel zoekt de code in de <b>eerste kolom</b> van een tabel. Daarna geeft Excel een gegeven terug uit <b>dezelfde rij</b>, uit de kolom die jij kiest. VERT komt van <b>verticaal</b>: Excel zoekt naar beneden.</p>
<p><code>=VERT.ZOEKEN(zoekwaarde;tabelmatrix;kolomindex;benaderen)</code></p>
${IMG("vert-zoeken", "VERT.ZOEKEN zoekt de code P03 in de eerste kolom van de tabel Producten en geeft de waarde uit kolom 2 terug: Appelsap", "wide")}
<table class="info"><tr><th>Argument</th><th>Wat is het?</th><th>Voorbeeld</th></tr>
<tr><td><b>zoekwaarde</b></td><td>wat je zoekt, bv. een code</td><td><code>A2</code></td></tr>
<tr><td><b>tabelmatrix</b></td><td>de tabel waarin je zoekt. De code moet in de <b>eerste kolom</b> staan.</td><td><code>Producten!$A$2:$C$11</code></td></tr>
<tr><td><b>kolomindex</b></td><td>het nummer van de kolom met het antwoord. De eerste kolom is 1.</td><td><code>2</code></td></tr>
<tr><td><b>benaderen</b></td><td>kies altijd <b>ONWAAR</b>: dan zoekt Excel exact.</td><td><code>ONWAAR</code></td></tr></table>
<div class="tip"><b>Belangrijk:</b> zet als laatste argument altijd <b>ONWAAR</b>. Vergeet je dat, dan krijg je soms het gegeven van een ander product.</div>
<div class="tip"><b>Ter info:</b> nieuwere versies van Excel hebben ook X.ZOEKEN. VERT.ZOEKEN werkt in alle versies en veel bedrijven gebruiken het.</div>

<h2>3. Stap voor stap</h2>
<p>In het tabblad Bestelling staat in A2 een code. In het tabblad Producten staan de codes, namen en prijzen.</p>
<ol class="howto">
<li>Klik op de cel waar de naam moet komen. Typ <code>=VERT.ZOEKEN(</code> en druk op Tab.</li>
<li>Klik op A2 en typ een puntkomma <b>;</b></li>
<li>Klik op het tabblad Producten en selecteer A2:C11, <b>zonder</b> de titelrij.</li>
<li>Druk op ${K("⌘", "T")}: de tabelmatrix staat nu vast met $.</li>
<li>Typ <code>;2;ONWAAR)</code> en druk op Enter.</li>
</ol>
<div class="tip"><b>Belangrijk:</b> zet de tabelmatrix vast met $. Voer je de formule door, dan schuift A2 mee naar A3, A4 … Maar de tabel waarin je zoekt, moet op dezelfde plaats blijven.</div>

<h2>4. #N/B en een lege cel</h2>
<p>Staat er geen code, of een code die niet in de lijst staat? Dan toont Excel <b>#N/B</b> (niet beschikbaar).</p>
<p>Lege rijen met #N/B zijn lelijk. Met ALS los je dat op: is de cel met de code leeg, toon dan niets. Anders zoek je op.</p>
<p><code>=ALS(A2="";"";VERT.ZOEKEN(A2;Producten!$A$2:$C$11;2;ONWAAR))</code></p>
<p>Twee aanhalingstekens zonder iets ertussen (<code>""</code>) betekenen: <b>leeg</b>.</p>
<div class="tip"><b>Ter info:</b> typ je een code die niet bestaat, dan zie je toch #N/B. Dat is handig: zo zie je dat je een typfout maakte.</div>`,
 quiz: [
  { t: "tf", q: "VERT.ZOEKEN zoekt in de laatste kolom van de tabel.", a: false, e: "VERT.ZOEKEN zoekt altijd in de eerste kolom." },
  { t: "tf", q: "Met ONWAAR zoekt Excel de exacte code.", a: true, e: "Juist." },
  { t: "tf", q: "De tabelmatrix zet je vast met het $-teken.", a: true, e: "Juist. Zo blijft de tabel op dezelfde plaats als je doorvoert." },
  { t: "tf", q: "#N/B betekent dat Excel de zoekwaarde niet vindt.", a: true, e: "Juist: niet beschikbaar." },
  { t: "match", q: "Koppel elk argument aan wat het is.", p: [["zoekwaarde", "Wat je zoekt, bv. de code"], ["tabelmatrix", "De tabel waarin je zoekt"], ["kolomindex", "Het nummer van de kolom met het antwoord"], ["benaderen", "ONWAAR: exact zoeken"]], e: "Bekijk de tabel met de argumenten." },
  { t: "mc", q: "De tabel Producten heeft de kolommen Code, Product, Prijs. Welke kolomindex geeft de prijs?", o: ["3", "2", "1", "C"], a: 0, e: "Code = 1, Product = 2, Prijs = 3." },
  { t: "mc", q: "Wat betekent \"\" in een formule?", o: ["Leeg: toon niets", "Een spatie", "Een fout", "Nul"], a: 0, e: "Twee aanhalingstekens zonder iets ertussen = leeg." },
  { t: "uitleg", q: "Waarom zet je de tabelmatrix van VERT.ZOEKEN vast met $?",
    kern: [{ t: "Je voert de formule door naar beneden.", w: ["doorvoer", "naar beneden", "kopieer", "volgende rij"] },
           { t: "De zoekwaarde mag meeschuiven.", w: ["zoekwaarde", "a2", "schuift", "mee"] },
           { t: "De tabel waarin je zoekt, moet op dezelfde plaats blijven.", w: ["tabel", "blijven", "vast", "zelfde plaats", "dezelfde"] }],
    model: "Je voert de formule naar beneden door. De zoekwaarde (A2) mag meeschuiven naar A3, A4 … maar de tabel waarin je zoekt, moet op dezelfde plaats blijven. Daarom zet je de tabelmatrix vast met $." }
 ],
 exercises: [
  { title: "Oefening 1: De bestelling van de schoolshop",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Bestelling</b>. In A2:A7 staan codes, in D2:D7 aantallen. De lijst met codes staat in het tabblad <b>Producten</b>.",
     S("Zoek in B2 de productnaam op. Zet de tabelmatrix vast.", F("Formule in B2:", "=VERT.ZOEKEN(A2;Producten!$A$2:$D$11;2;ONWAAR)", "=VERT.ZOEKEN(A2;Producten!$A$2:$C$11;2;ONWAAR)")),
     S("Zoek in C2 de prijs op.", F("Welke kolomindex?", "3")),
     "Bereken in E2 het totaal: prijs maal aantal.",
     S("Voer B2:E2 door tot rij 10.", F("Wat zie je in de rijen 8 tot 10?", "#N/B", "#n/b")),
     S("Pas de formules aan met ALS, zodat de cellen leeg blijven als er geen code staat.", F("Formule in B2:", "=ALS(A2=\"\";\"\";VERT.ZOEKEN(A2;Producten!$A$2:$D$11;2;ONWAAR))", "=ALS(A2=\"\";\"\";VERT.ZOEKEN(A2;Producten!$A$2:$C$11;2;ONWAAR))")),
     "Geef de prijzen en totalen de notatie Valuta.",
     S("Bereken in E11 met SOM het totaal van de bestelling.", F("Totaal:", "€ 27,30")),
     S("Typ in A8 de code P11.", F("Wat zie je?", "#N/B", "#n/b"), OPEN("Wat betekent dat?", "Excel vindt de code niet in de lijst met producten.")),
     "Wis de code in A8.",
     S("Verander de code in A3 naar P08.", F("Wat toont B3 nu?", "Appel")),
     BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: Leerlingen opzoeken",
    task: ["Maak een nieuwe werkmap. Geef het eerste werkblad de naam <b>Leerlingen</b> en plak de tabel in A1.",
     "Maak een tweede werkblad <b>Opzoeken</b>. Typ in A1 tot C1: Code, Naam, Klas. Typ in A2 tot A5 de codes: L05, L02, L07 en L03.",
     S("Zoek in B2 de naam op. Zet de tabelmatrix vast.", F("Formule in B2:", "=VERT.ZOEKEN(A2;Leerlingen!$A$2:$C$9;2;ONWAAR)")),
     S("Zoek in C2 de klas op. Voer B2:C2 door tot rij 5.", F("Naam bij L07:", "Nora Willems"), F("Klas bij L03:", "4BO")),
     S("Typ in A6 de code L09 en voer de formules door tot rij 6.", F("Wat zie je?", "#N/B", "#n/b"), OPEN("Waarom?", "De code L09 bestaat niet in de lijst met leerlingen.")),
     "Bewaar als <b>Leerlingen_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_LL, copyBtn: "Kopieer de tabel" },
  { title: "Oefening 3: De snackbar",
    task: [ZELF,
     "Maak een nieuwe werkmap. Plak de prijslijst in een werkblad <b>Prijzen</b>.",
     "Maak een werkblad <b>Bestelling</b> met de kolommen Code, Product, Prijs, Aantal en Totaal. Typ deze bestelling: S2 (3 stuks), S3 (4), S5 (3), S4 (2) en S6 (1).",
     "Laat het product en de prijs opzoeken en bereken het totaal per regel. Zorg dat de rijen tot rij 8 leeg blijven als er geen code staat. Bereken het totaal van de bestelling.",
     S("Controleer.", F("Product bij S4:", "Bitterballen (6)", "Bitterballen"), F("Totaal van de frikandellen:", "€ 10,40"), F("Totaal van de bestelling:", "€ 41,80")),
     S("Welke kolomindex gebruikte je voor de prijs?", F("Kolomindex:", "3")),
     "Bewaar als <b>Snackbar_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_SNACK, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= HERHALING: HET MUZIEKFESTIVAL ================= */
const HER_FESTIVAL = {
 id: "herhaling-festival", title: "Herhaling: het muziekfestival", review: 10,
 intro: "Geen nieuwe theorie. Het festival Zomer aan Zee verkoopt tickets. Jij beheert de verkoop in Excel met formules, functies, celverwijzingen en VERT.ZOEKEN.",
 goals: [
  "Ik kan rekenen met formules (H7).",
  "Ik kan functies gebruiken, ook SOM.ALS, AANTAL.ALS en ALS (H8).",
  "Ik kan een cel vastzetten met $ (H9).",
  "Ik kan gegevens opzoeken met VERT.ZOEKEN (H10)."],
 theory: null,
 quiz: [
  { t: "mc", q: "Koopt een vereniging 10 tickets of meer, dan krijgt ze korting. Welke test schrijf je in ALS?", o: ["D2>=10", "D2>10", "D2<10", "D2=10"], a: 0, e: "10 of meer = groter dan of gelijk aan 10." },
  { t: "mc", q: "De groepskorting staat in K1. Hoe schrijf je die in een formule die je doorvoert?", o: ["$K$1", "K1", "K$", "$K"], a: 0, e: "Alle formules rekenen met dezelfde cel: zet ze vast." }
 ],
 exercises: [
  { title: "Herhalingsoefening: de ticketverkoop",
    task: ["Download het oefenbestand festival. Het heeft de tabbladen <b>Prijzen</b> en <b>Tickets</b> (14 bestellingen).",
     "<b>Prijzen:</b> geef C2:C6 de notatie Valuta, geef de kopregel een kleur en maak de kolommen breed genoeg.",
     S("<b>Tickets:</b> typ in E1 <b>Omschrijving</b> en zoek die op met VERT.ZOEKEN op de code in kolom C. Voer door tot rij 15.", F("Formule in E2:", "=VERT.ZOEKEN(C2;Prijzen!$A$2:$C$6;2;ONWAAR)")),
     "Typ in F1 <b>Prijs</b> en zoek de prijs op (Valuta). Typ in G1 <b>Totaal</b>: aantal maal prijs.",
     S("Typ in J1 <b>Groepskorting</b>. Stel K1 in als procent volgens de NBN-normen en typ 10.", F("Wat zie je in K1?", "10 %")),
     S("Typ in H1 <b>Te betalen</b>. Gebruik ALS: bij 10 tickets of meer trek je de groepskorting af, anders blijft het totaal. Gebruik $K$1.", F("Formule in H2:", "=ALS(D2>=10;G2*(1-$K$1);G2)", "=ALS(D2<10;G2;G2*(1-$K$1))", "=ALS(D2>=10;G2-G2*$K$1;G2)")),
     "Geef G en H de notatie Valuta.",
     S("Typ in A17 <b>Totaal</b> en bereken de som in D17, G17 en H17.", F("Tickets verkocht:", "103"), F("Totaal vóór korting:", "€ 6840,00", "6840"), F("Te betalen:", "€ 6350,50", "6350,5")),
     S("Zoek het hoogste totaal met MAX op kolom G.", F("Hoogste totaal:", "€ 1900,00", "1900"), F("Van welke klant?", "Jeugdhuis De Poort")),
     S("Bereken het gemiddelde aantal tickets per bestelling, afgerond op één decimaal.", F("Gemiddelde:", "7,4")),
     S("Gebruik AANTAL.ALS en SOM.ALS.", F("Bestellingen met groepskorting:", "5"), F("VIP-bestellingen:", "2"), F("Omzet Weekendpas (code WEEK):", "€ 3800,00", "3800")),
     S("Verander de groepskorting naar 15.", F("Wat wordt H17?", "€ 6105,75", "6105,75")),
     "Zet de groepskorting terug op 10. " + BEWAAR],
    start: XS("oefenbestand_festival.xlsx") }
 ]
};

/* ================= 11. GRAFIEKEN ================= */
const H11 = {
 id: "grafieken", title: "11. Grafieken",
 intro: "Een grafiek toont in één oogopslag wat in een tabel verstopt zit. Je leert het juiste type kiezen, een grafiek maken en ze aanpassen.",
 goals: [
  "Ik kan het juiste grafiektype kiezen: kolom, staaf, lijn of cirkel.",
  "Ik kan een grafiek maken, ook met gegevens die niet naast elkaar staan.",
  "Ik ken de onderdelen van een grafiek.",
  "Ik kan een titel, astitels, gegevenslabels en een legenda toevoegen of verwijderen.",
  "Ik kan een grafiek op een eigen blad zetten.",
  "Ik kan percentages in een cirkeldiagram volgens de NBN-normen tonen."],
 theory: `
<h2>1. Waarom grafieken?</h2>
<p>In een tabel met veel cijfers zie je moeilijk een patroon. Welk product verkoopt het best? Stijgt de verkoop? Een <span class="hl">grafiek</span> toont het in één oogopslag.</p>
<p>Je maakt de grafiek uit je tabel. Verandert er een getal in de tabel, dan verandert de grafiek mee.</p>

<h2>2. Welk type kies je?</h2>
${IMG("grafiektypes", "Een kolomdiagram om te vergelijken, een lijndiagram voor een verloop in de tijd en een cirkeldiagram voor delen van een geheel", "wide")}
<table class="info"><tr><th>Type</th><th>Wanneer?</th><th>Voorbeeld</th></tr>
<tr><td><b>Kolomdiagram</b></td><td>waarden vergelijken</td><td>de verkoop per product</td></tr>
<tr><td><b>Staafdiagram</b></td><td>hetzelfde, maar liggend. Handig bij lange namen.</td><td>de verkoop per product</td></tr>
<tr><td><b>Lijndiagram</b></td><td>een verloop in de <b>tijd</b></td><td>de verkoop per maand</td></tr>
<tr><td><b>Cirkeldiagram</b></td><td>welk <b>deel</b> iets is van het geheel. Eén reeks, hooguit 5 of 6 delen.</td><td>het aandeel van dranken, snacks en eten</td></tr></table>
<div class="tip"><b>Belangrijk:</b> een cirkeldiagram toont altijd <b>één reeks</b>. Samen is dat 100 %. Wil je meerdere reeksen vergelijken? Kies dan een kolom- of lijndiagram.</div>

<h2>3. Een grafiek maken</h2>
<ol class="howto">
<li>Selecteer de gegevens <b>met</b> de titels. Staan ze niet naast elkaar? Houd dan <kbd>⌘</kbd> ingedrukt tijdens het selecteren.</li>
<li>Ga naar het tabblad <b>Invoegen</b>.</li>
<li>Klik op het type (kolom, lijn of cirkel) en kies een subtype, bv. Gegroepeerde kolom.</li>
<li>Sleep de grafiek naar een plek waar ze niets bedekt.</li>
</ol>
<div class="tip"><b>Ter info:</b> twijfel je? Klik op <b>Aanbevolen grafieken</b> op het tabblad Invoegen. Excel stelt een paar grafieken voor.</div>

<h2>4. De onderdelen van een grafiek</h2>
${IMG("grafiek-onderdelen", "De onderdelen van een grafiek: grafiektitel, legenda, gegevenslabel, gegevensreeks, astitel, rasterlijnen en categorieën", "wide")}

<h2>5. Een grafiek aanpassen</h2>
<p>Klik op de grafiek. Bovenaan verschijnen de tabbladen <b>Grafiekontwerp</b> en <b>Opmaak</b>.</p>
<table class="info"><tr><th>Wat wil je doen?</th><th>Hoe?</th></tr>
<tr><td>Een titel toevoegen of aanpassen</td><td>Klik op de titel en typ. Of: Grafiekontwerp → Grafiekelement toevoegen → Grafiektitel.</td></tr>
<tr><td>Astitels toevoegen</td><td>Grafiekelement toevoegen → Astitels. Typ de eenheid, bv. Aantal stuks.</td></tr>
<tr><td>Gegevenslabels tonen</td><td>Grafiekelement toevoegen → Gegevenslabels.</td></tr>
<tr><td>De legenda tonen of verwijderen</td><td>Grafiekelement toevoegen → Legenda. Bij één reeks heb je ze niet nodig.</td></tr>
<tr><td>Andere kleuren</td><td>Grafiekontwerp → Kleuren wijzigen.</td></tr>
<tr><td>Rijen en kolommen wisselen</td><td>Grafiekontwerp → Rij/kolom wisselen.</td></tr>
<tr><td>Een ander type</td><td>Grafiekontwerp → Grafiektype wijzigen.</td></tr>
<tr><td>De grafiek op een eigen blad</td><td>Grafiekontwerp → Grafiek verplaatsen → Nieuw blad, en geef een naam.</td></tr></table>
<div class="tip"><b>Belangrijk:</b> een goede grafiek heeft altijd een <b>titel</b> en een <b>astitel met de eenheid</b> (bv. Aantal stuks of Bedrag in euro). Anders weet niemand wat de getallen betekenen.</div>

<h2>6. Percentages volgens de NBN-normen</h2>
<p>In een cirkeldiagram zet Excel percentages zonder spatie: 40%. Volgens de NBN-normen hoort er een spatie: <b>40 %</b>.</p>
<ol class="howto">
<li>Klik op de grafiek → Grafiekelement toevoegen → <b>Gegevenslabels</b>.</li>
<li>Dubbelklik op een gegevenslabel. Kies bij Labelopties: <b>Percentage</b>.</li>
<li>Kies bij Getal de categorie <b>Aangepast</b>, typ <code>0 %</code> en klik op Toevoegen.</li>
</ol>`,
 quiz: [
  { t: "tf", q: "Voor een verloop in de tijd gebruik je best een lijndiagram.", a: true, e: "Juist." },
  { t: "tf", q: "Een cirkeldiagram toont meerdere reeksen tegelijk.", a: false, e: "Een cirkeldiagram toont altijd één reeks." },
  { t: "tf", q: "Als je een getal in de tabel verandert, verandert de grafiek mee.", a: true, e: "Juist." },
  { t: "tf", q: "Een grafiek hoeft geen titel te hebben.", a: false, e: "Een goede grafiek heeft altijd een titel." },
  { t: "tf", q: "Volgens de NBN-normen schrijf je 40 % met een spatie.", a: true, e: "Juist." },
  { t: "match", q: "Welk grafiektype kies je?", p: [["De verkoop per maand van januari tot juni", "Lijndiagram"], ["Het aandeel van dranken, snacks en eten", "Cirkeldiagram"], ["De verkoop van tien producten vergelijken", "Kolomdiagram"], ["Producten met heel lange namen vergelijken", "Staafdiagram"]], e: "Tijd = lijn, delen van een geheel = cirkel, vergelijken = kolom of staaf." },
  { t: "mc", q: "De gegevens staan in A3:A13 en K3:K13. Hoe selecteer je ze samen?", o: ["Selecteer A3:A13, houd ⌘ ingedrukt en selecteer K3:K13", "Selecteer A3:K13", "Gebruik Shift", "Dat kan niet"], a: 0, e: "Met ⌘ selecteer je stukken die niet naast elkaar liggen." },
  { t: "mc", q: "Op welk tabblad maak je een grafiek?", o: ["Invoegen", "Start", "Gegevens", "Beeld"], a: 0, e: "Grafieken vind je op het tabblad Invoegen." },
  { t: "uitleg", q: "Waarom zet je een astitel bij een grafiek?",
    kern: [{ t: "De astitel toont de eenheid.", w: ["eenheid", "stuks", "euro", "aantal"] },
           { t: "Anders weet niemand wat de getallen betekenen.", w: ["betekenen", "weet", "begrijpen", "duidelijk", "wat"] }],
    model: "Een astitel toont de eenheid, bv. Aantal stuks of Bedrag in euro. Zonder astitel weet niemand wat de getallen in de grafiek betekenen." }
 ],
 exercises: [
  { title: "Oefening 1: Staafdiagram en lijndiagram",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Verkoop</b>.",
     S("Typ in A14 <b>Totaal per maand</b>. Bereken in D14 met SOM het totaal van D4:D13 en voer door tot I14.", F("D14:", "815"), F("E14:", "903"), F("F14:", "915"), F("G14:", "934"), F("H14:", "1008"), F("I14:", "962")),
     "Selecteer A3:A13, houd ⌘ ingedrukt en selecteer K3:K13. Kies Invoegen → gegroepeerd staafdiagram.",
     S("Geef de titel <b>Verkocht per product</b> en de astitel <b>Aantal stuks</b>. Verwijder de legenda.", F("Welk product heeft de langste staaf?", "Water"), F("En de kortste?", "Appel")),
     "Selecteer D3:I3, houd ⌘ ingedrukt en selecteer D14:I14. Kies een lijn met markeringen.",
     S("Geef de titel <b>Totale verkoop per maand</b> en de astitel <b>Aantal stuks</b>. Verwijder de legenda.", F("In welke maand werd het meest verkocht?", "mei")),
     "Zet de lijngrafiek op een eigen blad met de naam <b>Grafiek maandverkoop</b>. " + BEWAAR],
    start: XS("oefenbestand_verkoop.xlsx"), startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 2: Cirkeldiagram",
    task: ["Ga terug naar het tabblad <b>Verkoop</b>. In A24:B26 staat het aantal verkochte stuks per categorie (uit hoofdstuk 8).",
     "Selecteer A24:B26 en maak een cirkeldiagram met de titel <b>Verkoop per categorie</b>.",
     "Toon gegevenslabels met de percentages en de categorienamen. Verwijder de legenda.",
     "Zet de percentages volgens de NBN-normen: <code>0 %</code>.",
     S("Lees de grafiek.", F("Welke categorie is het grootst?", "dranken", "drank", "verkocht dranken"), F("Hoeveel procent?", "40 %")),
     S("Verander B24 naar 3000.", OPEN("Wat gebeurt er met de grafiek?", "Het deel van de dranken wordt groter (ongeveer 47 %). De grafiek past zich meteen aan.")),
     "Zet B24 terug op 2207. " + BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand verkoop." },
  { title: "Oefening 3: Het jeugdhuis en de schoolreis",
    task: [ZELF,
     "Maak een nieuwe werkmap. Plak de bezoekers van het jeugdhuis in een werkblad <b>Bezoekers</b>.",
     S("Maak de grafiek die het best toont hoe het aantal bezoekers verloopt over het jaar. Geef ze een titel en een astitel.", F("Welk type koos je?", "lijndiagram", "lijn", "een lijndiagram"), F("In welke maand waren er de meeste bezoekers?", "juli"), F("En de minste?", "november")),
     "Maak een tweede werkblad <b>Schoolreis</b>. Typ deze stemmen voor de schoolreis: Pretpark 112, Zoo 64, Zee en strand 48, Stad bezoeken 36.",
     S("Maak de grafiek die het best toont welk deel van de stemmen elke bestemming kreeg. Toon de percentages volgens de NBN-normen.", F("Welk type koos je?", "cirkeldiagram", "cirkel", "een cirkeldiagram"), F("Percentage Pretpark:", "43 %"), F("Percentage Zoo:", "25 %")),
     "Bewaar als <b>Grafieken_voornaam_naam</b>."],
    start: null, copyNote: PLAK, copyText: T_BEZ, copyBtn: "Kopieer de tabel" }
 ]
};

/* ================= 12. AFDRUKKEN ================= */
const H12 = {
 id: "afdrukken", title: "12. Afdrukken",
 keys: [["⌘ + P", "Het afdrukvoorbeeld openen"]],
 intro: "Met de juiste afdrukinstellingen staat je lijst netjes op papier of in een pdf: de juiste afdrukstand, de titels op elke pagina en een paginanummer.",
 goals: [
  "Ik bekijk altijd eerst het afdrukvoorbeeld met ⌘ + P.",
  "Ik kan de afdrukstand, het papierformaat en de marges kiezen.",
  "Ik kan een tabel op één pagina in de breedte laten passen.",
  "Ik kan een afdrukbereik instellen.",
  "Ik kan de titelrij op elke pagina herhalen.",
  "Ik kan een koptekst, voettekst en paginanummer toevoegen.",
  "Ik kan een pdf maken."],
 theory: `
<h2>1. Waarom afdrukinstellingen?</h2>
<p>Je drukt een mooie lijst af. Maar de laatste kolom staat alleen op blad 2, de titels staan alleen op blad 1 en er is geen paginanummer. Slordig! Met de afdrukinstellingen staat alles netjes op papier of in een pdf.</p>
<div class="tip"><b>Belangrijk:</b> bekijk altijd eerst het <b>afdrukvoorbeeld</b>. Druk op ${K("⌘", "P")}. Je ziet de pagina's zoals ze afgedrukt worden. Klik op Annuleren om terug te gaan.</div>
${SHOT("X8", "het afdrukvoorbeeld na ⌘ + P, met het aantal pagina's")}

<h2>2. De belangrijkste instellingen</h2>
<p>De meeste instellingen staan op het tabblad <b>Pagina-indeling</b>.</p>
<table class="info"><tr><th>Wat wil je?</th><th>Waar?</th></tr>
<tr><td><b>Staand of liggend</b></td><td>Afdrukstand. Een brede tabel past beter liggend.</td></tr>
<tr><td><b>Papierformaat</b></td><td>Formaat → A4.</td></tr>
<tr><td><b>Marges</b> (de witte rand)</td><td>Marges → Normaal, Smal of Breed.</td></tr>
<tr><td><b>Alles op één pagina in de breedte</b></td><td>Bij Breedte: 1 pagina. Hoogte: Automatisch.</td></tr>
<tr><td><b>Alleen een deel afdrukken</b></td><td>Selecteer het bereik → Afdrukbereik → Afdrukbereik instellen.</td></tr>
<tr><td><b>De titelrij op elke pagina</b></td><td>Titels afdrukken → bij Rijen om bovenaan te herhalen kies je de rij met de titels, bv. <code>$1:$1</code>.</td></tr>
<tr><td><b>Rasterlijnen afdrukken</b></td><td>Bij Rasterlijnen: vink Afdrukken aan.</td></tr></table>

<h2>3. Koptekst, voettekst en paginanummer</h2>
<p>Een <b>koptekst</b> staat bovenaan elke pagina, een <b>voettekst</b> onderaan. In de voettekst zet je vaak het paginanummer, bv. Pagina 1 van 3.</p>
<ol class="howto">
<li>Tabblad <b>Invoegen</b> → <b>Koptekst en voettekst</b>.</li>
<li>Klik bovenaan of onderaan in het linker-, middelste of rechtervak.</li>
<li>Kies een kant-en-klare tekst, zoals <b>Pagina 1 van ?</b>, of typ zelf.</li>
<li>Ga terug via tabblad <b>Beeld</b> → <b>Normaal</b>.</li>
</ol>

<h2>4. Een pdf maken</h2>
<p>Druk op ${K("⌘", "P")}, klik linksonder op <b>PDF</b> en kies <b>Bewaar als PDF</b>. Een pdf ziet er op elk toestel hetzelfde uit.</p>`,
 quiz: [
  { t: "tf", q: "Het afdrukvoorbeeld open je met ⌘ + P.", a: true, e: "Juist." },
  { t: "tf", q: "Met Titels afdrukken herhaal je de titelrij op elke pagina.", a: true, e: "Juist." },
  { t: "tf", q: "Een brede tabel past meestal beter op een staande pagina.", a: false, e: "Een brede tabel past beter liggend." },
  { t: "tf", q: "Een pdf maak je via ⌘ + P en Bewaar als PDF.", a: true, e: "Juist." },
  { t: "mc", q: "Op welk tabblad vind je de meeste afdrukinstellingen?", o: ["Pagina-indeling", "Start", "Gegevens", "Invoegen"], a: 0, e: "Afdrukstand, marges, titels afdrukken … staan op Pagina-indeling." },
  { t: "vul", q: "De titels staan in rij 3. Wat vul je in bij Rijen om bovenaan te herhalen?", a: ["$3:$3"], e: "$3:$3 = rij 3, vast." },
  { t: "mc", q: "Je tabel is net te breed: de laatste kolom staat op een aparte pagina. Wat doe je het best?", o: ["Bij Breedte 1 pagina kiezen (of liggend afdrukken)", "De tekst kleiner typen", "Kolommen wissen", "Rasterlijnen afdrukken"], a: 0, e: "Laat de tabel op één pagina in de breedte passen, of kies liggend." },
  { t: "uitleg", q: "Waarom bekijk je altijd eerst het afdrukvoorbeeld?",
    kern: [{ t: "Je ziet hoe de pagina's eruit zullen zien.", w: ["zie", "zien", "eruit", "voorbeeld", "pagina"] },
           { t: "Je ziet meteen wat er mis is.", w: ["mis", "fout", "probleem", "controleren"] },
           { t: "Zo bespaar je papier.", w: ["papier", "besparen", "bespaar", "inkt"] }],
    model: "In het afdrukvoorbeeld zie je hoe de pagina's eruit zullen zien. Zo zie je meteen wat er mis is (bv. een kolom op een aparte pagina) en bespaar je papier." }
 ],
 exercises: [
  { title: "Oefening 1: De uitleenlijst van de bibliotheek",
    task: ["Download het oefenbestand bibliotheek en open het tabblad <b>Uitleenlijst</b> (80 rijen).",
     S("Open het afdrukvoorbeeld met ⌘ + P.", OPEN("Hoeveel pagina's heeft de lijst?", "Ongeveer 2 pagina's (dat hangt af van de printer en de marges).")),
     S("Kies de afdrukstand Liggend.", OPEN("Hoeveel pagina's zijn het nu?", "Ongeveer 3 pagina's. Zet de afdrukstand daarna terug op Staand.")),
     S("Herhaal de titelrij (rij 1) op elke pagina. Controleer het in het afdrukvoorbeeld.", F("Wat vul je in?", "$1:$1")),
     S("Kies de marges Smal.", OPEN("Verandert het aantal pagina's?", "Er past iets meer op elke pagina. Het aantal pagina's kan dalen.")),
     "Zet in de koptekst <b>Bibliotheek Blankenberge: uitleenlijst</b> en in de voettekst het paginanummer (Pagina 1 van ?).",
     S("Stel een afdrukbereik in van A1:E21.", F("Hoeveel pagina's zijn het nu?", "1")),
     "Wis het afdrukbereik. Zet de rasterlijnen op afdrukken.",
     "Maak een pdf van de volledige lijst: <b>Uitleenlijst_voornaam_naam</b>."],
    start: XS("oefenbestand_bibliotheek.xlsx"),
    submit: "Dien je <b>pdf</b> in via de <b>uploadzone in Smartschool</b>." },
  { title: "Oefening 2: De personeelslijst afdrukken",
    task: ["Open in het oefenbestand verkoop het tabblad <b>Personeel</b>. Bekijk eerst het afdrukvoorbeeld.",
     "Kies liggend en laat de tabel op één pagina in de breedte passen.",
     S("Herhaal de kopregel op elke pagina.", F("Wat vul je in?", "$1:$1")),
     "Zet in de koptekst (midden) <b>Personeel schoolshop</b> en in de voettekst (rechts) <b>Pagina 1 van ?</b>.",
     "Maak een pdf: <b>Personeel_voornaam_naam</b>."],
    start: null, startNote: "Je werkt verder in het oefenbestand verkoop.",
    submit: "Dien je <b>pdf</b> in via de <b>uploadzone in Smartschool</b>." },
  { title: "Oefening 3: De verkoopcijfers afdrukken",
    task: [ZELF,
     "Open in het oefenbestand verkoop het tabblad <b>Verkoop</b>. Maak er een nette pdf van voor de directeur.",
     "Voorwaarden:<br>– alleen de tabel met de verkoopcijfers (de titel, de kopregel en de producten), niet de berekeningen eronder;<br>– alles op één pagina, in de afdrukstand die het best past;<br>– in de koptekst de naam van de school, in de voettekst je naam en het paginanummer.",
     S("Welk afdrukbereik stelde je in?", OPEN("Afdrukbereik:", "De titel, de kopregel en de producten: bv. A1:M13 (tot de laatste kolom die je gebruikt).")),
     S("Welke afdrukstand koos je?", F("Afdrukstand:", "liggend")),
     "Maak een pdf: <b>Verkoop_voornaam_naam</b>."],
    start: null, startNote: "Je werkt verder in het oefenbestand verkoop.",
    submit: "Dien je <b>pdf</b> in via de <b>uploadzone in Smartschool</b>." }
 ]
};

/* ================= HERHALING: DE BIBLIOTHEEK ================= */
const HER_BIB = {
 id: "herhaling-bibliotheek", title: "Herhaling: de bibliotheek", review: 10,
 intro: "Geen nieuwe theorie. De bibliotheek van Blankenberge wil weten welke boeken het meest uitgeleend worden. Jij maakt een overzicht met formules, functies, opmaak, grafieken en afdrukinstellingen.",
 goals: [
  "Ik kan rekenen met SOM, GEMIDDELDE, AFRONDEN en MAX (H8).",
  "Ik kan opmaak en voorwaardelijke opmaak gebruiken (H4).",
  "Ik kan het juiste grafiektype kiezen en een grafiek maken (H11).",
  "Ik kan afdrukinstellingen kiezen en een pdf maken (H12)."],
 theory: null,
 quiz: [
  { t: "mc", q: "Je wilt tonen welk deel van alle uitleningen elk soort boek is. Welke grafiek kies je?", o: ["Cirkeldiagram", "Lijndiagram", "Staafdiagram", "Geen grafiek"], a: 0, e: "Delen van een geheel = cirkeldiagram." }
 ],
 exercises: [
  { title: "Herhalingsoefening: de uitleencijfers",
    task: ["Open het tabblad <b>Uitleningen</b> van het oefenbestand bibliotheek. Per maand zie je het aantal uitleningen van romans, strips, jeugdboeken en non-fictie.",
     "<b>Rekenen.</b> Typ in F1 <b>Totaal</b>. Bereken met SOM in F2 het totaal van januari en voer door tot F13.",
     S("Typ in A14 <b>Totaal</b>. Bereken in B14 het totaal van de romans en voer door tot F14.", F("Totaal romans:", "2460"), F("Totaal van alle uitleningen:", "8040")),
     S("Typ in A15 <b>Gemiddelde</b>. Bereken in B15 het gemiddelde per maand, afgerond op een geheel getal. Voer door tot E15.", F("Gemiddelde romans:", "205"), F("Gemiddelde non-fictie:", "95")),
     S("Zoek met MAX en MIN in F2:F13.", F("Maand met de meeste uitleningen:", "december"), F("Maand met de minste:", "mei")),
     S("Welk soort boek werd het meest uitgeleend?", F("Soort:", "jeugdboeken")),
     "<b>Opmaak.</b> Maak de kopregel A1:F1 vet, met een kleur en witte tekst. Geef A1:F15 randen.",
     S("Kleur met voorwaardelijke opmaak de getallen in B2:E13 die groter zijn dan 250.", F("Hoeveel cellen kleuren er?", "2")),
     S("Moet je ergens een spatie zetten bij de duizendtallen?", OPEN("Waarom wel of niet?", "Nee. De grootste getallen (bv. 2460 en 8040) hebben maar vier cijfers.")),
     "<b>Grafieken.</b> Maak een kolomdiagram van het totaal per maand (A1:A13 en met ⌘ ook F1:F13), met een titel en een astitel.",
     S("Maak een lijndiagram met de vier soorten boeken (A1:E13).", OPEN("Welke boeken zijn populair in de zomer?", "Jeugdboeken en strips.")),
     S("Maak een cirkeldiagram van de totalen per soort (B1:E1 en met ⌘ ook B14:E14). Toon de percentages volgens de NBN-normen.", F("Welk deel is het grootst?", "jeugdboeken")),
     "Zet het cirkeldiagram op een nieuw blad: <b>Aandeel per soort</b>.",
     "<b>Afdrukken.</b> Zet het tabblad Uitleningen liggend, op één pagina, met het paginanummer in de voettekst en <b>Bibliotheek Blankenberge</b> in de koptekst.",
     "Maak een pdf: <b>Uitleningen_voornaam_naam</b>. " + BEWAAR],
    start: XS("oefenbestand_bibliotheek.xlsx") }
 ]
};

/* ================= 13. DE DOCUMENTENSTROOM IN EXCEL ================= */
const H13 = {
 id: "documenten", title: "13. De documentenstroom in Excel",
 intro: "Bij een verkoop horen veel documenten: offerte, leveringsbon, factuur … In Excel maak je één keer een slim sjabloon. Daarna typ je enkel nog nummers, en Excel zoekt en berekent de rest.",
 goals: [
  "Ik ken de documenten van de documentenstroom en weet wie ze maakt.",
  "Ik ken de vaste blokken van een document.",
  "Ik kan klant- en artikelgegevens laten opzoeken met VERT.ZOEKEN.",
  "Ik kan rekenen met datums, bv. een vervaldatum.",
  "Ik kan teksten samenvoegen met &.",
  "Ik kan het bruto, de korting, het netto, de btw en het totaal per btw-tarief berekenen.",
  "Ik kan een leveringsbon, een factuur en een offerte maken."],
 theory: `
<h2>1. Waarom documenten in Excel?</h2>
<p>Een bedrijf maakt elke dag tientallen documenten. Alles telkens opnieuw typen? Veel werk, en je maakt snel fouten. Eén fout getal en de factuur klopt niet meer.</p>
<p>Daarom maak je één keer een <span class="hl">sjabloon</span>: een document waarin alles al klaarstaat en zichzelf berekent. Voor een nieuw document typ je enkel het klantnummer, de datum, de artikelnummers en de aantallen.</p>
<p>Je gebruikt hier alles uit deze cursus: opmaak, formules, functies, VERT.ZOEKEN, de NBN-normen en afdrukken.</p>

<h2>2. De documentenstroom</h2>
<p>Het bedrijf A.S.Adventure.edu (verzonnen) verkoopt sport- en kampeerartikelen. Bij een verkoop horen deze documenten:</p>
<table class="info"><tr><th>Document</th><th>Wie maakt het?</th><th>Waarvoor?</th></tr>
<tr><td><b>Prijsaanvraag</b></td><td>de koper</td><td>De klant vraagt naar prijzen en voorwaarden.</td></tr>
<tr><td><b>Offerte</b></td><td>de verkoper</td><td>Het aanbod: prijzen, levertijd en hoe lang het geldig is.</td></tr>
<tr><td><b>Bestelbon</b></td><td>de koper</td><td>De officiële bestelling.</td></tr>
<tr><td><b>Orderbevestiging</b></td><td>de verkoper</td><td>De verkoper bevestigt de bestelling.</td></tr>
<tr><td><b>Leveringsbon</b></td><td>de verkoper</td><td>Wat er geleverd wordt, <b>zonder prijzen</b>.</td></tr>
<tr><td><b>Factuur</b></td><td>de verkoper</td><td>De klant moet betalen: met prijzen en btw.</td></tr>
<tr><td><b>Creditnota</b></td><td>de verkoper</td><td>Verlaagt de factuur, bv. als de klant iets terugbrengt.</td></tr></table>
<div class="tip"><b>Ter info:</b> in de les economie leer je de documenten in detail. Hier leer je ze maken in Excel.</div>

<h2>3. De blokken van een document</h2>
${IMG("factuur", "Een factuur met de blokken: briefhoofd, klantgegevens, datums, artikelregels, totalen per btw-tarief en het bedrag om te betalen", "wide")}
<table class="info"><tr><th>Blok</th><th>Wat staat erin?</th><th>Wat doe je in Excel?</th></tr>
<tr><td><b>Briefhoofd</b></td><td>naam, adres en btw-nummer van het bedrijf</td><td>opmaak en kleuren</td></tr>
<tr><td><b>Titel</b></td><td>FACTUUR, OFFERTE …</td><td>centreren over selectie</td></tr>
<tr><td><b>Documentgegevens</b></td><td>nummer, datum, vervaldatum</td><td>datums volgens de NBN-normen, datum + dagen</td></tr>
<tr><td><b>Klantgegevens</b></td><td>naam, adres, btw-nummer</td><td>VERT.ZOEKEN op het klantnummer</td></tr>
<tr><td><b>Artikelregels</b></td><td>artikelnummer, omschrijving, aantal, prijs, totaal</td><td>VERT.ZOEKEN, ALS, vermenigvuldigen</td></tr>
<tr><td><b>Totalen</b></td><td>bruto, korting, btw, totaal</td><td>SOM.ALS, AFRONDEN, valuta</td></tr></table>

<h2>4. Een slim sjabloon</h2>
<p>Werk met aparte tabbladen:</p>
<ul><li><b>Klanten:</b> klantnummer, naam, adres, btw-nummer, korting en betalingstermijn.</li><li><b>Artikelen:</b> artikelnummer, omschrijving, prijs en btw-percentage.</li><li>Een tabblad per document: Leveringsbon, Factuur …</li></ul>
<div class="tip"><b>Belangrijk:</b> typ nooit zelf een prijs, een naam of een btw-percentage in een document. Laat ze altijd opzoeken. Verandert er iets in de lijst, dan klopt je document meteen weer.</div>

<h2>5. Rekenen met datums</h2>
<p>De <b>vervaldatum</b> is de laatste dag om te betalen: de factuurdatum plus het aantal dagen betalingstermijn.</p>
<p><code>=F7+F8</code> (datum in F7, plus het aantal dagen in F8)</p>
<p>Typ een datum als 2026-11-16 en geef de cel de datumnotatie voluit. De uitkomst van een berekening met een datum is weer een datum: geef die cel ook de datumnotatie.</p>
<div class="tip"><b>Ter info:</b> Excel bewaart een datum als een getal: het aantal dagen sinds 1 januari 1900. Daarom kan je dagen optellen.</div>

<h2>6. Tekst samenvoegen met &</h2>
<p>Postcode en gemeente staan in aparte cellen. Op een document wil je ze naast elkaar, met een spatie ertussen. Dat doe je met <b>&</b>:</p>
<p><code>=VERT.ZOEKEN(B6;Klanten!$A$2:$I$7;4;ONWAAR)&amp;" "&amp;VERT.ZOEKEN(B6;Klanten!$A$2:$I$7;5;ONWAAR)</code></p>
<p>Excel zoekt de postcode, plakt er een spatie (" ") aan en dan de gemeente. Resultaat: 8300 Knokke-Heist.</p>

<h2>7. Btw en handelskorting</h2>
<p>Per btw-tarief reken je in vaste stappen:</p>
<table class="info"><tr><th>Stap</th><th>Wat?</th><th>Formule (rij 24)</th></tr>
<tr><td>1. <b>Bruto</b></td><td>de som van alle regels met dat btw-tarief</td><td><code>=SOM.ALS($C$13:$C$20;A24;$F$13:$F$20)</code></td></tr>
<tr><td>2. <b>Korting</b></td><td>bruto maal de korting, afgerond op 2 decimalen</td><td><code>=AFRONDEN(B24*$F$10;2)</code></td></tr>
<tr><td>3. <b>Netto</b></td><td>bruto min korting</td><td><code>=B24-C24</code></td></tr>
<tr><td>4. <b>Btw</b></td><td>netto maal het tarief, afgerond op 2 decimalen</td><td><code>=AFRONDEN(D24*A24;2)</code></td></tr>
<tr><td>5. <b>Totaal</b></td><td>netto plus btw</td><td><code>=D24+E24</code></td></tr></table>
<div class="tip"><b>Belangrijk:</b> in onze oefeningen hebben boeken en kaarten 6 % btw, de rest 21 %. Een factuur kan dus twee tarieven hebben. Reken per tarief en tel op het einde alles samen.</div>`,
 quiz: [
  { t: "match", q: "Wie maakt het document?", p: [["Prijsaanvraag", "de koper"], ["Offerte", "de verkoper"], ["Bestelbon", "de koper"], ["Factuur", "de verkoper"]], e: "Bekijk de tabel van de documentenstroom." },
  { t: "match", q: "Koppel het document aan waarvoor het dient.", p: [["Offerte", "Het aanbod met prijzen en geldigheid"], ["Leveringsbon", "Wat er geleverd wordt, zonder prijzen"], ["Factuur", "De klant moet betalen, met btw"], ["Creditnota", "Verlaagt de factuur bij een retour"]], e: "Bekijk de tabel van de documentenstroom." },
  { t: "mc", q: "De factuurdatum staat in F7, de betalingstermijn (30 dagen) in F8. Hoe bereken je de vervaldatum?", o: ["=F7+F8", "=F7*F8", "=F8-F7", "=F7&F8"], a: 0, e: "Een datum plus een aantal dagen geeft een nieuwe datum." },
  { t: "mc", q: "Waarvoor dient het teken & in een formule?", o: ["Teksten aan elkaar plakken", "Optellen", "Een cel vastzetten", "Een voorwaarde maken"], a: 0, e: "& plakt teksten aan elkaar, bv. postcode & \" \" & gemeente." },
  { t: "tf", q: "Op een document typ je de prijzen het best zelf in.", a: false, e: "Laat prijzen, namen en btw-percentages altijd opzoeken." },
  { t: "tf", q: "Een leveringsbon bevat geen prijzen.", a: true, e: "Juist: alleen wat er geleverd wordt." },
  { t: "volgorde", q: "Zet de stappen van de berekening per btw-tarief in de juiste volgorde.", items: ["Bruto", "Korting", "Netto", "Btw", "Totaal"], e: "Bruto → korting → netto (bruto min korting) → btw op het netto → totaal (netto plus btw)." },
  { t: "mc", q: "Bruto € 85,00, korting 10 %. Wat is het netto?", o: ["€ 76,50", "€ 8,50", "€ 93,50", "€ 85,00"], a: 0, e: "Korting = € 8,50. Netto = 85,00 − 8,50 = € 76,50." },
  { t: "uitleg", q: "Waarom maak je in Excel een sjabloon voor je documenten?",
    kern: [{ t: "Je maakt het één keer.", w: ["één keer", "1 keer", "een keer", "opnieuw gebruiken", "hergebruik"] },
           { t: "Excel zoekt en berekent de rest zelf.", w: ["zoekt", "berekent", "automatisch", "vanzelf", "zelf"] },
           { t: "Je wint tijd en maakt minder fouten.", w: ["tijd", "sneller", "fouten", "minder werk"] }],
    model: "Een sjabloon maak je één keer. Voor een nieuw document typ je enkel het klantnummer, de datum, de artikelnummers en de aantallen. Excel zoekt en berekent de rest zelf. Zo win je tijd en maak je minder fouten." }
 ],
 exercises: [
  { title: "Oefening 1: De leveringsbon",
    task: ["Download het oefenbestand A.S.Adventure.edu. Bekijk de tabbladen <b>Klanten</b> en <b>Artikelen</b>.",
     S("Zoek de juiste kolommen.", F("Kolom met het klantnummer:", "A", "kolom A"), F("Kolom met de btw-percentages:", "D", "kolom D")),
     "Voeg een tabblad <b>Leveringsbon</b> toe. Typ in A1 <b>A.S.Adventure.edu</b>, in A2 <b>Adventurestraat 5, 8370 Blankenberge</b> en in A3 <b>Btw BE0123 456 789</b>. Maak A1 vet en groter.",
     "Typ in A5 de titel <b>LEVERINGSBON</b>. Centreer over A5:C5, groot en vet.",
     "Typ in A7 tot A12: Klantnummer, Naam, Adres, Gemeente, Leveringsdatum en Levering.",
     S("Typ in B7 het klantnummer 40003. Zoek in B8 de naam op.", F("Formule in B8:", "=VERT.ZOEKEN(B7;Klanten!$A$2:$I$7;2;ONWAAR)"), F("Naam van de klant:", "Sportwinkel Het Rad")),
     "Zoek in B9 het adres op.",
     S("Zoek in B10 de postcode en de gemeente op, met een spatie ertussen (&).", F("Wat toont B10?", "8300 Knokke-Heist")),
     "Typ in B11 de datum 2026-11-16 (voluit). Zoek in B12 de leveringsvoorwaarde op.",
     "Typ in A14 tot C14: Artikelnr, Omschrijving, Aantal. Typ in A15 tot A17: 10002, 10005 en 10007, en in C15 tot C17: 2, 1 en 3.",
     S("Zoek in B15 de omschrijving op. Gebruik ALS, zodat de cel leeg blijft zonder artikelnummer. Voer door tot B20.", F("Wat staat er in B16?", "Hoofdlamp Night 200")),
     S("Typ in A21 <b>Totaal aantal stuks</b> en bereken in C21 de som.", F("Hoeveel stuks?", "6")),
     "Geef de kopregel A14:C14 een kleur, maak ze vet en geef A14:C21 randen.",
     S("Verander het klantnummer naar 40001.", F("Welke naam verschijnt?", "Wandelclub Hoogland")),
     "Zet het klantnummer terug op 40003. Maak een pdf (staand, A4, één pagina): <b>Leveringsbon_voornaam_naam</b>. " + BEWAAR],
    start: XS("oefenbestand_adventure.xlsx") },
  { title: "Oefening 2: De factuur",
    task: ["Maak in het oefenbestand A.S.Adventure.edu een tabblad <b>Factuur</b> voor klant <b>40004</b>.",
     "Typ het briefhoofd in A1 tot A3. Typ in F1 <b>FACTUUR</b>, groot en rechts uitgelijnd.",
     "Typ in A6 tot A10: Klantnummer, Naam, Adres, Gemeente, Btw-nummer. Typ in B6 40004 en zoek B7 tot B10 op.",
     "Typ in E6 tot E10: Factuurnummer, Factuurdatum, Betalingstermijn (dagen), Vervaldatum, Handelskorting. Typ in F6 <b>VF2026-0101</b> en in F7 <b>2026-11-16</b>.",
     "Zoek in F8 de betalingstermijn en in F10 de handelskorting op (procent volgens de NBN-normen).",
     S("Bereken in F9 de vervaldatum. Geef F7 en F9 de datumnotatie voluit.", F("Vervaldatum:", "16 december 2026")),
     "Typ in A12 tot F12: Artikelnr, Omschrijving, Btw-%, Aantal, Eenheidsprijs, Totaal. Typ in A13 tot A17: 10001, 10003, 10006, 10008, 10010 en in D13 tot D17: 4, 2, 10, 3, 6.",
     "Zoek in B13, C13 en E13 de omschrijving, het btw-percentage en de prijs op (met ALS en VERT.ZOEKEN). Bereken F13: aantal maal prijs, leeg zonder artikelnummer. Voer door tot rij 20.",
     S("Zoek de regel van de wandelkaarten (10006).", F("Totaal van die regel:", "€ 85,00")),
     "Typ in A22 tot F22: Btw-%, Bruto, Korting, Netto, Btw, Totaal. Typ in A23 het tarief 6 en in A24 het tarief 21 (eerst de procentnotatie instellen).",
     S("Bereken de vijf stappen in rij 23 en voer door naar rij 24.", F("Formule in B23:", "=SOM.ALS($C$13:$C$20;A23;$F$13:$F$20)"), F("Formule in C23:", "=AFRONDEN(B23*$F$10;2)")),
     S("Vul de tabel aan.", F("Bruto 21 %:", "€ 571,10"), F("Korting 21 %:", "€ 57,11"), F("Btw 6 %:", "€ 4,59"), F("Totaal 21 %:", "€ 621,93")),
     S("Typ in A25 <b>Totaal</b> en tel B25 tot F25 op. Typ in E27 <b>Te betalen</b> en toon in F27 het totaal, groot en vet.", F("Te betalen:", "€ 703,02")),
     "Maak een pdf (staand, A4, één pagina, gecentreerd): <b>Factuur_voornaam_naam</b>. " + BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand A.S.Adventure.edu." },
  { title: "Oefening 3: Een offerte voor de scouts",
    task: [ZELF,
     "De scouts Sint-Joris (klant <b>40002</b>) willen kampmateriaal kopen. Maak een offerte in een nieuw tabblad <b>Offerte</b>. Je krijgt alleen een lijst met wat erop moet staan:",
     "– het briefhoofd van A.S.Adventure.edu en de titel OFFERTE;<br>– het offertenummer OF2026-0045 en de offertedatum 2026-11-16;<br>– de naam, het adres en de gemeente van klant 40002 (opgezocht);<br>– de geldigheid: 30 dagen. Bereken de datum;<br>– de leveringstermijn: 14 dagen na bestelling;<br>– de artikelen: 8 slaapzakken (10004), 4 tenten (10012) en 2 EHBO-sets (10011), met omschrijving, prijs en totaal (opgezocht);<br>– het bruto, de handelskorting, het netto, de btw en het totaal.",
     S("Controleer je offerte.", F("Geldig tot:", "16 december 2026"), F("Bruto:", "€ 1120,00", "1120"), F("Korting:", "€ 168,00"), F("Netto:", "€ 952,00"), F("Btw:", "€ 199,92"), F("Totaal incl. btw:", "€ 1151,92", "1151,92")),
     "Maak een pdf: <b>Offerte_voornaam_naam</b>. " + BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand A.S.Adventure.edu." },
  { title: "Bonus: De creditnota", bonus: true,
    task: ["Klant 40004 stuurt de 2 waterflessen (artikel 10003) terug. Maak een creditnota. Vertrek van je factuur.",
     "Rechtermuisklik op het tabblad Factuur → <b>Verplaatsen of kopiëren</b> → vink <b>Kopie maken</b> aan. Noem het nieuwe tabblad <b>Creditnota</b>.",
     "Verander de titel in CREDITNOTA, het nummer in CN2026-0007 en de datum in 2026-11-23.",
     "Vervang Betalingstermijn door <b>Betreft factuur</b> en typ in F8 VF2026-0101. Wis E9 en F9.",
     "Laat alleen de regel van artikel 10003 staan (aantal 2). Wis de andere artikelnummers en aantallen.",
     S("Verander Te betalen in <b>Tegoed voor de klant</b>.", F("Bedrag van de creditnota:", "€ 40,29"), F("Korting:", "€ 3,70"), F("Btw:", "€ 6,99")),
     "Maak een pdf: <b>Creditnota_voornaam_naam</b>. " + BEWAAR],
    start: null, startNote: "Je werkt verder in het oefenbestand A.S.Adventure.edu." }
 ]
};

window.COURSES.push({
 id: "excel", vak: "ORAD", icon: "img/iconen/excel.png", program: "Excel op de Mac", title: "Excel", sub: "Rekenen met Excel", color: "#1d6f42", letter: "X",
 submit: "Dien je <b>Excel-bestand</b> in via de <b>uploadzone in Smartschool</b>.",
 noExample: "Controleer je werk met de vakjes en de knop <b>Controleer</b> bij de opdracht.",
 groups: [{ name: "", chapters: [H1, H2, H3, H4, H5, H6, HER_SCOUTS, H7, H8, H9, H10, HER_FESTIVAL, H11, H12, HER_BIB, H13] }]
});
}
