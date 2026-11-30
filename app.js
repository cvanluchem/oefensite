/* Oefensite ICT — motor. De inhoud staat in courses/*.js; hier verander je normaal niets. */
{
const CFG = window.OEFENSITE || {};
const DOWNLOADS = !!CFG.downloads;          // false in de voorbeeldversie, true op GitHub Pages
const VAKKEN = CFG.vakken || [];
const COURSES = window.COURSES || [];

/* ---------- opslag op het toestel van de leerling ---------- */
const KEY = "oefensite-v1";
let store = {};
try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
const st = id => (store[id] = store[id] || { goals: [], theory: false, quiz: null, ex: [] });

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = document.getElementById("app"), crumbs = document.getElementById("crumbs");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const chapters = c => c.groups.flatMap(g => g.chapters);
const findChap = (c, id) => chapters(c).find(ch => ch.id === id);
const isOpen = c => chapters(c).some(ch => ch.id);
/* ---------- sneltoetsen ---------- */
const KEYGOAL = "Ik ken de sneltoetsen van dit hoofdstuk uit het hoofd.";
const kbd = k => k.split(" + ").map(p => `<kbd>${esc(p)}</kbd>`).join(" + ");
const goalsOf = ch => ch.keys && ch.keys.length ? [...ch.goals, KEYGOAL] : ch.goals;
const keyTable = keys => `<table class="info keytab"><tr><th>Sneltoets</th><th>Wat doet het?</th></tr>${keys.map(([k, d]) => `<tr><td class="kcell">${kbd(k)}</td><td>${esc(d)}</td></tr>`).join("")}</table>`;
const allKeys = c => { const seen = new Set(), out = []; chapters(c).forEach(ch => (ch.keys || []).forEach(([k, d]) => { if (!seen.has(k)) { seen.add(k); out.push([k, d, ch.title]); } })); return out; };
/* maakt meerkeuzevragen "Welke sneltoets …?" uit de sneltoetsen; pool = alle sneltoetsen van de cursus (voor foute antwoorden) */
function keyQuestions(keys, pool, skip = new Set()) {
  const combos = [...new Set(pool.map(p => p[0]))];
  return keys.filter(([k]) => !skip.has(k)).map(([k, d]) => {
    const wrong = shuffle(combos.filter(x => x !== k)).slice(0, 3);
    return { t: "mc", q: `Welke sneltoets gebruik je voor: ${d.charAt(0).toLowerCase() + d.slice(1)}?`, o: [k, ...wrong], a: 0, e: `${d}: ${k}. Oefen hem meteen eens in je programma!` };
  });
}
function quizOf(c, ch) {
  if (!ch.keys || !ch.keys.length) return ch.quiz;
  const asked = new Set();
  ch.quiz.forEach(q => { if ((q.t === "mc" || q.t === "out") && q.o) asked.add(q.o[q.a]); if (q.t === "match") q.p.forEach(p => asked.add(p[0])); });
  return [...ch.quiz, ...keyQuestions(ch.keys, allKeys(c), asked)];
}
const exDone = (s, ch) => ch.exercises.length > 0 && ch.exercises.every((x, i) => x.bonus || s.ex[i]);

/* ---------- startpagina ---------- */
function home() {
  crumbs.innerHTML = `<a href="#start">Alle cursussen</a>`;
  app.innerHTML = `<h1>Kies je cursus</h1>
  <p class="lead">Werk op je eigen tempo. Elk hoofdstuk heeft altijd dezelfde drie stappen: <b>Theorie</b>, <b>Quiz</b> en <b>Oefeningen</b>.</p>
  ${VAKKEN.map(v => `<section class="vak"><h2>${v.name}${v.sub ? ` <span>· ${v.sub}</span>` : ""}</h2>
   <div class="grid">${COURSES.filter(c => c.vak === v.id).map(c => {
     const open = isOpen(c);
     return `<a class="card ${open ? "" : "off"}" href="#${c.id}">
      <div class="course-icon" style="background:${c.color}">${c.letter}</div>
      <b style="font-size:20px">${c.title}</b><br><span class="tag">${open ? c.sub : "binnenkort"}</span></a>`;
   }).join("")}</div></section>`).join("")}`;
}

/* ---------- hoofdstukkenlijst ---------- */
function course(c) {
  crumbs.innerHTML = `<a href="#start">Alle cursussen</a><span>›</span><a href="#${c.id}">${c.title}</a>`;
  app.innerHTML = `<h1>${c.title}</h1>
  <p class="lead">Kies een hoofdstuk. De bolletjes tonen wat je al deed: theorie gelezen, quiz gemaakt, oefeningen ingediend.</p>
  ${c.groups.map(g => `<div class="group">${g.name ? `<h2>${g.name}</h2>` : ""}<div class="grid">${g.chapters.map(ch => {
    if (!ch.id) return `<div class="card off chap"><b>${ch.title}</b><span class="tag">binnenkort</span></div>`;
    const s = st(c.id + "/" + ch.id);
    return `<a class="card chap" href="#${c.id}-${ch.id}"><b>${ch.title}</b><span class="dots" aria-label="voortgang">
      <i class="dot ${s.theory ? "done" : ""}" title="Theorie"></i><i class="dot ${s.quiz ? "done" : ""}" title="Quiz"></i><i class="dot ${exDone(s, ch) ? "done" : ""}" title="Oefeningen"></i></span></a>`;
  }).join("")}</div></div>`).join("")}
  ${allKeys(c).length ? `<section class="keysall"><h2>Alle sneltoetsen van ${c.title}</h2>
   <p>Hoe meer je ze gebruikt, hoe sneller je werkt. Oefen ze tot je ze kent zonder na te denken.</p>
   <button class="btn" id="drill">Oefen alle sneltoetsen</button>
   <details><summary>Toon het overzicht</summary>${keyTable(allKeys(c))}</details>
   <div id="drillpanel"></div></section>` : ""}`;
  const d = document.getElementById("drill");
  if (d) d.onclick = () => {
    const ks = allKeys(c), pseudo = { title: "Alle sneltoetsen", quiz: keyQuestions(ks, ks) };
    const p = document.getElementById("drillpanel"); p.className = "panel"; d.remove();
    quiz(p, pseudo, st(c.id + "/_sneltoetsen"), () => course(c));
  };
}

/* ---------- hoofdstuk ---------- */
let step = 0;
function chapter(c, ch) {
  const s = st(c.id + "/" + ch.id);
  crumbs.innerHTML = `<a href="#start">Alle cursussen</a><span>›</span><a href="#${c.id}">${c.title}</a><span>›</span><span style="opacity:1">${ch.title}</span>`;
  const done = [s.theory, !!s.quiz, exDone(s, ch)];
  app.innerHTML = `<h1>${ch.title}</h1>${ch.intro ? `<p class="intro-ch">${ch.intro}</p>` : ""}
  <section class="goals"><h2>Dit kan ik na dit hoofdstuk</h2><p>Vink aan wat je al kan. Twijfel je? Lees de theorie opnieuw of maak de quiz nog eens.</p>
   ${goalsOf(ch).map((g, i) => `<label class="goal"><input type="checkbox" data-goal="${i}" ${s.goals[i] ? "checked" : ""}><span>${g}</span></label>`).join("")}
   <div class="meter"><i id="gm"></i></div></section>
  <div class="steps" role="tablist">
   ${["Theorie", "Quiz", "Oefeningen"].map((n, i) => `<button class="step ${done[i] ? "done" : ""}" role="tab" data-step="${i}" aria-selected="${i === step}"><span class="n">${done[i] ? "✓" : i + 1}</span>${n}</button>`).join("")}
  </div>
  <section class="panel" id="panel"></section>`;
  const meter = () => { document.getElementById("gm").style.width = (s.goals.filter(Boolean).length / goalsOf(ch).length * 100) + "%"; };
  meter();
  app.querySelectorAll("[data-goal]").forEach(b => b.onchange = () => { s.goals[b.dataset.goal] = b.checked; save(); meter(); });
  app.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { step = +b.dataset.step; chapter(c, ch); });
  const panel = document.getElementById("panel");
  if (step === 0) {
    panel.innerHTML = ch.theory + (ch.keys && ch.keys.length ? `<section class="keys"><h2>Sneltoetsen van dit hoofdstuk</h2><p>Leer ze uit het hoofd en gebruik ze bij elke oefening. Zo werk je veel sneller!</p>${keyTable(ch.keys)}</section>` : "") + `<div class="next"><button class="btn" id="read">Ik heb de theorie gelezen → naar de quiz</button></div>`;
    document.getElementById("read").onclick = () => { s.theory = true; save(); step = 1; chapter(c, ch); scrollTo(0, 0); };
  } else if (step === 1) quiz(panel, { title: ch.title, quiz: quizOf(c, ch) }, s, () => chapter(c, ch));
  else exercises(panel, c, ch, s, () => chapter(c, ch));
}

