// Renders content/pages.json into <route>/index.html (+ 404.html), using index.html as the shell
// (head, sprite, header, footer, quote dialog), so every page shares one header, footer and form.
// Run: node build.mjs   (optional: SITE_URL=https://example.com node build.mjs for canonical/og:url/JSON-LD)
// Before each commit, .githooks/pre-commit reruns this and checks links (turn on once: git config core.hooksPath .githooks).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const root = new URL('.', import.meta.url);
const read = f => readFileSync(new URL(f, root), 'utf8');
const P = JSON.parse(read('content/pages.json'));
const ICONS = JSON.parse(read('content/icons.json'));
const SLOTS = JSON.parse(read('content/images.json')).slots;
const SITE = (process.env.SITE_URL || '').replace(/\/$/, '');
const shell = read('index.html');

// ---------- shell parts ----------
const cut = (a, b) => { const i = shell.indexOf(a), j = shell.indexOf(b, i); if (i < 0 || j < 0) throw new Error(`shell marker missing: ${a} … ${b}`); return [i, j]; };
const [hEnd] = cut('</head>', '<body>');
const [mStart] = cut('<main id="main">', '</main>');
const mEnd = shell.indexOf('</main>') + '</main>'.length;
const HEAD = shell.slice(0, hEnd), PRE = shell.slice(hEnd, mStart), POST = shell.slice(mEnd);
const KNOB = shell.match(/<span class="bp-knob" aria-hidden="true">[\s\S]*?<\/i><\/span>/)?.[0];
const FOOT_CTA = /(<div class="ft-cta">\s*<div>\s*)<h2>[\s\S]*?<\/h2>\s*<button type="button" class="btn-pill" data-quote="GENERAL">Get a Quote<\/button>/;
if (!KNOB || !FOOT_CTA.test(POST)) throw new Error('shell changed: primary-button knob or footer CTA not found');

// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const live = arr => (arr || []).filter(x => x?.status !== 'BLOCKED');
const pad = n => String(n).padStart(2, '0');
const QUOTE_ICON = { PRODUCT_QUOTE: 'i-quote', SITE_ASSESSMENT: 'i-pin', FLEET: 'i-arrow', PARTNERSHIP: 'i-arrow', GENERAL: 'i-call' };
const SEG_OF_ICON = { office: 'commercial', mall: 'commercial', hotel: 'commercial', depot: 'fleets', plug: 'public', highway: 'highway', site: 'industrial' };
const STANDARD_PROTECTIONS = ['Under-voltage', 'Over-voltage', 'Over-current', 'Short circuit', 'Residual current', 'Surge', 'Over-temperature', 'Insulation fault', 'Emergency stop'];
const products = live(P.products);
const bySlug = Object.fromEntries(products.map(p => [p.slug, p]));
let usedIcons, footCta;

const icon = name => { if (!name) return ''; usedIcons.add(name); return `<svg class="ico" aria-hidden="true"><use href="#u-${esc(name)}"/></svg>`; };
const abs = path => SITE + path;

// image slot: the generated file once approved (and present), otherwise the fallback
function pic(slot, image, alt) {
  const s = SLOTS[slot];
  if (s?.approved && existsSync(new URL('.' + s.file, root))) return { src: s.file, alt: s.alt };
  return { src: image || s?.fallback, alt: image ? alt : (s?.alt ?? alt) };
}
// intrinsic size of a local webp (VP8X header, i.e. our alpha cut-outs) for width/height attributes; '' if unknown
const img = (p, extra = '') => p.src ? `<img src="${esc(p.src)}" alt="${esc(p.alt)}" ${extra || 'loading="lazy" decoding="async"'}>` : '';

// one CTA object -> button or link. type = opens the quote dialog; href = navigates
function btn(c, { dark = false, small = false, large = false } = {}) {
  if (!c) return '';
  const data = c.type ? ` data-quote="${esc(c.type)}"${c.product ? ` data-product="${esc(c.product)}"` : ''}${c.partner ? ` data-partner="${esc(c.partner)}"` : ''}` : '';
  const sm = small ? ' btn-sm' : large ? ' btn-lg' : '';
  if (c.type && !c.ghost) return `<button type="button" class="btn btn-primary${sm}"${data}>${KNOB.replace(/#i-[a-z]+/, '#' + (QUOTE_ICON[c.type] || 'i-arrow'))}<span class="bp-label">${esc(c.label)}</span></button>`;
  const cls = `btn ${dark ? 'btn-glass' : 'btn-ghost'}${sm}`;
  return c.type ? `<button type="button" class="${cls}"${data}>${esc(c.label)}</button>` : `<a class="${cls}" href="${esc(c.href)}">${esc(c.label)} <em>→</em></a>`;
}
const ctaRow = (list, o) => list?.length ? `<div class="cta-row">${list.map(c => btn(c, o)).join('')}</div>` : '';

