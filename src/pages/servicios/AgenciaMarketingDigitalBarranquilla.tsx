import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarCheck, Video, MapPin, BarChart3, Target, MessageCircle, Bot, Globe } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Aurora from "@/components/effects/Aurora";
import ContactFormSection from "@/components/home/ContactFormSection";
import FaqSection, { faqSchema, type Faq } from "@/components/FaqSection";

/**
 * Página local de Barranquilla. Sin oficina allá: todo el contenido dice la
 * verdad (sede en Cartagena, atención remota + visitas). No inventar clientes
 * ni cifras locales; cuando haya un caso real en Barranquilla, agregarlo aquí.
 */

const WA = "https://wa.me/573007189383?text=" + encodeURIComponent("Hola, tengo una empresa en Barranquilla y quiero información sobre sus servicios.");

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 26, filter: "blur(5px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const HOW = [
  { icon: CalendarCheck, title: "Diagnóstico gratis de 25 minutos", text: "Revisamos por videollamada tu negocio, tus campañas actuales y tus números. Sales con un plan claro aunque no trabajes con nosotros." },
  { icon: Video, title: "Reuniones virtuales constantes", text: "Según el plan, nos reunimos cada mes, cada quince días o cada semana. Tu equipo y el nuestro trabajan sobre los mismos datos." },
  { icon: MapPin, title: "Visitas cuando el proyecto lo pide", text: "Nuestra sede está en Cartagena, a unas dos horas por carretera. Vamos a Barranquilla para arranques, sesiones de estrategia o producción de contenido." },
  { icon: BarChart3, title: "Reportes con métricas de negocio", text: "Costo por lead, costo por venta, ROAS y ventas. No likes ni alcance: lo que de verdad mueve tu negocio." },
];

const SERVICES = [
  { icon: Target, title: "Meta Ads en Barranquilla", text: "Campañas en Facebook e Instagram segmentadas por Barranquilla, su área metropolitana o un radio alrededor de tu negocio, con testing de creativos y escalamiento.", href: "/servicios/meta-ads" },
  { icon: MessageCircle, title: "Campañas a WhatsApp", text: "Anuncios que llevan al cliente directo a tu WhatsApp, donde ya compra. Ideal para negocios que cierran ventas conversando.", href: "/servicios/whatsapp-marketing-cartagena" },
  { icon: Bot, title: "Chatbots con IA", text: "Un asistente que responde en segundos, califica leads y agenda citas por WhatsApp e Instagram, 24/7, y pasa a tu equipo cuando hay una venta que cerrar.", href: "/servicios/chatbots" },
  { icon: Globe, title: "Desarrollo web", text: "Sitios, landing pages y tiendas online rápidos y pensados para convertir, conectados a tus campañas y a tu CRM.", href: "/servicios/desarrollo-web" },
];

const SECTORS = ["Salud y estética", "Restaurantes", "Retail y e-commerce", "Fitness", "Hoteles y turismo", "Servicios profesionales"];

const CASES = [
  { href: "/casos-exito/retail-bebidas", tag: "Retail de bebidas", title: "De ROAS 1.3x a $29.2M COP en ventas", text: "Reestructuramos campañas que no convertían en 60 días." },
  { href: "/casos-exito/escalamiento-trimestral", tag: "E-commerce", title: "+92% en ventas en 6 meses", text: "De $65.2M a $125.6M COP escalando con ROAS de 41x." },
  { href: "/casos-exito/reconocimiento-local-restaurante", tag: "Restaurante local", title: "440 mil personas alcanzadas", text: "Campaña hipersegmentada por zonas con $407 USD." },
];

const PLANS = [
  { name: "Starter", price: "$2.000.000", text: "Para negocios que empiezan con publicidad digital: reunión mensual 1:1, pruebas A/B, segmentación y reporte mensual." },
  { name: "Growth", price: "$3.500.000", text: "Para crecer con constancia: reunión quincenal, contenido publicitario, optimización de embudos y análisis de competencia.", featured: true },
  { name: "Scale", price: "$5.000.000", text: "Para escalar fuerte: reunión semanal, administración total, contenido multimedia, remarketing avanzado y consultoría 1:1." },
];

