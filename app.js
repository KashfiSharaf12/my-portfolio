/* Renders the site from js/data.js. You normally don't need to edit this file. */
{
const S = window.SITE;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pdfBtn = (pdf, t, label = "Read PDF", icon = "fa-file-pdf") => pdf ? `<button type="button" data-pdf="${esc(pdf)}" data-t="${esc(t)}"><i class="fas ${icon}"></i> ${label}</button>` : "";
const imgBtn = (img, t, label) => `<button type="button" data-img="${esc(img)}" data-t="${esc(t)}"><i class="fas fa-expand"></i> ${label}</button>`;
const icon = c => c === "ax" ? `<span class="ax" aria-hidden="true">α</span>` : `<i class="${esc(c)}"></i>`;
function swipe(el, fn) {
  let x0 = null, y0 = 0;
  el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) fn(dx < 0 ? 1 : -1);
  }, { passive: true });
}
const bold = (txt, name) => esc(txt).replace(esc(name), `<strong>${esc(name)}</strong>`);

/* ---------- hero ---------- */
/* typing effect cycling through roles */
(function typeRoles() {
  const el = $("h-role"), en = S.roles?.length ? S.roles : [S.role];
  const R = () => (document.documentElement.lang === "bn" && S.bn?.roles?.length) ? S.bn.roles : en;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || en.length < 2) { el.textContent = R()[0]; document.addEventListener("langchange", () => el.textContent = R()[0]); return; }
  let i = 0, n = 0, del = false;
  document.addEventListener("langchange", () => { n = 0; del = false; });
  (function step() {
    const roles = R(); i %= roles.length;
    const w = roles[i];
    n += del ? -1 : 1;
    el.textContent = w.slice(0, n);
    let wait = del ? 30 : 60;
    if (!del && n === w.length) { del = true; wait = 1800; }
    else if (del && n === 0) { del = false; i = (i + 1) % roles.length; wait = 300; }
    setTimeout(step, wait);
  })();
})();
$("h-name").textContent = S.name;
$("h-headline").innerHTML = (S.motto ? `<span class="motto">${esc(S.motto)}</span>` : "") + `<span data-bn="${esc(S.bn?.headline || "")}">${esc(S.headline)}</span>`;
if (S.cv) { const b = $("cv-btn"); b.hidden = false; b.href = S.cv; b.setAttribute("download", ""); }
$("heroLinks").innerHTML = S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener" title="${esc(l.label)}">${icon(l.icon)}<span>${esc(l.label)}</span></a>`).join("");
$("status").innerHTML = `<h3><i class="fas fa-circle"></i> <span data-bn="${esc(S.bn?.statusTitle || "")}">Status & footprint</span></h3><dl>${S.status.map((s, i) => `<div><dt data-bn="${esc(S.bn?.status?.[i]?.[0] || "")}">${esc(s.label)}</dt><dd data-bn="${esc(S.bn?.status?.[i]?.[1] || "")}">${esc(s.value)}</dd></div>`).join("")}</dl>`;
const kw = S.keywords.map(k => `<span>${esc(k)}</span>`).join("");
$("marquee").innerHTML = kw + kw;

