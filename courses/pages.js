/* Cursus Pages (ICT) — Tekstbewerking met Pages, 2e graad, schooljaar 26-27 */
{
const I = (n, alt, cls = "") => `<img class="shot ${cls}" src="img/pages/${n}.jpg" alt="${alt}" loading="lazy">`;
const V = (n, pages = 1) => ({ img: `voorbeelden/pages/${n}.jpg`, pdf: `voorbeelden/pages/${n}.pdf`, pages });
const S = n => `startbestanden/pages/${n}.pages`;
const UPLOAD = "Dien je bestand in via de <b>uploadzone in Smartschool</b>.";

window.COURSES.push({
 id: "pages", vak: "ICT", program: "Pages", title: "Pages", sub: "Tekstbewerking met Pages", color: "#e8772e", letter: "Pa",
 groups: [{ name: "", chapters: [

/* ================= HOOFDSTUK 1 ================= */
{ id: "h1", title: "1. Basishandelingen en tekenopmaak",
  keys: [["⌘ + B", "Vet"], ["⌘ + I", "Cursief"], ["⌘ + U", "Onderstreept"], ["⌘ + C", "Kopiëren"], ["⌘ + V", "Plakken"], ["Option + Shift + ⌘ + V", "Plakken zonder opmaak (stijl aanpassen)"], ["Option + ⌘ + C", "Alleen de opmaak kopiëren"], ["Option + ⌘ + V", "Opmaak plakken op andere tekst"]],
  intro: "Je leert de belangrijkste onderdelen van Pages kennen: openen, opslaan en tekst opmaken per teken.",
  goals: [
   "Ik kan Pages openen op mijn Mac en online via iCloud.com.",
   "Ik kan een nieuw document starten met een sjabloon.",
   "Ik kan mijn document een naam geven en een kopie downloaden.",
   "Ik kan het lettertype, de grootte en de kleur van tekst aanpassen.",
   "Ik kan tekst vet, cursief, onderstreept en doorgehaald zetten.",
   "Ik kan tekst markeren, hoofdletters wijzigen en subscript of superscript gebruiken.",
   "Ik kan tekst kopiëren en plakken, ook zonder opmaak, en opmaak kopiëren."],
  theory: `
<h2>1. Pages openen</h2>
<div class="twocol"><div>
<h3>Op je eigen Mac</h3>
<ul>
<li><b>Via de Finder:</b> open de map <b>Programma's</b> → dubbelklik op <b>Pages</b>.</li>
<li><b>Via het Dock:</b> klik op het Pages-pictogram (het oranje icoon met de pen).</li>
<li><b>Via Spotlight:</b> druk op <kbd>⌘</kbd> + <kbd>spatie</kbd>, typ <b>Pages</b> en druk op <kbd>Enter</kbd>.</li>
</ul></div>
<div>${I("pages-icoon", "Het oranje Pages-pictogram", "small")}</div></div>
<div class="tip"><b>Tip:</b> zet Pages vast in je Dock. Klik met de rechtermuisknop op het icoon en kies <b>Opties → Permanent in Dock</b>.</div>
<h3>Online</h3>
<p>Dit kan op elke computer (ook niet-Apple) en op je iPad.</p>
<ol class="howto"><li>Surf naar <b>iCloud.com</b>.</li><li>Klik op het Pages-pictogram.</li></ol>

<h2>2. Een nieuw document starten</h2>
<ol class="howto">
<li>Klik op <b>Nieuw document</b> (het oranje +-symbool). Het sjablonenvenster verschijnt.</li>
<li>Kies een categorie, bijvoorbeeld Eenvoudig, Verslagen of Brieven.</li>
<li>Voor een gewone witte pagina kies je bij <b>Eenvoudig</b> voor <b>Leeg</b> (of <b>Leeg liggend</b> voor een liggend blad).</li>
<li>Dubbelklik op het sjabloon. Je document gaat open.</li>
</ol>

<h2>3. Een document opslaan</h2>
<div class="twocol"><div>
<ul>
<li><b>Eerste keer opslaan:</b> klik bovenaan op de naam van je document (bv. <i>Leeg 3</i>) en typ een nieuwe naam. Het bestand staat automatisch in je iCloud-map Pages.</li>
<li><b>Een kopie downloaden:</b> klik op het symbool met de <b>3 bolletjes</b> en kies <b>Download een kopie…</b></li>
<li><b>Automatisch bewaren:</b> Pages bewaart je wijzigingen terwijl je werkt.</li>
</ul></div>
<div>${I("menu-download-kopie", "Menu met Download een kopie, Stuur een kopie en Druk af", "small")}</div></div>

<h2>4. Tekenopmaak</h2>
<p>Bij <span class="hl">tekenopmaak</span> pas je de opmaak per teken aan: één woord of zelfs één letter kan vet, cursief of in een andere kleur staan. Niet alle opmaak werkt per teken: de achtergrondkleur van een pagina geldt bijvoorbeeld voor het hele document.</p>
<p>Je vindt tekenopmaak in het <b>Opmaak-zijpaneel</b> rechts, onder het tabblad <b>Tekst</b>.</p>
<h3>Lettertype en tekengrootte</h3>
${I("lettertype", "Lettertype Times, Regulier, 12 pt")}
<ul>
<li><b>Lettertype:</b> kies bv. Helvetica, Arial, Times New Roman of SF Pro.</li>
<li><b>Tekengrootte:</b> in punten (pt). Typ een getal of gebruik de pijltjes. Grote tekst voor titels, kleinere voor de gewone tekst.</li>
</ul>
<h3>Tekenstijl</h3>
${I("tekenstijl-knoppen", "Knoppen vet, cursief, onderstreept en tekstkleur")}
<table class="info"><tr><th>Stijl</th><th>Wat doet het?</th><th>Sneltoets</th></tr>
<tr><td><b>Vet</b></td><td>Tekst dikker en opvallender</td><td><kbd>⌘</kbd> + <kbd>B</kbd></td></tr>
<tr><td><i>Cursief</i></td><td>Tekst schuin, voor een klemtoon of boektitels</td><td><kbd>⌘</kbd> + <kbd>I</kbd></td></tr>
<tr><td><u>Onderstreept</u></td><td>Lijn onder de tekst</td><td><kbd>⌘</kbd> + <kbd>U</kbd></td></tr>
<tr><td><s>Doorhalen</s></td><td>Lijn door de tekst: de tekst is geschrapt</td><td></td></tr></table>
<h3>Tekstkleur en markeren</h3>
<ul>
<li><b>Tekstkleur:</b> klik op het kleurvak onder de lettergrootte.</li>
<li><b>Markeren</b> (zoals met een markeerstift): klik op het meer-icoon (<b>3 bolletjes</b>) en kies een <b>Tekstachtergrond</b>.</li>
</ul>
<h3>Meer tekstopties</h3>
<div class="twocol"><div>
<p>Selecteer de tekst en klik op het meer-icoon (<b>3 bolletjes</b>):</p>
<ul>
<li><b>Hoofdletters:</b> zet tekst snel om naar hoofdletters of kleine letters, zonder opnieuw te typen.</li>
<li><b>Basislijn → Subscript</b> (X₂): lager dan de tekstlijn, bv. de 2 in H₂O.</li>
<li><b>Basislijn → Superscript</b> (X²): hoger dan de tekstlijn, bv. bij machten zoals 10².</li>
<li><b>Tekenafstand:</b> een hoger getal zet de letters verder uit elkaar, een negatief getal dichter bij elkaar.</li>
</ul></div>
<div>${I("meer-tekstopties", "Venster Meer tekstopties met tekenafstand, basislijn en hoofdletters", "small")}</div></div>

<h2>5. Kopiëren en plakken</h2>
<table class="info"><tr><th>Wat wil je?</th><th>Sneltoets</th></tr>
<tr><td>Kopiëren / plakken</td><td><kbd>⌘</kbd> + <kbd>C</kbd> / <kbd>⌘</kbd> + <kbd>V</kbd></td></tr>
<tr><td>Plakken <b>zonder opmaak</b> (bv. tekst van een website): de tekst neemt de stijl over van de plek waar je plakt</td><td><kbd>Option</kbd> + <kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>V</kbd></td></tr>
<tr><td><b>Alleen de opmaak</b> kopiëren</td><td><kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>C</kbd></td></tr>
<tr><td>Die opmaak plakken op andere tekst</td><td><kbd>Option</kbd> + <kbd>⌘</kbd> + <kbd>V</kbd></td></tr></table>
<p>Opmaak kopiëren kan ook via de menubalk: <b>Opmaak → Kopieer stijl</b> en <b>Opmaak → Plak stijl</b>.</p>`,
  quiz: [
   { t: "mc", q: "Met welke sneltoets maak je tekst vet?", o: ["⌘ + B", "⌘ + V", "⌘ + I", "⌘ + U"], a: 0, e: "B staat voor bold (vet). ⌘ + I is cursief en ⌘ + U is onderstreept." },
   { t: "match", q: "Koppel elke sneltoets aan wat hij doet.", p: [["⌘ + I", "Cursief"], ["⌘ + U", "Onderstreept"], ["⌘ + C", "Kopiëren"], ["⌘ + V", "Plakken"]], e: "Bekijk de tabellen bij Tekenstijl en Kopiëren en plakken." },
   { t: "mc", q: "Waar vind je de opties voor tekenopmaak?", o: ["In het Opmaak-zijpaneel, tabblad Tekst", "In het tabblad Document", "In het menu Weergave", "Onder de knop Media"], a: 0, e: "Tekenopmaak staat in het Opmaak-zijpaneel rechts, onder het tabblad Tekst." },
   { t: "tf", q: "Tekenopmaak geldt altijd voor de hele pagina.", a: false, e: "Tekenopmaak pas je per teken aan: je kan zelfs één letter vet zetten." },
   { t: "mc", q: "In H₂O moet de 2 lager staan dan de tekst. Wat gebruik je?", o: ["Subscript", "Superscript", "Tekenafstand", "Doorhalen"], a: 0, e: "Subscript zet tekst lager dan de tekstlijn. Superscript zet tekst hoger, zoals bij 10²." },
   { t: "mc", q: "Je kopieert tekst van een website. Hoe plak je die zodat ze de stijl van jouw document overneemt?", o: ["Option + Shift + ⌘ + V", "⌘ + V", "Option + ⌘ + C", "⌘ + P"], a: 0, e: "Option + Shift + ⌘ + V = Plak en pas stijl aan. Gewoon ⌘ + V neemt de opmaak van de website mee." },
   { t: "mc", q: "Hoe markeer je tekst zoals met een markeerstift?", o: ["Meer-icoon (3 bolletjes) → Tekstachtergrond", "Tekstkleur aanpassen", "Onderstreept aanzetten", "Tabblad Document → Achtergrond"], a: 0, e: "Markeren doe je via het meer-icoon in het Opmaak-zijpaneel: kies een Tekstachtergrond." },
   { t: "tf", q: "Met een negatieve tekenafstand komen de letters dichter bij elkaar.", a: true, e: "Juist. Een hoger getal zet ze verder uit elkaar, een negatief getal dichter bij elkaar." },
   { t: "tf", q: "In Pages online moet je je document zelf telkens opslaan, anders ben je je werk kwijt.", a: false, e: "Pages bewaart je wijzigingen automatisch terwijl je werkt." },
   { t: "mc", q: "Je heet Lena Peeters. Welke bestandsnaam is juist voor de oefening Sociale media?", o: ["Sociale_Media_Lena_Peeters", "Sociale Media Lena Peeters", "Lena_Peeters_Sociale_Media", "sociale_media"], a: 0, e: "De opdracht vraagt Sociale_Media_voornaam_naam: eerst de naam van de oefening, dan je voornaam en je naam, met liggende streepjes." }
  ],
  exercises: [
   { title: "Oefening Inleiding",
     task: ["Maak een nieuw, leeg bestand aan.", "Typ je naam en je klas in het document.", "Sla dit bestand op als <b>Inleiding_voornaam_naam</b>."],
     start: null, example: null },
   { title: "Oefening Sociale media",
     task: ["Download het startbestand <b>sociale_media</b>.", "Maak de titel “Sociale media” vet.", "Verander het lettertype van de titel.", "Maak de titel groter dan de rest van de tekst.", "Zet de woorden “sociale media” cursief in de hele tekst.", "Markeer de zin die begint met “Het is goed om te onthouden…” met een markeerkleur.", "Verander de kleur van het woord “vrienden” naar groen.", "Sla dit bestand op als <b>Sociale_Media_voornaam_naam</b>."],
     start: S("sociale_media"), example: V("sociale_media") },
   { title: "Oefening AS Adventure",
     task: ["Download het startbestand <b>as_adventure</b>.", "Laat de titel “A.S.Adventure” opvallen door een ander lettertype en een andere kleur te kiezen.", "Zet de titel groter (20 pt).", "De eerste alinea is de inleiding. Zet deze alinea cursief en 11 pt groot.", "Zet de ondertitel “Geschiedenis” groter, vet en onderlijnd (17 pt).", "Zet de ondertitel “Ayacucho” groter, vet en onderlijnd (17 pt).", "Zet de ondertitels “Geschiedenis” en “Ayacucho” in een ander lettertype.", "Markeer in het groen de zin “Ayacucho is het huismerk van A.S.Adventure”.", "Zoek “1% For the Planet-certificaat” en zet dit in een blauwe tekstkleur.", "Zoek het woord “missie”. Zet die volledige alinea in het vet en markeer ze geel.", "Sla dit bestand op als <b>ASAdventure_voornaam_naam</b>."],
     start: S("as_adventure"), example: V("as_adventure", 2) },
   { title: "Oefening Chemie en wiskunde", bonus: true,
     task: ["Maak een nieuw, leeg bestand aan.", "Typ de tekst uit het voorbeeld over of kopieer hem.", "Maak de titel vet en groter dan de rest van de tekst.", "Zet de cijfers in H₂O, CO₂ en O₂ in subscript.", "Zet de cijfers in 10² en 5³ in superscript.", "Zet de woorden “chemie” en “wiskunde” overal in de tekst cursief.", "Markeer de woorden “speciale notaties” met een markeerkleur.", "Verander de tekstkleur van het woord “wetenschap”.", "Sla dit bestand op als <b>Chemie_En_Wiskunde_voornaam_naam</b>."],
     start: null, example: V("chemie_en_wiskunde") },
   { title: "Oefening Recept", bonus: true,
     task: ["Maak een nieuw, leeg bestand aan.", "Zoek online een recept van je favoriete eten.", "Kopieer dit recept naar je pagina en geef het zelf een opmaak.", "Sla dit bestand op als <b>Recept_voornaam_naam</b>."],
     start: null, example: null }
  ] },

/* ================= HOOFDSTUK 2 ================= */
{ id: "h2", title: "2. Alinea-opmaak",
  keys: [["Shift + ⌘ + I", "Onzichtbare tekens tonen of verbergen"], ["Shift + Enter", "Zachte enter: nieuwe regel in dezelfde alinea"], ["⌘ + A", "Alles selecteren"]],
  intro: "Alinea-opmaak bepaalt hoe een volledig tekstblok eruitziet: uitlijning, inspringen, randen, afstand en kolommen.",
  goals: [
   "Ik kan het verschil uitleggen tussen tekenopmaak en alinea-opmaak.",
   "Ik kan onzichtbare tekens tonen en verbergen.",
   "Ik kan een harde enter en een zachte enter gebruiken.",
   "Ik kan tekst horizontaal en verticaal uitlijnen.",
   "Ik kan een alinea laten inspringen.",
   "Ik kan een rand en een achtergrondkleur rond een alinea zetten.",
   "Ik kan de regelafstand en de alinea-afstand instellen.",
   "Ik kan tekst in kolommen zetten."],
  theory: `
<h2>1. Alinea-opmaak of tekenopmaak?</h2>
<p>Alinea-opmaak geldt <span class="hl">altijd voor de hele alinea</span>. Je hoeft de tekst dus niet te selecteren: zet je cursor ergens in de alinea en pas de opmaak aan. Wil je meerdere alinea's tegelijk aanpassen? Selecteer ze dan, of selecteer alles met <kbd>⌘</kbd> + <kbd>A</kbd>.</p>
<p>Je vindt alle opties in het <b>Opmaak-zijpaneel</b> rechts, tabblad <b>Tekst</b>, onder de lettertype-instellingen. Sommige opties staan onder de subtab <b>Lay-out</b>.</p>
${I("tab-lay-out", "Subtabs Stijl, Lay-out en Meer", "small")}

<h2>2. Onzichtbare tekens weergeven</h2>
<p>Ga naar <b>Weergave → Toon onzichtbare tekens</b> of druk op <kbd>Shift</kbd> + <kbd>⌘</kbd> + <kbd>I</kbd>. Je ziet nu spaties (blauwe puntjes), enters en tabs. Zo zie je meteen waarom je tekst er soms raar uitziet.</p>
${I("toon-onzichtbare-tekens", "Menu-optie Toon onzichtbare tekens met sneltoets Shift Command I")}

<h2>3. Harde en zachte enter</h2>
<table class="info"><tr><th></th><th>Toets</th><th>Wat gebeurt er?</th><th>Teken</th></tr>
<tr><td><b>Harde enter</b></td><td><kbd>Enter</kbd></td><td>Je maakt een <b>nieuwe alinea</b>. De alinea-opmaak (bv. witruimte na) wordt toegepast.</td><td>¶</td></tr>
<tr><td><b>Zachte enter</b></td><td><kbd>Shift</kbd> + <kbd>Enter</kbd></td><td>Nieuwe regel, maar <b>dezelfde alinea</b>.</td><td>↵</td></tr></table>

<h2>4. Uitlijnen</h2>
<h3>Horizontaal</h3>
${I("uitlijnen-horizontaal", "Knoppen links, gecentreerd, rechts en uitvullen")}
<table class="info"><tr><th>Uitlijning</th><th>Wanneer?</th></tr>
<tr><td><b>Links</b></td><td>Begint links, rechterkant onregelmatig. Standaard in Pages.</td></tr>
<tr><td><b>Gecentreerd</b></td><td>In het midden. Voor titels, voorbladen of uitnodigingen.</td></tr>
<tr><td><b>Rechts</b></td><td>Eindigt rechts. Voor bv. datum, afzender of adres.</td></tr>
<tr><td><b>Uitvullen</b></td><td>Strak tegen beide marges, zoals in kranten en boeken.</td></tr></table>
<h3>Verticaal</h3>
${I("uitlijnen-verticaal", "Knoppen bovenaan, midden en onderaan uitlijnen")}
<p>Handig voor voorbladen, tekstvakken en tabellen: <b>bovenaan</b> (standaard), <b>midden</b> of <b>onderaan</b> in het tekstvak, de cel of de pagina.</p>

<h2>5. Inspringen</h2>
<div class="twocol"><div>
<p>Met de knoppen <b>inspringen vergroten/verkleinen</b> spring je in vaste sprongen.</p>
<p>Wil je het exact? Kies <b>Lay-out</b> en vul het aantal centimeter in:</p>
<ul>
<li><b>Eerste:</b> alleen de eerste regel springt in.</li>
<li><b>Links:</b> de alinea springt in vanaf de linkermarge.</li>
<li><b>Rechts:</b> de alinea springt in vanaf de rechtermarge.</li>
</ul></div>
<div>${I("inspringen-knoppen", "Knoppen inspringen verkleinen en vergroten", "small")}${I("inspringingen-cm", "Inspringingen Eerste, Links en Rechts in cm", "small")}</div></div>

<h2>6. Randen en achtergrond van een alinea</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Zet je cursor in de alinea (of selecteer meerdere alinea's).</li>
<li>Kies in het Opmaak-zijpaneel <b>Lay-out</b>.</li>
<li>Kies bij <b>Alinearanden</b> de randstijl, de kleur en de dikte.</li>
<li>Kies welke randen: boven, onder, links, rechts of alle randen (vierkant).</li>
</ol>
<ul>
<li><b>Randverschuiving:</b> de ruimte tussen de rand en de tekst.</li>
<li><b>Afgeronde hoeken:</b> de hoeken van de rand worden rond.</li>
<li><b>Alinea-achtergrond:</b> een kleur achter de hele alinea.</li>
</ul></div>
<div>${I("alinearanden", "Alinearanden met randstijl, kleur, dikte, randverschuiving en afgeronde hoeken", "small")}${I("alinea-achtergrond", "Alinea-achtergrond kiezen", "small")}</div></div>

<h2>7. Witruimte</h2>
<div class="twocol"><div>
<h3>Regelafstand</h3>
<p>De ruimte tussen de regels <b>binnen</b> een alinea. Veelgebruikt: <b>1,0</b> (enkel), <b>1,15</b> (prettig leesbaar) en <b>1,5</b> (anderhalf).</p>
<h3>Alinea-afstand</h3>
<p><b>Voor alinea</b> zet witruimte boven de alinea, <b>Na alinea</b> eronder.</p>
<div class="tip"><b>Tip:</b> gebruik <b>Na alinea</b> in plaats van meerdere keren op Enter te drukken. Zo blijft je lay-out overal gelijk.</div>
</div><div>${I("afstand", "Afstand: regels 1,2, voor alinea 0 pt, na alinea 8 pt", "small")}</div></div>

<h2>8. Kolommen</h2>
<div class="twocol"><div>
<p>Kolommen gebruik je in kranten, tijdschriften en nieuwsbrieven. De tekst loopt vanzelf door naar de volgende kolom.</p>
<ol class="howto">
<li>Selecteer de tekst (of klik in het document voor de hele pagina).</li>
<li>Ga naar het tabblad <b>Tekst</b> → subtab <b>Lay-out</b>.</li>
<li>Pas bij <b>Kolommen</b> het aantal aan met de pijltjes.</li>
</ol></div>
<div>${I("kolommen", "Instelling Kolommen met gelijke kolombreedte", "small")}</div></div>`,
  quiz: [
   { t: "tf", q: "Voor alinea-opmaak moet je eerst de hele alinea selecteren.", a: false, e: "Alinea-opmaak geldt altijd voor de hele alinea. Je cursor ergens in de alinea zetten volstaat." },
   { t: "mc", q: "Met welke sneltoets toon je onzichtbare tekens?", o: ["Shift + ⌘ + I", "⌘ + I", "Shift + ⌘ + O", "Option + ⌘ + I"], a: 0, e: "Shift + ⌘ + I toont of verbergt de onzichtbare tekens. ⌘ + I alleen zet tekst cursief." },
   { t: "mc", q: "Je wil naar een nieuwe regel zonder een nieuwe alinea te beginnen. Wat doe je?", o: ["Shift + Enter", "Enter", "Tab", "⌘ + Enter"], a: 0, e: "Shift + Enter is een zachte enter: nieuwe regel, maar dezelfde alinea." },
   { t: "mc", q: "Welk teken zie je bij een harde enter als de onzichtbare tekens aan staan?", o: ["¶", "↵", "Een blauw puntje", "→"], a: 0, e: "Een harde enter toont ¶. Een zachte enter toont ↵, een spatie een blauw puntje." },
   { t: "match", q: "Koppel elke uitlijning aan het voorbeeld waar ze past.", p: [["Links", "Gewone tekst (standaard)"], ["Gecentreerd", "Een titel of uitnodiging"], ["Rechts", "Datum of adres van de afzender"], ["Uitvullen", "Strakke kolommen zoals in een krant"]], e: "Bekijk de tabel bij Uitlijnen horizontaal." },
   { t: "mc", q: "Hoe maak je best ruimte tussen twee alinea's?", o: ["Na alinea instellen", "Meerdere keren op Enter drukken", "Regelafstand op 2 zetten", "Een zachte enter gebruiken"], a: 0, e: "Met Na alinea krijgt elke alinea precies dezelfde witruimte. Extra enters geven een slordige lay-out." },
   { t: "mc", q: "Welke regelafstand noemen we anderhalf?", o: ["1,5", "1,15", "1,0", "2,0"], a: 0, e: "1,0 is enkel, 1,15 is prettig leesbaar en 1,5 is anderhalf." },
   { t: "mc", q: "Bij inspringen ‘Eerste’ springt …", o: ["alleen de eerste regel in", "de hele alinea in vanaf links", "de hele alinea in vanaf rechts", "alleen de laatste regel in"], a: 0, e: "Eerste = alleen de allereerste regel van de alinea springt een stukje naar rechts." },
   { t: "tf", q: "Randverschuiving is de ruimte tussen de rand en de tekst.", a: true, e: "Juist. Hoe groter de randverschuiving, hoe meer ruimte tussen rand en tekst." },
   { t: "mc", q: "Waar stel je het aantal kolommen in?", o: ["Tabblad Tekst → Lay-out → Kolommen", "Tabblad Document → Papierformaat", "Menu Weergave → Kolommen", "Knop Tabel in de werkbalk"], a: 0, e: "Kolommen staan in het Opmaak-zijpaneel, tabblad Tekst, subtab Lay-out." }
  ],
  exercises: [
   { title: "Oefening Werelddierendag",
     task: ["Download het startbestand <b>werelddierendag</b>.", "Geef de titel (= de eerste zin) deze opmaak: horizontaal centreren; lettertype Noteworthy, 15 pt; een vierkante rand van 2 pt in een felle roze kleur; afgeronde hoeken en een randverschuiving van 10 pt; een lichtroze alinea-achtergrond.", "Geef de rest van de tekst deze opmaak: lettertype Noteworthy, 12 pt; de volledige tekst springt 2 cm in van links (ook de eerste regel); een rand enkel aan de linkerkant: stippellijn, hetzelfde roze, 5 pt dik.", "Sla dit bestand op als <b>Werelddierendag_voornaam_naam</b>."],
     start: S("werelddierendag"), example: V("werelddierendag") },
   { title: "Oefening Gezonde voeding",
     task: ["Download het startbestand <b>gezonde_voeding</b>.", "Zet overal de regelafstand op 1,15. Tip: met <kbd>⌘</kbd> + <kbd>A</kbd> selecteer je alles.", "Zet overal de alinea-afstand voor op 6 pt en na op 8 pt.", "Lijn de eerste alinea links uit en de tweede alinea uitgevuld.", "Geef de derde alinea een alineakleur naar keuze.", "Zet de eerste zin van elke alinea vet.", "Zet alle namen van voedingsmiddelen cursief.", "Voorzie zelf een titeltje bovenaan, geef het een leuke rand en centreer het.", "Laat de eerste alinea links 1 cm inspringen.", "Sla dit bestand op als <b>Gezonde_voeding_voornaam_naam</b>."],
     start: S("gezonde_voeding"), example: V("gezonde_voeding") },
   { title: "Oefening Heelal", bonus: true,
     task: ["Download het startbestand <b>heelal</b>.", "Stel de regelafstand van de volledige tekst in op 1,5.", "Zet overal de alinea-afstand na op 12 pt.", "Laat de eerste alinea 1,5 cm links én rechts inspringen.", "Verwijder alle lege regels tussen de alinea's: die zijn nu overbodig.", "Zet de eerste alinea cursief.", "Geef de eerste zin van de eerste alinea een andere tekstkleur.", "Geef de volledige tweede alinea een alineakleur.", "Sla dit bestand op als <b>Heelal_voornaam_naam</b>."],
     start: S("heelal"), example: V("heelal", 2) },
   { title: "Oefening Boeken", bonus: true,
     task: ["Download het startbestand <b>boeken</b>. Het heeft 3 pagina's: per boek de titel (vet), de auteur (cursief) en een omschrijving.", "Titels: kies zelf lettertype, grootte en kleur; zet een rand rond de titel en een alineakleur; centreer de titel met 10 pt alinea-afstand na.", "Auteurs: kies zelf lettertype, grootte en kleur en centreer de tekst.", "Omschrijvingen: kies zelf lettertype, grootte en kleur en zet de regelafstand op 1,5.", "Bij elk boek staat al een foto. Versleep ze zodat het mooi past bij jouw opmaak.", "Sla dit bestand op als <b>Boeken_voornaam_naam</b>."],
     start: S("boeken"), example: V("boeken", 3) }
  ] },

/* ================= HOOFDSTUK 3 ================= */
{ id: "h3", title: "3. Documentinstellingen",
  keys: [["⌘ + P", "Printen"]],
  intro: "Je stelt de pagina zelf in: papierformaat, staand of liggend en een achtergrondkleur. Daarna print je of exporteer je als pdf.",
  goals: [
   "Ik kan het papierformaat van mijn document kiezen.",
   "Ik kan een pagina staand of liggend zetten.",
   "Ik kan een pagina een achtergrondkleur geven.",
   "Ik kan een document printen.",
   "Ik kan een document exporteren als pdf."],
  theory: `
<h2>1. Het tabblad Document</h2>
<div class="twocol"><div>
<p>De pagina-opmaak regel je via het tabblad <b>Document</b> in het zijpaneel rechts.</p>
<h3>Papierformaat</h3>
<ul>
<li><b>A4</b> (21 cm × 29,7 cm): het standaardformaat voor brieven, verslagen en cursussen.</li>
<li><b>A3:</b> groter, voor posters of overzichtstabellen.</li>
<li><b>A5 / Envelop:</b> voor kleine boekjes, kaarten of enveloppen.</li>
</ul>
<h3>Paginarichting</h3>
<ul>
<li><b>Staand (portret):</b> hoger dan breed. Standaard voor brieven, rapporten en cursussen.</li>
<li><b>Liggend (landschap):</b> breder dan hoog. Handig voor brede tabellen, grafieken, presentaties of flyers.</li>
</ul></div>
<div>${I("document-papierformaat", "Tabblad Document met papierformaat A4 en paginarichting", "small")}</div></div>

<h2>2. Achtergrondkleur</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Open het tabblad <b>Document</b>.</li>
<li>Kies <b>Sectie</b>.</li>
<li>Ga naar <b>Achtergrond</b>.</li>
<li>Kies het type opvulling: een effen kleur, een kleurverloop of een afbeelding.</li>
</ol>
<div class="tip"><b>Let op:</b> kies je een donkere achtergrond? Maak je tekst dan wit of licht, anders kan niemand ze lezen.</div>
</div><div>${I("achtergrond", "Achtergrond met vulkleur", "small")}</div></div>

<h2>3. Printen en exporteren</h2>
<ul>
<li><b>Printen:</b> menubalk <b>Archief → Druk af…</b> of <kbd>⌘</kbd> + <kbd>P</kbd>.</li>
<li><b>Exporteren als pdf:</b> klik op de knop <b>Delen</b> en kies <b>Exporteer en verstuur…</b></li>
</ul>
${I("exporteer", "Knop Exporteer en verstuur", "small")}`,
  quiz: [
   { t: "mc", q: "In welk tabblad stel je de pagina-opmaak in?", o: ["Document", "Tekst", "Orden", "Stijl"], a: 0, e: "Papierformaat, paginarichting en achtergrond regel je in het tabblad Document." },
   { t: "mc", q: "Hoe groot is een A4-blad?", o: ["21 cm × 29,7 cm", "29,7 cm × 42 cm", "14,8 cm × 21 cm", "20 cm × 30 cm"], a: 0, e: "A4 is 21 × 29,7 cm. A3 is groter, A5 is de helft van A4." },
   { t: "match", q: "Koppel elk formaat of elke richting aan waar je het voor gebruikt.", p: [["A4", "Brieven en verslagen"], ["A3", "Posters"], ["A5", "Kleine boekjes en kaarten"], ["Liggend", "Brede tabellen en flyers"]], e: "Bekijk de uitleg bij Papierformaat en Paginarichting." },
   { t: "tf", q: "Een liggende pagina is hoger dan breed.", a: false, e: "Liggend is breder dan hoog. Staand is hoger dan breed." },
   { t: "mc", q: "Hoe geef je een pagina een achtergrondkleur?", o: ["Document → Sectie → Achtergrond", "Tekst → Tekstkleur", "Meer-icoon → Tekstachtergrond", "Lay-out → Alinea-achtergrond"], a: 0, e: "De achtergrond van de pagina zit bij Document → Sectie → Achtergrond. Tekstachtergrond en alinea-achtergrond kleuren alleen een stuk tekst." },
   { t: "tf", q: "Kies je een donkere achtergrond, dan zet je de tekst best in een lichte kleur.", a: true, e: "Juist, anders is er te weinig contrast en kan je de tekst niet lezen." },
   { t: "mc", q: "Met welke sneltoets print je?", o: ["⌘ + P", "⌘ + S", "⌘ + E", "⌘ + D"], a: 0, e: "⌘ + P (print) opent het afdrukvenster." },
   { t: "mc", q: "Hoe bewaar je je document als pdf?", o: ["Delen → Exporteer en verstuur…", "Archief → Druk af…", "De naam bovenaan aanpassen", "Download een kopie als Pages-bestand"], a: 0, e: "Via de knop Delen kies je Exporteer en verstuur… en daarna pdf." }
  ],
  exercises: [
   { title: "Synthese-oefening Coca-Cola",
     task: ["Download het startbestand <b>cocacola</b>.", "Documentinstellingen: formaat A4, paginarichting staand en een heel lichte achtergrondkleur voor de hele pagina (bv. heel lichtgrijs of een zachte pastelkleur).", "Hoofdtitel: vet, Verdana, 24 pt, donkere kleur; centreren en volledig in hoofdletters; alinea-afstand na 10 pt; vierkante rand van 3 pt met afgeronde hoeken in een kleur naar keuze; alinea-achtergrondkleur naar keuze.", "Eerste alinea onder de titel (= de inleiding): aan alle kanten 2 cm inspringen; cursief en gemarkeerd in een kleur naar keuze; regelafstand 2.", "De 4 subtitels: links uitlijnen, alinea-afstand na 8 pt en voor 6 pt; een rand enkel onder de titel, 2 pt dik, kleur naar keuze.", "Rest van de tekst: uitvullen en regelafstand 1,3.", "Speciale tekenopmaak: “19de eeuw” staat 2 keer in de tekst. Zet telkens alleen “de” in superscript (19<sup>de</sup>); zet in de scheikundige formules de cijfers in subscript (bv. CO₂ of H₂O); zet de tekst onder “Interessante Feitjes” in 2 kolommen.", "Sla dit bestand op als <b>Cocacola_voornaam_naam</b>."],
     start: S("cocacola"), example: V("cocacola", 3) }
  ] },

/* ================= HOOFDSTUK 4 ================= */
{ id: "h4", title: "4. Afbeeldingen",
  keys: [["⌘ + C", "Kopiëren (ook een afbeelding)"], ["⌘ + V", "Plakken (ook een afbeelding)"]],
  intro: "Met afbeeldingen ziet je document er aantrekkelijker uit. Je leert ze invoegen, de juiste grootte geven, bijsnijden en mooi plaatsen.",
  goals: [
   "Ik kan een afbeelding invoegen in mijn document.",
   "Ik kan een afbeelding selecteren en verplaatsen.",
   "Ik kan een afbeelding een exacte grootte geven zonder ze te vervormen.",
   "Ik kan een afbeelding bijsnijden met een masker.",
   "Ik kan de tekstomloop rond een afbeelding instellen.",
   "Ik kan een afbeelding opmaken met een stijl, rand, schaduw of doorzichtigheid."],
  theory: `
<h2>1. Een afbeelding invoegen</h2>
<div class="twocol"><div>
<ul>
<li><b>Knop Media</b> in de werkbalk bovenaan:
 <ul><li><b>Foto's:</b> foto's uit je Foto's-app. Sleep een foto naar je document of dubbelklik.</li>
 <li><b>Kies bestand:</b> zoek een bestand op je Mac (bv. in Downloads of op je Bureaublad) en klik op <b>Voeg in</b>.</li></ul></li>
<li><b>Slepen:</b> sleep een afbeelding vanuit de Finder of je Bureaublad naar de pagina.</li>
<li><b>Kopiëren en plakken:</b> <kbd>⌘</kbd> + <kbd>C</kbd> en <kbd>⌘</kbd> + <kbd>V</kbd>.</li>
</ul></div>
<div>${I("media-menu", "Menu Media met Kies foto of video en Kies bestand", "small")}</div></div>

<h2>2. Selecteren en verplaatsen</h2>
<ul>
<li><b>Selecteren:</b> klik één keer op de afbeelding. Er verschijnen <b>acht</b> kleine selectiegrepen op de hoeken en randen.</li>
<li><b>Verplaatsen:</b> klik op de afbeelding, houd de muisknop ingedrukt en sleep.</li>
</ul>
<div class="tip"><b>Let op:</b> hoe de afbeelding beweegt ten opzichte van je tekst, hangt af van de <b>tekstomloop</b> (zie verder).</div>

<h2>3. Grootte aanpassen</h2>
<div class="twocol"><div>
<p><b>Op het zicht:</b> sleep aan een hoekgreep. Pages behoudt de verhoudingen.</p>
<p><b>Exact in cm:</b></p>
<ol class="howto">
<li>Selecteer de afbeelding.</li>
<li>Kies in het Opmaak-zijpaneel het tabblad <b>Orden</b>.</li>
<li>Typ bij <b>Grootte</b> de breedte en de hoogte.</li>
<li>Vink <b>Handhaaf verhoudingen</b> aan, zodat je afbeelding niet uitgerekt wordt.</li>
</ol></div>
<div>${I("tab-orden", "Tabblad Orden", "small")}${I("grootte", "Grootte met breedte, hoogte en Handhaaf verhoudingen", "small")}</div></div>

<h2>4. Bijsnijden = een masker</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Dubbelklik op de afbeelding, of kies tabblad <b>Afbeelding</b> → <b>Wijzig masker</b>.</li>
<li>Sleep de zwarte grepen naar binnen om een deel te verbergen.</li>
<li>Met de schuifregelaar zoom je in op een detail.</li>
<li>Klik op <b>Gereed</b> of druk op <kbd>Enter</kbd>.</li>
</ol>
<div class="tip"><b>Tip:</b> een masker verbergt het stuk alleen maar. Er wordt niets gewist, dus je kan het altijd terug aanpassen.</div>
</div><div>${I("tab-afbeelding", "Tabblad Afbeelding", "small")}${I("wijzig-masker", "Knop Wijzig masker", "small")}${I("masker-schuif", "Schuifregelaar en knop Gereed", "small")}</div></div>

<h2>5. Tekstomloop</h2>
<div class="twocol"><div>
<p>Selecteer de afbeelding → tabblad <b>Orden</b> → <b>Tekstomloop</b>:</p>
<table class="info"><tr><th>Keuze</th><th>Wat doet de tekst?</th></tr>
<tr><td><b>Automatisch</b></td><td>Pages kiest zelf.</td></tr>
<tr><td><b>Rondom</b></td><td>Loopt aan alle kanten rond de afbeelding.</td></tr>
<tr><td><b>Erboven en eronder</b></td><td>Stopt boven de afbeelding en gaat eronder verder. Niets links of rechts.</td></tr>
<tr><td><b>Geen</b></td><td>Negeert de afbeelding. Je kan ze vrij voor of achter de tekst zetten.</td></tr></table>
</div><div>${I("tekstomloop", "Keuzes voor tekstomloop", "small")}</div></div>

<h2>6. Afbeeldingsstijl</h2>
<div class="twocol"><div>
<p>Selecteer de afbeelding → tabblad <b>Stijl</b>:</p>
<ul>
<li><b>Afbeeldingsstijlen:</b> kant-en-klare stijlen, zoals afgeronde hoeken, een kader of een schaduwrand.</li>
<li><b>Rand:</b> een lijn rond de foto. Kies dikte, lijnstijl en kleur.</li>
<li><b>Schaduw en Spiegeling:</b> een zwevend effect of een weerspiegeling onderaan.</li>
<li><b>Ondoorzichtigheid:</b> maak de afbeelding doorzichtig.</li>
</ul></div>
<div>${I("tab-stijl", "Tabblad Stijl", "small")}</div></div>`,
  quiz: [
   { t: "mc", q: "Met welke knop in de werkbalk voeg je een foto in?", o: ["Media", "Tabel", "Vorm", "Tekst"], a: 0, e: "Via de knop Media kies je een foto uit Foto's of een bestand van je Mac." },
   { t: "mc", q: "Hoeveel selectiegrepen verschijnen er als je een afbeelding selecteert?", o: ["8", "4", "2", "6"], a: 0, e: "Er verschijnen acht grepen: vier op de hoeken en vier op de randen." },
   { t: "mc", q: "Waar typ je de exacte breedte en hoogte van een afbeelding?", o: ["Tabblad Orden → Grootte", "Tabblad Stijl → Rand", "Tabblad Afbeelding → Wijzig masker", "Tabblad Document"], a: 0, e: "De exacte grootte staat in het tabblad Orden, onder Grootte." },
   { t: "mc", q: "Waarom vink je ‘Handhaaf verhoudingen’ aan?", o: ["Zodat de afbeelding niet vervormt", "Zodat de afbeelding scherper wordt", "Zodat de tekst rond de afbeelding loopt", "Zodat de afbeelding kleiner wordt als bestand"], a: 0, e: "Zo blijven breedte en hoogte in verhouding en wordt je foto niet uitgerekt." },
   { t: "mc", q: "Hoe heet bijsnijden in Pages?", o: ["Een masker", "Een kader", "Een spiegeling", "Een omloop"], a: 0, e: "In Pages snij je een afbeelding bij met Wijzig masker." },
   { t: "tf", q: "Als je een afbeelding bijsnijdt, is het verborgen stuk voorgoed weg.", a: false, e: "Een masker verbergt het stuk alleen. Je kan het masker altijd opnieuw aanpassen." },
   { t: "match", q: "Koppel elke tekstomloop aan wat de tekst doet.", p: [["Rondom", "Tekst aan alle kanten van de afbeelding"], ["Erboven en eronder", "Geen tekst links of rechts van de afbeelding"], ["Geen", "Tekst negeert de afbeelding"], ["Automatisch", "Pages kiest zelf"]], e: "Bekijk de tabel bij Tekstomloop." },
   { t: "mc", q: "Je wil een foto een beetje doorzichtig maken. Wat pas je aan?", o: ["Ondoorzichtigheid", "Spiegeling", "Tekstomloop", "Grootte"], a: 0, e: "Ondoorzichtigheid vind je in het tabblad Stijl. Een lagere waarde maakt de foto doorzichtiger." }
  ],
  exercises: [
   { title: "Oefening Weerwolven van Wakkerdam",
     task: ["Download het startbestand <b>Weerwolven</b>.", "Bekijk het voorbeeld en maak het zo goed mogelijk na.", "Alle afbeeldingen die je nodig hebt staan klaar in <b>Smartschool</b>.", "Sla dit bestand op als <b>Weerwolven_voornaam_naam</b>."],
     start: S("weerwolven"), example: V("weerwolven", 3) },
   { title: "Oefening Wereldwonderen",
     task: ["Download het startbestand <b>Wereldwonderen</b>. De tekst bevat 5 wereldwonderen, elk met een titel en een stukje tekst.", "Plaats op elke pagina 3 passende foto's: een vlag van het land rechtsboven, een foto van het wereldwonder en nog een andere foto van het wereldwonder.", "Zorg dat de foto's op de juiste pagina staan en er mooi uitzien naast de tekst.", "Gebruik afbeeldingsstijlen om je afbeeldingen op te maken.", "Zoek de afbeeldingen zelf online.", "Sla dit bestand op als <b>Wereldwonderen_voornaam_naam</b>."],
     start: S("wereldwonderen"), example: V("wereldwonderen", 5) },
   { title: "Oefening Poster", bonus: true,
     task: ["Maak een nieuw bestand <b>Poster_voornaam_naam</b>.", "Maak een poster over je favoriete muzikant, sporter of acteur.", "Zorg voor leuke foto's en een nette opmaak.", "Test ook de effecten eens uit, bv. een schaduw of een rand.", "Voorzie 3 kleine stukjes tekst over die persoon.", "Sla dit bestand op als <b>Poster_voornaam_naam</b>."],
     start: null, example: null }
  ] },

/* ================= HOOFDSTUK 5 ================= */
{ id: "h5", title: "5. Alineastijlen",
  intro: "Met stijlen zien alle titels en alinea's in een lang document er exact hetzelfde uit, en maakt Pages zelf een inhoudsopgave.",
  goals: [
   "Ik kan uitleggen waarom stijlen handig zijn.",
   "Ik weet welke stijl ik gebruik voor titel, ondertitel, koptekst 1, 2 en 3, hoofdtekst en bijschrift.",
   "Ik kan een stijl toepassen op een alinea.",
   "Ik kan een stijl aanpassen met de knop Werk bij.",
   "Ik kan een automatische inhoudsopgave invoegen."],
  theory: `
<h2>1. Wat zijn stijlen?</h2>
<p>In een lang document (een eindwerk, een verslag) moeten alle titels en alinea's er hetzelfde uitzien. In plaats van elke titel apart op te maken, gebruik je <span class="hl">alineastijlen</span>.</p>
<p>De 3 grote voordelen:</p>
<ol class="howto">
<li><b>Snelheid:</b> met één klik heeft een alinea de juiste opmaak.</li>
<li><b>Consistentie:</b> je hele document ziet er uniform en professioneel uit.</li>
<li><b>Automatische inhoudsopgave:</b> die kan Pages alleen maken als je de koptekststijlen gebruikt.</li>
</ol>

<h2>2. Welke stijl gebruik je?</h2>
<table class="info"><tr><th>Stijl</th><th>Waarvoor?</th><th>In inhoudsopgave?</th><th>Vaak gebruikte opmaak</th></tr>
<tr><td><b>Titel</b></td><td>Eén keer bovenaan de eerste pagina of op de cover</td><td>Nee</td><td>24–28 pt, vet, gecentreerd of links, accentkleur</td></tr>
<tr><td><b>Ondertitel</b></td><td>Korte toelichting direct onder de titel</td><td>Nee</td><td>14–16 pt, cursief, donkergrijs</td></tr>
<tr><td><b>Koptekst 1</b></td><td>Hoofdstukken</td><td>Ja</td><td>16–18 pt, vet, afstand voor 12 pt / na 6 pt</td></tr>
<tr><td><b>Koptekst 2</b></td><td>Paragrafen en deelonderwerpen</td><td>Ja</td><td>13–14 pt, vet, voor 8 pt / na 4 pt</td></tr>
<tr><td><b>Koptekst 3</b></td><td>Verdere opsplitsing</td><td>Ja</td><td>11–12 pt, vet, voor 8 pt / na 4 pt</td></tr>
<tr><td><b>Hoofdtekst</b></td><td>De gewone leestekst</td><td>Nee</td><td>Strak lettertype (Helvetica, Arial), 10,5–11 pt, regelafstand 1,15–1,2, uitvullen</td></tr>
<tr><td><b>Bijschrift</b></td><td>Uitleg of bron onder een foto of tabel</td><td>Nee</td><td>9–10 pt, cursief, grijs</td></tr></table>

<h2>3. Een stijl toepassen</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Klik ergens in de alinea of titel.</li>
<li>Ga in het Opmaak-zijpaneel naar het tabblad <b>Tekst</b>.</li>
<li>Klik bovenaan op het menu met de stijlnaam.</li>
<li>Kies de stijl, bv. Titel of Koptekst 1.</li>
</ol></div>
<div>${I("stijlmenu", "Stijlmenu met de stijl Hoofdtekst", "small")}</div></div>

<h2>4. Een stijl aanpassen</h2>
<p>Je verslag heeft 20 hoofdstuktitels en die moeten donkerblauw en groter.</p>
<ul>
<li><b>Fout:</b> elke titel één voor één aanpassen. Dat kost veel tijd en je vergeet er zeker een paar.</li>
<li><b>Goed:</b> je past één titel aan en klikt op <b>Werk bij</b>. Alle titels met die stijl veranderen mee.</li>
</ul>
<ol class="howto">
<li>Klik in een tekst die al een stijl heeft (bv. Koptekst 1).</li>
<li>Pas de opmaak aan: lettertype, kleur, grootte …</li>
<li>Achter de stijlnaam verschijnt een sterretje (*) en een knop <b>Werk bij</b>.</li>
<li>Klik op <b>Werk bij</b>.</li>
</ol>
<div class="tip"><b>Zie je de knop Werk bij niet?</b> Gebruik dan <b>Herdefinieer volgens selectie</b>.</div>

<h2>5. Inhoudsopgave (bonus)</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Zet je cursor waar de inhoudsopgave moet komen.</li>
<li>Kies in de menubalk <b>Voeg in → Inhoudsopgave → Document</b>.</li>
<li>Pages maakt de inhoudsopgave op basis van je koppen.</li>
</ol>
<p>In het zijpaneel verschijnt een tabblad <b>Inhoudsopgave</b>. Daar kies je welke koppen erin komen, bv. alleen Koptekst 1.</p>
<div class="tip"><b>Let op:</b> krijg je een melding dat er geen inhoudsopgave kan worden gemaakt? Dan hebben je tussentitels nog geen koptekststijl.</div>
</div><div>${I("voeg-in-inhoudsopgave", "Menu Voeg in met Inhoudsopgave", "small")}</div></div>`,
  quiz: [
   { t: "mc", q: "Welke van deze is géén voordeel van stijlen?", o: ["Je maakt minder spellingsfouten", "Je werkt sneller", "Je document ziet er overal hetzelfde uit", "Pages kan een automatische inhoudsopgave maken"], a: 0, e: "De drie voordelen zijn snelheid, consistentie en een automatische inhoudsopgave. Spelling controleren stijlen niet." },
   { t: "match", q: "Koppel elke stijl aan waarvoor je hem gebruikt.", p: [["Titel", "Eén keer bovenaan de eerste pagina"], ["Koptekst 1", "Hoofdstukken"], ["Koptekst 2", "Paragrafen"], ["Hoofdtekst", "De gewone leestekst"], ["Bijschrift", "Uitleg onder een foto"]], e: "Bekijk de tabel Welke stijl gebruik je?" },
   { t: "tf", q: "De stijl Titel verschijnt in de inhoudsopgave.", a: false, e: "Alleen de koptekststijlen (Koptekst 1, 2, 3) komen in de inhoudsopgave." },
   { t: "mc", q: "In de oefening Auto staat de kop “2.1 Ferrari F40”. Welke stijl krijgt die?", o: ["Koptekst 2", "Koptekst 1", "Koptekst 3", "Ondertitel"], a: 0, e: "2.1 is een paragraaf binnen hoofdstuk 2, dus Koptekst 2." },
   { t: "mc", q: "En “2.1.1 Het Motorblok”?", o: ["Koptekst 3", "Koptekst 2", "Hoofdtekst", "Bijschrift"], a: 0, e: "2.1.1 is een verdere opsplitsing, dus Koptekst 3." },
   { t: "mc", q: "Je hebt een titel met Koptekst 1 aangepast. Hoe laat je alle andere Koptekst 1-titels meeveranderen?", o: ["Klik op Werk bij", "Pas ze één voor één aan", "Druk op ⌘ + S", "Kopieer de stijl met Option + ⌘ + C"], a: 0, e: "Met Werk bij pas je de stijl zelf aan, en dan veranderen alle titels met die stijl mee." },
   { t: "mc", q: "Hoe voeg je een inhoudsopgave in?", o: ["Voeg in → Inhoudsopgave → Document", "Opmaak → Kopieer stijl", "Weergave → Toon inhoudsopgave", "Document → Sectie"], a: 0, e: "Via de menubalk: Voeg in → Inhoudsopgave → Document." },
   { t: "mc", q: "Pages meldt dat er geen inhoudsopgave kan worden gemaakt. Wat is het probleem?", o: ["Je tussentitels hebben geen koptekststijl", "Je document is te kort", "Je hebt geen titel", "Je document is niet opgeslagen"], a: 0, e: "De inhoudsopgave is gebaseerd op de koptekststijlen. Geef je tussentitels eerst Koptekst 1, 2 of 3." }
  ],
  exercises: [
   { title: "Oefening Auto",
     task: ["Download het startbestand <b>auto</b>.", "Gebruik het Opmaak-zijpaneel → tabblad Tekst → alineastijlen.", "Stap 1: geef “LEGENDES VAN DE WEG” de stijl <b>Titel</b> en de zin eronder de stijl <b>Ondertitel</b>.", "Stap 2: geef de 5 hoofdstukken de stijl <b>Koptekst 1</b>: Inleiding, Italiaanse Volbloeden, Duitse Precisie, Britse Elegantie en Conclusie.", "Stap 3: geef de deelonderwerpen en automodellen (1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 4.1) de stijl <b>Koptekst 2</b>.", "Stap 4: geef alle technische specificaties (2.1.1, 2.1.2, 2.2.1, 2.2.2, 3.1.1, 3.1.2, 3.2.1, 4.1.1) de stijl <b>Koptekst 3</b>.", "Sla dit bestand op als <b>auto_voornaam_naam</b>."],
     start: S("auto"), example: V("auto", 3) },
   { title: "Oefening GTA",
     task: ["Download het startbestand <b>GTA</b>.", "Verander de stijl <b>Titel</b> naar 24 pt.", "Verander de stijl <b>Ondertitel</b> naar 18 pt.", "Verander de stijl <b>Koptekst 1</b> naar 16 pt, alinea-afstand na 12 pt en voor 6 pt.", "Verander de stijl <b>Koptekst 2</b> naar 14 pt, alinea-afstand na 12 pt en voor 6 pt.", "Verander de stijl <b>Koptekst 3</b> naar 12 pt, alinea-afstand na 6 pt en voor 2 pt. Verwijder de rand onder deze stijl.", "Verander de stijl <b>Hoofdtekst</b> naar regelafstand 1,2 en uitvullen.", "Controleer of de opmaak overal in je document is aangepast. Zo ja, dan heb je de stijlen goed gebruikt!", "Sla dit bestand op als <b>GTA_voornaam_naam</b>."],
     start: S("gta"), example: V("gta", 8) },
   { title: "Uitbreiding oefening GTA", bonus: true,
     task: ["Werk verder op jouw GTA-bestand.", "Voorzie 4 afbeeldingen die bij de tekst passen. Zoek ze online, zet ze op een goede plaats en zorg voor een nette opmaak.", "Pas de stijlen <b>Titel</b> en <b>Ondertitel</b> aan naar iets wat je zelf kiest.", "Lees in de theorie hoe je een inhoudsopgave maakt.", "Voeg vooraan, na de ondertitel, een inhoudsopgave toe.", "Sla dit bestand op als <b>GTAuitbreiding_voornaam_naam</b>."],
     start: null, startNote: "Je werkt verder op je eigen GTA-bestand.", example: null }
  ] },

/* ================= HOOFDSTUK 6 ================= */
{ id: "h6", title: "6. Opsomming en nummering",
  keys: [["Tab", "Lijstpunt een niveau dieper zetten"], ["Shift + Tab", "Lijstpunt een niveau terugzetten"]],
  intro: "Je zet informatie overzichtelijk in een lijst: met bolletjes als de volgorde niet uitmaakt, met nummers als ze wel belangrijk is.",
  goals: [
   "Ik kan kiezen tussen een opsomming en een nummering.",
   "Ik kan van alinea's een lijst maken.",
   "Ik kan instellen hoe ver het opsommingsteken en de tekst inspringen.",
   "Ik kan subpunten maken met Tab en terugspringen met Shift + Tab."],
  theory: `
<h2>1. Opsomming of nummering?</h2>
<table class="info"><tr><th>Type lijst</th><th>Hoe ziet het eruit?</th><th>Wanneer?</th></tr>
<tr><td><b>Opsomming</b></td><td>Bolletjes, streepjes of symbolen</td><td>De volgorde maakt niet uit. Bv. boodschappenlijst, kenmerken, ingrediënten.</td></tr>
<tr><td><b>Nummering</b></td><td>Cijfers, letters of Romeinse cijfers</td><td>De volgorde is belangrijk. Bv. stappenplan, recept, rangschikking.</td></tr></table>
<div class="tip"><b>Vraag jezelf af:</b> verandert de betekenis als ik punt 2 en punt 3 van plaats wissel? <b>Ja</b> → nummering. <b>Nee</b> → opsomming.</div>

<h2>2. Een lijst maken</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Selecteer de alinea's die een lijst moeten worden.</li>
<li>Ga in het Opmaak-zijpaneel naar <b>Tekst → Opsommingstekens en lijsten</b>.</li>
<li>Kies het type, bv. Opsommingstekens, Nummering of Letters.</li>
</ol>
<ul>
<li><b>Inspringing opsommingsteken:</b> hoe ver het symbool of de letter van de linkermarge staat.</li>
<li><b>Inspringing tekst:</b> hoe ver de tekst van het symbool staat.</li>
</ul>
<p>Bij sommige types krijg je nog meer knoppen, zoals een kleur. Test dat zelf uit!</p>
</div><div>${I("opsommingstekens", "Instellingen Opsommingstekens en lijsten met inspringing", "small")}</div></div>

<h2>3. Niveaus</h2>
<div class="twocol"><div>
<p>Een lijst kan subpunten hebben, bv. een categorie met items eronder.</p>
<ul>
<li><b>Verder inspringen (subpunt):</b> druk op <kbd>Tab</kbd> of gebruik de knop inspringen.</li>
<li><b>Terugspringen:</b> druk op <kbd>Shift</kbd> + <kbd>Tab</kbd>.</li>
</ul></div>
<div>${I("inspringen-lijst", "Knoppen inspringen verkleinen en vergroten", "small")}</div></div>`,
  quiz: [
   { t: "match", q: "Opsomming of nummering? Koppel elke lijst.", p: [["Een boodschappenlijst", "Opsomming"], ["De stappen van een recept", "Nummering"], ["De kenmerken van een smartphone", "Opsomming"], ["Een top 10 van liedjes", "Nummering"]], e: "Verandert de betekenis als je twee punten van plaats wisselt? Dan is het een nummering." },
   { t: "tf", q: "Als de betekenis verandert wanneer je twee punten van plaats wisselt, gebruik je een nummering.", a: true, e: "Juist. Dan is de volgorde belangrijk, en dat toon je met nummers." },
   { t: "mc", q: "Hoe maak je van een lijstpunt een subpunt?", o: ["Druk op Tab", "Druk op Shift + Tab", "Druk op Enter", "Druk op Shift + Enter"], a: 0, e: "Tab laat het punt verder inspringen. Shift + Tab zet het terug." },
   { t: "mc", q: "Hoe zet je een subpunt terug op het hogere niveau?", o: ["Shift + Tab", "Tab", "⌘ + Z", "Option + Tab"], a: 0, e: "Shift + Tab springt een niveau terug." },
   { t: "mc", q: "Waar maak je een opsomming?", o: ["Tabblad Tekst → Opsommingstekens en lijsten", "Tabblad Document → Sectie", "Tabblad Orden", "Menu Voeg in → Tabel"], a: 0, e: "Opsommingstekens en lijsten vind je in het tabblad Tekst van het Opmaak-zijpaneel." },
   { t: "mc", q: "Wat regel je met ‘inspringing tekst’?", o: ["De afstand tussen het symbool en de tekst", "De afstand tussen het symbool en de marge", "De regelafstand van de lijst", "De grootte van het symbool"], a: 0, e: "Inspringing tekst = hoe ver de tekst van het symbool staat. Inspringing opsommingsteken = hoe ver het symbool van de marge staat." },
   { t: "mc", q: "In de bonusoefening Citytrip wordt het reisschema A, B, C … Wat voor lijst is dat?", o: ["Een geletterde nummering", "Een opsomming met bolletjes", "Een opsomming met streepjes", "Geen lijst, gewoon tekst"], a: 0, e: "Letters tonen een volgorde, dus het is een nummering met letters." }
  ],
  exercises: [
   { title: "Oefening Recept pannenkoeken",
     task: ["Download het startbestand <b>pannenkoeken</b>.", "Zet de ingrediënten in een <b>opsomming met bolletjes</b>: 250 g bloem, 500 ml melk, 2 eieren, 1 snufje zout, boter om te bakken.", "Zet het bereidingsproces in een <b>nummering</b> (1, 2, 3 …).", "Sla dit bestand op als <b>Pannenkoeken_voornaam_naam</b>."],
     start: S("pannenkoeken"), example: V("pannenkoeken") },
   { title: "Oefening Citytrip", bonus: true,
     task: ["Download het startbestand <b>citytrip</b>.", "Maak van het reisschema een geletterde nummering (A, B, C …) en gebruik <kbd>Tab</kbd> om de substappen op niveau 2 (1, 2, 3 …) te zetten.", "Maak van de paklijst een opsomming en gebruik <kbd>Tab</kbd> voor de subitems.", "Twijfel je? Bekijk het voorbeeld.", "Sla dit bestand op als <b>Citytrip_voornaam_naam</b>."],
     start: S("citytrip"), example: V("citytrip") }
  ] },

/* ================= HOOFDSTUK 7 ================= */
{ id: "h7", title: "7. Kop- en voettekst",
  intro: "Wat je in de kop- of voettekst zet, staat automatisch op elke pagina: een titel, je naam, een paginanummer …",
  goals: [
   "Ik kan uitleggen wat een koptekst en een voettekst is.",
   "Ik kan tekst in de kop- en voettekst zetten.",
   "Ik kan een automatisch paginanummer invoegen.",
   "Ik kan de kop- en voettekst verbergen op de eerste pagina."],
  theory: `
<h2>1. Wat is een kop- en voettekst?</h2>
<p>Een <b>koptekst</b> (bovenaan) en een <b>voettekst</b> (onderaan) zijn vaste zones buiten de gewone tekst. Wat je erin zet, staat <span class="hl">automatisch op elke pagina</span>.</p>
<table class="info"><tr><th></th><th>Waar?</th><th>Typische inhoud</th></tr>
<tr><td><b>Koptekst</b> (header)</td><td>Bovenaan elke pagina</td><td>Documenttitel, hoofdstuknaam, auteur, datum, klas</td></tr>
<tr><td><b>Voettekst</b> (footer)</td><td>Onderaan elke pagina</td><td>Paginanummer, schoolnaam, schooljaar, vak</td></tr></table>

<h2>2. Kop- en voettekst invullen</h2>
<ol class="howto">
<li>Beweeg je muis helemaal naar de boven- of onderkant van de pagina.</li>
<li>Er verschijnen <b>drie vakken</b>: links, midden en rechts.</li>
<li>Klik in een vak en typ je tekst.</li>
</ol>

<h2>3. Paginanummers</h2>
<p>Typ paginanummers <b>nooit</b> zelf. Pages doet dat automatisch:</p>
<ol class="howto">
<li>Klik in het kop- of voettekstvak waar het nummer moet komen.</li>
<li>Kies in het menu dat verschijnt <b>Voeg paginanummer in</b>, of een indeling zoals <i>1</i> of <i>1 van 5</i>.</li>
</ol>

<h2>4. Eerste pagina afwijkend (voorblad)</h2>
<div class="twocol"><div>
<p>Op een voorblad wil je meestal geen koptekst of paginanummer.</p>
<ol class="howto">
<li>Ga naar het tabblad <b>Document → Sectie</b>.</li>
<li>Vink <b>Verberg op eerste pagina van sectie</b> aan.</li>
</ol>
<p>De kop- en voettekst verdwijnen van je voorblad, en de nummering loopt op pagina 2 gewoon verder. Hier kan je ook de notatie van de paginanummers aanpassen.</p>
<div class="tip"><b>Extra:</b> werk je met meerdere secties, dan kan elke sectie een eigen kop- en voettekst krijgen, bv. de titel van het hoofdstuk.</div>
</div><div>${I("sectie-kop-voet", "Tabblad Sectie met Verberg op eerste pagina van sectie en paginanummering", "small")}</div></div>`,
  quiz: [
   { t: "match", q: "Waar zet je dit meestal: in de koptekst of in de voettekst?", p: [["De titel van het document", "Koptekst"], ["Het paginanummer", "Voettekst"], ["Je klas en de datum", "Koptekst"], ["De naam van de school", "Voettekst"]], e: "Bekijk de tabel met de typische inhoud van kop- en voettekst." },
   { t: "tf", q: "Wat je in de koptekst zet, verschijnt automatisch op elke pagina.", a: true, e: "Juist, daarom zijn kop- en voetteksten zo handig." },
   { t: "tf", q: "Paginanummers typ je best zelf in elke voettekst.", a: false, e: "Nooit zelf typen: kies Voeg paginanummer in, dan nummert Pages automatisch." },
   { t: "mc", q: "Hoeveel vakken heeft een kop- of voettekst?", o: ["3: links, midden en rechts", "1", "2: links en rechts", "4"], a: 0, e: "Je krijgt drie vakken: links, midden en rechts." },
   { t: "mc", q: "Hoe zorg je dat je voorblad geen kop- en voettekst heeft?", o: ["Document → Sectie → Verberg op eerste pagina van sectie", "De tekst op pagina 1 wissen", "Een nieuw document maken voor het voorblad", "Tekst → Lay-out → Geen rand"], a: 0, e: "Vink bij Document → Sectie de optie Verberg op eerste pagina van sectie aan." },
   { t: "mc", q: "De oefening vraagt “Pagina 1 van 3”. Wat kies je?", o: ["Een paginanummer met de indeling 1 van 5", "Je typt “Pagina 1 van 3” zelf", "Een inhoudsopgave", "Een eenvoudig paginanummer 1, 2, 3"], a: 0, e: "Kies de indeling met ‘van’. Pages vult het juiste aantal pagina's zelf in." }
  ],
  exercises: [
   { title: "Oefening Kop- en voettekst",
     task: ["Open je eerder gemaakte document over Coca-Cola of over de sportauto's.", "Koptekst: typ in het linkervak <b>Schooljaar 2026-2027</b> en in het rechtervak <b>ICT - SJSP</b>.", "Voettekst: voeg in het middelste vak het automatische paginanummer in met de indeling <b>Pagina X van Y</b> (bv. Pagina 1 van 3).", "Selecteer de tekst in de kop- en voettekst en maak hem 9 pt groot en donkergrijs.", "Sla dit bestand op als <b>kopvoet_voornaam_naam</b>."],
     start: null, startNote: "Je werkt verder op je eigen Coca-Cola- of auto-bestand.", example: V("kopvoet", 3) },
   { title: "Boekverslag", bonus: true,
     task: ["Maak een nieuw document <b>boek_voornaam_naam</b> en kies een boek.", "Pagina 1 (titelpagina): typ “Boekverslag” en de titel van je boek in de stijl <b>Titel</b>, je naam eronder in de stijl <b>Ondertitel</b>, en voeg een afbeelding toe (bv. de cover).", "Pagina 2 en verder: maak 3 subtitels in de stijl <b>Koptekst 1</b>: inhoud, personages en prijzen. Laat Gemini een tekst van minstens 2 pagina's over je boek schrijven en zet die eronder.", "Koptekst: rechts de titel van het boek in cursief, links “SJSP ICT”.", "Voettekst: rechts een eenvoudig paginanummer (1, 2, 3 …), links je naam.", "Verberg de kop- en voettekst op de eerste pagina.", "Kies zelf de opmaak van je tekst, titels en subtitels. Doe dat door de <b>stijl</b> aan te passen, niet de tekst zelf."],
     start: null, example: null }
  ] },

/* ================= HOOFDSTUK 8 ================= */
{ id: "h8", title: "8. Tabellen",
  intro: "Met een tabel zet je gegevens overzichtelijk in rijen en kolommen, zoals een lesrooster of een vergelijking.",
  goals: [
   "Ik ken de begrippen kolom, rij, cel en koprij.",
   "Ik kan een tabel invoegen.",
   "Ik kan rijen en kolommen toevoegen en verwijderen.",
   "Ik kan cellen samenvoegen.",
   "Ik kan een tabel, kolom of rij groter of kleiner maken."],
  theory: `
<h2>1. Begrippen</h2>
<p>Een tabel gebruik je voor een uurrooster, een budget, een vergelijking van producten …</p>
<table class="info"><tr><th>Begrip</th><th>Betekenis</th></tr>
<tr><td><b>Kolom</b></td><td>De verticale vakken (van boven naar beneden), aangeduid met letters: A, B, C …</td></tr>
<tr><td><b>Rij</b></td><td>De horizontale vakken (van links naar rechts), aangeduid met cijfers: 1, 2, 3 …</td></tr>
<tr><td><b>Cel</b></td><td>Waar een kolom en een rij elkaar kruisen, bv. cel B2.</td></tr>
<tr><td><b>Koprij / kopkolom</b></td><td>De bovenste rij of linkse kolom met titels.</td></tr></table>

<h2>2. Een tabel invoegen</h2>
<div class="twocol"><div>
<ol class="howto"><li>Klik in de werkbalk op <b>Tabel</b>.</li><li>Kies een van de tabelstijlen.</li></ol>
</div><div>${I("tabel-invoegen", "Menu Tabel met verschillende tabelstijlen", "small")}</div></div>

<h2>3. De tabel beheren</h2>
<div class="twocol"><div>
<h3>Aantal rijen en kolommen</h3>
<ul>
<li>Opmaak-zijpaneel → tabblad <b>Tabel</b> → <b>Rijen en kolommen</b>, of</li>
<li>rechtsklik op een rij of kolom en kies toevoegen of verwijderen.</li>
</ul>
<h3>Cellen samenvoegen</h3>
<ol class="howto"><li>Selecteer de cellen.</li><li>Rechtsklik en kies <b>Voeg cellen samen</b>.</li></ol>
<h3>Groter of kleiner</h3>
<ul>
<li>Versleep de hoeken van de tabel voor de hele tabel.</li>
<li>Versleep de lijn tussen twee kolomletters om een kolom breder of smaller te maken.</li>
<li>Versleep de lijn tussen twee rijnummers om een rij hoger of lager te maken.</li>
</ul>
<p>In het Opmaak-zijpaneel vind je nog veel meer opties. Verken ze zelf!</p>
</div><div>${I("rijen-kolommen", "Aantal rijen en kolommen", "small")}${I("cellen-samenvoegen", "Knop Voeg cellen samen", "small")}</div></div>`,
  quiz: [
   { t: "match", q: "Koppel elk begrip aan zijn betekenis.", p: [["Kolom", "Verticale vakken, aangeduid met letters"], ["Rij", "Horizontale vakken, aangeduid met cijfers"], ["Cel", "Waar een kolom en een rij kruisen"], ["Koprij", "Bovenste rij met titels"]], e: "Bekijk de tabel met begrippen." },
   { t: "mc", q: "Waar ligt cel C4?", o: ["In kolom C, rij 4", "In rij C, kolom 4", "In de derde rij en vierde kolom", "In de koprij"], a: 0, e: "De letter is de kolom, het cijfer is de rij." },
   { t: "tf", q: "Kolommen worden aangeduid met cijfers.", a: false, e: "Kolommen krijgen letters (A, B, C), rijen krijgen cijfers (1, 2, 3)." },
   { t: "mc", q: "Hoe voeg je een tabel in?", o: ["Knop Tabel in de werkbalk", "Knop Media in de werkbalk", "Tabblad Document → Sectie", "Menu Weergave"], a: 0, e: "Klik in de werkbalk op Tabel en kies een stijl." },
   { t: "mc", q: "Je wil van een paar cellen één grote cel maken (bv. voor de middagpauze). Wat doe je?", o: ["Selecteer de cellen, rechtsklik en kies Voeg cellen samen", "Verwijder de andere cellen", "Maak de kolom breder", "Kies een andere tabelstijl"], a: 0, e: "Selecteer de cellen, klik met de rechtermuisknop en kies Voeg cellen samen." },
   { t: "mc", q: "Hoe maak je één kolom breder?", o: ["Versleep de lijn tussen twee kolomletters", "Versleep een hoek van de tabel", "Versleep de lijn tussen twee rijnummers", "Voeg een kolom toe"], a: 0, e: "De lijn tussen twee kolomletters versleep je voor de kolombreedte. Een hoek van de tabel verandert de hele tabel." },
   { t: "mc", q: "Waar stel je het aantal rijen en kolommen exact in?", o: ["Tabblad Tabel → Rijen en kolommen", "Tabblad Tekst → Lay-out", "Tabblad Orden → Grootte", "Tabblad Document"], a: 0, e: "In het Opmaak-zijpaneel: tabblad Tabel → Rijen en kolommen." }
  ],
  exercises: [
   { title: "Oefening Lesrooster",
     task: ["Maak een nieuw bestand <b>Lesrooster_voornaam_naam</b>.", "Zet bovenaan de titel “Lesrooster” met je klas (bv. Lesrooster 3HW).", "Zet de paginarichting op liggend.", "Voeg een tabel in met 6 kolommen en 8 rijen.", "Vul de koprij in: Uur, maandag, dinsdag, woensdag, donderdag en vrijdag.", "Geef de koprij een donkere achtergrondkleur en witte letters. Kies zelf een lettertype.", "Vul de eerste kolom in met de lesuren (8u35-9u25 …).", "Vul de rest van de tabel in met jouw lesrooster.", "Zet de tekst verticaal én horizontaal gecentreerd.", "Voeg een rij toe voor de middagpauze. Maak er 1 grote cel van met de tekst “middagpauze”.", "Voeg 2 kolommen toe: zaterdag en zondag.", "Maak van zaterdagvoormiddag 1 grote cel en laat ze leeg. Doe hetzelfde voor zaterdagnamiddag, zondagvoormiddag en zondagnamiddag.", "Voeg gerust nog opmaak naar keuze toe.", "Sla dit bestand op als <b>Lesrooster_voornaam_naam</b>."],
     start: null, example: V("lesrooster") },
   { title: "Oefening Vergelijking spelconsoles", bonus: true,
     task: ["Maak een nieuw bestand <b>Spelconsoles_voornaam_naam</b>.", "Zet de gegevens uit het voorbeeld (specificaties en prijzen van PlayStation 5 Pro, Xbox Series X en Nintendo Switch 2) in een tabel.", "Geef de tabel zelf een opmaak.", "Sla dit bestand op als <b>Spelconsoles_voornaam_naam</b>."],
     start: null, example: V("spelconsoles") }
  ] }

 ] }]
});
}
