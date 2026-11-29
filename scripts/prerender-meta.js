/**
 * Post-build script: generates route-specific index.html files
 * with correct meta tags (canonical, title, description, og:tags)
 * so that crawlers see the right SEO data before JS executes.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "../dist");

const BASE_URL = "https://dtgrowthpartners.com";

// Contenido real de cada ruta (texto + schema), generado con
// scripts/extract-seo-content.cjs. Si falta, se usa el casco resumido.
const contentPath = path.resolve(__dirname, "seo-content.json");
const SEO_CONTENT = fs.existsSync(contentPath) ? JSON.parse(fs.readFileSync(contentPath, "utf-8")) : {};

// Organización: va en TODAS las páginas para que la IA asocie cada URL con la
// misma entidad (nombre, ciudad, contacto). Sin aggregateRating: solo se debe
// declarar con reseñas reales visibles en la página.
const ORG = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  "@id": `${BASE_URL}/#organization`,
  name: "DT Growth Partners",
  alternateName: ["DTGP", "DT Growth"],
  url: `${BASE_URL}/`,
  // Logo cuadrado y sólido (visible en fondo claro y oscuro), igual a la foto
  // de perfil de Facebook: es el que usan Google y los asistentes de IA.
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/images/logo-dtgp-512.png`,
    width: 512,
    height: 512,
  },
  image: `${BASE_URL}/og-image.jpg`,
  description: "Agencia de marketing digital y crecimiento en Cartagena, Colombia: Meta Ads, desarrollo web, chatbots con IA para WhatsApp, automatizaciones y software hotelero.",
  founder: { "@type": "Person", name: "Dairo Traslaviña" },
  taxID: "1143397563",
  telephone: "+573007189383",
  email: "info@dtgrowthpartners.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Centro de Convenciones, Cl. 24 #8A-344, Getsemaní",
    addressLocality: "Cartagena de Indias",
    addressRegion: "Bolívar",
    addressCountry: "CO",
  },
  // Sede en Cartagena; ciudades donde se atiende/busca presencia (igual al footer)
  areaServed: [
    { "@type": "City", name: "Cartagena", containedInPlace: { "@type": "Country", name: "Colombia" } },
    { "@type": "City", name: "Barranquilla", containedInPlace: { "@type": "Country", name: "Colombia" } },
    { "@type": "City", name: "Bogotá", containedInPlace: { "@type": "Country", name: "Colombia" } },
    { "@type": "City", name: "Medellín", containedInPlace: { "@type": "Country", name: "Colombia" } },
    { "@type": "City", name: "Madrid", containedInPlace: { "@type": "Country", name: "España" } },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  knowsAbout: ["Meta Ads", "Publicidad en Facebook e Instagram", "WhatsApp marketing", "Chatbots con IA", "Desarrollo web", "Automatizaciones", "Software de gestión hotelera"],
  // Misma dirección y teléfono que el Perfil de Negocio de Google (NAP consistente)
  sameAs: [
    "https://www.facebook.com/DTGrowthPartners",
    "https://www.instagram.com/dtgrowthpartners/",
    "https://www.linkedin.com/company/dtgrowth",
  ],
};

const CASES = [
  ["/casos-exito/retail-bebidas", "Retail de bebidas: de ROAS 1.3x a $29.2M COP en ventas con Meta Ads"],
  ["/casos-exito/escalamiento-trimestral", "E-commerce: +92% en ventas en 6 meses, de $65.2M a $125.6M COP"],
  ["/casos-exito/reconocimiento-local-restaurante", "Restaurante local: 440 mil personas alcanzadas con $407 USD"],
];

function jsonLdFor(route) {
  const url = route.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;
  const fromApp = (SEO_CONTENT[route.path]?.ld || [])
    // La entidad de la empresa ya va en ORG (versión completa y sin rating)
    .filter((s) => !["MarketingAgency", "Organization", "LocalBusiness"].includes(s["@type"]))
    .map((s) => { const c = { ...s }; delete c.aggregateRating; return c; });
  // Los bloques que la app vuelve a insertar con Helmet se marcan para que
  // main.tsx los quite al montar (si no, Google vería el FAQPage duplicado).
  const fromAppSet = new Set(fromApp);
  const blocks = [ORG, ...fromApp];
  if (route.path !== "/") {
    const crumbs = [{ name: "Inicio", item: `${BASE_URL}/` }];
    if (route.path.startsWith("/servicios/")) crumbs.push({ name: "Servicios", item: `${BASE_URL}/#servicios` });
    if (route.path.startsWith("/casos-exito/")) crumbs.push({ name: "Casos de éxito", item: `${BASE_URL}/#casos` });
    crumbs.push({ name: route.title.split("|")[0].trim(), item: url });
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    });
  }
  if (route.path.startsWith("/casos-exito/")) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: route.title.split("|")[0].trim(),
      description: route.description,
      url,
      image: `${BASE_URL}/og-image.jpg`,
      author: { "@id": `${BASE_URL}/#organization` },
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "es-CO",
    });
  }
  // "<" escapado: evita que un texto cierre el <script> antes de tiempo
  return blocks
    .map((b) => `<script type="application/ld+json"${fromAppSet.has(b) ? " data-prerender-ld" : ""}>${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
}

// Each route with its unique SEO meta data
const routes = [
  {
    path: "/",
    title: "Agencia de Marketing Digital en Cartagena | DT Growth Partners",
    description: "Pauta digital, Meta Ads y desarrollo web en Cartagena. Escalamos tu negocio con estrategias basadas en datos. Agenda una consulta gratis.",
    h1: "Escalamos negocios con IA y ciencia, no suposiciones",
  },
  {
    path: "/servicios/meta-ads",
    title: "Meta Ads en Cartagena | Publicidad en Facebook e Instagram | DT Growth Partners",
    description: "Agencia especializada en Meta Ads en Cartagena. Campañas de anuncios en Facebook e Instagram que generan ventas reales. Resultados medibles.",
  },
  {
    path: "/servicios/desarrollo-web",
    title: "Desarrollo Web en Cartagena | Sitios que Convierten | DT Growth Partners",
    description: "Desarrollo web profesional en Cartagena. Landing pages, tiendas online y sitios web optimizados para SEO y conversión. Cotiza hoy.",
  },
  {
    path: "/servicios/chatbots",
    title: "Chatbots con IA para WhatsApp en Cartagena | DT Growth Partners",
    description: "Chatbots con IA que responden, califican leads y agendan citas 24/7 en WhatsApp e Instagram. Tu mejor vendedor trabaja sin descanso.",
  },
  {
    path: "/servicios/sistemas-automatizaciones",
    title: "Automatizaciones e IA para Empresas en Cartagena | DT Growth Partners",
    description: "Automatiza tu negocio con IA. Flujos, chatbots y agentes inteligentes para empresas en Cartagena. Trabaja menos, crece más.",
  },
  {
    path: "/servicios/sistema-hoteles",
    title: "DT Hotels — Software de Gestión Hotelera (PMS) | DT Growth Partners",
    description: "PMS para hoteles independientes: forecast de ocupación, reservas, pagos, contabilidad diaria y motor de reservas para tu web. Ya operando en hoteles reales.",
  },
  {
    path: "/semillero",
    title: "Semillero DTGP | Programa Remunerado de Talento en Cartagena — DT Growth Partners",
    description: "Únete al Semillero DTGP. Programa presencial remunerado de medio tiempo en el Centro de Convenciones de Cartagena. Trabaja en proyectos reales de pauta digital, diseño, IA y desarrollo con remuneración mensual.",
    h1: "Semillero DTGP — Aprende haciendo en proyectos reales",
  },
  {
    path: "/trabaja-con-nosotros",
    title: "Semillero DTGP | Programa Remunerado de Talento en Cartagena — DT Growth Partners",
    description: "Únete al Semillero DTGP. Programa presencial remunerado de medio tiempo en el Centro de Convenciones de Cartagena. Trabaja en proyectos reales de pauta digital, diseño, IA y desarrollo con remuneración mensual.",
    h1: "Semillero DTGP — Aprende haciendo en proyectos reales",
  },
  {
    path: "/trabajaconnosotros",
    title: "Semillero DTGP | Programa Remunerado de Talento en Cartagena — DT Growth Partners",
    description: "Únete al Semillero DTGP. Programa presencial remunerado de medio tiempo en el Centro de Convenciones de Cartagena. Trabaja en proyectos reales de pauta digital, diseño, IA y desarrollo con remuneración mensual.",
    h1: "Semillero DTGP — Aprende haciendo en proyectos reales",
  },
  {
    path: "/servicios/agencia-marketing-digital-barranquilla",
    title: "Agencia de Marketing Digital en Barranquilla | DT Growth Partners",
    description: "Meta Ads, campañas a WhatsApp, chatbots con IA y desarrollo web para empresas de Barranquilla. Diagnóstico gratis, reuniones virtuales y visitas desde nuestra sede en Cartagena.",
  },
  {
    path: "/politica-de-privacidad",
    title: "Política de Privacidad y Tratamiento de Datos | DT Growth Partners",
    description: "Cómo DT Growth Partners recolecta, usa y protege tus datos personales según la Ley 1581 de 2012 de Colombia y el RGPD. Tus derechos y cómo ejercerlos.",
  },
  {
    path: "/casos-exito/retail-bebidas",
    title: "Caso de Éxito: Retail de Bebidas — De ROAS 1.3x a $29.2M en ventas | DT Growth Partners",
    description: "Cómo transformamos las campañas de Meta Ads de un retail de bebidas en Cartagena, logrando $29.2M COP en ventas y un ROAS de 31x.",
  },
  {
    path: "/casos-exito/escalamiento-trimestral",
    title: "Caso de Éxito: +92% en Ventas con Escalamiento Trimestral | DT Growth Partners",
    description: "Estrategia de escalamiento en Meta Ads: de $65.2M a $125.6M en ventas con 41x ROAS. Caso real de e-commerce en Cartagena.",
  },
  {
    path: "/casos-exito/reconocimiento-local-restaurante",
    title: "Caso de Éxito: 440K Personas Alcanzadas para Restaurante Local | DT Growth Partners",
    description: "Campaña de reconocimiento local en Cartagena: 440 mil personas alcanzadas, +1,303 seguidores con solo $407 de inversión.",
  },
  {
    path: "/servicios/publicidad-digital-cartagena",
    title: "Publicidad Digital en Cartagena | DT Growth Partners",
    description: "Servicios de publicidad digital en Cartagena. Meta Ads, Google Ads, redes sociales. Estrategias integrales para escalar tu negocio con resultados medibles.",
  },
  {
    path: "/servicios/meta-ads-cartagena",
    title: "Meta Ads en Cartagena | DT Growth Partners",
    description: "Expertos en Meta Ads en Cartagena. Gestionamos campañas en Facebook, Instagram y WhatsApp Ads. Más de $500M COP gestionados en pauta digital.",
  },
  {
    path: "/servicios/facebook-ads-cartagena",
    title: "Facebook Ads en Cartagena | DT Growth Partners",
    description: "Servicio de Facebook Ads en Cartagena. Segmentación por barrios, campañas para negocios locales. Restaurantes, comercio y servicios. Resultados medibles.",
  },
  {
    path: "/servicios/agencia-publicidad-cartagena",
    title: "Agencia de Publicidad en Cartagena | DT Growth Partners",
    description: "Agencia de publicidad en Cartagena con enfoque en resultados. Comparamos: agencia vs freelancer vs in-house. Conocemos el mercado cartagenero.",
  },
  {
    path: "/servicios/pauta-digital-cartagena",
    title: "Pauta Digital en Cartagena | DT Growth Partners",
    description: "Servicios de pauta digital en Cartagena con enfoque en retorno medible. Campañas en Meta Ads, Google Ads y otros canales.",
  },
  {
    path: "/servicios/instagram-ads-cartagena",
    title: "Instagram Ads en Cartagena | DT Growth Partners",
    description: "Publicidad en Instagram para negocios en Cartagena. Reels, Stories y Feed Ads para restaurantes, estética, turismo y moda. Resultados medibles.",
  },
  {
    path: "/servicios/publicidad-redes-sociales-cartagena",
    title: "Publicidad en Redes Sociales en Cartagena | DT Growth Partners",
    description: "Campañas de publicidad en redes sociales en Cartagena. Facebook, Instagram, TikTok, WhatsApp. Estrategia multicanal para máximos resultados.",
  },
  {
    path: "/servicios/agencia-marketing-digital-cartagena",
    title: "Agencia de Marketing Digital en Cartagena | DT Growth Partners",
    description: "Agencia de marketing digital en Cartagena. No solo ads: desarrollo web, chatbots, automatización e IA. Enfoque integral para escalar tu negocio.",
  },
  {
    path: "/servicios/campanas-publicitarias-cartagena",
    title: "Campañas Publicitarias en Cartagena | DT Growth Partners",
    description: "Creamos campañas publicitarias en Cartagena enfocadas en resultados. Metodología probada, optimización continua y reportes mensuales detallados.",
  },
  {
    path: "/servicios/whatsapp-marketing-cartagena",
    title: "WhatsApp Marketing en Cartagena | DT Growth Partners",
    description: "WhatsApp Marketing en Cartagena. Campañas de Meta Ads con objetivo WhatsApp: 20-50x mejor CPR vs web. Chatbots, automatización y seguimiento de leads.",
  },
];

/**
 * Casco estático de contenido dentro de #root: los crawlers que no ejecutan
 * JS (Semrush, bots de IA, etc.) ven H1, texto real y enlaces internos.
 * React lo reemplaza al montar, así que el usuario casi nunca lo ve.
 */