/* transit-map illustration behind the hero */
(function drawMap() {
  const svg = $("map"), W = 1600, H = 900;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  const lines = [
    { c: "#c0532d", d: "M1650 120 L1240 120 L1060 300 L1060 560 L880 740 L-50 740", st: [[1240,120,"Uttara North"],[1060,300,"Pallabi"],[1060,560,"Agargaon"],[880,740,"Farmgate"],[520,740,"Motijheel"]] },
    { c: "#5e6f2c", d: "M1650 420 L1380 420 L1200 600 L700 600 L520 420 L-50 420", st: [[1380,420,""],[1200,600,""],[700,600,""]] },
    { c: "#d99a2b", d: "M1420 -50 L1420 260 L1300 380 L1300 950", st: [[1420,260,""],[1300,500,""]] }
  ];
  const ns = "http://www.w3.org/2000/svg";
  let grid = "";
  for (let x = 0; x <= W; x += 80) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 0; y <= H; y += 80) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  svg.innerHTML = `<g stroke="#2b1f18" stroke-opacity=".05">${grid}</g>` +
    `<defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#fffaf3" stop-opacity=".97"/><stop offset=".55" stop-color="#fffaf3" stop-opacity=".55"/><stop offset="1" stop-color="#fffaf3" stop-opacity="0"/></linearGradient></defs>` +
    lines.map((l, i) => `<path id="ln${i}" d="${l.d}" fill="none" stroke="${l.c}" stroke-width="10" stroke-linejoin="round" stroke-opacity=".9"/>` +
      l.st.map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="11" fill="#ffffff" stroke="#2b1f18" stroke-width="5"/>` +
        (n ? `<text x="${x + 22}" y="${y - 16}" fill="#2b1f18" fill-opacity=".7" font-family="Newsreader" font-style="italic" font-size="24">${n}</text>` : "")).join("")).join("") +
    `<g id="riders"></g><rect width="${W}" height="${H}" fill="url(#fade)"/>`;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const g = svg.querySelector("#riders"), riders = [];
  lines.forEach((l, i) => {
    const p = svg.querySelector("#ln" + i), len = p.getTotalLength();
    for (let k = 0; k < 4; k++) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("r", 6); c.setAttribute("fill", "#2b1f18");
      g.appendChild(c);
      riders.push({ c, p, len, t: k / 4 + i * .1, v: .00025 + i * .00008 });
    }
  });
  (function tick() {
    for (const r of riders) {
      r.t = (r.t + r.v) % 1;
      const pt = r.p.getPointAtLength(r.t * r.len);
      r.c.setAttribute("cx", pt.x); r.c.setAttribute("cy", pt.y);
    }
    requestAnimationFrame(tick);
  })();
})();

/* ---------- about ---------- */
$("photo").src = S.photo;
$("intro").innerHTML = [].concat(S.intro).map((t, i) => `<p class="intro-p" data-bn="${esc(S.bn?.intro?.[i] || "")}">${esc(t)}</p>`).join("");
$("links").innerHTML = S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${icon(l.icon)} ${esc(l.label)}</a>`).join("");
$("stats").innerHTML = S.stats.map((s, i) => `<div class="stat"><b data-to="${+s.value}" data-suf="${esc(s.suffix)}">${+s.value}${esc(s.suffix)}</b><span data-bn="${esc(S.bn?.stats?.[i] || "")}">${esc(s.label)}</span></div>`).join("");

/* ---------- education ---------- */
$("edu").innerHTML = S.education.map(e => `<div class="card edu">
  <div><h3>${esc(e.degree)}</h3><p class="muted" style="margin:0">${esc(e.school)}</p>
  <div class="facts">${e.facts.map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
  ${e.thesis ? `<p style="margin:0"><strong>Thesis:</strong> <em>${esc(e.thesis)}</em></p><p class="muted small" style="margin:4px 0 0">Supervisors: ${esc(e.supervisors)}</p>` : ""}
  ${e.thesisPdf ? `<div class="row">${pdfBtn(e.thesisPdf, e.thesis)}</div>` : ""}</div>
  <span class="pill">${esc(e.dates)}</span></div>`).join("");
const mini = arr => arr.map(([a, b]) => `<div><b>${esc(a)}</b><span class="muted">${esc(b)}</span></div>`).join("");
$("awards").innerHTML = mini(S.awards);
$("certs").innerHTML = (S.certificates || []).map(c => `<div class="card cert">
  <button type="button" class="cert-img" data-img="${esc(c.image)}" data-t="${esc(c.title)}" aria-label="View certificate: ${esc(c.title)}"><img src="${esc(c.thumb || c.image)}" alt="" loading="lazy"></button>
  <span class="pill">${esc(c.cat)} · ${esc(c.date)}</span><h3>${esc(c.title)}</h3><p class="muted">${esc(c.issuer)}</p>
  <div class="row">${imgBtn(c.image, c.title, "View")}${c.pdf ? `<a href="${esc(encodeURI(c.pdf))}" target="_blank" rel="noopener"><i class="fas fa-file-pdf"></i> PDF</a>` : ""}</div></div>`).join("");
$("scores").innerHTML = (S.scores || []).map(t => `<div class="card score">
  <div class="score-top"><div><h3>${esc(t.test)}</h3><span class="muted small">Overall band</span></div><b>${esc(t.overall)}</b></div>
  ${t.bands.map(([k, v]) => `<div class="sb"><span>${esc(k)}</span><div class="t"><div class="f" style="width:${(v / t.max) * 100}%"></div></div><b>${esc(v)}</b></div>`).join("")}</div>`).join("");
$("members").innerHTML = mini(S.memberships);

/* ---------- research interests ---------- */
$("interests").innerHTML = S.interests.map(r => `<div class="card interest"><i class="${esc(r.icon)}"></i><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("");

/* ---------- research in motion ---------- */
(function motion() {
  const V = S.videos || [], vid = $("vid"); if (!V.length) return;
  let cur = 0, userPicked = false;
  $("chapters").innerHTML = V.map((v, i) => `<li><button type="button" data-v="${i}">
    <img src="${esc(v.id)}.jpg" alt="" loading="lazy"><span><b>${esc(v.title)}</b><small>${esc(v.venue)} · ${esc(v.len)}</small></span><i class="bar"><i></i></i></button></li>`).join("");
  function pick(i, play) {
    cur = (i + V.length) % V.length; const v = V[cur];
    vid.poster = `${v.id}.jpg`; vid.src = `${v.id}.mp4`;
    $("chapters").querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === cur));
    $("vinfo").innerHTML = `<div><span class="pill">${esc(v.venue)}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>
      <div class="vfacts">${v.facts.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>`;
    if (play) vid.play().catch(() => {});
  }
  $("chapters").addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (!b) return; userPicked = true; pick(+b.dataset.v, true); });
  vid.addEventListener("timeupdate", () => { const b = $("chapters").querySelector(".on .bar i"); if (b && vid.duration) b.style.width = (vid.currentTime / vid.duration * 100) + "%"; });
  vid.addEventListener("ended", () => pick(cur + 1, true));
  pick(0, false);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window)
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) vid.play().catch(() => {}); else vid.pause(); }), { threshold: .5 }).observe(vid);
})();

/* ---------- tabs helper ---------- */
function tabs(el, options, onPick) {
  el.innerHTML = options.map((o, i) => `<button type="button" class="${i ? "" : "on"}" data-v="${esc(o.v)}">${esc(o.label)}</button>`).join("");
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    el.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    onPick(b.dataset.v);
  });
  onPick(options[0].v);
}
const cats = (arr, key) => ["All", ...new Set(arr.map(x => x[key]))].map(c => ({ v: c, label: c }));

/* ---------- citations & open research ---------- */
const citeBtn = p => `<button type="button" class="cite-b" data-cite="${S.publications.indexOf(p)}"><i class="fas fa-quote-right"></i> Cite</button>`;
function people(str) {
  const tok = String(str).split(/,\s*/).filter(Boolean), out = [];
  tok.forEach(t => {
    if (/^([A-Z]\.\s?)+$/.test(t) && out.length && !out[out.length - 1].init) { const o = out[out.length - 1]; o.init = t.replace(/\s/g, ""); }
    else if (/\s/.test(t)) { const w = t.trim().split(/\s+/), last = w.pop(); out.push({ last, init: w.map(x => /^([A-Z]\.)+$/.test(x) ? x : x[0] + ".").join("") }); }
    else out.push({ last: t, init: "" });
  });
  return out;
}
function cite(p, f) {
  const a = people(p.authors), y = String(p.year).replace(/\D.*/, ""), doi = (p.doi || "").replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
  const venue = String(p.venue).split(" · ")[0];
  if (f === "apa") {
    const names = a.map(x => `${x.last}${x.init ? ", " + x.init.replace(/\./g, ". ").trim() : ""}`);
    const list = names.length > 1 ? names.slice(0, -1).join(", ") + ", & " + names[names.length - 1] : names[0];
    const status = p.badge === "Under review" ? "Manuscript under review" : "";
    return `${list} (${status ? "n.d." : y}). ${p.title}. ${status ? status + ", " : ""}${venue}.${doi ? " https://doi.org/" + doi : ""}`;
  }
  const key = (a[0] ? a[0].last : "paper").toLowerCase().replace(/[^a-z]/g, "") + y + (p.title.match(/[A-Za-z]{4,}/) || ["x"])[0].toLowerCase();
  const isJ = p.kind === "journal", f2 = (k, v) => v ? `  ${k.padEnd(9)} = {${v}},\n` : "";
  return `@${isJ ? "article" : "inproceedings"}{${key},\n` + f2("author", a.map(x => `${x.last}, ${x.init}`.replace(/, $/, "")).join(" and ")) +
    f2("title", p.title) + f2(isJ ? "journal" : "booktitle", venue) + f2("year", y) + f2("doi", doi) + f2("note", p.badge === "Under review" ? "Under review" : "") + "}";
}
(() => {
  const box = $("citeBox"); if (!box) return; let cur = null, fmt = "apa";
  const render = () => { $("citeText").textContent = cite(cur, fmt); $("citeMsg").textContent = ""; $("citeTabs").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.f === fmt)); };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-cite]"); if (!b) return;
    cur = S.publications[+b.dataset.cite]; render();
    box.showModal ? box.showModal() : box.setAttribute("open", "");
  });
  $("citeTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { fmt = b.dataset.f; render(); } });
  $("citeCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("citeText").textContent); $("citeMsg").textContent = "Copied to clipboard"; }
    catch { $("citeMsg").textContent = "Select the text above and copy it"; }
  });
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
})();

/* ---------- publications ---------- */
const feat = S.publications.find(p => p.featured);
if (feat) $("featured").innerHTML = `<article class="featured">
  <div class="f-side"><span class="f-lbl">Featured paper</span><b>${esc(feat.year)}</b><span>${esc(feat.venue)}</span></div>
  <div class="f-main"><h3>${esc(feat.title)}</h3><p class="auth">${bold(feat.authors, S.name)}</p>
  <div class="row">${feat.doi ? `<a href="${esc(feat.doi)}" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> DOI</a>` : ""}${pdfBtn(feat.pdf, feat.title)}${citeBtn(feat)}</div></div></article>`;
const nJ = S.publications.filter(p => p.kind === "journal").length, nC = S.publications.length - nJ;
tabs($("pub-tabs"), [{ v: "all", label: `All (${S.publications.length})` }, { v: "journal", label: `Journal (${nJ})` }, { v: "conference", label: `Conference (${nC})` }], v => {
  $("pubs").innerHTML = S.publications.filter(p => v === "all" ? !p.featured : p.kind === v).sort((a, b) => b.year - a.year).map(p => `<article class="pub">
    <div class="yr">${esc(p.year)}</div>
    <div><span class="tag">${esc(p.badge || "Journal article")}</span>
      <h3>${esc(p.title)}</h3>
      <p class="auth">${bold(p.authors, S.name)}</p>
      <p class="venue">${esc(p.venue)}</p>
      ${p.note ? `<p class="note"><i class="fas fa-circle-check"></i> ${esc(p.note)}</p>` : ""}
      ${p.summary ? `<p class="sum">${esc(p.summary)}</p>` : ""}
      <div class="row">${p.doi ? `<a href="${esc(p.doi)}" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> DOI</a>` : ""}
      ${pdfBtn(p.pdf, p.title)}${pdfBtn(p.abstract, p.title, "Abstract", "fa-align-left")}${pdfBtn(p.slides, p.title, "Slides", "fa-person-chalkboard")}
      ${p.poster ? `<a href="#poster-${esc(p.poster)}"><i class="fas fa-image"></i> Poster</a>` : ""}${citeBtn(p)}</div>
    </div></article>`).join("");
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pdf],[data-img]"); if (!b) return;
  const t = b.dataset.t, isImg = !!b.dataset.img, url = encodeURI(b.dataset.img || b.dataset.pdf);
  $("pdfTitle").textContent = t.length > 70 ? t.slice(0, 70) + "…" : t;
  $("pdfOpen").href = url;
  $("pdfFrame").hidden = isImg; $("imgBox").hidden = !isImg; $("galNav").hidden = true;
  if (isImg) { $("imgView").src = url; $("imgView").alt = t; $("imgView").classList.remove("zoom"); }
  else $("pdfFrame").src = url;
  $("pdfModal").hidden = false;
});
$("imgView").addEventListener("click", e => e.target.classList.toggle("zoom"));
const closePdf = () => { $("pdfModal").hidden = true; $("pdfFrame").src = "about:blank"; $("imgView").removeAttribute("src"); };
$("pdfClose").addEventListener("click", closePdf);
$("pdfModal").addEventListener("click", e => { if (e.target.id === "pdfModal") closePdf(); });
addEventListener("keydown", e => { if (e.key === "Escape") closePdf(); });

/* ---------- accolades ---------- */
$("acc").innerHTML = (S.accolades || []).map((a, i) => `<article class="card acc ${i ? "" : "wide"}">
  <button type="button" class="acc-img" data-img="${esc(a.image)}" data-t="${esc(a.title)}" aria-label="View: ${esc(a.title)}"><img src="${esc(a.thumb)}" alt="${esc(a.title)}" loading="lazy"></button>
  <div class="acc-body"><span class="pill">${esc(a.date)}</span><h3>${esc(a.title)}</h3><p class="acc-sub">${esc(a.sub)}</p><p class="muted small">${esc(a.where)}</p>
  <div class="row">${imgBtn(a.image, a.title, "View")}${a.link ? `<a href="${esc(a.link)}"><i class="fas fa-arrow-down"></i> Details</a>` : ""}</div></div></article>`).join("");

/* ---------- posters & talks ---------- */
$("poster-list").innerHTML = (S.posters || []).map((p, i) => `<article class="poster ${i % 2 ? "flip" : ""}" id="poster-${esc(p.id)}">
  <button type="button" class="poster-img" data-img="${esc(p.image)}" data-t="${esc(p.title)}" aria-label="View full poster"><img src="${esc(p.thumb || p.image)}" alt="Poster: ${esc(p.title)}" loading="lazy"><span><i class="fas fa-magnifying-glass-plus"></i> View full resolution</span></button>
  <div class="poster-info"><span class="pill">${esc(p.year)} · ${esc(p.event)}</span><h3>${esc(p.title)}</h3>
    <p class="auth">${bold(p.authors, S.name)}</p>
    <dl>${p.details.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="row">${imgBtn(p.image, p.title, "View poster")}<a href="${esc(encodeURI(p.image))}" target="_blank" rel="noopener"><i class="fas fa-download"></i> High-res image</a>${pdfBtn(p.pdf, p.title, "Read paper")}</div>
  </div></article>`).join("");
$("talks").innerHTML = (S.talks || []).map(t => `<article class="card talk">
  <button type="button" class="talk-img" data-pdf="${esc(t.slides)}" data-t="${esc(t.title)}" aria-label="Open slides"><img src="${esc(t.cover)}" alt="" loading="lazy"></button>
  <div><span class="pill">Oral presentation · ${esc(t.date)}</span><h3>${esc(t.title)}</h3><p class="muted">${esc(t.event)}</p>
  <p class="small muted">Track: ${esc(t.track)} · Abstract ID ${esc(t.id)}</p>
  <div class="row">${pdfBtn(t.slides, t.title, "View slides", "fa-person-chalkboard")}${pdfBtn(t.abstract, t.title, "Read abstract", "fa-align-left")}</div></div></article>`).join("");

/* ---------- gallery ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const G = [...(S.gallery || []).filter(g => g.pin), ...shuffle((S.gallery || []).filter(g => !g.pin))];
let galList = G, galIdx = 0;

/* spotlight slideshow */
const stage = $("spotStage"), DUR = 6000;
let cur = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = 0, raf;
stage.insertAdjacentHTML("afterbegin", G.map((g, i) => `<img class="bg" data-i="${i}" alt="" ${i < 2 ? `src="${esc(g.thumb)}"` : `data-src="${esc(g.thumb)}"`}><img class="fg" data-i="${i}" alt="${esc(g.caption)}" ${i < 2 ? `src="${esc(g.image)}"` : `data-src="${esc(g.image)}"`}>`).join(""));
$("strip").innerHTML = G.map((g, i) => `<button type="button" data-s="${i}" aria-label="Show photo ${i + 1}: ${esc(g.caption)}"><img src="${esc(g.thumb)}" alt="" loading="lazy"></button>`).join("");
function load(i) { stage.querySelectorAll(`[data-i="${i}"][data-src]`).forEach(im => { im.src = im.dataset.src; im.removeAttribute("data-src"); }); }
function spot(i) {
  cur = (i + G.length) % G.length; load(cur); load((cur + 1) % G.length);
  stage.querySelectorAll("img").forEach(im => im.classList.toggle("on", +im.dataset.i === cur));
  const g = G[cur];
  $("spotCat").textContent = g.cat;
  const h = $("spotCap"); h.textContent = g.caption; h.style.animation = "none"; h.offsetWidth; h.style.animation = "";
  $("spotCount").textContent = `${String(cur + 1).padStart(2, "0")} / ${String(G.length).padStart(2, "0")}`;
  $("strip").querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === cur));
  const sb = $("strip").children[cur], st = $("strip");
  if (sb) st.scrollTo({ left: sb.offsetLeft - st.clientWidth / 2 + sb.clientWidth / 2, behavior: "smooth" });
  t0 = performance.now();
}
function tick(now) {
  if (playing) {
    const k = (now - t0) / DUR;
    $("spotBar").style.width = Math.min(k, 1) * 100 + "%";
    if (k >= 1) spot(cur + 1);
  }
  raf = requestAnimationFrame(tick);
}
function setPlay(p) { playing = p; t0 = performance.now(); $("spotPlay").innerHTML = `<i class="fas fa-${p ? "pause" : "play"}"></i>`; $("spotPlay").setAttribute("aria-label", p ? "Pause slideshow" : "Play slideshow"); if (!p) $("spotBar").style.width = "0"; }
$("spotPrev").addEventListener("click", () => spot(cur - 1));
$("spotNext").addEventListener("click", () => spot(cur + 1));
$("spotPlay").addEventListener("click", () => setPlay(!playing));
$("strip").addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) spot(+b.dataset.s); });
$("spotZoom").addEventListener("click", () => { galList = G; showGal(cur); setPlay(false); });
let hoverPause = false;
$("spot").addEventListener("mouseenter", () => { if (playing) { hoverPause = true; setPlay(false); } });
$("spot").addEventListener("mouseleave", () => { if (hoverPause) { hoverPause = false; setPlay(true); } });
swipe(stage, d => spot(cur + d));
setPlay(playing); spot(0); raf = requestAnimationFrame(tick);
// only run the slideshow while it is on screen
new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting && playing) { hoverPause = false; setPlay(false); $("spot").dataset.auto = "1"; } else if (en.isIntersecting && $("spot").dataset.auto) { delete $("spot").dataset.auto; setPlay(true); } })).observe($("spot"));

/* filterable grid */
tabs($("gal-tabs"), cats(G, "cat"), v => {
  galList = G.filter(g => v === "All" || g.cat === v);
  $("gal").innerHTML = galList.map((g, i) => `<figure class="gi" style="animation-delay:${Math.min(i, 12) * 40}ms"><button type="button" data-gal="${i}" aria-label="Open photo: ${esc(g.caption)}"><img src="${esc(g.thumb || g.image)}" alt="${esc(g.caption)}" onload="if(this.naturalHeight>this.naturalWidth*1.15)this.closest('.gi').classList.add('tall')"></button><figcaption><b>${esc(g.cat)}</b>${esc(g.caption)}</figcaption></figure>`).join("");
});
function showGal(i) {
  galIdx = (i + galList.length) % galList.length;
  const g = galList[galIdx], url = encodeURI(g.image);
  $("pdfTitle").textContent = `${g.cat} · ${galIdx + 1} of ${galList.length}`;
  $("pdfOpen").href = url; $("pdfFrame").hidden = true; $("imgBox").hidden = false; $("galNav").hidden = false;
  $("imgView").src = url; $("imgView").alt = g.caption; $("imgView").classList.remove("zoom");
  $("galCap").textContent = g.caption;
  $("pdfModal").hidden = false;
}
$("gal").addEventListener("click", e => { const b = e.target.closest("[data-gal]"); if (!b) return; const v = $("gal-tabs").querySelector(".on")?.dataset.v || "All"; galList = G.filter(g => v === "All" || g.cat === v); showGal(+b.dataset.gal); });
$("galPrev").addEventListener("click", () => showGal(galIdx - 1));
$("galNext").addEventListener("click", () => showGal(galIdx + 1));
swipe($("imgBox"), d => { if (!$("galNav").hidden && !$("imgView").classList.contains("zoom")) showGal(galIdx + d); });
addEventListener("keydown", e => {
  if ($("pdfModal").hidden || $("galNav").hidden) return;
  if (e.key === "ArrowLeft") showGal(galIdx - 1);
  if (e.key === "ArrowRight") showGal(galIdx + 1);
});

/* ---------- commute choice simulator (illustrative multinomial logit toy model) ---------- */
(() => {
  const MODES = [
    { id: "walk", name: "Walk", ic: "fa-person-walking", col: "#93a650", v: 4.5, wait: 0, asc: 0.2, unsafe: .5, night: .45, fare: () => 0 },
    { id: "rick", name: "Rickshaw", ic: "fa-bicycle", col: "#d99a2b", v: 8, wait: 3, asc: .4, unsafe: .3, night: .35, fare: d => Math.max(30, 25 * d) },
    { id: "bus", name: "Bus", ic: "fa-bus", col: "#c0532d", v: 12, peak: 7, wait: 10, asc: .5, unsafe: .7, night: .3, fare: d => 10 + 2.4 * d },
    { id: "mrt", name: "Metro", ic: "fa-train-subway", col: "#8e3b6e", v: 32, wait: 5, asc: .9, unsafe: .22, night: .1, fare: d => Math.min(100, 20 + 5 * d) },
    { id: "ride", name: "Ride-hail", ic: "fa-car-side", col: "#4d3b30", v: 18, peak: 10, wait: 6, asc: -.3, unsafe: .3, night: .15, fare: d => 60 + 30 * d }
  ];
  const OPT = {
    gender: [["w", "Woman"], ["m", "Man"]],
    time: [["am", "Morning peak"], ["mid", "Midday"], ["pm", "Evening peak"], ["night", "Late night"]],
    income: [["low", "Low"], ["mid", "Middle"], ["high", "High"]],
    weather: [["clear", "Clear"], ["heat", "Heat"], ["rain", "Monsoon rain"]]
  };
  const PERSONAS = [
    { n: "Student", d: "Mirpur to campus, morning", s: { gender: "w", time: "am", income: "low", weather: "clear", dist: 9, near: true, policy: false } },
    { n: "Office worker", d: "Uttara to Motijheel", s: { gender: "m", time: "pm", income: "mid", weather: "heat", dist: 18, near: true, policy: false } },
    { n: "Garment worker", d: "Short walk to the factory", s: { gender: "w", time: "am", income: "low", weather: "heat", dist: 2.5, near: false, policy: false } },
    { n: "Late lab night", d: "Heading home at 10 pm", s: { gender: "w", time: "night", income: "mid", weather: "rain", dist: 6, near: false, policy: false } }
  ];
  const st = { gender: "w", time: "am", income: "low", weather: "clear" };
  document.querySelectorAll(".seg[data-k]").forEach(el => {
    const k = el.dataset.k;
    el.innerHTML = OPT[k].map(([v, l]) => `<button type="button" data-v="${v}">${l}</button>`).join("");
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st[k] = b.dataset.v; clearP(); run(); });
  });
  $("personas").innerHTML = PERSONAS.map((p, i) => `<button type="button" data-p="${i}"><b>${esc(p.n)}</b><span>${esc(p.d)}</span></button>`).join("");
  const clearP = () => $("personas").querySelectorAll("button").forEach(b => b.classList.remove("on"));
  $("personas").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const p = PERSONAS[+b.dataset.p].s;
    Object.assign(st, { gender: p.gender, time: p.time, income: p.income, weather: p.weather });
    $("simDist").value = p.dist; $("simNear").checked = p.near; $("simPolicy").checked = p.policy;
    clearP(); b.classList.add("on"); run();
  });
  ["simDist", "simNear", "simPolicy"].forEach(id => $(id).addEventListener("input", () => { clearP(); run(); }));

  function model(o) {
    const peak = o.time === "am" || o.time === "pm", night = o.time === "night";
    const bC = { low: .014, mid: .006, high: .0025 }[o.income], bS = o.gender === "w" ? 3.4 : 0.9;
    return MODES.map(m => {
      let t = m.wait + o.dist / (peak && m.peak ? m.peak : m.v) * 60, fare = m.fare(o.dist);
      if (m.id === "mrt" && !o.near) { t += 18; fare += 40; }
      if (m.id === "ride" && (o.weather === "rain" || night)) fare *= 1.4;
      let un = m.unsafe + (night ? m.night : 0);
      if (o.policy && o.gender === "w") { if (m.id === "mrt") un -= .15; if (m.id === "bus") un -= .3; }
      un = Math.max(0, un);
      const wx = { heat: { walk: -1.1, rick: -.4, bus: -.5 }, rain: { walk: -2.2, rick: -.9, bus: -.4 } }[o.weather] || {};
      const base = m.asc - .05 * t - bC * fare + (wx[m.id] || 0) - (m.id === "walk" && o.dist > 3 ? (o.dist - 3) * .6 : 0);
      return { ...m, t, fare, un, u: .6 * (base - o.safe * bS * un) };
    }).map((m, _, a) => {
      const mx = Math.max(...a.map(x => x.u)), sum = a.reduce((q, x) => q + Math.exp(x.u - mx), 0);
      return { ...m, p: Math.exp(m.u - mx) / sum };
    });
  }
  const exp = (ms, k) => ms.reduce((s, m) => s + m.p * m[k], 0);
  function tax(o) { const real = model({ ...o, safe: 1 }), calm = model({ ...o, safe: 0 }); return Math.max(0, exp(real, "fare") - exp(calm, "fare")) + Math.max(0, exp(real, "t") - exp(calm, "t")) * 1.5; }
  let last = null;
  function run() {
    document.querySelectorAll(".seg[data-k]").forEach(el => el.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === st[el.dataset.k])));
    const o = { ...st, dist: +$("simDist").value, near: $("simNear").checked, policy: $("simPolicy").checked, safe: 1 };
    $("simDist-o").textContent = o.dist + " km";
    const ms = model(o); last = ms;
    const best = ms.reduce((a, b) => b.p > a.p ? b : a);
    $("simPick").innerHTML = `<span class="pick-ic" style="background:${best.col}"><i class="fas ${best.ic}"></i></span><div><small>Most likely choice</small><b>${best.name}</b><span>${Math.round(best.p * 100)}% chance · about ${Math.round(best.t)} min · Tk ${Math.round(best.fare)}</span></div>`;
    $("simShares").innerHTML = ms.map(m => `<div class="sh"><span class="sh-l"><i class="fas ${m.ic}"></i>${m.name}</span><span class="sh-t"><i style="width:${(m.p * 100).toFixed(1)}%;background:${m.col}"></i></span><b>${Math.round(m.p * 100)}%</b></div>`).join("");
    const tx = tax(o), txOther = tax({ ...o, gender: o.gender === "w" ? "m" : "w" });
    const stress = Math.min(100, Math.round(exp(ms, "t") * .55 + exp(ms, "un") * 55 + (o.weather !== "clear" ? 8 : 0)));
    $("simKpis").innerHTML = [
      ["fa-clock", "Expected trip time", `${Math.round(exp(ms, "t"))} min`, ""],
      ["fa-wallet", "Expected fare", `Tk ${Math.round(exp(ms, "fare"))}`, ""],
      ["fa-shield-halved", "Safety tax per trip", `Tk ${Math.round(tx)}`, `${o.gender === "w" ? "A man" : "A woman"} on the same trip: Tk ${Math.round(txOther)}`],
      ["fa-heart-pulse", "Commute stress", `${stress} / 100`, `<span class="meter"><i style="width:${stress}%"></i></span>`]
    ].map(([ic, l, v, sub]) => `<div class="card kpi"><i class="fas ${ic}"></i><small>${l}</small><b>${v}</b>${sub ? `<span>${sub}</span>` : ""}</div>`).join("");
    const gapNote = tx > txOther + 5 ? `She pays about Tk ${Math.round(tx - txOther)} more per trip than a man would, in extra fares and time, just to feel safe.` :
      txOther > tx + 5 ? `A woman making this trip would pay about Tk ${Math.round(txOther - tx)} more than him to feel safe.` : "On this trip the safety tax is about the same for women and men.";
    $("simNote").innerHTML = `${gapNote} ${o.gender === "w" && !o.policy && tx > 10 ? "Switch on the policy to see how much of it disappears." : ""} The safety tax is the extra fare and time a traveller spends to avoid feeling unsafe, the idea behind my ISRC 2026 Safety Tax Index.`;
    lanes(ms);
  }
  function lanes(ms) {
    $("raceLanes").innerHTML = ms.map(m => `<div class="lane" data-m="${m.id}"><span class="ln-l"><i class="fas ${m.ic}"></i>${m.name}</span><span class="ln-t"><i class="dot" style="background:${m.col}"><i class="fas ${m.ic}"></i></i></span><b class="ln-v">${Math.round(m.t)} min</b></div>`).join("");
  }
  $("raceBtn").addEventListener("click", () => {
    if (!last) return; const max = Math.max(...last.map(m => m.t)), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const order = [...last].sort((a, b) => a.t - b.t).map(m => m.id);
    last.forEach(m => {
      const lane = $("raceLanes").querySelector(`[data-m="${m.id}"]`), dot = lane.querySelector(".dot");
      lane.classList.remove("done", "win"); dot.style.transition = "none"; dot.style.left = "0";
      void dot.offsetWidth;
      const dur = reduce ? 0 : 1.2 + 4.8 * m.t / max;
      dot.style.transition = `left ${dur}s linear`; dot.style.left = "calc(100% - 30px)";
      setTimeout(() => { lane.classList.add("done"); if (order[0] === m.id) lane.classList.add("win"); }, dur * 1000);
    });
  });
  run();
})();

/* ---------- projects ---------- */
tabs($("proj-tabs"), cats(S.projects, "cat"), v => {
  $("proj").innerHTML = S.projects.filter(p => v === "All" || p.cat === v).map(p => `<div class="card proj">
    <span class="pill">${esc(p.cat)} · ${esc(p.dates)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
    <div>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${p.pdf ? `<div class="row">${pdfBtn(p.pdf, p.title)}</div>` : ""}</div>`).join("");
});

/* ---------- footprint map ---------- */
(() => {
  const B = window.BD_MAP, F = S.footprint || [];
  if (!B || !F.length || !$("fpBD")) return;
  const NS = "http://www.w3.org/2000/svg";
  const TYPES = { study: ["Study sites", "#5e6f2c"], talk: ["Talks & conferences", "#c0532d"], work: ["Work & teaching", "#b8791a"] };
  const DK = { x0: 90.30, x1: 90.50, y0: 23.71, y1: 23.96 }, kd = Math.cos(23.8 * Math.PI / 180), W2 = 400, scD = W2 / ((DK.x1 - DK.x0) * kd), H2 = Math.round((DK.y1 - DK.y0) * scD);
  const pBD = (lon, lat) => [(lon - B.x0) * B.k * B.sc, (B.y1 - lat) * B.sc];
  const pDK = (lon, lat) => [(lon - DK.x0) * kd * scD, (DK.y1 - lat) * scD];
  const on = new Set(Object.keys(TYPES)); let cur = -1;
  const el = (tag, at, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt) e.textContent = txt; return e; };

  const bd = $("fpBD"), dk = $("fpDhaka");
  bd.setAttribute("viewBox", `0 0 ${B.W} ${B.H}`); dk.setAttribute("viewBox", `0 0 ${W2} ${H2}`);
  bd.append(el("path", { d: B.d, class: "fp-land" }));
  bd.append(el("text", { x: 250, y: 815, class: "fp-sea", "text-anchor": "middle" }, "Bay of Bengal"));
  const [bx0, by0] = pBD(DK.x0, DK.y1), [bx1, by1] = pBD(DK.x1, DK.y0);
  bd.append(el("rect", { x: bx0, y: by0, width: bx1 - bx0, height: by1 - by0, class: "fp-box" }));
  bd.append(el("text", { x: bx1 + 8, y: by0 + 12, class: "fp-boxlbl" }, "Dhaka ▸"));

  /* Dhaka close-up: grid, MRT Line 6, scale bar */
  for (let x = 0; x <= W2; x += 50) dk.append(el("line", { x1: x, y1: 0, x2: x, y2: H2, class: "fp-grid" }));
  for (let y = 0; y <= H2; y += 50) dk.append(el("line", { x1: 0, y1: y, x2: W2, y2: y, class: "fp-grid" }));
  const mrt = [[90.367, 23.869], [90.3655, 23.860], [90.3637, 23.846], [90.3644, 23.826], [90.3655, 23.819], [90.3686, 23.807], [90.372, 23.798], [90.3757, 23.7905], [90.380, 23.778], [90.3829, 23.766], [90.3873, 23.759], [90.393, 23.751], [90.3958, 23.7385], [90.396, 23.732], [90.4065, 23.730], [90.418, 23.7275]].map(c => pDK(...c));
  dk.append(el("polyline", { points: mrt.map(p => p.join(",")).join(" "), class: "fp-mrt" }));
  mrt.forEach(([x, y]) => dk.append(el("circle", { cx: x, cy: y, r: 3.2, class: "fp-stn" })));
  dk.append(el("text", { x: mrt[0][0] + 9, y: mrt[0][1] + 4, class: "fp-stnlbl" }, "Uttara North"));
  dk.append(el("text", { x: mrt[15][0] + 4, y: mrt[15][1] + 20, class: "fp-stnlbl" }, "Motijheel"));
  dk.append(el("text", { x: 16, y: 26, class: "fp-mrtlbl" }, "MRT Line 6"));
  const km = scD / 111.32 * 2;
  dk.append(el("line", { x1: 16, y1: H2 - 18, x2: 16 + km, y2: H2 - 18, class: "fp-scale" }));
  dk.append(el("text", { x: 16, y: H2 - 26, class: "fp-stnlbl" }, "2 km"));

  const pins = [];
  F.forEach((f, i) => {
    const svg = f.dhaka ? dk : bd, [x, y] = f.dhaka ? pDK(f.lon, f.lat) : pBD(f.lon, f.lat);
    const g = el("g", { class: `fp-pin t-${f.type}`, tabindex: 0, role: "button", "aria-label": `${f.name}: ${TYPES[f.type][0]}`, transform: `translate(${x.toFixed(1)},${y.toFixed(1)})` });
    g.append(el("circle", { r: 15, class: "halo" }), el("circle", { r: f.dhaka ? 7 : 9, class: "dot", fill: TYPES[f.type][1] }));
    const left = f.dhaka ? f.lon < 90.395 : f.lon > 91.5;
    g.append(el("text", { x: left ? -13 : 13, y: 4, "text-anchor": left ? "end" : "start", class: "fp-lbl" }, f.short || f.name.replace(/, .*/, "")));
    const pick = () => show(i);
    g.addEventListener("click", pick); g.addEventListener("mouseenter", pick);
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    svg.append(g); pins.push(g);
  });

  function show(i) {
    cur = i; pins.forEach((g, j) => g.classList.toggle("on", j === i));
    const f = F[i], [lbl, col] = TYPES[f.type];
    $("fpInfo").innerHTML = `<span class="fp-type" style="--c:${col}">${esc(lbl)}</span><h4>${esc(f.name)}</h4>
      <ul>${f.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="fp-nav"><button type="button" data-d="-1" aria-label="Previous place"><i class="fas fa-arrow-left"></i></button><span>${visible().indexOf(i) + 1} / ${visible().length}</span><button type="button" data-d="1" aria-label="Next place"><i class="fas fa-arrow-right"></i></button></div>`;
  }
  const visible = () => F.map((f, i) => i).filter(i => on.has(F[i].type));
  $("fpInfo").addEventListener("click", e => {
    const b = e.target.closest("button[data-d]"); if (!b) return;
    const v = visible(), k = v.indexOf(cur); show(v[(k + +b.dataset.d + v.length) % v.length]);
  });
  function intro() {
    cur = -1; pins.forEach(g => g.classList.remove("on"));
    const n = t => F.filter(f => f.type === t).length;
    $("fpInfo").innerHTML = `<span class="fp-type" style="--c:#2b1f18">Overview</span><h4>${F.length} places, one city at the centre</h4>
      <p>Most of the research is about how people move through Dhaka: on the metro, on foot, across highways and to university.</p>
      <ul class="fp-counts">${Object.entries(TYPES).map(([t, [l, c]]) => `<li><i style="background:${c}"></i>${n(t)} ${esc(l.toLowerCase())}</li>`).join("")}</ul>
      <button type="button" class="btn ghost small fp-start">Explore the places</button>`;
    $("fpInfo").querySelector(".fp-start").onclick = () => show(visible()[0]);
  }
  $("fpLegend").innerHTML = Object.entries(TYPES).map(([t, [l, c]]) => `<button type="button" class="on" data-t="${t}" aria-pressed="true"><i style="background:${c}"></i>${esc(l)}</button>`).join("");
  $("fpLegend").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const t = b.dataset.t; if (on.has(t) && on.size > 1) on.delete(t); else on.add(t);
    $("fpLegend").querySelectorAll("button").forEach(x => { const a = on.has(x.dataset.t); x.classList.toggle("on", a); x.setAttribute("aria-pressed", a); });
    pins.forEach((g, j) => g.classList.toggle("off", !on.has(F[j].type)));
    if (cur >= 0) on.has(F[cur].type) ? show(cur) : intro();
  });
  $("fpAbroad").innerHTML = (S.footprintAbroad || []).map(([w, t]) => `<li><b>${esc(w)}</b><span>${esc(t)}</span></li>`).join("");
  intro();
})();

/* ---------- news strip ---------- */
if (S.news && $("newsList")) {
  const today = new Date().toISOString().slice(0, 10);
  const up = S.news.filter(n => n.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = S.news.filter(n => n.date < today).sort((a, b) => b.date.localeCompare(a.date));
  $("newsList").innerHTML = [...up.map(n => [n, "up"]), ...past.map(n => [n, "past"])].map(([n, k]) =>
    `<a class="nitem ${k}" href="${esc(n.link || "#")}"><span class="nbadge">${k === "up" ? "Upcoming" : "Recent"}</span><b>${esc(n.label)}</b><span>${esc(n.text)}</span></a>`).join("");
}

/* ---------- teaching ---------- */
if (S.teaching && $("courses")) {
  const T = S.teaching;
  tabs($("courseTabs"), [{ v: "All", label: `All (${T.courses.length})` }, ...["Theory", "Lab"].map(k => ({ v: k, label: `${k} (${T.courses.filter(c => c.kind === k).length})` }))], v => {
    $("courses").innerHTML = T.courses.filter(c => v === "All" || c.kind === v).map(c => `<div class="course"><i class="${esc(c.icon)}"></i><b>${esc(c.name)}</b><span class="ck ${c.kind === "Lab" ? "lab" : ""}">${esc(c.kind)}</span></div>`).join("");
  });
  $("sup").innerHTML = T.supervision.map(x => `<li>${x.link ? `<a href="${esc(x.link)}">` : "<div>"}<b>${esc(x.title)}</b><span>${esc(x.text)}</span>${x.link ? "</a>" : "</div>"}</li>`).join("");
  $("theses").innerHTML = (T.theses || []).map(x => `<li><i class="fas fa-book-bookmark"></i><span>${esc(x)}</span></li>`).join("");
  if (T.quote) $("tquote").innerHTML = `<p>“${esc(T.quote.text)}”</p><cite>${esc(T.quote.by)}</cite>`;
}

/* ---------- experience & leadership ---------- */
tabs($("exp-tabs"), cats(S.experience, "cat"), v => {
  $("exp").innerHTML = S.experience.filter(x => v === "All" || x.cat === v).map(x => `<div class="ti${x.image ? " has-img" : ""}"><div class="ti-main">
    <div class="top">${x.logo ? `<span class="xlogo"><img src="${esc(x.logo)}" alt="${esc(x.org)} logo" loading="lazy"></span>` : ""}<h3>${esc(x.role)}</h3><span class="pill">${esc(x.dates)}</span></div>
    <p class="org">${esc(x.org)}</p>${x.meta ? `<p class="meta">${esc(x.meta)}</p>` : ""}<ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
    ${x.image ? `<button type="button" class="ti-img" data-img="${esc(x.image)}" data-t="${esc(x.role + ", " + x.org)}" aria-label="View photo"><img src="${esc(x.image)}" alt="${esc(x.role)}" loading="lazy"></button>` : ""}</div>`).join("");
});
$("lead").innerHTML = S.leadership.map(x => `<div class="ti">
  <div class="top"><h3>${esc(x.role)}</h3><span class="pill">${esc(x.dates)}</span></div>
  <p class="org">${esc(x.org)}</p>${x.text ? `<p>${esc(x.text)}</p>` : ""}</div>`).join("");

/* ---------- skills ---------- */
const LEVEL = ["", "Basic", "Intermediate", "Advanced"];
$("skill-groups").innerHTML = S.skills.map(g => `<div class="card skill"><h3>${esc(g.group)}</h3>
  ${g.items.map(([n, d, l]) => `<div class="chip sk"><span class="mono" aria-hidden="true">${esc(n.replace(/[^A-Za-z0-9]/g, "").slice(0, 2))}</span><div class="sk-txt"><b>${esc(n)}</b><span>${esc(d)}</span></div>
    ${l ? `<div class="lvl l${l}" title="${LEVEL[l]}"><i></i><i></i><i></i><em>${LEVEL[l]}</em></div>` : ""}</div>`).join("")}</div>`).join("");

/* ---------- endorsements ---------- */
(() => {
  const E = (S.endorsements || []).slice(), box = $("quote"); if (!E.length || !box) return;
  let i = 0, timer;
  function show(k) {
    i = (k + E.length) % E.length; const e = E[i];
    box.innerHTML = `<i class="fas fa-quote-left qmark" aria-hidden="true"></i>
      <blockquote>${esc(e.quote)}</blockquote>${e.extra ? `<p class="qextra">${esc(e.extra)}</p>` : ""}
      <figcaption><span class="av">${esc(e.initials || "")}</span><span><b>${esc(e.name)}</b><small>${esc(e.title)}</small><em>${esc(e.relation)}</em></span></figcaption>
      <div class="qnav"><span class="qcount">${String(i + 1).padStart(2, "0")} / ${String(E.length).padStart(2, "0")}</span>
      <div class="qdots">${E.map((x, j) => `<button type="button" data-j="${j}" class="${j === i ? "on" : ""}" aria-label="Endorsement ${j + 1}: ${esc(x.name)}"></button>`).join("")}</div>
      <button type="button" data-d="-1" aria-label="Previous endorsement"><i class="fas fa-arrow-left"></i></button><button type="button" data-d="1" aria-label="Next endorsement"><i class="fas fa-arrow-right"></i></button></div>
      <p class="qsrc">${e.web ? `Submitted through this website${e.date ? " · " + esc(e.date) : ""}` : esc(e.src || "Excerpt from a letter of recommendation")}</p>`;
  }
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 11000); };
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    show(b.dataset.j != null ? +b.dataset.j : i + +b.dataset.d); auto();
  });
  box.addEventListener("mouseenter", () => clearInterval(timer)); box.addEventListener("mouseleave", auto);
  swipe(box, d => { show(i + d); auto(); });
  show(0); auto();

  /* approved endorsements from the Google Sheet, shown first */
  if (S.endorseSheet) fetch(S.endorseSheet).then(r => r.json()).then(rows => {
    if (!Array.isArray(rows) || !rows.length) return;
    const ini = n => String(n).replace(/\b(Prof|Dr|Engr|Md|Mr|Ms|Mrs)\.?\s+/gi, "").trim().split(/\s+/).map(w => w[0] || "").join("").slice(0, 2).toUpperCase();
    const web = rows.filter(r => r && r.name && r.text).slice(0, 12).map(r => ({
      web: true, name: String(r.name), initials: ini(r.name), title: String(r.position || ""), quote: String(r.text),
      relation: [r.relationship, r.project].filter(Boolean).map(String).join(" · "),
      date: r.date ? new Date(r.date).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : ""
    }));
    E.unshift(...web); show(0); auto();
  }).catch(() => {});
})();

/* ---------- contact: start a conversation ---------- */
$("contact-list").innerHTML = S.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${icon(l.icon)}<span>${esc(l.label)}</span></a></li>`).join("");
$("mailLink").href = "mailto:" + S.email; $("mailLink").textContent = S.email;
$("copyMail").addEventListener("click", async () => {
  const b = $("copyMail");
  try { await navigator.clipboard.writeText(S.email); b.innerHTML = '<i class="fas fa-check"></i> Copied'; }
  catch { b.innerHTML = "Select and copy the address above"; }
  setTimeout(() => b.innerHTML = '<i class="fas fa-copy"></i> Copy address', 2200);
});
(() => {
  const INTENTS = [
    { k: "Research collaboration", ic: "fa-diagram-project", d: "Co-author a paper or build a study together", subj: "Research collaboration", hint: "Share the research question, the data or method you have in mind, and a rough timeline.", ph: "I'm working on… and I think your work on Bayesian networks / gendered mobility could help with…" },
    { k: "Supervision & mentoring", ic: "fa-user-graduate", d: "Thesis, project or research guidance", subj: "Supervision or mentoring request", hint: "Tell me your programme, your topic idea and what kind of guidance you are looking for.", ph: "I'm a student at… and I'd like guidance on…" },
    { k: "Talks, reviews & judging", ic: "fa-microphone-lines", d: "Invite me to speak, review or judge", subj: "Invitation", hint: "Include the event, the date, the format and what you would like me to do.", ph: "We are organising… on… and would like to invite you to…" },
    { k: "Something else", ic: "fa-mug-hot", d: "Questions, ideas or just hello", subj: "", hint: "Anything goes. I read every message.", ph: "Hi Kashfi, …" }
  ];
  const TOPICS = ["Bayesian Belief Networks", "Gendered mobility", "Active transport", "Metro & public transit", "Pedestrian safety", "Computer vision (YOLO)", "Travel behaviour surveys", "Flood risk & GIS"];
  const picked = new Set(); let cur = -1;
  $("intents").innerHTML = INTENTS.map((x, i) => `<button type="button" role="radio" aria-checked="false" data-i="${i}"><i class="fas ${x.ic}"></i><b>${esc(x.k)}</b><span>${esc(x.d)}</span></button>`).join("");
  $("topics").innerHTML = TOPICS.map(t => `<button type="button" aria-pressed="false" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  const subj = $("fSubject"); let subjTouched = false;
  subj.addEventListener("input", () => subjTouched = true);
  function setIntent(i) {
    cur = i; const x = INTENTS[i];
    $("intents").querySelectorAll("button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-checked", j === i); });
    $("formTitle").textContent = x.k === "Something else" ? "Say hello" : x.k;
    $("formHint").textContent = x.hint; $("fMsg").placeholder = x.ph; $("fReason").value = x.k;
    if (!subjTouched) subj.value = x.subj + (x.subj && picked.size ? ": " + [...picked].join(", ") : "");
  }
  $("intents").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setIntent(+b.dataset.i); });
  $("topics").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const t = b.dataset.t;
    picked.has(t) ? picked.delete(t) : picked.add(t);
    b.classList.toggle("on", picked.has(t)); b.setAttribute("aria-pressed", picked.has(t));
    $("fTopics").value = [...picked].join(", ");
    if (cur >= 0) setIntent(cur);
  });
  $("fMsg").addEventListener("input", () => $("fCount").textContent = `${$("fMsg").value.length} / 2000`);
  $("contactForm").addEventListener("reset", () => setTimeout(() => { $("fCount").textContent = "0 / 2000"; subjTouched = false; picked.clear(); $("topics").querySelectorAll("button").forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); }); }));
  setIntent(3);

  /* live Dhaka clock */
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit", hour12: true, weekday: "long" });
  function tick() {
    const now = new Date(), parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
    const dh = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" })), h = dh.getHours();
    const diff = Math.round((dh - new Date(now.toLocaleString("en-US"))) / 36e5);
    const awake = h >= 8 && h < 22;
    $("clock").innerHTML = `<small>Right now in Dhaka</small><b>${parts.hour}:${parts.minute} ${(parts.dayPeriod || "").toUpperCase()}</b>
      <span>${parts.weekday}${diff ? ` · ${Math.abs(diff)} h ${diff > 0 ? "ahead of" : "behind"} you` : " · same time as you"}</span>
      <em class="${awake ? "on" : ""}"><i></i>${awake ? "Daytime in Dhaka, I usually reply within a day or two" : "Night in Dhaka, I'll reply in the morning"}</em>`;
  }
  tick(); setInterval(tick, 30000);
})();