const h2 = s => `<h2>${esc(s.title)}</h2>`; // one plain heading per section: no eyebrows, no two-tone split (owner call)
const head = (s, cta, dark) => `<div class="head-row"><div class="head-copy">${h2(s)}${s.intro ? `<p class="head-note">${esc(s.intro)}</p>` : ''}</div>${btn(cta, { dark })}</div>`;
const section = (s, inner, extra = '') => {
  const tone = s.tone === 'dark' ? ' dark' : s.tone === 'soft' ? ' soft' : '';
  return `<section class="block${tone}${extra}"${s.id ? ` id="${esc(s.id)}"` : ''}>\n  <div class="wrap">\n${inner}\n  </div>\n</section>`;
};
// image-free product visual (owner removed the brochure cut-outs): a bar whose height is the model's top kW against the range's top
const KW_TOP = 480;
const topKw = t => Math.max(...String(t).match(/\d+/g).map(Number));
const kwBar = t => `<span class="kwbar" aria-hidden="true" style="--h:${(topKw(t) / KW_TOP).toFixed(3)}"></span>`;
console.assert(topKw('60 / 120') === 120 && topKw('480 kW') === 480, 'topKw');
const lines = t => esc(t).split(/(?<=[.,]) +/).map(l => `<span class="ln"><span>${l}</span></span>`).join('');

// product numbers come from data: "7.4 kW","22 kW" -> 7.4–22
// only "… kW" entries count, so "1–2 guns" is skipped
const kw = p => { const n = p.power.filter(x => /kW/.test(x)).flatMap(x => (x.match(/[\d.]+/g) || []).map(Number)); return n.length ? (Math.min(...n) === Math.max(...n) ? `${Math.min(...n)}` : `${Math.min(...n)}–${Math.max(...n)}`) : ''; };
const specVal = (p, ...names) => p.specs.flatMap(g => g.rows).find(([k, v]) => names.includes(k) && v)?.[1];
console.assert(kw({ power: ['7.4 kW', '11 kW', '22 kW'] }) === '7.4–22' && kw({ power: ['3.3 kW'] }) === '3.3' && kw({ power: ['7.4 kW', '22 kW', '1–2 guns'] }) === '7.4–22', 'kw');