const SERVICES_NAV = `
      <h2>Servicios</h2>
      <ul>
        <li><a href="/servicios/meta-ads">Meta Ads en Cartagena</a>: campañas en Facebook, Instagram y WhatsApp que generan leads y ventas medibles.</li>
        <li><a href="/servicios/desarrollo-web">Desarrollo web</a>: sitios, tiendas online y software a medida optimizados para conversión y SEO.</li>
        <li><a href="/servicios/sistemas-automatizaciones">Automatizaciones e IA</a>: flujos que conectan WhatsApp, Gmail, Shopify y tu CRM con agentes inteligentes.</li>
        <li><a href="/servicios/sistema-hoteles">DT Hotels</a>: software de gestión hotelera (PMS) con motor de reservas propio.</li>
        <li><a href="/servicios/publicidad-digital-cartagena">Publicidad digital en Cartagena</a>: estrategia integral multicanal.</li>
      </ul>`;

const HOME_BODY = `
      <p>DT Growth Partners es una agencia de crecimiento en Cartagena, Colombia. Combinamos estrategia, tecnología y datos para escalar marcas con resultados medibles: más de 5 millones de dólares en ventas generadas para nuestros clientes, más de 25 proyectos completados y un retorno promedio de 10x sobre la inversión publicitaria.</p>
      ${SERVICES_NAV}
      <h2>Casos de éxito</h2>
      <ul>
        <li>Tienda de moda: $250K USD en ventas con ROI 4.2x mediante Meta Ads y creative testing estructurado.</li>
        <li>Clínica de estética: $350M COP en ventas generadas con campañas de leads a WhatsApp y ROAS 5.2x.</li>
        <li>Empresa B2B: +320% de cotizaciones con un sitio web enfocado en SEO y automatización.</li>
      </ul>
      <h2>El método DT</h2>
      <p>Un sistema de 3 fases para generar crecimiento real y sostenible: entendemos tu negocio, diseñamos la estrategia y escalamos lo que funciona con optimización continua.</p>
      <h2>Contacto</h2>
      <p>Centro de Convenciones, Cl. 24 #8A-344, Getsemaní, Cartagena de Indias. Lunes a viernes de 8:00 a.m. a 6:00 p.m. Escríbenos a info@dtgrowthpartners.com o al WhatsApp +57 300 718 9383 para agendar una sesión estratégica gratuita de 25 minutos.</p>`;

