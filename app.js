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
  if (ch.review) {
    const prev = []; for (const o of chapters(c)) { if (o === ch) break; if (o.id && o.quiz) prev.push(...quizOf(c, o)); }
    return [...ch.quiz, ...shuffle(prev).slice(0, ch.review)];
  }
  if (!ch.keys || !ch.keys.length) return ch.quiz;
  const asked = new Set();
  ch.quiz.forEach(q => { if ((q.t === "mc" || q.t === "out") && q.o) asked.add(q.o[q.a]); if (q.t === "match") q.p.forEach(p => asked.add(p[0])); });
  return [...ch.quiz, ...keyQuestions(ch.keys, allKeys(c), asked)];
}
const hasEx = ch => !!(ch.exercises && ch.exercises.length);
const exDone = (s, ch) => { const all = ch.exercises.every(x => x.bonus); return ch.exercises.length > 0 && ch.exercises.every((x, i) => (x.bonus && !all) || s.ex[i]); };

/* ---------- startpagina ---------- */
function home() {
  crumbs.innerHTML = `<a href="#start">Alle cursussen</a>`;
  app.innerHTML = `<h1>Kies je cursus</h1>
  <p class="lead">Werk op je eigen tempo. Elk hoofdstuk heeft altijd dezelfde drie stappen: <b>Theorie</b>, <b>Quiz</b> en <b>Oefeningen</b>.</p>
  ${(() => { const ids = VAKKEN.map(v => v.id), rest = COURSES.filter(c => ![].concat(c.vak).some(x => ids.includes(x)));
    return rest.length ? VAKKEN.concat([{ id: "__rest", name: "Andere cursussen" }]) : VAKKEN; })().map(v => `<section class="vak"><h2>${v.name}${v.sub ? ` <span>· ${v.sub}</span>` : ""}</h2>
   <div class="grid">${COURSES.filter(c => v.id === "__rest" ? ![].concat(c.vak).some(x => VAKKEN.some(w => w.id === x)) : [].concat(c.vak).includes(v.id)).map(c => {
     const open = isOpen(c);
     return `<a class="card ${open ? "" : "off"}" href="#${c.id}">
      ${c.icon ? `<div class="course-icon img"><img src="${c.icon}" alt=""></div>` : `<div class="course-icon" style="background:${c.color}">${c.letter}</div>`}
      <b style="font-size:20px">${c.title}</b></a>`;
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
      ${ch.theory ? `<i class="dot ${s.theory ? "done" : ""}" title="Theorie"></i>` : ""}<i class="dot ${s.quiz ? "done" : ""}" title="Quiz"></i>${hasEx(ch) ? `<i class="dot ${exDone(s, ch) ? "done" : ""}" title="Oefeningen"></i>` : ""}</span></a>`;
  }).join("")}</div></div>`).join("")}
  ${c.hulp ? `<section class="hulp"><h2>Hulpmiddelen</h2>${c.hulp.map(h => `<div class="hulpitem">
   <div class="hulpimgs">${(h.imgs || []).map((im, i) => `<a href="${h.pdf}" target="_blank" rel="noopener"><img src="${im}" alt="${esc(h.title)}, ${i ? "achterkant" : "voorkant"}" loading="lazy"></a>`).join("")}</div>
   <div><h3>${h.title}</h3><p>${h.text}</p><a class="btn" href="${h.pdf}" target="_blank" rel="noopener">Open de hulpkaart (pdf)</a></div></div>`).join("")}</section>` : ""}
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
  const noEx = !hasEx(ch), noTh = !ch.theory; if (noEx && step === 2) step = 0; if (noTh && step === 0) step = noEx ? 1 : 2;
  const done = [!noTh && s.theory, !!s.quiz, !noEx && exDone(s, ch)];
  app.innerHTML = `<h1>${ch.title}</h1>${ch.intro ? `<p class="intro-ch">${ch.intro}</p>` : ""}
  <section class="goals"><h2>Dit kan ik na dit hoofdstuk</h2><p>Vink aan wat je al kan. Twijfel je? Lees de theorie opnieuw of maak de quiz nog eens.</p>
   ${goalsOf(ch).map((g, i) => `<label class="goal"><input type="checkbox" data-goal="${i}" ${s.goals[i] ? "checked" : ""}><span>${g}</span></label>`).join("")}
   <div class="meter"><i id="gm"></i></div></section>
  <div class="steps" role="tablist">
   ${["Theorie", "Quiz", "Oefeningen"].map((n, i) => (i === 2 && noEx) || (i === 0 && noTh) ? `<button class="step off" role="tab" disabled aria-disabled="true" title="Dit hoofdstuk heeft geen ${n.toLowerCase()}"><span class="n">–</span>${n}<small>geen in dit hoofdstuk</small></button>` : `<button class="step ${done[i] ? "done" : ""}" role="tab" data-step="${i}" aria-selected="${i === step}"><span class="n">${done[i] ? "✓" : i + 1}</span>${n}</button>`).join("")}
  </div>
  <section class="panel" id="panel"></section>`;
  const meter = () => { document.getElementById("gm").style.width = (s.goals.filter(Boolean).length / goalsOf(ch).length * 100) + "%"; };
  meter();
  app.querySelectorAll("[data-goal]").forEach(b => b.onchange = () => { s.goals[b.dataset.goal] = b.checked; save(); meter(); });
  app.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { step = +b.dataset.step; chapter(c, ch); });
  const panel = document.getElementById("panel");
  if (step === 0) {
    panel.innerHTML = ch.theory + (ch.keys && ch.keys.length ? `<section class="keys"><h2>Sneltoetsen van dit hoofdstuk</h2><p>Leer ze uit het hoofd en gebruik ze bij elke oefening. Zo werk je veel sneller!</p>${keyTable(ch.keys)}</section>` : "") + `<div class="next"><button class="btn" id="read">Ik heb de theorie gelezen → naar de quiz</button></div>`;
    bindCode(panel);
    document.getElementById("read").onclick = () => { s.theory = true; save(); step = 1; chapter(c, ch); scrollTo(0, 0); };
  } else if (step === 1) quiz(panel, { title: ch.title, quiz: quizOf(c, ch), noEx, review: ch.review }, s, () => chapter(c, ch));
  else exercises(panel, c, ch, s, () => chapter(c, ch));
}

