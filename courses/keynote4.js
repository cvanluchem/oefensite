/* Cursus Keynote (4ICT) — presenteren voor je mini-GIP, 2e graad, schooljaar 26-27.
   Korte herhaling van de basis (3ICT), daarna presentatietechnieken: opbouw, ontwerp, spreken, AI.
   Thema van alle oefeningen: de eigen mini-GIP van de leerling. */
{
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const K = (...k) => k.map(x => `<kbd>${x}</kbd>`).join(" + ");
const IPAD = t => `<div class="info"><b>Op de iPad:</b> ${t}</div>`;
const TIP = t => `<div class="tip"><b>Tip:</b> ${t}</div>`;
const LET = t => `<div class="tip"><b>Let op:</b> ${t}</div>`;
const BELANGRIJK = t => `<div class="info"><b>Belangrijk:</b> ${t}</div>`;
const OPEN = (l, open) => ({ l, open });
const F = (l, ...a) => ({ l, a });
const Q = (s, ...v) => ({ s, v });

window.COURSES.push({
 id: "keynote4", vak: "4ICT", icon: "img/iconen/keynote.png", program: "Keynote", title: "Keynote", sub: "Presenteren voor je mini-GIP", color: "#1f6fd6", letter: "K",
 noExample: "Bij deze oefening is er geen voorbeeld: je werkt aan je eigen mini-GIP. Controleer je werk met de stappen van de opdracht.",
 groups: [{ name: "", chapters: [

/* ================= 1. HERHALING ================= */
{ id: "h1", title: "1. Herhaling: de basis van Keynote", lpd: "LPD 5 (ICT)",
  keys: [["⌘ + D", "Een object of dia dupliceren"], ["⌘ + Z", "Ongedaan maken"], ["Option + ⌘ + G", "Objecten groeperen"], ["Esc", "Het afspelen stoppen"]],
  intro: "Vorig jaar leerde je werken met Keynote. In dit hoofdstuk frissen we de belangrijkste handelingen op. Weet je iets niet meer? Gebruik het overzicht hieronder.",
  goals: [
   "Ik kan een presentatie starten in 16:9 en dia's toevoegen, dupliceren en verplaatsen.",
   "Ik kan tekst opmaken en kleuren kiezen met een hexcode.",
   "Ik kan objecten even groot maken, uitlijnen, verdelen en groeperen.",
   "Ik kan een rustige tabel en grafiek maken.",
   "Ik kan koppelingen, overgangen en bouwanimaties instellen.",
   "Ik kan een video of geluid laten starten bij klik."],
  theory: `
<h2>Overzicht: waar vind je wat?</h2>
<table class="info"><tr><th>Wat wil je doen?</th><th>Zo doe je het</th></tr>
<tr><td>Nieuwe presentatie</td><td><b>Archief → Nieuw</b> → thema <b>Wit</b> → formaat <b>Breedbeeld (16:9)</b>.</td></tr>
<tr><td>Dia toevoegen</td><td>Werkbalk → <b>+</b> → kies een lay-out.</td></tr>
<tr><td>Dia dupliceren</td><td>Rechtermuisklik op de miniatuur → <b>Dupliceer</b>, of ${K("⌘", "D")}.</td></tr>
<tr><td>Lay-out of achtergrond</td><td>Opmaak-zijpaneel → tabblad <b>Dia</b>.</td></tr>
<tr><td>Model voor alle dia's</td><td>Tabblad Dia → <b>Wijzig dia-lay-out</b>.</td></tr>
<tr><td>Tekst opmaken</td><td>Tabblad <b>Tekst</b>: lettertype, grootte, kleur, uitlijning, afstand.</td></tr>
<tr><td>Kleur met een hexcode</td><td>Kleurvak → kleurenwiel → <b>RGB-schuifregelaars</b> → <b>Hex-kleur</b>.</td></tr>
<tr><td>Uitlijnen en verdelen</td><td>Selecteer de objecten → tabblad <b>Orden</b> → <b>Lijn uit</b> en <b>Verdeel</b>.</td></tr>
<tr><td>Groeperen</td><td>Tabblad Orden → <b>Groepeer</b>, of ${K("Option", "⌘", "G")}.</td></tr>
<tr><td>Tabel of grafiek</td><td>Werkbalk → <b>Tabel</b> of <b>Diagram</b>.</td></tr>
<tr><td>Koppeling</td><td><b>Opmaak → Voeg koppeling toe → Dia</b>.</td></tr>
<tr><td>Overgang</td><td><b>Animeer</b> → tabblad <b>Overgang</b>.</td></tr>
<tr><td>Object laten verschijnen</td><td><b>Animeer</b> → <b>Bouw in</b>. Volgorde: <b>Bouwvolgorde</b>.</td></tr>
<tr><td>Video of geluid bij klik</td><td>Tabblad <b>Film</b> of <b>Audio</b> → <b>Start</b> → <b>Bij klik</b>.</td></tr>
<tr><td>Pdf maken</td><td><b>Archief → Exporteer naar → PDF</b>.</td></tr>
<tr><td>Iets ongedaan maken</td><td>${K("⌘", "Z")}.</td></tr>
<tr><td>Afspelen stoppen</td><td><kbd>Esc</kbd>.</td></tr></table>
${TIP("ben je iets vergeten? Kijk in de Keynote-cursus van 3ICT. De theorie staat er nog.")}`,
  quiz: [
   { t: "mc", q: "Welk formaat kies je voor een presentatie op een beamer?", o: ["Breedbeeld (16:9)", "Standaard (4:3)", "A4", "Vierkant"], a: 0, e: "Schermen en beamers zijn breed." },
   { t: "mc", q: "Waar maak je een model voor al je dia's?", o: ["Tabblad Dia → Wijzig dia-lay-out", "Tabblad Tekst", "Animeer", "Archief → Nieuw"], a: 0, e: "Met Wijzig dia-lay-out pas je de lay-out zelf aan: alle dia's met die lay-out veranderen mee." },
   { t: "mc", q: "Welk tabblad gebruik je om objecten uit te lijnen en te verdelen?", o: ["Orden", "Stijl", "Tekst", "Dia"], a: 0, e: "Lijn uit en Verdeel staan in het tabblad Orden." },
   { t: "match", q: "Koppel elke animatie aan wat ze doet.", p: [["Overgang", "Effect tussen twee dia's"], ["Bouw in", "Een object verschijnt"], ["Actie", "Een object beweegt terwijl het op de dia staat"], ["Bouw uit", "Een object verdwijnt"]], e: "Overgang = tussen dia's, de andere drie = op een object." },
   { t: "mc", q: "Welk diagram kies je om een evolutie in de tijd te tonen?", o: ["Lijndiagram", "Cirkeldiagram", "Kolomdiagram", "Tabel"], a: 0, e: "Een lijn toont hoe iets verandert in de tijd." },
   { t: "tf", q: "Koppelingen werken alleen tijdens het afspelen.", a: true, e: "Juist: test ze dus altijd door af te spelen." },
   { t: "mc", q: "Waarom dupliceer je een dia voor Magisch verplaatsen?", o: ["Het werkt alleen met objecten die op beide dia's staan", "Dat is sneller om te typen", "Anders kan je geen overgang kiezen", "Dan wordt de dia breder"], a: 0, e: "Keynote laat dezelfde objecten bewegen van de ene naar de andere dia." },
   { t: "uitleg", q: "Leg uit wat het verschil is tussen een overgang en een bouwanimatie.",
     kern: [{ t: "Een overgang gebeurt tussen twee dia's.", w: ["tussen", "dia's", "volgende dia", "dia naar"] },
            { t: "Een bouwanimatie gebeurt op één object op de dia: verschijnen, bewegen of verdwijnen.", w: ["object", "verschijnt", "verschijnen", "verdwijnt", "beweegt", "op de dia"] }],
     model: "Een overgang is het effect als je van de ene dia naar de volgende gaat. Een bouwanimatie gebeurt op één object op de dia: het verschijnt (Bouw in), beweegt (Actie) of verdwijnt (Bouw uit)." }
  ],
  exercises: [
   { title: "Opfrisoefening Mijn studierichting",
     task: ["Maak een nieuwe presentatie (thema Wit, 16:9) met de naam <b>Studierichting_voornaam_naam</b>.",
      "Maak met <b>Wijzig dia-lay-out</b> een eenvoudig model: een achtergrondkleur met een hexcode, een lettertype voor de titel en een kleine voettekst met je naam.",
      "Dia 1: titeldia met de naam van je studierichting.",
      "Dia 2: “Wat leer je?” met maximaal vier steekwoorden en een eigen opsommingsteken.",
      "Dia 3: drie iconen of foto's die bij je richting passen, even groot, uitgelijnd en verdeeld, met een bronvermelding.",
      "Dia 4: een kleine tabel met je vakken en het aantal uren per week (maximaal 6 rijen).",
      "Dia 5: “Bedankt!”.",
      "Kies één rustige overgang voor alle dia's en laat de steekwoorden op dia 2 één voor één verschijnen.",
      "Speel af en controleer alles."], start: null }
  ] },

/* ================= 2. EEN GOEDE PRESENTATIE ================= */
{ id: "h2", title: "2. Een goede presentatie: inhoud en opbouw", lpd: "LPD 5 (ICT)",
  keys: [],
  intro: "Een goede presentatie begint niet in Keynote, maar in je hoofd en op papier. Je leert waarom je presenteert, voor wie, wat je kernboodschap is en hoe je een logische opbouw maakt met een storyboard. Je past dit meteen toe op je mini-GIP.",
  goals: [
   "Ik ken de drie doelen van een presentatie: informeren, overtuigen en tonen.",
   "Ik beantwoord drie vragen voor ik begin: wie is mijn publiek, wat is mijn kernboodschap en hoe lang mag het duren.",
   "Ik kan mijn kernboodschap in één zin schrijven.",
   "Ik ken de opbouw van een presentatie: inleiding, kern en slot.",
   "Ik maak eerst een storyboard op papier en pas daarna mijn dia's.",
   "Ik leg eerst de inhoud vast, daarna pas de opmaak."],
  theory: `
<h2>1. Waarom maak je een presentatie?</h2>
<p>Een presentatie is meer dan een reeks mooie dia's. Je brengt een <b>boodschap</b> over aan je <b>publiek</b>. Meestal heb je één van deze drie doelen:</p>
<table class="info"><tr><th>Doel</th><th>Wat wil je bereiken?</th><th>Voorbeeld</th></tr>
<tr><td><b>Informeren</b></td><td>Het publiek iets leren of uitleggen.</td><td>Een uiteenzetting over je stage.</td></tr>
<tr><td><b>Overtuigen</b></td><td>Het publiek van iets overtuigen of tot actie aanzetten.</td><td>Een voorstel voor een nieuw product.</td></tr>
<tr><td><b>Tonen</b></td><td>Resultaten of werk laten zien.</td><td>De voorstelling van je mini-GIP.</td></tr></table>
${BELANGRIJK("de dia's zijn niet de presentatie. <b>Jij</b> bent de presentatie. De dia's ondersteunen je verhaal, ze vervangen het niet.")}

<h2>2. Eerst nadenken: drie vragen</h2>
<p>Goede presentatoren openen Keynote pas als ze deze drie vragen beantwoord hebben.</p>
<table class="info"><tr><th>Vraag</th><th>Waar denk je aan?</th><th>Voorbeeld mini-GIP</th></tr>
<tr><td><b>1. Wie is mijn publiek?</b></td><td>Wat weten ze al? Wat vinden ze interessant? Hoe groot is de groep? Voor een jury gebruik je andere woorden dan voor klasgenoten.</td><td>De jury: twee leerkrachten en iemand van buiten de school.</td></tr>
<tr><td><b>2. Wat is mijn kernboodschap?</b></td><td>Wat moet het publiek na afloop weten, denken of doen? Schrijf het in <b>één zin</b>.</td><td>“Ons project toont dat je met een goede planning een schoolevent zonder stress organiseert.”</td></tr>
<tr><td><b>3. Hoe lang mag het duren?</b></td><td>Reken ongeveer 1 à 2 minuten per dia. Liever kort en krachtig dan lang en saai.</td><td>10 minuten, dus ongeveer 6 à 8 dia's.</td></tr></table>
${TIP("schrijf je kernboodschap op een papiertje en leg het naast je computer. Past een dia niet bij die boodschap? Dan hoort ze niet in je presentatie.")}
<ul>
<li>Je <b>publiek</b> bepaalt je woorden en hoeveel uitleg je geeft.</li>
<li>Je <b>kernboodschap</b> bepaalt welke dia's je maakt en welke je weglaat.</li>
<li>Je <b>tijd</b> bepaalt hoeveel dia's je maakt.</li>
</ul>

<h2>3. De opbouw: inleiding, kern en slot</h2>
<p>Een goede presentatie is zoals een verhaal: met een begin, een midden en een einde.</p>
<table class="info"><tr><th>Inleiding (± 10%)</th><th>Kern (± 80%)</th><th>Slot (± 10%)</th></tr>
<tr><td>De aandacht trekken, het onderwerp noemen en zeggen wat er komt.</td><td>Twee tot vier hoofdpunten. Elk punt krijgt een eigen dia of eigen dia's.</td><td>Samenvatten, je kernboodschap herhalen, bedanken en vragen beantwoorden.</td></tr></table>
<h3>Zo trek je de aandacht in je inleiding</h3>
<ul>
<li>Een verrassend cijfer: “Vorig jaar gooiden we op school 3000 plastic flesjes weg.”</li>
<li>Een vraag aan het publiek: “Wie van jullie heeft al eens een event georganiseerd?”</li>
<li>Een foto die alles zegt.</li>
</ul>

<h2>4. Eerst een storyboard</h2>
<p>Een <b>storyboard</b> is een schets op papier van al je dia's. Zo bouw je eerst je verhaal, en pas daarna je dia's.</p>
<ol class="howto">
<li>Teken rechthoeken op papier, één voor elke dia.</li>
<li>Schrijf de titel van de dia erboven.</li>
<li>Noteer kort wat erop komt: een beeld, een paar steekwoorden, een cijfer …</li>
<li>Controleer de volgorde: loopt je verhaal logisch van inleiding naar slot?</li>
<li>Open pas dan Keynote en maak je dia's.</li>
</ol>
${LET("begin je meteen in Keynote te typen? Dan zet je te veel tekst op je dia's en bouw je geen verhaal.")}
${BELANGRIJK("eerst de <b>inhoud</b>, dan de <b>opmaak</b>. Dat heet ook het <b>KISS-principe</b>: Keep It Short and Simple. Houd het kort en eenvoudig.")}`,
  quiz: [
   { t: "mc", q: "Wat is de taak van de dia's?", o: ["Jouw verhaal ondersteunen", "De volledige tekst van je verhaal tonen", "Het publiek laten lachen met animaties", "Je zenuwen verbergen"], a: 0, e: "Jij bent de presentatie. De dia's ondersteunen je verhaal." },
   { t: "mc", q: "Welke vraag stel je eerst, nog voor je Keynote opent?", o: ["Wie is mijn publiek en wat wil ik zeggen?", "Welk thema vind ik mooi?", "Welke animatie gebruik ik?", "Hoeveel foto's plaats ik?"], a: 0, e: "Eerst nadenken over je publiek, je kernboodschap en je tijd." },
   { t: "match", q: "Koppel elk doel aan het juiste voorbeeld.", p: [["Informeren", "Een uiteenzetting over je stage"], ["Overtuigen", "Een voorstel voor een nieuw product"], ["Tonen", "De voorstelling van je mini-GIP"]], e: "Informeren = uitleggen, overtuigen = iemand iets laten doen of denken, tonen = resultaten laten zien." },
   { t: "match", q: "Koppel elk begrip aan de juiste omschrijving.", p: [["Publiek", "De groep mensen naar wie je presentatie gericht is"], ["Kernboodschap", "Eén zin die samenvat wat het publiek moet onthouden"], ["Storyboard", "Een schets op papier van al je dia's"], ["Contrast", "Het verschil in kleur tussen tekst en achtergrond"]], e: "Deze vier begrippen gebruik je bij elke presentatie." },
   { t: "tf", q: "Je maakt eerst een storyboard en daarna pas je dia's.", a: true, e: "Juist: eerst je verhaal, dan je dia's." },
   { t: "tf", q: "In het slot van je presentatie herhaal je je kernboodschap.", a: true, e: "Juist: zo onthoudt het publiek ze." },
   { t: "mc", q: "Je hebt 10 minuten. Ongeveer hoeveel dia's maak je?", o: ["6 à 8", "2", "25", "40"], a: 0, e: "Reken 1 à 2 minuten per dia." },
   { t: "volgorde", q: "Zet de onderdelen van een presentatie in de juiste volgorde.", items: ["Aandacht trekken en het onderwerp noemen", "Twee tot vier hoofdpunten uitleggen", "Samenvatten en de kernboodschap herhalen", "Bedanken en vragen beantwoorden"], e: "Inleiding, kern, slot." },
   { t: "mc", q: "Wat betekent het KISS-principe?", o: ["Keep It Short and Simple: houd het kort en eenvoudig", "Gebruik zoveel mogelijk kleuren", "Zet alles op één dia", "Kies het mooiste thema"], a: 0, e: "Kort en eenvoudig: eerst de inhoud, dan een sobere opmaak." },
   { t: "uitleg", q: "Leg uit waarom je eerst een storyboard maakt voor je in Keynote begint.",
     kern: [{ t: "Zo bouw je eerst een logisch verhaal.", w: ["verhaal", "volgorde", "logisch", "opbouw", "inhoud"] },
            { t: "Anders zet je te veel tekst op je dia's.", w: ["te veel tekst", "tekst", "typen", "druk", "volzinnen"] }],
     model: "Met een storyboard denk ik eerst na over mijn verhaal en de volgorde van mijn dia's: loopt het logisch van inleiding naar slot? Als ik meteen in Keynote begin, ga ik te veel tekst typen en bouw ik geen verhaal." }
  ],
  exercises: [
   { title: "Oefening Kernboodschap van mijn mini-GIP",
     task: ["Beantwoord de drie vragen voor je eigen mini-GIP-presentatie. Typ je antwoorden in de vakjes.",
      Q("Vraag 1", OPEN("Wie is mijn publiek? Wat weten ze al?", "Bijvoorbeeld: de jury, twee leerkrachten en iemand van buiten de school. Ze kennen ons project nog niet, dus ik leg de begrippen kort uit.")),
      Q("Vraag 2", OPEN("Wat is mijn kernboodschap (in één zin)?", "Bijvoorbeeld: “Ons project toont dat je met een goede planning een schoolevent zonder stress organiseert.” Eén zin, met wat de jury moet onthouden.")),
      Q("Vraag 3", OPEN("Hoe lang mag mijn presentatie duren en hoeveel dia's maak ik dan?", "Bijvoorbeeld: 10 minuten, dus ongeveer 6 à 8 dia's (1 à 2 minuten per dia).")),
      Q("Vraag 4", OPEN("Hoe ga ik de aandacht trekken in mijn inleiding?", "Bijvoorbeeld met een verrassend cijfer uit mijn project, een vraag aan de jury of een sterke foto.")),
      "Schrijf je kernboodschap op een papiertje. Je hebt het nodig bij de volgende oefeningen."], start: null, startNote: "Geen bestand: je vult de vakjes hieronder in.", submit: "Niets indienen. Je antwoorden blijven bewaard op dit toestel." , klas: true },
   { title: "Oefening Storyboard van mijn mini-GIP",
     task: ["Teken op papier een storyboard van je mini-GIP-presentatie: één rechthoek per dia.",
      "Zet boven elke rechthoek de titel van de dia. Noteer erin wat er komt: een beeld, maximaal vier steekwoorden of een cijfer.",
      "Duid met een kleur aan welke dia's bij de inleiding, de kern en het slot horen. Zijn er twee tot vier hoofdpunten in de kern?",
      "Controleer: past elke dia bij je kernboodschap? Schrap de dia's die niet passen.",
      "Neem een foto van je storyboard en dien die in."], start: null, startNote: "Geen bestand: je werkt op papier.", submit: "Dien de <b>foto van je storyboard</b> in via de uploadzone in Smartschool." },
   { title: "Oefening Verbeter de dia",
     task: ["Een leerling wil met deze dia vertellen over haar stage in een bakkerij. Lees de dia hieronder.<div class=\"copybox\" style=\"margin-top:8px\"><b>STAGE BIJ DE BAKKERIJ – MIJN ERVARINGEN EN WAT IK GELEERD HEB</b><br>Tijdens mijn stage bij de bakkerij heb ik drie weken gewerkt. Ik moest elke ochtend om vier uur opstaan en heb geleerd hoe je brood bakt, taarten versiert en klanten helpt aan de toonbank. Mijn mentor heette Marc en hij was heel vriendelijk. De sfeer was gezellig, ik heb veel nieuwe dingen geleerd, en het werk was soms zwaar maar ook leuk. Ik zou het zeker aanraden aan andere leerlingen die een stage zoeken.</div>",
      Q("Vraag 1", OPEN("Noem drie problemen van deze dia.", "Te veel tekst en volzinnen in plaats van steekwoorden; een lange titel volledig in hoofdletters (leest moeilijk); geen beeld; meer dan één boodschap op één dia.")),
      Q("Vraag 2", OPEN("Herschrijf de inhoud in maximaal vier steekwoorden of korte zinnen.", "Bijvoorbeeld: titel “Mijn stage in de bakkerij” met: 3 weken, start om 4 uur · Brood bakken en taarten versieren · Klanten helpen · Zwaar, maar een aanrader!")),
      Q("Vraag 3", OPEN("Welke afbeelding zou je op de dia zetten?", "Bijvoorbeeld een eigen foto van de leerling aan het werk in de bakkerij, of een foto van vers brood of een versierde taart (met bronvermelding als het niet je eigen foto is).")),
      "Maak in Keynote de verbeterde dia en bewaar ze als <b>Bakkerij_voornaam_naam</b>."], start: null },
   { title: "Oefening Beoordeel een presentatie", bonus: true, klas: true,
     task: ["Bekijk een korte presentatie (maximaal 5 minuten) die je leerkracht kiest.",
      "Geef een score van 1 (slecht) tot 5 (uitstekend) voor: de kernboodschap was duidelijk, de dia's hadden weinig tekst, tekst en beelden waren leesbaar, kleuren en lettertypes pasten bij elkaar, de spreker keek naar het publiek, het tempo was goed.",
      Q("Schrijf één top en één tip.", OPEN("Top: wat was heel goed?", "Bijvoorbeeld: de spreker begon met een verrassend cijfer en keek veel naar het publiek."), OPEN("Tip: wat kan beter?", "Bijvoorbeeld: op dia 3 stond te veel tekst. Beter vier steekwoorden en een foto.")),
      "Vergelijk met een klasgenoot. Zijn jullie het eens?"], start: null, startNote: "Geen bestand.", submit: "Niets indienen." }
  ] },

/* ================= 3. ONTWERP ================= */
{ id: "h3", title: "3. Een goede dia: ontwerp en model", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [["Option + ⌘ + G", "Objecten groeperen"]],
  intro: "Je leert hoe een nette, professionele dia eruitziet: weinig tekst, veel witruimte, een eigen kleurenpalet, goede lettertypes en sterke beelden. Je maakt een model (huisstijl) voor je mini-GIP.",
  goals: [
   "Ik volg de regels voor een goede dia.",
   "Ik kies een kleurenpalet van drie tot vijf kleuren met goed contrast.",
   "Ik gebruik maximaal twee lettertypes.",
   "Ik gebruik scherpe, grote beelden zonder ze uit te rekken en ik vermeld de bron.",
   "Ik lijn alles netjes uit en ben consequent op alle dia's.",
   "Ik maak een model voor mijn mini-GIP met Wijzig dia-lay-out."],
  theory: `
<h2>1. De regels voor een goede dia</h2>
<div class="twocol"><div><ul>
<li><b>Eén boodschap per dia.</b> Twee dingen vertellen? Maak twee dia's.</li>
<li><b>Steekwoorden</b>, geen volzinnen. Je publiek leest sneller dan jij praat.</li>
<li><b>Groot genoeg:</b> gewone tekst minstens 24 pt, titels groter.</li>
<li><b>Weinig tekst:</b> maximaal vier korte regels.</li>
<li><b>Veel witruimte.</b> Een bijna lege dia geeft rust.</li>
<li><b>Een beeld</b> zegt meer dan een alinea.</li>
<li><b>Consequent:</b> dezelfde lettertypes, kleuren en plaats van de titel op alle dia's.</li>
</ul></div><div>
<table class="info"><tr><th>✗ Te druk</th><th>✓ Duidelijk</th></tr>
<tr><td style="font-size:13px"><b>Onze school: geschiedenis en cijfers</b><br>Onze school werd opgericht in 1962 en telt nu meer dan 900 leerlingen, 120 leerkrachten en 25 vakken verdeeld over drie campussen. Er zijn zes studierichtingen, een leerlingenraad, een sportdag en nog veel meer.</td><td><b>Onze school in cijfers</b><br><span style="font-size:22px"><b>900</b></span> leerlingen<br><span style="font-size:22px"><b>120</b></span> leerkrachten<br><span style="font-size:22px"><b>6</b></span> studierichtingen</td></tr></table>
</div></div>

<h2>2. Kleur</h2>
<ul>
<li>Kies een <b>kleurenpalet</b> van drie tot vijf kleuren: een hoofdkleur, een accentkleur, een achtergrondkleur en een tekstkleur. Noteer de hexcodes.</li>
<li>Zorg voor <b>contrast</b>: donkere tekst op een lichte achtergrond, of lichte tekst op een donkere achtergrond.</li>
<li>Bewaar je <b>accentkleur</b> voor wat echt moet opvallen, zoals één belangrijk cijfer of woord.</li>
<li>Past je project bij een bedrijf of organisatie? Gebruik dan hun kleuren, dat is hun <b>huisstijl</b>.</li>
</ul>
${LET("rood op groen of geel op wit is moeilijk leesbaar. Test je dia's ook op de beamer: kleuren zien er daar vaak lichter uit.")}

<h2>3. Letters</h2>
<ul>
<li>Gebruik <b>maximaal twee lettertypes</b>: één voor titels en één voor gewone tekst.</li>
<li>Kies een duidelijk, rustig lettertype. Een speels of sierlijk lettertype is moeilijk te lezen van ver.</li>
<li>Schrijf geen lange zinnen in HOOFDLETTERS: dat leest moeilijk.</li>
</ul>

<h2>4. Beelden</h2>
<ul>
<li>Gebruik <b>scherpe, grote</b> afbeeldingen. Een wazige foto ziet er slordig uit.</li>
<li>Rek een foto <b>nooit</b> uit: houd de verhoudingen gelijk. Snijd bij met een masker.</li>
<li>Liefst <b>eigen foto's</b> van je project. Dat is sterker dan een foto van internet.</li>
<li>Vermeld de <b>bron</b> klein onderaan de dia. Afbeeldingen van anderen zijn beschermd door het <b>auteursrecht</b>.</li>
<li>Staan er mensen op je foto? Vraag eerst <b>toestemming</b> (portretrecht).</li>
</ul>

<h2>5. Netjes en consequent</h2>
<ul>
<li>Lijn alles uit met het tabblad <b>Orden</b>: <b>Lijn uit</b> en <b>Verdeel</b>. Op het oog is het nooit precies.</li>
<li>De titel staat op elke dia op dezelfde plaats.</li>
<li>Kies <b>één</b> rustige overgang en gebruik die overal.</li>
<li>Animatie alleen met een doel: stap voor stap tonen of iets laten opvallen.</li>
</ul>

<h2>6. Een model voor je mini-GIP</h2>
<p>Een <b>model</b> zorgt dat al je dia's automatisch dezelfde opmaak hebben. Zo werk je sneller en ziet alles er professioneel uit.</p>
<ol class="howto">
<li>Klik onderaan het tabblad <b>Dia</b> op <b>Wijzig dia-lay-out</b>.</li>
<li>Kies links een lay-out, bijvoorbeeld <b>Titel en opsommingstekens</b>.</li>
<li>Pas aan: achtergrondkleur, lettertype en kleur van de titel, plaats van de titel, een voettekst met de naam van je project en het dianummer.</li>
<li>Doe hetzelfde voor de lay-outs <b>Titel</b> en <b>Alleen titel</b>.</li>
<li>Klik op <b>Gereed</b>. Elke nieuwe dia krijgt nu automatisch je huisstijl.</li>
</ol>
${SHOT("KG1", "het venster Wijzig dia-lay-out met links de lijst met lay-outs")}`,
  quiz: [
   { t: "tf", q: "Een dia met veel tekst is altijd duidelijker.", a: false, e: "Fout: weinig tekst en steekwoorden zijn duidelijker." },
   { t: "tf", q: "Hoe meer verschillende lettertypes, hoe professioneler je presentatie eruitziet.", a: false, e: "Fout: maximaal twee lettertypes." },
   { t: "tf", q: "Bij een donkere achtergrond gebruik je best lichte tekst.", a: true, e: "Juist: dat geeft een goed contrast." },
   { t: "mc", q: "Waarvoor gebruik je je accentkleur?", o: ["Voor wat echt moet opvallen, zoals één belangrijk cijfer", "Voor alle tekst", "Voor de achtergrond van elke dia", "Voor de voettekst"], a: 0, e: "Een accentkleur valt alleen op als je ze spaarzaam gebruikt." },
   { t: "mc", q: "Je gebruikt een foto van een website. Wat moet je zeker doen?", o: ["De bron vermelden", "De foto uitrekken tot de dia vol is", "De foto in zwart-wit zetten", "Niets, alles op internet is gratis"], a: 0, e: "Afbeeldingen van anderen zijn beschermd door het auteursrecht: vermeld de bron." },
   { t: "mc", q: "Je wil een foto van klasgenoten in je presentatie zetten. Wat doe je eerst?", o: ["Toestemming vragen", "De foto bijsnijden", "De foto vergroten", "Niets"], a: 0, e: "Portretrecht: mensen moeten toestemming geven." },
   { t: "mc", q: "Wat is het voordeel van een model met Wijzig dia-lay-out?", o: ["Alle dia's krijgen automatisch dezelfde opmaak", "De presentatie wordt korter", "Je hebt geen titels meer nodig", "De animaties starten vanzelf"], a: 0, e: "Met een model is alles consequent, en je werkt sneller." },
   { t: "mc", q: "Hoeveel kleuren heeft een goed kleurenpalet?", o: ["Drie tot vijf", "Eén", "Tien", "Zoveel als je wil"], a: 0, e: "Drie tot vijf kleuren: hoofdkleur, accent, achtergrond en tekst." },
   { t: "uitleg", q: "Leg uit waarom een consequente opmaak (overal dezelfde kleuren, lettertypes en plaats van de titel) belangrijk is.",
     kern: [{ t: "Het ziet er professioneel en rustig uit.", w: ["professioneel", "rustig", "netjes", "verzorgd", "mooi"] },
            { t: "Het publiek wordt niet afgeleid en kan zich op de inhoud richten.", w: ["afgeleid", "afleiden", "inhoud", "aandacht", "verhaal", "zoeken"] }],
     model: "Als alle dia's dezelfde kleuren, lettertypes en plaats van de titel hebben, ziet de presentatie er rustig en professioneel uit. Het publiek moet niet telkens zoeken en wordt niet afgeleid, zodat het zich op mijn verhaal kan richten." }
  ],
  exercises: [
   { title: "Oefening Het model van mijn mini-GIP",
     task: ["Maak een nieuwe presentatie (thema Wit, 16:9) met de naam <b>MiniGIP_voornaam_naam</b>. Je werkt hierin verder tot het einde van de cursus.",
      "Kies een kleurenpalet van vier kleuren dat bij je project past. Noteer de hexcodes.",
      Q("Noteer je keuzes.", OPEN("Mijn vier hexcodes", "Bijvoorbeeld: hoofdkleur #2E5E4E, accent #F2A541, tekst #1E1E1E, achtergrond #F5F1E8. Controleer het contrast tussen tekst en achtergrond."), OPEN("Mijn twee lettertypes", "Bijvoorbeeld: Avenir Next Heavy voor titels en Avenir Next voor gewone tekst. Rustig en goed leesbaar.")),
      "Pas met <b>Wijzig dia-lay-out</b> de lay-outs <b>Titel</b>, <b>Titel en opsommingstekens</b> en <b>Alleen titel</b> aan: achtergrond, lettertypes, kleur en plaats van de titel.",
      "Zet in het model een kleine voettekst met de naam van je project, en zet het dianummer aan.",
      "Maak drie testdia's (één per lay-out) en controleer dat je huisstijl automatisch op elke dia staat.",
      "Speel af op het grote scherm in de klas. Is alles leesbaar, ook achteraan?"], start: null },
   { title: "Oefening Van tekst naar dia",
     task: ["Kies uit je mini-GIP een stuk tekst van minstens vijf zinnen (bijvoorbeeld uit je verslag).",
      "Maak er met je model één of twee dia's van: maximaal vier steekwoorden per dia, minstens 24 pt.",
      "Zet er een sterk beeld bij: liefst een eigen foto van je project. Een foto van internet krijgt een bronvermelding.",
      "Laat één belangrijk cijfer opvallen met <b>groot getal, klein woord</b> in je accentkleur.",
      "Lijn alles uit met <b>Lijn uit</b> en <b>Verdeel</b>.",
      "Dien de presentatie <b>MiniGIP_voornaam_naam</b> in."], start: null, startNote: "Je werkt verder in je presentatie MiniGIP_voornaam_naam." }
  ] },

/* ================= 4. PRESENTEREN ================= */
{ id: "h4", title: "4. Presenteren: spreken voor publiek", lpd: "LPD 5 (ICT)",
  keys: [["B", "Het scherm even zwart zetten (en terug)"], ["Esc", "Het afspelen stoppen"]],
  intro: "Ook de mooiste dia's redden een presentatie niet als je ze niet goed brengt. Je leert presentatornotities gebruiken, je techniek voorbereiden, rustig spreken en reageren als er iets misloopt.",
  goals: [
   "Ik kan presentatornotities met steekwoorden toevoegen.",
   "Ik bereid mijn techniek voor met een checklist.",
   "Ik weet wat ik doe voor, tijdens en na mijn presentatie.",
   "Ik kan tijdens het afspelen het scherm zwart zetten met B.",
   "Ik weet wat ik doe als er iets misloopt.",
   "Ik kan feedback geven met een top en een tip."],
  theory: `
<h2>1. Presentatornotities</h2>
<div class="twocol"><div>
<p>Onder je dia kan je notities typen die alleen jij ziet. Schrijf er <b>steekwoorden</b> in, geen volledige tekst.</p>
<ol class="howto">
<li>Kies <b>Weergave → Toon presentatornotities</b>.</li>
<li>Klik in het vak onder de dia en typ je steekwoorden.</li>
<li>Tijdens het presenteren zie je de notities als je een tweede scherm gebruikt (de <b>presentatormodus</b>).</li>
</ol></div><div>${SHOT("KG2", "een dia met het notitievak eronder en steekwoorden erin")}</div></div>

<h2>2. Techniek: controleer vooraf</h2>
<ul class="checklist">
<li>☐ Laptop of iPad opgeladen, laadkabel bij de hand.</li>
<li>☐ De juiste kabel of adapter (of AirPlay) voor het scherm.</li>
<li>☐ Geluid getest, op de plaats zelf.</li>
<li>☐ Een kopie van je presentatie (pdf of op een USB-stick) voor als het misloopt.</li>
<li>☐ Je presentatie begint op de eerste dia.</li>
<li>☐ Meldingen op je toestel staan uit.</li>
</ul>

<h2>3. Tijdens het afspelen</h2>
<table class="info"><tr><th>Wat wil je?</th><th>Zo doe je het</th></tr>
<tr><td>Volgende of vorige dia</td><td>Pijl rechts of links, of klik. Op de iPad veeg of tik je.</td></tr>
<tr><td>Scherm even zwart</td><td>Druk op <kbd>B</kbd>. Nog eens <kbd>B</kbd> om terug te gaan. Handig als je even zonder dia wil praten.</td></tr>
<tr><td>Stoppen</td><td>Druk op <kbd>Esc</kbd>.</td></tr>
<tr><td>Naar een bepaalde dia</td><td>Gebruik je menudia met koppelingen.</td></tr></table>

<h2>4. Spreken</h2>
<table class="info"><tr><th>Voor je presentatie</th><th>Tijdens je presentatie</th><th>Na je presentatie</th></tr>
<tr><td><ul><li>Oefen hardop, minstens twee keer.</li><li>Time jezelf: blijf je binnen de tijd?</li><li>Schrijf steekwoorden op een kaartje of in je notities, niet je hele tekst.</li></ul></td>
<td><ul><li>Kijk naar je publiek, niet naar het scherm.</li><li>Praat rustig en las pauzes in.</li><li>Lees niet voor wat op de dia staat.</li><li>Sta rechtop en gebruik je handen.</li></ul></td>
<td><ul><li>Vraag of er vragen zijn.</li><li>Antwoord kort. Weet je het niet? Zeg het eerlijk.</li><li>Vraag feedback en leer ervan.</li></ul></td></tr></table>
${TIP("zenuwachtig? Dat is normaal. Adem diep in voor je begint, zoek een vriendelijk gezicht en begin langzaam. Oefenen is de beste manier tegen zenuwen.")}
${BELANGRIJK("het publiek onthoudt vooral je kernboodschap en hoe jij overkomt. Details onthouden ze nauwelijks.")}

<h2>5. Als er iets misloopt</h2>
<table class="info"><tr><th>Probleem</th><th>Wat doe je?</th></tr>
<tr><td>Je vergeet wat je wil zeggen.</td><td>Kijk naar je steekwoorden, adem rustig in en ga verder.</td></tr>
<tr><td>De techniek werkt niet.</td><td>Blijf rustig. Presenteer vanuit je pdf of vertel je verhaal zonder dia's.</td></tr>
<tr><td>Iemand stelt een vraag waarop je het antwoord niet weet.</td><td>Zeg eerlijk dat je het niet weet en dat je het opzoekt.</td></tr>
<tr><td>Je tijd is bijna om.</td><td>Spring naar je slot. Je kernboodschap breng je altijd.</td></tr></table>
${BELANGRIJK("het publiek merkt veel minder fouten dan jij denkt. Blijf rustig doorpraten.")}`,
  quiz: [
   { t: "tf", q: "Je leest best de tekst van je dia voor aan het publiek.", a: false, e: "Fout: je publiek kan zelf lezen. Jij vertelt het verhaal erbij." },
   { t: "mc", q: "Wat schrijf je in je presentatornotities?", o: ["Steekwoorden", "Je volledige tekst", "Niets", "De hexcodes van je kleuren"], a: 0, e: "Steekwoorden helpen je herinneren, zonder dat je gaat voorlezen." },
   { t: "mc", q: "Je wil even praten zonder dat je publiek naar de dia kijkt. Wat doe je?", o: ["Druk op B", "Druk op Esc", "Sluit de laptop", "Ga naar de laatste dia"], a: 0, e: "B zet het scherm zwart. Nog eens B en je dia is terug." },
   { t: "mc", q: "De beamer werkt niet. Wat doe je?", o: ["Rustig blijven en presenteren vanuit je pdf of zonder dia's", "Stoppen met je presentatie", "Boos worden op de techniek", "Een nieuwe presentatie maken"], a: 0, e: "Daarom heb je altijd een pdf-kopie en ken je je verhaal." },
   { t: "mc", q: "Iemand stelt een vraag en je weet het antwoord niet. Wat doe je?", o: ["Eerlijk zeggen dat je het niet weet en het opzoekt", "Snel iets verzinnen", "Doen alsof je de vraag niet hoorde", "Naar de volgende dia gaan"], a: 0, e: "Eerlijk zijn komt veel beter over dan iets verzinnen." },
   { t: "match", q: "Wanneer doe je wat?", p: [["Hardop oefenen en jezelf timen", "Voor je presentatie"], ["Naar het publiek kijken en pauzes inlassen", "Tijdens je presentatie"], ["Vragen beantwoorden en feedback vragen", "Na je presentatie"]], e: "Voor, tijdens en na: elk moment heeft zijn eigen aandachtspunten." },
   { t: "mc", q: "Je tijd is bijna om, maar je bent nog maar halfweg. Wat doe je?", o: ["Spring naar je slot en breng je kernboodschap", "Sneller praten om alles nog te zeggen", "Gewoon doorgaan tot het einde", "Stoppen zonder slot"], a: 0, e: "Je kernboodschap breng je altijd." },
   { t: "uitleg", q: "Leg uit hoe je je voorbereidt zodat je minder zenuwachtig bent.",
     kern: [{ t: "Hardop oefenen en jezelf timen.", w: ["oefenen", "oefen", "hardop", "timen", "tijd", "herhalen"] },
            { t: "Steekwoorden voorbereiden en je techniek vooraf testen.", w: ["steekwoorden", "notities", "kaartje", "techniek", "testen", "pdf", "kabel"] }],
     model: "Ik oefen mijn presentatie minstens twee keer hardop en time mezelf. Ik schrijf steekwoorden in mijn notities, zodat ik niet moet voorlezen. Vooraf test ik de techniek (kabel, geluid) en ik heb een pdf-kopie. Zo weet ik dat ik klaar ben en ben ik minder zenuwachtig." }
  ],
  exercises: [
   { title: "Oefening Spreeknotities voor mijn mini-GIP",
     task: ["Open je presentatie <b>MiniGIP_voornaam_naam</b>.",
      "Toon de presentatornotities en schrijf bij elke dia drie steekwoorden.",
      "Oefen je presentatie hardop met je steekwoorden.",
      Q("Time jezelf.", OPEN("Hoeveel minuten duurde je presentatie?", "Je zit goed als je binnen de afgesproken tijd blijft, bijvoorbeeld 10 minuten. Reken ongeveer 1 à 2 minuten per dia.")),
      "Te lang of te kort? Pas aan: schrap of voeg een punt toe.",
      "Presenteer voor een klasgenoot en vraag een top en een tip.",
      "Dien de presentatie met notities in."], start: null, startNote: "Je werkt verder in je presentatie MiniGIP_voornaam_naam." },
   { title: "Oefening Feedback geven", klas: true,
     task: ["Bekijk de presentatie van een klasgenoot.",
      "Geef een score van 1 tot 5 voor: de kernboodschap was duidelijk, de dia's waren rustig en leesbaar, de spreker keek naar het publiek, de spreker las niet voor.",
      Q("Schrijf een top en een tip voor je klasgenoot.", OPEN("Top", "Bijvoorbeeld: je begon sterk met een vraag aan het publiek en je keek veel naar ons."), OPEN("Tip", "Bijvoorbeeld: praat iets trager en lees de dia niet voor. Gebruik je steekwoorden.")),
      "Geef je feedback vriendelijk: eerst de top, dan de tip."], start: null, startNote: "Geen bestand.", submit: "Niets indienen: je bespreekt je feedback met je klasgenoot." },
   { title: "Oefening Bekijk jezelf", bonus: true, klas: true,
     task: ["Neem je presentatie op met je telefoon of met de opnamefunctie van je Mac. Doe dit alleen voor jezelf.",
      "Bekijk de opname. Noteer drie dingen die goed gingen en drie dingen die beter kunnen.",
      "Presenteer opnieuw en pas toe wat je opschreef.",
      "Verwijder de opname daarna. Neem nooit andere leerlingen op zonder hun toestemming."], start: null, startNote: "Geen bestand.", submit: "Niets indienen." }
  ] },

/* ================= 5. AI ================= */
{ id: "h5", title: "5. AI slim inzetten", lpd: "LPD 6, LPD 7 (ICT)",
  keys: [],
  intro: "AI (artificiële intelligentie) kan je helpen bij het maken van een presentatie. Je leert wat handig is en wat niet, hoe je een goede vraag (prompt) stelt en hoe je AI eerlijk en veilig gebruikt.",
  goals: [
   "Ik weet waarvoor AI handig is bij een presentatie en wat ik niet doe.",
   "Ik kan een sterke prompt schrijven met rol, opdracht, context en vorm.",
   "Ik controleer wat een AI zegt in een betrouwbare bron.",
   "Ik deel geen persoonlijke gegevens met een AI.",
   "Ik vermeld eerlijk dat ik AI gebruikte, en ik vermeld AI-beelden."],
  theory: `
<h2>1. AI als hulpmiddel</h2>
<p>AI kan je helpen, bijvoorbeeld een chatbot waarmee je schrijft, of een functie die afbeeldingen maakt. Maar: <b>jij</b> blijft de maker van je presentatie.</p>
<table class="info"><tr><th>✓ Handig</th><th>✗ Niet doen</th></tr>
<tr><td><ul><li>Ideeën zoeken voor een onderwerp of titel.</li><li>Een opbouw laten voorstellen (inleiding, kern, slot).</li><li>Een lange tekst laten inkorten tot steekwoorden.</li><li>Oefenen: laat de AI vragen stellen zoals je publiek.</li><li>Een afbeelding laten maken als je geen foto vindt.</li></ul></td>
<td><ul><li>Je hele presentatie laten schrijven en gewoon overnemen.</li><li>Persoonlijke gegevens ingeven (naam, adres, foto's van klasgenoten).</li><li>Alles geloven wat de AI zegt.</li><li>Verzwijgen dat je AI gebruikte.</li></ul></td></tr></table>
${BELANGRIJK("AI maakt fouten en verzint soms dingen die heel overtuigend klinken. Controleer feiten altijd in een betrouwbare bron.")}

<h2>2. Goed vragen: de prompt</h2>
<p>Wat je aan een AI vraagt, heet de <b>prompt</b>. Hoe duidelijker je vraag, hoe beter het antwoord. Geef vier dingen mee:</p>
<table class="info"><tr><th>Onderdeel</th><th>Voorbeeld</th></tr>
<tr><td><b>Rol en publiek</b>: wie ben je?</td><td>Ik ben leerling in het 4de jaar en presenteer mijn mini-GIP voor een jury.</td></tr>
<tr><td><b>Opdracht</b>: wat wil je?</td><td>Stel een opbouw voor van mijn presentatie.</td></tr>
<tr><td><b>Context</b>: onderwerp en tijd</td><td>Ons project was een duurzame schoolmarkt. Ik heb 10 minuten.</td></tr>
<tr><td><b>Vorm</b>: hoe wil je het antwoord?</td><td>Geef 7 dia's met per dia een titel en drie steekwoorden.</td></tr></table>
<table class="info"><tr><th>Zwakke prompt</th><th>Sterke prompt</th></tr>
<tr><td>Maak een presentatie over mijn GIP.</td><td>Ik ben leerling in het 4de jaar en presenteer mijn mini-GIP voor een jury. Ons project was een duurzame schoolmarkt. Ik heb 10 minuten. Stel een opbouw voor van 7 dia's met per dia een titel en drie steekwoorden.</td></tr></table>
<h3>Zo werk je met het antwoord</h3>
<ol class="howto"><li>Lees het antwoord kritisch.</li><li>Controleer de feiten.</li><li>Pas aan in je eigen woorden en stel een vervolgvraag.</li><li>Maak zelf je dia's in Keynote.</li></ol>

<h2>3. Slim en eerlijk gebruik</h2>
<ol class="howto">
<li><b>Controleer de feiten</b> in een betrouwbare bron: een officiële site, een encyclopedie, je handboek.</li>
<li><b>Deel geen persoonlijke gegevens.</b> Geen volledige naam, adres, foto's of gegevens van jezelf of klasgenoten.</li>
<li><b>Het blijft jouw werk.</b> Neem niet blind over. Pas aan, kort in en schrijf in je eigen woorden.</li>
<li><b>Wees eerlijk.</b> Volg de afspraken van je leerkracht. Vermeld dat je AI gebruikte als dat gevraagd wordt.</li>
<li><b>Vermeld AI-beelden.</b> Zet bij een afbeelding van een AI een klein bijschrift, bijvoorbeeld “Afbeelding gemaakt met AI”.</li>
</ol>
${TIP("een goede vraag om te oefenen: “Stel me vijf vragen die de jury zou kunnen stellen over mijn presentatie.”")}
${LET("op je toestel zijn er misschien ingebouwde AI-functies, bijvoorbeeld om tekst te herschrijven of beelden te maken. Welke je hebt, hangt af van je toestel.")}`,
  quiz: [
   { t: "match", q: "Koppel elk onderdeel van een prompt aan het voorbeeld.", p: [["Rol en publiek", "Ik ben leerling in het 4de jaar en presenteer voor een jury."], ["Opdracht", "Stel een opbouw voor van mijn presentatie."], ["Context", "Ons project was een schoolmarkt. Ik heb 10 minuten."], ["Vorm", "Geef 7 dia's met per dia een titel en drie steekwoorden."]], e: "Rol, opdracht, context en vorm maken een prompt sterk." },
   { t: "tf", q: "Wat een AI zegt, klopt altijd.", a: false, e: "Fout: een AI maakt fouten en verzint soms dingen. Controleer in een betrouwbare bron." },
   { t: "mc", q: "Wat geef je nooit in bij een AI?", o: ["Persoonlijke gegevens van jezelf of klasgenoten", "Het onderwerp van je presentatie", "Hoeveel tijd je hebt", "Hoe je het antwoord wil"], a: 0, e: "Persoonlijke gegevens deel je niet met een AI." },
   { t: "mc", q: "Je gebruikt een afbeelding die een AI maakte. Wat doe je?", o: ["Een klein bijschrift zetten: “Afbeelding gemaakt met AI”", "Niets", "Zeggen dat het je eigen foto is", "De afbeelding uitrekken"], a: 0, e: "Eerlijk zijn: vermeld AI-beelden." },
   { t: "mc", q: "Welke prompt is het sterkst?", o: ["Ik ben leerling in het 4de jaar en heb 10 minuten voor mijn mini-GIP over een schoolmarkt. Geef 7 dia's met een titel en drie steekwoorden.", "Maak mijn presentatie.", "Help.", "Geef ideeën."], a: 0, e: "Rol, opdracht, context en vorm staan erin." },
   { t: "volgorde", q: "Je kreeg een antwoord van een AI. Zet de stappen in de juiste volgorde.", items: ["Lees het antwoord kritisch.", "Controleer de feiten.", "Pas aan in je eigen woorden.", "Maak zelf je dia's in Keynote."], e: "Jij blijft de maker: controleren en aanpassen voor je iets gebruikt." },
   { t: "uitleg", q: "Leg uit waarom je de feiten van een AI altijd controleert.",
     kern: [{ t: "Een AI maakt fouten of verzint dingen.", w: ["fout", "fouten", "verzint", "verzinnen", "klopt niet", "onjuist"] },
            { t: "Die klinken overtuigend, dus je controleert in een betrouwbare bron.", w: ["overtuigend", "bron", "betrouwbaar", "controleren", "nakijken", "opzoeken"] }],
     model: "Een AI maakt soms fouten of verzint dingen, en die klinken heel overtuigend. Als ik dat zomaar overneem, staat er een fout in mijn presentatie. Daarom zoek ik belangrijke feiten op in een betrouwbare bron, zoals een officiële website of mijn handboek." }
  ],
  exercises: [
   { title: "Oefening Prompt verbeteren", klas: true,
     task: ["Herschrijf elke zwakke prompt tot een sterke prompt met rol, opdracht, context en vorm.",
      Q("Zwakke prompt 1: “Geef ideeën voor mijn presentatie.”", OPEN("Jouw sterke prompt", "Bijvoorbeeld: Ik ben leerling in het 4de jaar en presenteer mijn mini-GIP (een duurzame schoolmarkt) voor een jury. Geef vijf ideeën om mijn presentatie te beginnen, elk in één zin.")),
      Q("Zwakke prompt 2: “Maak mijn tekst korter.”", OPEN("Jouw sterke prompt", "Bijvoorbeeld: Ik ben leerling in het 4de jaar. Hieronder staat een tekst uit mijn GIP-verslag. Maak er maximaal vier steekwoorden van voor één dia. Gebruik eenvoudige woorden.")),
      Q("Zwakke prompt 3: “Help me met mijn spreekbeurt.”", OPEN("Jouw sterke prompt", "Bijvoorbeeld: Ik ben leerling in het 4de jaar en moet 10 minuten presenteren voor een jury over mijn mini-GIP. Stel me vijf vragen die de jury zou kunnen stellen, zodat ik kan oefenen."))],
     start: null, startNote: "Geen bestand: je vult de vakjes hieronder in.", submit: "Niets indienen. Je antwoorden blijven bewaard op dit toestel." },
   { title: "Oefening Controleer de AI",
     task: ["Een AI schreef deze tekst over het Atomium. Er staan <b>twee fouten</b> in. Zoek ze op in een betrouwbare bron.<div class=\"copybox\" style=\"margin-top:8px\">Het Atomium in Brussel werd gebouwd voor de Olympische Spelen van 1958. Het stelt een goudkristal voor dat 165 miljard keer vergroot is. Het bouwwerk heeft negen bollen en is ongeveer 102 meter hoog.</div>",
      Q("Fout 1", F("Waarvoor werd het Atomium echt gebouwd?", "Expo 58", "Expo 1958", "wereldtentoonstelling", "de wereldtentoonstelling", "wereldtentoonstelling van 1958", "de wereldtentoonstelling van 1958", "Expo 58 wereldtentoonstelling")),
      Q("Fout 2", F("Welk kristal stelt het Atomium echt voor?", "ijzerkristal", "ijzer", "een ijzerkristal")),
      Q("Bron", OPEN("Welke bron gebruikte je?", "Bijvoorbeeld de officiële website van het Atomium of een encyclopedie. Niet: een andere AI of een forum.")),
      "Schrijf in één zin wat je leert uit deze oefening."], start: null, startNote: "Geen bestand: je vult de vakjes hieronder in.", submit: "Niets indienen. Je antwoorden blijven bewaard op dit toestel.", klas: true },
   { title: "Oefening AI als oefenpartner", bonus: true, klas: true,
     task: ["Vraag een AI met een sterke prompt om drie mogelijke openingszinnen voor je mini-GIP-presentatie.",
      "Kies er één, pas ze aan in je eigen woorden en noteer wat je veranderde en waarom.",
      "Vraag de AI om vijf vragen die de jury kan stellen. Bedenk zelf een kort antwoord op elke vraag.",
      "Schrijf in drie zinnen wat de AI goed kon en waar je zelf nog moest nadenken.",
      "Geef geen persoonlijke gegevens in."], start: null, startNote: "Geen bestand.", submit: "Niets indienen." }
  ] },

/* ================= 6. EINDOPDRACHT ================= */
{ id: "h6", title: "6. Eindopdracht: mijn mini-GIP-presentatie", review: 10, lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Geen nieuwe theorie: je werkt je mini-GIP-presentatie af en brengt ze. Gebruik alles uit hoofdstuk 1 tot 5. Loop de checklist af voor je indient.",
  goals: [
   "Ik ken mijn publiek en mijn kernboodschap staat in één zin (H2).",
   "Mijn presentatie heeft een inleiding, kern en slot, en ik blijf binnen de tijd (H2).",
   "Mijn dia's hebben één boodschap, weinig tekst (minstens 24 pt), goed contrast en een eigen model (H3).",
   "Objecten zijn uitgelijnd, animaties hebben een doel en ik gebruik overal dezelfde overgang (H3).",
   "Feiten zijn gecontroleerd en bronnen vermeld (H3, H5).",
   "Video, geluid en koppelingen zijn getest en ik heb een pdf-kopie (H4).",
   "Ik heb hardop geoefend, heb steekwoorden in mijn notities en kijk naar het publiek (H4)."],
  theory: null,
  quiz: [
   { t: "mc", q: "Je laatste dia toont alleen “Einde”. Wat is een beter slot?", o: ["Je kernboodschap herhalen, bedanken en vragen uitnodigen", "Een dia met al je tekst nog eens", "Een video van 5 minuten", "Geen slotdia"], a: 0, e: "In het slot vat je samen en herhaal je je kernboodschap." },
   { t: "mc", q: "Op één dia staan drie onderwerpen. Wat doe je?", o: ["Maak er drie dia's van", "Maak de tekst kleiner", "Zet alles in één tabel", "Laat het zo"], a: 0, e: "Eén boodschap per dia." },
   { t: "mc", q: "Je hebt een mooie foto van internet gebruikt. Wat mag niet ontbreken?", o: ["De bron, klein onderaan", "Een schaduw", "Een animatie", "Een koppeling"], a: 0, e: "Auteursrecht: vermeld de bron." },
   { t: "mc", q: "Hoe test je of je koppelingen en video werken?", o: ["De presentatie afspelen en alles aanklikken", "Kijken of het blauwe pijltje er staat", "De pdf openen", "Niet nodig"], a: 0, e: "Koppelingen en video werken alleen tijdens het afspelen." },
   { t: "mc", q: "Waarom maak je een pdf-kopie van je presentatie?", o: ["Voor als de techniek misloopt", "Omdat Keynote niet bewaart", "Om de animaties te behouden", "Omdat de jury dat altijd vraagt"], a: 0, e: "Werkt Keynote of de beamer niet, dan presenteer je vanuit je pdf." }
  ],
  exercises: [
   { title: "Eindopdracht Mijn mini-GIP-presentatie",
     task: [
     "<b class=\"tg\">Inhoud</b> Neem je kernboodschap (hoofdstuk 2) en je storyboard erbij. Werk verder in <b>MiniGIP_voornaam_naam</b>.",
     "<b class=\"tg\">Opbouw</b> Een titeldia, een inleiding die de aandacht trekt, twee tot vier hoofdpunten in de kern en een slot met je kernboodschap, een bedanking en een uitnodiging voor vragen.",
     "<b class=\"tg\">Navigatie</b> Een menudia na de inleiding, met een kaart per hoofdpunt. Elke kaart heeft een koppeling, elke inhoudsdia een knop terug naar het menu.",
     "<b class=\"tg\">Ontwerp</b> Gebruik je model voor alle dia's: één boodschap per dia, maximaal vier regels, minstens 24 pt, goed contrast, maximaal twee lettertypes.",
     "<b class=\"tg\">Ontwerp</b> Minstens één tabel of grafiek die een cijfer uit je project toont, met de conclusie als titel.",
     "<b class=\"tg\">Ontwerp</b> Eigen foto's van je project waar het kan. Beelden van anderen of van een AI krijgen een bronvermelding.",
     "<b class=\"tg\">Animatie</b> Eén rustige overgang voor alle dia's. Bouwanimaties alleen waar ze een doel hebben.",
     "<b class=\"tg\">Presenteren</b> Steekwoorden in de presentatornotities bij elke dia.",
     "<b class=\"tg\">Checklist</b> Loop de checklist hieronder af. Vink alles aan voor je indient.<ul class=\"checklist\" style=\"margin-top:6px\"><li>☐ Ik ken mijn publiek.</li><li>☐ Mijn kernboodschap staat in één zin.</li><li>☐ Er is een inleiding, kern en slot.</li><li>☐ Ik blijf binnen de tijd.</li><li>☐ Feiten zijn gecontroleerd, bronnen vermeld.</li><li>☐ Eén boodschap per dia, weinig tekst, minstens 24 pt.</li><li>☐ Goed contrast en een eigen kleurenpalet.</li><li>☐ Objecten uitgelijnd en gelijkmatig verdeeld.</li><li>☐ Animaties met een doel, overal dezelfde overgang.</li><li>☐ Video, geluid en koppelingen getest.</li><li>☐ Bestand bewaard en een pdf-kopie gemaakt.</li><li>☐ Kabel, adapter of AirPlay klaar; geluid en scherm getest op de plaats zelf.</li><li>☐ Ik heb hardop geoefend en kijk naar het publiek.</li><li>☐ Ik heb mogelijke vragen voorbereid.</li></ul>",
     "<b class=\"tg\">Indienen</b> Exporteer ook een <b>pdf</b>. Dien het Keynote-bestand en de pdf in en breng je presentatie voor de klas of de jury."],
     start: null, startNote: "Je werkt verder in je presentatie MiniGIP_voornaam_naam.",
     submit: "Dien het <b>Keynote-bestand</b> en de <b>pdf</b> in via de uploadzone in Smartschool." }
  ] }

 ]}]
});
}