const SITE_LINKS = `
      <h2>Casos de éxito</h2>
      <ul>${CASES.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>
      <p><a href="/">DT Growth Partners — Agencia de marketing digital en Cartagena</a> · <a href="/servicios/chatbots">Chatbots con IA</a> · <a href="/#nosotros">Nosotros</a> · <a href="/#metodo">El método DT</a> · <a href="/#contacto">Contacto</a> · <a href="/llms.txt">Resumen para asistentes de IA</a></p>`;

function staticShell(route) {
  const extracted = SEO_CONTENT[route.path]?.html;
  if (extracted) {
    // Contenido real de la página; si no trae H1 se agrega el del título
    const h1 = /<h1[ >]/.test(extracted) ? "" : `<h1>${route.h1 ?? route.title.split("|")[0].trim()}</h1>`;
    return `<div id="root"><div style="max-width:760px;margin:0 auto;padding:96px 24px;color:#e6e9f5;font-family:Manrope,system-ui,sans-serif;line-height:1.6;opacity:0;animation:seo-shell-in .5s ease-out .7s forwards">
      <p><a href="/" style="color:#8fd8ff">DT Growth Partners</a></p>
      ${h1}${extracted}
      ${SERVICES_NAV}${SITE_LINKS}
    </div></div>`;
  }
  const h1 = route.h1 ?? route.title.split("|")[0].trim();
  const isHome = route.path === "/";
  const body = isHome
    ? HOME_BODY
    : `
      <p>${route.description}</p>
      ${SERVICES_NAV}
      <p><a href="/">DT Growth Partners — Agencia de marketing digital en Cartagena</a> · <a href="/#casos">Casos de éxito</a> · <a href="/#nosotros">Nosotros</a> · <a href="/#metodo">El método DT</a> · <a href="/#contacto">Contacto</a></p>`;

  // El casco arranca invisible: si React monta rápido nadie lo ve; si la
  // carga es lenta, aparece con fade a los 0.7s como preview del contenido.
  return `<div id="root"><div style="max-width:760px;margin:0 auto;padding:96px 24px;color:#e6e9f5;font-family:Manrope,system-ui,sans-serif;line-height:1.6;opacity:0;animation:seo-shell-in .5s ease-out .7s forwards">
      <p><a href="/" style="color:#8fd8ff">DT Growth Partners</a></p>
      <h1>${h1}</h1>${body}
    </div></div>`;
}