// ---------- section renderers ----------
// brochure "Product portfolio": the five EnviQ models as power bars at their true relative kW, grouped by site type
function lineupHero(s) {
  const item = it => {
    const inner = `${kwBar(it.kw)}<b>${esc(it.kw)}</b><small>${esc(it.label)}${it.quote ? ', specs on request' : ''}</small>`;
    return `<li>${it.quote ? `<button type="button" class="lu-item" data-quote="PRODUCT_QUOTE" data-product="${esc(it.quote)}" aria-label="${esc(`${it.kw}, ${it.label}: request specifications`)}">${inner}</button>` : `<a class="lu-item" href="${esc(it.href)}" aria-label="${esc(`${it.kw}, ${it.label}: view specifications`)}">${inner}</a>`}</li>`;
  };
  // first screen = copy + facts left, the charger right (cropped to the cabinet, inside the grid); the power ladder is its own band below
  return `<section class="page-hero lu-hero" id="top">
  <div class="wrap lu-in">
    <div class="lu-top">
      <div class="lu-copy">
        <h1 class="page-title">${lines(s.title)}</h1>
        <p class="page-sub hero-reveal">${esc(s.sub)}</p>
        ${s.ctas?.length ? `<div class="cta-row hero-reveal">${s.ctas.map((c, i) => btn(c, { dark: true, large: !i })).join('')}</div>` : ''}
        ${s.chips?.length ? `<ul class="lu-facts hero-reveal" aria-label="At a glance">${s.chips.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      </div>
      ${s.units ? `<figure class="lu-media lu-trio">${s.units.map(kw => unitImg(kw, `Envizon EnviQ Smart Series ${kw} kW DC fast charger`, 'fetchpriority="high"')).join('')}</figure>` : ''}
    </div>
    <div class="lu-ladder">
      ${s.lineupTitle ? `<div class="lu-head"><h2>${esc(s.lineupTitle)}</h2>${s.lineupIntro ? `<p>${esc(s.lineupIntro)}</p>` : ''}</div>` : ''}
      <div class="lu-stage">${s.lineup.map(g => `<div class="lu-group" style="--n:${g.items.length}"><p class="lu-g">${icon(g.icon)}${esc(g.group)}</p><ul>${g.items.map(item).join('')}</ul></div>`).join('')}</div>
    </div>
  </div>
</section>`;
}

function hero(s, page, trail) {
  if (s.lineup) return lineupHero(s);
  const p = pic('hero-' + page.route, s.image, s.imageAlt);
  const photo = !!p.src && page.status !== 'PAGE_PENDING';
  // photo hero mirrors the homepage hero: title + CTAs on top, tagline + facts card in the foot row. No crumbs or eyebrows (owner call).
  const ctas = s.ctas?.length ? `<div class="cta-row hero-cta hero-reveal">${s.ctas.map((c, i) => btn(c, { dark: photo, large: photo && !i })).join('')}</div>` : '';
  if (!photo) return `<section class="page-hero page-hero--plain" id="top">
  <div class="wrap page-hero-in">
    <div class="page-hero-copy">
      <h1 class="page-title">${lines(s.title)}</h1>
      ${s.sub ? `<p class="page-sub">${esc(s.sub)}</p>` : ''}
      ${ctas}
    </div>
  </div>
</section>`;
  return `<section class="page-hero page-hero--photo" id="top">
  <div class="page-hero-media">${img(p, 'fetchpriority="high"')}</div>
  <div class="wrap page-hero-in">
    <div class="page-hero-copy">
      <h1 class="page-title">${lines(s.title)}</h1>
      ${ctas}
    </div>
    <div class="hero-foot">
      ${s.sub ? `<p class="hero-tagline">${esc(s.sub)}</p>` : ''}
      ${s.chips?.length ? `<ul class="page-facts" aria-label="At a glance">${s.chips.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
    </div>
  </div>
</section>`;
}

// the homepage picker's cut-outs (assets/img/products: 1000×1600, transparent, shared baseline), one per rating.
// Each family is one cabinet at two ratings; captions match the picker in index.html.
const UNITS = {
  'neo-60-120': [['60', 'Base · 2 × 30 kW'], ['120', 'Full · 4 × 30 kW']],
  'neo-180-240': [['180', '6 × 30 kW'], ['240', '6 × 40 kW']],
  'neo-360': [['360', '375 A, 500 A boost'], ['480', 'Specs on request']],
};
const unitImg = (kw, alt, extra = 'loading="lazy" decoding="async"') => `<img src="/assets/img/products/neo-${kw}.webp" alt="${esc(alt)}" width="1000" height="1600" ${extra}>`;
// the picker's pair: both ratings on one floor with captions. No quote button inside links (cards).
const pair = (p, { tag = 'div', cls = '', attrs = '', quote = true, caps = true } = {}) => `<${tag} class="pick-pair${cls ? ' ' + cls : ''}"${attrs}>${UNITS[p.slug].map(([kw, sub], i) => `<figure class="pick-unit">${unitImg(kw, i ? `The same cabinet at the ${kw} kW rating` : `Envizon EnviQ Smart Series charger, ${kw} kW rating`)}<figcaption><b>${kw} kW</b>${caps ? `<span>${esc(sub)}</span>` : ''}${quote && kw === '480' ? `<button type="button" class="pick-req" data-quote="PRODUCT_QUOTE" data-product="EnviQ Smart Series 480 kW">Request specs</button>` : ''}</figcaption></figure>`).join('')}</${tag}>`;

function productCard(p, dark) {
  const specs = [`2 × ${specVal(p, 'Connector Type')}`, `${perGun(p)} per gun`, `${specVal(p, 'IP Rating')} · OCPP 1.6J`];
  return `<article class="pcard">
      ${pair(p, { tag: 'a', cls: 'pcard-img', attrs: ` href="/chargers/${p.slug}/" tabindex="-1" aria-hidden="true"`, quote: false })}
      <div class="pcard-info">
        <p class="pick-kw">${esc(p.stats[0][0].replace(/ /g, ''))}<small>kW ${p.kind}</small></p>
        <h3><a href="/chargers/${p.slug}/">${esc(p.name)}</a></h3>
        <p>${esc(p.tagline)}</p>
        ${specs.length ? `<ul class="pick-specs">${specs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${ctaRow([{ label: 'Request a Quote', type: 'PRODUCT_QUOTE', product: p.name }, { label: 'View specifications', href: `/chargers/${p.slug}/` }], { dark })}
      </div>
    </article>`;
}

function card(it, dark) {
  const p = pic(it.slot, it.image, it.imageAlt);
  const verify = it.status === 'VERIFY';
  return `<article class="card${it.contain ? ' card--contain' : ''}"${verify ? ' data-status="VERIFY"' : ''}>
      ${p.src ? `<figure class="card-img">${img(p)}</figure>` : icon(it.icon)}
      <h3>${esc(it.title)}</h3>
      ${it.text ? `<p>${esc(it.text)}</p>` : ''}
      ${it.meta ? `<dl class="card-meta">${it.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      ${verify ? '<span class="verify">To be confirmed</span>' : ''}
      ${it.links?.length ? `<div class="card-links">${it.links.map(l => btn({ ...l, ghost: !!l.type || l.ghost }, { dark, small: true })).join('')}</div>` : ''}
    </article>`;
}

// card grids are the fallback; each layout fits a content shape: index = capability lists, pillars = 3–4 equal ideas,
// statement = two big statements side by side, chain = a value chain read left to right
const LAYOUTS = ['split', 'index', 'pillars', 'statement', 'chain'];
function cards(s) {
  const dark = s.tone === 'dark', items = live(s.items);
  const body = items.every(i => i.product)
    ? `<div class="pcards">${items.map(i => productCard(bySlug[i.product], dark)).join('\n')}</div>`
    : `<div class="cards${LAYOUTS.includes(s.layout) ? ` cards--${s.layout}` : ''}" style="--cols:${s.cols || Math.min(items.length, 3)}">${items.map(i => card(i, dark)).join('\n')}</div>`;
  const inner = `${head(s, null, dark)}\n${body}${s.note ? `\n<p class="cards-note">${esc(s.note)}</p>` : ''}`;
  // index: heading column on the left, ruled list on the right
  return section(s, s.layout === 'index' ? `<div class="idx">${inner}</div>` : inner);
}

function segFlow(d) {
  if (!d) return '';
  return `<ol class="seg-flow" aria-label="How charging is laid out">
        <li>${icon('bolt')}<span>${esc(d.source)}</span></li>
        ${d.nodes.map(n => `<li class="is-node">${icon('plug')}<span>${esc(n)}</span></li>`).join('')}
        <li>${icon(d.icon)}<span>${esc(d.sink)}</span></li>
      </ol>`;
}

function rows(s) {
  const dark = s.tone === 'dark', items = live(s.items);
  if (s.layout === 'blocks') {
    return section(s, `${head(s)}\n<div class="seg-list">${items.map((it, i) => {
      const p = pic('seg-' + it.id, null, '');
      return `
    <article class="seg" id="${esc(it.id)}">
      <div class="seg-copy">
        <h3>${esc(it.eyebrow)}</h3>
        <p>${esc(it.text)}</p>
        <p class="seg-h">What we cover</p>
        <ul class="seg-cover">${it.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
        <p class="seg-h">Recommended chargers</p>
        <ul class="chips">${it.chips.map(c => `<li><a href="${esc(c.href)}">${esc(c.label)}</a></li>`).join('')}</ul>
        ${ctaRow([it.cta])}
      </div>
      <figure class="seg-media">${img(p)}${segFlow(it.diagram)}</figure>
    </article>`;
    }).join('')}\n</div>`);
  }
  if (s.layout === 'steps') {
    return section(s, `${head(s)}\n<ol class="stages">${items.map((it, i) => {
      const p = pic(`stage-${i + 1}`, null, '');
      return `<li class="stage" data-item="${i}"><span class="stage-n">${pad(i + 1)} / ${pad(items.length)}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p><figure class="stage-img">${img(p)}</figure></li>`;
    }).join('\n')}</ol>`);
  }
  const media = pic(s.slot, s.image, s.imageAlt);
  // big stat type only for pure figures ("04"); labels like "Days 16–30" break into three lines at that size
  return section(s, `${head(s, null, dark)}
<div class="rows${media.src ? ' rows--media' : ''}${items.every(i => /^\d+$/.test(i.num)) ? ' rows--stats' : ''}">
  ${media.src ? `<figure class="rows-img">${img(media)}</figure>` : ''}
  <ol class="rows-list">${items.map((it, i) => `<li class="row"><span class="row-n">${esc(it.num || pad(i + 1))}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></li>`).join('\n')}</ol>
  ${s.bullets ? `<ul class="rows-bullets">${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
</div>`);
}

function table(s) {
  const p = pic(s.slot, s.image, s.imageAlt);
  return section(s, `${head(s)}
<div class="tbl-split">
  ${p.src ? `<figure class="tbl-img">${img(p)}</figure>` : ''}
  <div class="tbl-wrap" tabindex="0" role="region" aria-label="${esc(s.title)}"><table class="tbl">
    <thead><tr>${s.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${s.rows.map(([k, ...v]) => `<tr><th scope="row">${esc(k)}</th>${v.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('\n')}</tbody>
    ${s.foot ? `<tfoot><tr><td></td>${s.foot.map((c, i) => `<td><a class="btn btn-ghost btn-sm" href="${esc(c.href)}" aria-label="${esc(`${c.label}: ${s.head[i + 1]}`)}">${esc(c.label)} <em>→</em></a></td>`).join('')}</tr></tfoot>` : ''}
  </table></div>
</div>`);
}

const chips = s => section(s, `${head(s)}\n<ul class="chips chips--lg">${s.items.map(c => typeof c === 'string' ? `<li>${esc(c)}</li>` : `<li><a href="${esc(c.href)}">${esc(c.label)} <em>→</em></a></li>`).join('')}</ul>`, ' block--chips');
const flow = s => section(s, `${head(s)}\n<ol class="flow">${s.items.map((it, i) => `<li><span class="flow-n">${i + 1}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></li>`).join('\n')}</ol>`);
const callout = s => section({}, `<aside class="callout"><h3>${esc(s.title)}</h3><ul>${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></aside>`, ' block--tight');

function subnav(links, cta) {
  return `<nav class="subnav" aria-label="On this page"><div class="wrap subnav-in">
  <ul>${links.map(([label, href]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul>
  ${cta ? btn({ ...cta, ghost: false }, { small: true }) : ''}
</div></nav>`;
}

function faq(s, preset = { type: 'GENERAL', label: 'Talk to an Expert' }) {
  return `<section class="faq-sec" id="faq">
  <div class="wrap faq-wrap">
    <div class="faq-side">
      <div class="faq-intro">${h2(s)}</div>
      <div class="faq-panel">
        <div class="faq-panel-media" aria-hidden="true"><img src="/assets/img/faq-cta.webp" alt="" loading="lazy" width="1600" height="750"></div>
        <img class="faq-mark" src="/assets/brand/logo-mark.svg" alt="" width="54" height="28">
        <div><p class="faq-panel-title">Still have questions?</p><p>Tell us about your site and our team will get back to you with clear next steps.</p></div>
        <div class="faq-actions">${btn(preset)}</div>
      </div>
    </div>
    <div class="faq-list">
${s.items.map((q, i) => `        <details class="faq-item" name="faq"><summary><span class="faq-text">${esc(q.q)}</span><span class="faq-icon" aria-hidden="true"><i></i><i></i></span></summary><div class="faq-a"><p>${esc(q.a)}</p></div></details>`).join('\n')}
    </div>
  </div>
</section>`;
}

const PRESET = { chargers: { type: 'SITE_ASSESSMENT', label: 'Book a Site Assessment' }, solutions: { type: 'SITE_ASSESSMENT', label: 'Book a Site Assessment' }, partners: { type: 'PARTNERSHIP', label: 'Become a Partner' } };

function render(s, page, trail) {
  switch (s.type) {
    case 'hero': return hero(s, page, trail);
    case 'cards': return cards(s);
    case 'rows': return rows(s);
    case 'table': return table(s);
    case 'chips': return chips(s);
    case 'flow': return flow(s);
    case 'callout': return callout(s);
    case 'html': return read(s.file); // hand-written block, e.g. the exploded charger tour (content/explode.html)
    case 'jump': return subnav(s.items, PRESET[page.route]);
    case 'faq': return faq(s, PRESET[page.route]);
    case 'cta': footCta = s; return '';
    case 'ref': return render(P.shared[s.ref], page, trail);
    default: throw new Error(`unknown section type "${s.type}" on /${page.route}/`);
  }
}

// ---------- product page ----------
// Front-panel anatomy pins on the model's X-ray
const perGun = p => specVal(p, 'Output Current per Gun').replace(/ Boost up to (.*)/i, ' (boost up to $1)');
const ANATOMY = [
  { title: '10.1-inch touch display', text: () => 'LCD touch panel showing both guns side by side, with the session and its progress.' },
  { title: 'RFID, QR and app start', text: () => 'Tap an RFID card (ISO/IEC 14443 A/B, FeliCa, MIFARE), scan the panel QR code or use the app with OTP. Auto Charge starts registered vehicles on plug-in.' },
  { title: 'Emergency stop', text: () => 'Within reach on the front panel, it cuts the output on both guns at once.' },
  { title: 'Two CCS2 guns', text: () => 'One CCS2 (Combo-2) gun per output, so two vehicles charge side by side.' },
  { title: '5.5 m charging cables', text: () => 'Usable cable length on each gun, so one cabinet serves two bays.' },
  { title: 'Outdoor enclosure', text: () => 'Sealed outer panels around the power and control assembly, so the cabinet stands in the open.' },
];
// pin [x, y] in % of the family's top-rating cut-out (1000×1600), in ANATOMY order. null = the render doesn't show
// that part, and the part is left out of the list (the 60/120 and 180/240 renders show no emergency stop or RFID/QR reader). Re-measure if a render changes.
const PINS = {
  'neo-60-120': [[49, 40], null, null, [31.5, 40], [25, 62], [72.5, 28]],
  'neo-180-240': [[36, 42], null, null, [27, 59], [5, 45], [76, 37]],
  'neo-360': [[44, 34], [61.5, 32], [61.5, 37.5], [25, 43], [17, 68], [80.5, 66]],
};
const ml = v => esc(v).replace(/\n/g, '<br>');
const LINEUP = P.pages.find(p => p.route === 'chargers')?.sections.find(s => s.lineup)?.lineup.flatMap(g => g.items) || [];

function productPage(p) {
  const quote = { label: 'Request a Quote', type: 'PRODUCT_QUOTE', product: p.name };
  const kwTxt = `${p.stats[0][0]} kW`;
  const cur = specVal(p, 'Output Current per Gun'), kva = specVal(p, 'Input Power Requirement').match(/Max (\d+) kVA/)[1];
  const shown = p.stats.map(s => s[1]).join(' | ');
  const figs = [['150–1000', 'V DC output voltage', /volt/i], [cur.match(/\d+/g).join(' / '), /boost/i.test(cur) ? 'A per gun, rated / boost' : 'A per gun', /current/i], [kva, 'kVA max input', /input/i],
    [specVal(p, 'Power Factor').match(/[\d.]+/)[0], 'Power factor at full load', /factor/i], [specVal(p, 'Peak Efficiency').replace(/\s*\*$/, ''), 'Peak efficiency', /efficien/i], [p.stats[0][0], 'kW max output', /kW/]]
    .filter(f => !f[2].test(shown)).slice(0, 4); // the hero stats already show the rest
  const links = [['Overview', '#overview'], ['Features', '#features'], ['Power', '#power'], ['Build', '#build'], ['Specifications', '#specs'], ['Protection', '#protection'], ['Applications', '#use-cases'], ['FAQ', '#faq']];
  const pins = PINS[p.slug], top = p.stats[0][0].match(/\d+/g).pop();
  if (pins?.length !== ANATOMY.length) throw new Error(`PINS["${p.slug}"] needs ${ANATOMY.length} points (build.mjs)`);
  const parts = ANATOMY.map((a, i) => ({ ...a, pt: pins[i] })).filter(a => a.pt); // only what the render shows, numbered in order
  const range = [...products.map(o => ({ href: `/chargers/${o.slug}/`, kw: `${o.stats[0][0]} kW`, name: o.name, cur: o === p })), ...LINEUP.filter(i => i.quote).map(i => ({ kw: i.kw, name: i.quote, quote: true }))];
  footCta = { title: `Get a quote for the ${p.name}.`, primary: quote };
  return [
`<section class="page-hero pd-hero" id="top">
  <div class="wrap pd-hero-in">
    <div class="pd-copy">
      <h1 class="pd-title"><span class="pd-series">EnviQ Smart Series</span><span class="pd-kw">${lines(kwTxt)}</span></h1>
      <p class="page-sub hero-reveal">${esc(p.tagline)}</p>
      <div class="cta-row hero-reveal">${btn(quote, { dark: true, large: true })}${btn({ label: 'See specifications', href: '#specs' }, { dark: true })}</div>
    </div>
    <dl class="pd-stats hero-reveal">${p.stats.map(([v, k]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</section>`,
    subnav(links, quote),
    section({ id: 'overview' }, `<div class="head-row"><div class="head-copy"><h2>What's on the front panel</h2><p class="head-note">One floor-standing cabinet, ${esc(specVal(p, 'Dimensions (W × H × D)'))}, with everything a driver and an operator need within reach.</p></div></div>
<div class="anat">
  <figure class="anat-fig">${unitImg(top, `${p.name} at the ${top} kW rating, front view`)}<ol class="anat-pins">${parts.map((a, i) => `<li data-anat="${i}" style="--x:${a.pt[0]}%;--y:${a.pt[1]}%"><button type="button" aria-label="${pad(i + 1)}: ${esc(a.title)}">${i + 1}</button></li>`).join('')}</ol></figure>
  <ol class="anat-list">${parts.map((a, i) => `<li data-anat="${i}"><span class="anat-n">${pad(i + 1)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.text(p))}</p></div></li>`).join('')}</ol>
</div>`),
    section({ id: 'features', tone: 'soft' }, `<div class="head-row"><div class="head-copy"><h2>Key features</h2></div></div>
<div class="feats">${p.features.map(f => `<article class="feat">${f.image ? `<figure class="feat-img"><img src="${esc(f.image)}" alt="" loading="lazy" decoding="async" width="1200" height="1200"></figure>` : ''}${icon(f.icon)}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`).join('\n')}</div>`),
    section({ id: 'power', tone: 'dark' }, `<div class="head-row"><div class="head-copy"><h2>Power and output</h2></div>${btn(quote, { dark: true })}</div>
<dl class="figs">${figs.map(([v, k]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`),
    section({ id: 'build' }, `<div class="head-row"><div class="head-copy"><h2>How it's built</h2><p class="head-note">One galvanised steel cabinet holds the power and control assembly and both guns, the same at either rating.</p></div></div>
<div class="build">
  ${pair(p, { cls: 'build-fig', quote: false, caps: false })}
  <dl class="build-facts">${[['Frame', specVal(p, 'Sheet Metal Thickness')], ['Body', specVal(p, 'Material')], ['Finish', `${specVal(p, 'Primer Base Coat')} primer, ${specVal(p, 'Top Coat Paint')}`], ['Impact rating', specVal(p, 'Mechanical Impact Protection')]].map(([k, v]) => `<div><dt>${k}</dt><dd>${ml(v)}</dd></div>`).join('')}</dl>
</div>`),
    section({ id: 'specs' }, `<div class="sheet">
  <aside class="sheet-side">
    <h2>Specifications</h2>
    <p class="sheet-model">${esc(p.name)}<br>${esc(p.type)} · ${esc(p.line.split(' · ')[0])}</p>
    <nav aria-label="Specification groups"><ol>${p.specs.map((g, i) => `<li><a href="#spec-${i + 1}">${esc(g.group)}</a></li>`).join('')}</ol></nav>
    ${btn({ label: 'Request the datasheet', type: 'PRODUCT_QUOTE', product: p.name, ghost: true })}
  </aside>
  <div class="sheet-main">${p.specs.map((g, i) => `
    <div class="spec-group" id="spec-${i + 1}"><h3>${esc(g.group)}</h3><dl>${g.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v == null ? '<span class="verify">Confirmed per datasheet</span>' : ml(v)}</dd></div>`).join('')}</dl></div>`).join('')}
    <p class="spec-note">Specifications may change. All values are nominal unless stated otherwise. De-rating applies above 55 °C ambient. *Peak efficiency is stated under nominal conditions; during a charging session, actual efficiency depends on the vehicle's charging profile.</p>
  </div>
</div>`),
    section({ id: 'protection', tone: 'dark' }, `<div class="head-row"><div class="head-copy"><h2>Electrical protection</h2><p class="head-note">${p.protections.length} protections on every unit, built in rather than added on.</p></div></div>
<div class="prot">
  <ul class="prot-list">${p.protections.map((x, i) => `<li>${esc(x)}</li>`).join('')}</ul>
  <dl class="prot-facts">${[['Isolation', 'Isolation']].map(([k, n]) => `<div><dt>${k}</dt><dd>${esc(specVal(p, n))}</dd></div>`).join('')}</dl>
</div>`),
    section({ id: 'use-cases', tone: 'soft' }, `<div class="head-row"><div class="head-copy"><h2>Applications</h2></div>${btn({ label: 'All solutions', href: '/solutions/' })}</div>
<ul class="apps">${p.useCases.map(u => {
  const seg = SEG_OF_ICON[u.icon], ph = seg ? pic('seg-' + seg, null, '') : {};
  const inner = `<figure class="app-img">${img({ src: ph.src, alt: '' })}</figure><div class="app-body">${icon(u.icon)}<h3>${esc(u.title)}</h3><p>${esc(u.text)}</p></div>`;
  return `<li>${seg ? `<a class="app" href="/solutions/#${seg}">${inner}<span class="app-go" aria-hidden="true">→</span></a>` : `<div class="app">${inner}</div>`}</li>`;
}).join('\n')}</ul>`),
    section({ id: 'range' }, `<div class="head-row"><div class="head-copy"><h2>The EnviQ Smart Series range</h2></div>${btn({ label: 'All chargers', href: '/chargers/' })}</div>
<ul class="rng-list">${range.map(r => {
  const inner = `<span class="rng-viz">${kwBar(r.kw)}</span><span class="rng-kw">${esc(r.kw)}</span><span class="rng-name">${esc(r.name)}</span><span class="rng-tag">${r.cur ? 'You are viewing this model' : r.quote ? 'Specifications on request' : 'View specifications →'}</span>`;
  return `<li>${r.quote ? `<button type="button" class="rng" data-quote="PRODUCT_QUOTE" data-product="${esc(r.name)}">${inner}</button>` : `<a class="rng${r.cur ? ' is-current' : ''}" href="${r.href}"${r.cur ? ' aria-current="page"' : ''}>${inner}</a>`}</li>`;
}).join('')}</ul>`),
    faq({ title: `Questions about the ${p.name}`, items: p.faq }, quote),
  ].join('\n');
}

// ---------- page assembly ----------
function page({ route, title, description, main, heroImg, trail, navRoute, ld = [] }) {
  let head = HEAD
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/<link rel="preload" href="\/assets\/img\/hero-charge-poster\.webp" as="image">\n?/, heroImg ? `<link rel="preload" href="${esc(heroImg)}" as="image">\n` : '');
  const url = route ? `/${route}/` : '/404.html';
  if (SITE) {
    head = head.replace('<meta property="og:image" content="/', `<meta property="og:image" content="${SITE}/`)
      + `<link rel="canonical" href="${abs(url)}">\n<meta property="og:url" content="${abs(url)}">\n`;
    if (trail) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...trail].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(h || url) })) });
  }
  head += ld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`).join('');

  // inner pages: no preloader curtain; current nav item marked; page icons added to the sprite
  let pre = PRE.replace(/<!-- Preloader[\s\S]*?<div class="curtain"[\s\S]*?<\/div>\s*/, '');
  for (const r of navRoute || []) pre = pre.replaceAll(`href="/${r}/"`, `href="/${r}/" aria-current="page"`);
  const symbols = [...usedIcons].map(n => {
    const svg = ICONS.ui[n] ?? ICONS.solution[n];
    if (!svg) throw new Error(`icon "${n}" not in content/icons.json`);
    return `<symbol id="u-${n}" viewBox="0 0 ${ICONS.ui[n] ? 24 : 96} ${ICONS.ui[n] ? 24 : 96}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${svg}</symbol>`;
  }).join('');
  if (!/<\/defs>\s*<\/svg>/.test(pre)) throw new Error('shell changed: icon sprite end not found');
  pre = pre.replace(/<\/defs>\s*<\/svg>/, m => symbols + m); // first match is the icon sprite; tolerate reformatting

  let post = POST;
  if (footCta) post = post.replace(FOOT_CTA, `$1<h2>${esc(footCta.title)}</h2>\n      <button type="button" class="btn-pill" data-quote="${esc(footCta.primary.type)}"${footCta.primary.product ? ` data-product="${esc(footCta.primary.product)}"` : ''}>${esc(footCta.primary.label)}</button>`);

  const html = `${head}${pre}<main id="main" data-page="${esc(route || '404')}">\n${main}\n</main>${post}`;
  const out = route ? `${route}/index.html` : '404.html';
  if (route) mkdirSync(new URL(route + '/', root), { recursive: true });
  writeFileSync(new URL(out, root), html);
  return out;
}

