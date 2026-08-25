/* ============================================================================
   Kestrel — générateur de site statique. Node >= 18, aucune dépendance.
   node build.mjs   →   dist/
   ========================================================================== */

import { mkdir, writeFile, copyFile, readdir, rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { flagships } from "./data/flagships.mjs";
import { catalogue, categories } from "./data/catalogue.mjs";
import { atelier } from "./data/atelier.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "docs");
const langs = JSON.parse(await readFile(path.join(ROOT, "data/languages.json"), "utf8"));

const SITE = {
  name: "Kestrel",
  tagline: "Atelier logiciel",
  url: "https://hfioafio.github.io/kestrel/",
  github: "https://github.com/hfioafio",
  desc:
    "Cinquante-deux logiciels écrits pour rester sur la machine : applications macOS natives, " +
    "extensions de navigateur, applications iOS, outils web et un modèle de langage construit de zéro."
};

/* ── Utilitaires ─────────────────────────────────────────────────────── */

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LANG_SKIP = new Set(["Makefile", "Dockerfile", "Liquid", "Shell"]);

function topLang(repo) {
  const l = langs[repo];
  if (!l) return null;
  const e = Object.entries(l).filter(([k]) => !LANG_SKIP.has(k)).sort((a, b) => b[1] - a[1]);
  return e.length ? e[0][0] : Object.keys(l)[0];
}
function sizeOf(repo) {
  const l = langs[repo];
  if (!l) return null;
  const total = Object.entries(l).reduce((n, [k, v]) => n + (k === "Makefile" ? 0 : v), 0);
  if (!total) return null;
  return total >= 1e6 ? (total / 1e6).toFixed(1).replace(".", ",") + " Mo" : Math.round(total / 1e3) + " ko";
}

/* Chiffres de tête, calculés — jamais saisis à la main. */
const live = catalogue.filter((p) => !p.hidden);
const totalBytes = live.reduce((n, p) => {
  const l = langs[p.repo];
  if (!l) return n;
  return n + Object.entries(l).reduce((m, [k, v]) => m + (k === "Makefile" ? 0 : v), 0);
}, 0);
const STATS = {
  projects: live.length,
  mo: (totalBytes / 1e6).toFixed(1).replace(".", ","),
  mac: live.filter((p) => p.cat === "mac").length,
  ext: live.filter((p) => p.cat === "ext").length,
  ios: live.filter((p) => p.cat === "ios").length
};

/* ── Fragments partagés ──────────────────────────────────────────────── */

function head({ title, desc, rel, og }) {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a0a0c">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE.url}og.png">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${rel}assets/icons/nova.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${rel}style.css">
<noscript><style>.rv{opacity:1;transform:none}</style></noscript>
</head>
<body>`;
}

function nav(rel, here) {
  const item = (href, label, cls = "") =>
    `<a href="${href}"${cls ? ` class="${cls}"` : ""}>${label}</a>`;
  return `
<header class="nav">
  <div class="wrap nav__in">
    <a class="wordmark" href="${rel}index.html" aria-label="Kestrel — accueil">
      <b>Kestrel</b><span>Atelier</span>
    </a>
    <nav class="nav__links">
      ${item(rel + "index.html#les-six", "Les six", "hide-sm")}
      ${item(rel + "index.html#catalogue", "Catalogue")}
      ${item(rel + "atelier/index.html", "Atelier", "hide-sm")}
      ${item(SITE.github, "GitHub", "is-gold")}
    </nav>
  </div>
</header>`;
}

function foot(rel) {
  const col = (title, items) =>
    `<div><h4>${title}</h4><ul>${items
      .map(([h, l]) => `<li><a href="${h}">${l}</a></li>`)
      .join("")}</ul></div>`;
  return `
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div class="foot__brand">
        <a class="wordmark" href="${rel}index.html"><b>Kestrel</b><span>Atelier</span></a>
        <p class="small" style="margin:1.1rem 0 0;max-width:34ch">
          Applications macOS et extensions de navigateur. Local d’abord, sans pistage.
        </p>
      </div>
      ${col("Les six", flagships.map((f) => [`${rel}p/${f.slug}/index.html`, f.name]))}
      ${col("Ailleurs", [
        [SITE.github, "GitHub"],
        ["https://hfioafio.github.io/Aria-Downloads/", "Télécharger Aria"],
        ["https://hfioafio.github.io/", "Outilo"],
        [`${rel}atelier/index.html`, "L’atelier"],
        [`${rel}index.html#catalogue`, "Tout le catalogue"]
      ])}
    </div>
    <div class="foot__bottom">
      <p>© ${new Date().getFullYear()} Kestrel. Code source privé sauf mention contraire.</p>
      <p>Écrit à la main. Aucun script d’analyse sur cette page.</p>
    </div>
  </div>
</footer>`;
}

const tail = (rel) => `<script src="${rel}app.js" defer></script>
</body>
</html>`;

/* ── Page d’accueil ──────────────────────────────────────────────────── */

function dock() {
  return flagships
    .map(
      (f, i) => `
      <a class="dock__item rv" data-delay="${60 + i * 55}" href="p/${f.slug}/index.html">
        <span class="plate plate--dock ${f.plate === "light" ? "plate--light" : ""}" style="--tint:${f.accent}45">
          <img src="assets/icons/${f.slug}.png" alt="" width="96" height="96" loading="lazy" decoding="async">
        </span>
        <span class="dock__label"><b>${f.name}</b><span>${esc(f.kicker)}</span></span>
      </a>`
    )
    .join("");
}

function pieces() {
  return flagships
    .map((f, i) => {
      const n = String(i + 1).padStart(2, "0");
      const proof = f.proof
        .map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`)
        .join("");
      const tags = [f.platform, f.stack]
        .join(" · ")
        .split(" · ")
        .map((t) => `<span class="tag">${esc(t)}</span>`)
        .join("");
      const dl = f.download
        ? `<a class="btn btn--solid" href="${f.download}">Télécharger <span class="btn__arrow">↓</span></a>`
        : "";
      const avail = f.availability ? `<p class="avail">${esc(f.availability)}</p>` : "";
      return `
    <article class="piece" id="${f.slug}">
      <div class="piece__grid">
        <div class="piece__aside rv">
          <div class="plate ${f.plate === "light" ? "plate--light" : ""}" style="--tint:${f.accent}40">
            <img src="assets/icons/${f.slug}.png" alt="Icône de ${esc(f.name)}" width="140" height="140" loading="lazy" decoding="async">
          </div>
          <div>
            <p class="piece__index">${n} — ${esc(f.version)}</p>
            <h3 class="piece__name">${esc(f.name)}</h3>
            <p class="piece__kicker">${esc(f.kicker)}</p>
          </div>
          <div class="tagset">${tags}</div>
        </div>
        <div class="rv" data-delay="90">
          <p class="piece__claim">${esc(f.claim)}</p>
          <p class="piece__lede">${esc(f.lede)}</p>
          <div class="proof">${proof}</div>
          <div class="piece__links">
            <a class="btn" href="p/${f.slug}/index.html">La fiche complète <span class="btn__arrow">→</span></a>
            ${dl}
          </div>
          ${avail}
        </div>
      </div>
    </article>`;
    })
    .join("");
}

