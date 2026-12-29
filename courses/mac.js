/* Cursus Werken met je Mac (ICT en ORAD) — basisvaardigheden op iMac (muis) en MacBook Neo (trackpad), macOS 26 */
{
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const KLAS = "Deze opdracht doe je <b>in de klas</b>. Je dient niets in.";

window.COURSES.push({
 id: "mac", vak: ["3ICT", "ORAD"], icon: "img/iconen/apple.png", program: "je Mac", title: "Basisvaardigheden", sub: "Werken met je Mac", color: "#6e6e73", letter: "<span style=\"font-size:14px\">Apple</span>",
 submit: "Dien je bestand in via de <b>uploadzone in Smartschool</b>.",
 groups: [{ name: "", chapters: [

/* ================= HOOFDSTUK 1 ================= */
{ id: "m1", title: "1. Het scherm, de muis en de trackpad",
  intro: "Op school werk je op een iMac met een muis of op een MacBook met een trackpad. Je leert wat je op het scherm ziet en hoe je met muis en trackpad werkt.",
  goals: [
   "Ik ken de menubalk, het Apple-menu, het Dock en het Bedieningspaneel.",
   "Ik kan klikken, dubbelklikken, slepen en een rechtermuisklik geven met de muis en met de trackpad.",
   "Ik kan scrollen, zoomen en Mission Control openen met gebaren.",
   "Ik kan een rechtermuisklik geven met Control + klik, op elke Mac."],
  theory: `
<h2>1. Wat zie je op het scherm?</h2>
${SHOT("M1", "het volledige bureaublad met menubalk bovenaan en het Dock onderaan, met labels")}
<table class="info"><tr><th>Onderdeel</th><th>Waar?</th><th>Waarvoor?</th></tr>
<tr><td><b>Menubalk</b></td><td>Helemaal bovenaan</td><td>De menu's van het programma dat je nu gebruikt (Archief, Wijzig, Weergave …).</td></tr>
<tr><td><b>Apple-menu</b></td><td>Het appeltje linksboven</td><td>Systeeminstellingen, je Mac vergrendelen, afmelden en uitzetten.</td></tr>
<tr><td><b>Bedieningspaneel</b></td><td>Rechtsboven in de menubalk</td><td>Snel wifi, geluid en helderheid aanpassen.</td></tr>
<tr><td><b>Berichtencentrum</b></td><td>Klik op de datum en het uur rechtsboven</td><td>Meldingen en widgets.</td></tr>
<tr><td><b>Dock</b></td><td>Onderaan</td><td>Programma's openen. Een <b>puntje</b> onder een icoon betekent: dit programma draait.</td></tr></table>
<div class="tip"><b>Let op:</b> de menubalk hoort altijd bij het programma dat <b>vooraan</b> staat. Links naast het appeltje zie je de naam van dat programma.</div>

<h2>2. De muis (iMac)</h2>
<table class="info"><tr><th>Wat wil je doen?</th><th>Met de muis</th></tr>
<tr><td>Klikken</td><td>Druk één keer op de muis.</td></tr>
<tr><td>Dubbelklikken (bv. een bestand openen)</td><td>Druk twee keer snel na elkaar.</td></tr>
<tr><td>Slepen</td><td>Houd de muis ingedrukt en beweeg.</td></tr>
<tr><td><b>Rechtermuisklik</b></td><td>Klik op de <b>rechterkant</b> van de muis.</td></tr>
<tr><td>Scrollen</td><td>Veeg met <b>één vinger</b> over de muis, omhoog of omlaag.</td></tr>
<tr><td>Naar de vorige pagina (Safari)</td><td>Veeg met één vinger naar links of rechts over de muis.</td></tr>
<tr><td>Mission Control (alle vensters zien)</td><td>Tik <b>twee keer</b> met <b>twee vingers</b> op de muis.</td></tr></table>

<h2>3. De trackpad (MacBook)</h2>
${SHOT("M2", "de trackpad-instellingen (Systeeminstellingen → Trackpad, tabblad Aanwijzen en klikken) met de filmpjes van de gebaren")}
<table class="info"><tr><th>Wat wil je doen?</th><th>Met de trackpad</th></tr>
<tr><td>Klikken</td><td>Druk de trackpad in (of tik, als <b>Tik om te klikken</b> aanstaat).</td></tr>
<tr><td><b>Rechtermuisklik</b></td><td>Klik of tik met <b>twee vingers</b>.</td></tr>
<tr><td><b>Scrollen</b></td><td>Schuif met <b>twee vingers</b> omhoog of omlaag.</td></tr>
<tr><td>In- en uitzoomen</td><td>Knijp je duim en wijsvinger samen of uit elkaar.</td></tr>
<tr><td>Naar de vorige pagina (Safari)</td><td>Veeg met twee vingers naar links of rechts.</td></tr>
<tr><td>Mission Control</td><td>Veeg met <b>drie vingers omhoog</b>.</td></tr>
<tr><td>Slepen</td><td>Druk in, houd vast en beweeg met een andere vinger.</td></tr></table>

<h2>4. Rechtermuisklik op elke Mac</h2>
<p>Lukt de rechtermuisklik niet? Houd dan <kbd>Control</kbd> ingedrukt en klik gewoon. Dat werkt altijd, met elke muis en elke trackpad.</p>
<p>Met de rechtermuisklik krijg je een <b>contextmenu</b>: een klein menu met wat je met dat ding kan doen (Open, Kopieer, Wijzig naam …).</p>`,
  quiz: [
   { t: "mc", q: "Je werkt op een MacBook. Hoe geef je een rechtermuisklik?", o: ["Klik of tik met twee vingers", "Klik met één vinger rechts op de trackpad", "Druk twee keer snel", "Veeg met drie vingers omhoog"], a: 0, e: "Op een trackpad geef je een rechtermuisklik met twee vingers." },
   { t: "mc", q: "Hoe scroll je met de muis van een iMac?", o: ["Veeg met één vinger over de muis", "Klik op de rechterkant", "Houd de muis ingedrukt", "Tik twee keer met twee vingers"], a: 0, e: "Op de muis scroll je door met één vinger over het oppervlak te vegen." },
   { t: "match", q: "Koppel elk gebaar op de trackpad aan wat het doet.", p: [["Twee vingers omhoog of omlaag", "Scrollen"], ["Klikken met twee vingers", "Rechtermuisklik"], ["Duim en wijsvinger knijpen", "Zoomen"], ["Drie vingers omhoog", "Mission Control"]], e: "Bekijk de tabel met gebaren op de trackpad." },
   { t: "tf", q: "Control + klik werkt als rechtermuisklik, ook als je muis geen rechterklik heeft.", a: true, e: "Juist: Control + klik werkt op elke Mac." },
   { t: "mc", q: "Wat betekent het puntje onder een icoon in het Dock?", o: ["Het programma draait", "Er is een update", "Het programma is kapot", "Het programma heeft een melding"], a: 0, e: "Een puntje onder een icoon in het Dock betekent dat het programma draait." },
   { t: "mc", q: "Waar pas je snel het geluid of de helderheid aan?", o: ["In het Bedieningspaneel rechtsboven", "In het Dock", "In het Apple-menu → Afmelden", "In de Finder"], a: 0, e: "Het Bedieningspaneel rechtsboven in de menubalk heeft knoppen voor wifi, geluid en helderheid." },
   { t: "vul", q: "Het menu met wat je met iets kan doen, dat verschijnt na een rechtermuisklik, heet het …menu.", a: ["context", "contextmenu"], e: "Na een rechtermuisklik krijg je het contextmenu." }
  ],
  exercises: [
   { title: "Gebaren in duo", klas: true,
     task: ["Werk per twee. De ene leest een handeling voor, de andere voert ze uit. Wissel daarna.", "Open de Finder met een klik op het icoon in het Dock.", "Geef een rechtermuisklik op een map. Lees het contextmenu en sluit het met Esc.", "Scroll in een lange webpagina naar beneden en weer naar boven.", "Zoom in en uit op een foto of webpagina.", "Open Mission Control en kies daarna een venster.", "Werk je op een iMac? Probeer de gebaren ook met de muis. Werk je op een MacBook? Probeer Control + klik."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS }
  ] },

/* ================= HOOFDSTUK 2 ================= */
{ id: "m2", title: "2. Programma's openen, wisselen en sluiten",
  keys: [["⌘ + spatie", "Spotlight: zoeken en programma's openen"], ["⌘ + Tab", "Wisselen tussen programma's"], ["⌘ + W", "Het venster sluiten"], ["⌘ + Q", "Het programma stoppen"], ["⌘ + M", "Het venster minimaliseren naar het Dock"], ["Option + ⌘ + Esc", "Een vastgelopen programma geforceerd stoppen"]],
  intro: "Je leert programma's openen op drie manieren, snel wisselen en ze op de juiste manier sluiten.",
  goals: [
   "Ik kan een programma openen via het Dock, Launchpad, de map Apps in de Finder en Spotlight.",
   "Ik kan wisselen tussen programma's.",
   "Ik ken het verschil tussen een venster sluiten en een programma stoppen.",
   "Ik kan een venster minimaliseren en schermvullend maken.",
   "Ik kan een vastgelopen programma geforceerd stoppen."],
  theory: `
<h2>1. Een programma openen</h2>
<table class="info"><tr><th>Manier</th><th>Hoe?</th></tr>
<tr><td><b>Dock</b></td><td>Klik op het icoon onderaan.</td></tr>
<tr><td><b>Launchpad</b></td><td>Klik in het Dock op <b>Launchpad</b> (het icoon met de gekleurde vakjes). Je ziet alle programma's als icoontjes, zoals op een iPad. Klik op een programma om het te openen.</td></tr>
<tr><td><b>Finder → Apps</b></td><td>Open de Finder en klik in de zijbalk op <b>Apps</b>. Dat is de map met alle programma's. Dubbelklik op een programma om het te openen.</td></tr>
<tr><td><b>Spotlight</b></td><td>Druk op <kbd>⌘</kbd> + <kbd>spatie</kbd>, typ de eerste letters (bv. "pag") en druk op Enter. Dit is de snelste manier.</td></tr></table>
${SHOT("M3", "Launchpad met alle programma's als icoontjes")}
<div class="tip"><b>Tip:</b> een programma dat je vaak gebruikt, sleep je vanuit Launchpad of de map Apps naar het Dock. Dan staat het altijd klaar.</div>

<h2>2. Wisselen tussen programma's</h2>
<p>Gebruik <kbd>⌘</kbd> + <kbd>Tab</kbd>: houd <kbd>⌘</kbd> ingedrukt en druk op <kbd>Tab</kbd>. Je ziet een rij met alle open programma's. Druk opnieuw op Tab tot het juiste programma geselecteerd is en laat dan los.</p>
${SHOT("M4", "de rij met programma's die verschijnt bij ⌘ + Tab")}
<p>Wil je alle open vensters tegelijk zien? Gebruik dan <b>Mission Control</b> (zie hoofdstuk 1).</p>

<h2>3. Venster sluiten of programma stoppen?</h2>
<p>Linksboven in elk venster staan drie gekleurde bolletjes:</p>
${SHOT("M5", "de drie bolletjes linksboven in een venster (rood, geel, groen), uitvergroot")}
<table class="info"><tr><th>Bolletje</th><th>Wat doet het?</th><th>Sneltoets</th></tr>
<tr><td>🔴 Rood</td><td><b>Sluit het venster.</b> Het programma blijft meestal draaien (puntje in het Dock).</td><td><kbd>⌘</kbd> + <kbd>W</kbd></td></tr>
<tr><td>🟡 Geel</td><td>Minimaliseert het venster naar het Dock.</td><td><kbd>⌘</kbd> + <kbd>M</kbd></td></tr>
<tr><td>🟢 Groen</td><td>Maakt het venster schermvullend. Houd de muis erop voor meer keuzes, zoals twee vensters naast elkaar.</td><td></td></tr></table>
<p>Wil je het programma echt <b>stoppen</b>? Druk dan op <kbd>⌘</kbd> + <kbd>Q</kbd>, of kies in de menubalk de naam van het programma → <b>Stop</b>.</p>
<div class="tip"><b>Belangrijk:</b> het rode bolletje stopt het programma niet. Laat je veel programma's open, dan wordt je Mac traag. Stop programma's die je niet meer nodig hebt met <kbd>⌘</kbd> + <kbd>Q</kbd>.</div>

<h2>4. Een programma loopt vast</h2>
<p>Reageert een programma niet meer (een draaiend gekleurd bolletje)? Druk op <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>Esc</kbd>. Kies het programma en klik op <b>Forceer stop</b>.</p>
<div class="tip"><b>Let op:</b> wat je niet bewaard hebt, ben je dan kwijt. Gebruik dit alleen als niets anders werkt.</div>`,
  quiz: [
   { t: "mc", q: "Je klikt op het rode bolletje van Pages. Wat gebeurt er?", o: ["Het venster sluit, maar Pages blijft draaien", "Pages stopt volledig", "Het document wordt verwijderd", "Pages gaat naar het Dock"], a: 0, e: "Het rode bolletje sluit alleen het venster. Stoppen doe je met ⌘ + Q." },
   { t: "mc", q: "Wat is de snelste manier om Numbers te openen?", o: ["⌘ + spatie, ‘num’ typen en Enter", "De Finder openen en zoeken", "Mission Control", "⌘ + Tab"], a: 0, e: "Met Spotlight (⌘ + spatie) open je elk programma in een paar tellen." },
   { t: "match", q: "Koppel elke manier om een programma te openen aan hoe je ze gebruikt.", p: [["Spotlight", "⌘ + spatie en de naam typen"], ["Launchpad", "Alle programma's als icoontjes, zoals op een iPad"], ["Finder → Apps", "De map met alle programma's"], ["Dock", "Klikken op een icoon onderaan"]], e: "Bekijk de tabel bij Een programma openen." },
   { t: "volgorde", q: "Een programma loopt vast. Zet de stappen in de juiste volgorde.", items: ["Druk op Option + ⌘ + Esc.", "Kies het vastgelopen programma in de lijst.", "Klik op Forceer stop.", "Open het programma opnieuw."], e: "Eerst het venster Forceer stop openen, dan het programma kiezen en stoppen." },
   { t: "mc", q: "Je Mac wordt traag. Je ziet onder 12 icoontjes in het Dock een puntje. Wat doe je best?", o: ["De programma's die je niet nodig hebt stoppen met ⌘ + Q", "Alle vensters sluiten met het rode bolletje", "Alles minimaliseren", "Niets, dat is normaal"], a: 0, e: "Een puntje betekent dat het programma draait. Stop wat je niet nodig hebt met ⌘ + Q." },
   { t: "uitleg", q: "Leg het verschil uit tussen ⌘ + W en ⌘ + Q.",
     kern: [{ t: "⌘ + W sluit (alleen) het venster.", w: ["venster", "sluit", "sluiten"] },
            { t: "⌘ + Q stopt het hele programma.", w: ["stop", "stopt", "programma", "volledig", "helemaal", "afsluit"] },
            { t: "Na ⌘ + W blijft het programma draaien.", w: ["draai", "blijft", "open", "puntje", "dock"] }],
     model: "Met ⌘ + W sluit je alleen het venster: het programma blijft draaien, je ziet nog een puntje in het Dock. Met ⌘ + Q stop je het hele programma." }
  ],
  exercises: [
   { title: "Openen, wisselen en sluiten", klas: true,
     task: ["Open Pages via <b>Launchpad</b>.", "Open Keynote via de map <b>Apps</b> in de Finder.", "Open Numbers met <b>Spotlight</b>.", "Open Safari via het <b>Dock</b>.", "Wissel drie keer tussen de programma's met ⌘ + Tab.", "Sluit het venster van Numbers met ⌘ + W. Kijk in het Dock: staat er nog een puntje onder Numbers?", "Stop Numbers, Pages, Keynote en Safari met ⌘ + Q. Kijk opnieuw naar de puntjes."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS }
  ] },

/* ================= HOOFDSTUK 3 ================= */
{ id: "m3", title: "3. Schermafbeeldingen",
  keys: [["Shift + ⌘ + 3", "Schermafbeelding van het hele scherm"], ["Shift + ⌘ + 4", "Schermafbeelding van een stuk van het scherm"], ["Shift + ⌘ + 5", "Menu met alle opties voor schermafbeeldingen"]],
  intro: "Een schermafbeelding (screenshot) is een foto van je scherm. Handig om iets te tonen, en vaak vraagt je leerkracht er een als bewijs van je werk.",
  goals: [
   "Ik kan een schermafbeelding maken van het hele scherm, van een stuk en van één venster.",
   "Ik weet waar mijn schermafbeelding terechtkomt.",
   "Ik kan een schermafbeelding meteen kopiëren om ze ergens te plakken."],
  theory: `
<h2>1. Drie soorten schermafbeeldingen</h2>
<table class="info"><tr><th>Wat wil je?</th><th>Sneltoets</th></tr>
<tr><td>Het <b>hele scherm</b></td><td><kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>3</kbd></td></tr>
<tr><td>Een <b>stuk</b> van het scherm</td><td><kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>4</kbd> en sleep een rechthoek</td></tr>
<tr><td><b>Eén venster</b></td><td><kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>4</kbd>, druk dan op de <b>spatiebalk</b> en klik op het venster</td></tr>
<tr><td>Alle opties (ook een schermopname als filmpje)</td><td><kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>5</kbd></td></tr></table>
${SHOT("M6", "de werkbalk die verschijnt bij Shift + ⌘ + 5")}

<h2>2. Waar komt je schermafbeelding terecht?</h2>
<p>Standaard komt ze op je <b>bureaublad</b>, als een bestand met de naam <b>Schermafbeelding</b> met de datum en het uur. Rechtsonder verschijnt eerst even een miniatuur: klik erop om de afbeelding meteen aan te passen of er iets op te tekenen.</p>
<div class="tip"><b>Tip:</b> houd ook <kbd>Control</kbd> ingedrukt (bv. <kbd>Control</kbd> + <kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>4</kbd>). Dan komt de schermafbeelding niet op je bureaublad, maar wordt ze gekopieerd. Je kan ze meteen plakken met <kbd>⌘</kbd> + <kbd>V</kbd>, bv. in Pages of Word.</div>
<div class="tip"><b>Ter info:</b> een goede schermafbeelding toont alleen wat nodig is. Neem liever een stuk of één venster dan je hele scherm.</div>`,
  quiz: [
   { t: "mc", q: "Je wil een schermafbeelding van alleen het venster van Pages. Wat doe je?", o: ["Shift + ⌘ + 4, dan spatie, dan klikken op het venster", "Shift + ⌘ + 3", "⌘ + S", "Shift + ⌘ + 5 en dan Opname"], a: 0, e: "Shift + ⌘ + 4 en daarna de spatiebalk: je camera'tje fotografeert één venster." },
   { t: "mc", q: "Waar vind je standaard een schermafbeelding terug?", o: ["Op het bureaublad", "In Downloads", "In de prullenmand", "In Foto's"], a: 0, e: "Standaard komt een schermafbeelding op je bureaublad." },
   { t: "match", q: "Koppel elke sneltoets aan wat ze doet.", p: [["Shift + ⌘ + 3", "Het hele scherm"], ["Shift + ⌘ + 4", "Een stuk van het scherm"], ["Shift + ⌘ + 5", "Alle opties, ook een schermopname"]], e: "Bekijk de tabel met de drie soorten schermafbeeldingen." },
   { t: "tf", q: "Houd je ook Control ingedrukt, dan wordt de schermafbeelding gekopieerd in plaats van bewaard.", a: true, e: "Juist: je kan ze dan meteen plakken met ⌘ + V." }
  ],
  exercises: [
   { title: "Oefening Drie schermafbeeldingen",
     task: ["Maak een schermafbeelding van je <b>hele scherm</b>.", "Maak een schermafbeelding van <b>alleen het uur</b> rechtsboven in de menubalk.", "Open de Finder en maak een schermafbeelding van <b>alleen het venster van de Finder</b>.", "Zoek de drie schermafbeeldingen op je bureaublad."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null,
     submit: "Dien je <b>drie schermafbeeldingen</b> in via de <b>uploadzone in Smartschool</b>." }
  ] },

/* ================= HOOFDSTUK 4 ================= */
{ id: "m4", title: "4. De Finder: bestanden en mappen",
  keys: [["Shift + ⌘ + N", "Een nieuwe map maken"], ["⌘ + Backspace", "Naar de prullenmand verplaatsen"], ["⌘ + I", "Info over een bestand"], ["Option + ⌘ + L", "De map Downloads openen"]],
  intro: "In de Finder beheer je al je bestanden en mappen. Wie zijn bestanden goed ordent, vindt ze ook terug.",
  goals: [
   "Ik ken de onderdelen van het Finder-venster.",
   "Ik kan wisselen tussen de weergaven symbolen, lijst en kolommen.",
   "Ik kan een nieuwe map maken en een bestand of map een andere naam geven.",
   "Ik kan een bestand weggooien en terughalen uit de prullenmand.",
   "Ik kan een bestand snel bekijken zonder het te openen.",
   "Ik kan de bestandsextensies laten zien en ik weet wat ze betekenen."],
  theory: `
<h2>1. Het Finder-venster</h2>
${SHOT("M7", "een Finder-venster met de zijbalk (Recent, Apps, Bureaublad, Documenten, Downloads) en de knoppen voor de weergave")}
<ul>
<li><b>Zijbalk</b> (links): snelle weg naar je belangrijkste mappen, zoals Apps (alle programma's), Bureaublad, Documenten en Downloads.</li>
<li><b>Werkbalk</b> (boven): pijltjes terug en vooruit, de weergave kiezen, zoeken.</li>
<li><b>Inhoud</b> (midden): de bestanden en mappen van de map waarin je bent.</li>
</ul>

<h2>2. Weergaven</h2>
<table class="info"><tr><th>Weergave</th><th>Handig voor</th></tr>
<tr><td><b>Symbolen</b></td><td>Afbeeldingen herkennen aan hun miniatuur.</td></tr>
<tr><td><b>Lijst</b></td><td>Sorteren op naam, datum of grootte.</td></tr>
<tr><td><b>Kolommen</b></td><td>Zien in welke map een map zit: het pad van links naar rechts.</td></tr></table>
<p>Je kiest de weergave met de knoppen in de werkbalk of via het menu <b>Weergave</b>.</p>

<h2>3. Mappen maken en een andere naam geven</h2>
<ul>
<li><b>Nieuwe map:</b> <kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>N</kbd>, typ de naam en druk op Enter.</li>
<li><b>Andere naam:</b> selecteer het bestand of de map (één klik) en druk op <b>Enter</b>. Typ de nieuwe naam en druk opnieuw op Enter.</li>
</ul>
<div class="tip"><b>Afspraak voor bestandsnamen:</b> naam van de oefening, voornaam en naam, met liggende streepjes. Bv. <b>Sociale_Media_Lies_Janssens</b>. Gebruik geen / of : in een naam.</div>

<h2>4. Weggooien en terughalen</h2>
<p>Selecteer het bestand en druk op <kbd>⌘</kbd> + <kbd>Backspace</kbd> (de wistoets). Het gaat naar de <b>prullenmand</b> in het Dock. Per ongeluk weggegooid? Open de prullenmand, geef een rechtermuisklik op het bestand en kies <b>Zet terug</b>.</p>
<div class="tip"><b>Let op:</b> leeg je de prullenmand, dan is het bestand definitief weg.</div>

<h2>5. Snel bekijken en info</h2>
<ul>
<li>Selecteer een bestand en druk op de <b>spatiebalk</b>: je ziet de inhoud zonder het programma te openen. Druk opnieuw op de spatiebalk om te sluiten.</li>
<li>Met <kbd>⌘</kbd> + <kbd>I</kbd> zie je info: grootte, soort bestand, waar het staat en wanneer het gemaakt is.</li>
<li>Met <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>L</kbd> open je meteen de map <b>Downloads</b>.</li>
</ul>

<h2>6. Bestandsextensies</h2>
<p>De <span class="hl">extensie</span> is het stukje achter de punt in een bestandsnaam. Ze vertelt welk soort bestand het is en met welk programma het opent.</p>
<table class="info"><tr><th>Extensie</th><th>Soort bestand</th></tr>
<tr><td>.pages</td><td>Pages-document</td></tr>
<tr><td>.docx</td><td>Word-document</td></tr>
<tr><td>.pdf</td><td>Pdf: ziet er op elk toestel hetzelfde uit</td></tr>
<tr><td>.py</td><td>Python-programma</td></tr>
<tr><td>.png / .jpg</td><td>Afbeelding (bv. een schermafbeelding)</td></tr></table>
<p>Zo laat je de extensies altijd zien: <b>Finder → Instellingen → Geavanceerd</b> en vink <b>Toon alle bestandsextensies</b> aan.</p>
${SHOT("M8", "Finder-instellingen, tabblad Geavanceerd, met Toon alle bestandsextensies aangevinkt")}
<div class="tip"><b>Waarom is dat handig?</b> Vraagt je leerkracht een pdf, dan zie je meteen of je de .pdf indient en niet de .pages of .docx.</div>`,
  quiz: [
   { t: "mc", q: "Hoe geef je een map snel een andere naam?", o: ["Selecteer de map en druk op Enter", "Dubbelklik op de map", "Druk op ⌘ + N", "Sleep de map naar het bureaublad"], a: 0, e: "Selecteren en Enter: dan kan je de naam meteen aanpassen. Dubbelklikken opent de map." },
   { t: "mc", q: "Welke weergave toont het best in welke map een map zit?", o: ["Kolommen", "Symbolen", "Lijst", "Galerij"], a: 0, e: "In de kolomweergave zie je het pad van links naar rechts." },
   { t: "vul", q: "Het stukje achter de punt in een bestandsnaam, bv. .pdf, heet de …", a: ["extensie", "bestandsextensie"], e: "De extensie zegt welk soort bestand het is." },
   { t: "match", q: "Koppel elke extensie aan het soort bestand.", p: [[".pages", "Pages-document"], [".docx", "Word-document"], [".py", "Python-programma"], [".png", "Afbeelding"]], e: "Bekijk de tabel met extensies." },
   { t: "tf", q: "Een bestand in de prullenmand kan je nog terugzetten, zolang je de prullenmand niet leegmaakt.", a: true, e: "Juist: rechtermuisklik → Zet terug." },
   { t: "mc", q: "Je wil snel zien wat er in een pdf staat, zonder ze te openen. Wat doe je?", o: ["Selecteer het bestand en druk op de spatiebalk", "Druk op ⌘ + I", "Dubbelklik op het bestand", "Sleep het naar het Dock"], a: 0, e: "Met de spatiebalk gebruik je Snel bekijken." },
   { t: "mc", q: "Welke bestandsnaam volgt de afspraak?", o: ["Mappen_Lies_Janssens", "mappen lies janssens", "Mappen/Lies/Janssens", "LJ1"], a: 0, e: "Naam van de oefening, voornaam en naam, met liggende streepjes. Geen / in een naam." }
  ],
  exercises: [
   { title: "Oefening Mijn schoolmappen",
     task: ["Open de Finder en ga naar <b>Documenten</b>.", "Maak een map <b>School</b>.", "Maak in de map School drie mappen: <b>ICT</b>, <b>ORAD</b> en <b>Nederlands</b>.", "Maak in de map ICT nog een map <b>Python</b>.", "Geef de map Nederlands een andere naam: <b>Talen</b>.", "Zet de bestandsextensies aan (Finder → Instellingen → Geavanceerd).", "Kies de weergave <b>Kolommen</b> en klik op de map Python, zodat je het hele pad ziet.", "Maak een schermafbeelding van alleen het Finder-venster. Geef ze de naam <b>Mappen_voornaam_naam</b>."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null,
     submit: "Dien je <b>schermafbeelding</b> in via de <b>uploadzone in Smartschool</b>." }
  ] },

/* ================= HOOFDSTUK 5 ================= */
{ id: "m5", title: "5. Kopiëren, knippen en plakken",
  keys: [["⌘ + C", "Kopiëren"], ["⌘ + X", "Knippen (tekst)"], ["⌘ + V", "Plakken"], ["Option + ⌘ + V", "Een gekopieerd bestand hierheen verplaatsen (Finder)"], ["⌘ + Z", "Ongedaan maken"]],
  intro: "Kopiëren en plakken werkt in bijna elk programma op dezelfde manier: voor tekst, afbeeldingen en zelfs bestanden.",
  goals: [
   "Ik kan tekst kopiëren, knippen en plakken, ook van het ene programma naar het andere.",
   "Ik kan een bestand kopiëren en verplaatsen in de Finder.",
   "Ik ken het verschil tussen kopiëren en verplaatsen.",
   "Ik kan een handeling ongedaan maken."],
  theory: `
<h2>1. Het klembord</h2>
<p>Wat je kopieert of knipt, gaat naar het <span class="hl">klembord</span>: een onzichtbaar geheugen van je Mac. Daar blijft het tot je iets anders kopieert. Je kan het dus zo vaak plakken als je wil, ook in een ander programma.</p>

<h2>2. Tekst</h2>
<table class="info"><tr><th>Handeling</th><th>Wat gebeurt er?</th><th>Sneltoets</th></tr>
<tr><td><b>Kopiëren</b></td><td>De tekst blijft staan, een kopie gaat naar het klembord.</td><td><kbd>⌘</kbd> + <kbd>C</kbd></td></tr>
<tr><td><b>Knippen</b></td><td>De tekst verdwijnt en gaat naar het klembord.</td><td><kbd>⌘</kbd> + <kbd>X</kbd></td></tr>
<tr><td><b>Plakken</b></td><td>Wat op het klembord staat, komt op de plaats van je cursor.</td><td><kbd>⌘</kbd> + <kbd>V</kbd></td></tr>
<tr><td><b>Ongedaan maken</b></td><td>Je laatste handeling wordt teruggedraaid.</td><td><kbd>⌘</kbd> + <kbd>Z</kbd></td></tr></table>
<p>Je kan ook met een rechtermuisklik werken: <b>Kopieer</b>, <b>Knip</b> en <b>Plak</b> staan in het contextmenu.</p>

<h2>3. Bestanden in de Finder</h2>
<table class="info"><tr><th>Wat wil je?</th><th>Hoe?</th></tr>
<tr><td>Een bestand <b>kopiëren</b> naar een andere map (het origineel blijft staan)</td><td>Selecteer het bestand, <kbd>⌘</kbd> + <kbd>C</kbd>, open de andere map, <kbd>⌘</kbd> + <kbd>V</kbd>.</td></tr>
<tr><td>Een bestand <b>verplaatsen</b> (het verdwijnt op de oude plaats)</td><td>Selecteer het bestand, <kbd>⌘</kbd> + <kbd>C</kbd>, open de andere map, <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>V</kbd>. Of sleep het bestand naar de andere map.</td></tr></table>
<div class="tip"><b>Let op:</b> knippen met <kbd>⌘</kbd> + <kbd>X</kbd> werkt in de Finder <b>niet</b> voor bestanden. Verplaatsen doe je daar met <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>V</kbd> of door te slepen.</div>
<div class="tip"><b>Ter info:</b> sleep je een bestand naar een USB-stick, dan wordt het gekopieerd in plaats van verplaatst.</div>`,
  quiz: [
   { t: "mc", q: "Je hebt een zin gekopieerd. Hoe vaak kan je ze plakken?", o: ["Zo vaak je wil, tot je iets anders kopieert", "Eén keer", "Twee keer", "Alleen in hetzelfde programma"], a: 0, e: "Wat op het klembord staat, blijft er tot je iets anders kopieert." },
   { t: "mc", q: "Je wil een bestand van Downloads naar je map ICT verplaatsen met sneltoetsen. Wat doe je?", o: ["⌘ + C, naar de map ICT gaan, Option + ⌘ + V", "⌘ + X en ⌘ + V", "⌘ + C en ⌘ + V", "⌘ + Z"], a: 0, e: "In de Finder verplaats je met ⌘ + C en daarna Option + ⌘ + V. Knippen werkt daar niet voor bestanden." },
   { t: "tf", q: "Met ⌘ + C en ⌘ + V in de Finder blijft het origineel op zijn oude plaats staan.", a: true, e: "Juist: zo kopieer je het bestand. Er staan er dan twee." },
   { t: "vul", q: "Het onzichtbare geheugen waar gekopieerde tekst naartoe gaat, heet het …", a: ["klembord"], e: "Wat je kopieert of knipt, komt op het klembord." },
   { t: "uitleg", q: "Leg het verschil uit tussen een bestand kopiëren en een bestand verplaatsen.",
     kern: [{ t: "Bij kopiëren blijft het origineel staan.", w: ["blijft", "origineel", "staan", "twee", "kopie"] },
            { t: "Bij verplaatsen verdwijnt het op de oude plaats.", w: ["verdwijnt", "weg", "oude plaats", "niet meer", "verhuist"] },
            { t: "Met de juiste sneltoetsen of slepen.", w: ["⌘", "option", "sleep", "slepen", "c", "v"] }],
     model: "Kopieer je een bestand (⌘ + C en ⌘ + V), dan blijft het origineel staan en heb je er twee. Verplaats je het (⌘ + C en Option + ⌘ + V, of slepen), dan verdwijnt het op de oude plaats en staat het alleen nog in de nieuwe map." }
  ],
  exercises: [
   { title: "Oefening Kopiëren of verplaatsen",
     task: ["Werk verder in je map School van hoofdstuk 4.", "Maak met <b>Shift + ⌘ + 4</b> twee schermafbeeldingen van iets naar keuze. Ze komen op je bureaublad.", "<b>Kopieer</b> de eerste schermafbeelding naar de map ICT. Ze blijft dus ook op je bureaublad staan.", "<b>Verplaats</b> de tweede schermafbeelding naar de map ORAD. Ze verdwijnt van je bureaublad.", "Kopieer de titel van deze oefening hierboven en plak hem in een nieuw Pages- of Word-document. Bewaar het in de map Talen als <b>Klembord_voornaam_naam</b>.", "Open de map School in de kolomweergave, met de map ICT geselecteerd. Maak een schermafbeelding van het Finder-venster."],
     start: null, startNote: "Je werkt verder in je eigen mappen van hoofdstuk 4.", example: null,
     submit: "Dien je <b>schermafbeelding van de Finder</b> in via de <b>uploadzone in Smartschool</b>." }
  ] },

/* ================= HOOFDSTUK 6 ================= */
{ id: "m6", title: "6. Downloaden, bewaren en indienen",
  intro: "Een startbestand downloaden, eraan werken, het op de juiste plaats bewaren en daarna indienen: zo gaat het bij bijna elke oefening.",
  goals: [
   "Ik weet waar een gedownload bestand terechtkomt.",
   "Ik kan een gedownload bestand naar de juiste map verplaatsen en het een andere naam geven.",
   "Ik kan een bestand bewaren in de juiste map met ‘Bewaar als’.",
   "Ik kan een bestand indienen in de uploadzone van Smartschool."],
  theory: `
<h2>1. Downloaden</h2>
<p>Klik je op een downloadknop, dan komt het bestand in de map <b>Downloads</b>. Je opent die map via de zijbalk van de Finder of met <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>L</kbd>. In Safari zie je je downloads ook rechtsboven, achter het pijltje.</p>
${SHOT("M9", "het downloadoverzicht van Safari rechtsboven met een gedownload bestand")}
<div class="tip"><b>Belangrijk:</b> laat een startbestand niet in Downloads staan. Verplaats het eerst naar de juiste map (bv. School → ICT) voor je begint te werken. Anders werk je verder in Downloads en vind je je bestand later niet terug.</div>

<h2>2. De vaste werkwijze</h2>
<ol class="howto">
<li><b>Download</b> het startbestand.</li>
<li><b>Verplaats</b> het naar de juiste map en geef het de juiste naam (Oefening_voornaam_naam).</li>
<li><b>Open</b> het bestand met een dubbelklik en maak de oefening.</li>
<li><b>Bewaar</b> regelmatig met <kbd>⌘</kbd> + <kbd>S</kbd>.</li>
<li><b>Dien in</b> via de uploadzone in Smartschool.</li>
</ol>

<h2>3. Bewaren als</h2>
<p>Maak je een nieuw document, dan vraagt het programma de eerste keer waar je het wil bewaren. Kijk goed naar twee vakken:</p>
${SHOT("M10", "het venster Bewaar als met de vakken Bewaar als (naam) en Locatie (map)")}
<ul><li><b>Bewaar als:</b> de naam van je bestand.</li><li><b>Locatie:</b> de map. Klik op het pijltje ernaast om een andere map te kiezen.</li></ul>

<h2>4. Indienen in Smartschool</h2>
${SHOT("M11", "de uploadzone in Smartschool met de knop om een bestand toe te voegen")}
<ol class="howto">
<li>Open de opdracht in Smartschool en ga naar de uploadzone.</li>
<li>Sleep je bestand uit de Finder naar de uploadzone, of klik op de knop om een bestand te kiezen.</li>
<li>Controleer de naam en de extensie: is het het juiste bestand (bv. .pdf of .pages)?</li>
<li>Bevestig het indienen.</li>
</ol>`,
  quiz: [
   { t: "mc", q: "Waar komt een gedownload bestand standaard terecht?", o: ["In de map Downloads", "Op het bureaublad", "In Documenten", "In de prullenmand"], a: 0, e: "Downloads gaan naar de map Downloads." },
   { t: "volgorde", q: "Zet de vaste werkwijze voor een oefening met een startbestand in de juiste volgorde.", items: ["Download het startbestand.", "Verplaats het naar de juiste map en geef het de juiste naam.", "Open het en maak de oefening.", "Bewaar met ⌘ + S.", "Dien in via de uploadzone."], e: "Eerst downloaden en op de juiste plaats zetten, dan pas werken." },
   { t: "mc", q: "Waarom laat je een startbestand best niet in Downloads staan?", o: ["Je vindt het later moeilijk terug tussen alle andere downloads", "Het wordt na een uur gewist", "Je kan het daar niet openen", "Smartschool aanvaardt het dan niet"], a: 0, e: "In Downloads komt alles terecht. In je eigen mappen vind je je werk terug." },
   { t: "mc", q: "In het venster Bewaar als: waar kies je de map?", o: ["Bij Locatie", "Bij Bewaar als", "Bij Tags", "Bij Formaat"], a: 0, e: "Bewaar als is de naam, Locatie is de map." }
  ],
  exercises: [
   { title: "Oefening Download en dien in",
     task: ["Download deze <a href=\"voorbeelden/pages/tosti.pdf\" download=\"Oefenbestand.pdf\"><b>oefenbestand-pdf</b></a>.", "Zoek het bestand in Downloads met Option + ⌘ + L.", "Verplaats het naar je map School → ICT.", "Geef het de naam <b>Download_voornaam_naam.pdf</b>.", "Bekijk het met Snel bekijken (spatiebalk).", "Dien het in via de uploadzone."],
     start: null, startNote: "Het bestand download je in stap 1.", example: null,
     submit: "Dien de <b>pdf</b> in via de <b>uploadzone in Smartschool</b>." }
  ] },

/* ================= HOOFDSTUK 7 ================= */
{ id: "m7", title: "7. Je Apple Account en synchronisatie",
  intro: "Met je Apple Account meld je je aan bij Apple. Daardoor kan je werk tussen toestellen gesynchroniseerd worden via iCloud.",
  goals: [
   "Ik kan uitleggen wat een Apple Account is.",
   "Ik kan uitleggen wat synchronisatie is, met een voorbeeld.",
   "Ik weet wat iCloud en iCloud Drive zijn.",
   "Ik ken de voordelen en de risico's van synchronisatie.",
   "Ik kan mijn Mac vergrendelen als ik wegga."],
  keys: [["Control + ⌘ + Q", "Je Mac vergrendelen"]],
  theory: `
<h2>1. Wat is een Apple Account?</h2>
<p>Je <span class="hl">Apple Account</span> (vroeger: Apple ID) is je persoonlijke account bij Apple: een e-mailadres en een wachtwoord. Met dat ene account meld je je aan op je Mac, iPhone en iPad, in de App Store, op iCloud.com (bv. Pages online) en in de diensten van Apple.</p>
${SHOT("M12", "Systeeminstellingen met bovenaan in de zijbalk de naam van het Apple Account, opengeklikt")}
<div class="tip"><b>Op school:</b> op schoolcomputers ben je soms aangemeld met een account van de school, of helemaal niet. Je leerkracht zegt welk account je gebruikt. Geef je wachtwoord nooit aan iemand anders.</div>

<h2>2. Wat is synchronisatie?</h2>
<p><span class="hl">Synchroniseren</span> betekent: ervoor zorgen dat dezelfde gegevens overal gelijk zijn. Pas je iets aan op het ene toestel, dan verandert het automatisch ook op je andere toestellen die met hetzelfde account zijn aangemeld.</p>
<p>Voorbeeld: je maakt op je Mac een notitie in Notities. Even later open je Notities op je iPhone, en de notitie staat er al. Dat komt omdat beide toestellen met hetzelfde Apple Account zijn aangemeld en hun notities synchroniseren.</p>
${SHOT("M13", "een eenvoudig schema of de iCloud-instellingen: welke apps met iCloud synchroniseren")}

<h2>3. iCloud en iCloud Drive</h2>
<ul>
<li><b>iCloud</b> is de opslag van Apple op het internet ("in de cloud"). Synchronisatie gaat via iCloud.</li>
<li><b>iCloud Drive</b> is een map in de Finder. Bestanden die je daar bewaart, staan in iCloud en zie je op al je toestellen.</li>
<li>Je kan kiezen welke apps synchroniseren: <b>Systeeminstellingen → [je naam] → iCloud</b>.</li>
</ul>

<h2>4. Voordelen en risico's</h2>
<table class="info"><tr><th>Voordelen</th><th>Let op</th></tr>
<tr><td>Je werk staat op al je toestellen.</td><td>Verwijder je iets op één toestel, dan verdwijnt het <b>overal</b>.</td></tr>
<tr><td>Gaat je toestel kapot, dan ben je je bestanden niet kwijt.</td><td>Synchroniseren heeft <b>internet</b> nodig. Zonder internet zie je de laatste wijzigingen niet.</td></tr>
<tr><td>Je hoeft niets te mailen of op een USB-stick te zetten.</td><td>De gratis opslag is beperkt (5 GB). Is ze vol, dan synchroniseert er niets meer.</td></tr></table>

<h2>5. Je Mac vergrendelen</h2>
<p>Ga je even weg? Vergrendel je Mac met <kbd>Control</kbd> + <kbd>⌘</kbd> + <kbd>Q</kbd> (of Apple-menu → <b>Vergrendel scherm</b>). Zo kan niemand aan je account en je bestanden.</p>`,
  quiz: [
   { t: "uitleg", q: "Wat is synchronisatie? Leg uit en geef een voorbeeld.",
     kern: [{ t: "Dezelfde gegevens zijn overal gelijk.", w: ["gelijk", "hetzelfde", "dezelfde", "overal"] },
            { t: "Een aanpassing op het ene toestel verschijnt ook op het andere.", w: ["toestel", "iphone", "ipad", "mac", "ander", "automatisch"] },
            { t: "Via hetzelfde account of iCloud.", w: ["account", "icloud", "apple", "aangemeld", "internet", "cloud"] },
            { t: "Met een voorbeeld.", w: ["voorbeeld", "bijvoorbeeld", "notitie", "foto", "bestand", "agenda", "bv"] }],
     model: "Synchroniseren betekent dat dezelfde gegevens op al je toestellen gelijk blijven. Pas je iets aan op het ene toestel, dan verandert het automatisch ook op de andere toestellen die met hetzelfde Apple Account zijn aangemeld, via iCloud. Bijvoorbeeld: een notitie die je op je Mac maakt, staat even later ook op je iPhone." },
   { t: "uitleg", q: "Wat is een Apple Account en waarvoor gebruik je het?",
     kern: [{ t: "Je persoonlijke account bij Apple.", w: ["account", "persoonlijk", "apple id", "aanmeld", "inlog"] },
            { t: "Met een e-mailadres en wachtwoord.", w: ["e-mail", "mail", "wachtwoord"] },
            { t: "Voor je toestellen en diensten zoals iCloud of de App Store.", w: ["icloud", "app store", "toestel", "iphone", "mac", "dienst", "synchron"] }],
     model: "Een Apple Account is je persoonlijke account bij Apple, met een e-mailadres en een wachtwoord. Je meldt je ermee aan op je Mac, iPhone en iPad, in de App Store en bij iCloud, zodat je gegevens kunnen synchroniseren." },
   { t: "tf", q: "Verwijder je een bestand in iCloud Drive op je Mac, dan blijft het op je iPad gewoon staan.", a: false, e: "Bij synchronisatie verdwijnt het overal, want alle toestellen tonen dezelfde inhoud." },
   { t: "mc", q: "Wat heb je nodig om te synchroniseren?", o: ["Internet en op elk toestel hetzelfde Apple Account", "Een USB-kabel", "Bluetooth", "Een printer"], a: 0, e: "Synchroniseren gaat via iCloud: dus via het internet en met hetzelfde account." },
   { t: "vul", q: "De opslag van Apple op het internet heet …", a: ["icloud"], e: "iCloud is de opslag van Apple in de cloud." },
   { t: "mc", q: "Je gaat even naar het toilet tijdens de les. Wat doe je met je Mac?", o: ["Vergrendelen met Control + ⌘ + Q", "Niets", "Alle programma's stoppen", "Uitzetten"], a: 0, e: "Vergrendelen: snel, en niemand kan aan je account." }
  ],
  exercises: [] },

/* ================= HOOFDSTUK 8 ================= */
{ id: "m8", title: "8. Het toetsenbord en speciale tekens",
  intro: "Op een Belgisch Mac-toetsenbord (AZERTY) zitten sommige tekens goed verstopt. Die heb je nodig voor e-mailadressen, bedragen en Python.",
  goals: [
   "Ik ken de toetsen ⌘, Option, Control en Shift.",
   "Ik kan letters met accenten typen door een toets ingedrukt te houden.",
   "Ik kan speciale tekens typen zoals @, €, [ ], { } en #."],
  theory: `
<h2>1. De speciale toetsen</h2>
<table class="info"><tr><th>Toets</th><th>Symbool</th><th>Waarvoor?</th></tr>
<tr><td>Command</td><td>⌘</td><td>De meeste sneltoetsen (kopiëren, bewaren …).</td></tr>
<tr><td>Option (alt)</td><td>⌥</td><td>Extra tekens en extra opties.</td></tr>
<tr><td>Control</td><td>⌃</td><td>Rechtermuisklik met Control + klik.</td></tr>
<tr><td>Shift</td><td>⇧</td><td>Hoofdletters en het bovenste teken op een toets.</td></tr></table>
${SHOT("M14", "het toetsenbord van een iMac of MacBook met de toetsen ⌘, Option, Control en Shift aangeduid")}

<h2>2. Accenten</h2>
<p>Houd de letter ingedrukt (bv. <b>e</b>). Er verschijnt een klein menu met alle varianten: é, è, ê, ë … Typ het cijfer onder de juiste letter of klik erop.</p>
${SHOT("M15", "het menuutje met varianten dat verschijnt als je de e ingedrukt houdt")}
<p>De é, è, à en ç staan ook gewoon op de cijferrij van je AZERTY-toetsenbord.</p>

<h2>3. Speciale tekens</h2>
<table class="info"><tr><th>Teken</th><th>Waarvoor?</th><th>Hoe typ je het?</th></tr>
<tr><td>@</td><td>E-mailadres</td><td>De toets links van de 1</td></tr>
<tr><td>#</td><td>Commentaar in Python</td><td><kbd>Shift</kbd> + de toets links van de 1</td></tr>
<tr><td>€</td><td>Bedragen</td><td><kbd>Option</kbd> + <kbd>$</kbd></td></tr>
<tr><td>[ ]</td><td>Lijsten in Python</td><td><kbd>Option</kbd> + <kbd>Shift</kbd> + <kbd>(</kbd> en <kbd>)</kbd></td></tr>
<tr><td>{ }</td><td>F-strings en dictionaries in Python</td><td><kbd>Option</kbd> + <kbd>(</kbd> en <kbd>)</kbd></td></tr>
<tr><td>|</td><td>Sluisteken</td><td><kbd>Option</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd></td></tr></table>
<div class="tip"><b>Tip:</b> vind je een teken niet? Kies in de menubalk <b>Wijzig → Emoji's en symbolen</b> en zoek het teken op naam.</div>`,
  quiz: [
   { t: "mc", q: "Hoe typ je ë?", o: ["Houd de e ingedrukt en kies ë", "Druk op ⌘ + e", "Typ e en dan een dubbele punt", "Dat kan niet op een Mac"], a: 0, e: "Houd de letter ingedrukt: er verschijnt een menuutje met alle varianten." },
   { t: "match", q: "Koppel elk teken aan waarvoor je het vaak gebruikt.", p: [["@", "E-mailadres"], ["#", "Commentaar in Python"], ["€", "Bedragen"], ["[ ]", "Lijsten in Python"]], e: "Bekijk de tabel met speciale tekens." },
   { t: "mc", q: "Met welk symbool wordt de Option-toets aangeduid?", o: ["⌥", "⌘", "⌃", "⇧"], a: 0, e: "⌥ = Option, ⌘ = Command, ⌃ = Control, ⇧ = Shift." },
   { t: "mc", q: "Je vindt een teken niet op je toetsenbord. Wat kan je doen?", o: ["Wijzig → Emoji's en symbolen en het teken opzoeken", "Een ander toetsenbord kopen", "⌘ + F", "Een schermafbeelding maken"], a: 0, e: "In Emoji's en symbolen kan je elk teken opzoeken." }
  ],
  exercises: [
   { title: "Oefening Speciale tekens",
     task: ["Open een nieuw, leeg document in Pages of Word.", "Typ de tekst hieronder precies over. Kopiëren en plakken mag niet!", "Bewaar het in je map School → ICT als <b>Tekens_voornaam_naam</b>."],
     start: null, startNote: `Typ deze tekst over:<div class="overtyp"><p>Mijn e-mailadres is voornaam.naam@sjsp.be.</p>
<p>Een ticket voor de film kost € 12,50 en een café-crème € 3,20.</p>
<p>Zoë en Inès gaan naar de Kerstmarkt in Brugge.</p>
<p># Dit is commentaar in Python</p>
<p>punten = [12, 15, 18]</p>
<p>print(f"Je hebt {punten[0]} op 20.")</p></div>`, example: null }
  ] },

/* ================= HOOFDSTUK 9 ================= */
{ id: "m9", title: "9. Belangrijke instellingen",
  intro: "In Systeeminstellingen pas je je Mac aan. Op een schoolcomputer mag je niet alles veranderen: sommige instellingen zijn vergrendeld door de school.",
  goals: [
   "Ik kan Systeeminstellingen openen en een instelling zoeken.",
   "Ik kan de instellingen van de muis en de trackpad aanpassen.",
   "Ik kan het geluid en de helderheid aanpassen.",
   "Ik kan nakijken of mijn toetsenbord op AZERTY staat."],
  theory: `
<h2>1. Systeeminstellingen openen</h2>
<p>Klik op het <b>Apple-menu</b> → <b>Systeeminstellingen</b>. Links staat een zijbalk met alle onderdelen. Bovenaan de zijbalk kan je zoeken: typ bv. "trackpad".</p>
${SHOT("M16", "Systeeminstellingen met de zijbalk en het zoekveld bovenaan")}
<div class="tip"><b>Op school:</b> zie je een slotje of is een knop grijs? Dan mag die instelling niet aangepast worden. Dat is normaal.</div>

<h2>2. Muis en trackpad</h2>
<ul>
<li><b>Trackpad:</b> zet <b>Tik om te klikken</b> aan of uit. Kies hoe je een rechtermuisklik geeft. Bij <b>Scrollen en zoomen</b> kies je de richting van het scrollen.</li>
<li><b>Muis:</b> zet de <b>rechtermuisklik</b> aan (Secundaire klik → Klik aan rechterkant) en pas de snelheid aan.</li>
</ul>
<p>Bij elke instelling speelt een filmpje dat het gebaar toont.</p>

<h2>3. Geluid en helderheid</h2>
<p>Het snelst gaat het via het <b>Bedieningspaneel</b> rechtsboven: schuif het geluid of de helderheid. Op een MacBook kan het ook met de toetsen bovenaan het toetsenbord.</p>

<h2>4. Typt je toetsenbord plots verkeerde letters?</h2>
<p>Typ je een a en verschijnt er een q? Dan staat je toetsenbord waarschijnlijk op <b>QWERTY</b> in plaats van <b>AZERTY</b>. Rechtsboven in de menubalk zie je een vlaggetje of een afkorting: dat is de <b>invoerbron</b>. Klik erop en kies <b>Belgisch</b>.</p>
${SHOT("M17", "het menu van de invoerbron rechtsboven in de menubalk met Belgisch aangevinkt")}`,
  quiz: [
   { t: "mc", q: "Je typt een a, maar er verschijnt een q. Wat is er waarschijnlijk aan de hand?", o: ["Je invoerbron staat op QWERTY in plaats van AZERTY", "Je toetsenbord is kapot", "Caps Lock staat aan", "Je moet de Mac herstarten"], a: 0, e: "Kies rechtsboven bij de invoerbron opnieuw Belgisch." },
   { t: "mc", q: "Een knop in Systeeminstellingen is grijs en je kan er niet op klikken. Wat betekent dat op school?", o: ["De school heeft die instelling vergrendeld", "Je Mac is kapot", "Je moet internet hebben", "Je moet de Mac herstarten"], a: 0, e: "Op schoolcomputers zijn sommige instellingen vergrendeld. Dat is normaal." },
   { t: "mc", q: "Waar zet je Tik om te klikken aan?", o: ["Systeeminstellingen → Trackpad", "Systeeminstellingen → Geluid", "Finder → Instellingen", "Bedieningspaneel → Wifi"], a: 0, e: "Alle gebaren en het tikken stel je in bij Trackpad." },
   { t: "tf", q: "In Systeeminstellingen kan je bovenaan de zijbalk zoeken naar een instelling.", a: true, e: "Juist: typ bv. ‘trackpad’ of ‘geluid’." }
  ],
  exercises: [
   { title: "Instellingen verkennen", klas: true,
     task: ["Open Systeeminstellingen via het Apple-menu.", "Zoek met het zoekveld de instellingen van de <b>trackpad</b> (MacBook) of de <b>muis</b> (iMac).", "Bekijk de filmpjes van drie gebaren en probeer ze uit.", "Zet de helderheid via het Bedieningspaneel wat lager en daarna terug hoger.", "Kijk rechtsboven in de menubalk na of je invoerbron op Belgisch staat."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS }
  ] },

/* ================= HOOFDSTUK 10 ================= */
{ id: "m10", title: "10. Safari: vlot op het internet",
  keys: [["⌘ + T", "Een nieuw tabblad openen"], ["⌘ + W", "Het tabblad sluiten"], ["Shift + ⌘ + T", "Het laatst gesloten tabblad terugzetten"], ["⌘ + L", "Naar de adresbalk"], ["⌘ + R", "De pagina vernieuwen"], ["Option + ⌘ + R", "De pagina helemaal opnieuw laden (nieuwste versie)"]],
  intro: "Met een paar sneltoetsen werk je veel sneller in Safari.",
  goals: [
   "Ik kan werken met tabbladen: openen, sluiten en terugzetten.",
   "Ik kan een pagina vernieuwen en helemaal opnieuw laden.",
   "Ik kan in- en uitzoomen op een webpagina."],
  theory: `
<h2>1. Tabbladen</h2>
<p>In één venster kan je meerdere webpagina's openen, elk in een eigen <span class="hl">tabblad</span>.</p>
<table class="info"><tr><th>Wat wil je?</th><th>Sneltoets</th></tr>
<tr><td>Nieuw tabblad</td><td><kbd>⌘</kbd> + <kbd>T</kbd></td></tr>
<tr><td>Tabblad sluiten</td><td><kbd>⌘</kbd> + <kbd>W</kbd></td></tr>
<tr><td>Per ongeluk gesloten? Terugzetten!</td><td><kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>T</kbd></td></tr>
<tr><td>Meteen een adres typen</td><td><kbd>⌘</kbd> + <kbd>L</kbd></td></tr></table>

<h2>2. Vernieuwen</h2>
<p>Met <kbd>⌘</kbd> + <kbd>R</kbd> vernieuw je de pagina. Zie je toch nog een oude versie (bv. van de oefensite)? Druk dan op <kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>R</kbd>: Safari laadt de pagina helemaal opnieuw.</p>

<h2>3. Zoomen</h2>
<p>Tekst te klein? <kbd>⌘</kbd> + <kbd>+</kbd> zoomt in, <kbd>⌘</kbd> + <kbd>-</kbd> zoomt uit. Op de trackpad kan je ook knijpen met twee vingers.</p>`,
  quiz: [
   { t: "mc", q: "Je hebt per ongeluk een tabblad gesloten. Hoe zet je het terug?", o: ["Shift + ⌘ + T", "⌘ + Z", "⌘ + T", "⌘ + R"], a: 0, e: "Shift + ⌘ + T zet het laatst gesloten tabblad terug." },
   { t: "mc", q: "De oefensite toont nog de oude versie van een oefening. Wat doe je?", o: ["Option + ⌘ + R", "⌘ + W", "⌘ + L", "Safari opnieuw installeren"], a: 0, e: "Option + ⌘ + R laadt de pagina helemaal opnieuw, met de nieuwste versie." },
   { t: "tf", q: "⌘ + W sluit in Safari alleen het tabblad waarin je bent.", a: true, e: "Juist. Met ⌘ + Q stop je Safari helemaal." }
  ],
  exercises: [
   { title: "Tabbladen-race", klas: true,
     task: ["Open Safari en open drie tabbladen met ⌘ + T: de oefensite, Smartschool en een website naar keuze.", "Spring naar de adresbalk met ⌘ + L en typ een nieuw adres.", "Sluit het tabblad met de website naar keuze en zet het terug met Shift + ⌘ + T.", "Zoom in en uit op de oefensite.", "Laad de oefensite helemaal opnieuw met Option + ⌘ + R."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS }
  ] }

 ] }]
});
}