const NAMES = { chargers: 'Chargers', solutions: 'Solutions', partners: 'Partners', about: 'About', contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms of Use' };
const written = [];
for (const pg of P.pages.filter(p => p.status !== 'BLOCKED')) {
  usedIcons = new Set(); footCta = null;
  const trail = [[NAMES[pg.route] || pg.title]];
  const main = live(pg.sections).map(s => render(s, pg, trail)).join('\n');
  const h = pg.sections.find(s => s.type === 'hero');
  const heroImg = pg.status === 'PAGE_PENDING' ? null : h?.lineup ? (h.units ? `/assets/img/products/neo-${h.units[0]}.webp` : null) : pic('hero-' + pg.route, h?.image, '').src;
  written.push(page({ route: pg.route, title: pg.title, description: pg.description, main, heroImg, trail: [[NAMES[pg.route] || pg.title, `/${pg.route}/`]], navRoute: [pg.route] }));
}
for (const p of products) {
  usedIcons = new Set(); footCta = null;
  const main = productPage(p);
  const ld = [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, ...(p.model ? { model: p.model } : {}), description: p.tagline, brand: { '@type': 'Brand', name: 'Envizon EV' } }];
  written.push(page({ route: `chargers/${p.slug}`, title: `${p.name} ${p.type} | Envizon EV`, description: p.tagline, main, heroImg: null, trail: [['Chargers', '/chargers/'], [p.name, `/chargers/${p.slug}/`]], navRoute: ['chargers', `chargers/${p.slug}`], ld }));
}
usedIcons = new Set(); footCta = null;
written.push(page({ route: '', title: 'Page not found | Envizon EV Solutions', description: 'This page does not exist. Find EV chargers, charging solutions and partner details from Envizon EV Solutions.', main: hero({ eyebrow: '404', title: "This page isn't here.", sub: 'The link may be old, or the page has moved. These will get you back on track.', ctas: [{ label: 'Get a Quote', type: 'GENERAL' }, { label: 'Home', href: '/' }, { label: 'Chargers', href: '/chargers/' }, { label: 'Solutions', href: '/solutions/' }, { label: 'Contact', href: '/contact/' }] }, { route: '404', status: 'PAGE_PENDING' }, [['Page not found']]) }));

