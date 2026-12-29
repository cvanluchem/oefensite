/* Cursus Foto en video (3ICT) — foto- en videobewerking, 2e graad, schooljaar 26-27.
   Gebaseerd op de cursus "Foto- en videobewerking" van de leraar (foto, greenscreen met iMovie),
   aangevuld met CapCut en de onderdelen uit het leerplan (beelden, geluid, video).
   Eén doorlopende opdracht: twee foto's → greenscreenvideo → korte film in CapCut. */
{
const SHOT = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Schermafbeelding volgt: ${d}</span></div>`;
const FOTO = (n, d) => `<div class="ph"><span class="phn">${n}</span><span>Voorbeeldfoto volgt: ${d}</span></div>`;
const IMG = (f, alt) => `<img class="shot" src="img/fotovideo/${f}" alt="${alt}">`;
const TIP = t => `<div class="tip"><b>Tip:</b> ${t}</div>`;
const LET = t => `<div class="tip"><b>Let op:</b> ${t}</div>`;
const BELANGRIJK = t => `<div class="info"><b>Belangrijk:</b> ${t}</div>`;
const KAART = (titel, wat, hoe, let, foto) => `<h3>${titel}</h3><div class="twocol"><div><p>${wat}</p><p><b>Zo doe je het:</b> ${hoe}</p>${let ? `<p><b>Let op:</b> ${let}</p>` : ""}</div><div>${foto}</div></div>`;
const OPEN = (l, open) => ({ l, open });
const F = (l, ...a) => ({ l, a });
const JN = (l, a, e) => ({ l, k: ["ja", "nee"], a, e });
const Q = (s, ...v) => ({ s, v });

window.COURSES.push({
 id: "fotovideo", vak: "3ICT", icon: "img/iconen/fotovideo.png", program: "Foto's, iMovie en CapCut", title: "Foto en video", sub: "Foto- en videobewerking", color: "#6a35d6", letter: "FV",
 noExample: "Er is (nog) geen voorbeeld. Controleer je werk stap voor stap met de opdracht.",
 groups: [{ name: "", chapters: [

/* ================= 1. FOTO ================= */
{ id: "h1", title: "1. Een sterke foto maken en bewerken", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Je leert een sterke foto maken met de camera van je smartphone of iPad: compositie, perspectief, de regel van derden en de juiste instellingen. Daarna bewerk je je foto in de app Foto's: bijsnijden, rechtzetten, licht en kleur. Je leert ook wat resolutie is en wat je wel en niet mag met foto's van anderen.",
  goals: [
   "Ik kan leidende lijnen, een kader en rust gebruiken in mijn foto.",
   "Ik ken drie perspectieven: ooghoogte, kikker en vogel.",
   "Ik kan de regel van derden toepassen met het raster.",
   "Ik stel mijn camera goed in: scherpstellen, licht, stilhouden, dichterbij gaan.",
   "Ik kan een foto bijsnijden, rechtzetten en het licht en de kleur aanpassen, en ik bewaar het origineel.",
   "Ik kan uitleggen wat pixels, resolutie en bestandsgrootte zijn.",
   "Ik vraag toestemming voor ik iemand fotografeer of een foto deel."],
  theory: `
<h2>1. Compositie: waar zet je wat?</h2>
<p><b>Compositie</b> is de manier waarop je alles in je foto plaatst. Met een goede compositie kijkt de kijker meteen naar het juiste.</p>
${KAART("Leidende lijnen", "Leidende lijnen zijn lijnen in je beeld die het oog naar het onderwerp brengen: een weg, een hek, een trap of de rand van een muur. Je ogen volgen die lijn vanzelf, zoals een pijl. Zo krijgt je foto ook diepte.", "zoek eerst een lijn. Zet je onderwerp daar waar de lijn naartoe loopt.", "een lijn die uit het beeld loopt, leidt de kijker weg.", FOTO("FV1", "een foto met leidende lijnen"))}
${KAART("Kader", "Een kader is iets op de voorgrond dat rond je onderwerp past, als een lijst: een deur, een raam, een poort of overhangende takken. Je kijkt door een opening, zodat je blik bij het onderwerp blijft.", "stap achteruit tot de opening rond je onderwerp past. Tik daarna op je onderwerp om scherp te stellen.", "het kader mag niet belangrijker worden dan je onderwerp.", FOTO("FV2", "een foto met een kader"))}
${KAART("Rust", "Rust betekent dat niets in de achtergrond de aandacht wegtrekt. Een drukke achtergrond met fietsen, borden of mensen leidt af. Bij een egale achtergrond weet de kijker meteen waarover de foto gaat.", "kijk vóór je klikt ook áchter je onderwerp en naar de randen. Zet een stap opzij of ga lager staan.", "komt er een paal of boom uit iemands hoofd?", FOTO("FV3", "een foto met een rustige achtergrond"))}

<h2>2. Perspectief: vanwaar fotografeer je?</h2>
<p>Het <b>perspectief</b> is de hoogte en de hoek van waaruit je fotografeert. Het verandert hoe groot of belangrijk je onderwerp lijkt.</p>
${KAART("Ooghoogte", "De camera staat even hoog als de ogen of het midden van je onderwerp. Je kijkt je onderwerp recht aan, zoals in een gewoon gesprek. De foto voelt natuurlijk: niemand lijkt groter of kleiner dan hij is.", "zit je onderwerp of is het klein? Ga dan door je knieën en houd de gsm recht.", "", IMG("perspectief-ooghoogte.svg", "De camera op ooghoogte, recht voor het gezicht"))}
${KAART("Kikkerperspectief", "Je fotografeert van laag naar boven, zoals een kikker. Daardoor lijkt je onderwerp groter, langer en machtiger. Denk aan een sportaffiche of een hoge toren.", "hurk en richt de camera schuin omhoog, met de lucht of een gevel als achtergrond.", "van te dichtbij worden gezichten vervormd.", IMG("perspectief-kikker.svg", "De camera laag bij de grond, schuin omhoog gericht"))}
${KAART("Vogelperspectief", "Je fotografeert van boven naar beneden, zoals een vogel. Je onderwerp lijkt kleiner en je ziet goed hoe dingen naast elkaar liggen.", "houd de camera boven je onderwerp, evenwijdig met de tafel of de grond. Blijf veilig staan: niet op stoelen klimmen.", "let op je eigen schaduw in beeld.", IMG("perspectief-vogel.svg", "De camera boven het onderwerp, recht naar beneden gericht"))}

<h2>3. De regel van derden</h2>
<div class="twocol"><div>
<p>Verdeel je beeld in gedachten in <b>negen gelijke vakken</b>: twee lijnen van boven naar onder en twee van links naar rechts.</p>
<p>Waar de lijnen kruisen (de gele punten), kijkt ons oog graag. Een onderwerp daar maakt de foto spannender dan in het midden.</p>
<p><b>Zo doe je het:</b> zet het <b>raster</b> aan en plaats het gezicht of de ogen op een bovenste kruispunt.</p>
</div><div>${IMG("regel-van-derden.jpg", "De regel van derden: een raster met negen vakken en vier gele kruispunten")}</div></div>
${TIP("het raster zet je aan via <b>Instellingen → Camera → Raster</b>. Het helpt ook om je horizon recht te houden.")}
<p>De regel van derden is een hulpmiddel. Bij symmetrie of een spiegeling mag je je onderwerp wel in het midden zetten.</p>

<h2>4. Je camera goed gebruiken</h2>
<ul>
<li>Maak je <b>lens proper</b> met een zacht doekje: vette vingers geven wazige foto's.</li>
<li>Zet het <b>raster</b> aan voor een rechte horizon en de regel van derden.</li>
<li><b>Tik op je onderwerp</b> om scherp te stellen en het licht te regelen.</li>
<li>Let op het <b>licht</b>: liefst van voor of opzij, niet recht achter je onderwerp (tegenlicht).</li>
<li>Stap <b>dichterbij</b> in plaats van in te zoomen. Inzoomen maakt je foto minder scherp.</li>
<li>Houd je gsm <b>stil met twee handen</b>, ellebogen tegen je lichaam.</li>
<li>Neem <b>meerdere foto's</b> en kies daarna de beste.</li>
</ul>

<h2>5. Een foto bewerken in Foto's</h2>
<p>Bewerken maakt een goede foto nog beter. Het maakt van een slechte foto geen goede foto.</p>
<ol class="howto">
<li>Open de foto in de app <b>Foto's</b>.</li>
<li><b>Dupliceer</b> eerst je foto (de drie puntjes → <b>Dupliceer</b>). Zo bewaar je het origineel.</li>
<li>Tik op <b>Wijzig</b>.</li>
<li><b>Aanpassen:</b> verschuif de regelaars voor bijvoorbeeld <b>belichting</b>, <b>helderheid</b>, <b>contrast</b>, <b>schaduwen</b> en <b>verzadiging</b> (hoe fel de kleuren zijn).</li>
<li><b>Filters:</b> kies eventueel een filter, maar overdrijf niet.</li>
<li><b>Bijsnijden:</b> snij weg wat niet belangrijk is, zet een scheve horizon recht en kies een verhouding (bv. 16:9 voor een video).</li>
<li>Tik op <b>Gereed</b>. Vergelijk de voor en na: tik op de foto en houd ingedrukt om het origineel te zien.</li>
</ol>
${SHOT("FV4", "het bewerkingsscherm van Foto's met Aanpassen, Filters en Bijsnijden")}
${TIP("kleine aanpassingen zijn mooier dan grote. Een foto die er ‘bewerkt’ uitziet, is meestal te veel bewerkt.")}

<h2>6. Pixels, resolutie en bestandsgrootte</h2>
<ul>
<li>Een digitale foto bestaat uit duizenden kleine vierkantjes: <b>pixels</b>.</li>
<li>De <b>resolutie</b> is het aantal pixels, bijvoorbeeld 4032 × 3024. Meer pixels = meer details, maar ook een groter bestand.</li>
<li>Als je een foto <b>bijsnijdt</b>, gooi je pixels weg. Snij je te veel weg, dan wordt je foto vaag als je ze groot toont.</li>
<li>Voor een presentatie of een website heb je geen enorme foto nodig. Een kleinere versie laadt sneller en neemt minder plaats in.</li>
<li>Op de Mac kies je in Foto's bij <b>Archief → Exporteer</b> de grootte (bv. <b>Groot</b> of <b>Normaal</b>).</li>
</ul>
<p>Op de Mac zie je in Foto's bij het aanpassen ook een <b>histogram</b>: een grafiekje van de donkere (links) en lichte (rechts) delen van je foto. Zit alles helemaal links, dan is je foto te donker.</p>

<h2>7. Wat mag wel en wat niet?</h2>
<ul>
<li><b>Portretrecht:</b> vraag altijd toestemming voor je iemand fotografeert of een foto van iemand deelt.</li>
<li>Zet geen foto's van klasgenoten online zonder hun toestemming.</li>
<li><b>Auteursrecht:</b> een foto van iemand anders mag je niet zomaar gebruiken. Vermeld de bron, of gebruik je eigen foto's. Meer hierover in hoofdstuk 2.</li>
</ul>`,
  quiz: [
   { t: "match", q: "Koppel elke techniek aan de juiste omschrijving.", p: [["Leidende lijnen", "Een weg of hek brengt je oog naar het onderwerp"], ["Kader", "Je fotografeert door een deur, raam of poort"], ["Rust", "Niets in de achtergrond trekt de aandacht weg"], ["Regel van derden", "Je onderwerp staat op een kruispunt van het raster"]], e: "Dit zijn de vier technieken uit dit hoofdstuk." },
   { t: "match", q: "Welk perspectief is het?", p: [["Je fotografeert een basketballer van laag naar boven: hij lijkt groot en sterk", "Kikkerperspectief"], ["Je fotografeert je bord eten recht van boven", "Vogelperspectief"], ["Je gaat door je knieën om een kind recht aan te kijken", "Ooghoogte"]], e: "Kikker = van onder, vogel = van boven, ooghoogte = recht aankijken." },
   { t: "mc", q: "Waar zet je volgens de regel van derden het gezicht van iemand?", o: ["Op een bovenste kruispunt van het raster", "Precies in het midden", "Helemaal onderaan", "Zo dicht mogelijk bij de rand"], a: 0, e: "Op een kruispunt kijkt ons oog graag. Dat maakt de foto spannender." },
   { t: "mc", q: "Je onderwerp is te klein in beeld. Wat doe je?", o: ["Dichterbij gaan", "Inzoomen tot het groot is", "De foto later sterk bijsnijden", "Een filter kiezen"], a: 0, e: "Inzoomen en sterk bijsnijden maken je foto minder scherp. Dichterbij gaan is beter." },
   { t: "tf", q: "Je fotografeert iemand best met de zon recht achter die persoon.", a: false, e: "Fout: dan krijg je tegenlicht en wordt het gezicht donker. Licht van voor of opzij is beter." },
   { t: "mc", q: "Waarom dupliceer je je foto voor je hem bewerkt?", o: ["Zo bewaar je het origineel", "Dan wordt de foto scherper", "Anders kan je niet bijsnijden", "Dan is het bestand kleiner"], a: 0, e: "Zo heb je altijd het origineel nog, en kan je voor en na vergelijken." },
   { t: "tf", q: "Hoe meer pixels een foto heeft, hoe groter het bestand.", a: true, e: "Juist: meer pixels = meer details, maar ook een groter bestand." },
   { t: "mc", q: "Je wil een foto van je klasgenoot op sociale media zetten. Wat doe je eerst?", o: ["Toestemming vragen", "Een filter kiezen", "De foto kleiner maken", "Niets, het is jouw foto"], a: 0, e: "Portretrecht: iemand moet toestemming geven om zijn of haar foto te delen." },
   { t: "uitleg", q: "Leg in je eigen woorden uit wat de regel van derden is en waarom je hem gebruikt.",
     kern: [{ t: "Je verdeelt je beeld in negen gelijke vakken met twee horizontale en twee verticale lijnen.", w: ["negen", "9", "vakken", "lijnen", "raster"] },
            { t: "Je zet je onderwerp op een kruispunt, dat maakt de foto spannender dan in het midden.", w: ["kruispunt", "kruispunten", "spannender", "midden", "punt", "oog"] }],
     model: "Bij de regel van derden verdeel je je beeld in negen gelijke vakken, met twee lijnen van boven naar onder en twee van links naar rechts. Je zet je onderwerp, bijvoorbeeld de ogen van iemand, op een kruispunt van die lijnen. Daar kijkt ons oog graag, en zo is de foto spannender dan als alles in het midden staat." }
  ],
  exercises: [
   { title: "Opdracht deel 1: twee sterke foto's", klas: true,
     task: ["Ga per 2 of 3 op stap door de straten rond school.",
      "Zet eerst het <b>raster</b> aan en maak je lens proper.",
      "Maak <b>foto 1</b>: je klasgenoot. Vraag eerst toestemming. Gebruik minstens één compositie- of perspectieftechniek en de regel van derden.",
      "Maak <b>foto 2</b>: zonder personen, <b>liggend</b>. Dit wordt je achtergrond voor de greenscreenvideo in deel 3.",
      "Maak van elke foto meerdere versies en kies de beste twee.",
      "<b>Bewerk</b> je twee beste foto's in Foto's: dupliceer eerst, pas het licht en de kleur aan en snij bij of zet recht. Zet foto 2 in de verhouding <b>16:9</b>.",
      "Vergelijk voor en na.",
      Q("Denk na over je foto's.", OPEN("Welke technieken gebruikte je in foto 1 en foto 2?", "Bijvoorbeeld: foto 1 in ooghoogte, met de ogen op een bovenste kruispunt en een rustige achtergrond. Foto 2 met een weg als leidende lijn, in kikkerperspectief."), OPEN("Wat heb je bewerkt en waarom?", "Bijvoorbeeld: de horizon rechtgezet, de foto wat lichter gemaakt omdat ze te donker was, en bijgesneden zodat de paal links weg is.")),
      "Bewaar je foto's. Je hebt ze nodig in deel 3."],
     start: null, startNote: "Geen bestand: je werkt met de camera van je smartphone of iPad.",
     submit: "Dien je <b>twee originele foto's</b> en je <b>twee bewerkte foto's</b> in via de uploadzone in Smartschool." }
  ] },

/* ================= 2. RECHTEN ================= */
{ id: "rechten", title: "2. Rechten: wat mag je gebruiken?", lpd: "LPD 6 (ICT)",
  keys: [],
  intro: "Op internet vind je miljoenen foto's, video's en liedjes. Maar dat iets online staat, betekent niet dat je het zomaar mag gebruiken. Je leert wat auteursrecht en portretrecht zijn, wat Creative Commons betekent, waar je materiaal vindt dat je wel mag gebruiken en hoe je een bron vermeldt.",
  goals: [
   "Ik kan uitleggen wat auteursrecht is en weet dat ook werk zonder © beschermd is.",
   "Ik kan uitleggen wat portretrecht is en vraag toestemming voor ik iemand in beeld breng of deel.",
   "Ik weet welke gegevens (zoals de locatie) in een foto zitten en zet de locatie uit voor ik deel.",
   "Ik ken de betekenis van de Creative Commons-licenties (BY, SA, NC, ND en CC0).",
   "Ik weet waar ik foto's, video's en muziek vind die ik mag gebruiken.",
   "Ik lees altijd de voorwaarden van de licentie.",
   "Ik kan een correcte bronvermelding schrijven, ook bij AI-beelden."],
  theory: `
<h2>1. Auteursrecht</h2>
<p>Wie een foto, tekst, tekening, liedje of video maakt, is de <b>maker</b>. De maker heeft automatisch het <b>auteursrecht</b>: alleen hij of zij beslist wie het werk mag gebruiken, kopiëren of delen.</p>
<ul>
<li>Het werk is beschermd, <b>ook als er geen ©</b> bij staat.</li>
<li>Op internet staan = <b>niet</b> gratis te gebruiken.</li>
<li>Het auteursrecht geldt tot <b>70 jaar na de dood</b> van de maker. Daarna is het werk <b>publiek domein</b>: iedereen mag het gebruiken.</li>
<li>Je mag een <b>kort stukje citeren</b> (bv. een zin uit een boek), als je de bron vermeldt.</li>
</ul>
${BELANGRIJK("een liedje van Spotify of YouTube, een foto uit Google Afbeeldingen of een fragment uit een film mag je <b>niet</b> zomaar in je eigen werk gebruiken. Ook niet voor een opdracht in de klas.")}

<h2>2. Portretrecht</h2>
<p>Iedereen heeft recht op zijn eigen beeld. Dat heet <b>portretrecht</b>.</p>
<ul>
<li>Vraag <b>toestemming</b> voor je iemand herkenbaar fotografeert of filmt.</li>
<li>Vraag opnieuw toestemming voor je die foto of video <b>deelt</b> of online zet. Iemand kan ja zeggen tegen een foto, maar nee tegen Instagram.</li>
<li>Bij jonge kinderen vraag je toestemming aan de <b>ouders</b>.</li>
<li>Wil iemand niet in beeld? Respecteer dat. Fotografeer dan van achteren of iets anders.</li>
</ul>
${LET("deel nooit een foto of video die iemand belachelijk maakt, ook niet ‘voor de grap’. Dat kan pesten zijn.")}

<h2>3. Privacy: wat verraadt je foto?</h2>
<p>Een foto bewaart meer dan het beeld. Je gsm slaat er ook <b>extra gegevens</b> in op: de <b>datum</b>, het <b>toestel</b> en vaak de <b>locatie</b> waar je de foto nam.</p>
<ul>
<li>Wie je foto krijgt, kan soms zien <b>waar</b> ze gemaakt is. Een foto die je thuis maakte, kan dus verraden waar je woont.</li>
<li>Bekijk die gegevens zelf: open de foto in Foto's en tik op <b>ⓘ</b> (of veeg omhoog).</li>
<li>Deel je een foto? Tik bovenaan het deelvenster op <b>Opties</b> en zet <b>Locatie</b> uit.</li>
<li>Wil je dat je camera nooit de locatie bewaart? <b>Instellingen → Privacy en beveiliging → Locatievoorzieningen → Camera → Nooit</b>.</li>
<li>Kijk ook wat er <b>in beeld</b> staat: een huisnummer, een straatnaam, de naam van je school of een nummerplaat.</li>
</ul>
${SHOT("FV7", "het deelvenster met Opties en de schakelaar Locatie")}

<h2>4. Materiaal dat je wel mag gebruiken</h2>
<table class="info"><tr><th>Soort</th><th>Wat betekent het?</th></tr>
<tr><td><b>Eigen materiaal</b></td><td>Je eigen foto's, video's en geluid. Altijd het veiligst (met toestemming van wie in beeld is).</td></tr>
<tr><td><b>Publiek domein / CC0</b></td><td>Vrij voor iedereen: je mag alles, ook zonder naam van de maker.</td></tr>
<tr><td><b>Creative Commons (CC)</b></td><td>De maker geeft toestemming, maar met voorwaarden. Lees welke (zie hieronder).</td></tr>
<tr><td><b>Rechtenvrij (royalty-free)</b></td><td>Je mag het gratis gebruiken volgens de licentie van de website. Lees de voorwaarden.</td></tr></table>

<h2>5. De Creative Commons-licenties</h2>
<p>Een Creative Commons-licentie bestaat uit een paar letters. Elke letter is een voorwaarde.</p>
<table class="info"><tr><th>Letters</th><th>Betekenis</th><th>Wat moet je doen?</th></tr>
<tr><td><b>BY</b></td><td>Naamsvermelding</td><td>Vermeld de naam van de maker en de bron.</td></tr>
<tr><td><b>SA</b></td><td>Gelijk delen</td><td>Deel wat je ermee maakt onder dezelfde licentie.</td></tr>
<tr><td><b>NC</b></td><td>Niet commercieel</td><td>Niet gebruiken om geld te verdienen (bv. geen reclame voor een winkel).</td></tr>
<tr><td><b>ND</b></td><td>Geen afgeleide werken</td><td>Niet aanpassen: niet bijsnijden, geen filter, niet in een montage veranderen.</td></tr>
<tr><td><b>CC0</b></td><td>Geen voorwaarden</td><td>Vrij te gebruiken, ook zonder naam.</td></tr></table>
<p>Voorbeeld: <b>CC BY-NC</b> betekent: je mag het gebruiken met de naam van de maker, maar niet om geld te verdienen.</p>

<h2>6. Waar vind je materiaal?</h2>
<table class="info"><tr><th>Wat zoek je?</th><th>Waar?</th></tr>
<tr><td>Foto's en video's</td><td><b>Pixabay</b>, <b>Unsplash</b> en <b>Pexels</b>: gratis te gebruiken volgens hun eigen licentie. Een naamsvermelding is niet verplicht, maar wel netjes.</td></tr>
<tr><td>Afbeeldingen met Creative Commons</td><td><b>Wikimedia Commons</b> en de zoekmachine <b>Openverse</b>. Kijk bij elke afbeelding welke licentie ze heeft.</td></tr>
<tr><td>Muziek en geluidseffecten</td><td>De <b>Soundtracks</b> van iMovie, <b>Pixabay Music</b>, de <b>YouTube Audiobibliotheek</b>. In CapCut: lees of je de muziek ook buiten CapCut mag gebruiken.</td></tr>
<tr><td>Zoeken in Google Afbeeldingen</td><td>Kies <b>Tools → Gebruiksrechten → Creative Commons-licenties</b>. Controleer daarna toch de licentie op de website zelf.</td></tr></table>
${TIP("kies je bronnen voor je begint aan je montage. Zo moet je achteraf niets vervangen.")}

<h2>7. Een bron vermelden</h2>
<p>Zet de bron <b>klein</b> onderaan je dia of foto, of in de <b>aftiteling</b> van je video.</p>
<table class="info"><tr><th>Wat?</th><th>Voorbeeld van een bronvermelding</th></tr>
<tr><td>Foto van een website</td><td>Foto: Anna Peeters, Unsplash</td></tr>
<tr><td>Creative Commons</td><td>“Vuurtoren bij nacht” – Jan De Smet – CC BY 4.0 – Wikimedia Commons</td></tr>
<tr><td>Muziek</td><td>Muziek: “Sunny Day” – Pixabay Music</td></tr>
<tr><td>AI-beeld</td><td>Afbeelding gemaakt met AI</td></tr></table>
${LET("maak met AI nooit beelden of stemmen van echte personen (bv. een klasgenoot of een bekende) zonder hun toestemming. Dat is een deepfake en kan veel schade doen.")}`,
  quiz: [
   { t: "tf", q: "Een foto zonder © mag je vrij gebruiken.", a: false, e: "Fout: elk werk is automatisch beschermd door het auteursrecht, ook zonder ©." },
   { t: "tf", q: "Je mag een foto van een klasgenoot online zetten als je hem zelf gemaakt hebt, ook zonder het te vragen.", a: false, e: "Fout: portretrecht. Je vraagt toestemming om de foto te delen." },
   { t: "match", q: "Koppel elke Creative Commons-voorwaarde aan haar betekenis.", p: [["BY", "Vermeld de naam van de maker"], ["NC", "Niet gebruiken om geld te verdienen"], ["ND", "Niet aanpassen"], ["SA", "Delen onder dezelfde licentie"], ["CC0", "Vrij te gebruiken, zonder voorwaarden"]], e: "Elke letter is een voorwaarde die je moet volgen." },
   { t: "mc", q: "Je vindt een foto met de licentie CC BY-ND. Wat mag je NIET doen?", o: ["De foto bijsnijden of een filter toepassen", "De foto gebruiken met de naam van de maker", "De foto tonen in je presentatie", "De bron vermelden"], a: 0, e: "ND = geen afgeleide werken: je mag de foto niet aanpassen." },
   { t: "mc", q: "Waar vind je muziek die je onder je video mag zetten?", o: ["Pixabay Music of de Soundtracks van iMovie", "Spotify", "Een liedje van de radio", "Een YouTube-clip van een artiest"], a: 0, e: "Rechtenvrije muziek mag je gebruiken volgens de licentie." },
   { t: "mc", q: "Hoe lang geldt het auteursrecht?", o: ["Tot 70 jaar na de dood van de maker", "1 jaar", "Tot het werk online staat", "Voor altijd"], a: 0, e: "Daarna is het werk publiek domein." },
   { t: "mc", q: "Welke bronvermelding is correct voor een foto van Unsplash?", o: ["Foto: Anna Peeters, Unsplash", "Foto: internet", "Foto: Google", "Geen bron nodig, het is gratis"], a: 0, e: "Vermeld de maker en de website." },
   { t: "mc", q: "Je wil een foto die je thuis nam doorsturen naar iemand die je niet goed kent. Wat zet je uit bij het delen?", o: ["De locatie (via Opties)", "Het geluid", "De filter", "De helderheid"], a: 0, e: "In de foto kan de locatie zitten. Zo kan iemand zien waar je woont." },
   { t: "mc", q: "Je laat een AI een afbeelding maken. Wat zet je erbij?", o: ["Afbeelding gemaakt met AI", "Niets", "Je eigen naam als maker", "©"], a: 0, e: "Wees eerlijk: vermeld dat het beeld met AI gemaakt is." },
   { t: "uitleg", q: "Leg uit wat het verschil is tussen auteursrecht en portretrecht.",
     kern: [{ t: "Auteursrecht beschermt de maker van een werk (foto, tekst, muziek, video).", w: ["maker", "gemaakt", "werk", "liedje", "muziek", "tekst"] },
            { t: "Portretrecht beschermt de persoon die in beeld is: die moet toestemming geven.", w: ["in beeld", "persoon", "op de foto", "toestemming", "gefilmd", "gefotografeerd"] }],
     model: "Auteursrecht beschermt de maker van een werk, zoals een foto, liedje of video: alleen de maker beslist wie het mag gebruiken. Portretrecht beschermt de persoon die op de foto of in de video staat: die moet toestemming geven voor je het beeld maakt of deelt." }
  ],
  exercises: [
   { title: "Opdracht deel 2: materiaal dat ik mag gebruiken", klas: true,
     task: ["Mag het of mag het niet? Klik op <b>ja</b> of <b>nee</b>.",
      Q("Situaties", JN("Je zet een liedje van Spotify onder een reel die je op Instagram zet.", "nee", "Dat liedje is beschermd door het auteursrecht"), JN("Je gebruikt een foto van Pixabay in je presentatie en zet de bron erbij.", "ja", "Pixabay-foto's zijn gratis te gebruiken"), JN("Je zet een foto van een klasgenoot op TikTok zonder het te vragen.", "nee", "Portretrecht: je vraagt eerst toestemming"), JN("Je gebruikt een afbeelding met CC BY-NC in een reclamefilmpje voor de winkel van je tante.", "nee", "NC = niet om geld te verdienen, en reclame is commercieel"), JN("Je gebruikt een foto met CC0 in je schoolwerk, zonder de naam van de maker.", "ja", "CC0 heeft geen voorwaarden"), JN("Je neemt een foto uit Google Afbeeldingen omdat er geen © bij staat.", "nee", "Ook zonder © is een foto beschermd")),
      "Open een eigen foto in Foto's en tik op <b>ⓘ</b>.",
      Q("Privacy", OPEN("Welke gegevens zie je bij je foto (datum, toestel, locatie …)?", "Bijvoorbeeld: de datum en het uur, het type gsm en een kaartje met de plaats waar de foto genomen is. Die locatie zet je uit voor je de foto deelt.")),
      "Zoek <b>rechtenvrije muziek</b> voor je greenscreenvideo (deel 3), bijvoorbeeld in Pixabay Music of de Soundtracks van iMovie.",
      Q("Noteer je muziek.", OPEN("Titel, maker (als die er is) en waar je de muziek vond", "Bijvoorbeeld: “Sunny Day” – Pixabay Music. Of: Soundtrack “Bounce” uit iMovie.")),
      "Zoek op <b>Openverse</b> of <b>Wikimedia Commons</b> een afbeelding met de licentie <b>CC BY</b> die past bij je favoriete boek.",
      Q("Schrijf de bronvermelding.", OPEN("Bronvermelding van je afbeelding", "Bijvoorbeeld: “Bibliotheek in de avond” – Lisa Janssens – CC BY 4.0 – Wikimedia Commons. Titel, maker, licentie en website staan erin.")),
      "Bewaar je muziek en je afbeelding. Je kan ze gebruiken in deel 3 en 4."],
     start: null, startNote: "Geen bestand: je vult de vakjes hieronder in en zoekt online.",
     submit: "Niets indienen. Je antwoorden blijven bewaard op dit toestel." }
  ] },

/* ================= 2. GREENSCREEN ================= */
{ id: "h2", title: "3. Filmen met een greenscreen (iMovie)", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Je filmt jezelf voor een greenscreen en monteert de video in iMovie op de iPad. Je eigen foto uit deel 1 wordt de achtergrond. Je leert ook goed geluid opnemen en rechtenvrije muziek toevoegen.",
  goals: [
   "Ik kan uitleggen hoe een greenscreen werkt.",
   "Ik film goed voor een greenscreen: afstand, kleding, iPad liggend en stil, rustige ruimte.",
   "Ik kan in iMovie een foto als achtergrond zetten en de groene video erover plaatsen.",
   "Ik kan het groen/blauw-schermeffect verfijnen en de foto even lang maken als de video.",
   "Ik kan rechtenvrije muziek toevoegen en het volume aanpassen.",
   "Ik weet wat ik wel en niet mag met muziek en beelden van anderen."],
  theory: `
<h2>1. Wat is een greenscreen?</h2>
<div class="twocol"><div>
<p>Een <b>greenscreen</b> is een egaal groen doek of een groene muur waarvoor je filmt.</p>
<p>iMovie maakt alles wat groen is <b>doorzichtig</b>. Op die plaats verschijnt jouw eigen foto. Zo lijkt het alsof je daar echt staat.</p>
<p>Ook het weerbericht op tv wordt zo gemaakt.</p>
</div><div>${IMG("greenscreen-voor.jpg", "Een persoon voor een groen doek")}${IMG("greenscreen-na.jpg", "Dezelfde persoon met een foto van een straat als achtergrond")}</div></div>

<h2>2. Zo film je goed</h2>
<ul>
<li>Ga op <b>1 à 2 meter</b> van het doek staan, zodat je er geen schaduw op werpt.</li>
<li>Draag <b>geen groen</b>, anders verdwijnt een stuk van je lichaam.</li>
<li>Zet de iPad <b>liggend</b> en <b>stil</b>, liefst op een statief.</li>
<li>Zorg voor <b>gelijk licht</b> op het doek: geen schaduwen of plooien.</li>
<li>Spreek <b>duidelijk</b> in een <b>rustige ruimte</b>. Houd de iPad niet te ver van je weg, anders klinkt je stem hol.</li>
<li>Laat voor en na je tekst twee seconden stilte. Dat knip je later makkelijk weg.</li>
</ul>
${TIP("schrijf vooraf drie steekwoorden op een papiertje. Zo lees je niet voor en klink je natuurlijk.")}

<h2>3. Monteren in iMovie</h2>
<ol class="howto">
<li>Open iMovie en tik op <b>Begin nieuw project → Film</b>.</li>
<li>Voeg eerst je <b>achtergrondfoto</b> toe aan de tijdlijn.</li>
<li>Zet de afspeellijn aan het begin. Tik op <b>+ → Video</b> en tik <b>één keer</b> op je groene video in de lijst. Voeg hem nog niet toe.</li>
<li>Nu verschijnt de knop met <b>drie puntjes (…)</b> bij die video. Tik erop en kies <b>Groen/blauw scherm</b>.</li>
<li>Verfijn het effect met de <b>schuifregelaar</b> en het <b>bijsnijden</b> tot alle groen weg is.</li>
<li>Maak de foto <b>even lang</b> als je video: sleep aan het einde van de foto in de tijdlijn.</li>
<li>Zet het <b>Ken Burns-effect</b> uit (anders zoomt je foto langzaam in).</li>
</ol>
${SHOT("FV5", "iMovie op de iPad met de knop … en Groen/blauw scherm")}
${LET("staat er nog groen rond je haar of je handen? Verfijn met de schuifregelaar, of film opnieuw met meer afstand en beter licht.")}

<h2>4. Geluid en muziek</h2>
<ul>
<li>Tik op <b>+ → Audio</b> om muziek toe te voegen. In <b>Soundtracks</b> vind je rechtenvrije muziek van iMovie.</li>
<li>Tik op de muziek in de tijdlijn en zet het <b>volume</b> lager. Je stem moet altijd boven de muziek uit komen.</li>
<li>Laat de muziek zacht beginnen en eindigen: <b>infaden</b> en <b>uitfaden</b>.</li>
</ul>
${BELANGRIJK("muziek uit een liedje op Spotify of YouTube mag je niet zomaar gebruiken. Dat is beschermd door het <b>auteursrecht</b>. Gebruik <b>rechtenvrije</b> muziek.")}

<h2>5. Je video bewaren</h2>
<p>Tik op <b>Gereed</b> en daarna op het deelsymbool → <b>Bewaar video</b>. Je video komt in de app Foto's.</p>`,
  quiz: [
   { t: "mc", q: "Wat doet iMovie met alles wat groen is in je video?", o: ["Het wordt doorzichtig, zodat je achtergrondfoto verschijnt", "Het wordt wit", "Het wordt wazig", "Niets"], a: 0, e: "Het groen wordt doorzichtig. Daar komt je eigen foto." },
   { t: "tf", q: "Voor een greenscreen draag je best een groene trui.", a: false, e: "Fout: dan verdwijnt een stuk van je lichaam." },
   { t: "mc", q: "Waarom sta je 1 à 2 meter van het groene doek?", o: ["Zodat je geen schaduw op het doek werpt", "Zodat je groter lijkt", "Zodat het geluid beter is", "Dat is niet nodig"], a: 0, e: "Een schaduw op het doek is niet egaal groen en wordt dus niet doorzichtig." },
   { t: "volgorde", q: "Zet de stappen in iMovie in de juiste volgorde.", items: ["Begin nieuw project → Film", "Voeg de achtergrondfoto toe aan de tijdlijn", "Tik op + → Video en tik één keer op je groene video", "Tik op … → Groen/blauw scherm", "Maak de foto even lang als de video"], e: "Eerst de foto, dan de groene video erover." },
   { t: "mc", q: "Je foto zoomt langzaam in tijdens je video. Wat zet je uit?", o: ["Het Ken Burns-effect", "Het volume", "Het groen/blauw scherm", "Het raster"], a: 0, e: "Het Ken Burns-effect laat een foto langzaam in- of uitzoomen." },
   { t: "mc", q: "Welke muziek mag je onder je video zetten?", o: ["Rechtenvrije muziek, bv. de soundtracks van iMovie", "Elk liedje van Spotify", "Een liedje van YouTube als je de bron vermeldt", "Alleen muziek van bekende artiesten"], a: 0, e: "Gewone liedjes zijn beschermd door het auteursrecht. Gebruik rechtenvrije muziek." },
   { t: "tf", q: "De muziek mag harder klinken dan je stem.", a: false, e: "Fout: je stem moet altijd goed verstaanbaar blijven." },
   { t: "uitleg", q: "Leg uit hoe een greenscreen werkt.",
     kern: [{ t: "Je filmt voor een egaal groen doek.", w: ["groen", "doek", "muur", "filmt", "achter"] },
            { t: "Het programma maakt het groen doorzichtig en zet er een andere achtergrond.", w: ["doorzichtig", "weg", "achtergrond", "foto", "vervangt", "verschijnt"] }],
     model: "Je filmt jezelf voor een egaal groen doek. iMovie maakt alles wat groen is doorzichtig. Op die plaats verschijnt een andere achtergrond, bijvoorbeeld je eigen foto. Zo lijkt het alsof je daar echt staat." }
  ],
  exercises: [
   { title: "Opdracht deel 3: mijn foto als achtergrond",
     task: ["Maak een video van <b>45 tot 60 seconden</b> met <b>foto 2</b> uit deel 1 als achtergrond.",
      "Leg in je video uit waarom <b>foto 1</b> een goede foto is:<ul><li>Wat zie je en waarom koos je dit?</li><li>Welke compositie en welk perspectief gebruikte je?</li><li>Wat heb je bewerkt?</li></ul>",
      "Schrijf vooraf drie steekwoorden op een papiertje. Oefen één keer hardop.",
      "Film jezelf voor het greenscreen: 1 à 2 meter van het doek, geen groen aan, iPad liggend en stil, rustige ruimte.",
      "Monteer in iMovie: eerst foto 2 in de tijdlijn, daarna je groene video met <b>Groen/blauw scherm</b>. Verfijn tot alle groen weg is.",
      "Maak de foto even lang als je video en zet het Ken Burns-effect uit.",
      "Knip de stilte aan het begin en het einde weg.",
      "Voeg je <b>rechtenvrije muziek</b> uit deel 2 toe en zet ze zacht genoeg, zodat je stem goed verstaanbaar is.",
      "Bewaar je video in Foto's."],
     start: null, startNote: "Je werkt met je foto's uit deel 1 en de iPad.",
     submit: "Dien je <b>video</b> in via de uploadzone in Smartschool." }
  ] },