function generateRouteHtml(templateHtml, route) {
  const canonicalUrl = route.path === "/"
    ? `${BASE_URL}/`
    : `${BASE_URL}${route.path}`;

  let html = templateHtml;

  // Replace title
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${route.title}</title>`
  );

  // Replace meta description
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${route.description}" />`
  );

  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Replace og:title
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${route.title}" />`
  );

  // Replace og:description
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${route.description}" />`
  );

  // Replace og:url
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // Replace twitter:title
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${route.title}" />`
  );

  // Replace twitter:description
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${route.description}" />`
  );

  // Inject static SEO content into #root (crawlers without JS see real content)
  html = html.replace(/<div id="root">.*?<\/div>/s, staticShell(route));

  // Keyframe para el fade retardado del casco + schema en el HTML estático
  // (antes solo existía tras ejecutar JS; los bots de IA no lo veían)
  html = html.replace("</head>", `<style>@keyframes seo-shell-in{to{opacity:1}}</style>\n    ${jsonLdFor(route)}\n  </head>`);

  return html;
}

// Read the base template
const templatePath = path.join(distDir, "index.html");
const templateHtml = fs.readFileSync(templatePath, "utf-8");

let count = 0;

for (const route of routes) {
  const html = generateRouteHtml(templateHtml, route);

  if (route.path === "/") {
    // Overwrite the root index.html (already correct but ensure consistency)
    fs.writeFileSync(templatePath, html);
    console.log(`  ✓ /`);
  } else {
    // Create directory and write index.html for each route
    const routeDir = path.join(distDir, route.path);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, "index.html"), html);
    console.log(`  ✓ ${route.path}`);
  }
  count++;
}