console.log(`wrote ${written.length} pages:\n  ${written.join('\n  ')}`);

// ---------- link check: every local href/src must reach a page, file and #id that exist ----------
const site = Object.fromEntries(['index.html', ...written].map(f => [f, read(f)]));
const idsOf = {};
const ids = f => (idsOf[f] ??= new Set([...site[f].matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
const broken = [];
for (const [f, html] of Object.entries(site)) {
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const url = raw.replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (!url) { broken.push(`${f}: empty ${attr}`); continue; }
    const [path, hash] = url.split('#');
    let target = f;
    if (path) {
      const abs = new URL(path, 'https://x/' + f).pathname.slice(1); // resolve relative links against the page
      const file = /\.[a-z0-9]+$/i.test(abs) ? abs : (abs ? abs.replace(/\/?$/, '/') : '') + 'index.html';
      target = file === 'index.html' || file.endsWith('/index.html') || file === '404.html' ? file : null;
      if (!existsSync(new URL(decodeURIComponent(file), root))) { broken.push(`${f}: ${url} (no such file)`); continue; }
      if (target && !site[target]) site[target] = read(target);
    }
    if (hash && target && !ids(target).has(decodeURIComponent(hash))) broken.push(`${f}: ${url} (no #${hash} on ${target})`);
  }
}
if (broken.length) { console.error(`broken links:\n  ${broken.join('\n  ')}`); process.exit(1); }
console.log(`links ok in ${Object.keys(site).length} pages`);