/* ================= 3. CAPCUT ================= */
{ id: "h3", title: "4. Een video monteren in CapCut", lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Je monteert een korte reel in CapCut. Je leert knippen, splitsen en de volgorde aanpassen, overgangen en tussentitels toevoegen, ondertitels maken, werken met geluidssporen en je film exporteren in de juiste kwaliteit.",
  goals: [
   "Ik ken de onderdelen van CapCut: voorbeeldscherm, tijdlijn, afspeellijn en werkbalk.",
   "Ik maak eerst een shotlijst voor ik begin te filmen.",
   "Ik kan clips toevoegen, splitsen, inkorten, verwijderen, kopiëren en van volgorde veranderen.",
   "Ik kan overgangen tussen clips en een tussentitel toevoegen.",
   "Ik kan een overlay (een extra laag) toevoegen, kleiner maken en verplaatsen.",
   "Ik kan automatische ondertitels maken en verbeteren.",
   "Ik kan werken met geluidssporen: muziek, stem en geluidseffecten, met het juiste volume.",
   "Ik kan een korte, verticale reel maken met een sterke haak.",
   "Ik kan mijn film exporteren in de juiste resolutie.",
   "Ik respecteer auteursrecht en portretrecht in mijn video."],
  theory: `
<h2>1. Wat is CapCut?</h2>
<p><b>CapCut</b> is een gratis app om video's te monteren. Je gebruikt ze op de iPad of op de computer. Met CapCut doe je meer dan in iMovie: ondertitels maken, tekst animeren, de snelheid aanpassen …</p>
${LET("de knoppen in CapCut veranderen soms na een update. Zoek je een knop niet? Kijk naar het icoon of vraag het aan je leerkracht.")}

<h2>2. Het scherm van CapCut</h2>
<div class="twocol"><div>
<table class="info"><tr><th>Onderdeel</th><th>Waarvoor?</th></tr>
<tr><td><b>Voorbeeldscherm</b></td><td>Bovenaan. Hier zie je je film.</td></tr>
<tr><td><b>Tijdlijn</b></td><td>In het midden. Al je clips naast elkaar, van begin tot einde. Muziek en tekst staan op aparte <b>sporen</b> eronder of erboven.</td></tr>
<tr><td><b>Afspeellijn</b></td><td>De witte verticale lijn. Wat onder die lijn staat, zie je in het voorbeeldscherm.</td></tr>
<tr><td><b>Werkbalk</b></td><td>Onderaan. De knoppen om te bewerken, tekst, audio en effecten toe te voegen.</td></tr></table>
</div><div>${SHOT("FV6", "het scherm van CapCut met voorbeeldscherm, tijdlijn, afspeellijn en werkbalk")}</div></div>
${TIP("knijp met twee vingers op de tijdlijn om in en uit te zoomen. Zo kan je heel precies knippen.")}

<h2>3. Eerst plannen: de shotlijst</h2>
<p>Begin niet zomaar te filmen. Met een <b>shotlijst</b> weet je vooraf welke beelden je nodig hebt. Zo film je niet te veel en vergeet je niets.</p>
<table class="info"><tr><th>Nr</th><th>Beeld (shot)</th><th>Hoe lang?</th><th>Tekst of geluid</th></tr>
<tr><td>1</td><td>De cover van dichtbij</td><td>3 s</td><td>Haak in beeld: “Ooit een boek in één nacht uitgelezen?”</td></tr>
<tr><td>2</td><td>Ik vertel over het boek</td><td>15 s</td><td>Waarover het gaat, zonder het einde</td></tr>
<tr><td>3</td><td>Door het boek bladeren (versneld)</td><td>4 s</td><td>Muziek</td></tr>
<tr><td>4</td><td>Ik vertel waarom ik het aanraad</td><td>10 s</td><td>Ondertitels</td></tr>
<tr><td>5</td><td>Score en aftiteling</td><td>4 s</td><td>★★★★☆, naam, bronnen</td></tr></table>
<ul>
<li>Een <b>shot</b> is één stukje film zonder onderbreking.</li>
<li>Zet je shots in de volgorde van je verhaal: begin (haak), midden, einde.</li>
<li>Film elk shot twee of drie keer. Kies daarna de beste versie.</li>
</ul>
${TIP("dit is hetzelfde idee als een storyboard voor een presentatie: eerst je verhaal, dan pas het werk op de computer.")}

<h2>4. Monteren: knippen en schuiven</h2>
<table class="info"><tr><th>Wat wil je doen?</th><th>Zo doe je het</th></tr>
<tr><td>Een nieuw project starten</td><td>Tik op <b>Nieuw project</b> en kies je video's en foto's in de volgorde die je wil.</td></tr>
<tr><td>Een clip kiezen</td><td>Tik op de clip in de tijdlijn. Hij krijgt een wit kader.</td></tr>
<tr><td>Een clip <b>splitsen</b> (in twee knippen)</td><td>Zet de afspeellijn op de juiste plaats, kies de clip en tik op <b>Splitsen</b>.</td></tr>
<tr><td>Een stuk <b>inkorten</b></td><td>Sleep aan het begin of het einde van een gekozen clip.</td></tr>
<tr><td>Een stuk <b>verwijderen</b></td><td>Kies het stuk en tik op <b>Verwijder</b> (het vuilnisbakje).</td></tr>
<tr><td>Een clip <b>kopiëren</b></td><td>Kies de clip en tik op <b>Dupliceer</b>.</td></tr>
<tr><td>De <b>volgorde</b> veranderen</td><td>Houd een clip ingedrukt en sleep hem naar een andere plaats.</td></tr>
<tr><td>De <b>snelheid</b> aanpassen</td><td>Kies de clip → <b>Snelheid</b>. Langzamer voor een mooi moment, sneller voor een lange wandeling.</td></tr></table>
${TIP("kijk telkens even naar het resultaat. Knip alles weg wat niets toevoegt: een korte, strakke film is beter dan een lange.")}

<h2>5. Overgangen en tussentitels</h2>
<ul>
<li>Tussen twee clips staat een klein wit vakje. Tik erop om een <b>overgang</b> te kiezen, bijvoorbeeld <b>Oplossen</b>. Kies één rustige overgang en gebruik die overal, net als in Keynote.</li>
<li>Een <b>tussentitel</b> is een kort stukje tekst tussen twee delen van je film, bijvoorbeeld “Deel 2: mijn greenscreen”. Tik op <b>Tekst → Tekst toevoegen</b>, typ je tekst en kies een duidelijk lettertype.</li>
<li>Sleep aan de tekst in de tijdlijn om te kiezen hoelang hij in beeld staat (2 à 3 seconden is genoeg).</li>
</ul>

<h2>6. Lagen: overlay en beeld in beeld</h2>
<p>In CapCut kan je beelden <b>boven elkaar</b> leggen, zoals lagen. Dat heet een <b>overlay</b>.</p>
<ol class="howto">
<li>Zet de afspeellijn waar de overlay moet beginnen.</li>
<li>Tik op <b>Overlay → Overlay toevoegen</b> en kies een foto of video.</li>
<li>De overlay komt op een <b>apart spoor</b> boven je gewone clips.</li>
<li>Maak hem kleiner met twee vingers en sleep hem naar de juiste plaats, bijvoorbeeld een hoek.</li>
<li>Sleep aan het begin of einde in de tijdlijn om te kiezen hoelang hij in beeld blijft.</li>
<li>Bij <b>Dekking</b> maak je de overlay doorzichtiger.</li>
</ol>
<p>Voorbeelden: de cover van je boek klein in de hoek terwijl jij vertelt, een logo, of een tweede video in een klein kadertje (<b>beeld in beeld</b>).</p>
${LET("bovenste laag = vooraan. Wat op het bovenste spoor staat, bedekt wat eronder staat.")}

<h2>7. Ondertitels</h2>
<p>Ondertitels helpen mensen die je film zonder geluid bekijken, of die slecht horen.</p>
<ol class="howto">
<li>Tik op <b>Tekst</b> en kies <b>Automatische ondertitels</b>.</li>
<li>Kies de taal <b>Nederlands</b> en laat CapCut je stem omzetten naar tekst.</li>
<li><b>Lees alles na</b>: de app maakt fouten. Tik op een ondertitel om hem te verbeteren.</li>
<li>Zorg dat de ondertitels goed leesbaar zijn: groot genoeg, onderaan, met een rand of schaduw.</li>
</ol>
${LET("automatische ondertitels bevatten bijna altijd fouten, zeker bij namen. Controleer elk woord.")}

<h2>8. Geluid: werken met sporen</h2>
<p>Je film heeft vaak meerdere <b>geluidssporen</b> boven elkaar: het geluid van je video (je stem), muziek en geluidseffecten.</p>
<table class="info"><tr><th>Wat wil je doen?</th><th>Zo doe je het</th></tr>
<tr><td>Muziek toevoegen</td><td><b>Audio → Geluiden</b> of <b>Muziek</b>. Kies rechtenvrije muziek of je eigen bestand.</td></tr>
<tr><td>Een geluidseffect toevoegen</td><td><b>Audio → Geluidseffecten</b>.</td></tr>
<tr><td>Je stem inspreken (voice-over)</td><td><b>Audio → Voice-over</b> en houd de opnameknop ingedrukt.</td></tr>
<tr><td>Het volume aanpassen</td><td>Kies het geluid of de clip → <b>Volume</b>. Muziek onder een stem: ongeveer 20 tot 30 %.</td></tr>
<tr><td>Geluid laten in- en uitfaden</td><td>Kies het geluid → <b>Fade</b>.</td></tr>
<tr><td>Een stuk geluid wegknippen of vervangen</td><td>Splits het geluid, verwijder het stuk en zet er een ander geluid in de plaats.</td></tr></table>
${BELANGRIJK("muziek die je niet zelf maakte, is beschermd door het <b>auteursrecht</b>. Gebruik muziek die vrij te gebruiken is (rechtenvrij). Filmde je iemand anders? Vraag toestemming (portretrecht).")}

<h2>9. Een reel maken</h2>
<p>Een <b>reel</b> is een korte, <b>verticale</b> video zoals op Instagram of TikTok.</p>
<ul>
<li><b>Formaat 9:16:</b> verticaal, zoals je gsm rechtop. Film dus ook verticaal. Zet het formaat in CapCut via <b>Verhouding</b> op 9:16.</li>
<li><b>Kort:</b> 30 tot 60 seconden is genoeg.</li>
<li><b>Een sterke haak:</b> in de eerste 3 seconden beslist de kijker of hij verder kijkt. Begin met een vraag of een opvallende zin in beeld.</li>
<li><b>Tekst in beeld en ondertitels:</b> veel mensen kijken zonder geluid.</li>
<li><b>Korte clips:</b> wissel om de paar seconden van beeld, dat houdt de aandacht vast.</li>
</ul>


<h2>10. Exporteren</h2>
<ol class="howto">
<li>Tik bovenaan op de <b>resolutie</b> (bv. 1080p).</li>
<li>Kies <b>1080p</b> en <b>30 fps</b>. Dat is scherp genoeg voor een groot scherm en het bestand blijft niet te groot.</li>
<li>Tik op <b>Exporteer</b> (het pijltje omhoog). De film komt in je app Foto's.</li>
</ol>
<table class="info"><tr><th>Begrip</th><th>Betekenis</th></tr>
<tr><td><b>Resolutie</b></td><td>Het aantal pixels van elk beeld: 720p, 1080p (Full HD) of 4K. Hoger = scherper, maar een groter bestand.</td></tr>
<tr><td><b>fps</b></td><td>Frames per second: hoeveel beelden per seconde. 30 fps is normaal, 60 fps is vloeiender.</td></tr></table>`,
  quiz: [
   { t: "match", q: "Koppel elk onderdeel van CapCut aan wat het is.", p: [["Tijdlijn", "Al je clips naast elkaar, van begin tot einde"], ["Afspeellijn", "De witte lijn die toont waar je in je film bent"], ["Voorbeeldscherm", "Hier zie je je film"], ["Spoor", "Een aparte rij voor muziek, tekst of effecten"]], e: "Dit zijn de vier delen van het scherm." },
   { t: "mc", q: "Je wil in het midden van een clip een stuk wegknippen. Wat doe je eerst?", o: ["De clip splitsen op het begin en het einde van dat stuk", "De hele clip verwijderen", "De snelheid aanpassen", "Een overgang toevoegen"], a: 0, e: "Eerst twee keer splitsen, dan het middelste stuk verwijderen." },
   { t: "mc", q: "Wat is een tussentitel?", o: ["Een kort stukje tekst tussen twee delen van je film", "De naam van je bestand", "Een ondertitel bij je stem", "Een overgang"], a: 0, e: "Een tussentitel kondigt bijvoorbeeld een nieuw deel aan." },
   { t: "tf", q: "Automatische ondertitels zijn altijd foutloos.", a: false, e: "Fout: lees ze altijd na en verbeter ze." },
   { t: "mc", q: "Hoe hard zet je muziek onder je stem?", o: ["Zacht, ongeveer 20 tot 30 %", "Even hard als je stem", "Zo hard mogelijk", "Uit"], a: 0, e: "Je stem moet altijd goed verstaanbaar blijven." },
   { t: "mc", q: "Welke exportinstelling kies je voor een film op een groot scherm in de klas?", o: ["1080p, 30 fps", "480p, 10 fps", "4K, 60 fps, altijd", "Maakt niet uit"], a: 0, e: "1080p is scherp genoeg en het bestand blijft niet te groot." },
   { t: "match", q: "Wat doe je met dit geluid?", p: [["Muziek onder je uitleg", "Volume lager en in- en uitfaden"], ["Een stuk waar je hoest", "Splitsen en verwijderen"], ["Uitleg die je achteraf inspreekt", "Voice-over"]], e: "Werken met geluid: volume, knippen en inspreken." },
   { t: "mc", q: "Wat is een shotlijst?", o: ["Een lijst van de beelden die je wil filmen, in de volgorde van je verhaal", "De lijst met muziek in CapCut", "Alle clips die je ooit filmde", "De aftiteling"], a: 0, e: "Met een shotlijst plan je je film voor je begint." },
   { t: "mc", q: "Je wil de cover van je boek klein in de hoek tonen terwijl jij vertelt. Wat gebruik je?", o: ["Een overlay", "Een overgang", "Een tussentitel", "Splitsen"], a: 0, e: "Een overlay is een extra laag boven je clip." },
   { t: "tf", q: "Wat op het bovenste spoor staat, bedekt wat eronder staat.", a: true, e: "Juist: de bovenste laag staat vooraan." },
   { t: "mc", q: "Welk formaat heeft een reel?", o: ["9:16, verticaal", "16:9, liggend", "4:3", "Vierkant 1:1"], a: 0, e: "Een reel is verticaal, zoals je gsm rechtop: 9:16." },
   { t: "mc", q: "Wat is de ‘haak’ van een reel?", o: ["Een opvallend begin in de eerste 3 seconden", "De aftiteling", "De muziek op de achtergrond", "Het laatste beeld"], a: 0, e: "In de eerste seconden beslist de kijker of hij verder kijkt." },
   { t: "tf", q: "Een liedje van Spotify mag je gerust onder je schoolvideo zetten.", a: false, e: "Fout: dat is beschermd door het auteursrecht. Gebruik rechtenvrije muziek." },
   { t: "uitleg", q: "Leg uit waarom je ondertitels toevoegt aan een video.",
     kern: [{ t: "Veel mensen kijken zonder geluid.", w: ["zonder geluid", "geluid uit", "stil", "geluid"] },
            { t: "Mensen die slecht horen of een andere taal spreken, kunnen je film volgen.", w: ["slecht horen", "doof", "horen", "taal", "volgen", "verstaan"] }],
     model: "Veel mensen bekijken video's zonder geluid, bijvoorbeeld op de bus. Met ondertitels kunnen ze je film toch volgen. Ook mensen die slecht horen of die moeite hebben met de taal, begrijpen je film dan beter." }
  ],
  exercises: [
   { title: "Opdracht deel 4: een reel over mijn favoriete boek",
     task: ["Maak in CapCut een korte <b>reel</b> van <b>30 tot 60 seconden</b> over je favoriete boek. Je wil dat kijkers zin krijgen om het boek te lezen.",
      "Maak eerst een <b>shotlijst</b> op papier (zoals in de theorie): je haak, drie korte zinnen over het boek <b>zonder het einde te verklappen</b>, waarom je het aanraadt, en welk beeld je bij elk stuk filmt.",
      "Film minstens <b>vier korte clips</b> (3 tot 8 seconden), <b>verticaal</b>: de cover van dichtbij, door het boek bladeren, een plek die bij het verhaal past en jezelf die over het boek vertelt. Houd je gsm stil en zorg voor goed licht.",
      "Start een nieuw project in CapCut en zet het formaat op <b>9:16</b>.",
      "Begin met een sterke <b>haak</b> in de eerste 3 seconden: een vraag of een opvallende zin in beeld.",
      "Zet je clips in een logische volgorde. <b>Splits</b> en <b>kort in</b>: knip alles weg wat niets toevoegt.",
      "Neem een foto van de cover en zet ze als <b>overlay</b> klein in een hoek terwijl jij over het boek vertelt.",
      "Zet de <b>titel en de schrijver</b> van het boek als tekst in beeld. Voeg minstens één <b>tussentitel</b> toe, bijvoorbeeld “Waarom lezen?”.",
      "Kies één rustige <b>overgang</b> en gebruik die tussen alle clips.",
      "Pas bij één clip de <b>snelheid</b> aan, bijvoorbeeld het bladeren door het boek sneller.",
      "Maak <b>automatische ondertitels</b> bij je eigen uitleg (of spreek een <b>voice-over</b> in) en verbeter elke fout.",
      "Voeg <b>rechtenvrije muziek</b> toe op een apart spoor: 20 à 30 % onder je stem, met een fade aan het begin en het einde.",
      "Eindig met je score (bv. ★★★★☆), je naam en je bronnen: “Muziek: …” en de bron van elke afbeelding die je niet zelf maakte.",
      "Exporteer in <b>1080p, 30 fps</b>.",
      Q("Controleer je reel.", OPEN("Wat is je haak, en hoe lang duurt je reel?", "Bijvoorbeeld: “Wat zou jij doen als je plots alle gedachten van je klasgenoten kon horen?” De reel duurt 45 seconden."))],
     start: null, startNote: "Geen bestand: je filmt zelf met je gsm of iPad. Neem je favoriete boek mee naar de les.",
     submit: "Dien je <b>reel</b> in via de uploadzone in Smartschool." }
  ] },