console.log(`\n✅ Pre-rendered meta tags for ${count} routes.`);

// llms-full.txt: el texto completo de cada página en Markdown, para que un
// asistente de IA lea todo el sitio en una sola petición.
const toMd = (html) => html
  .replace(/<h([1-6])>(.*?)<\/h\1>/g, (_, n, t) => `\n${"#".repeat(Math.min(+n + 1, 6))} ${t}\n`)
  .replace(/<li>(.*?)<\/li>/g, "- $1")
  .replace(/<blockquote>(.*?)<\/blockquote>/g, "> $1")
  .replace(/<a href="([^"]+)">(.*?)<\/a>/g, (_, h, t) => `[${t}](${h.startsWith("/") ? BASE_URL + h : h})`)
  .replace(/<\/?(p|ul)>/g, "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/\n{3,}/g, "\n\n")
  .trim();
const llmsIntro = fs.readFileSync(path.join(distDir, "llms.txt"), "utf-8").split("\n## ")[0].trim();
const seenFull = new Set();
const sections = routes
  .filter((r) => SEO_CONTENT[r.path] && !seenFull.has(SEO_CONTENT[r.path].html) && seenFull.add(SEO_CONTENT[r.path].html))
  .map((r) => `---\n\n# ${r.title.split("|")[0].trim()}\n\nURL: ${r.path === "/" ? BASE_URL + "/" : BASE_URL + r.path}\n\n${toMd(SEO_CONTENT[r.path].html)}`);
if (sections.length) {
  fs.writeFileSync(path.join(distDir, "llms-full.txt"), `${llmsIntro}\n\n${sections.join("\n\n")}\n`);
  console.log(`✅ llms-full.txt con ${sections.length} páginas.`);
}