/* ---------- quiz ---------- */
function quiz(panel, ch, s, refresh) {
  let list = [], i = 0, good = 0, wrongs = [];
  const typeName = { mc: "Meerkeuze", tf: "Juist of fout", match: "Koppelen", out: "Wat is de uitvoer?" };
  const start = l => { list = shuffle(l); i = 0; good = 0; wrongs = []; show(); };
  panel.innerHTML = `<h2>Quiz: ${ch.title}</h2><p>${ch.quiz.length} vragen. Bij een fout antwoord krijg je meteen uitleg. Je kan de quiz zo vaak maken als je wil.</p>
   ${s.quiz ? `<p class="tip">Je beste score tot nu toe: <b>${s.quiz.best} / ${s.quiz.of}</b></p>` : ""}
   <button class="btn" id="go">Start de quiz</button>`;
  document.getElementById("go").onclick = () => start(ch.quiz.map((q, k) => k));

  function show() {
    const q = ch.quiz[list[i]];
    panel.innerHTML = `<div class="qhead"><span class="qtype">${typeName[q.t]} · vraag ${i + 1} van ${list.length}</span><span class="bar"><i style="width:${i / list.length * 100}%"></i></span></div>
     <p class="qtext">${esc(q.q)}</p>${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}<div id="ans"></div><div id="fb"></div><div class="next" id="nx"></div>`;
    const ans = document.getElementById("ans");
    if (q.t === "match") {
      const rights = shuffle([...new Set(q.p.map(p => p[1]))]);
      ans.innerHTML = `<div class="match">${q.p.map((p, k) => `<div class="mrow" id="mr${k}"><b>${esc(p[0])}</b><select aria-label="${esc(p[0])}"><option value="">Kies …</option>${rights.map(r => `<option>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div>
       <div class="next"><button class="btn" id="chk">Controleer</button></div>`;
      document.getElementById("chk").onclick = () => {
        const sels = [...ans.querySelectorAll("select")];
        if (sels.some(x => !x.value)) { document.getElementById("fb").innerHTML = `<div class="fb wrong"><strong>Nog niet alles gekoppeld.</strong>Kies bij elk onderdeel een antwoord.</div>`; return; }
        let all = true;
        sels.forEach((x, k) => {
          const ok = x.value === q.p[k][1]; all = all && ok; x.disabled = true;
          document.getElementById("mr" + k).classList.add(ok ? "good" : "wrong");
          if (!ok) x.insertAdjacentHTML("afterend", `<div class="note">Juist: ${esc(q.p[k][1])}</div>`);
        });
        document.getElementById("chk").remove(); done(all, q);
      };
    } else {
      const opts = q.t === "tf" ? [["Juist", q.a === true], ["Fout", q.a === false]] : shuffle(q.o.map((o, k) => [o, k === q.a]));
      ans.innerHTML = `<div class="opts ${q.t === "tf" ? "tf" : ""}">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o[0])}</button>`).join("")}</div>`;
      ans.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const ok = opts[b.dataset.k][1];
        ans.querySelectorAll(".opt").forEach((x, k) => { x.disabled = true; if (opts[k][1]) x.classList.add("good"); });
        if (!ok) b.classList.add("wrong");
        done(ok, q);
      });
    }
  }
  function done(ok, q) {
    if (ok) good++; else wrongs.push(list[i]);
    document.getElementById("fb").innerHTML = ok ? `<div class="fb good"><strong>Juist!</strong></div>` : `<div class="fb wrong"><strong>Niet juist.</strong>${esc(q.e)}</div>`;
    const nx = document.getElementById("nx");
    nx.innerHTML = `<button class="btn">${i + 1 < list.length ? "Volgende vraag →" : "Bekijk je score"}</button>`;
    nx.firstChild.onclick = () => { i++; i < list.length ? show() : end(); };
    nx.firstChild.focus();
  }
  function end() {
    if (list.length === ch.quiz.length) { s.quiz = { best: Math.max(good, s.quiz ? s.quiz.best : 0), of: ch.quiz.length }; save(); }
    const msg = good === list.length ? "Alles juist. Knap werk!" : good >= list.length * 0.7 ? "Goed bezig! Oefen nog even je fouten." : "Lees de theorie nog eens en probeer opnieuw. Je kan het!";
    const w = wrongs.slice();
    panel.innerHTML = `<div class="score"><div class="big">${good} / ${list.length}</div><p>${msg}</p>
     <div class="row">${w.length ? `<button class="btn" id="rw">Oefen je ${w.length} fout${w.length > 1 ? "en" : ""} opnieuw</button>` : ""}
     <button class="btn ghost" id="again">Hele quiz opnieuw</button><button class="btn ghost" id="toEx">Naar de oefeningen →</button></div></div>`;
    const rw = document.getElementById("rw"); if (rw) rw.onclick = () => start(w);
    document.getElementById("again").onclick = () => start(ch.quiz.map((q, k) => k));
    document.getElementById("toEx").onclick = () => { step = 2; refresh(); scrollTo(0, 0); };
  }
}

/* ---------- oefeningen ---------- */
function exercises(panel, c, ch, s, refresh) {
  const prog = c.program || "het programma";
  panel.innerHTML = `<h2>Oefeningen</h2><p>Maak de oefeningen in ${prog}. Elke oefening heeft dezelfde vier stappen. <b>Bonus</b>oefeningen zijn extra: doe ze als je klaar bent.</p>
  ${ch.keys && ch.keys.length ? `<div class="keychips"><b>Gebruik je sneltoetsen:</b> ${ch.keys.map(([k, d]) => `<span class="chip">${kbd(k)} ${esc(d)}</span>`).join("")}</div>` : ""}
  ${ch.exercises.map((x, k) => `<article class="ex"><h3>${x.title}${x.bonus ? `<span class="badge">Bonus</span>` : ""}</h3>
   <div class="exblock"><span class="num">1</span><div><h4>Opdracht</h4><ol class="howto">${x.task.map(t => `<li>${t}</li>`).join("")}</ol></div></div>
   <div class="exblock ${x.start || x.copyText ? "" : "empty"}"><span class="num">2</span><div><h4>Bestand om op verder te werken</h4>${
     x.start ? `<a class="btn ghost dl" href="${x.start}" ${DOWNLOADS ? "download" : ""} data-dl>Download ${esc(x.start.split("/").pop())}</a><p class="dlnote">Downloaden werkt nog niet in deze voorbeeldversie. Op de echte site wel.</p>`
     : x.copyText ? `<p>Je begint met een nieuw, leeg document. Kopieer deze tekst:</p><div class="copybox" data-copy="${k}">${x.copyText}</div><button class="btn ghost" data-copybtn="${k}">Kopieer de tekst</button><span class="note" data-copymsg="${k}"></span>`
     : (x.startNote || "Geen bestand: je begint met een nieuw, leeg document.")}</div></div>
   <div class="exblock ${x.example ? "" : "empty"}"><span class="num">3</span><div><h4>Zo moet het eruitzien</h4>${
     x.example ? `<div class="thumbwrap"><img class="thumb" src="${x.example.img}" alt="Eerste pagina van het voorbeeld van ${esc(x.title)}" loading="lazy">
       ${x.example.pdf ? `<div><a class="btn ghost" href="${x.example.pdf}" target="_blank" rel="noopener">Open het volledige voorbeeld (pdf)</a>${x.example.pages > 1 ? `<p class="note">Het voorbeeld heeft ${x.example.pages} pagina's.</p>` : ""}</div>` : ""}</div>`
     : "Bij deze oefening is er geen voorbeeld."}</div></div>
   <div class="exblock"><span class="num">4</span><div><h4>Indienen</h4>${x.submit || "Dien je bestand in via de <b>uploadzone in Smartschool</b>."}</div></div>
   <label class="donebox"><input type="checkbox" data-ex="${k}" ${s.ex[k] ? "checked" : ""}> Ik heb deze oefening ingediend</label></article>`).join("")}`;
  panel.querySelectorAll("[data-ex]").forEach(b => b.onchange = () => { s.ex[b.dataset.ex] = b.checked; save(); refresh(); });
  panel.querySelectorAll("[data-copybtn]").forEach(b => b.onclick = async () => {
    const k = b.dataset.copybtn, box = panel.querySelector(`[data-copy="${k}"]`), msg = panel.querySelector(`[data-copymsg="${k}"]`);
    try {
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([box.innerHTML], { type: "text/html" }), "text/plain": new Blob([box.innerText], { type: "text/plain" }) })]);
      else await navigator.clipboard.writeText(box.innerText);
      msg.textContent = " Gekopieerd! Plak de tekst in Word met ⌘ + V.";
    } catch (e) {
      const r = document.createRange(); r.selectNodeContents(box); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      msg.textContent = " De tekst is geselecteerd. Druk nu op ⌘ + C.";
    }
  });
  if (!DOWNLOADS) panel.querySelectorAll("[data-dl]").forEach(a => a.onclick = e => { e.preventDefault(); a.nextElementSibling.classList.add("show"); });
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1);
  const c = COURSES.find(x => h === x.id || h.startsWith(x.id + "-"));
  if (c && isOpen(c)) {
    const ch = h.length > c.id.length ? findChap(c, h.slice(c.id.length + 1)) : null;
    if (ch) { step = 0; chapter(c, ch); } else course(c);
  } else home();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
}
