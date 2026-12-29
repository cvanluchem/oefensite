/* Cursus Python (ICT) — Programmeren in Python, 4 Bedrijf & organisatie, schooljaar 2026-2027 */
{
const ESC = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* CODE(`...`): codevoorbeeld met knop "Kopieer de code" · OUT(`...`): wat het programma toont */
const CODE = t => `<div class="codeblock"><pre><code>${ESC(t.trim())}</code></pre><button class="copycode" type="button">Kopieer de code</button></div>`;
const OUT = t => `<div class="uitvoer"><span>Uitvoer</span><pre>${ESC(t.trim())}</pre></div>`;
const IMG = (n, alt, cls = "") => `<img class="shot ${cls}" src="img/python/${n}" alt="${alt}" loading="lazy">`;
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
/* In opdrachten: VAR = naam van een variabele (rood), VAL = waarde (grijs), CO = stukje code */
const VAR = n => `<code class="var">${n}</code>`;
const VAL = v => `<code class="val">${ESC(v)}</code>`;
const CO = c => `<code>${ESC(c)}</code>`;
const KLAS = "Deze opdracht doe je <b>in de klas</b>. Je dient niets in.";

window.COURSES.push({
 id: "python", vak: "4ICT", icon: "img/iconen/python.png", program: "VS Code", title: "Python", sub: "Programmeren in Python", color: "#2f7d5b", letter: "Py",
 taskLegend: `In de opdrachten: ${VAR("naam")} = naam van een variabele, ${VAL("waarde")} = de waarde die je erin bewaart.`,
 startNote: "Geen startbestand: je maakt een nieuw <b>.py-bestand</b> in je map <b>ICT_PYTHON</b>.",
 submit: "Dien je <b>.py-bestand</b> in via de <b>uploadzone in Smartschool</b>.",
 hulp: [{ title: "Hulpkaart Python", pdf: "hulpmiddelen/python-hulpkaart.pdf", imgs: ["img/python/hulpkaart-1.jpg", "img/python/hulpkaart-2.jpg"],
   text: "<b>Voorkant: Eerst denken, dan typen.</b> Beantwoord deze vragen vóór je begint te typen en zet je antwoorden als commentaar bovenaan je programma.<br><b>Achterkant: Mijn code werkt niet. Wat nu?</b> Loop deze controles af, in deze volgorde, vóór je je hand opsteekt." }],
 groups: [{ name: "", chapters: [

/* ================= HOOFDSTUK 1 ================= */
{ id: "h1", title: "1. Kennismaken met programmeren",
  intro: "Overal draaien programma's: in webwinkels, banken, ziekenhuizen en fabrieken. In deze cursus leer je zelf zulke instructies schrijven, in de taal Python.",
  goals: [
   "Ik kan uitleggen wat programmeren is.",
   "Ik ken de begrippen programmeertaal, syntax, algoritme, bug en debugging.",
   "Ik kan uitleggen waarom een computer altijd doet wat je schrijft, en niet wat je bedoelt.",
   "Ik kan uitleggen waarom we leren programmeren.",
   "Ik weet wat Python is en waarvoor het gebruikt wordt.",
   "Ik kan voorbeelden geven van bekende toepassingen die Python gebruiken.",
   "Ik kan uitleggen waarom Python een goede keuze is voor beginners."],
  theory: `
<h2>1. Wat is programmeren?</h2>
<p><span class="hl">Programmeren</span> is het schrijven van instructies (code) die een computer kan begrijpen en uitvoeren. Zo vertel je de computer stap voor stap wat hij moet doen.</p>
<div class="tip"><b>Ter info:</b> denk aan een kok die een recept volgt. Het recept is jouw programma, de kok is de computer. Maar let op: een computer is een heel letterlijke kok. Hij doet exact wat er staat, ook als je iets verkeerd opschrijft.</div>
<div class="tip"><b>Belangrijk:</b> een computer doet nooit wat je bedoelt, hij doet altijd wat je schrijft. Daarom moeten je instructies precies en in de juiste volgorde zijn.</div>

<h2>2. Belangrijke begrippen</h2>
<table class="info"><tr><th>Begrip</th><th>Wat is het?</th></tr>
<tr><td><b>Programmeertaal</b></td><td>De taal waarin je instructies schrijft, zoals Python.</td></tr>
<tr><td><b>Syntax</b></td><td>De regels van de taal. Schrijf je een haakje of een woord verkeerd, dan begrijpt de computer je niet.</td></tr>
<tr><td><b>Algoritme</b></td><td>Een reeks stappen om een probleem op te lossen.</td></tr>
<tr><td><b>Bug en debugging</b></td><td>Een bug is een fout in je code. Debugging is die fout zoeken en oplossen.</td></tr>
<tr><td><b>Modulariteit</b></td><td>Je code opdelen in kleine, logische stukken, zodat je ze kan hergebruiken.</td></tr>
<tr><td><b>Creativiteit</b></td><td>Je moet zelf oplossingen bedenken. Er bestaat meestal meer dan één manier.</td></tr></table>

<h2>3. Waarom leren we programmeren?</h2>
<p>Programmeren is niet zomaar code typen. Het leert je:</p>
<ul>
<li><b>Problemen oplossen:</b> je deelt een groot probleem op in kleine stappen.</li>
<li><b>Logisch denken:</b> elke regel code volgt een logica.</li>
<li><b>Creatief zijn:</b> met code maak je apps, games, websites en zelfs robots.</li>
<li><b>Je voorbereiden op de toekomst:</b> technologie zit overal, in bijna elke job.</li>
<li><b>Taken automatiseren:</b> wat een mens uren kost, doet een computer in seconden.</li>
</ul>
<p>Kortom: programmeren is een superkracht in de digitale wereld.</p>

<h2>4. Wat is Python?</h2>
<p>Python is een programmeertaal die in 1991 ontworpen is door <b>Guido van Rossum</b>, met eenvoud en leesbaarheid in gedachten. De taal is gemakkelijk te leren en heeft een grote gemeenschap van ontwikkelaars die code delen en elkaar helpen. Miljoenen programmeurs gebruiken Python voor:</p>
<ul>
<li>webontwikkeling (Instagram is gebouwd met Python);</li>
<li>data-analyse en AI (bijvoorbeeld machine learning);</li>
<li>automatisatie van taken (scripts die saaie, herhalende klussen uitvoeren);</li>
<li>wetenschappelijk onderzoek;</li>
<li>games en apps.</li>
</ul>
<div class="tip"><b>Weetje:</b> de naam Python komt niet van de slang, maar van de Britse comedyreeks <i>Monty Python's Flying Circus</i>.</div>

<h2>5. Bekende toepassingen van Python</h2>
<p>Je gebruikt Python waarschijnlijk elke dag, zonder het te weten. Enkele bekende voorbeelden:</p>
<table class="info"><tr><th>Toepassing</th><th>Waarvoor gebruiken ze Python?</th></tr>
<tr><td><b>Instagram</b></td><td>De website en app zijn gebouwd met Python.</td></tr>
<tr><td><b>YouTube</b></td><td>Grote delen van het platform zijn in Python geschreven.</td></tr>
<tr><td><b>Netflix</b></td><td>Gegevens analyseren en aanbevelen welke film of reeks jij leuk zou vinden.</td></tr>
<tr><td><b>Spotify</b></td><td>Je luistergedrag analyseren en afspeellijsten met aanbevelingen maken.</td></tr>
<tr><td><b>Google</b></td><td>Python is een van de belangrijkste programmeertalen binnen Google.</td></tr>
<tr><td><b>Dropbox</b></td><td>Het programma op je computer is geschreven in Python.</td></tr>
<tr><td><b>NASA</b></td><td>Wetenschappelijke berekeningen en het verwerken van gegevens.</td></tr>
<tr><td><b>AI-toepassingen</b></td><td>De meeste toepassingen met kunstmatige intelligentie, zoals chatbots en beeldherkenning, worden gemaakt met Python.</td></tr></table>

<h2>6. Waarom kiezen we voor Python?</h2>
<ul>
<li><b>Eenvoudig te leren:</b> de code lijkt op gewone Engelse zinnen, bijvoorbeeld <code>print("Hallo wereld")</code>.</li>
<li><b>Veelzijdig:</b> van webapplicaties tot kunstmatige intelligentie, Python kan bijna alles.</li>
<li><b>Grote community:</b> er is veel documentatie, er zijn forums en kant-en-klare oplossingen.</li>
<li><b>Veel bibliotheken:</b> duizenden modules die je kan gebruiken om sneller te werken.</li>
<li><b>Toekomstgericht:</b> bedrijven zoals Google, Netflix en NASA gebruiken Python.</li>
</ul>`,
  quiz: [
   { t: "mc", q: "Wat is programmeren?", o: ["Het schrijven van instructies die een computer kan uitvoeren", "Het tekenen van schema's", "Het installeren van software", "Het bouwen van een computer"], a: 0, e: "Programmeren is instructies (code) schrijven die een computer kan begrijpen en uitvoeren." },
   { t: "mc", q: "Wat is een algoritme?", o: ["Een reeks stappen om een probleem op te lossen", "Een fout in de code", "Een programmeertaal", "Een computerprogramma"], a: 0, e: "Een algoritme is een reeks stappen om een probleem op te lossen. Een fout in de code heet een bug." },
   { t: "mc", q: "Wie heeft Python ontwikkeld?", o: ["Guido van Rossum", "Elon Musk", "Tim Berners-Lee", "Bill Gates"], a: 0, e: "Guido van Rossum ontwierp Python in 1991." },
   { t: "mc", q: "Hoe heet het zoeken en oplossen van fouten in je code?", o: ["Debuggen", "Compileren", "Installeren", "Downloaden"], a: 0, e: "Een fout heet een bug. Die fout zoeken en oplossen heet debuggen (debugging)." },
   { t: "vul", q: "Het oplossen van fouten in je code heet …", a: ["debugging", "debuggen"], e: "Een bug is een fout. Debugging is die fout zoeken en oplossen." },
   { t: "vul", q: "De regels die bepalen hoe code geschreven moet worden, noemen we de …", a: ["syntax", "syntaxis"], e: "De syntax zijn de regels van de taal. Een vergeten haakje is een fout tegen de syntax." },
   { t: "vul", q: "Het schrijven van instructies voor de computer heet …", a: ["programmeren"], e: "Programmeren is instructies schrijven die een computer kan uitvoeren." },
   { t: "tf", q: "Een computer begrijpt wat je bedoelt, ook als je instructies niet helemaal kloppen.", a: false, e: "Een computer doet nooit wat je bedoelt, hij doet altijd exact wat je schrijft." },
   { t: "tf", q: "Python werd in 1991 ontwikkeld door Guido van Rossum.", a: true, e: "Juist." },
   { t: "tf", q: "Python is een taal die je enkel kan gebruiken om websites te maken.", a: false, e: "Python is veelzijdig: ook voor data-analyse, AI, automatisatie, wetenschap, games en apps." },
   { t: "mc", q: "Welke bekende toepassing is gebouwd met Python?", o: ["Instagram", "Microsoft Word", "Pages", "Smartschool"], a: 0, e: "De website en app van Instagram zijn gebouwd met Python." },
   { t: "mc", q: "Waarvoor gebruiken Netflix en Spotify Python?", o: ["Om gegevens te analyseren en aanbevelingen te doen", "Om hun logo te ontwerpen", "Om hun servers te bouwen", "Daar gebruiken ze geen Python voor"], a: 0, e: "Netflix en Spotify analyseren met Python je kijk- of luistergedrag en doen daarmee aanbevelingen." },
   { t: "tf", q: "De naam Python komt van een slang.", a: false, e: "De naam komt van de comedyreeks Monty Python's Flying Circus." },
   { t: "match", q: "Koppel elk begrip aan wat het is.", p: [["Syntax", "De regels van de taal"], ["Bug", "Een fout in je code"], ["Modulariteit", "Code opdelen in kleine, herbruikbare stukken"], ["Programmeertaal", "De taal waarin je instructies schrijft"]], e: "Bekijk de tabel met belangrijke begrippen." },
   { t: "uitleg", q: "Wat is programmeren? Leg uit in je eigen woorden.",
     kern: [{ t: "Je schrijft instructies of code.", w: ["instructie", "code", "opdracht", "stappen", "commando"] },
            { t: "Een computer voert ze uit.", w: ["computer", "uitvoer", "uitvoert", "uitvoeren", "begrijp"] },
            { t: "Om een probleem op te lossen of een taak te doen.", w: ["probleem", "taak", "automatis", "oplossen", "wat hij moet doen"] }],
     model: "Programmeren is instructies (code) schrijven die een computer kan begrijpen en uitvoeren. Zo vertel je de computer stap voor stap wat hij moet doen, bijvoorbeeld om een probleem op te lossen of een taak te automatiseren." },
   { t: "uitleg", q: "Waarom is Python een goede keuze voor beginners?",
     kern: [{ t: "De code is eenvoudig en lijkt op Engelse zinnen.", w: ["engels", "eenvoudig", "gemakkelijk", "makkelijk", "leesbaar", "simpel"] },
            { t: "Er is een grote community met veel hulp.", w: ["community", "gemeenschap", "hulp", "forum", "documentatie", "helpen"] },
            { t: "Python is veelzijdig: je kan er bijna alles mee.", w: ["veelzijdig", "bijna alles", "veel dingen", "ai", "games", "apps", "website", "data"] }],
     model: "Python is eenvoudig te leren omdat de code op gewone Engelse zinnen lijkt. Er is een grote community met veel hulp en documentatie, en je kan er bijna alles mee maken: websites, games, data-analyse en AI." }
  ],
  exercises: [] },

/* ================= HOOFDSTUK 2 ================= */
{ id: "h2", title: "2. Denken als een programmeur",
  intro: "Een groot spel of een app om pizza's te bestellen begin je niet met code typen. Programmeurs denken eerst na, met vier denkstrategieën.",
  goals: [
   "Ik ken de vier denkstrategieën: decompositie, abstractie, patroonherkenning en algoritme.",
   "Ik kan elke denkstrategie uitleggen in mijn eigen woorden.",
   "Ik herken welke denkstrategie je in een situatie gebruikt.",
   "Ik kan de stappen van een algoritme in de juiste volgorde zetten."],
  theory: `
<h2>1. Eerst nadenken, dan typen</h2>
<p>Stel: je moet een groot spel maken, of een app om pizza's te bestellen. Waar begin je? Zeker niet met code typen! Programmeurs gebruiken vier denkstrategieën om een probleem aan te pakken: <b>decompositie</b>, <b>abstractie</b>, <b>patroonherkenning</b> en een <b>algoritme</b>.</p>

<h2>2. Patroonherkenning</h2>
<p><span class="hl">Patroonherkenning</span> is het zoeken naar regelmaat, structuren of herhalingen. Wie een patroon ziet, kan voorspellen wat volgt en kan dezelfde oplossing hergebruiken.</p>
<p>Voorbeeld: een programma dat fruit herkent op een foto. Het kijkt naar kenmerken zoals <b>vorm</b>, <b>kleur</b>, <b>grootte</b> en <b>structuur</b> en vergelijkt ze met wat het al kent. Zo leert een computer een banaan van een appel te onderscheiden. Patroonherkenning wordt gebruikt bij gezichtsherkenning, spraakassistenten, medische diagnoses en zelfrijdende auto's.</p>

<h2>3. Decompositie</h2>
<p><span class="hl">Decompositie</span> betekent een groot probleem opdelen in kleinere, beheersbare stukjes. Elk stukje is gemakkelijker op te lossen dan het geheel.</p>
${IMG("decompositie.png", "Het doolhofspel opgedeeld in vier kleinere problemen: doolhof genereren, speler plaatsen, beweging van de speler, winnen of verliezen", "wide")}
<p>Voorbeeld: je wil een computerspel maken waarin een speler door een doolhof loopt om een schat te vinden. Dat is een groot probleem. Maar je kan het opdelen:</p>
<ol class="howto">
<li><b>Doolhof genereren:</b> een rooster van vakjes, met muren en doorgangen.</li>
<li><b>Speler plaatsen:</b> de startpositie bepalen en markeren.</li>
<li><b>Beweging van de speler:</b> toetsaanslagen lezen en de speler verplaatsen, tenzij er een muur staat.</li>
<li><b>Winnen of verliezen:</b> controleren of de speler de schat gevonden heeft en een boodschap tonen.</li>
</ol>
<div class="tip"><b>Ter info:</b> een groot probleem is als een grote puzzel. Je legt ze niet in één keer, maar stukje voor stukje. Dat is precies wat decompositie doet.</div>

<h2>4. Abstractie</h2>
<p><span class="hl">Abstractie</span> betekent dat je enkel de belangrijkste details bewaart en de rest even weglaat. Zo wordt een probleem eenvoudiger om te begrijpen en op te lossen.</p>
<p>Voorbeeld: een spel waarin een personage van links naar rechts beweegt en obstakels ontwijkt.</p>
<ul>
<li><b>Personage:</b> je moet weten hoe het beweegt, niet hoe mooi het getekend is.</li>
<li><b>Obstakels:</b> je moet weten wanneer er een botsing is, niet hoe elk obstakel er precies uitziet.</li>
<li><b>Score:</b> je moet punten kunnen toevoegen, niet hoe de score er op het scherm uitziet.</li>
</ul>
<div class="tip"><b>Belangrijk:</b> bij abstractie laat je de details even vallen en focus je op de essentie. Dat maakt je code eenvoudiger en overzichtelijker.</div>

<h2>5. Algoritme</h2>
<p>Een <span class="hl">algoritme</span> is een reeks stapsgewijze instructies om een probleem op te lossen of een taak uit te voeren. De volgorde is belangrijk: verwissel je twee stappen, dan krijg je een ander resultaat.</p>
<p>Voorbeeld: een algoritme om een broodje pindakaas met jam te maken.</p>
<ol class="howto">
<li>Verzamel de benodigdheden: brood, pindakaas, jam en een mes.</li>
<li>Leg een plak brood op een schoon oppervlak.</li>
<li>Smeer een laag pindakaas gelijkmatig op het brood.</li>
<li>Voeg met een ander mes een laag jam toe bovenop de pindakaas.</li>
<li>Leg een tweede plak brood bovenop.</li>
<li>Druk voorzichtig samen.</li>
<li>Snijd de sandwich eventueel in twee.</li>
<li>Eet het broodje op en geniet ervan!</li>
</ol>
<p>Algoritmen vind je overal: in zoekmachines, in routeplanners, in aanbevelingen op streamingdiensten en zelfs in medische diagnoses. Ze zijn de basis van elk computerprogramma.</p>`,
  quiz: [
   { t: "match", q: "Koppel elk begrip aan de juiste omschrijving.", p: [["Decompositie", "Een probleem opdelen in kleinere stukjes"], ["Abstractie", "Enkel de belangrijkste details bewaren"], ["Patroonherkenning", "Zoeken naar regelmaat en herhaling"], ["Algoritme", "Een reeks stappen in een vaste volgorde"]], e: "Decompositie = opdelen, abstractie = details weglaten, patroonherkenning = herhaling zoeken, algoritme = stappen in een vaste volgorde." },
   { t: "tf", q: "Een algoritme is een stappenplan: instructies die in een bepaalde volgorde worden uitgevoerd.", a: true, e: "Juist." },
   { t: "tf", q: "Een algoritme is niet meer dan een aantal willekeurige stappen.", a: false, e: "De stappen zijn niet willekeurig: ze staan in een vaste volgorde en leiden naar een doel." },
   { t: "tf", q: "Bij een algoritme maakt de volgorde van de stappen niet uit.", a: false, e: "De volgorde is belangrijk: verwissel je twee stappen, dan krijg je een ander resultaat." },
   { t: "tf", q: "Een algoritme is de basis voor een computerprogramma.", a: true, e: "Juist: algoritmen zijn de basis van elk computerprogramma." },
   { t: "match", q: "Welke denkstrategie pas je toe?", p: [["Je geeft je groepje stap voor stap instructies om een legovorm te bouwen.", "Algoritme"], ["Je legt een treinrit naar Antwerpen zo kort mogelijk uit, zonder overbodige details.", "Abstractie"], ["Je schrijft alle deelproblemen op van een app om pizza's te bestellen.", "Decompositie"], ["Je vult de reeks A A A B A A A B … aan.", "Patroonherkenning"]], e: "Stappen in volgorde = algoritme, details weglaten = abstractie, opdelen = decompositie, herhaling zien = patroonherkenning." },
   { t: "vul", q: "Vul de reeks aan met de volgende 3 letters: A A A B A A A B A A A B A …", a: ["AAB", "A A B"], e: "Het patroon is A A A B. Na de laatste A komen nog A A en dan B." },
   { t: "mc", q: "Een programma herkent een banaan op een foto door te kijken naar vorm, kleur, grootte en structuur. Welke denkstrategie is dat?", o: ["Patroonherkenning", "Decompositie", "Abstractie", "Een algoritme"], a: 0, e: "Het programma vergelijkt kenmerken met wat het al kent: dat is patroonherkenning." },
   { t: "mc", q: "Bij een spel moet je weten hoe het personage beweegt, niet hoe mooi het getekend is. Welke denkstrategie is dat?", o: ["Abstractie", "Patroonherkenning", "Decompositie", "Debugging"], a: 0, e: "Je bewaart enkel wat belangrijk is en laat de details weg: abstractie." },
   { t: "volgorde", q: "Zet de stappen van het algoritme voor een broodje pindakaas met jam in de juiste volgorde.", items: ["Verzamel brood, pindakaas, jam en een mes.", "Leg een plak brood op een schoon oppervlak.", "Smeer een laag pindakaas op het brood.", "Voeg een laag jam toe bovenop de pindakaas.", "Leg een tweede plak brood bovenop."], e: "Bij een algoritme is de volgorde belangrijk. Jam smeren voor je het brood klaarlegt, lukt niet." },
   { t: "uitleg", q: "Leg uit wat decompositie is. Geef ook een voorbeeld.",
     kern: [{ t: "Je deelt een groot probleem op.", w: ["opdelen", "opdeelt", "opsplitsen", "splitsen", "verdelen", "opgedeeld", "delen"] },
            { t: "In kleinere stukjes of deelproblemen.", w: ["klein", "stukje", "stukken", "deelprobleem", "deeltje"] },
            { t: "Elk stukje is gemakkelijker op te lossen.", w: ["gemakkelijk", "makkelijk", "eenvoudig", "oplossen", "beheersbaar"] },
            { t: "Met een voorbeeld, zoals het doolhofspel of de pizza-app.", w: ["doolhof", "spel", "pizza", "app", "voorbeeld", "bijvoorbeeld", "puzzel"] }],
     model: "Decompositie betekent dat je een groot probleem opdeelt in kleinere stukjes die elk gemakkelijker op te lossen zijn. Bijvoorbeeld: een doolhofspel deel je op in het doolhof maken, de speler plaatsen, de speler laten bewegen en controleren of hij wint." },
   { t: "uitleg", q: "Leg uit wat abstractie is.",
     kern: [{ t: "Je bewaart enkel het belangrijkste.", w: ["belangrijk", "essentie", "hoofdzaak", "nodig"] },
            { t: "Je laat de details weg.", w: ["detail", "weglaten", "weglaat", "laat vallen", "overbodig"] },
            { t: "Zo wordt het probleem eenvoudiger.", w: ["eenvoudig", "gemakkelijk", "makkelijk", "overzichtelijk", "begrijpen"] }],
     model: "Bij abstractie bewaar je enkel de belangrijkste details en laat je de rest even weg. Zo wordt een probleem eenvoudiger om te begrijpen en op te lossen." }
  ],
  exercises: [
   { title: "Lego", klas: true,
     task: ["Per groepje krijg je enkele legoblokjes.", "Eén persoon krijgt een blaadje met een vorm. Die persoon mag het blad niet tonen.", "Hij of zij geeft stap voor stap duidelijke instructies, zodat de groep de vorm kan bouwen.", "Welke denkstrategie pas je toe? Noteer het in je cursus."],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS },
   { title: "Pizzabestelprobleem", klas: true,
     task: ["Werk per twee.", "Een pizzazaak vraagt een programma waarmee klanten via smartphone, tablet of pc een pizza kunnen bestellen en laten leveren.", "Schrijf alle deelproblemen op een blad.", "Vergelijk daarna met de andere groepjes. Welke denkstrategie pas je toe?"],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS },
   { title: "Treinrit", klas: true,
     task: ["Werk per twee.", "De ene persoon heeft nog nooit de trein genomen en vraagt hoe hij van Blankenberge naar Antwerpen moet reizen.", "Leg het eerst uit zoals je wil. Leg het daarna opnieuw uit, maar zo kort mogelijk.", "Welke denkstrategie pas je toe?"],
     start: null, startNote: "Je hebt geen bestand nodig.", example: null, submit: KLAS }
  ] },

/* ================= HOOFDSTUK 3 ================= */
{ id: "h3", title: "3. Je eerste programma",
  keys: [["⌘ + S", "Je bestand bewaren"], ["⌘ + O", "Een bestand openen in VS Code"]],
  hulpNote: "<b>Loopt je code vast?</b> Volg de controles op de achterkant van de hulpkaart, in de juiste volgorde.",
  intro: "Je installeert VS Code, maakt je eerste Python-bestand en laat de computer iets op het scherm tonen.",
  goals: [
   "Ik kan een nieuw Python-bestand maken en bewaren in mijn map ICT_PYTHON.",
   "Ik kan met print() tekst op het scherm tonen.",
   "Ik kan een programma uitvoeren met de run-knop.",
   "Ik kan commentaar schrijven met een hekje (#) en uitleggen waarom dat nuttig is.",
   "Ik kan fouten in een print-opdracht vinden en verbeteren.",
   "Ik kan een .py-bestand indienen en openen in VS Code."],
  theory: `
<h2>1. Waar schrijven we onze code?</h2>
<p>Je kan Python-code schrijven in heel wat programma's en apps. Wij gebruiken <b>Visual Studio Code</b> (kortweg VS Code). Het programma is gratis, dus je kan het ook thuis installeren om te oefenen.</p>
${IMG("p1-welcome.jpg", "Startscherm van VS Code met New File… aangeduid", "wide")}
<div class="tip"><b>Belangrijk:</b> zorg dat je een map klaar hebt met de naam <b>ICT_PYTHON</b>. Daarin bewaar je al je bestanden. Je vindt ze later alleen terug als je ze in deze map opslaat.</div>

<h2>2. Een Python-bestand maken</h2>
<ol class="howto">
<li>Klik op <b>New File</b>.</li>
<li>Er wordt gevraagd welk type bestand je wil maken. Typ <b>python</b>.</li>
<li>Kies <b>Create New File (python)</b>.</li>
${IMG("p2-newfile.jpg", "Keuzevak New File met python getypt en Create New File (python) aangeduid", "wide")}
<li>Er wordt gevraagd waar je het bestand wil opslaan. Kies jouw map.</li>
<li>Pas de bestandsnaam aan, bijvoorbeeld <b>hello.py</b>. Een Python-bestand eindigt altijd op <b>.py</b>.</li>
</ol>
${IMG("p3-bewaar.jpg", "Venster Bewaar met naam hello.py en locatie ICT_PYTHON", "wide")}
<div class="tip"><b>Ter info:</b> geef elk bestand een naam waaraan je meteen ziet wat erin staat. Zo vind je nadien je bestanden gemakkelijk terug.</div>

<h2>3. Print</h2>
<p>We maken een bestand hello.py en typen daarin deze code:</p>
${CODE(`# Dit is een "Hello, World!" programma
print("Hello, World!")`)}
<p>Bewaar je bestand met <kbd>⌘</kbd> + <kbd>S</kbd>. Klik daarna op de <b>run-knop</b> (de driehoek rechtsboven) om het resultaat te zien in de console. Het programma toont de tekst die tussen de aanhalingstekens staat.</p>
${IMG("p4-run.jpg", "VS Code met hello.py: de run-knop rechtsboven en de uitvoer in de terminal onderaan aangeduid", "wide")}
<p class="note">Rechtsboven zie je de run-knop. Onderaan, in de terminal, verschijnt de uitvoer van je programma.</p>
${OUT(`Hello, World!`)}
<div class="tip"><b>Belangrijk:</b> voor elke regel tekst die je wil tonen, heb je een nieuwe <code>print()</code>-opdracht nodig.</div>
<div class="tip"><b>Ter info:</b> verandert je uitvoer niet nadat je iets aanpaste? Dan ben je waarschijnlijk vergeten te bewaren. Druk op <kbd>⌘</kbd> + <kbd>S</kbd> en voer je programma opnieuw uit.</div>

<h2>4. Commentaar</h2>
<p>Wanneer je in Python een <b>hekje (#)</b> gebruikt, schrijf je <span class="hl">commentaar</span>. Alles wat na het hekje komt, wordt niet gezien als code. Het is extra uitleg die je erbij schrijft om te vertellen wat je programma doet. Dat is handig als je later terugkijkt naar je code, of als iemand anders je code leest.</p>
${CODE(`# Dit programma toont mijn naam
print("Emma") # hier komt mijn voornaam`)}
${OUT(`Emma`)}
<div class="tip"><b>Belangrijk:</b> noteer bovenaan elk programma in commentaar wat je in die oefening zal doen. Heb je veel regels of moeilijke stukken, schrijf dan ook tussen de regels commentaar.</div>

<h2>5. Je project indienen en openen</h2>
<p>Een gemaakt bestand dien je in via de <b>uploadzone van Smartschool</b>. Je kan daar gewoon je .py-bestand indienen.</p>
${SHOT("P5", "de uploadzone in Smartschool met een ingediend .py-bestand")}
<p>Een .py-bestand openen vanuit de uploadzone lukt niet. Download het eerst en open het daarna vanuit VS Code:</p>
<ol class="howto">
<li>Klik op <b>File</b>, helemaal links bovenaan.</li>
<li>Kies <b>Open…</b> (of druk op <kbd>⌘</kbd> + <kbd>O</kbd>).</li>
<li>Kies het juiste bestand uit de map Downloads.</li>
</ol>
${IMG("p6-openfile.jpg", "Menu File in VS Code met Open… en de sneltoets ⌘O aangeduid", "small")}`,
  quiz: [
   { t: "out", q: "Wat is de uitvoer van dit programma?", code: `print("Hello, World!")`, o: ["Hello, World!", "\"Hello, World!\"", "print(\"Hello, World!\")", "Er verschijnt niets"], a: 0, e: "print() toont de tekst tussen de aanhalingstekens, zonder de aanhalingstekens zelf." },
   { t: "out", q: "Wat is de uitvoer van dit programma?", code: `# Dit programma toont mijn naam
print("Emma") # hier komt mijn voornaam`, o: ["Emma", "Emma # hier komt mijn voornaam", "Dit programma toont mijn naam\nEmma", "Er verschijnt niets"], a: 0, e: "Alles na een # is commentaar. Python slaat het over, dus alleen Emma verschijnt." },
   { t: "out", q: "Wat is de uitvoer van dit programma?", code: `# print("Hallo wereld")`, o: ["Er verschijnt niets", "Hallo wereld", "# print(\"Hallo wereld\")", "Een foutmelding"], a: 0, e: "De hele regel staat achter een #, dus het is commentaar. Python voert niets uit." },
   { t: "mc", q: "Je wil drie regels tekst onder elkaar tonen. Hoeveel print-opdrachten heb je nodig?", o: ["3", "1", "2", "Dat kan niet met print"], a: 0, e: "Voor elke regel tekst die je wil tonen, heb je een nieuwe print()-opdracht nodig." },
   { t: "mc", q: "Wat is er fout aan deze regel?", code: `print("Hallo wereld)`, o: ["Het sluitende aanhalingsteken ontbreekt", "print moet met een hoofdletter", "De haakjes zijn overbodig", "Er is niets fout"], a: 0, e: "Na wereld ontbreekt het aanhalingsteken. Dat is een fout tegen de syntax." },
   { t: "mc", q: "Wat is er fout aan deze regel?", code: `Print("Hallo wereld")`, o: ["Print mag geen hoofdletter hebben", "Het aanhalingsteken ontbreekt", "Er moet een # voor", "Er is niets fout"], a: 0, e: "Python is gevoelig voor hoofdletters: Print bestaat niet, print wel." },
   { t: "mc", q: "Wat is er fout aan deze regel?", code: `print "Hallo wereld"`, o: ["De haakjes ontbreken", "De aanhalingstekens zijn overbodig", "print moet met een hoofdletter", "Er is niets fout"], a: 0, e: "Na print komen altijd haakjes: print(\"Hallo wereld\")." },
   { t: "tf", q: "Als je commentaar toevoegt, verandert de uitvoer van je programma.", a: false, e: "Commentaar wordt door Python genegeerd. De uitvoer blijft dezelfde." },
   { t: "vul", q: "Een Python-bestand eindigt altijd op …", a: [".py", "py"], e: "Een Python-bestand eindigt op .py, bijvoorbeeld hello.py." },
   { t: "vul", q: "Met welk teken begin je commentaar in Python?", a: ["#", "hekje", "een hekje"], e: "Commentaar begint met een hekje (#)." },
   { t: "mc", q: "Waar bewaar je al je Python-bestanden?", o: ["In de map ICT_PYTHON", "In Downloads", "Op het bureaublad", "In de uploadzone van Smartschool"], a: 0, e: "Alles komt in je map ICT_PYTHON. Zo vind je je bestanden later terug." },
   { t: "volgorde", q: "Je wil een .py-bestand uit de uploadzone openen. Zet de stappen in de juiste volgorde.", items: ["Download het bestand uit de uploadzone.", "Klik in VS Code op File.", "Kies Open File.", "Kies het bestand in de map Downloads."], e: "Een .py-bestand open je niet vanuit de uploadzone: eerst downloaden, dan openen vanuit VS Code." },
   { t: "uitleg", q: "Waarom schrijf je commentaar in je code?",
     kern: [{ t: "Het legt uit wat je programma doet.", w: ["uitleg", "uitleggen", "legt uit", "wat het programma doet", "wat de code doet", "vertel", "beschrijf"] },
            { t: "Handig als je later terugkijkt naar je code.", w: ["later", "terug", "onthouden", "vergeten"] },
            { t: "Handig als iemand anders je code leest.", w: ["iemand anders", "ander", "leerkracht", "lezen", "leest"] },
            { t: "Python voert commentaar niet uit.", w: ["niet uitgevoerd", "genegeerd", "negeert", "geen code", "niet gezien", "overgeslagen"] }],
     model: "Commentaar is uitleg bij je code. Je schrijft erin wat je programma (of een stukje ervan) doet. Dat helpt jezelf als je later terugkijkt, en iemand anders die je code leest. Python voert commentaar niet uit." }
  ],
  exercises: [
   { title: "Oefening Jouw naam",
     task: ["Maak in je map ICT_PYTHON een nieuw bestand, bv. <b>jouw_naam.py</b>.", "Schrijf een programma dat deze gegevens toont, elk op een eigen regel: je naam; je straat en huisnummer; je postcode en gemeente; je geboortedatum.", "Gebruik voor elke regel een aparte print-opdracht.", "Schrijf de datum volgens de NBN-normen, bijvoorbeeld 23 september 2010.", "Voer je programma uit met de run-knop."],
     start: null, example: { out: `Emma Peeters
Schoolstraat 12
9000 Gent
23 september 2010`, note: "Een voorbeeld: jij toont natuurlijk je eigen gegevens." } },
   { title: "Oefening Commentaar toevoegen",
     task: ["Open je programma van de oefening Jouw naam.", "Voeg bovenaan commentaar toe over wat het programma doet.", "Zet bij elke print-regel een kort commentaartje.", "Voer je programma opnieuw uit. Is er iets veranderd aan de uitvoer?"],
     start: null, startNote: "Je werkt verder op je eigen bestand van de oefening Jouw naam.", example: { out: `Emma Peeters
Schoolstraat 12
9000 Gent
23 september 2010`, note: "Kijk goed: verandert de uitvoer door je commentaar?" } },
   { title: "Oefening Zoek de fout",
     task: ["Kopieer de code hieronder naar een nieuw bestand <b>zoek_de_fout.py</b>.", "Elke regel bevat een fout. Verbeter ze in VS Code.", "Voer je programma uit tot het werkt.", "Schrijf bij elke regel in commentaar wat de fout was."],
     start: null, copyCode: `print("Hallo wereld)
Print("Hallo wereld")
print "Hallo wereld"
# print("Hallo wereld")`, copyNote: "Kopieer deze code naar een nieuw bestand in VS Code:",
     example: { out: `Hallo wereld
Hallo wereld
Hallo wereld
Hallo wereld`, note: "Als alle vier de regels verbeterd zijn." } }
  ] },

/* ================= HOOFDSTUK 4 ================= */
{ id: "h4", title: "4. Variabelen, rekenen en printen",
  intro: "Een programma moet dingen onthouden: een prijs, een naam, een aantal. Dat doet het in variabelen. Daarna reken je ermee en toon je het resultaat.",
  goals: [
   "Ik kan uitleggen wat een variabele is: een naam en een waarde.",
   "Ik ken de afspraken voor de naam van een variabele.",
   "Ik ken de datatypes int, float, str, bool, list, tuple en dict.",
   "Ik kan rekenen met operatoren, ook met // en %.",
   "Ik kan tekst en variabelen combineren met een f-string."],
  theory: `
<h2>1. Wat is een variabele?</h2>
<p>Stel: je bouwt een programma voor een schoolshop. Het programma moet de prijs van een broodje onthouden, de naam van de klant en hoeveel broodjes er verkocht zijn. Waar bewaart de computer dat allemaal? In <b>variabelen</b>.</p>
<p>Een <span class="hl">variabele</span> is een doosje met een naam waarin je een waarde bewaart. Later in je programma kan je de <b>waarde</b> terugvinden via de naam van het doosje.</p>
${IMG("variabele.png", "De variabele naam bevat de waarde Frank: het doosje naam bevat nu de tekst Frank", "wide")}
<p>In Python hoef je niet te zeggen welk soort variabele je maakt. Je kiest een naam en Python bepaalt zelf het type op basis van de waarde die je erin stopt.</p>
${CODE(`# Variabelen
x = 5
y = "hello"
# Print de variabelen
print(x)
print(y)`)}
${OUT(`5
hello`)}
<div class="tip"><b>Belangrijk:</b> het gelijkheidsteken = betekent in Python niet "is gelijk aan", maar "bewaar de waarde rechts in de variabele links". Je leest <code>x = 5</code> dus als: x krijgt de waarde 5.</div>

<h2>2. Afspraken voor de naam van een variabele</h2>
<ul>
<li>Schrijf de naam met <b>kleine letters</b>. Python is gevoelig voor hoofdletters: de variabele Wereld is niet dezelfde als wereld.</li>
<li>Gebruik <b>geen spaties</b>. Wil je twee woorden, gebruik dan een underscore, bijvoorbeeld <code>aantal_deelnemers</code>.</li>
<li>Kies een <b>passende naam</b>. Dat is duidelijker voor jezelf en voor iemand anders die je code leest of verbetert.</li>
<li>Begin <b>nooit</b> met een cijfer of een speciaal teken.</li>
</ul>

<h2>3. Datatypes</h2>
<p>Een <span class="hl">datatype</span> zegt welk soort gegevens een waarde is. Het datatype bepaalt wat je met de waarde kan doen. Met getallen kan je rekenen, met tekst niet.</p>
<table class="info"><tr><th>Datatype</th><th>Naam in Python</th><th>Voorbeeld</th><th>Wat is het?</th></tr>
<tr><td>Geheel getal</td><td><code>int</code></td><td>1, 10, -5</td><td>Een getal zonder decimalen.</td></tr>
<tr><td>Kommagetal</td><td><code>float</code></td><td>3.14, -0.5, 2.0</td><td>Een getal met decimalen.</td></tr>
<tr><td>Tekst</td><td><code>str</code></td><td>"hallo", "123"</td><td>Tekens tussen enkele (') of dubbele (") aanhalingstekens.</td></tr>
<tr><td>Boolean</td><td><code>bool</code></td><td>True, False</td><td>Slechts twee waarden: waar of onwaar.</td></tr>
<tr><td>Lijst</td><td><code>list</code></td><td>[1, 2, 3]</td><td>Een geordende verzameling tussen vierkante haken. Je kan ze wijzigen.</td></tr>
<tr><td>Tupel</td><td><code>tuple</code></td><td>("rood", "blauw")</td><td>Zoals een lijst, maar met ronde haken. Je kan ze niet meer wijzigen.</td></tr>
<tr><td>Dictionary</td><td><code>dict</code></td><td>{"naam": "Elisa"}</td><td>Een verzameling sleutel-waardeparen tussen accolades.</td></tr></table>
<div class="tip"><b>Ter info: de punt in Python.</b> Python gebruikt een punt: 3.14 en niet 3,14. Typ je een komma, dan maakt Python er een tupel van. Bij het inlezen en tonen van getallen gebruik je dus altijd de punt.</div>
<p>Wil je weten welk type een waarde heeft? Gebruik dan de functie <code>type()</code>:</p>
${CODE(`print(type(5))       # <class 'int'>
print(type(3.14))    # <class 'float'>
print(type("hallo")) # <class 'str'>
print(type(True))    # <class 'bool'>`)}

<h2>4. Operatoren</h2>
<p>Wil je rekenen met variabelen, dan heb je een <b>operator</b> nodig. De meeste ken je al van wiskunde.</p>
<table class="info"><tr><th>Operator</th><th>Bewerking</th><th>Voorbeeld</th><th>Uitkomst</th></tr>
<tr><td><code>+</code></td><td>Optellen</td><td>3 + 3</td><td>6</td></tr>
<tr><td><code>-</code></td><td>Aftrekken</td><td>5 - 1</td><td>4</td></tr>
<tr><td><code>*</code></td><td>Vermenigvuldigen</td><td>10 * 6</td><td>60</td></tr>
<tr><td><code>/</code></td><td>Delen</td><td>20 / 4</td><td>5.0</td></tr>
<tr><td><code>**</code></td><td>Macht</td><td>2 ** 5</td><td>32</td></tr>
<tr><td><code>//</code></td><td>Gehele deling</td><td>15 // 2</td><td>7</td></tr>
<tr><td><code>%</code></td><td>Rest van een deling</td><td>15 % 2</td><td>1</td></tr></table>
<div class="tip"><b>Belangrijk:</b> een gewone deling met / geeft altijd een kommagetal, ook als de uitkomst een heel getal is: 20 / 4 geeft 5.0. Wil je enkel het gehele deel, dan gebruik je //.</div>

<h2>5. De f-string</h2>
<p>Een <span class="hl">f-string</span> is een gewone tekst met een <b>f</b> vlak voor de aanhalingstekens. Alles wat je daarin tussen accolades { } zet, vervangt Python door de waarde van die variabele. Zo combineer je tekst en variabelen in één print.</p>
${CODE(`naam = "Emma"
leeftijd = 16
print(f"{naam} is {leeftijd} jaar oud.")`)}
${OUT(`Emma is 16 jaar oud.`)}`,
  quiz: [
   { t: "uitleg", q: "Wat is een variabele? Leg uit in je eigen woorden.",
     kern: [{ t: "Een doosje of plek om iets te bewaren.", w: ["doos", "plek", "bewaar", "opslaan", "opslag", "onthoud"] },
            { t: "Een variabele heeft een naam.", w: ["naam"] },
            { t: "Er zit een waarde in.", w: ["waarde", "getal", "tekst", "inhoud"] }],
     model: "Een variabele is een doosje met een naam waarin je een waarde bewaart. Later in je programma vind je die waarde terug via de naam, bv. naam = \"Frank\"." },
   { t: "mc", q: "Hoe lees je x = 5 in Python?", o: ["x krijgt de waarde 5", "x is gelijk aan 5 (een vergelijking)", "x vermenigvuldigd met 5", "x is kleiner dan 5"], a: 0, e: "= betekent: bewaar de waarde rechts in de variabele links." },
   { t: "mc", q: "Welke naam voor een variabele volgt de afspraken?", o: ["aantal_deelnemers", "Aantal Deelnemers", "1ste_deelnemer", "aantal-deelnemers"], a: 0, e: "Kleine letters, geen spaties (gebruik een underscore) en nooit beginnen met een cijfer of speciaal teken." },
   { t: "tf", q: "De variabelen Wereld en wereld zijn dezelfde variabele.", a: false, e: "Python is gevoelig voor hoofdletters: Wereld en wereld zijn twee verschillende variabelen." },
   { t: "match", q: "Welk datatype heeft elke waarde?", p: [["-8", "int"], ["\"Hallo wereld\"", "str"], ["4.0", "float"], ["True", "bool"], ["[1, 2, 3]", "list"], ["(\"rood\", \"blauw\")", "tuple"], ["{\"naam\": \"Elisa\"}", "dict"]], e: "Bekijk de tabel met datatypes: let op de haken en de aanhalingstekens." },
   { t: "vul", q: "Vul aan: print(type(3.14)) toont <class '…'>", a: ["float"], e: "3.14 is een kommagetal, dus het type is float." },
   { t: "mc", q: "Hoe schrijf je drie komma vijf in Python?", o: ["3.5", "3,5", "3_5", "\"3,5\""], a: 0, e: "Python gebruikt een punt. Met een komma maakt Python er een tupel van." },
   { t: "out", q: "Wat is de uitvoer?", code: `print(20 / 4)`, o: ["5.0", "5", "4", "Een foutmelding"], a: 0, e: "Een gewone deling met / geeft altijd een kommagetal: 5.0." },
   { t: "out", q: "Wat is de uitvoer?", code: `print(15 // 2)`, o: ["7", "7.5", "1", "8"], a: 0, e: "// is de gehele deling: 15 gedeeld door 2 is 7, met rest 1." },
   { t: "out", q: "Wat is de uitvoer?", code: `print(15 % 2)`, o: ["1", "7", "7.5", "15"], a: 0, e: "% geeft de rest van de deling: 15 = 2 × 7 + 1." },
   { t: "out", q: "Wat is de uitvoer?", code: `print(2 ** 5)`, o: ["32", "10", "25", "7"], a: 0, e: "** is een macht: 2 × 2 × 2 × 2 × 2 = 32." },
   { t: "out", q: "Wat is de uitvoer?", code: `a = 12
a = a + 8
a = a / 2
print(a)`, o: ["10.0", "10", "20", "12"], a: 0, e: "a wordt eerst 20 en daarna 20 / 2 = 10.0. Een deling met / geeft altijd een kommagetal." },
   { t: "out", q: "Wat is de uitvoer?", code: `naam = "Emma"
leeftijd = 16
print(f"{naam} is {leeftijd} jaar oud.")`, o: ["Emma is 16 jaar oud.", "{naam} is {leeftijd} jaar oud.", "naam is leeftijd jaar oud.", "f\"Emma is 16 jaar oud.\""], a: 0, e: "In een f-string vervangt Python alles tussen { } door de waarde van de variabele." },
   { t: "uitleg", q: "Wat is een datatype, en waarom is het belangrijk om te weten welk datatype een variabele heeft?",
     kern: [{ t: "Een datatype zegt welk soort gegevens een waarde is.", w: ["soort", "type", "getal", "tekst", "int", "str", "float"] },
            { t: "Het bepaalt wat je met de waarde kan doen.", w: ["bepaalt", "kan doen", "kan je", "mogelijk", "werkt"] },
            { t: "Met getallen kan je rekenen, met tekst niet.", w: ["reken", "optellen", "berekening", "som"] }],
     model: "Een datatype zegt welk soort gegevens een waarde is, bijvoorbeeld een geheel getal (int), een kommagetal (float) of tekst (str). Het is belangrijk omdat het bepaalt wat je ermee kan doen: met getallen kan je rekenen, met tekst niet." }
  ],
  exercises: [
   { title: "Oefening Variabelen aanmaken",
     task: [`Maak een variabele ${VAR("merk")} en bewaar daarin het woord ${VAL('"Volvo"')}.`, `Maak een variabele ${VAR("model")} met het woord ${VAL('"EX30"')}.`, `Maak een variabele ${VAR("prijs_vanaf")} met het getal ${VAL("38990.00")}.`, `Maak een variabele ${VAR("kleur")} met het woord ${VAL('"Zwart"')}.`, `Maak een variabele ${VAR("verkocht")} met de waarde ${VAL("True")}.`, `Toon daarna alle variabelen met ${CO("print()")}.`],
     start: null, example: { out: `Volvo
EX30
38990.0
Zwart
True` } },
   { title: "Oefening Rekenen",
     task: [`Maak drie variabelen: ${VAR("x")} met ${VAL("8")}, ${VAR("y")} met ${VAL("3")} en ${VAR("z")} met ${VAL("2")}.`, `Toon het resultaat van: ${CO("x + y")}, ${CO("x - z")}, ${CO("y * z")} en ${CO("x / y")}.`],
     start: null, example: { out: `11
6
6
2.6666666666666665` } },
   { title: "Oefening Variabelen aanpassen",
     task: [`Maak een variabele ${VAR("a")} met de waarde ${VAL("12")}.`, `Tel er ${VAL("8")} bij en bewaar het resultaat opnieuw in ${VAR("a")}.`, `Deel ${VAR("a")} door ${VAL("2")} en bewaar het resultaat weer in ${VAR("a")}.`, `Toon de waarde van ${VAR("a")} na elke stap.`],
     start: null, example: { out: `12
20
10.0` } },
   { title: "Oefening Rest en gehele deling",
     task: ["We willen uitrekenen hoeveel groepjes van 4 leerlingen we kunnen maken met 23 leerlingen.", `Maak een variabele ${VAR("leerlingen")} met de waarde ${VAL("23")}.`, `Bereken met de gehele deling (${CO("//")}) hoeveel volledige groepjes van 4 er zijn.`, `Bereken met de rest-operator (${CO("%")}) hoeveel leerlingen er nog overblijven.`, "Toon het resultaat in een duidelijke zin met een f-string."],
     start: null, example: { out: `We kunnen 5 volledige groepjes maken en er blijven 3 leerlingen over.` } }
  ] },

/* ================= HOOFDSTUK 5 ================= */
{ id: "h4b", title: "5. Input: de gebruiker iets vragen",
  intro: "Tot nu toe deed je programma altijd hetzelfde. Met input() vraag je iets aan de gebruiker, en reageert je programma op wat hij typt.",
  goals: [
   "Ik kan iets vragen aan de gebruiker met input().",
   "Ik weet dat input() altijd tekst geeft, en ik kan een getal omzetten met int() of float().",
   "Ik kan een tekst over meerdere regels maken met een multiline string.",
   "Ik schrijf eerst mijn plan (invoer, verwerking, uitvoer, test) als commentaar bovenaan mijn programma."],
  hulpNote: "<b>Eerst denken, dan typen.</b> Bij elke oefening met input() schrijf je eerst je plan bovenaan als commentaar, zoals op de voorkant van de hulpkaart.",
  theory: `
<h2>1. Input: de gebruiker iets vragen</h2>
<p>Met de functie <code>input()</code> vraag je iets aan de gebruiker:</p>
<ol class="howto">
<li>Je roept input() op en bewaart het resultaat in een variabele.</li>
<li>Het programma pauzeert en toont je vraag. De gebruiker typt een antwoord en drukt op Enter.</li>
<li>Het antwoord wordt altijd als <b>tekst</b> (str) bewaard, ook als de gebruiker een getal typt.</li>
<li>Daarna kan je de waarde verder gebruiken: tonen of gebruiken in berekeningen.</li>
</ol>
${CODE(`naam = input("Voer je naam in: ")
print("Hallo, " + naam + "!")`)}
${OUT(`Voer je naam in: Frank
Hallo, Frank!`)}
<div class="tip"><b>Belangrijk:</b> alles wat je met input() inleest, is tekst. Wil je een getal, dan moet je de invoer meteen omzetten.</div>
<table class="info"><tr><th>Je wil inlezen</th><th>Schrijf je zo</th></tr>
<tr><td>Tekst</td><td><code>input("...")</code></td></tr>
<tr><td>Geheel getal</td><td><code>int(input("..."))</code></td></tr>
<tr><td>Kommagetal</td><td><code>float(input("..."))</code></td></tr></table>
<p>In dit voorbeeld vraag je twee gehele getallen, je berekent de som en je toont die met een f-string:</p>
${CODE(`getal1 = int(input("Wat is het eerste getal? "))
getal2 = int(input("Wat is het tweede getal? "))
som = getal1 + getal2
print(f"De som van {getal1} en {getal2} is {som}.")`)}
${OUT(`Wat is het eerste getal? 4
Wat is het tweede getal? 7
De som van 4 en 7 is 11.`)}

<h2>2. Tekst over meerdere regels</h2>
<p>Wil je een tekst over meerdere regels laten lopen, dan gebruik je een <b>multiline string</b>. Die begint en eindigt met drie dubbele aanhalingstekens. Je kan er gewoon op Enter drukken om een nieuwe regel te beginnen.</p>
${CODE(`mijn_string = """
Dit is een voorbeeld
van een multiline string
in Python.
"""
print(mijn_string)`)}

<h2>3. Eerst denken, dan typen</h2>
<p>Vanaf nu maak je programma's die iets vragen aan de gebruiker, er iets mee doen en iets tonen. Typ dan niet meteen code. Gebruik de <b>voorkant van je hulpkaart</b> en beantwoord eerst deze vijf vragen. Je antwoorden schrijf je als <b>commentaar</b> bovenaan je programma.</p>
<table class="info"><tr><th></th><th>Vraag</th><th>Wat schrijf je op?</th></tr>
<tr><td><b>1</b></td><td>Wat doet mijn programma?</td><td>Eén zin in je eigen woorden. Lukt dat niet? Lees de opdracht nog eens.</td></tr>
<tr><td><b>2</b></td><td>Invoer: wat vraag ik aan de gebruiker?</td><td>Welke gegevens je vraagt met input(), met een duidelijke variabele in kleine letters en het datatype: str, int of float.</td></tr>
<tr><td><b>3</b></td><td>Verwerking: wat doet mijn programma ermee?</td><td>De formule of de stappen.</td></tr>
<tr><td><b>4</b></td><td>Uitvoer: wat toon ik aan de gebruiker?</td><td>De volledige zin die de gebruiker te zien krijgt, met een voorbeeld. Die maak je straks met print() en een f-string.</td></tr>
<tr><td><b>5</b></td><td>Test: wat verwacht ik?</td><td>Een invoer die je zelf kiest, en wat eruit moet komen. Dat reken je met de hand uit.</td></tr></table>
<p>Daaronder zet je bij elk stukje code een kort kopje als commentaar: <code># invoer</code>, <code># verwerking</code> en <code># uitvoer</code>. Zo ziet dat eruit voor de oefening Rechthoek:</p>
${CODE(`# 1. Het programma toont de omtrek van een rechthoek.
# 2. Invoer: lengte (float), breedte (float)
# 3. Verwerking: omtrek = 2 * (lengte + breedte)
# 4. Uitvoer: De omtrek van de rechthoek is 14.0 cm.
# 5. Test: lengte 3 en breedte 4, ik verwacht 14.0

# invoer
lengte = float(input("Wat is de lengte? "))
breedte = float(input("Wat is de breedte? "))

# verwerking
omtrek = 2 * (lengte + breedte)

# uitvoer
print(f"De omtrek van de rechthoek is {omtrek} cm.")`)}
${OUT(`Wat is de lengte? 3
Wat is de breedte? 4
De omtrek van de rechthoek is 14.0 cm.`)}
<div class="tip"><b>Belangrijk:</b> toont je programma bij je test iets anders dan wat je met de hand uitrekende? Dan zit er een fout in je verwerking. Python geeft dan geen foutmelding, dus je moet ze zelf vinden.</div>`,
  quiz: [
   { t: "out", q: "De gebruiker typt Frank. Wat is de uitvoer na de vraag?", code: `naam = input("Voer je naam in: ")
print("Hallo, " + naam + "!")`, o: ["Hallo, Frank!", "Hallo, naam!", "Hallo, + Frank + !", "Voer je naam in: Frank"], a: 0, e: "naam bevat de tekst Frank. Met + plak je de stukjes tekst aan elkaar." },
   { t: "tf", q: "Typt de gebruiker een getal bij input(), dan bewaart Python het meteen als getal.", a: false, e: "Alles wat je met input() inleest, is tekst (str). Een getal moet je omzetten met int() of float()." },
   { t: "mc", q: "Je wil de gebruiker een kommagetal laten ingeven, bv. een prijs. Wat schrijf je?", o: ["float(input(\"Prijs? \"))", "int(input(\"Prijs? \"))", "input(\"Prijs? \")", "str(input(\"Prijs? \"))"], a: 0, e: "Een kommagetal lees je in met float(input(...)). Met int() lukt het alleen voor gehele getallen." },
   { t: "volgorde", q: "Zet in de juiste volgorde wat er gebeurt bij input().", items: ["Je roept input() op en bewaart het resultaat in een variabele.", "Het programma pauzeert en toont je vraag.", "De gebruiker typt een antwoord en drukt op Enter.", "Het antwoord wordt als tekst in de variabele bewaard."], e: "Eerst de vraag, dan het antwoord, en dat antwoord wordt altijd als tekst bewaard." },
   { t: "volgorde", q: "Eerst denken, dan typen. Zet de vragen van je plan in de juiste volgorde.", items: ["Wat doet mijn programma?", "Invoer: wat vraag ik aan de gebruiker?", "Verwerking: wat doet mijn programma ermee?", "Uitvoer: wat toon ik aan de gebruiker?", "Test: wat verwacht ik?"], e: "Bekijk de voorkant van je hulpkaart." },
   { t: "mc", q: "In welk deel van je plan hoort omtrek = 2 * (lengte + breedte)?", o: ["Verwerking", "Invoer", "Uitvoer", "Test"], a: 0, e: "Een berekening is wat je programma doet met de invoer: de verwerking." },
   { t: "mc", q: "Waar schrijf je je plan?", o: ["Als commentaar bovenaan je programma", "In een print() bovenaan je programma", "Onderaan je programma, na de uitvoer", "In een apart Word-document"], a: 0, e: "Je plan staat als commentaar (met #) bovenaan je programma, zodat Python het niet uitvoert." },
   { t: "tf", q: "Bij stap 5 van je plan (Test) reken je de uitkomst met de hand uit, voor je het programma uitvoert.", a: true, e: "Zo kan je controleren of je programma juist rekent. Toont het iets anders, dan zit er een fout in." },
   { t: "vul", q: "Je wil een geheel getal inlezen. Vul aan: getal = …(input(\"Geef een getal: \"))", a: ["int"], e: "Een geheel getal lees je in met int(input(...)). Voor een kommagetal gebruik je float." },
   { t: "out", q: "De gebruiker typt 4. Wat is de uitvoer na de vraag?", code: `getal = int(input("Geef een getal: "))
print(getal * 3)`, o: ["12", "444", "43", "Een foutmelding"], a: 0, e: "Door int() is de invoer een getal geworden: 4 × 3 = 12." },
   { t: "uitleg", q: "Waarom zet je int() of float() rond input() als je met de invoer wil rekenen?",
     kern: [{ t: "input() geeft altijd tekst (str).", w: ["tekst", "str", "string", "altijd"] },
            { t: "Met tekst kan je niet rekenen.", w: ["reken", "berekening", "optellen", "som", "vermenigvuldig"] },
            { t: "int() of float() zet de tekst om naar een getal.", w: ["omzet", "zet om", "omzetten", "getal", "int", "float"] }],
     model: "Alles wat je met input() inleest, is tekst (str), ook als de gebruiker een getal typt. Met tekst kan je niet rekenen. Daarom zet je de invoer meteen om naar een getal: met int() voor een geheel getal en met float() voor een kommagetal." }
  ],
  exercises: [
   { title: "Oefening Naam",
     task: ["Schrijf eerst je plan bovenaan als commentaar (voorkant van de hulpkaart).", `Vraag de naam van de gebruiker met ${CO("input()")} en bewaar die in een variabele ${VAR("naam")}.`, "Toon daarna een bericht met die naam."],
     start: null, example: { test: "Typ als naam <b>Frank</b>. Dan moet je programma Frank welkom heten.", out: `Wat is je naam? [[Frank]]
Welkom Frank, dit is onze eerste eigen oefening.`, note: "Je welkomstzin mag anders zijn." } },
   { title: "Oefening Vermenigvuldigen",
     task: ["Schrijf eerst je plan bovenaan als commentaar (voorkant van de hulpkaart).", "Vraag de gebruiker een geheel getal.", "Toon het resultaat van de vermenigvuldiging van dat getal met 5."],
     start: null, example: { test: "Geef het getal <b>7</b> in. Dan moet de uitkomst <b>35</b> zijn.", out: `Geef een geheel getal: [[7]]
7 x 5 = 35`, note: "Je zin mag anders zijn, zolang de uitkomst klopt." } },
   { title: "Oefening Rechthoek",
     task: ["Schrijf eerst je plan bovenaan als commentaar (voorkant van de hulpkaart).", "Vraag de lengte en de breedte van een rechthoek.", "Bereken de omtrek en toon die."],
     start: null, example: { test: "Geef als lengte <b>5</b> en als breedte <b>3</b> in. Dan moet de omtrek <b>16.0</b> zijn.", out: `Wat is de lengte? [[5]]
Wat is de breedte? [[3]]
De omtrek van de rechthoek is 16.0.` } },
   { title: "Oefening Verschil",
     task: ["Schrijf eerst je plan bovenaan als commentaar (voorkant van de hulpkaart).", "Vraag twee kommagetallen aan de gebruiker.", "Toon het verschil."],
     start: null, example: { test: "Geef als eerste getal <b>7.5</b> en als tweede getal <b>2.25</b> in. Dan moet het verschil <b>5.25</b> zijn.", out: `Geef het eerste kommagetal: [[7.5]]
Geef het tweede kommagetal: [[2.25]]
Het verschil is 5.25.`, note: "Typ een punt (7.5), geen komma." } },
   { title: "Oefening Adres",
     task: ["Schrijf eerst je plan bovenaan als commentaar (voorkant van de hulpkaart).", "Vraag de gemeente, de straat, de postcode, het huisnummer en de naam van de gebruiker.", "Zet alles in de juiste volgorde in een multiline string en toon die."],
     start: null, example: { test: "Geef deze gegevens in: <b>Gent</b>, <b>Schoolstraat</b>, <b>9000</b>, <b>12</b> en <b>Emma Peeters</b>. Dan moet het adres in de juiste volgorde op drie regels verschijnen.", out: `Gemeente: [[Gent]]
Straat: [[Schoolstraat]]
Postcode: [[9000]]
Huisnummer: [[12]]
Naam: [[Emma Peeters]]

Emma Peeters
Schoolstraat 12
9000 Gent` } }
  ] },

{ title: "6. Omgaan met fouten" },
{ title: "Herhaling hoofdstuk 1 tot 6" },
{ title: "7. De selectie" },
{ title: "8. De iteratie" },
{ title: "9. Lijsten" },
{ title: "10. Wiskundige bewerkingen en bibliotheken" },
{ title: "11. Dictionaries" }

 ] }]
});
}