function cards() {
  const order = ["mac", "ext", "ai", "ios", "web"];
  return live
    .slice()
    .sort((a, b) => {
      if (!!b.star - !!a.star) return !!b.star - !!a.star;
      const d = order.indexOf(a.cat) - order.indexOf(b.cat);
      return d || a.name.localeCompare(b.name, "fr");
    })
    .map((p) => {
      const href = p.star ? `p/${p.star}/index.html` : p.url;
      const lang = topLang(p.repo);
      const size = sizeOf(p.repo);
      const tagName = href ? "a" : "div";
      const attrs = href ? ` href="${href}"` : "";
      return `
      <${tagName} class="card${href ? "" : " card--static"}" data-cat="${p.cat}"${attrs}>
        <span class="card__top">
          <span class="card__name">${esc(p.name)}</span>
          ${p.star ? `<span class="card__star">Phare</span>` : ""}
        </span>
        <span class="card__tag">${esc(p.tag)}</span>
        <span class="card__foot">
          <span class="card__lang">${lang ? esc(lang) : esc(categories[p.cat].short)}</span>
          ${size ? `<span class="card__size">${esc(size)}</span>` : ""}
        </span>
      </${tagName}>`;
    })
    .join("");
}

function homePage() {
  const rel = "";
  const filterBtns = [["all", "Tout"]]
    .concat(["mac", "ext", "ai", "ios", "web"].map((k) => [k, categories[k].label]))
    .map(
      ([k, l], i) =>
        `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`
    )
    .join("");

  const creed = [
    [
      "Rien ne sort sans une raison",
      "La règle par défaut est locale. Quand une fonction a besoin du réseau — un modèle de transcription distant, une carte, une recherche web — c’est une décision explicite, annoncée, et presque toujours facultative. Nova a refusé la conversion de devises pour cette seule raison : ç’aurait été son premier appel à un serveur."
    ],
    [
      "Pas de métriques inventées",
      "AegisGuard n’affiche ni RAM économisée, ni bande passante préservée : ces chiffres sont les plus vendeurs et les moins vérifiables d’un bloqueur. Aster écrit dans son propre README qu’il est « authentique mais minuscule ». Ce qui n’est pas mesuré n’est pas affiché."
    ],
    [
      "La dépendance qu’on n’ajoute pas",
      "Nova et Vigil sont écrits en Swift pur, sans une seule bibliothèque tierce. Ce n’est pas une coquetterie : un lanceur qui embarque un runtime JavaScript perd exactement ce sur quoi il prétend concurrencer les autres."
    ],
    [
      "Vérifié, ou dit comme tel",
      "Un test qui passe n’est pas une preuve. Les seuils de la Sentinelle de Vigil sont validés sur dix scénarios construits, dont les quatre faux positifs classiques. Le coût du modèle embarqué de Nova a été mesuré en compilant deux binaires, l’un avec le framework et l’autre sans. Ce qui n’a pas été vérifié est écrit comme non vérifié."
    ]
  ]
    .map(
      ([t, p], i) => `
      <div class="creed__item rv" data-delay="${i * 70}">
        <h3>${esc(t)}</h3>
        <p>${esc(p)}</p>
      </div>`
    )
    .join("");

  return `${head({
    title: "Kestrel — logiciels macOS, iOS et navigateur, local d’abord",
    desc: SITE.desc,
    rel
  })}
${nav(rel, "home")}

<main>
  <section class="hero">
    <div class="hero__glow" aria-hidden="true"></div>
    <div class="wrap hero__in">
      <div class="hero__head">
        <p class="eyebrow rv">Kestrel — atelier logiciel</p>
        <h1 class="display rv" data-delay="80">Le logiciel qui <em>reste</em> chez vous.</h1>
        <div class="hero__meta rv" data-delay="160">
          <p class="lede">
            ${STATS.projects} projets : ${STATS.mac} applications macOS natives,
            ${STATS.ext} extensions de navigateur, ${STATS.ios} applications iOS,
            des outils web — et un modèle de langage écrit de zéro.
            Local d’abord, sans pistage, sans compte à créer.
          </p>
          <div class="hero__actions">
            <a class="btn btn--solid" href="#les-six">Les six <span class="btn__arrow">→</span></a>
            <a class="btn" href="https://hfioafio.github.io/Aria-Downloads/">Télécharger Aria</a>
          </div>
        </div>
      </div>
    </div>
    <div class="dock">
      <div class="wrap"><div class="dock__in">${dock()}</div></div>
    </div>
  </section>

  <section class="figures">
    <div class="wrap">
      <div class="figures__grid">
        <div class="figure rv"><b>${STATS.projects}</b><span>dépôts avec du code, tous écrits ici</span></div>
        <div class="figure rv" data-delay="70"><b>${STATS.mo}<i>Mo</i></b><span>de code source, Swift en tête</span></div>
        <div class="figure rv" data-delay="140"><b>4</b><span>plateformes : macOS, iOS, Chrome, le web</span></div>
        <div class="figure rv" data-delay="210"><b>0</b><span>dépendance tierce dans Nova et dans Vigil</span></div>
      </div>
    </div>
  </section>

  <section class="work" id="les-six">
    <div class="wrap">
      <div class="work__head">
        <div class="rv">
          <p class="eyebrow">Sélection</p>
          <h2 class="section-title" style="margin-top:.6rem">Les six<br>qui comptent.</h2>
        </div>
        <p class="lede rv" data-delay="80" style="max-width:38ch">
          Les projets les plus aboutis, ceux qui tournent tous les jours sur la machine
          où ils ont été écrits. Chacun a sa fiche détaillée.
        </p>
      </div>
      ${pieces()}
    </div>
  </section>

  <section class="cat" id="catalogue">
    <div class="wrap">
      <div class="work__head">
        <div class="rv">
          <p class="eyebrow">Catalogue</p>
          <h2 class="section-title" style="margin-top:.6rem">Tout le reste.</h2>
        </div>
        <p class="lede rv" data-delay="80" style="max-width:38ch">
          <span data-count>${STATS.projects}</span> projets, du bloqueur de publicités
          à la carte des points relais. Filtrez par plateforme.
        </p>
      </div>
      <div class="filters rv" data-filters>${filterBtns}</div>
      <div class="grid rv" data-delay="60">${cards()}</div>
    </div>
  </section>

  <section class="creed" id="principes">
    <div class="wrap">
      <p class="eyebrow rv">Principes</p>
      <h2 class="section-title rv" data-delay="60" style="margin-top:.7rem;max-width:16ch">
        Quatre règles, tenues sur cinquante projets.
      </h2>
      <div class="creed__grid">${creed}</div>
    </div>
  </section>
</main>

${foot(rel)}
${tail(rel)}`;
}