const faqs: Faq[] = [
  {
    question: "¿DT Growth Partners tiene oficina en Barranquilla?",
    answer: "No. Nuestra sede está en el Centro de Convenciones de Cartagena. Atendemos empresas de Barranquilla con reuniones virtuales y visitas presenciales cuando el proyecto lo requiere; Cartagena está a unas dos horas por carretera.",
  },
  {
    question: "¿Cómo es trabajar con una agencia que no está en Barranquilla?",
    answer: "En la práctica, igual que con una local: la gestión de campañas, los reportes y la mayoría de reuniones son virtuales en cualquier caso. Arrancamos con un diagnóstico por videollamada y, según el plan, nos reunimos cada mes, cada quince días o cada semana.",
  },
  {
    question: "¿Pueden mostrar mis anuncios solo en Barranquilla o en ciertas zonas?",
    answer: "Sí. En Meta Ads podemos segmentar por ciudad, por un radio alrededor de tu negocio o por varias ubicaciones, incluyendo Soledad, Puerto Colombia, Malambo y el resto del área metropolitana o del Atlántico.",
  },
  {
    question: "¿Cuánto cuesta la gestión de Meta Ads para una empresa de Barranquilla?",
    answer: "Los mismos planes que en Cartagena: Starter $2.000.000 COP, Growth $3.500.000 COP y Scale $5.000.000 COP al mes, más el 10% de la inversión en anuncios. Sin permanencias. Desarrollo web, chatbots y automatizaciones se cotizan por proyecto.",
  },
  {
    question: "¿En cuánto tiempo se ven resultados?",
    answer: "Con campañas de pauta, los primeros leads suelen llegar en los primeros días. La optimización estable toma entre 4 y 8 semanas, mientras probamos creativos, audiencias y ofertas. Los proyectos web y de automatización tardan entre 2 y 6 semanas.",
  },
  {
    question: "¿Cómo empiezo?",
    answer: "Escríbenos por WhatsApp al +57 300 718 9383 o llena el formulario de esta página. Agendamos un diagnóstico gratuito de 25 minutos, sin compromiso.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Agencia de marketing digital en Barranquilla",
  serviceType: ["Meta Ads", "WhatsApp marketing", "Chatbots con IA", "Desarrollo web"],
  provider: { "@id": "https://dtgrowthpartners.com/#organization" },
  areaServed: { "@type": "City", name: "Barranquilla", containedInPlace: { "@type": "Country", name: "Colombia" } },
  description: "Meta Ads, campañas a WhatsApp, chatbots con IA y desarrollo web para empresas de Barranquilla y su área metropolitana, desde nuestra sede en Cartagena.",
  url: "https://dtgrowthpartners.com/servicios/agencia-marketing-digital-barranquilla",
};

const Kicker = ({ children }: { children: string }) => (
  <span className="block font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#26BDF0] mb-4">{children}</span>
);

const AgenciaMarketingDigitalBarranquilla = () => (
  <div className="min-h-screen bg-[#07060F]">
    <SEO
      title="Agencia de Marketing Digital en Barranquilla | DT Growth Partners"
      description="Meta Ads, campañas a WhatsApp, chatbots con IA y desarrollo web para empresas de Barranquilla. Diagnóstico gratis, reuniones virtuales y visitas desde nuestra sede en Cartagena."
      canonical="https://dtgrowthpartners.com/servicios/agencia-marketing-digital-barranquilla"
      jsonLd={[serviceSchema, faqSchema(faqs)]}
    />
    <Navigation />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden -mt-16">
        <Aurora
          blobs={[
            { color: "blue", className: "top-[6%] left-[-140px] w-[560px] h-[560px] opacity-30" },
            { color: "cyan", className: "top-[30%] right-[8%] w-[520px] h-[520px] opacity-25", delay: "-6s" },
          ]}
        />
        <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20 pt-44 md:pt-52 pb-20">
          <motion.div {...fade(0.1)}><Kicker>{"// Barranquilla"}</Kicker></motion.div>
          <motion.h1 {...fade(0.2)} className="font-heading font-normal text-white text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.98] tracking-[-0.03em] max-w-5xl">
            Agencia de marketing digital para empresas en <span className="gradient-text font-semibold">Barranquilla</span>
          </motion.h1>
          <motion.p {...fade(0.3)} className="mt-6 max-w-2xl font-body text-base md:text-lg font-light leading-relaxed text-white/80">
            Meta Ads, campañas a WhatsApp, chatbots con IA y desarrollo web para negocios de Barranquilla y su área
            metropolitana. Trabajamos desde nuestra sede en Cartagena, con reuniones virtuales constantes y visitas
            cuando el proyecto lo pide.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-9 flex flex-wrap gap-3">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm md:text-base font-medium text-black font-body transition-transform hover:scale-[1.03]">
              Diagnóstico gratis por WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#planes" className="inline-flex items-center gap-2 liquid-glass rounded-full px-7 py-3.5 text-sm md:text-base font-medium text-white font-body bg-black/30 transition-transform hover:scale-[1.03]">
              Ver planes y precios
            </a>
          </motion.div>
          <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap gap-2">
            {["Sede en Cartagena · a 2 h", "Reuniones virtuales", "Visitas presenciales", "Sin permanencias"].map((c) => (
              <span key={c} className="liquid-glass rounded-full px-4 py-1.5 text-[11px] md:text-xs text-white/90 font-body bg-black/30">{c}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div {...fade()}><Kicker>{"// Cómo trabajamos"}</Kicker></motion.div>
          <motion.h2 {...fade(0.1)} className="font-heading font-normal text-white text-4xl md:text-6xl leading-[1] tracking-[-0.024em] max-w-3xl">
            Cerca de tu equipo, aunque estemos en Cartagena
          </motion.h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {HOW.map((h, i) => (
              <motion.div key={h.title} {...fade(0.1 + i * 0.08)} className="liquid-glass rounded-[1.5rem] bg-[#0a0918]/70 p-7">
                <h.icon className="h-6 w-6 text-[#26BDF0]" strokeWidth={1.5} />
                <h3 className="mt-5 font-heading text-xl text-white">{h.title}</h3>
                <p className="mt-3 font-body text-sm font-light leading-relaxed text-white/70">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div {...fade()}><Kicker>{"// Servicios en Barranquilla"}</Kicker></motion.div>
          <motion.h2 {...fade(0.1)} className="font-heading font-normal text-white text-4xl md:text-6xl leading-[1] tracking-[-0.024em] max-w-3xl">
            Lo que hacemos por tu negocio
          </motion.h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <motion.div key={s.title} {...fade(0.1 + i * 0.08)}>
                <Link to={s.href} className="group block h-full liquid-glass rounded-[1.5rem] bg-[#0a0918]/70 p-8 transition-colors hover:bg-[#0F76D6]/10">
                  <div className="flex items-start justify-between gap-4">
                    <s.icon className="h-7 w-7 text-[#26BDF0]" strokeWidth={1.5} />
                    <ArrowUpRight className="h-5 w-5 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl text-white">{s.title}</h3>
                  <p className="mt-3 font-body text-sm md:text-base font-light leading-relaxed text-white/70">{s.text}</p>
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div {...fade(0.2)} className="mt-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">Sectores donde tenemos experiencia</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SECTORS.map((s) => (
                <span key={s} className="rounded-full border border-white/15 px-4 py-1.5 font-body text-sm text-white/80">{s}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Casos */}
      <section className="relative py-20 md:py-28">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div {...fade()}><Kicker>{"// Resultados en la Costa Caribe"}</Kicker></motion.div>
          <motion.h2 {...fade(0.1)} className="font-heading font-normal text-white text-4xl md:text-6xl leading-[1] tracking-[-0.024em] max-w-3xl">
            Casos reales, con números verificables
          </motion.h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {CASES.map((c, i) => (
              <motion.div key={c.href} {...fade(0.1 + i * 0.08)}>
                <Link to={c.href} className="group block h-full liquid-glass rounded-[1.5rem] bg-[#0a0918]/70 p-7 transition-colors hover:bg-[#0F76D6]/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#26BDF0]">{c.tag}</span>
                  <h3 className="mt-4 font-heading text-2xl leading-tight text-white">{c.title}</h3>
                  <p className="mt-3 font-body text-sm font-light text-white/70">{c.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-body text-sm text-white/80 group-hover:text-white">Ver el caso <ArrowUpRight className="h-4 w-4" /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="relative py-20 md:py-28 scroll-mt-24">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div {...fade()}><Kicker>{"// Planes de Meta Ads"}</Kicker></motion.div>
          <motion.h2 {...fade(0.1)} className="font-heading font-normal text-white text-4xl md:text-6xl leading-[1] tracking-[-0.024em] max-w-3xl">
            Precios claros, sin permanencias
          </motion.h2>
          <motion.p {...fade(0.15)} className="mt-5 max-w-2xl font-body text-sm md:text-base font-light text-white/70">
            Los mismos planes que en Cartagena. A cada uno se suma el 10% de la inversión en anuncios. Desarrollo web,
            chatbots y automatizaciones se cotizan por proyecto.
          </motion.p>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {PLANS.map((p, i) => (
              <motion.div
                key={p.name}
                {...fade(0.1 + i * 0.08)}
                className={`liquid-glass rounded-[1.5rem] p-8 ${p.featured ? "bg-[#0F76D6]/15 border border-[#26BDF0]/30" : "bg-[#0a0918]/70"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-2xl text-white">Plan {p.name}</h3>
                  {p.featured && <span className="rounded-full bg-white px-3 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-black">Más popular</span>}
                </div>
                <p className="mt-6 font-heading text-4xl text-white">{p.price}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">COP/mes + 10% de la inversión</p>
                <p className="mt-6 font-body text-sm font-light leading-relaxed text-white/75">{p.text}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fade(0.2)} className="mt-10">
            <Link to="/servicios/meta-ads" className="inline-flex items-center gap-1.5 font-body text-sm text-[#26BDF0] hover:underline">
              Ver el detalle completo de cada plan <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      {/* CTA */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <Aurora blobs={[{ color: "blue", className: "top-[-80px] left-[30%] w-[560px] h-[560px] opacity-25" }]} />
        <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
          <motion.h2 {...fade()} className="font-heading font-normal text-white text-4xl md:text-6xl leading-[1] tracking-[-0.024em]">
            ¿Tu empresa está en Barranquilla?
          </motion.h2>
          <motion.p {...fade(0.1)} className="mt-5 font-body text-base font-light text-white/75">
            Agenda un diagnóstico gratuito de 25 minutos. Revisamos tu caso y te decimos con honestidad si podemos ayudarte.
          </motion.p>
          <motion.div {...fade(0.2)} className="mt-8">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-body text-base font-medium text-black transition-transform hover:scale-[1.03]">
              Hablemos por WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      <ContactFormSection />
    </main>
    <Footer />
  </div>
);

export default AgenciaMarketingDigitalBarranquilla;
