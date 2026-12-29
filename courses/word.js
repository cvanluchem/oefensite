/* Cursus Word (ORAD) */
{


/* ---------- Hoofdstuk 2: Tekenopmaak ---------- */
/* SHOT(nr, beschrijving): kader voor een schermafbeelding die nog moet komen.
   Zodra de afbeelding er is: vervang SHOT(...) door IMG("bestandsnaam", "beschrijving"). */
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const IMG = (n, alt, cls = "") => `<img class="shot ${cls}" src="img/word/${n}" alt="${alt}" loading="lazy">`;
const WV = (n, pages = 1) => ({ img: `voorbeelden/word/${n}.jpg`, pdf: `voorbeelden/word/${n}.pdf`, pages });
const WS = n => `startbestanden/word/${n}`;

const TEKENOPMAAK = {
 id: "tekenopmaak", title: "2. Tekenopmaak", lpd: "LPD 15 (OL), LPD 5 (ICT)",
 keys: [["⌘ + B", "Vet"], ["⌘ + I", "Cursief"], ["⌘ + U", "Onderstrepen"], ["⌘ + Shift + >", "Tekst een stap groter maken"], ["⌘ + D", "Dialoogvenster Lettertype openen"]],
 intro: "Met tekenopmaak laat je de belangrijkste woorden in je tekst opvallen: vet, cursief, een andere kleur of een ander lettertype.",
 goals: [
  "Ik kan uitleggen wat tekenopmaak is en hoe het verschilt van alinea- en paginaopmaak.",
  "Ik kan de groep Lettertype vinden op het tabblad Start.",
  "Ik kan het lettertype en de tekengrootte aanpassen.",
  "Ik kan hoofdletters wijzigen en alle opmaak wissen.",
  "Ik kan tekst vet, cursief, onderstreept en doorgehaald zetten, ook met sneltoetsen.",
  "Ik kan subscript en superscript gebruiken.",
  "Ik kan teksteffecten, een markeerkleur en een tekstkleur toepassen.",
  "Ik kan het dialoogvenster Lettertype openen, bv. voor klein kapitaal."],
 theory: `
<h2>1. Wat is tekenopmaak?</h2>
<p>Denk aan een uitverkoop in de winkel: het bord met –50 % in grote rode letters ziet iedereen meteen. Met tekenopmaak laat jij ook de belangrijkste woorden in je tekst opvallen.</p>
<p>Bij <span class="hl">tekenopmaak</span> pas je de opmaak per teken aan. Je kan een woord of zelfs één enkele letter vet, cursief, onderstreept of in een andere kleur zetten.</p>
<p>Niet alle opmaak werkt per teken. Verander je bijvoorbeeld de achtergrondkleur van een pagina, dan geldt dat voor de hele pagina en niet voor één letter of woord.</p>
${IMG("opmaak-niveaus.png", "Opmaak werkt op drie niveaus: tekenopmaak voor een letter, woord of zin; alineaopmaak voor een volledig tekstblok; paginaopmaak voor de hele pagina", "wide")}
<p>Je vindt de knoppen voor tekenopmaak in het lint, op het tabblad <b>Start</b>, in de groep <b>Lettertype</b>. We overlopen ze hieronder van links naar rechts.</p>
${IMG("groep-lettertype.png", "De groep Lettertype op het tabblad Start: lettertype, tekengrootte, groter en kleiner, hoofdletters wijzigen, opmaak wissen, vet, cursief, onderstrepen, doorhalen, subscript, superscript, teksteffecten, markeerkleur en tekstkleur")}
<div class="tip"><b>Belangrijk:</b> selecteer altijd eerst de tekst en kies daarna pas de opmaak.</div>

<h2>2. Lettertype en tekengrootte</h2>
<h3>Lettertype of “font”</h3>
${IMG("lettertype-lijst.png", "De lijst met lettertypes, opengeklapt", "small")}
<p>Met deze knop pas je het lettertype aan, bijvoorbeeld Calibri, Arial of Times New Roman. Je kan één letter, één woord of een volledige zin van lettertype veranderen.</p>
<table class="info"><tr><th></th><th>Kenmerk</th><th>Voorbeelden</th><th>Wanneer?</th></tr>
<tr><td><b>Schreefloos</b> (sans-serif)</td><td>Geen kleine streepjes aan de uiteinden van de letters</td><td><span style="font-family:Arial,sans-serif">Calibri, Arial</span></td><td>Leest vlot op een scherm</td></tr>
<tr><td><b>Met schreven</b> (serif)</td><td>Wel kleine streepjes aan de uiteinden</td><td><span style="font-family:'Times New Roman',serif">Times New Roman</span></td><td>Vaak in lange teksten en op papier</td></tr></table>
<h3>Tekengrootte instellen</h3>
<p>De grootte van tekst wordt uitgedrukt in <b>punten (pt)</b>. Hoe hoger het getal, hoe groter de tekst. Kies een grootte met het pijltje naar beneden of typ zelf een getal in. Grote tekst gebruik je voor titels, kleinere tekst voor de gewone tekst.</p>
<h3>Tekengrootte vergroten en verkleinen</h3>
<p>Met deze twee knoppen maak je de geselecteerde tekst bij elke klik een stap groter of kleiner. Handig als je snel iets wil laten opvallen, zonder zelf een grootte te kiezen. Een stap groter kan ook met <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>&gt;</kbd>.</p>
<h3>Hoofdletters wijzigen (Aa)</h3>
${IMG("hoofdletters-wijzigen.png", "Menu Hoofdletters wijzigen met Zoals in een zin, kleine letters, HOOFDLETTERS, Alles Met Beginhoofdletter en oMKERING lETTERS", "small")}
<p>Met deze knop verander je de schrijfwijze van geselecteerde tekst: alles in <b>HOOFDLETTERS</b>, alles in <b>kleine letters</b>, <b>Alles Met Beginhoofdletter</b>, <b>Zoals in een zin.</b> (alleen de eerste letter van de zin) of <b>oMKERING lETTERS</b>. Zo hoef je tekst niet opnieuw te typen.</p>

<h2>3. Opmaak wissen</h2>
<p>De knop <b>A met een gom</b> verwijdert alle opmaak van de geselecteerde tekst. De tekst krijgt dan opnieuw de standaardopmaak van het document. Handig als je tekst van een andere bron kopieert en de opmaak niet past.</p>
<div class="tip"><b>Herhaling:</b> hoe je tekst kopieert en plakt (<kbd>⌘</kbd> + <kbd>C</kbd>, <kbd>⌘</kbd> + <kbd>V</kbd>), zag je in hoofdstuk 1, bij Werken met tekst.</div>

<h2>4. Vet, cursief, onderstrepen en doorhalen</h2>
<table class="info"><tr><th>Knop</th><th>Sneltoets</th><th>Wanneer gebruik je het?</th></tr>
<tr><td><b>Vet</b> (Bold)</td><td><kbd>⌘</kbd> + <kbd>B</kbd></td><td>Voor belangrijke woorden, titels en kernbegrippen</td></tr>
<tr><td><i>Cursief</i> (Italic)</td><td><kbd>⌘</kbd> + <kbd>I</kbd></td><td>Voor titels van boeken, namen van werken of buitenlandse woorden</td></tr>
<tr><td><u>Onderstrepen</u> (Underline)</td><td><kbd>⌘</kbd> + <kbd>U</kbd></td><td>Soms om informatie te benadrukken, minder vaak dan vet of cursief</td></tr>
<tr><td><s>Doorhalen</s></td><td>–</td><td>Om aan te geven dat tekst niet meer geldig is of geschrapt werd</td></tr></table>

<h2>5. Subscript en superscript</h2>
<table class="info"><tr><th></th><th>Wat doet het?</th><th>Voorbeeld</th></tr>
<tr><td><b>Subscript</b> (X₂)</td><td>Tekst lager dan de gewone tekstlijn</td><td>Chemische formules: H<sub>2</sub>O</td></tr>
<tr><td><b>Superscript</b> (X²)</td><td>Tekst hoger dan de gewone tekstlijn</td><td>Machten in wiskunde: 10<sup>2</sup></td></tr></table>

<h2>6. Teksteffecten, markeerkleur en tekstkleur</h2>
<h3>Teksteffecten</h3>
${IMG("teksteffecten.png", "Menu Teksteffecten met kant-en-klare effecten en de opties Contour, Schaduw, Weerspiegeling en Gloed", "small")}
<p>Hiermee voeg je speciale effecten toe. Kies een kant-en-klaar effect bovenaan, of stel zelf een <b>contour</b>, <b>schaduw</b>, <b>weerspiegeling</b> of <b>gloed</b> in. Handig voor titels of op een affiche.</p>
<h3>Markeerkleur</h3>
${IMG("markeerkleur.png", "Menu Markeerkleur met Geen kleur en 15 markeerkleuren", "small")}
<p>Met deze knop markeer je tekst alsof je met een markeerstift over de tekst gaat. Zo vind je belangrijke informatie snel terug. Klik op het pijltje naast de knop om een andere kleur te kiezen. Wil je een markering weg? Kies dan <b>Geen kleur</b>.</p>
<h3>Tekstkleur</h3>
${IMG("tekstkleur.png", "Menu Tekstkleur met Automatisch, themakleuren, standaardkleuren en Meer kleuren", "small")}
<p>Met deze knop vervang je de standaard zwarte kleur door bijvoorbeeld rood of blauw. Kleur helpt om belangrijke woorden te benadrukken of onderdelen te onderscheiden. Kies <b>Automatisch</b> om terug zwart te krijgen.</p>

<h2>7. Het dialoogvenster Lettertype</h2>
${IMG("menu-opmaak.png", "Menubalk Opmaak opengeklapt met Lettertype en de sneltoets Command D")}
<p>Je kan ook werken via de menubalk bovenaan: klik op <b>Opmaak</b> en kies <b>Lettertype…</b>, of druk op <kbd>⌘</kbd> + <kbd>D</kbd>. Er opent een venster met alle instellingen voor tekenopmaak op één plek.</p>
${IMG("dialoog-lettertype.png", "Dialoogvenster Lettertype met lettertype, tekenstijl, tekengrootte, kleur en onderstreping, effecten en een voorbeeld")}
<p>Je herkent veel opties van het lint, maar je vindt er ook extra effecten, zoals <b>dubbel doorhalen</b>, een andere <b>onderstrepingsstijl</b> en <b>klein kapitaal</b>. Onderaan zie je meteen een <b>voorbeeld</b>. Daarbij worden kleine letters als hoofdletters getoond, maar iets kleiner dan een echte hoofdletter: <span style="font-variant:small-caps">Klein Kapitaal</span>. Probeer het gerust eens uit!</p>`,
 quiz: [
  { t: "tf", q: "Tekenopmaak geldt altijd voor een volledige alinea.", a: false, e: "Tekenopmaak pas je per teken aan: je kan zelfs één letter vet zetten. Wat voor een volledige alinea geldt, is alineaopmaak." },
  { t: "mc", q: "Waar vind je de knoppen voor tekenopmaak?", o: ["Tabblad Start, groep Lettertype", "Tabblad Invoegen, groep Tekst", "Tabblad Indeling, groep Pagina-instelling", "Tabblad Ontwerpen"], a: 0, e: "De knoppen voor tekenopmaak staan op het tabblad Start, in de groep Lettertype." },
  { t: "mc", q: "Wat doe je altijd eerst voor je een opmaak kiest?", o: ["De tekst selecteren", "Het bestand opslaan", "De opmaak wissen", "Het dialoogvenster Lettertype openen"], a: 0, e: "Selecteer altijd eerst de tekst en kies daarna pas de opmaak." },
  { t: "mc", q: "Welke knop verwijdert alle opmaak van de geselecteerde tekst?", o: ["Opmaak wissen (de A met een gom)", "Markeerkleur", "Teksteffecten", "Hoofdletters wijzigen (Aa)"], a: 0, e: "De A met een gom wist alle opmaak. De tekst krijgt opnieuw de standaardopmaak." },
  { t: "match", q: "Koppel elke sneltoets aan wat hij doet.", p: [["⌘ + B", "Vet"], ["⌘ + I", "Cursief"], ["⌘ + U", "Onderstrepen"], ["⌘ + C", "Kopiëren"]], e: "B = bold (vet), I = italic (cursief), U = underline (onderstrepen), C = copy (kopiëren)." },
  { t: "mc", q: "In welke stand staat het kleine cijfer in H₂O?", o: ["Subscript", "Superscript", "Klein kapitaal", "Doorhalen"], a: 0, e: "Subscript zet tekst lager dan de tekstlijn, zoals in chemische formules." },
  { t: "mc", q: "In welke stand staat de 2 in 10²?", o: ["Superscript", "Subscript", "Teksteffect", "Cursief"], a: 0, e: "Superscript zet tekst hoger dan de tekstlijn, zoals bij machten." },
  { t: "mc", q: "Calibri en Arial zijn lettertypes …", o: ["zonder schreven (schreefloos)", "met schreven", "in klein kapitaal", "die alleen in titels mogen"], a: 0, e: "Calibri en Arial hebben geen streepjes aan de uiteinden: ze zijn schreefloos (sans-serif). Times New Roman heeft wel schreven." },
  { t: "tf", q: "Hoe hoger het getal in punten (pt), hoe groter de tekst.", a: true, e: "Juist. Titels krijgen een hoger getal, de gewone tekst een lager." },
  { t: "mc", q: "Wanneer gebruik je cursief?", o: ["Voor titels van boeken en buitenlandse woorden", "Voor tekst die niet meer geldig is", "Voor chemische formules", "Voor elke titel in je document"], a: 0, e: "Cursief gebruik je voor titels van boeken, namen van werken of buitenlandse woorden." },
  { t: "mc", q: "Waarvoor gebruik je doorhalen?", o: ["Om te tonen dat tekst niet meer geldig is", "Om een titel te laten opvallen", "Om een woord te markeren", "Om een buitenlands woord aan te duiden"], a: 0, e: "Doorgehaalde tekst is geschrapt of niet meer geldig." },
  { t: "tf", q: "Wil je een woord in hoofdletters, dan moet je het opnieuw typen.", a: false, e: "Met de knop Hoofdletters wijzigen (Aa) verander je de schrijfwijze zonder opnieuw te typen." },
  { t: "mc", q: "Met welke sneltoets open je het dialoogvenster Lettertype?", o: ["⌘ + D", "⌘ + L", "⌘ + F", "⌘ + T"], a: 0, e: "⌘ + D opent het venster Lettertype. Je vindt het ook via de menubalk: Opmaak → Lettertype…" },
  { t: "mc", q: "Waar vind je het effect klein kapitaal?", o: ["Menubalk Opmaak → Lettertype", "Knop Teksteffecten", "Knop Markeerkleur", "Tabblad Indeling"], a: 0, e: "Klein kapitaal staat in het dialoogvenster Lettertype: menubalk Opmaak → Lettertype." }
 ],
 exercises: [
  { title: "Opdracht 1: School en vrije tijd",
    task: ["Maak een nieuw, leeg bestand aan.", "Kopieer de tekst hieronder naar je document.", "Verwijder alle opmaak uit de gekopieerde tekst.", "Zet de titel (de eerste regel) vet.", "Verander het lettertype van de titel.", "Maak de titel groter (20 pt).", "Zet de woorden “vrije tijd” cursief.", "Onderstreep het woord “toekomst”.", "Verander de tekstkleur van het woord “sporten” naar blauw.", "Markeer het woord “vrienden” met een markeerkleur.", "Maak het woord “gezond” vet en cursief.", "Sla dit bestand op als <b>Vrije_Tijd_voornaam_naam</b> op het bureaublad van je computer."],
    start: null,
    copyText: "<p><b>School en vrije tijd</b></p><p>Jongeren brengen veel tijd door op school. Ze leren er nieuwe dingen, werken samen met klasgenoten en bereiden zich voor op hun toekomst. Naast school is vrije tijd ook belangrijk. In hun vrije tijd kunnen jongeren sporten, gamen, muziek luisteren of afspreken met vrienden. Een goede balans tussen school en ontspanning helpt om gemotiveerd en gezond te blijven.</p>",
    example: WV("vrije_tijd") },
  { title: "Opdracht 2: Sociale media",
    task: ["Download het startbestand <b>sociale_media.docx</b>.", "Maak de titel “Sociale media” vet.", "Verander het lettertype van de titel.", "Maak de titel groter dan de rest van de tekst.", "Zet de woorden “sociale media” cursief in de hele tekst. Tip: selecteer ze allemaal tegelijk door <kbd>⌘</kbd> ingedrukt te houden, en maak ze dan in één keer cursief.", "Markeer de zin die begint met “Het is goed om te onthouden …” met een markeerkleur.", "Verander de kleur van het woord “vrienden” naar groen.", "Sla dit bestand op als <b>Sociale_Media_voornaam_naam</b> op het bureaublad van je computer."],
    start: WS("sociale_media.docx"), example: WV("sociale_media") },
  { title: "Opdracht 3: A.S.Adventure",
    task: ["Download het startbestand <b>asadventure.docx</b>.", "Gebruik teksteffecten om de titel “A.S.Adventure” te laten opvallen.", "Zet de titel groter (20 pt).", "De eerste alinea is de inleiding. Zet deze alinea cursief en 11 pt groot.", "Zet de ondertitel “Geschiedenis” groter, vet en onderlijnd (17 pt).", "Zet de ondertitel “Ayacucho” groter, vet en onderlijnd (17 pt).", "Zet de ondertitels “Geschiedenis” en “Ayacucho” in een ander lettertype.", "Markeer in het groen de zin “Ayacucho is het huismerk van A.S.Adventure”.", "Zoek “for the planet-certificaat” en zet dit in een blauwe tekstkleur.", "Zoek het woord “missie”. Zet die volledige alinea in het vet en markeer ze met geel.", "Sla dit bestand op als <b>ASAdventure_voornaam_naam</b> op het bureaublad van je computer."],
    start: WS("asadventure.docx"), example: WV("asadventure") },
  { title: "Opdracht 4: Chemie en wiskunde",
    task: ["Maak een nieuw, leeg bestand aan.", "Kopieer de tekst hieronder naar je document.", "Maak de titel vet en groter dan de rest van de tekst.", "Zet de cijfers in H2O, CO2 en O2 in subscript.", "Zet de cijfers 2 in “102” en 3 in “53” in superscript.", "Zet de woorden “chemie” en “wiskunde” cursief, overal in de tekst.", "Markeer de woorden “speciale notaties” met een markeerkleur.", "Verander de tekstkleur van het woord “wetenschap”.", "Sla dit bestand op als <b>Chemie_En_Wiskunde_voornaam_naam</b> op het bureaublad van je computer."],
    start: null,
    copyText: "<p><b>Chemie en wiskunde</b></p><p>In de wetenschap worden vaak speciale notaties gebruikt. In de chemie kom je bijvoorbeeld formules tegen zoals H2O, CO2 en O2. In deze formules staat het kleine cijfer onderaan en geeft het aan hoeveel atomen er in een molecule zitten.</p><p>In de wiskunde worden soms machten gebruikt, zoals 102 of 53. Het kleine cijfer bovenaan geeft aan hoeveel keer een getal met zichzelf wordt vermenigvuldigd.</p>",
    example: WV("chemie_en_wiskunde") },
  { title: "Opdracht 5: Mijn favoriete recept",
    task: ["Maak een nieuw, leeg bestand aan.", "Zoek online een recept van je favoriete eten.", "Kopieer dit recept naar je pagina en voorzie zelf de opmaak.", "Sla dit bestand op als <b>Recept_voornaam_naam</b> op het bureaublad van je computer."],
    start: null, example: null }
 ]
};

window.COURSES.push(
 {id:"word", vak:"ORAD", icon: "img/iconen/word.png", program:"Word op de Mac", title:"Word", sub:"Tekstverwerking met Word", color:"#2b579a", letter:"W",
  groups:[
   {name:"", chapters:[
    {id:"basistheorie", title:"1. Basistheorie", lpd:"LPD 15 (OL), LPD 5 (ICT)",
     intro:"Een kok moet eerst weten waar de pannen, de messen en de kruiden liggen. Met Word is dat net zo: als je weet waar alles staat, werk je sneller en met minder stress.",
     goals:[
      "Ik kan Word openen op drie manieren: via de Finder, het Dock en Spotlight.",
      "Ik kan een nieuw bestand opslaan met een eigen naam op een gekozen plaats.",
      "Ik kan een bestand tussendoor opnieuw opslaan.",
      "Ik kan tekst selecteren, kopiëren, knippen en plakken.",
      "Ik kan een stap ongedaan maken en een woord zoeken in mijn document.",
      "Ik kan de onderdelen van het Word-venster benoemen.",
      "Ik kan uitleggen hoe het lint werkt: tabblad, groep en knop.",
      "Ik weet welk tabblad ik nodig heb voor welke taak."],
     keys:[["⌘ + spatie","Spotlight openen (om Word te zoeken)"],["⌘ + S","Opslaan"],["⌘ + Shift + S","Opslaan als: zelf de naam en de locatie kiezen"],["⌘ + A","Alles selecteren"],["⌘ + C","Kopiëren"],["⌘ + X","Knippen"],["⌘ + V","Plakken"],["⌘ + Z","Ongedaan maken"],["⌘ + F","Zoeken"]],
     theory:`
<p>In dit hoofdstuk leer je de belangrijkste onderdelen van het Word-venster op de Mac kennen. Je leert hoe je documenten opent en opslaat en hoe het lint werkt.</p>
<div class="tip"><b>Let op op de Mac:</b> je gebruikt de toets <kbd>⌘</kbd> (Cmd) waar je op Windows <kbd>Ctrl</kbd> gebruikt.</div>

<h2>1. Word openen</h2>
<p>Er zijn verschillende manieren om Word te openen op een Mac:</p>
<ul>
<li><b>Via de Finder:</b> open de map <b>Programma's</b> en kies <b>Microsoft Word</b>.</li>
<li><b>Via het Dock:</b> klik op het Word-pictogram.</li>
<li><b>Via Spotlight:</b> druk op <kbd>⌘</kbd> + <kbd>spatie</kbd> en typ <b>Word</b>.</li>
</ul>
<div class="tip"><b>Ter info:</b> wil je Word altijd snel terugvinden? Zet het vast in je Dock door het pictogram naar de eerste groep te slepen.</div>

<h2>2. Een bestand opslaan</h2>
<p>Om een bestand op te slaan en zelf de <span class="hl">naam en de locatie</span> te kiezen, gebruik je de sneltoets <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>. Heb je de naam en de locatie ingesteld? Dan kan je de volgende keer opslaan met <kbd>⌘</kbd> + <kbd>S</kbd> of met het opslaan-symbool.</p>
<div class="tip"><b>Belangrijk:</b> zet altijd je eigen naam in de bestandsnaam. Heet de oefening <i>1_Europa</i>, dan sla je het bestand op als <b>1_Europa_Lies_Janssens</b>. Sla je bestand op het <b>bureaublad</b> op, tenzij de oefening iets anders vraagt.</div>

<h2>3. Werken met tekst</h2>
<p>Bijna alles wat je in Word doet, begint met <span class="hl">tekst selecteren</span>. Pas daarna kies je wat er met die tekst moet gebeuren.</p>
<h3>Selecteren</h3>
<table class="info"><tr><th>Wat wil je selecteren?</th><th>Hoe?</th></tr>
<tr><td>Een stuk tekst</td><td>Klik voor het eerste woord, houd de muisknop ingedrukt en sleep tot het einde.</td></tr>
<tr><td>Eén woord</td><td>Dubbelklik op het woord.</td></tr>
<tr><td>Een volledige alinea</td><td>Klik drie keer snel na elkaar in de alinea.</td></tr>
<tr><td>Letter per letter</td><td>Houd <kbd>Shift</kbd> ingedrukt en gebruik de pijltjestoetsen.</td></tr>
<tr><td>Alle tekst</td><td><kbd>⌘</kbd> + <kbd>A</kbd></td></tr><tr><td><b>Meerdere stukken die niet naast elkaar staan</b></td><td>Selecteer het eerste stuk. Houd daarna <kbd>⌘</kbd> ingedrukt en selecteer de volgende stukken (slepen of dubbelklikken). Zo kan je bv. alle keren dat een woord voorkomt in één keer vet zetten.</td></tr></table>
<h3>Kopiëren, knippen en plakken</h3>
<ul>
<li><b>Kopiëren</b> (<kbd>⌘</kbd> + <kbd>C</kbd>): de tekst blijft staan, en een kopie gaat naar het klembord.</li>
<li><b>Knippen</b> (<kbd>⌘</kbd> + <kbd>X</kbd>): de tekst verdwijnt en gaat naar het klembord. Zo verplaats je tekst.</li>
<li><b>Plakken</b> (<kbd>⌘</kbd> + <kbd>V</kbd>): de tekst van het klembord komt op de plek van je cursor.</li>
</ul>
<p>Kopieer je tekst van een website, dan neemt Word de opmaak van die website mee. Na het plakken verschijnt een klein <b>plakoptie-icoontje</b> naast de tekst. Kies daar <b>Alleen tekst behouden</b>, dan krijgt de tekst de opmaak van jouw document.</p>
<h3>Ongedaan maken en zoeken</h3>
<ul>
<li><b>Ongedaan maken</b> (<kbd>⌘</kbd> + <kbd>Z</kbd>): je laatste stap wordt teruggedraaid. Druk meerdere keren om verder terug te gaan.</li>
<li><b>Zoeken</b> (<kbd>⌘</kbd> + <kbd>F</kbd>): typ een woord en Word toont waar het in je document staat.</li>
</ul>
<div class="tip"><b>Rechtermuisklik op de Mac:</b> klik met twee vingers op het trackpad, of houd <kbd>Ctrl</kbd> ingedrukt en klik. Zo open je een menu met extra keuzes, bijvoorbeeld bij een spelfout.</div>

<h2>4. Het Word-venster</h2>
<p>Bekijk goed de onderdelen van het Word-venster. De nummers in het schema horen bij de lijst eronder.</p>
${IMG("word-venster.png", "De onderdelen van het Word-venster, genummerd van 1 tot 11", "wide")}
<ol class="legend">
<li><b>Menubalk</b> (macOS): bovenaan het scherm, met Archief, Bewerken, Beeld, Invoegen …</li>
<li><b>Titelbalk:</b> toont de documentnaam en de vensterknoppen (rood, geel, groen).</li>
<li><b>Werkbalk Snelle toegang:</b> kleine pictogrammen voor bijvoorbeeld Opslaan en Ongedaan maken.</li>
<li><b>Lint</b> (Ribbon): de belangrijkste werkbalk, met tabbladen zoals Start, Invoegen, Ontwerpen, Indeling en Controleren.</li>
<li><b>Groepen op het lint:</b> bijvoorbeeld Klembord, Lettertype, Alinea en Stijlen.</li>
<li><b>Documentgebied:</b> de pagina waarin je tekst schrijft.</li>
<li><b>Cursor of invoegpunt:</b> de plek waar je tekst verschijnt.</li>
<li><b>Navigatiepaneel</b> (optioneel): links, om snel naar koppen of pagina's te gaan.</li>
<li><b>Statusbalk:</b> onderaan, met het paginanummer, de taal en het aantal woorden.</li>
<li><b>Weergaveknoppen:</b> wisselen tussen leesmodus, afdrukweergave enzovoort.</li>
<li><b>Zoomregelaar:</b> rechts onderaan, om in en uit te zoomen.</li>
</ol>

<h2>5. Het lint</h2>
<p>Het lint is opgedeeld in <b>tabbladen</b>. Elk tabblad bestaat uit <b>groepen</b>, en elke groep bevat <b>knoppen</b>. Zoek je een knop? Denk dan eerst na bij welk tabblad en bij welke groep ze past.</p>
${IMG("lint.png", "Het lint: van tabblad naar groep naar knop. Voorbeeld: Start, Lettertype, Vet", "wide")}
<table class="info"><tr><th>Tabblad</th><th>Waarvoor gebruik je het?</th></tr>
<tr><td><b>Start</b></td><td>Tekst opmaken: lettertype, alinea, stijlen</td></tr>
<tr><td><b>Invoegen</b></td><td>Tabellen, afbeeldingen, SmartArt, voorblad, kop- en voettekst</td></tr>
<tr><td><b>Ontwerpen</b></td><td>Thema's en paginakleur</td></tr>
<tr><td><b>Indeling</b></td><td>Marges, afdrukstand en papierformaat</td></tr>
<tr><td><b>Verwijzingen</b></td><td>Inhoudsopgave</td></tr>
<tr><td><b>Controleren</b></td><td>Spelling en grammatica, taal</td></tr></table>
<div class="tip"><b>Belangrijk:</b> het lint past zich aan. Klik je op een afbeelding of een tabel, dan verschijnen er extra tabbladen, bijvoorbeeld <b>Afbeeldingsindeling</b> of <b>Tabelontwerp</b>.</div>`,
     quiz:[
      {t:"mc", q:"Je slaat een nieuw bestand voor de eerste keer op en wil zelf de naam en de locatie kiezen. Welke sneltoets gebruik je?", o:["⌘ + Shift + S","⌘ + S","⌘ + A","⌘ + Z"], a:0,
       e:"Met ⌘ + Shift + S kies je zelf de naam en de locatie. Daarna bewaar je tussendoor met ⌘ + S."},
      {t:"tf", q:"Met ⌘ + S kies je zelf de naam en de locatie van een nieuw bestand.", a:false,
       e:"Naam en locatie kies je met ⌘ + Shift + S. ⌘ + S bewaart een bestand dat al een naam heeft."},
      {t:"tf", q:"Het lint bestaat uit tabbladen, en elk tabblad bevat groepen met knoppen.", a:true,
       e:"Juist: tabblad → groep → knop. Bijvoorbeeld Start → Lettertype → Vet."},
      {t:"match", q:"Koppel elk onderdeel van het Word-venster aan wat het doet.", p:[
       ["Titelbalk","Toont de documentnaam en de vensterknoppen"],
       ["Statusbalk","Toont het paginanummer, de taal en het aantal woorden"],
       ["Cursor","De plek waar je tekst verschijnt"],
       ["Zoomregelaar","In- en uitzoomen"],
       ["Werkbalk Snelle toegang","Kleine pictogrammen zoals Opslaan en Ongedaan maken"]],
       e:"Bekijk het genummerde schema van het Word-venster in de theorie nog eens."},
      {t:"match", q:"Welk tabblad heb je nodig?", p:[
       ["Een woord vet zetten","Start"],["Een afbeelding toevoegen","Invoegen"],["De marges aanpassen","Indeling"],["De spelling nakijken","Controleren"],["Een paginakleur kiezen","Ontwerpen"]],
       e:"Bekijk de tabel bij Het lint."},
      {t:"mc", q:"Waar staat de menubalk met Archief, Bewerken en Beeld?", o:["Helemaal bovenaan het scherm","Onderaan in de statusbalk","Op het tabblad Start","Links in het navigatiepaneel"], a:0,
       e:"De menubalk staat op de Mac helemaal bovenaan het scherm (nummer 1 in het schema)."},
      {t:"mc", q:"Hoe selecteer je snel één woord?", o:["Dubbelklik op het woord","Klik één keer op het woord","Klik drie keer op het woord","Druk op ⌘ + A"], a:0,
       e:"Dubbelklik selecteert één woord. Drie keer klikken selecteert de hele alinea, ⌘ + A alle tekst."},
      { t: "mc", q: "Je wil drie woorden die verspreid in je tekst staan tegelijk selecteren. Wat doe je?", o: ["Selecteer het eerste woord en houd ⌘ ingedrukt terwijl je de andere selecteert", "Houd Shift ingedrukt en klik op elk woord", "Druk op ⌘ + A", "Dat kan niet: je moet ze één voor één opmaken"], a: 0, e: "Met ⌘ ingedrukt voeg je extra stukken toe aan je selectie, ook als ze niet naast elkaar staan." },
      {t:"mc", q:"Je wil een zin verplaatsen naar een andere plek. Wat doe je?", o:["Knippen (⌘ + X) en plakken (⌘ + V)","Kopiëren (⌘ + C) en plakken (⌘ + V)","Ongedaan maken (⌘ + Z)","Alles selecteren (⌘ + A)"], a:0,
       e:"Bij knippen verdwijnt de zin op de oude plek. Bij kopiëren blijft hij staan en heb je hem twee keer."},
      {t:"mc", q:"Je plakt tekst van een website en ze ziet er helemaal anders uit dan je document. Wat kies je bij het plakoptie-icoontje?", o:["Alleen tekst behouden","Opmaak van bron behouden","Afbeelding","Niets, dat kan je niet aanpassen"], a:0,
       e:"Met Alleen tekst behouden krijgt de geplakte tekst de opmaak van jouw document."},
      {t:"tf", q:"Met ⌘ + Z maak je je laatste stap ongedaan.", a:true,
       e:"Juist. Druk meerdere keren om nog verder terug te gaan."},
      {t:"tf", q:"Klik je op een afbeelding, dan kunnen er extra tabbladen in het lint verschijnen.", a:true,
       e:"Juist: het lint past zich aan, bv. met het tabblad Afbeeldingsindeling."},
      {t:"mc", q:"Welke toets gebruik je op de Mac waar je op Windows Ctrl gebruikt?", o:["⌘ (Cmd)","Option","Shift","Fn"], a:0,
       e:"Op de Mac neemt ⌘ (Cmd) de rol van Ctrl over."},
      {t:"mc", q:"Je heet Lies Janssens en de oefening heet 1_Europa. Welke bestandsnaam is juist?", o:["1_Europa_Lies_Janssens","Europa Lies Janssens","Lies_Janssens_1_Europa","1_Europa"], a:0,
       e:"Eerst de naam van de oefening, dan je voornaam en je naam, met liggende streepjes."}
     ],
     exercises:[
      {title:"Opdracht: Je eerste bestand",
       task:["Maak een nieuw, leeg bestand aan.","Typ je naam en je klas in het documentgebied.","Sla dit bestand op als <b>Inleiding_voornaam_naam</b> op het bureaublad van je computer."],
       start:null, example:null}
     ]},
    TEKENOPMAAK,
    {title:"3. Alineaopmaak"},
    {title:"4. Paginaopmaak"},
    {title:"5. Spellingscontrole"},
    {title:"Herhaling basis"},
    {title:"6. Stijlen gebruiken"},
    {title:"7. Stijlen aanpassen"},
    {title:"8. Stijlen beheren"},
    {title:"9. Thema's"},
    {title:"10. Afbeeldingen invoegen en bewerken"},
    {title:"11. SmartArt"},
    {title:"12. Voorblad"},
    {title:"13. Tabellen"},
    {title:"14. Inhoudsopgave"},
    {title:"15. Opsommingstekens en nummering"},
    {title:"16. Kop- en voettekst"}
   ]}
  ]}
);
}