/* ---------- codeblokken: knop "Kopieer de code" ---------- */
function bindCode(root) {
  root.querySelectorAll(".codeblock .copycode").forEach(b => b.onclick = async () => {
    const code = b.parentElement.querySelector("code").innerText;
    try { await navigator.clipboard.writeText(code); b.textContent = "Gekopieerd!"; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(b.parentElement.querySelector("code")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = "Geselecteerd: druk op ⌘ + C"; }
    setTimeout(() => { b.textContent = "Kopieer de code"; }, 2500);
  });
}

/* ---------- quiz ---------- */
function quiz(panel, ch, s, refresh) {
  let list = [], i = 0, good = 0, wrongs = [];
  const typeName = { mc: "Meerkeuze", tf: "Juist of fout", match: "Koppelen", out: "Wat is de uitvoer?", vul: "Vul aan", uitleg: "Leg uit in je eigen woorden", volgorde: "Zet in de juiste volgorde" };
  const norm = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\s.,;:!?"'“”‘’]/g, "");
  const start = l => { list = shuffle(l); i = 0; good = 0; wrongs = []; show(); };
  panel.innerHTML = `<h2>Quiz: ${ch.title}</h2><p>${ch.quiz.length} vragen. Bij een fout antwoord krijg je meteen uitleg. Je kan de quiz zo vaak maken als je wil.${ch.review ? ` <b>${ch.review} vragen komen uit de vorige hoofdstukken</b>: die zijn elke keer anders.` : ""}</p>
   ${s.quiz ? `<p class="tip">Je beste score tot nu toe: <b>${s.quiz.best} / ${s.quiz.of}</b></p>` : ""}
   <button class="btn" id="go">Start de quiz</button>`;
  document.getElementById("go").onclick = () => start(ch.quiz.map((q, k) => k));

  function show() {
    const q = ch.quiz[list[i]];
    panel.innerHTML = `<div class="qhead"><span class="qtype">${typeName[q.t]} · vraag ${i + 1} van ${list.length}</span><span class="bar"><i style="width:${i / list.length * 100}%"></i></span></div>
     <p class="qtext">${esc(q.q)}</p>${q.code ? `<pre class="qcode"><code>${esc(q.code)}</code></pre>` : ""}<div id="ans"></div><div id="fb"></div><div class="next" id="nx"></div>`;
    const ans = document.getElementById("ans");
    if (q.t === "vul") {
      ans.innerHTML = `<form class="vul" id="vf"><input id="vi" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Jouw antwoord" placeholder="Typ je antwoord"><button class="btn" type="submit">Controleer</button></form>`;
      const inp = document.getElementById("vi"); inp.focus();
      document.getElementById("vf").onsubmit = e => {
        e.preventDefault(); if (!inp.value.trim()) return;
        const ok = q.a.some(x => norm(x) === norm(inp.value));
        inp.disabled = true; inp.classList.add(ok ? "good" : "wrong"); e.target.querySelector("button").remove();
        if (!ok) inp.insertAdjacentHTML("afterend", `<div class="note">Juist antwoord: <b>${esc(q.a[0])}</b></div>`);
        done(ok, q);
      };
    } else if (q.t === "uitleg") {
      ans.innerHTML = `<textarea id="ut" class="uitleg-in" rows="5" aria-label="Jouw uitleg" placeholder="Typ hier je uitleg in je eigen woorden …"></textarea>
        <div class="next"><button class="btn" id="uc">Controleer mijn uitleg</button></div>`;
      const ta = document.getElementById("ut"); ta.focus();
      document.getElementById("uc").onclick = () => {
        const txt = ta.value.trim();
        if (txt.length < 15) { document.getElementById("fb").innerHTML = `<div class="fb wrong"><strong>Schrijf eerst je uitleg.</strong>Minstens één volledige zin.</div>`; return; }
        ta.disabled = true; document.getElementById("uc").remove();
        const hits = q.kern.map(k => k.w.some(w => norm(txt).includes(norm(w))));
        const n = hits.filter(Boolean).length;
        document.getElementById("fb").innerHTML = `<div class="fb uitleg"><strong>Vergelijk je uitleg met deze kernpunten</strong>
          <ul class="kern">${q.kern.map((k, j) => `<li class="${hits[j] ? "hit" : ""}"><span aria-hidden="true">${hits[j] ? "✓" : "○"}</span> ${esc(k.t)}</li>`).join("")}</ul>
          <p class="note">✓ = de site vond woorden die bij dit kernpunt horen in jouw uitleg (${n} van de ${q.kern.length}). Lees zelf na of je het echt goed uitlegt.</p>
          <p><b>Een goed antwoord:</b> ${esc(q.model)}</p>
          <p><b>Was jouw uitleg goed?</b></p><div class="row left"><button class="btn" data-self="1">Ja, ik heb het goed uitgelegd</button><button class="btn ghost" data-self="0">Nee, ik oefen het nog eens</button></div></div>`;
        document.querySelectorAll("[data-self]").forEach(b => b.onclick = () => { document.querySelector(".fb.uitleg .row").remove(); done(b.dataset.self === "1", q, true); });
      };
    } else if (q.t === "volgorde") {
      let order = q.items.map((t, k) => k);
      while (order.every((v, k) => v === k)) order = shuffle(order);
      const draw = () => {
        ans.innerHTML = `<ol class="volg">${order.map((v, k) => `<li id="vo${k}"><span class="vt">${esc(q.items[v])}</span><span class="vb"><button class="mv" data-up="${k}" aria-label="Omhoog" ${k === 0 ? "disabled" : ""}>▲</button><button class="mv" data-down="${k}" aria-label="Omlaag" ${k === order.length - 1 ? "disabled" : ""}>▼</button></span></li>`).join("")}</ol>
          <div class="next"><button class="btn" id="vc">Controleer</button></div>`;
        ans.querySelectorAll("[data-up]").forEach(b => b.onclick = () => { const k = +b.dataset.up; [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); });
        ans.querySelectorAll("[data-down]").forEach(b => b.onclick = () => { const k = +b.dataset.down; [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); });
        document.getElementById("vc").onclick = () => {
          let all = true;
          order.forEach((v, k) => { const ok = v === k; all = all && ok; document.getElementById("vo" + k).classList.add(ok ? "good" : "wrong"); });
          ans.querySelectorAll("button.mv").forEach(b => b.disabled = true); document.getElementById("vc").remove();
          if (!all) ans.insertAdjacentHTML("beforeend", `<div class="note"><b>De juiste volgorde:</b><ol>${q.items.map(t => `<li>${esc(t)}</li>`).join("")}</ol></div>`);
          done(all, q);
        };
      };
      draw();
    } else if (q.t === "match") {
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
  function done(ok, q, keep) {
    if (ok) good++; else wrongs.push(list[i]);
    if (keep) document.getElementById("fb").insertAdjacentHTML("beforeend", ok ? `<div class="fb good"><strong>Goed zo!</strong></div>` : `<div class="fb wrong"><strong>Geen probleem.</strong>Deze vraag komt terug bij "Oefen je fouten opnieuw".</div>`);
    else document.getElementById("fb").innerHTML = ok ? `<div class="fb good"><strong>Juist!</strong></div>` : `<div class="fb wrong"><strong>Niet juist.</strong>${esc(q.e)}</div>`;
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
     <button class="btn ghost" id="again">Hele quiz opnieuw</button>${ch.noEx === false ? `<button class="btn ghost" id="toEx">Naar de oefeningen →</button>` : ""}</div></div>`;
    const rw = document.getElementById("rw"); if (rw) rw.onclick = () => start(w);
    document.getElementById("again").onclick = () => start(ch.quiz.map((q, k) => k));
    const tx = document.getElementById("toEx"); if (tx) tx.onclick = () => { step = 2; refresh(); scrollTo(0, 0); };
  }
}

/* ---------- oefeningen ---------- */
/* ---------- invulvragen in opdrachten ----------
   Een opdrachtstap kan een tekst zijn, of { s: "tekst", v: [ { l: "label", a: ["antwoord", …] } | { l: "label", open: "modelantwoord" } ] } */
const normTxt = t => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\s.,;:!?"'“”‘’]/g, "");
const asNum = t => { const c = String(t).replace(/[\s€%]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."); return /^-?\d+(\.\d+)?$/.test(c) ? Number(c) : NaN; };
const asFormula = t => String(t).trim().toUpperCase().replace(/\s/g, "").replace(/[“”„]/g, '"');
function answerOk(given, accepted) {
  return accepted.some(a => {
    if (String(a).trim().startsWith("=")) return asFormula(given) === asFormula(a);
    const n1 = asNum(given), n2 = asNum(a);
    if (!isNaN(n2)) return !isNaN(n1) && Math.abs(n1 - n2) < 1e-9;
    return normTxt(given) === normTxt(a);
  });
}
function taskItem(t, k, i, s) {
  if (typeof t === "string") return `<li>${t}</li>`;
  const fields = (t.v || []).map((f, j) => {
    const key = `${k}-${i}-${j}`, st = (s.inv || {})[key] || {};
    if (f.k) return `<div class="inv invkeuze" data-key="${key}" data-a="${esc(f.a)}" data-e="${esc(f.e || "")}"><label>${f.l}</label><span class="keuzes">${f.k.map(o => `<button type="button" class="btn ghost small keuze ${st.v === o ? (st.ok ? "good" : "wrong") : ""}" data-keuze="${esc(o)}">${esc(o)}</button>`).join("")}</span><span class="invfb">${st.v ? (st.ok ? "✓ Juist" + (f.e ? ". " + esc(f.e) : "") : "✗ Nog niet juist. Probeer opnieuw.") : ""}</span></div>`;
    if (!f.a && !f.open) return `<div class="inv" data-key="${key}"><label>${f.l}</label><input type="text" value="${esc(st.v || "")}" autocomplete="off" spellcheck="false"><span class="invfb muted">(controle volgt)</span></div>`;
    if (f.open) return `<div class="inv" data-key="${key}"><label>${f.l}</label><input type="text" value="${esc(st.v || "")}" autocomplete="off" spellcheck="false"><button type="button" class="btn ghost small" data-open>Toon antwoord</button><div class="invmodel" ${st.shown ? "" : "hidden"}><b>Modelantwoord:</b> ${f.open}</div></div>`;
    const showTxt = f.show || f.a[0], shown = st.ok !== true && (st.tries || 0) >= 3;
    return `<div class="inv" data-key="${key}" data-a='${esc(JSON.stringify(f.a))}' data-show="${esc(showTxt)}"><label>${f.l}</label><input type="text" value="${esc(st.v || "")}" autocomplete="off" spellcheck="false" class="${st.ok === true ? "good" : st.ok === false ? "wrong" : ""}"><button type="button" class="btn ghost small" data-check>Controleer</button><span class="invfb">${st.ok === true ? "✓ Juist" : st.ok === false ? "✗ Nog niet juist. Kijk nog eens." : ""}</span><div class="invmodel invshow" ${shown ? "" : "hidden"}><b>3 keer geprobeerd. Het juiste antwoord is:</b> <code>${esc(showTxt)}</code><br>Zoek nu waar het verschil zit met jouw antwoord.</div></div>`;
  }).join("");
  return `<li>${t.s}${fields}</li>`;
}
function bindInv(root, s) {
  root.querySelectorAll(".inv").forEach(d => {
    const inp = d.querySelector("input"), key = d.dataset.key;
    const store = (o) => { s.inv = s.inv || {}; s.inv[key] = Object.assign(s.inv[key] || {}, o); save(); };
    if (d.classList.contains("invkeuze")) {
      const fb = d.querySelector(".invfb"), juist = d.dataset.a, uitleg = d.dataset.e;
      d.querySelectorAll("[data-keuze]").forEach(b => b.onclick = () => {
        const ok = b.dataset.keuze === juist;
        d.querySelectorAll("[data-keuze]").forEach(x => x.classList.remove("good", "wrong"));
        b.classList.add(ok ? "good" : "wrong");
        fb.textContent = ok ? "✓ Juist" + (uitleg ? ". " + uitleg : "") : "✗ Nog niet juist. Probeer opnieuw.";
        store({ v: b.dataset.keuze, ok });
      });
      return;
    }
    const chk = d.querySelector("[data-check]");
    if (chk) {
      const acc = JSON.parse(d.dataset.a), fb = d.querySelector(".invfb");
      const box = d.querySelector(".invshow");
      const run = () => { if (!inp.value.trim()) return; const ok = answerOk(inp.value, acc);
        const prev = (s.inv && s.inv[key]) || {}, tries = ok ? (prev.tries || 0) : (prev.tries || 0) + 1;
        inp.classList.toggle("good", ok); inp.classList.toggle("wrong", !ok);
        fb.textContent = ok ? "✓ Juist" : tries >= 3 ? "✗ Nog niet juist." : `✗ Nog niet juist. Kijk nog eens. (poging ${tries} van 3)`;
        if (box) box.hidden = ok || tries < 3;
        store({ v: inp.value, ok, tries }); };
      chk.onclick = run; inp.onkeydown = e => { if (e.key === "Enter") run(); };
      inp.oninput = () => { inp.classList.remove("good", "wrong"); fb.textContent = ""; store({ v: inp.value, ok: null }); };
    }
    if (!chk && !d.querySelector("[data-open]")) inp.oninput = () => store({ v: inp.value });
    const op = d.querySelector("[data-open]");
    if (op) { const m = d.querySelector(".invmodel");
      op.onclick = () => { m.hidden = false; store({ v: inp.value, shown: true }); };
      inp.oninput = () => store({ v: inp.value }); }
  });
}

const openEx = new Set();   // welke oefeningen openstaan (blijft zo bij het aanvinken)
function exercises(panel, c, ch, s, refresh) {
  const prog = c.program || "het programma";
  const key = k => c.id + "/" + ch.id + "/" + k;
  if (ch.exercises.length === 1) openEx.add(key(0));
  const req = ch.exercises.map((x, k) => k).filter(k => !ch.exercises[k].bonus), nDone = req.filter(k => s.ex[k]).length;
  panel.innerHTML = `<h2>Oefeningen</h2><p>Maak de oefeningen in ${prog}. Elke oefening heeft dezelfde vier stappen.${ch.exercises.some(x => x.bonus) ? " <b>Bonus</b>oefeningen zijn extra: doe ze als je klaar bent." : ""}</p>
  ${c.taskLegend && ch.exercises.some(x => !x.klas) ? `<p class="taaklegend">${c.taskLegend}</p>` : ""}
  ${c.hulp && ch.hulpNote ? `<div class="tip hulptip">${ch.hulpNote} <a href="${c.hulp[0].pdf}" target="_blank" rel="noopener">Open de hulpkaart</a></div>` : ""}
  ${ch.keys && ch.keys.length ? `<div class="keychips"><b>Gebruik je sneltoetsen:</b> ${ch.keys.map(([k, d]) => `<span class="chip">${kbd(k)} ${esc(d)}</span>`).join("")}</div>` : ""}
  ${ch.exercises.length > 1 ? `<p class="exteller"><b>${nDone} van ${req.length}</b> oefeningen ${ch.exercises.every(x => x.klas) ? "gemaakt" : "ingediend"}. Klik op een oefening om ze te openen.</p>` : ""}
  ${ch.exercises.map((x, k) => `<details class="ex" data-exk="${k}" ${openEx.has(key(k)) ? "open" : ""}><summary><span class="exstat ${s.ex[k] ? "done" : ""}" aria-label="${s.ex[k] ? "klaar" : "nog niet klaar"}">${s.ex[k] ? "✓" : ""}</span><h3>${x.title}${x.bonus ? `<span class="badge">Bonus</span>` : ""}</h3><span class="exchev" aria-hidden="true"></span></summary>
   <div class="exblock"><span class="num">1</span><div><h4>Opdracht</h4><ol class="howto">${x.task.map((t, i) => taskItem(t, k, i, s)).join("")}</ol></div></div>
   <div class="exblock ${x.start || x.copyText || x.copyCode ? "" : "empty"}"><span class="num">2</span><div><h4>Bestand om op verder te werken</h4>${
     x.start ? `<a class="btn ghost dl" href="${x.start}" ${DOWNLOADS ? "download" : ""} data-dl>Download ${esc(x.start.split("/").pop())}</a><p class="dlnote">Downloaden werkt nog niet in deze voorbeeldversie. Op de echte site wel.</p>`
     : x.copyCode ? `<p>${x.copyNote || "Kopieer deze code naar een nieuw bestand in " + prog + ":"}</p><div class="codeblock"><pre><code>${esc(x.copyCode)}</code></pre><button class="copycode" type="button">Kopieer de code</button></div>`
     : x.copyText ? `<p>${x.copyNote || "Je begint met een nieuw, leeg document. Kopieer deze tekst:"}</p><div class="copybox" data-copy="${k}">${x.copyText}</div><button class="btn ghost" data-copybtn="${k}">${x.copyBtn || "Kopieer de tekst"}</button><span class="note" data-copymsg="${k}"></span>`
     : (x.startNote || c.startNote || "Geen bestand: je begint met een nieuw, leeg document.")}</div></div>
   <div class="exblock ${x.example || x.noExample || c.noExample ? "" : "empty"}"><span class="num">3</span><div><h4>Zo moet het eruitzien</h4>${
     x.example && x.example.out != null ? `${x.example.test ? `<div class="testrun"><b>Test jezelf.</b> ${x.example.test}</div>` : `<p>Voer je programma uit. Je uitvoer moet er zo uitzien:</p>`}<div class="uitvoer"><span>Uitvoer</span><pre>${esc(x.example.out).replace(/\[\[(.*?)\]\]/g, '<b class="typed">$1</b>')}</pre></div>${x.example.test ? `<p class="note">De <b class="typedlegend">vetgedrukte</b> waarden typ je zelf in.</p>` : ""}${x.example.note ? `<p class="note">${x.example.note}</p>` : ""}`
     : x.example ? `<div class="thumbwrap"><img class="thumb" src="${x.example.img}" alt="Een pagina uit het voorbeeld van ${esc(x.title)}" loading="lazy">
       ${x.example.pdf ? `<div><a class="btn ghost" href="${x.example.pdf}" target="_blank" rel="noopener">Open het volledige voorbeeld (pdf)</a>${x.example.pages > 1 ? `<p class="note">Het voorbeeld heeft ${x.example.pages} pagina's.</p>` : ""}</div>` : ""}</div>`
     : (x.noExample || c.noExample || "Bij deze oefening is er geen voorbeeld.")}</div></div>
   <div class="exblock"><span class="num">4</span><div><h4>Indienen</h4>${x.submit || c.submit || "Dien je bestand in via de <b>uploadzone in Smartschool</b>."}</div></div>
   <label class="donebox"><input type="checkbox" data-ex="${k}" ${s.ex[k] ? "checked" : ""}> ${x.klas ? "Ik heb deze opdracht gemaakt" : "Ik heb deze oefening ingediend"}</label></details>`).join("")}`;
  panel.querySelectorAll("details.ex").forEach(d => d.ontoggle = () => { const k = key(d.dataset.exk); d.open ? openEx.add(k) : openEx.delete(k); });
  panel.querySelectorAll("[data-ex]").forEach(b => b.onchange = () => { s.ex[b.dataset.ex] = b.checked; save(); const y = scrollY; refresh(); scrollTo(0, y); });
  panel.querySelectorAll("[data-copybtn]").forEach(b => b.onclick = async () => {
    const k = b.dataset.copybtn, box = panel.querySelector(`[data-copy="${k}"]`), msg = panel.querySelector(`[data-copymsg="${k}"]`);
    try {
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([box.innerHTML], { type: "text/html" }), "text/plain": new Blob([box.innerText], { type: "text/plain" }) })]);
      else await navigator.clipboard.writeText(box.innerText);
      msg.textContent = ` Gekopieerd! Plak de tekst in ${prog} met ⌘ + V.`;
    } catch (e) {
      const r = document.createRange(); r.selectNodeContents(box); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      msg.textContent = " De tekst is geselecteerd. Druk nu op ⌘ + C.";
    }
  });
  bindCode(panel); bindInv(panel, s);
  if (!DOWNLOADS) panel.querySelectorAll("[data-dl]").forEach(a => a.onclick = e => { e.preventDefault(); a.nextElementSibling.classList.add("show"); });
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1);
  const c = COURSES.find(x => h === x.id || h.startsWith(x.id + "-"));
  if (c && isOpen(c)) {
    const ch = h.length > c.id.length ? findChap(c, h.slice(c.id.length + 1)) : null;
    if (ch) { step = ch.theory ? 0 : hasEx(ch) ? 2 : 1; chapter(c, ch); } else course(c);
  } else home();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
}