/* ---------- forms (sent to your email via FormSubmit) ---------- */
document.querySelectorAll("form[data-type]").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = f.querySelector(".form-msg"), btn = f.querySelector("button");
  const type = f.dataset.type, data = Object.fromEntries(new FormData(f));
  btn.disabled = true; msg.className = "form-msg"; msg.textContent = "Sending…";
  try {
    if (data._honey) throw 0;
    const toSheet = type === "Endorsement" && S.endorseSheet
      ? fetch(S.endorseSheet, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) }).then(() => true, () => false) : Promise.resolve(false);
    const r = await fetch(S.formEndpoint, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: type === "Contact" ? `Website message: ${data.Subject || "(no subject)"}` : type === "Endorsement" ? `New endorsement from ${data.Name}` : `New ${type} recommendation!`, Type: type, ...data })
    });
    const saved = await toSheet;
    if (!r.ok && !saved) throw 0;
    msg.className = "form-msg ok";
    msg.textContent = type === "Endorsement" ? "Thank you! Your recommendation will appear here once Kashfi approves it." : "Thank you! It's on its way to Kashfi.";
    f.reset();
  } catch {
    msg.className = "form-msg err"; msg.textContent = `Couldn't send right now. Please email ${S.email} instead.`;
  } finally { btn.disabled = false; }
}));

