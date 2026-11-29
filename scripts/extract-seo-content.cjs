/**
 * Extrae el contenido REAL que ve un visitante en cada ruta (texto + schema
 * JSON-LD) y lo guarda en scripts/seo-content.json. prerender-meta.js lo
 * inyecta en el HTML estático para que los bots que no ejecutan JavaScript
 * (GPTBot, ClaudeBot, PerplexityBot, etc.) lean la página completa.
 *
 * Correr después de publicar cambios de contenido:
 *   PLAYWRIGHT=/ruta/a/node_modules/playwright node scripts/extract-seo-content.cjs [baseUrl]
 * (por defecto usa el Playwright de /home/ubuntu/dtos/e2e y https://dtgrowthpartners.com)
 */
const fs = require("fs");
const path = require("path");

const PW = process.env.PLAYWRIGHT || "/home/ubuntu/dtos/e2e/node_modules/playwright";
const { chromium } = require(PW);
const BASE = process.argv[2] || "https://dtgrowthpartners.com";

const metaSrc = fs.readFileSync(path.join(__dirname, "prerender-meta.js"), "utf8");
const routes = [...metaSrc.matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);

// Corre dentro de la página: convierte el DOM renderizado en HTML semántico limpio.
function extract() {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const root = document.querySelector("#root");
  const SKIP = "nav,header,footer,script,style,svg,video,iframe,noscript,form,button,[aria-hidden='true'],[role='dialog']";
  const BLOCK_TAGS = /^(H[1-6]|P|LI|BLOCKQUOTE|DT|DD|TD|TH|FIGCAPTION|LABEL)$/;
  const isInline = (el) => {
    const d = getComputedStyle(el).display;
    return d === "inline" || d === "inline-block" || d === "contents";
  };
  const blockOf = (node) => {
    // Un titular o ítem de lista es un solo bloque aunque sus palabras sean
    // spans animados (los hijos de un flex se vuelven "block").
    const sem = node.parentElement.closest("h1,h2,h3,h4,h5,h6,li,blockquote");
    if (sem && root.contains(sem)) return sem;
    let el = node.parentElement;
    while (el && el !== root) {
      if (BLOCK_TAGS.test(el.tagName) || !isInline(el)) return el;
      el = el.parentElement;
    }
    return root;
  };

  const blocks = []; // {el, html, text}
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const raw = n.nodeValue.replace(/\s+/g, " ");
    if (!raw.trim()) continue;
    const p = n.parentElement;
    if (!p || p.closest(SKIP)) continue;
    const cs = getComputedStyle(p);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const blk = blockOf(n);
    const a = p.closest("a[href]");
    let piece = esc(raw);
    if (a) {
      const href = a.getAttribute("href");
      if (href && (href.startsWith("/") || href.startsWith(location.origin))) {
        piece = `<a href="${esc(href.replace(location.origin, "") || "/")}">${piece}</a>`;
      }
    }
    const last = blocks[blocks.length - 1];
    if (last && last.el === blk) {
      // Elementos distintos sin espacio entre sí (p. ej. separados por <br>)
      const gap = last.parent !== p && !/\s$/.test(last.text) && !/^\s/.test(raw) ? " " : "";
      last.html += gap + piece; last.text += gap + raw; last.parent = p;
    } else blocks.push({ el: blk, html: piece, text: raw, parent: p,
      marquee: !!blk.closest('[class*="marquee"],[class*="w-max"]') });
  }

  const seen = new Set();
  const out = [];
  let inList = false;
  for (const b of blocks) {
    const text = b.text.replace(/\s+/g, " ").trim();
    const html = b.html.replace(/\s+/g, " ").replace(/ ([,.;:?!])/g, "$1").trim();
    if (text.length < 2 || /^[\d\s.,+%x$-]*$/.test(text) && text.length < 3) continue;
    // Duplicados: los textos largos se quitan siempre; los cortos solo si
    // vienen de carruseles (que repiten sus ítems), no etiquetas de tablas.
    const key = text.toLowerCase();
    if ((text.length >= 40 || b.marquee) && seen.has(key)) continue;
    if (out.length && out[out.length - 1].replace(/<[^>]+>/g, "").toLowerCase() === key) continue;
    seen.add(key);
    const tag = b.el.tagName;
    const h = /^H([1-6])$/.exec(tag);
    if (tag === "LI") { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${html}</li>`); continue; }
    if (inList) { out.push("</ul>"); inList = false; }
    if (h) out.push(`<h${h[1]}>${html}</h${h[1]}>`);
    else if (tag === "BLOCKQUOTE") out.push(`<blockquote>${html}</blockquote>`);
    else out.push(`<p>${html}</p>`);
  }
  if (inList) out.push("</ul>");

  // Schema JSON-LD que la app inyecta con Helmet (deduplicado)
  const ld = [...new Set([...document.querySelectorAll('script[type="application/ld+json"][data-rh]')].map((s) => s.textContent.trim()))]
    .filter(Boolean)
    .map((s) => { try { return JSON.parse(s); } catch { return null; } })
    .filter(Boolean);

  return { html: out.join("\n"), words: out.join(" ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, ld };
}

(async () => {
  const browser = await chromium.launch();
  const result = {};
  for (const r of routes) {
    const ctx = await browser.newContext({ locale: "es-CO", viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    await ctx.addInitScript(() => localStorage.setItem("language", "es"));
    const page = await ctx.newPage();
    await page.goto(BASE + r, { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(1500);
    // Bajar por toda la página para disparar secciones y contadores animados
    for (let i = 0; i < 80; i++) {
      const done = await page.evaluate(() => { window.scrollBy(0, 700); return window.scrollY + innerHeight >= document.body.scrollHeight - 5; });
      await page.waitForTimeout(120);
      if (done) break;
    }
    await page.waitForTimeout(2500);
    const data = await page.evaluate(extract);
    result[r] = data;
    console.log(`  ${r.padEnd(48)} ${String(data.words).padStart(5)} palabras · ${data.ld.length} schema`);
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname, "seo-content.json"), JSON.stringify(result, null, 1));
  console.log(`\n✅ ${Object.keys(result).length} rutas → scripts/seo-content.json`);
})();