/* ── Pages produit ───────────────────────────────────────────────────── */

function productPage(f, i) {
  const rel = "../../";
  const next = flagships[(i + 1) % flagships.length];
  const chapters = f.body
    .map(
      (c, k) => `
    <article class="chapter rv">
      <p class="chapter__no">${String(k + 1).padStart(2, "0")}</p>
      <div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
      </div>
    </article>`
    )
    .join("");

  const specs = f.specs
    .map(([k, v]) => `<div class="spec__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");

  const proof = f.proof.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("");

  const links = [
    f.download ? [`${f.download}`, "Télécharger", true] : null,
    f.releases ? [`${f.releases}`, "Toutes les versions", false] : null
  ].filter(Boolean);

  return `${head({
    title: `${f.name} — ${f.kicker} | Kestrel`,
    desc: f.lede,
    rel
  })}
${nav(rel, f.slug)}

<main>
  <section class="phero">
    <div class="phero__glow" aria-hidden="true"
         style="background:radial-gradient(ellipse 46% 52% at 50% 50%, ${f.accent}22, transparent 68%)"></div>
    <div class="wrap">
      <a class="backlink rv" href="${rel}index.html#les-six">← Les six</a>
      <div class="phero__top rv" data-delay="60" style="margin-top:1.6rem">
        <div class="plate ${f.plate === "light" ? "plate--light" : ""}" style="--tint:${f.accent}55">
          <img src="${rel}assets/icons/${f.slug}.png" alt="Icône de ${esc(f.name)}" width="140" height="140">
        </div>
        <div>
          <p class="phero__kicker">${esc(f.kicker)}</p>
          <h1 class="phero__title">${esc(f.name)}</h1>
        </div>
      </div>
      <div class="rv" data-delay="120" style="max-width:70ch">
        <p class="phero__claim">${esc(f.claim)}</p>
        <p class="lede" style="max-width:62ch">${esc(f.lede)}</p>
      </div>
      <div class="rv" data-delay="180" style="margin-top:clamp(26px,3.4vw,40px)">
        <div class="proof" style="max-width:760px">${proof}</div>
        <div class="piece__links">
          ${links
            .map(
              ([h, l, solid]) =>
                `<a class="btn ${solid ? "btn--solid" : ""}" href="${h}">${l} <span class="btn__arrow">${
                  solid ? "↓" : "→"
                }</span></a>`
            )
            .join("")}
        </div>
        ${f.availability ? `<p class="avail">${esc(f.availability)}</p>` : ""}
      </div>
    </div>
  </section>

  <section class="chapters">
    <div class="wrap">${chapters}</div>
  </section>

  <section class="spec">
    <div class="wrap">
      <p class="eyebrow rv">Fiche technique</p>
      <h2 class="section-title rv" data-delay="60" style="margin:.7rem 0 clamp(24px,3vw,36px)">
        ${esc(f.name)}, en détail.
      </h2>
      <dl class="spec__table rv" data-delay="100" style="margin:0">${specs}</dl>
    </div>
  </section>

  <section class="pnext">
    <div class="wrap pnext__row">
      <div>
        <p class="mono">Projet suivant</p>
        <p class="section-title" style="margin-top:.3rem">${esc(next.name)}</p>
      </div>
      <a class="btn" href="${rel}p/${next.slug}/index.html">${esc(next.kicker)} <span class="btn__arrow">→</span></a>
    </div>
  </section>
</main>

${foot(rel)}
${tail(rel)}`;
}


/* ── Page « Atelier » ────────────────────────────────────────────────── */

function atelierPage() {
  const rel = "../";
  const sections = atelier.sections
    .map(
      (c) => `
    <article class="chapter rv">
      <p class="chapter__no">${c.no}</p>
      <div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
      </div>
    </article>`
    )
    .join("");

  const nums = atelier.numbers
    .map(
      ([a, b], i) =>
        `<div class="figure rv" data-delay="${i * 70}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`
    )
    .join("");

  return `${head({
    title: "L’atelier — la méthode | Kestrel",
    desc: atelier.lede,
    rel
  })}
${nav(rel, "atelier")}

<main>
  <section class="phero">
    <div class="phero__glow" aria-hidden="true"
         style="background:radial-gradient(ellipse 46% 52% at 50% 50%, rgba(198,166,100,.16), transparent 68%)"></div>
    <div class="wrap">
      <a class="backlink rv" href="${rel}index.html">← Accueil</a>
      <p class="phero__kicker rv" data-delay="60" style="margin-top:1.8rem">La méthode</p>
      <h1 class="phero__title rv" data-delay="80">${esc(atelier.title)}</h1>
      <div class="rv" data-delay="140" style="margin-top:clamp(20px,2.6vw,32px)">
        <p class="phero__claim">${esc(atelier.claim)}</p>
        <p class="lede" style="max-width:64ch">${esc(atelier.lede)}</p>
      </div>
    </div>
  </section>

  <section class="figures" style="padding-top:0">
    <div class="wrap"><div class="figures__grid">${nums}</div></div>
  </section>

  <section class="chapters">
    <div class="wrap">${sections}</div>
  </section>

  <section class="pnext">
    <div class="wrap pnext__row">
      <div>
        <p class="mono">Et maintenant</p>
        <p class="section-title" style="margin-top:.3rem">Les logiciels.</p>
      </div>
      <a class="btn" href="${rel}index.html#les-six">Voir les six <span class="btn__arrow">→</span></a>
    </div>
  </section>
</main>

${foot(rel)}
${tail(rel)}`;
}