/* ---------- nav, counters, reveal ---------- */
const bar = $("progress"), top = $("to-top");
addEventListener("scroll", () => {
  const h = document.documentElement, k = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  bar.style.width = (k * 100) + "%";
  top.classList.toggle("show", h.scrollTop > 700);
  $("top-bar").classList.toggle("scrolled", h.scrollTop > 20);
}, { passive: true });
$("menu-btn").addEventListener("click", () => $("nav").classList.toggle("open"));
$("nav").addEventListener("click", e => { if (e.target.tagName === "A") $("nav").classList.remove("open"); });

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const countUp = el => {
  const to = +el.dataset.to, suf = el.dataset.suf, t0 = performance.now();
  const step = now => { const k = Math.min((now - t0) / 1500, 1); el.textContent = Math.round(to * (1 - (1 - k) ** 3)) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
if ("IntersectionObserver" in window && !reduce) {
  document.querySelectorAll(".sec-head, .card, .pub, .ti, .stat, .about, .featured, .poster").forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll?.("[data-to]").forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  // re-observe items drawn later by filter tabs
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.matches(".card,.pub,.ti")) n.classList.add("reveal", "in"); })))
    .observe(document.querySelector("main"), { childList: true, subtree: true });
}
const navLinks = [...document.querySelectorAll("#nav a")];
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

/* ---------- English / Bangla switch ---------- */
(function lang() {
  const btn = $("langBtn"); if (!btn) return;
  const els = () => document.querySelectorAll("[data-bn]");
  function set(l) {
    document.documentElement.lang = l;
    els().forEach(el => {
      if (!el.dataset.bn) return;
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = l === "bn" ? el.dataset.bn : el.dataset.en;
    });
    btn.classList.toggle("is-bn", l === "bn");
    btn.setAttribute("aria-pressed", l === "bn");
    try { localStorage.setItem("lang", l); } catch (e) {}
    document.dispatchEvent(new Event("langchange"));
  }
  btn.addEventListener("click", () => set(document.documentElement.lang === "bn" ? "en" : "bn"));
  let saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "bn" || /[?&]lang=bn/.test(location.search)) set("bn");
})();
}
