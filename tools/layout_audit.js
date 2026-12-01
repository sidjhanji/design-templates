/* Rendered-layout audit for the templates. Run it inside a template page and read the report.
 *
 * In a browser console:   paste this file, then `auditLayout()`
 * With Playwright/Puppeteer:  `page.evaluate(auditLayoutSource)` after `page.evaluate(src => eval(src), source)`
 *
 * It measures, for the current viewport width: content running past the viewport edge,
 * text cut off by an overflow:hidden box, two pieces of text sharing the same space,
 * display headings whose last line is a lone word, type under 11px, approximate text
 * contrast (text over photos and gradients is skipped), how far the first screen's
 * content spans the header width, form controls without labels, and controls that only
 * respond to a mouse. Run it at desktop (1440) and phone (390) widths.
 * Contrast figures are approximations of WCAG ratios (4.5:1 for text, 3:1 for large text).
 */
function auditLayout() {
  const vw = innerWidth, vh = innerHeight, INF = 1e9, mobile = vw < 600;
  const cs = e => getComputedStyle(e);
  const rng = document.createRange();
  const all = Array.from(document.querySelectorAll('body *')).filter(e => !e.closest('script,style,noscript,template'));
  const desc = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const txt = e => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
  const hasText = e => { for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) return true; return false; };
  const hidden = e => { const s = cs(e); return s.display === 'none' || s.visibility === 'hidden'; };
  const animatedWithin = (e, k) => { let p = e.parentElement, i = 0; while (p && i < k) { if (cs(p).animationName !== 'none') return true; p = p.parentElement; i++; } return false; };
  const scrollWithin = (e, k) => { let p = e.parentElement, i = 0; while (p && i < k) { if (/(auto|scroll)/.test(cs(p).overflowX)) return true; p = p.parentElement; i++; } return false; };
  const in3d = e => { let p = e.parentElement, i = 0; while (p && i < 3) { if (cs(p).transformStyle === 'preserve-3d') return true; p = p.parentElement; i++; } return false; };
  const clip = (e, allModes) => { let l = -INF, t = -INF, r = INF, b = INF, p = e.parentElement;
    while (p && p.tagName !== 'HTML') { const o = cs(p).overflowX + ' ' + cs(p).overflowY;
      if ((allModes ? /(hidden|clip|auto|scroll)/ : /(hidden|clip)/).test(o)) { const q = p.getBoundingClientRect(); if (q.width > 0 || q.height > 0) { l = Math.max(l, q.left); t = Math.max(t, q.top); r = Math.min(r, q.right); b = Math.min(b, q.bottom); } }
      p = p.parentElement; }
    return { l, t, r, b }; };
  const R = { vw, docW: document.documentElement.scrollWidth, docH: document.documentElement.scrollHeight, nodes: all.length, anims: document.getAnimations().length };
  const T = [];
  const gone = e => hidden(e) || (e.checkVisibility && !e.checkVisibility());
  for (const e of all) { if (!hasText(e) || gone(e)) continue; const rects = [];
    for (const n of e.childNodes) { if (n.nodeType !== 3 || !n.textContent.trim()) continue; rng.selectNodeContents(n); for (const q of rng.getClientRects()) if (q.width > 1 && q.height > 1) rects.push(q); }
    if (rects.length) T.push({ e, s: cs(e), rects }); }

  /* A: content running past the viewport edge without being clipped */
  const clippedX = e => { let p = e.parentElement; while (p && p.tagName !== 'HTML' && p.tagName !== 'BODY') { if (/(hidden|clip|auto|scroll)/.test(cs(p).overflowX)) return true; p = p.parentElement; } return false; };
  const ov = [];
  for (const e of all) { const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) continue; if (r.right <= vw + 2 && r.left >= -2) continue; if (gone(e) || !(e.tagName === 'IMG' || hasText(e))) continue; if (ov.some(o => o.n.contains(e)) || clippedX(e)) continue; ov.push({ n: e, el: desc(e), l: Math.round(r.left), r: Math.round(r.right), y: Math.round(r.top + scrollY), t: txt(e) }); }
  R.ovfN = ov.length; R.ovf = ov.slice(0, 5).map(o => ({ el: o.el, l: o.l, r: o.r, y: o.y, t: o.t }));

  /* B: text cut off by an overflow:hidden box (marquees excluded) */
  const cut = [];
  for (const x of T) { const e = x.e; if (e.closest('.lib-bar') || x.s.textOverflow === 'ellipsis' || animatedWithin(e, 4) || scrollWithin(e, 6)) continue;
    const c = clip(e, false); let lost = 0, tot = 0;
    for (const q of x.rects) { const w = Math.max(0, Math.min(q.right, c.r) - Math.max(q.left, c.l)), h = Math.max(0, Math.min(q.bottom, c.b) - Math.max(q.top, c.t)); tot += q.width * q.height; lost += q.width * q.height - w * h; }
    if (tot && lost / tot > 0.12) cut.push({ el: desc(e), t: txt(e), lost: Math.round(lost / tot * 100) }); }
  R.cutN = cut.length; R.cut = cut.slice(0, 4);

  /* C: two pieces of text occupying the same space */
  const TT = []; for (const x of T) { if (x.e.closest('.lib-bar,#loader,.sr-only') || in3d(x.e)) continue; const c = clip(x.e, true); const rr = x.rects.map(q => ({ l: Math.max(q.left, c.l), r: Math.min(q.right, c.r), t: Math.max(q.top, c.t), b: Math.min(q.bottom, c.b) })).filter(q => q.r - q.l > 1 && q.b - q.t > 1); if (rr.length) TT.push({ e: x.e, rr }); }
  const col = [], seen = new Set();
  for (let i = 0; i < TT.length; i++) for (let j = i + 1; j < TT.length; j++) { const A = TT[i], B = TT[j]; if (A.e.contains(B.e) || B.e.contains(A.e)) continue; let hit = false;
    outer: for (const a of A.rr) for (const b of B.rr) { const ix = Math.min(a.r, b.r) - Math.max(a.l, b.l), iy = Math.min(a.b, b.b) - Math.max(a.t, b.t); if (ix > 3 && iy > 3 && iy > 0.6 * Math.min(a.b - a.t, b.b - b.t) && ix > 0.35 * Math.min(a.r - a.l, b.r - b.l)) { hit = true; break outer; } }
    if (hit) { const k = txt(A.e) + '|' + txt(B.e); if (!seen.has(k)) { seen.add(k); col.push({ a: txt(A.e), ae: desc(A.e), b: txt(B.e), be: desc(B.e), y: Math.round(A.rr[0].t + scrollY) }); } } }
  R.colN = col.length; R.col = col.slice(0, 6);

  /* D: display headings with an orphan last line or too many lines */
  const orph = [];
  for (const h of document.querySelectorAll('h1,h2')) { const s = cs(h), fs = parseFloat(s.fontSize); if (s.display === 'none' || fs < 28) continue;
    rng.selectNodeContents(h); const lines = [];
    for (const q of rng.getClientRects()) { if (q.width < 1) continue; let L = null; for (const x of lines) if (Math.abs(x.t - q.top) < Math.max(6, q.height * 0.5)) { L = x; break; } if (!L) { L = { t: q.top, l: q.left, r: q.right }; lines.push(L); } L.l = Math.min(L.l, q.left); L.r = Math.max(L.r, q.right); }
    if (h.tagName === 'H1' && !R.h1) R.h1 = { lines: lines.length, fs: Math.round(fs) };
    if (lines.length < 2) continue; lines.sort((a, b) => a.t - b.t);
    const mx = Math.max.apply(null, lines.map(l => l.r - l.l)), last = lines[lines.length - 1], w = last.r - last.l;
    const many = lines.length >= (mobile ? 5 : 4) && fs >= 44;
    if (w < mx * 0.34 || many) orph.push({ h: h.tagName, t: txt(h), lines: lines.length, last: Math.round(w), max: Math.round(mx), kind: w < mx * 0.34 ? 'orphan' : 'many-lines' }); }
  R.orph = orph.slice(0, 5);

  /* E: tiny type + approximate contrast (text over photos and gradients skipped) */
  let n11 = 0, n10 = 0, minFs = 99; const lc = [], lcSeen = new Set();
  const parse = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bb = parse(cs(document.body).backgroundColor); const base0 = bb && bb.a === 1 ? bb : { r: 255, g: 255, b: 255 };
  const bigImgs = Array.from(document.images).filter(i => { const s = cs(i), r = i.getBoundingClientRect(); return (s.position === 'absolute' || s.position === 'fixed') && r.width > 200 && r.height > 200; }).map(i => i.getBoundingClientRect());
  for (const x of T) { const e = x.e, s = x.s, fs = parseFloat(s.fontSize);
    if (fs < 11) { n11++; if (fs < 10) n10++; } if (fs < minFs) minFs = fs;
    if (e.closest('.lib-bar')) continue;
    const fg = parse(s.color); if (!fg || fg.a < 0.2 || (s.webkitTextStrokeWidth && s.webkitTextStrokeWidth !== '0px') || s.mixBlendMode !== 'normal') continue;
    const q0 = x.rects[0], cx = (q0.left + q0.right) / 2, cy = (q0.top + q0.bottom) / 2;
    if (bigImgs.some(r => cx > r.left && cx < r.right && cy > r.top && cy < r.bottom)) continue;
    let layers = [], p = e, unc = false, op = 1;
    while (p && p.tagName !== 'HTML') { const ps = cs(p); op *= parseFloat(ps.opacity); if (ps.backgroundImage !== 'none') { unc = true; break; } const bg = parse(ps.backgroundColor); if (bg && bg.a > 0) layers.push(bg); p = p.parentElement; }
    if (unc) continue;
    let base = base0; for (const L of layers.reverse()) base = { r: L.r * L.a + base.r * (1 - L.a), g: L.g * L.a + base.g * (1 - L.a), b: L.b * L.a + base.b * (1 - L.a) };
    const a = Math.max(0, Math.min(1, fg.a * op)), f = { r: fg.r * a + base.r * (1 - a), g: fg.g * a + base.g * (1 - a), b: fg.b * a + base.b * (1 - a) };
    const L1 = lum(f), L2 = lum(base), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const big = fs >= 24 || (fs >= 18.66 && parseInt(s.fontWeight) >= 700);
    if (ratio < (big ? 3 : 4.5)) { const k = desc(e) + s.color; if (!lcSeen.has(k)) { lcSeen.add(k); lc.push({ t: txt(e), el: desc(e), cr: +ratio.toFixed(1), fs: Math.round(fs), fg: s.color, bg: 'rgb(' + Math.round(base.r) + ',' + Math.round(base.g) + ',' + Math.round(base.b) + ')' }); } } }
  R.tiny = { n11, n10, min: minFs }; R.lcN = lc.length; R.lc = lc.slice(0, mobile ? 4 : 7);

  /* F: does first-screen content span the header's content width (desktop) */
  R.fill = null;
  if (!mobile) { let cr = 0; for (const e of document.querySelectorAll('a,button')) { const s = cs(e), r = e.getBoundingClientRect(); if (r.top < 130 && r.bottom > 0 && r.width > 0 && s.display !== 'none' && s.visibility !== 'hidden') cr = Math.max(cr, r.right); }
    if (cr) { let mx = 0; for (const e of all) { if (e.closest('.lib-bar')) continue; const s = cs(e); if (s.position !== 'static' && s.position !== 'relative') continue; const r = e.getBoundingClientRect(); if (r.top < vh - 40 && r.bottom > 140 && r.width > 0 && (e.tagName === 'IMG' || hasText(e))) mx = Math.max(mx, r.right); }
      const h1 = document.querySelector('h1'); R.fill = { headerR: Math.round(cr), heroR: Math.round(mx), gap: Math.round(cr - mx), centered: h1 ? cs(h1).textAlign === 'center' : null }; } }

  /* G: side margins on mobile (text flush to the screen edge) */
  if (mobile) { let el = INF, er = INF; for (const e of document.querySelectorAll('p,h1,h2,h3,li,summary,td,.btn,button')) { if (gone(e) || animatedWithin(e, 4)) continue; const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0) { el = Math.min(el, r.left); er = Math.min(er, vw - r.right); } } R.edge = { l: Math.round(el), r: Math.round(er) }; }

  /* H: misc */
  R.hash = document.querySelectorAll('a[href="#"]').length;
  const bad = []; for (const e of document.querySelectorAll('[onclick],[onchange],[onsubmit],[onmousedown]')) for (const a of ['onclick', 'onchange', 'onsubmit', 'onmousedown']) { const v = e.getAttribute(a); if (!v) continue; const re = /(^|[^.\w$])([A-Za-z_$][\w$]*)\s*\(/g; let m; while ((m = re.exec(v))) { const n = m[2]; if (!/^(if|for|while|return|function|typeof|new|String|Number|Math|Date|this|document|window|location)$/.test(n) && typeof window[n] !== 'function') bad.push(n); } }
  R.badHandler = bad.slice(0, 4);
  R.imgBad = Array.from(document.images).filter(i => i.loading !== 'lazy' && !(i.complete && i.naturalWidth > 0)).length; R.imgN = document.images.length;
  R.noLabel = Array.from(document.querySelectorAll('input:not([type=radio]):not([type=checkbox]),select,textarea')).filter(i => !i.getAttribute('aria-label') && !(i.id && document.querySelector('label[for="' + i.id + '"]')) && !i.closest('label')).map(desc);
  R.divClick = document.querySelectorAll('div[onclick]:not([tabindex]),span[onclick]:not([tabindex])').length;
  R.small = Array.from(document.querySelectorAll('a,button,select,summary,[onclick]')).filter(e => { const s = cs(e); if (s.display === 'none' || s.visibility === 'hidden' || s.display === 'inline' || e.tagName === 'A' || gone(e)) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24); }).map(e => desc(e) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, mobile ? 5 : 3);
  R.empty = Array.from(document.querySelectorAll('section,div,footer')).filter(e => { if (cs(e).display === 'none') return false; const r = e.getBoundingClientRect(); return r.height > 260 && !e.querySelector('img,svg,canvas,video,input') && !(e.textContent || '').trim(); }).map(desc).slice(0, 3);
  return R;
};