/* ── Écriture ────────────────────────────────────────────────────────── */

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0a0a0c"/>
  <path d="M20 14v36M20 33l20-19M26 30l16 20" stroke="#c6a664" stroke-width="5.5"
        stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;

async function copyDir(from, to) {
  await mkdir(to, { recursive: true });
  for (const e of await readdir(from, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const s = path.join(from, e.name), d = path.join(to, e.name);
    e.isDirectory() ? await copyDir(s, d) : await copyFile(s, d);
  }
}

if (existsSync(OUT)) await rm(OUT, { recursive: true });
await mkdir(OUT, { recursive: true });

await writeFile(path.join(OUT, "index.html"), homePage());
await mkdir(path.join(OUT, "atelier"), { recursive: true });
await writeFile(path.join(OUT, "atelier", "index.html"), atelierPage());
for (const [i, f] of flagships.entries()) {
  const dir = path.join(OUT, "p", f.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), productPage(f, i));
}

await copyFile(path.join(ROOT, "src/style.css"), path.join(OUT, "style.css"));
await copyFile(path.join(ROOT, "src/app.js"), path.join(OUT, "app.js"));
await writeFile(path.join(OUT, "favicon.svg"), FAVICON);
await writeFile(path.join(OUT, ".nojekyll"), "");
await copyDir(path.join(ROOT, "assets"), path.join(OUT, "assets"));
if (existsSync(path.join(ROOT, "assets/og.png"))) {
  await copyFile(path.join(ROOT, "assets/og.png"), path.join(OUT, "og.png"));
}

// robots + sitemap
const pages = ["", "atelier/", ...flagships.map((f) => `p/${f.slug}/`)];
await writeFile(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join("\n")}
</urlset>\n`
);
await writeFile(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}sitemap.xml\n`);

console.log(`✓ docs/ — ${2 + flagships.length} pages, ${STATS.projects} projets, ${STATS.mo} Mo de code indexé`);
