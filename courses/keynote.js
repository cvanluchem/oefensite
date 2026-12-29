/* Cursus Keynote (3ICT) — de basis van Keynote, 2e graad, schooljaar 26-27.
   Gebaseerd op de cursus "Presentaties maken met Keynote" van de leraar.
   Synthese: thema schaken (10 opdrachten, naar het voorbeeld van een collega). */
{
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const S = n => `startbestanden/keynote/${n}`;
const V = n => ({ img: `voorbeelden/keynote/schaken-${n}.jpg`, pdf: "voorbeelden/keynote/schaken.pdf", pages: 11 });
const K = (...k) => k.map(x => `<kbd>${x}</kbd>`).join(" + ");
const IPAD = t => `<div class="info"><b>Op de iPad:</b> ${t}</div>`;
const TIP = t => `<div class="tip"><b>Tip:</b> ${t}</div>`;
const LET = t => `<div class="tip"><b>Let op:</b> ${t}</div>`;
const BELANGRIJK = t => `<div class="info"><b>Belangrijk:</b> ${t}</div>`;
const F = (l, ...a) => ({ l, a });
const OPEN = (l, open) => ({ l, open });
const Q = (s, ...v) => ({ s, v });
const TABEL = rows => `<table class="xltab">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table>`;
const KLEUR = (naam, hex, tekst = "#fff") => `<span class="kleurstaal" style="background:${hex};color:${tekst}"><b>${naam}</b><br>${hex}</span>`;

window.COURSES.push({
 id: "keynote", vak: "3ICT", icon: "img/iconen/keynote.png", program: "Keynote", title: "Keynote", sub: "Presenteren met Keynote", color: "#1f6fd6", letter: "K",
 noExample: "Er is (nog) geen voorbeeld. Controleer je werk stap voor stap met de opdracht.",
 groups: [{ name: "", chapters: [

/* ================= 1. BASIS ================= */
{ id: "h1", title: "1. Basis Keynote", lpd: "LPD 5 (ICT)",
  keys: [["⌘ + spatie", "Spotlight openen (bv. om Keynote te starten)"], ["⌘ + C", "Kopiëren"], ["⌘ + V", "Plakken"], ["⌘ + Z", "Laatste actie ongedaan maken"], ["⌘ + A", "Alles selecteren"], ["⌘ + D", "Een object of dia dupliceren"], ["Delete", "Een object of dia verwijderen"], ["Esc", "Het afspelen stoppen"]],
  intro: "Keynote is een programma om presentaties te maken. Je leert Keynote openen, een presentatie starten, dia's toevoegen en beheren, tekst typen, afspelen en een pdf maken. Je leert ook wat een goede dia is.",
  goals: [
   "Ik kan Keynote openen op mijn Mac en online via iCloud.com.",
   "Ik kan een nieuwe presentatie starten met een thema en het formaat 16:9.",
   "Ik ken de vier delen van het Keynote-venster.",
   "Ik kan dia's toevoegen, verplaatsen, dupliceren en verwijderen.",
   "Ik kan de lay-out van een dia wijzigen en het dianummer tonen.",
   "Ik kan mijn presentatie afspelen, een naam geven en als pdf exporteren.",
   "Ik ken de regels voor een goede dia."],
  theory: `
<h2>1. Wat is een presentatie?</h2>
<p>Met een presentatie breng je een boodschap over aan een groep mensen: je <b>publiek</b>. Denk aan een spreekbeurt, een project of een voorstelling van je stage.</p>
${BELANGRIJK("de dia's zijn niet de presentatie. <b>Jij</b> bent de presentatie. De dia's helpen jou om je verhaal te vertellen.")}

<h2>2. Keynote openen</h2>
<div class="twocol"><div>
<h3>Op je Mac</h3>
<ul>
<li><b>Via de Finder:</b> open de map <b>Programma's</b> → dubbelklik op <b>Keynote</b>.</li>
<li><b>Via het Dock:</b> klik op het blauwe Keynote-icoon.</li>
<li><b>Via Spotlight:</b> druk op ${K("⌘", "spatie")}, typ <b>Keynote</b> en druk op <kbd>Enter</kbd>.</li>
</ul></div><div>
<h3>Online</h3>
<p>Dit kan op elke computer, ook als het geen Mac is.</p>
<ol class="howto"><li>Surf naar <b>iCloud.com</b>.</li><li>Klik op het Keynote-icoon.</li></ol>
</div></div>
${IPAD("open de app Keynote. Je presentaties staan bij <b>Bladeren</b>, in dezelfde iCloud-map als op je Mac. Zo kan je thuis verder werken.")}

<h2>3. Een nieuwe presentatie starten</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Open Keynote.</li>
<li>Klik op <b>Nieuw document</b> (of kies <b>Archief → Nieuw</b>). De <b>Themakiezer</b> opent.</li>
<li>Kies een eenvoudig thema, bijvoorbeeld <b>Wit</b>. Zo maak je zelf je eigen stijl.</li>
<li>Kies het formaat <b>Breedbeeld (16:9)</b>. Schermen en beamers zijn breed.</li>
<li>Dubbelklik op het thema. Je eerste dia verschijnt.</li>
</ol>
<p>Een <b>thema</b> bepaalt de kleuren, de lettertypes en de lay-outs van je dia's.</p>
</div><div>${SHOT("KN1", "de Themakiezer met het thema Wit en het formaat Breedbeeld (16:9)")}</div></div>
${TIP("kies liever een eenvoudig thema. Een druk thema moet je later toch weer aanpassen.")}

<h2>4. Het Keynote-venster</h2>
<div class="twocol"><div>
<table class="info"><tr><th>Nr</th><th>Onderdeel</th><th>Waarvoor?</th></tr>
<tr><td>1</td><td><b>Werkbalk</b></td><td>Bovenaan. Dia's toevoegen, tekst, vormen, tabellen en media invoegen, afspelen.</td></tr>
<tr><td>2</td><td><b>Dianavigator</b></td><td>Links. Al je dia's als kleine prentjes (miniaturen). Hier verplaats je dia's.</td></tr>
<tr><td>3</td><td><b>Dia</b></td><td>In het midden. Hier werk je aan de gekozen dia.</td></tr>
<tr><td>4</td><td><b>Opmaak-zijpaneel</b></td><td>Rechts. Hier pas je de dia en de objecten aan: lay-out, achtergrond, tekst …</td></tr></table>
</div><div>${SHOT("KN2", "het Keynote-venster met de cijfers 1 tot 4 bij de onderdelen")}</div></div>

<h2>5. Dia's toevoegen en beheren</h2>
<table class="info"><tr><th>Wat wil je doen?</th><th>Zo doe je het</th></tr>
<tr><td>Een nieuwe dia toevoegen</td><td>Klik in de werkbalk op <b>+</b> en kies een lay-out.</td></tr>
<tr><td>Een dia kiezen</td><td>Klik op de miniatuur in de dianavigator.</td></tr>
<tr><td>Een dia verplaatsen</td><td>Sleep de miniatuur naar boven of naar beneden.</td></tr>
<tr><td>Een dia dupliceren (kopie maken)</td><td>Rechtermuisklik op de miniatuur → <b>Dupliceer</b>, of ${K("⌘", "D")}.</td></tr>
<tr><td>Een dia verwijderen</td><td>Klik op de miniatuur en druk op <kbd>Delete</kbd>.</td></tr>
<tr><td>De lay-out wijzigen</td><td>Opmaak-zijpaneel → tabblad <b>Dia</b> → klik bovenaan op de lay-out en kies een andere.</td></tr></table>
${TIP("een dia dupliceren is de snelste manier om een nieuwe dia met dezelfde opmaak te maken. Je past alleen de inhoud aan.")}
${LET("dia per ongeluk verwijderd? Druk meteen op " + K("⌘", "Z") + ".")}
${IPAD("tik onder de dianavigator op <b>+</b>. Houd een miniatuur ingedrukt om ze te verplaatsen. Tik op een gekozen miniatuur voor Dupliceer of Verwijder.")}

<h2>6. Tekst op een dia</h2>
<div class="twocol"><div>
<ul>
<li><b>Titel en ondertitel:</b> klik in het tekstvak dat al op de dia staat en typ.</li>
<li><b>Extra tekstvak:</b> klik in de werkbalk op <b>Tekst</b>. Sleep het vak naar de juiste plaats.</li>
<li><b>Tekst opmaken:</b> selecteer de tekst en gebruik het tabblad <b>Tekst</b> in het Opmaak-zijpaneel. Lettertype, grootte, vet en kleur werken zoals in Pages.</li>
<li><b>Dianummer tonen:</b> tabblad <b>Dia</b> → bij <b>Weergave</b> vink je <b>Dianummer</b> aan.</li>
<li><b>Alles selecteren:</b> ${K("⌘", "A")}. <b>Kopiëren en plakken:</b> ${K("⌘", "C")} en ${K("⌘", "V")}.</li>
</ul></div><div>${SHOT("KN3", "tabblad Dia met de vakjes Titel, Hoofdtekst en Dianummer")}</div></div>

<h2>7. Afspelen, naam geven en exporteren</h2>
<h3>Afspelen</h3>
<ul>
<li>Klik in de werkbalk op het driehoekje (<b>Speel af</b>).</li>
<li>Volgende dia: pijl naar rechts, klikken of spatiebalk. Vorige dia: pijl naar links.</li>
<li>Stoppen: druk op <kbd>Esc</kbd>.</li>
</ul>
<h3>Bewaren</h3>
<ul>
<li>Keynote bewaart je werk automatisch in iCloud.</li>
<li>Andere naam: klik bovenaan op de naam van je presentatie en typ een nieuwe naam.</li>
</ul>
<h3>Exporteren als pdf</h3>
<p>Kies <b>Archief → Exporteer naar → PDF</b> → <b>Volgende</b> en bewaar. Een pdf gebruik je om te printen of om te delen met iemand zonder Keynote.</p>
${IPAD("tik bovenaan op het driehoekje om af te spelen. Tik op ••• en kies <b>Exporteer</b> voor een pdf.")}

<h2>8. Een goede dia</h2>
<ul>
<li><b>Eén boodschap per dia.</b> Twee dingen vertellen? Maak twee dia's.</li>
<li><b>Steekwoorden</b>, geen lange zinnen. Je publiek leest sneller dan jij praat.</li>
<li><b>Groot genoeg:</b> gewone tekst minstens <b>24 pt</b>, titels groter.</li>
<li><b>Weinig tekst:</b> maximaal vier korte regels.</li>
<li><b>Veel witruimte.</b> Lege ruimte geeft rust.</li>
<li><b>Een beeld</b> zegt meer dan een alinea.</li>
<li><b>Hetzelfde overal:</b> dezelfde lettertypes, kleuren en plaats van de titel op alle dia's.</li>
</ul>
<table class="info"><tr><th>✗ Te druk</th><th>✓ Duidelijk</th></tr>
<tr><td><b>Onze school: geschiedenis en cijfers</b><br>Onze school werd opgericht in 1962 en telt nu meer dan 900 leerlingen, 120 leerkrachten en 25 vakken verdeeld over drie campussen. Er zijn zes studierichtingen, een leerlingenraad, een sportdag, een schoolfeest en nog veel meer.</td>
<td><b>Onze school in cijfers</b><br>900 leerlingen<br>120 leerkrachten<br>6 studierichtingen</td></tr></table>`,
  quiz: [
   { t: "vul", q: "Een … bepaalt de standaardkleuren, lettertypes en lay-outs van je presentatie.", a: ["thema"], e: "Het thema kies je in de Themakiezer als je een nieuwe presentatie start." },
   { t: "match", q: "Koppel elk deel van het Keynote-venster aan wat je ermee doet.", p: [["Werkbalk", "Dia's, tekst en media invoegen"], ["Dianavigator", "Al je dia's als miniatuur zien en verplaatsen"], ["Opmaak-zijpaneel", "Tekst en dia's aanpassen"], ["Lay-out", "Bepaalt welke vakjes voor titel en tekst klaarstaan"]], e: "De werkbalk staat bovenaan, de dianavigator links en het Opmaak-zijpaneel rechts." },
   { t: "mc", q: "Je wil dia 5 vooraan in je presentatie zetten. Wat doe je?", o: ["Sleep de miniatuur in de dianavigator naar boven", "Typ de dia opnieuw op dia 1", "Kies een andere lay-out", "Druk op ⌘ + D"], a: 0, e: "In de dianavigator sleep je een miniatuur naar een andere plaats." },
   { t: "mc", q: "Je wil een kopie van een dia, met dezelfde opmaak. Wat doe je?", o: ["De dia dupliceren", "Een nieuwe dia toevoegen met +", "Een nieuwe presentatie maken", "De dia exporteren"], a: 0, e: "Dupliceren (rechtermuisklik → Dupliceer of ⌘ + D) maakt een kopie met dezelfde opmaak." },
   { t: "mc", q: "Waar zet je de dianummers aan?", o: ["Opmaak-zijpaneel → tabblad Dia → Weergave → Dianummer", "Werkbalk → Tekst", "Archief → Exporteer", "Tabblad Orden"], a: 0, e: "Bij Weergave in het tabblad Dia vink je Dianummer aan." },
   { t: "mc", q: "Hoe maak je een pdf van je presentatie?", o: ["Archief → Exporteer naar → PDF", "De naam laten eindigen op .pdf", "⌘ + P", "Speel af en druk op Esc"], a: 0, e: "Via Archief → Exporteer naar → PDF maak je een pdf." },
   { t: "mc", q: "Welk formaat kies je voor een presentatie op een beamer of scherm?", o: ["Breedbeeld (16:9)", "Standaard (4:3)", "A4 staand", "Vierkant"], a: 0, e: "Schermen en beamers zijn breed, dus kies je 16:9." },
   { t: "tf", q: "Op een goede dia schrijf je volledige zinnen, zodat het publiek alles kan lezen.", a: false, e: "Fout: je schrijft steekwoorden. Jij vertelt het verhaal." },
   { t: "tf", q: "Gewone tekst op een dia is minstens 24 pt groot.", a: true, e: "Juist: zo kan ook de achterste rij het lezen." },
   { t: "mc", q: "Hoeveel boodschappen staan er op een goede dia?", o: ["Eén", "Zoveel mogelijk", "Minstens vijf", "Dat maakt niet uit"], a: 0, e: "Eén boodschap per dia. Twee dingen vertellen? Maak twee dia's." },
   { t: "uitleg", q: "Leg uit waarom je beter een dia dupliceert dan telkens een nieuwe dia te maken.",
     kern: [{ t: "De kopie heeft dezelfde opmaak.", w: ["opmaak", "zelfde", "dezelfde", "hetzelfde", "stijl", "kleur", "lay-out"] },
            { t: "Je moet alleen de inhoud aanpassen, dat gaat sneller.", w: ["sneller", "snel", "tijd", "inhoud", "aanpassen", "alleen"] }],
     model: "Als je een dia dupliceert, heeft de kopie dezelfde opmaak (lettertypes, kleuren, plaats van de titel). Je moet alleen de inhoud aanpassen. Dat gaat sneller en al je dia's blijven hetzelfde." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 1: de dia's klaarzetten",
     task: ["Je maakt in deze cursus één presentatie over schaken. Elk hoofdstuk werk je ze verder af. Vandaag zet je de dia's klaar.",
      "Maak een nieuwe presentatie met het thema <b>Wit</b> en het formaat <b>Breedbeeld (16:9)</b>. Geef ze de naam <b>Schaken_voornaam_naam</b>.",
      "Dia 1 (lay-out <b>Titel</b>): titel “De wereld van schaken”, ondertitel “Zes stukken. Eén doel: schaakmat.”",
      "Voeg een dia toe met de lay-out <b>Alleen titel</b>. Typ als titel “Waar wil je naartoe?”.",
      "Dupliceer die dia met ⌘ + D en verander de titel. Doe dat tot je ook deze dia's hebt: “Waarom schaken?”, “Zes stukken, zes kleuren”, “De stukken in cijfers”, “De dame is het sterkste stuk”, “Zo win je een partij”, “Welkom op het toernooi” en “Wie is de koning?”.",
      "Voeg als laatste een dia toe met de lay-out <b>Titel</b> en de titel “Bedankt!”.",
      "Controleer de volgorde in de dianavigator: titeldia, Waar wil je naartoe?, Waarom schaken?, Zes stukken, Cijfers, Dame, Zo win je een partij, Toernooi, Koning, Bedankt. Staat een dia verkeerd? Sleep ze naar de juiste plaats.",
      "Klik op een miniatuur in de dianavigator, druk op ⌘ + A om alle dia's te selecteren en zet het <b>dianummer</b> aan.",
      Q("Controleer.", F("Hoeveel dia's heeft je presentatie nu?", "10", "tien")),
      "Speel je presentatie af en stop met <kbd>Esc</kbd>.",
      "Exporteer ook een pdf (<b>Archief → Exporteer naar → PDF</b>) met dezelfde naam."],
     start: null, submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> en de <b>pdf</b> in. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 2. TEKST EN OPMAAK ================= */
{ id: "h2", title: "2. Tekst en opmaak", lpd: "LPD 5 (ICT)",
  keys: [["Control + ⌘ + spatie", "Het emoji-venster openen"]],
  intro: "Je leert tekst opmaken op een dia, je eigen kleuren kiezen met een hexcode, opsommingen met veel witruimte maken, een achtergrond instellen en één model maken voor al je dia's.",
  goals: [
   "Ik kan tekst op een dia opmaken: lettertype, grootte, kleur, uitlijning en hoofdletters.",
   "Ik ken de richtlijnen voor de grootte van tekst op een dia.",
   "Ik kan een kleur kiezen met een hexcode.",
   "Ik kan een opsomming maken met een eigen opsommingsteken en witruimte tussen de regels.",
   "Ik kan een achtergrondkleur instellen voor één dia.",
   "Ik kan met Wijzig dia-lay-out een model maken voor al mijn dia's."],
  theory: `
<h2>1. Tekst opmaken</h2>
<div class="twocol"><div>
<p>Tekst opmaken werkt bijna zoals in Pages. Selecteer de tekst en ga naar het Opmaak-zijpaneel → tabblad <b>Tekst</b>.</p>
<ul>
<li><b>Lettertype en grootte:</b> bovenaan in het tabblad.</li>
<li><b>Vet, cursief, onderstreept:</b> de knoppen B, I en U.</li>
<li><b>Tekstkleur:</b> klik op het kleurvak.</li>
<li><b>Uitlijning:</b> links, gecentreerd, rechts of uitgevuld.</li>
<li><b>Hoofdletters en tekenafstand:</b> klik op het meer-icoon (de drie bolletjes).</li>
</ul></div><div>${SHOT("KN4", "tabblad Tekst met lettertype, grootte en kleurvak")}</div></div>
<table class="info"><tr><th>Onderdeel</th><th>Richtlijn</th></tr>
<tr><td>Titel</td><td>Groot en opvallend: 40 tot 54 pt, vet of een zwaar lettertype.</td></tr>
<tr><td>Gewone tekst</td><td>Minstens 24 pt.</td></tr>
<tr><td>Kleine tekst</td><td>Een label of een bron: kleiner mag, maar niet kleiner dan 14 pt.</td></tr>
<tr><td>Tekenafstand</td><td>Een titel in hoofdletters met wat meer tekenafstand ziet er modern uit.</td></tr></table>
${TIP("alles wat je in Pages leerde over tekenopmaak (opmaak kopiëren, tekenafstand, hoofdletters) werkt hier ook.")}
${IPAD("tik op de tekst en daarna op het penseel bovenaan. Daar vind je het tabblad Tekst.")}

<h2>2. Je eigen kleuren: de hexcode</h2>
<p>Een <b>hexcode</b> is de code van een kleur, bijvoorbeeld <b>#B58863</b>. Met de code gebruik je altijd exact dezelfde kleur.</p>
<div class="twocol"><div>
<ol class="howto">
<li>Selecteer de tekst of het object.</li>
<li>Klik in het Opmaak-zijpaneel op het kleurvak.</li>
<li>Klik op het kleurenwiel. Het kleurenpaneel opent.</li>
<li>Kies het tabblad <b>Schuifregelaars</b> en zet het type op <b>RGB-schuifregelaars</b>.</li>
<li>Typ in het vak <b>Hex-kleur</b> de code (zonder #) en druk op <kbd>Enter</kbd>.</li>
</ol></div><div>${SHOT("KN5", "het kleurenpaneel met het vak Hex-kleur aangeduid")}</div></div>
<h3>Een kleurenpalet</h3>
<p>Kies drie tot vijf kleuren voor je hele presentatie: een hoofdkleur, een accentkleur, een donkere kleur voor tekst en een lichte kleur voor de achtergrond. Bijvoorbeeld:</p>
<div class="kleuren">${KLEUR("Hoofdkleur", "#B58863")}${KLEUR("Accentkleur", "#E0A526", "#1E2A38")}${KLEUR("Donker (tekst)", "#1E2A38")}${KLEUR("Licht (achtergrond)", "#F0D9B5", "#1E2A38")}</div>
<ul>
<li><b>Contrast:</b> donkere tekst op een lichte achtergrond, of lichte tekst op een donkere achtergrond.</li>
<li>Gebruik je <b>accentkleur</b> alleen voor wat echt moet opvallen, zoals één belangrijk cijfer.</li>
</ul>
${TIP("sleep een kleur naar een leeg vakje onderaan het kleurenpaneel. Dan staat ze klaar voor de volgende dia's.")}
${LET("geel op wit of rood op groen is moeilijk te lezen. Controleer altijd of je tekst leesbaar is.")}

<h2>3. Opsommingen en witruimte</h2>
<p>Een goede opsomming heeft korte regels met veel ruimte ertussen.</p>
<h3>Een eigen opsommingsteken</h3>
<ol class="howto">
<li>Selecteer de regels. Zet in het tabblad Tekst bij <b>Opsommingstekens en lijsten</b> de stijl op <b>Geen</b>.</li>
<li>Zet je cursor vooraan op de regel. Open het emoji-venster met ${K("Control", "⌘", "spatie")} en kies een symbool, bijvoorbeeld ♟.</li>
<li>Typ een spatie en je tekst. Doe hetzelfde voor elke regel.</li>
</ol>
<h3>Witruimte tussen de regels</h3>
<ul>
<li>Selecteer de regels. Zet in het tabblad Tekst bij <b>Afstand</b> de waarde <b>Na alinea</b> op bijvoorbeeld 18 pt.</li>
<li>Maak geen ruimte met lege regels (Enter). Dat is dezelfde regel als in Pages.</li>
</ul>
<h3>Groot getal, klein woord</h3>
<p>Wil je een cijfer laten opvallen? Zet het getal heel groot (bv. 60 pt, vet) en het woord ernaast klein (bv. 20 pt). Dat verschil in grootte trekt de aandacht.</p>
${BELANGRIJK("maximaal vier korte regels per dia. Meer tekst? Maak een tweede dia.")}

<h2>4. Achtergrond en uitlijning</h2>
<h3>Een achtergrondkleur voor één dia</h3>
<ol class="howto"><li>Kies de dia.</li><li>Ga naar het tabblad <b>Dia</b> → <b>Achtergrond</b>.</li><li>Kies <b>Vulkleur</b> (of <b>Afbeeldingsvulling</b> voor een foto) en kies je kleur.</li></ol>
<h3>Rustige dia's</h3>
<p>Een titeldia of een menudia lijn je <b>gecentreerd</b> uit, met veel witruimte. Een dia met tekst lijn je meestal <b>links</b> uit.</p>

<h2>5. Eén model voor al je dia's: Wijzig dia-lay-out</h2>
<p>Wil je dat al je dia's dezelfde achtergrond, lettertypes of voettekst krijgen? Pas dan de <b>lay-out</b> aan, niet elke dia apart. Zo maak je een <b>model</b>.</p>
<ol class="howto">
<li>Klik onderaan het tabblad <b>Dia</b> op <b>Wijzig dia-lay-out</b>.</li>
<li>Kies links de lay-out die je wil aanpassen.</li>
<li>Verander de achtergrond, de lettertypes, de plaats van de titel of zet er een voettekst op.</li>
<li>Klik op <b>Gereed</b>. Alle dia's met die lay-out veranderen mee.</li>
</ol>
${TIP("werk je met één model, dan zien al je dia's er hetzelfde uit. Dat vinden kijkers professioneel.")}`,
  quiz: [
   { t: "mc", q: "Hoe groot is gewone tekst op een dia minstens?", o: ["24 pt", "12 pt", "14 pt", "60 pt"], a: 0, e: "Minstens 24 pt, zodat de achterste rij het kan lezen." },
   { t: "mc", q: "Waarom gebruik je een hexcode voor een kleur?", o: ["Zo gebruik je altijd exact dezelfde kleur", "Dan wordt de tekst groter", "Dan wordt de kleur automatisch donker", "Dat is verplicht in Keynote"], a: 0, e: "Met de hexcode (bv. #B58863) vind je precies dezelfde kleur terug." },
   { t: "volgorde", q: "Je wil tekst de kleur #E0A526 geven. Zet de stappen in de juiste volgorde.", items: ["Selecteer de tekst.", "Klik op het kleurvak.", "Klik op het kleurenwiel.", "Kies RGB-schuifregelaars.", "Typ E0A526 bij Hex-kleur en druk op Enter."], e: "Eerst selecteren, dan via het kleurvak en het kleurenwiel naar Hex-kleur." },
   { t: "match", q: "Leesbaar of niet leesbaar?", p: [["Geel op wit", "Niet leesbaar"], ["Donkerblauw op lichtgrijs", "Leesbaar"], ["Rood op groen", "Niet leesbaar"], ["Wit op donkerblauw", "Leesbaar"]], e: "Een goed contrast is donker op licht of licht op donker." },
   { t: "mc", q: "Je wil meer ruimte tussen de regels van je opsomming. Wat doe je?", o: ["Afstand → Na alinea op bv. 18 pt", "Lege regels typen met Enter", "De tekst kleiner maken", "Een nieuwe dia maken"], a: 0, e: "Witruimte maak je met de alinea-afstand, niet met lege regels." },
   { t: "mc", q: "Met welke sneltoets open je het emoji-venster?", o: ["Control + ⌘ + spatie", "⌘ + spatie", "⌘ + E", "Option + spatie"], a: 0, e: "Control + ⌘ + spatie opent het emoji-venster. ⌘ + spatie is Spotlight." },
   { t: "mc", q: "Alle dia's moeten dezelfde achtergrond en voettekst krijgen. Wat is de beste manier?", o: ["De lay-out aanpassen met Wijzig dia-lay-out", "Elke dia apart aanpassen", "Een ander thema kiezen", "De dia's exporteren als pdf"], a: 0, e: "Met Wijzig dia-lay-out maak je een model: alle dia's met die lay-out veranderen mee." },
   { t: "tf", q: "Een titeldia lijn je meestal gecentreerd uit.", a: true, e: "Juist: een titeldia of menudia is rustig en gecentreerd." },
   { t: "mc", q: "Wat is het effect van ‘groot getal, klein woord’?", o: ["Het cijfer trekt de aandacht", "De dia wordt drukker", "Het woord valt meer op dan het getal", "Je hebt geen titel meer nodig"], a: 0, e: "Het verschil in grootte laat het getal opvallen." },
   { t: "uitleg", q: "Leg in je eigen woorden uit waarom contrast belangrijk is op een dia.",
     kern: [{ t: "Met goed contrast kan iedereen de tekst lezen, ook van ver.", w: ["lezen", "leesbaar", "zien", "ver", "achteraan", "duidelijk"] },
            { t: "Donker op licht of licht op donker.", w: ["donker", "licht", "achtergrond", "verschil", "kleur"] }],
     model: "Contrast is het verschil tussen de kleur van de tekst en de achtergrond. Met een goed contrast (donker op licht of licht op donker) kan iedereen de tekst lezen, ook achteraan in de klas of op een slechte beamer." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 2: kleuren, tekst en model", example: V("03"),
     task: ["Open je presentatie <b>Schaken_voornaam_naam</b>.",
      "Dit is je kleurenpalet: <b>Nacht</b> #1E2A38, <b>Hout</b> #B58863, <b>Ivoor</b> #F0D9B5, <b>Goud</b> #E0A526, <b>Leisteen</b> #5B6770 en <b>Wit</b>. Zet de kleuren klaar in de vakjes onderaan het kleurenpaneel.<div class=\"kleuren\">" + KLEUR("Nacht", "#1E2A38") + KLEUR("Hout", "#B58863") + KLEUR("Ivoor", "#F0D9B5", "#1E2A38") + KLEUR("Goud", "#E0A526", "#1E2A38") + KLEUR("Leisteen", "#5B6770") + "</div>",
      "<b>Model:</b> pas met <b>Wijzig dia-lay-out</b> de lay-out <b>Alleen titel</b> aan. Titel: vet, 40 pt, in Nacht. Zet links onderaan een kleine voettekst “DE WERELD VAN SCHAKEN”, 14 pt, in Leisteen, met wat extra tekenafstand. Klik op <b>Gereed</b>. Kijk: alle dia's met die lay-out veranderen mee.",
      "<b>Titeldia:</b> geef de dia de achtergrondkleur Nacht. Zet de titel in hoofdletters, op één regel, in <b>Avenir Next Heavy</b>, 54 pt, in Goud. Zet de ondertitel op 24 pt in het wit.",
      "<b>Titeldia:</b> zet boven de titel een klein tekstvak “PRESENTATIE” (14 pt, Goud, extra tekenafstand) en onder de ondertitel een tekstvak met je naam (16 pt, wit). Lijn label, titel, ondertitel en naam links uit, op één lijn.",
      "<b>Waarom schaken?</b> Maak een tekstvak met vier korte regels: “Je traint je geheugen en concentratie”, “Je leert vooruitdenken”, “Je speelt overal: aan een bord of online” en “Jong en oud kunnen meedoen”. Gewone tekst minstens 24 pt.",
      "Zet de opsommingstekens op <b>Geen</b> en typ vooraan elke regel ♟ uit het emoji-venster (Control + ⌘ + spatie). Zet de afstand <b>Na alinea</b> op 18 pt.",
      "Zet rechts op die dia, onder elkaar: “Koning” (vet, 28 pt), “belangrijkste stuk” (14 pt, hoofdletters), en <b>groot getal, klein woord</b>: “1” (60 pt, vet, Nacht) en “veld per zet” (20 pt). De kaart eromheen maak je in het volgende hoofdstuk.",
      "<b>Bedankt!</b> Geef de dia de achtergrondkleur Nacht en zet de titel in Goud, gecentreerd."],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam.", submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 3. AFBEELDINGEN, VORMEN EN ICONEN ================= */
{ id: "h3", title: "3. Afbeeldingen, vormen en iconen", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [["Option + ⌘ + G", "Objecten groeperen"], ["⌘ + L", "Een object vergrendelen"], ["Shift (tijdens slepen)", "Een perfecte cirkel of vierkant tekenen"]],
  intro: "Je leert afbeeldingen invoegen en bijsnijden, vormen tekenen, werken met iconen (SVG), objecten netjes uitlijnen en verdelen, en objecten groeperen.",
  goals: [
   "Ik kan een afbeelding invoegen, de grootte aanpassen zonder te vervormen en bijsnijden met een masker.",
   "Ik vermeld de bron van een afbeelding.",
   "Ik kan een vorm tekenen en opmaken met een vulkleur, rand en schaduw.",
   "Ik kan uitleggen wat een SVG is.",
   "Ik kan objecten even groot maken, uitlijnen en gelijkmatig verdelen.",
   "Ik kan objecten groeperen, naar voren of achteren brengen en vergrendelen."],
  theory: `
<h2>1. Afbeeldingen invoegen</h2>
<div class="twocol"><div>
<ul>
<li><b>Media-knop</b> in de werkbalk → <b>Kies foto of video</b> (je Foto's) of <b>Kies bestand</b> (een map op je Mac).</li>
<li><b>Slepen:</b> sleep een bestand vanuit de Finder naar je dia.</li>
<li><b>Kopiëren en plakken</b> met ⌘ + C en ⌘ + V.</li>
</ul>
<h3>Grootte aanpassen</h3>
<ul>
<li>Sleep aan een <b>hoekgreep</b>: zo blijven de verhoudingen gelijk.</li>
<li>Of tabblad <b>Orden</b> → <b>Grootte</b>: typ de breedte en de hoogte in cm.</li>
</ul></div><div>${SHOT("KN6", "een ingevoegde afbeelding met de grepen en het tabblad Orden")}</div></div>
<h3>Bijsnijden met een masker</h3>
<p>Dubbelklik op de afbeelding (of tabblad <b>Afbeelding</b> → <b>Wijzig masker</b>). Sleep de grepen naar binnen en klik op <b>Gereed</b>. Het verborgen stuk is niet weg: je kan het later terughalen.</p>
${LET("rek een foto nooit uit. Laat <b>Handhaaf verhoudingen</b> aangevinkt.")}
<h3>Bronvermelding</h3>
<p>Afbeeldingen van anderen zijn beschermd. Zet de bron klein onderaan de dia, bijvoorbeeld “Bron: Wikipedia”.</p>
${IPAD("tik op <b>+</b> en kies <b>Foto of video</b>. Tik op de afbeelding en daarna op het penseel voor Stijl, Afbeelding en Orden.")}

<h2>2. Vormen tekenen</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Klik in de werkbalk op <b>Vorm</b> en kies bijvoorbeeld een cirkel of een rechthoek.</li>
<li>Houd <kbd>Shift</kbd> ingedrukt tijdens het slepen voor een perfecte cirkel of een perfect vierkant.</li>
<li>Kies de vulkleur in het tabblad <b>Stijl</b> (typ een hexcode).</li>
<li>Kies bij <b>Rand</b> geen rand of een dunne lijn. Voeg eventueel een schaduw toe.</li>
<li>Een afgeronde rechthoek? Tabblad <b>Vorm</b> → versleep de schuifregelaar voor de hoeken.</li>
</ol></div><div>${SHOT("KN7", "tabblad Stijl met Vulling, Rand en Schaduw")}</div></div>

<h2>3. Iconen: wat is een SVG?</h2>
<p>Een <b>SVG</b> is een afbeelding die altijd scherp blijft, hoe groot je ze ook maakt. Iconen en logo's zijn vaak SVG-bestanden. Je voegt ze in door ze naar de dia te slepen, zoals een foto.</p>
${TIP("een icoon in een gekleurde cirkel ziet er professioneel uit. Zet de cirkel achter het icoon en groepeer ze.")}

<h2>4. Uitlijnen en gelijkmatig verdelen</h2>
<p>Iconen en kaarten staan netjes op één lijn en even ver uit elkaar. Dat doe je niet op het oog, maar met het tabblad <b>Orden</b>.</p>
<ol class="howto">
<li>Zet alle objecten ongeveer op de juiste plaats.</li>
<li>Selecteer ze allemaal: houd <kbd>Shift</kbd> ingedrukt en klik, of sleep een kader eromheen.</li>
<li>Maak ze even groot: typ bij <b>Grootte</b> dezelfde breedte en hoogte.</li>
<li>Kies bij <b>Lijn uit</b> → <b>Verticaal midden</b>. Alles staat nu op één lijn.</li>
<li>Kies bij <b>Verdeel</b> → <b>Horizontaal</b>. De ruimte tussen de objecten is nu overal gelijk.</li>
</ol>
${SHOT("KN8", "zes iconen voor en na uitlijnen en verdelen, met de opties in het tabblad Orden")}
${TIP("tijdens het slepen verschijnen gele hulplijnen als een object op één lijn staat met een ander object of met het midden van de dia.")}

<h2>5. Groeperen, volgorde, schaduw en vergrendelen</h2>
<table class="info"><tr><th>Wat?</th><th>Waarvoor?</th><th>Zo doe je het</th></tr>
<tr><td><b>Groeperen</b></td><td>Objecten die bij elkaar horen samen verplaatsen en vergroten.</td><td>Selecteer ze → tabblad Orden → <b>Groepeer</b>, of ${K("Option", "⌘", "G")}. Losmaken: <b>Maak groep ongedaan</b>.</td></tr>
<tr><td><b>Volgorde</b></td><td>Een object voor of achter een ander zetten.</td><td>Tabblad Orden → <b>Breng naar voren</b> of <b>Breng naar achteren</b>.</td></tr>
<tr><td><b>Schaduw</b></td><td>Een object laten loskomen van de achtergrond.</td><td>Tabblad Stijl → vink <b>Schaduw</b> aan. Een zachte schaduw is mooier dan een harde.</td></tr>
<tr><td><b>Vergrendelen</b></td><td>Een object niet per ongeluk verslepen (bv. een achtergrondvorm).</td><td>Selecteer het en druk op ${K("⌘", "L")}.</td></tr></table>
${LET("gebruik niet te veel effecten. Eén zachte schaduw is mooier dan schaduw, rand en weerspiegeling samen.")}`,
  quiz: [
   { t: "mc", q: "Je wil een foto groter maken zonder dat ze vervormt. Wat doe je?", o: ["Sleep aan een hoekgreep", "Sleep aan de greep in het midden van een zijkant", "Gebruik een masker", "Kies een andere achtergrond"], a: 0, e: "Aan een hoekgreep blijven de verhoudingen gelijk." },
   { t: "mc", q: "Wat doe je met een foto van internet?", o: ["Scherp en met juiste verhoudingen gebruiken en de bron vermelden", "Uitrekken tot de dia vol is", "Gewoon gebruiken, zonder bron", "Er veel tekst over zetten"], a: 0, e: "Afbeeldingen van anderen zijn beschermd: vermeld de bron." },
   { t: "tf", q: "Als je een afbeelding bijsnijdt met een masker, is het verborgen stuk voorgoed weg.", a: false, e: "Fout: het stuk is alleen verborgen. Je kan het masker later nog aanpassen." },
   { t: "mc", q: "Waarom blijft een SVG-icoon altijd scherp?", o: ["Het is een vectorafbeelding die je kan vergroten zonder kwaliteitsverlies", "Het is een foto met veel pixels", "Keynote maakt elk icoon scherp", "Omdat het zwart-wit is"], a: 0, e: "Een SVG is een vectorafbeelding: hij blijft scherp op elke grootte." },
   { t: "volgorde", q: "Zes iconen moeten op één lijn staan, even ver uit elkaar. Zet de stappen in de juiste volgorde.", items: ["Selecteer alle iconen.", "Geef ze dezelfde breedte en hoogte.", "Lijn uit → Verticaal midden.", "Verdeel → Horizontaal."], e: "Eerst selecteren en even groot maken, dan uitlijnen en verdelen." },
   { t: "mc", q: "Hoe teken je een perfecte cirkel?", o: ["Houd Shift ingedrukt tijdens het slepen", "Houd ⌘ ingedrukt tijdens het slepen", "Teken een ovaal en kijk goed", "Kies een afgeronde rechthoek"], a: 0, e: "Met Shift blijven breedte en hoogte gelijk." },
   { t: "mc", q: "Een cirkel en een icoon horen samen. Je wil ze samen verplaatsen. Wat doe je?", o: ["Groeperen met Option + ⌘ + G", "Vergrendelen met ⌘ + L", "Dupliceren met ⌘ + D", "Uitlijnen"], a: 0, e: "Gegroepeerde objecten verplaats en vergroot je samen." },
   { t: "match", q: "Koppel elke handeling aan wat ze doet.", p: [["⌘ + L", "Vergrendelen"], ["Breng naar achteren", "Een object achter een ander zetten"], ["Verdeel horizontaal", "Gelijke ruimte tussen objecten"], ["Schaduw", "Een object laten loskomen van de achtergrond"]], e: "Allemaal te vinden in de tabbladen Orden en Stijl." },
   { t: "uitleg", q: "Leg uit waarom je objecten uitlijnt en verdeelt met het tabblad Orden, en niet op het oog.",
     kern: [{ t: "Op het oog lukt het nooit precies.", w: ["oog", "precies", "exact", "scheef", "niet gelijk"] },
            { t: "Met Orden staan ze exact op één lijn en even ver uit elkaar, dat ziet er netjes uit.", w: ["lijn", "gelijk", "afstand", "netjes", "professioneel", "even ver"] }],
     model: "Op het oog staan objecten bijna nooit precies goed. Met Lijn uit en Verdeel in het tabblad Orden staan ze exact op één lijn en even ver uit elkaar. Daardoor ziet je dia er netjes en professioneel uit." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 3: iconen, vormen en een foto", example: V("04"),
     task: ["Download het startbestand <b>schaakstukken.zip</b> en dubbelklik erop. Je krijgt zes iconen (SVG).<div class=\"stukken\">" + ["koning","dame","toren","loper","paard","pion"].map(n => `<img src="startbestanden/keynote/schaakstukken/${n}.svg" alt="${n}" width="46" height="46">`).join("") + "</div>",
      "<b>Titeldia:</b> sleep de koning, de toren en het paard naar de rechterkant. Geef ze drie verschillende groottes via <b>Orden → Grootte</b>: 10 cm, 7 cm en 5 cm (de verhoudingen blijven gelijk). Geef ze een zachte schaduw.",
      "<b>Waarom schaken?</b> Teken achter de tekst van de koning een <b>afgeronde rechthoek</b> in Ivoor, zonder rand. Zet de vorm naar achteren (<b>Breng naar achteren</b>). Zet het icoon van de koning bovenaan op de kaart.",
      "Selecteer de kaart, het icoon en de teksten van de kaart en <b>groepeer</b> ze met Option + ⌘ + G.",
      "<b>Zes stukken, zes kleuren:</b> zet de zes iconen op de dia. Geef ze allemaal 6 cm breed en 6 cm hoog. Kies <b>Lijn uit → Verticaal midden</b> en <b>Verdeel → Horizontaal</b>.",
      "Schrijf onder elk icoon de naam, in de kleur van het icoon: koning #E0A526, dame #C0392B, toren #2E86C1, loper #8E44AD, paard #27AE60, pion #5B6770. Lijn de namen ook uit en verdeel ze.",
      "Zet onderaan, gecentreerd, één zin: “Elk stuk beweegt op zijn eigen manier.”",
      "<b>Bedankt!</b> Zoek een foto van een schaakbord. Zet ze op de dia, snij ze bij met een <b>masker</b> en vervorm ze niet. Schrijf klein onderaan de bron van de foto."],
     start: S("schaakstukken.zip"), submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 4. TABELLEN EN GRAFIEKEN ================= */
{ id: "h4", title: "4. Tabellen en grafieken", lpd: "LPD 5 (ICT)",
  keys: [["Tab", "Naar de volgende cel in een tabel"]],
  intro: "Je leert een tabel maken en rustig opmaken, en een grafiek maken die in één oogopslag één boodschap toont.",
  goals: [
   "Ik kan een tabel invoegen, rijen en kolommen aanpassen en een kopregel maken.",
   "Ik kan een tabel rustig opmaken: kopregel in kleur, afwisselende rijkleuren, geen verticale lijnen.",
   "Ik kan het belangrijkste getal laten opvallen en een legende toevoegen.",
   "Ik kan een grafiek maken en de gegevens invullen.",
   "Ik weet wanneer ik een kolom-, lijn- of cirkeldiagram gebruik.",
   "Ik kan een grafiek rustig maken: conclusie als titel, waarden boven de kolommen, geen legenda en geen rasterlijnen."],
  theory: `
<h2>1. Een tabel maken</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Klik in de werkbalk op <b>Tabel</b> en kies een eenvoudige stijl.</li>
<li>Sleep de tabel naar de juiste plaats.</li>
<li>Pas in het tabblad <b>Tabel</b> het aantal rijen en kolommen aan.</li>
<li>Dubbelklik op een cel en typ. Met <kbd>Tab</kbd> spring je naar de volgende cel.</li>
<li>Zet bij <b>Kopteksten</b> het aantal koprijen op 1. De bovenste rij is nu de kopregel.</li>
<li>Sleep aan de rand van een kolom of rij om de grootte aan te passen.</li>
</ol></div><div>${SHOT("KN9", "een tabel met het tabblad Tabel in het Opmaak-zijpaneel")}</div></div>
${TIP("selecteer de hele tabel. Dan pas je het lettertype en de grootte van alle cellen tegelijk aan.")}
${LET("een tabel met te veel rijen is niet leesbaar. Maximaal 6 rijen en 5 kolommen op een dia.")}
${IPAD("tik op <b>+</b> en kies het tabblad Tabel. Tik op een cel en gebruik het penseel voor de opmaak.")}

<h2>2. Een tabel opmaken</h2>
<p>Een mooie tabel is rustig en laat het belangrijkste opvallen.</p>
<table class="info"><tr><th>Wat wil je?</th><th>Zo doe je het</th></tr>
<tr><td>Kopregel in kleur met witte tekst</td><td>Selecteer de rij → tabblad <b>Cel</b> → <b>Vulling</b> → kies de kleur. Zet de tekst in het wit.</td></tr>
<tr><td>Afwisselende rijkleuren</td><td>Selecteer de tabel → tabblad Tabel → vink <b>Afwisselende rijkleuren</b> aan en kies een lichte kleur.</td></tr>
<tr><td>Geen verticale lijnen</td><td>Tabblad Tabel → bij <b>Tabelrasterlijnen</b> haal je de lijnen tussen de kolommen weg.</td></tr>
<tr><td>Cijfers rechts uitlijnen</td><td>Selecteer de kolom → tabblad Tekst → uitlijning rechts.</td></tr>
<tr><td>Een kleur per woord</td><td>Selecteer het woord in de cel en kies een tekstkleur.</td></tr>
<tr><td>Het beste getal laten opvallen</td><td>Geef de cel een gele vulling en zet de tekst vet.</td></tr></table>
${BELANGRIJK("betekenen kleuren iets? Zet er dan een <b>legende</b> bij: een klein gekleurd vierkantje met een korte uitleg, bijvoorbeeld “Hoogste waarde van de kolom”.")}

<h2>3. Een grafiek maken</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Klik in de werkbalk op <b>Diagram</b> en kies bij <b>2D</b> een kolomdiagram.</li>
<li>Klik op het diagram en kies <b>Bewerk diagramgegevens</b>.</li>
<li>Typ de namen (categorieën) en de getallen (waarden).</li>
<li>Sluit het venster. Je grafiek staat klaar.</li>
</ol></div><div>${SHOT("KN10", "het venster Diagramgegevens met een kolomdiagram")}</div></div>
<table class="info"><tr><th>Welk diagram?</th><th>Wanneer?</th><th>Voorbeeld</th></tr>
<tr><td><b>Kolom</b></td><td>Waarden vergelijken</td><td>Aantal uren per hobby</td></tr>
<tr><td><b>Lijn</b></td><td>Een evolutie in de tijd</td><td>Resultaten per maand</td></tr>
<tr><td><b>Cirkel</b></td><td>Delen van een geheel</td><td>Hoe je je zakgeld verdeelt</td></tr></table>
${TIP("typ de gegevens meteen van groot naar klein. Dan staat de grootste kolom links en lees je de grafiek makkelijker.")}

<h2>4. Een rustige grafiek</h2>
<p>Een goede grafiek vertelt één verhaal. Laat alles weg wat niet nodig is.</p>
<table class="info"><tr><th>Wat wil je?</th><th>Zo doe je het</th></tr>
<tr><td>De titel is de conclusie</td><td>Schrijf wat de grafiek toont (“Gamen is mijn grootste hobby”), niet alleen het onderwerp (“Mijn hobby's”).</td></tr>
<tr><td>Waarden boven de kolommen</td><td>Tabblad <b>Reeks</b> → vink <b>Waardelabels</b> aan en kies de plaats boven de kolom.</td></tr>
<tr><td>Geen legenda</td><td>Tabblad <b>Diagram</b> → haal het vinkje bij <b>Legenda</b> weg.</td></tr>
<tr><td>Geen rasterlijnen</td><td>Tabblad <b>As</b> → <b>Waarde (Y)</b> → zet de rasterlijnen op <b>Geen</b>.</td></tr>
<tr><td>Eén kolom in een accentkleur</td><td>Klik <b>twee keer</b> op de kolom (alleen die kolom is gekozen) → tabblad Stijl → Vulling → geel.</td></tr>
<tr><td>Kleur van alle kolommen</td><td>Klik <b>één keer</b> op een kolom (alle kolommen zijn gekozen) → kies de kleur in het tabblad Stijl.</td></tr></table>
${LET("veel kleuren, 3D-effecten of rasterlijnen leiden af. Weglaten is hier beter dan toevoegen.")}`,
  quiz: [
   { t: "match", q: "Welk diagram kies je?", p: [["De temperatuur in Brugge van januari tot december", "Lijn"], ["Welk deel van je zakgeld naar kleren, eten en uitstapjes gaat", "Cirkel"], ["Vijf klassen vergelijken op het aantal leerlingen", "Kolom"], ["Hoe je spaargeld groeit per week", "Lijn"]], e: "Kolom = vergelijken, lijn = evolutie in de tijd, cirkel = delen van een geheel." },
   { t: "mc", q: "Welke titel is het best voor een grafiek?", o: ["Vrienden zien is mijn grootste hobby", "Mijn hobby's", "Grafiek 1", "Uren"], a: 0, e: "De titel is de conclusie: wat bewijst de grafiek?" },
   { t: "mc", q: "Hoe kleur je één kolom geel, en de rest niet?", o: ["Klik twee keer op die kolom en kies de vulling", "Klik één keer op een kolom en kies de vulling", "Kies een andere diagramstijl", "Pas de legenda aan"], a: 0, e: "Eén klik kiest alle kolommen, twee klikken alleen die ene kolom." },
   { t: "tf", q: "Op een dia mag een tabel gerust 15 rijen hebben.", a: false, e: "Fout: maximaal 6 rijen en 5 kolommen, anders kan niemand het lezen." },
   { t: "mc", q: "Waarvoor dient een legende bij een tabel met gele cellen?", o: ["Uitleggen wat de gele kleur betekent", "De tabel groter maken", "De kopregel kleuren", "De cijfers rechts uitlijnen"], a: 0, e: "Een legende legt uit wat een kleur betekent, bv. “Hoogste waarde van de kolom”." },
   { t: "mc", q: "Hoe spring je in een tabel naar de volgende cel?", o: ["Tab", "Enter", "⌘ + D", "Esc"], a: 0, e: "Met de Tab-toets ga je naar de volgende cel." },
   { t: "mc", q: "Waar haal je de rasterlijnen van een grafiek weg?", o: ["Tabblad As → Waarde (Y) → rasterlijnen Geen", "Tabblad Reeks → Waardelabels", "Tabblad Diagram → Legenda", "Tabblad Cel → Vulling"], a: 0, e: "Rasterlijnen horen bij de as: tabblad As → Waarde (Y)." },
   { t: "uitleg", q: "Leg uit waarom je een grafiek zo rustig mogelijk maakt.",
     kern: [{ t: "Een grafiek moet één boodschap tonen.", w: ["boodschap", "verhaal", "conclusie", "één", "belangrijk"] },
            { t: "Extra's zoals rasterlijnen, legenda of veel kleuren leiden af.", w: ["afleiden", "leidt af", "rasterlijnen", "legenda", "kleuren", "druk", "3D"] }],
     model: "Een grafiek moet in één oogopslag één boodschap tonen. Rasterlijnen, een legenda, 3D of veel kleuren leiden af. Als je ze weglaat, ziet je publiek meteen het belangrijkste, zeker als één kolom in een accentkleur staat." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 4: tabel en grafiek", example: V("06"),
     task: ["Open je presentatie <b>Schaken_voornaam_naam</b>.",
      "<b>De stukken in cijfers:</b> maak een tabel met deze gegevens:" + TABEL([["Stuk", "Waarde (punten)", "Aantal per speler", "Max. zetten"], ["Koning", "–", "1", "8"], ["Dame", "9", "1", "27"], ["Toren", "5", "2", "14"], ["Loper", "3", "2", "13"], ["Paard", "3", "2", "8"], ["Pion", "1", "8", "4"]]),
      "Kopregel in Hout met witte tekst. Afwisselende rijen in Ivoor, geen verticale lijnen. Lijn de cijfers rechts uit.",
      "Zet de naam van elk stuk in de kleur van zijn icoon (zie deel 3).",
      "Geef in elke kolom met cijfers de hoogste waarde een gele vulling (Goud) en zet ze vet. Zet rechts een legende: een klein vierkantje in Goud met “Hoogste waarde van de kolom”.",
      Q("Controleer je tabel.", F("Van welk stuk heeft elke speler er het meest?", "pion", "de pion", "pionnen"), F("Hoeveel gele cellen heeft je tabel?", "3", "drie")),
      "<b>De dame is het sterkste stuk:</b> maak een kolomdiagram met de waarde per stuk (zonder de koning), van groot naar klein.",
      Q("Controleer je grafiek.", F("Welk stuk staat helemaal rechts?", "pion", "de pion"), F("Hoeveel kolommen heeft je grafiek?", "5", "vijf")),
      "Toon de waarden boven elke kolom. Haal de legenda en de rasterlijnen weg.",
      "Geef alle kolommen de kleur Hout en alleen de kolom van de dame Goud.",
      "Zet rechts een klein kaartje (afgeronde rechthoek in Ivoor) met de zin “Zo tellen schakers hun stukken.”"],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam.", submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 5. NAVIGATIE EN KOPPELINGEN ================= */
{ id: "h5", title: "5. Navigatie en koppelingen", lpd: "LPD 5 (ICT)",
  keys: [["⌘ + D", "Een kaart dupliceren"]],
  intro: "Je leert koppelingen (hyperlinks) maken, zodat je publiek of jijzelf kan kiezen naar welke dia je gaat. Je bouwt een menudia.",
  goals: [
   "Ik ken drie soorten koppelingen: naar een dia, een webpagina en een e-mail.",
   "Ik kan een koppeling toevoegen aan een vorm, tekst of afbeelding.",
   "Ik test mijn koppelingen door de presentatie af te spelen.",
   "Ik kan een menudia bouwen met kaarten die even groot zijn.",
   "Ik kan op elke dia een knop maken die terugkeert naar het menu."],
  theory: `
<h2>1. Koppelingen</h2>
<p>Normaal gaat een presentatie van dia 1 naar dia 2, dia 3 … Met een <b>koppeling</b> (hyperlink) kies je zelf naar waar je gaat. Handig voor een menu, een quiz of een presentatie die je niet altijd in dezelfde volgorde brengt.</p>
<table class="info"><tr><th>Soort koppeling</th><th>Waarheen?</th></tr>
<tr><td><b>Dia</b></td><td>Naar een andere dia in je presentatie, bijvoorbeeld het menu.</td></tr>
<tr><td><b>Webpagina</b></td><td>Naar een website. Je hebt dan internet nodig tijdens je presentatie.</td></tr>
<tr><td><b>E-mail</b></td><td>Opent een nieuw e-mailbericht.</td></tr></table>
<h3>Een koppeling toevoegen</h3>
<ol class="howto">
<li>Selecteer het object (een vorm, tekst of afbeelding).</li>
<li>Kies in de menubalk <b>Opmaak → Voeg koppeling toe → Dia</b>.</li>
<li>Kies naar welke dia de koppeling gaat: Volgende dia, Vorige dia of een bepaalde dia.</li>
</ol>
${BELANGRIJK("koppelingen werken alleen tijdens het afspelen. Test ze dus altijd met de afspeelknop. Een object met een koppeling herken je aan een klein blauw pijltje.")}
${TIP("koppeling weg? Selecteer het object en kies <b>Opmaak → Verwijder koppeling</b>.")}

<h2>2. Een menudia bouwen</h2>
<p>Een <b>menudia</b> is de startpagina van je presentatie, met een kaart voor elk deel.</p>
<table class="info"><tr><td><b>De stukken</b><br>zes stukken</td><td><b>Waarde</b><br>wie is het sterkst?</td><td><b>Wereldkampioen</b><br>wie won?</td><td><b>Toernooi</b><br>film en muziek</td></tr></table>
<p class="note">Voorbeeld van een menudia met vier kaarten.</p>
<ol class="howto">
<li>Voeg een dia toe met de lay-out <b>Alleen titel</b> en typ “Waar wil je naartoe?”. Centreer de titel.</li>
<li>Maak één kaart: een afgeronde rechthoek met een zachte schaduw, een icoon, een naam en een korte ondertitel.</li>
<li>Groepeer de delen van je kaart.</li>
<li>Dupliceer de kaart drie keer met ${K("⌘", "D")} en pas de naam en het icoon aan.</li>
<li>Maak de vier kaarten exact even groot, lijn ze uit en verdeel ze.</li>
<li>Maak de dia's waar de kaarten naartoe gaan.</li>
<li>Geef elke kaart een koppeling naar de juiste dia.</li>
<li>Zet op elke dia een kleine knop “MENU” met een koppeling terug naar het menu.</li>
</ol>`,
  quiz: [
   { t: "match", q: "Welke soort koppeling gebruik je?", p: [["Een knop om terug te keren naar je menu", "Dia"], ["De website van een museum openen", "Webpagina"], ["Je e-mailadres waarop de leerkracht je kan contacteren", "E-mail"]], e: "Naar een dia in je presentatie, naar een website of naar een nieuw e-mailbericht." },
   { t: "mc", q: "Waar voeg je een koppeling toe?", o: ["Opmaak → Voeg koppeling toe", "Archief → Exporteer naar", "Tabblad Orden → Groepeer", "Werkbalk → Tabel"], a: 0, e: "Selecteer het object en kies Opmaak → Voeg koppeling toe." },
   { t: "tf", q: "Een koppeling werkt ook als je gewoon op het object klikt terwijl je aan je dia's werkt.", a: false, e: "Fout: koppelingen werken alleen tijdens het afspelen." },
   { t: "mc", q: "Hoe herken je een object met een koppeling?", o: ["Aan een klein blauw pijltje", "Het object wordt rood", "Het object knippert", "Je ziet het niet"], a: 0, e: "Een klein blauw pijltje toont dat er een koppeling op staat." },
   { t: "volgorde", q: "Zet de stappen voor een menudia in de juiste volgorde.", items: ["Maak één kaart en groepeer ze.", "Dupliceer de kaart met ⌘ + D.", "Maak de kaarten even groot, lijn ze uit en verdeel ze.", "Geef elke kaart een koppeling.", "Speel af en test elke koppeling."], e: "Eerst één goede kaart, dan dupliceren en netjes zetten, dan koppelen en testen." },
   { t: "mc", q: "Waarvoor dient een MENU-knop op elke dia?", o: ["Om terug te keren naar de menudia", "Om de presentatie te stoppen", "Om naar een website te gaan", "Om de dia te dupliceren"], a: 0, e: "Met een koppeling naar het menu kan je altijd terug." },
   { t: "uitleg", q: "Leg uit wanneer een menudia met koppelingen handig is.",
     kern: [{ t: "Je kan kiezen in welke volgorde je de delen toont.", w: ["kiezen", "volgorde", "springen", "naar", "deel", "delen"] },
            { t: "Bijvoorbeeld bij een quiz, een vraag uit het publiek of als je niet alles wil tonen.", w: ["quiz", "vraag", "publiek", "terug", "overslaan", "niet altijd"] }],
     model: "Met een menudia kies je zelf naar welk deel je gaat. Dat is handig als je niet altijd in dezelfde volgorde presenteert, bijvoorbeeld bij een quiz of als iemand uit het publiek een vraag stelt over een ander deel. Met de MENU-knop kom je altijd terug." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 5: het menu", example: V("02"),
     task: ["Open je presentatie <b>Schaken_voornaam_naam</b> en ga naar de dia “Waar wil je naartoe?”. Centreer de titel.",
      "Maak één kaart: een witte afgeronde rechthoek met een zachte schaduw, het icoon van het paard, de naam “De stukken” (vet) en eronder klein “zes stukken, zes taken”. Groepeer de kaart.",
      "Dupliceer de kaart drie keer met ⌘ + D. Pas naam, ondertitel en icoon aan: “In cijfers” (toren, “de stukken in een tabel”), “Waarde” (dame, “wie is het sterkst?”) en “Toernooi” (koning, “film, muziek en 3D”).",
      "Zorg dat de vier kaarten exact even groot zijn. Lijn ze uit en verdeel ze gelijkmatig.",
      "Geef elke kaart een koppeling (<b>Opmaak → Voeg koppeling toe → Dia</b>): De stukken → “Zes stukken, zes kleuren”, In cijfers → “De stukken in cijfers”, Waarde → “De dame is het sterkste stuk”, Toernooi → “Welkom op het toernooi”.",
      "Maak rechtsboven op de dia “Zes stukken, zes kleuren” een kleine knop “MENU” (afgeronde rechthoek in Nacht met witte tekst). Geef de knop een koppeling naar de dia “Waar wil je naartoe?”.",
      "Kopieer de knop en plak hem op dezelfde plaats op de dia's “De stukken in cijfers”, “De dame is het sterkste stuk” en “Welkom op het toernooi”.",
      "Speel af vanaf het menu en test elke koppeling, heen en terug."],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam.", submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 6. OVERGANGEN EN ANIMATIES ================= */
{ id: "h6", title: "6. Overgangen en animaties", lpd: "LPD 5 (ICT)",
  keys: [["⌘ + D", "Een dia dupliceren voor Magisch verplaatsen"]],
  intro: "Je leert rustige overgangen tussen dia's maken, objecten laten bewegen met Magisch verplaatsen en objecten stap voor stap laten verschijnen met bouwanimaties.",
  goals: [
   "Ik kan een overgang tussen twee dia's instellen en de duur aanpassen.",
   "Ik gebruik één overgang voor mijn hele presentatie.",
   "Ik kan Magisch verplaatsen gebruiken.",
   "Ik ken het verschil tussen Bouw in, Actie en Bouw uit.",
   "Ik kan een bouwanimatie instellen bij klik of automatisch, en de bouwvolgorde aanpassen.",
   "Ik gebruik een animatie alleen als ze een doel heeft."],
  theory: `
<h2>1. Overgangen tussen dia's</h2>
<p>Een <b>overgang</b> is het effect dat je ziet als je naar de volgende dia gaat. Een goede overgang is rustig. Een overdreven overgang leidt af.</p>
<div class="twocol"><div>
<ol class="howto">
<li>Kies een dia in de dianavigator.</li>
<li>Klik in de werkbalk op <b>Animeer</b>.</li>
<li>Kies het tabblad <b>Overgang</b> en klik op <b>Voeg een effect toe</b>.</li>
<li>Kies een effect, bijvoorbeeld <b>Oplossen</b> (zacht en rustig).</li>
<li>Pas de duur aan (bv. 0,5 seconden) en speel af om te testen.</li>
</ol></div><div>${SHOT("KN11", "het Animatie-paneel, tabblad Overgang, met een gekozen effect")}</div></div>
${BELANGRIJK("kies één overgang en gebruik die overal. Elke dia een ander effect maakt je presentatie rommelig.")}
${IPAD("tik op de dia, dan op de animatieknop bovenaan en kies <b>Overgang</b>.")}

<h2>2. Magisch verplaatsen</h2>
<p>Met <b>Magisch verplaatsen</b> beweegt een object vloeiend van de ene dia naar de volgende en wordt het groter of kleiner. Ideaal om uit een rij iconen één icoon in de kijker te zetten.</p>
<ol class="howto">
<li>Maak dia A met je objecten, bijvoorbeeld zes iconen op een rij.</li>
<li>Dupliceer dia A (rechtermuisklik → <b>Dupliceer</b> of ${K("⌘", "D")}). Maak geen nieuwe dia en voeg de objecten niet opnieuw in.</li>
<li>Pas op de kopie de objecten aan: maak één icoon veel groter en zet de andere vijf klein op een andere plaats.</li>
<li>Zet er de tekst bij die erbij hoort, zoals de naam en de eigenschappen.</li>
<li>Kies de tweede dia → <b>Animeer → Overgang → Voeg een effect toe → Magisch verplaatsen</b>.</li>
<li>Speel af vanaf dia A en bekijk het resultaat.</li>
</ol>
${LET("Magisch verplaatsen werkt alleen met objecten die op beide dia's staan. Daarom dupliceer je de dia.")}

<h2>3. Bouwanimaties en acties</h2>
<p>Met een <b>bouwanimatie</b> laat je een object verschijnen of verdwijnen terwijl je presenteert. Zo toon je je verhaal stap voor stap.</p>
<table class="info"><tr><th>Tabblad</th><th>Wat doet het?</th><th>Voorbeeld</th></tr>
<tr><td><b>Bouw in</b></td><td>Een object verschijnt.</td><td>Vervaag en schaal, Veeg</td></tr>
<tr><td><b>Actie</b></td><td>Een object doet iets terwijl het al op de dia staat.</td><td>Pulseer, Draai</td></tr>
<tr><td><b>Bouw uit</b></td><td>Een object verdwijnt.</td><td>Oplossen</td></tr></table>
<h3>Een object laten verschijnen</h3>
<ol class="howto">
<li>Selecteer het object en klik op <b>Animeer</b>.</li>
<li>Kies <b>Bouw in</b> → <b>Voeg een effect toe</b>, bijvoorbeeld <b>Vervaag en schaal</b> of <b>Veeg</b>.</li>
<li>Kies bij <b>Start</b>: <b>Bij klik</b> of automatisch na de vorige animatie.</li>
<li>Bij Veeg kies je ook de richting, bijvoorbeeld van links naar rechts.</li>
<li>Klik op <b>Bouwvolgorde</b> om de volgorde te zien. Sleep om ze te veranderen.</li>
<li>Laten pulseren: tabblad <b>Actie</b> → <b>Voeg een effect toe</b> → <b>Pulseer</b>.</li>
</ol>
${BELANGRIJK("een animatie heeft altijd een doel: de volgorde tonen of iets laten opvallen. Animatie voor de show maakt je presentatie rommelig.")}`,
  quiz: [
   { t: "match", q: "Welke animatie gebruik je?", p: [["Het volgende punt verschijnt pas als je klikt", "Bouw in"], ["Een badge pulseert om op te vallen", "Actie"], ["Zacht van de ene dia naar de volgende gaan", "Overgang"], ["Een tekstvak verdwijnt als je het niet meer nodig hebt", "Bouw uit"]], e: "Overgang = tussen dia's. Bouw in = verschijnen, Actie = bewegen, Bouw uit = verdwijnen." },
   { t: "mc", q: "Waarom dupliceer je de dia voor Magisch verplaatsen?", o: ["Het werkt alleen met objecten die op beide dia's staan", "Anders is de dia te leeg", "Dupliceren is verplicht voor elke overgang", "Zo wordt de presentatie kleiner"], a: 0, e: "Keynote zoekt dezelfde objecten op beide dia's en laat ze bewegen." },
   { t: "tf", q: "Het is professioneel om elke dia een andere overgang te geven.", a: false, e: "Fout: kies één overgang en gebruik die overal." },
   { t: "mc", q: "Waar zie en verander je in welke volgorde objecten verschijnen?", o: ["Bouwvolgorde", "Tabblad Orden", "Wijzig dia-lay-out", "Tabblad Tekst"], a: 0, e: "In Bouwvolgorde sleep je de animaties in de juiste volgorde." },
   { t: "mc", q: "Welke overgang is rustig en zacht?", o: ["Oplossen", "Een draaiende kubus", "Vuurwerk", "Elke dia een ander effect"], a: 0, e: "Oplossen is een zachte, rustige overgang." },
   { t: "volgorde", q: "Zet de stappen voor Magisch verplaatsen in de juiste volgorde.", items: ["Maak dia A met zes iconen.", "Dupliceer dia A.", "Maak op de kopie één icoon groot.", "Kies bij de tweede dia de overgang Magisch verplaatsen.", "Speel af vanaf dia A."], e: "Dupliceren, aanpassen, overgang op de tweede dia, testen." },
   { t: "uitleg", q: "Leg uit wanneer je een animatie gebruikt en wanneer niet.",
     kern: [{ t: "Alleen als ze een doel heeft: stap voor stap tonen of iets laten opvallen.", w: ["doel", "stap", "volgorde", "opvallen", "aandacht", "benadrukken"] },
            { t: "Niet voor de show: te veel animatie leidt af en maakt het rommelig.", w: ["show", "afleiden", "leidt af", "rommelig", "te veel", "druk"] }],
     model: "Ik gebruik een animatie alleen als ze een doel heeft, bijvoorbeeld om punten één voor één te tonen terwijl ik ze uitleg, of om één belangrijk punt te laten opvallen. Animatie voor de show gebruik ik niet: dat leidt af en maakt mijn presentatie rommelig." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 6: overgangen en animaties", example: V("08"),
     task: ["Open je presentatie <b>Schaken_voornaam_naam</b>.",
      "<b>Overgang:</b> selecteer alle dia's in de dianavigator en kies de overgang <b>Oplossen</b>, 0,5 seconden.",
      "<b>Magisch verplaatsen:</b> dupliceer de dia “Zes stukken, zes kleuren”. De kopie komt er meteen achter.",
      "Maak op de kopie het paard groot (links). Verander de titel in “Het paard” en zet rechts drie regels: “Beweegt in een L-vorm”, “Springt als enige over andere stukken” en “Waarde: 3 punten”. Zet de andere vijf iconen klein onderaan en verwijder de namen en de zin.",
      "Kies voor de dia “Het paard” de overgang <b>Magisch verplaatsen</b>. Speel af vanaf de dia met de zes stukken en kijk of het paard vloeiend groter wordt.",
      "<b>Zo win je een partij:</b> maak drie stappen, elk met een icoon, een titel en een korte uitleg: 1 “Ontwikkel je stukken” (paard, “breng ze snel in het spel”), 2 “Val slim aan” (toren, “zoek een zwak punt”) en 3 “Zet schaakmat” (koning, “de koning kan niet meer weg”).",
      "Zet een pijl tussen de stappen en een klein genummerd bolletje (1, 2, 3) bij elk icoon. Lijn alles uit en verdeel gelijkmatig.",
      "Stel de animaties in. Stappen: <b>Bouw in → Vervaag en schaal</b>, bij klik. Pijlen: <b>Bouw in → Veeg</b>, van links naar rechts. Volgorde (<b>Bouwvolgorde</b>): stap 1, pijl, stap 2, pijl, stap 3.",
      "Laat het icoon van stap 3 als laatste <b>pulseren</b> (<b>Actie → Pulseer</b>).",
      Q("Controleer.", F("Hoeveel dia's heeft je presentatie nu?", "11", "elf"))],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam.", submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 7. VIDEO, GELUID EN 3D ================= */
{ id: "h7", title: "7. Video, geluid en 3D", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Je leert een video en geluid toevoegen en instellen, en een 3D-object (USDZ) op een dia zetten en laten draaien.",
  goals: [
   "Ik kan een video invoegen en laten starten bij klik.",
   "Ik kan geluid of een jingle toevoegen, laten starten en het volume aanpassen.",
   "Ik gebruik alleen muziek en beelden waarvoor ik het recht heb.",
   "Ik kan uitleggen wat een USDZ-bestand is.",
   "Ik kan een 3D-object invoegen en laten draaien met een actie."],
  theory: `
<h2>1. Een video toevoegen</h2>
<div class="twocol"><div>
<ul>
<li>Klik in de werkbalk op <b>Media</b> → <b>Kies foto of video</b>, of sleep het bestand naar je dia.</li>
<li>Een video op internet? Kies <b>Voeg webvideo toe</b> en plak de link. Je hebt dan internet nodig tijdens je presentatie.</li>
</ul>
<h3>Instellen</h3>
<ol class="howto">
<li>Selecteer de video en ga naar het tabblad <b>Film</b>.</li>
<li>Kies bij <b>Start film</b>: <b>Bij klik</b> (jij kiest wanneer) of <b>Automatisch</b>.</li>
<li>Stel het volume in en knip eventueel het begin of het einde weg.</li>
</ol></div><div>${SHOT("KN12", "tabblad Film met de optie Start film")}</div></div>
${BELANGRIJK("een video start meestal <b>bij klik</b>, niet vanzelf. Zo kies jij het moment en schrikt niemand van het geluid.")}
${TIP("houd video's kort: maximaal 30 tot 60 seconden.")}

<h2>2. Geluid en muziek toevoegen</h2>
<div class="twocol"><div>
<ol class="howto">
<li>Klik op <b>Media</b> → <b>Kies muziek</b>, of sleep een geluidsbestand naar de dia.</li>
<li>Er verschijnt een luidspreker op de dia. Die zie je alleen tijdens het bewerken, niet tijdens het afspelen.</li>
<li>Selecteer het geluid en ga naar het tabblad <b>Audio</b>.</li>
<li>Zet <b>Start audio</b> op <b>Automatisch</b> (bv. een korte jingle) of <b>Bij klik</b>.</li>
<li>Pas het volume aan: muziek mag niet harder klinken dan je stem.</li>
</ol></div><div>${SHOT("KN13", "tabblad Audio met Start audio en volume")}</div></div>
<h3>Let op met geluid</h3>
<ul>
<li>Een korte jingle bij het begin van een dia werkt goed. Muziek tijdens je uitleg stoort.</li>
<li>Gebruik alleen muziek waarvoor je het recht hebt. Zoek “rechtenvrije muziek” of gebruik geluiden van je leerkracht.</li>
<li>Test altijd met de luidsprekers van de plaats waar je presenteert.</li>
</ul>
${IPAD("tik op <b>+</b> → <b>Media</b> → <b>Audio</b>. Tik op de luidspreker en daarna op het penseel voor de opties.")}

<h2>3. 3D-objecten (USDZ)</h2>
<p>Een <b>USDZ-bestand</b> is een 3D-model dat je kan draaien, bijvoorbeeld een dier, een toestel of een schaakstuk. Keynote toont zo'n bestand meteen.</p>
<ol class="howto">
<li>Sleep het .usdz-bestand vanuit de Finder naar je dia (of <b>Media → Kies bestand</b>).</li>
<li>Klik op het object. Je kan het draaien door te slepen en de grootte aanpassen.</li>
<li>Zet een donkere of effen achtergrond achter het object, zodat het goed opvalt.</li>
<li>Selecteer het object → <b>Animeer</b> → tabblad <b>Actie</b> → <b>Voeg een effect toe</b> → <b>Draai</b>.</li>
<li>Stel de duur in en laat het object langzaam ronddraaien.</li>
</ol>
${SHOT("KN14", "een 3D-object op een dia met het tabblad Actie en het effect Draai")}
${TIP("je leerkracht geeft je USDZ-bestanden via Smartschool.")}
${LET("een 3D-object maakt je bestand groot. Gebruik er maar één of twee.")}`,
  quiz: [
   { t: "tf", q: "Een video start in een presentatie best vanzelf zodra de dia verschijnt.", a: false, e: "Fout: meestal start een video bij klik. Zo kies jij het moment." },
   { t: "tf", q: "Je mag zomaar elk liedje van internet in je presentatie gebruiken.", a: false, e: "Fout: gebruik alleen muziek waarvoor je het recht hebt." },
   { t: "tf", q: "Een USDZ-bestand is een 3D-model dat je kan draaien.", a: true, e: "Juist." },
   { t: "tf", q: "Het volume van een jingle zet je best niet luider dan je stem.", a: true, e: "Juist: je publiek moet jou blijven horen." },
   { t: "mc", q: "Waar stel je in dat een video start bij klik?", o: ["Tabblad Film → Start film", "Tabblad Audio → Start audio", "Animeer → Overgang", "Tabblad Orden"], a: 0, e: "Bij een video is dat het tabblad Film." },
   { t: "mc", q: "Hoe laat je een 3D-object ronddraaien?", o: ["Animeer → Actie → Draai", "Animeer → Overgang → Oplossen", "Tabblad Orden → Draai", "Media → Kies muziek"], a: 0, e: "Draai is een actie: het object staat al op de dia en beweegt." },
   { t: "mc", q: "Wat is een nadeel van een webvideo?", o: ["Je hebt internet nodig tijdens je presentatie", "Je kan ze niet laten starten", "Ze is altijd te kort", "Ze werkt alleen op de iPad"], a: 0, e: "Een webvideo speelt van internet: zonder internet werkt ze niet." },
   { t: "uitleg", q: "Leg uit waarom een video in een presentatie best bij klik start.",
     kern: [{ t: "Jij kiest zelf het moment.", w: ["moment", "kiezen", "zelf", "wanneer", "klaar"] },
            { t: "Niemand schrikt van het geluid en je kan eerst iets vertellen.", w: ["schrik", "schrikt", "geluid", "vertellen", "uitleg", "rustig"] }],
     model: "Als de video bij klik start, kies ik zelf het moment. Ik kan eerst vertellen waarnaar het publiek moet kijken, en niemand schrikt van het geluid omdat de video plots begint." }
  ],
  exercises: [
   { title: "Schaakpresentatie deel 7: video, geluid en 3D", example: V("09"),
     task: ["Open je presentatie <b>Schaken_voornaam_naam</b>. Download uit Smartschool de film, de jingle en het 3D-schaakstuk (USDZ).",
      "<b>Welkom op het toernooi:</b> geef de dia de achtergrondkleur Nacht en zet de titel in het wit.",
      "Voeg de film in. Ze start <b>bij klik</b>, niet vanzelf (tabblad <b>Film</b>).",
      "Voeg de jingle toe. Ze start <b>automatisch</b> na de overgang. Zet het volume lager (tabblad <b>Audio</b>).",
      "Zet rechts twee korte regels uitleg: “De jingle speelt bij de start” en “Klik op de film om te starten”.",
      "<b>Wie is de koning?</b> Geef de dia een donkere achtergrond (Nacht) en zet de titel in het wit. Sleep het USDZ-bestand op de dia.",
      "Teken onder het schaakstuk een lichtere ovaal als podium en zet die naar achteren.",
      "Laat het schaakstuk langzaam ronddraaien: <b>Animeer → Actie → Draai</b>.",
      "Speel deze twee dia's af en controleer de film, de jingle en het draaien."],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam. De film, de jingle en het USDZ-bestand vind je in Smartschool.", submit: "Dien je presentatie <b>Schaken_voornaam_naam</b> in zoals ze nu is. Je werkt er in het volgende hoofdstuk verder aan." }
  ] },

/* ================= 8. SYNTHESE: SCHAKEN ================= */
{ id: "h8", title: "8. Afwerken: mijn schaakpresentatie", review: 10, lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Geen nieuwe theorie: je controleert je schaakpresentatie dia per dia, werkt ze af en dient ze in. De quiz herhaalt alles uit hoofdstuk 1 tot 7.",
  goals: [
   "Ik kan een presentatie starten, dia's beheren en dupliceren en een pdf maken (H1).",
   "Ik kan tekst opmaken, kleuren kiezen met een hexcode en een model maken met Wijzig dia-lay-out (H2).",
   "Ik kan iconen invoegen, even groot maken, uitlijnen, verdelen, groeperen en een schaduw geven (H3).",
   "Ik kan een rustige tabel en grafiek maken (H4).",
   "Ik kan een menudia met koppelingen bouwen (H5).",
   "Ik kan Magisch verplaatsen en bouwanimaties gebruiken (H6).",
   "Ik kan een video, een jingle en een 3D-object toevoegen en instellen (H7)."],
  theory: null,
  quiz: [
   { t: "mc", q: "Op elke dia moet onderaan “DE WERELD VAN SCHAKEN” en het dianummer staan. Wat is de snelste manier?", o: ["Met Wijzig dia-lay-out in het model zetten", "Op elke dia een tekstvak typen", "Kopiëren en plakken op elke dia", "In de presentatornotities typen"], a: 0, e: "In het model (Wijzig dia-lay-out) staat het automatisch op elke dia met die lay-out." },
   { t: "mc", q: "De titel moet in Goud (#E0A526). Wat typ je in het vak Hex-kleur?", o: ["E0A526", "#Goud", "Goud", "RGB"], a: 0, e: "Je typt de code zonder #." },
   { t: "mc", q: "De zes schaakstukken moeten exact even groot zijn en even ver uit elkaar staan. Welk tabblad gebruik je?", o: ["Orden", "Tekst", "Dia", "Animeer"], a: 0, e: "In het tabblad Orden vind je Grootte, Lijn uit en Verdeel." },
   { t: "mc", q: "Op de detaildia moet het paard vloeiend groter worden. Hoe maak je die dia?", o: ["Dupliceer de dia met de zes stukken en pas de kopie aan", "Voeg een nieuwe dia toe en sleep het paard er opnieuw op", "Kopieer alleen het paard naar een lege dia", "Gebruik de overgang Oplossen"], a: 0, e: "Magisch verplaatsen werkt alleen met objecten die op beide dia's staan." },
   { t: "mc", q: "In de tabel moeten de beste waarden opvallen. Wat doe je?", o: ["Gele vulling en vet, met een legende", "Alle cellen een andere kleur geven", "De tabel in 3D zetten", "De beste getallen groter typen dan de rest"], a: 0, e: "Gele vulling en vet, en een legende die uitlegt wat geel betekent." },
   { t: "mc", q: "Welke titel kies je voor de grafiek met de waarde van de stukken?", o: ["De dame is het sterkste stuk", "Waarde", "Grafiek", "Stukken"], a: 0, e: "De titel is de conclusie van de grafiek." },
   { t: "mc", q: "In de grafiek moet alleen de kolom van de dame geel zijn. Hoe kies je alleen die kolom?", o: ["Klik twee keer op de kolom", "Klik één keer op de kolom", "Selecteer de hele grafiek", "Via de legenda"], a: 0, e: "Twee keer klikken kiest alleen die ene kolom." },
   { t: "match", q: "Welke animatie hoort bij welk object op de dia “Zo win je een partij”?", p: [["Stap 1, 2 en 3", "Bouw in: Vervaag en schaal, bij klik"], ["De pijlen", "Bouw in: Veeg, van links naar rechts"], ["Het koningsicoon op het einde", "Actie: Pulseer"]], e: "Verschijnen = Bouw in. Bewegen terwijl het al op de dia staat = Actie." },
   { t: "mc", q: "De film op de toernooidia mag niet vanzelf starten. Wat kies je bij Start film?", o: ["Bij klik", "Automatisch", "Herhaal", "Geen"], a: 0, e: "Bij klik: jij kiest het moment." },
   { t: "mc", q: "Wat test je zeker voor je de presentatie indient?", o: ["Elke koppeling, de film en de jingle, door af te spelen", "Alleen of de titel goed staat", "Of het bestand groot genoeg is", "Niets: Keynote doet dat zelf"], a: 0, e: "Koppelingen, video en geluid werken alleen tijdens het afspelen. Test ze dus." }
  ],
  exercises: [
   { title: "Schaakpresentatie: afwerken en indienen", example: V("01"),
     task: [
     "Open je presentatie <b>Schaken_voornaam_naam</b>. Loop de lijst hieronder dia per dia af. Klopt iets niet? Kijk terug in de theorie van dat hoofdstuk.",
     "<b class=\"tg\">Titeldia</b> De achtergrond vult de hele dia. Titel op één regel in Avenir Next Heavy, Goud. Label, titel, ondertitel en naam links op één lijn. Drie iconen in drie groottes, met schaduw.",
     "<b class=\"tg\">Menu</b> Vier kaarten, exact even groot, uitgelijnd en verdeeld. Elke kaart heeft een koppeling. Rustige, gecentreerde dia.",
     "<b class=\"tg\">Waarom schaken?</b> Vier korte regels met ♟, veel witruimte. Infokaart in Ivoor met icoon, naam, label en groot getal, klein woord.",
     "<b class=\"tg\">Zes stukken</b> Zes iconen op één lijn, exact even groot, op gelijke afstand. Elke naam in de kleur van het icoon. Eén zin eronder.",
     "<b class=\"tg\">Het paard</b> Magisch verplaatsen vanuit de vorige dia: het paard groot, de eigenschappen ernaast, de andere vijf klein.",
     "<b class=\"tg\">Cijfers</b> Kopregel in Hout met witte tekst, afwisselende rijen in Ivoor, geen verticale lijnen, namen in hun kleur, drie gele cellen met een legende.",
     "<b class=\"tg\">Grafiek</b> De titel is de conclusie. Kolommen van groot naar klein, waarden erboven, geen legenda, geen rasterlijnen, één gele kolom.",
     "<b class=\"tg\">Animaties</b> Bouwvolgorde 1 tot 3. Stappen: Vervaag en schaal, bij klik. Pijlen: Veeg, van links naar rechts. Het laatste icoon pulseert.",
     "<b class=\"tg\">Toernooi</b> De film start bij klik. De jingle start na de overgang, met een aangepast volume.",
     "<b class=\"tg\">Koning</b> Een echt 3D-object dat je kan draaien, met een Draai-actie.",
     "<b class=\"tg\">Overal</b> Voettekst en dianummer op elke inhoudsdia. Eén rustige overgang. MENU-knoppen werken. De foto op de dia Bedankt heeft een bron.",
     "Speel de hele presentatie af. Test elke koppeling, de film en de jingle.",
     "Exporteer je presentatie als <b>pdf</b>."],
     start: null, startNote: "Je werkt verder in je presentatie Schaken_voornaam_naam.",
          submit: "Dien het <b>Keynote-bestand</b> en de <b>pdf</b> in via de uploadzone in Smartschool." }
  ] }

 ]}]
});
}