/* ================= 4. SYNTHESE ================= */
{ id: "h4", title: "5. Synthese: mijn krokusvakantie in beeld", review: 10, lpd: "LPD 5, LPD 6 (ICT)",
  keys: [],
  intro: "Geen nieuwe theorie: je brengt je krokusvakantie in beeld met je eigen foto's en video's. Je gebruikt alles uit hoofdstuk 1 tot 4. Loop je vast? Kijk terug in de theorie van dat hoofdstuk.",
  goals: [
   "Ik maak sterke foto's met compositie, perspectief en de regel van derden, en ik bewerk ze (H1).",
   "Ik bewaar mijn originele foto's en vraag toestemming voor ik iemand fotografeer of film (H1, H2).",
   "Ik film rustig en stil, met goed licht en verstaanbaar geluid (H3).",
   "Ik plan mijn film met een shotlijst en monteer hem in CapCut: splitsen, inkorten, volgorde, overlay, overgangen en tussentitels (H4).",
   "Ik voeg ondertitels of een voice-over toe en werk met geluidssporen en het juiste volume (H4).",
   "Ik gebruik rechtenvrije muziek en vermeld mijn bronnen (H2), en ik exporteer in 1080p (H4)."],
  theory: null,
  quiz: [
   { t: "mc", q: "Je wil je broer fotograferen naast een hoge toren, zodat de toren nog indrukwekkender lijkt. Welk perspectief kies je?", o: ["Kikkerperspectief", "Vogelperspectief", "Ooghoogte", "Maakt niet uit"], a: 0, e: "Van laag naar boven lijkt alles groter en machtiger." },
   { t: "mc", q: "Op je vakantiefoto komt een paal uit het hoofd van je vriendin. Wat doe je?", o: ["Een stap opzij zetten en opnieuw fotograferen", "Een filter kiezen", "De foto donkerder maken", "Niets"], a: 0, e: "Kijk ook achter je onderwerp: rust in de achtergrond." },
   { t: "mc", q: "Je wil een stukje van 3 seconden uit het midden van een clip weghalen. Wat doe je?", o: ["Twee keer splitsen en het middelste stuk verwijderen", "De hele clip verwijderen", "De snelheid verdubbelen", "Een overgang toevoegen"], a: 0, e: "Splitsen op het begin en het einde, dan verwijderen." },
   { t: "mc", q: "Onder je voice-over speelt muziek. Hoe hard zet je de muziek?", o: ["Zacht, ongeveer 20 tot 30 %", "Even hard als je stem", "Zo hard mogelijk", "Op 100 % met een fade"], a: 0, e: "Je stem moet altijd goed verstaanbaar blijven." },
   { t: "mc", q: "Je wil je film tonen op het grote scherm in de klas. Hoe exporteer je?", o: ["1080p, 30 fps", "480p", "Als foto", "Zo klein mogelijk"], a: 0, e: "1080p is scherp genoeg en het bestand blijft niet te groot." },
   { t: "tf", q: "Je mag het nieuwste liedje van je favoriete artiest onder je film zetten, als je de titel vermeldt.", a: false, e: "Fout: dat liedje is beschermd door het auteursrecht. Gebruik rechtenvrije muziek." }
  ],
  exercises: [
   { title: "Synthese-opdracht Mijn krokusvakantie in beeld",
     task: [
     "<b class=\"tg\">Doel</b> Maak een korte film van <b>1 tot 2 minuten</b> over je krokusvakantie, met je <b>eigen foto's en video's</b>. Je film vertelt een verhaal: wat deed je, waar was je, wat was het leukste moment?",
     "<b class=\"tg\">Rechten</b> Vraag toestemming aan iedereen die je fotografeert of filmt. Wil iemand niet in beeld? Fotografeer dan iets anders. Let op wat er in beeld staat (huisnummer, nummerplaat).",
     "<b class=\"tg\">Plan</b> Maak eerst een <b>shotlijst</b>: welke foto's en clips heb je nodig, in welke volgorde, en wat vertel je erbij?",
     "<b class=\"tg\">Foto</b> Maak minstens <b>vier foto's</b>. Gebruik in totaal minstens <b>drie verschillende technieken</b>: leidende lijnen, kader, rust, een ander perspectief of de regel van derden.",
     "<b class=\"tg\">Foto</b> Bewerk je foto's in Foto's: dupliceer eerst, pas licht en kleur aan, snij bij of zet recht. Bewaar de originele foto's.",
     "<b class=\"tg\">Video</b> Film minstens <b>drie korte clips</b> (5 tot 15 seconden): liggend, stil, met goed licht. Een clip mag een korte uitleg van jezelf zijn.",
     "<b class=\"tg\">Montage</b> Monteer in <b>CapCut</b>. Begin met een <b>titel</b>, zet je foto's en clips in een logische volgorde en knip alles weg wat niets toevoegt (splitsen en inkorten).",
     "<b class=\"tg\">Montage</b> Gebruik minstens één <b>overlay</b>, bijvoorbeeld een kleine foto of een kaartje in de hoek.",
     "<b class=\"tg\">Montage</b> Voeg minstens <b>twee tussentitels</b> toe (bijvoorbeeld per dag of per plaats) en kies één rustige <b>overgang</b> voor de hele film.",
     "<b class=\"tg\">Geluid</b> Vertel je verhaal met een <b>voice-over</b> of met je eigen uitleg in een clip. Maak er <b>ondertitels</b> bij en verbeter elke fout.",
     "<b class=\"tg\">Geluid</b> Zet <b>rechtenvrije muziek</b> op een apart spoor: 20 à 30 % onder je stem, met een fade aan het begin en het einde.",
     "<b class=\"tg\">Afwerken</b> Eindig met een korte <b>aftiteling</b>: je naam, je klas en “Muziek: …”.",
     "<b class=\"tg\">Afwerken</b> Bekijk je film helemaal. Klopt het geluid? Zijn de ondertitels juist? Duurt hij 1 tot 2 minuten?",
     "<b class=\"tg\">Afwerken</b> Exporteer in <b>1080p, 30 fps</b>.",
     Q("<b class=\"tg\">Reflectie</b> Denk na over je werk.", OPEN("Welke drie technieken gebruikte je in je foto's, en in welke foto?", "Bijvoorbeeld: leidende lijnen in de foto van het strandpad, kikkerperspectief bij de foto van de vuurtoren en de regel van derden bij de foto van mijn zus."), OPEN("Wat vond je het moeilijkst bij het monteren, en hoe loste je het op?", "Bijvoorbeeld: de ondertitels klopten niet bij namen. Ik heb elke ondertitel nagelezen en verbeterd."))],
     start: null, startNote: "Geen bestand: je werkt met je eigen foto's en video's.",
     submit: "Dien je <b>film</b> en je <b>originele en bewerkte foto's</b> in via de uploadzone in Smartschool." }
  ] }

 ]}]
});
}
