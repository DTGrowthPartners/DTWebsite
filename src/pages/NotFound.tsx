import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/context/LanguageContext";

const TEXT = {
  es: {
    title: "Página no encontrada | DT Growth Partners",
    kicker: "Error 404",
    heading: "Esta página no existe",
    body: "Puede que el enlace esté mal escrito o que la página se haya movido. Te dejamos por dónde seguir:",
    home: "Volver al inicio",
    whatsapp: "Escríbenos por WhatsApp",
    links: [
      { href: "/servicios/meta-ads", label: "Meta Ads" },
      { href: "/servicios/desarrollo-web", label: "Desarrollo web" },
      { href: "/servicios/chatbots", label: "Chatbots con IA" },
      { href: "/servicios/sistemas-automatizaciones", label: "Automatizaciones" },
      { href: "/#casos", label: "Casos de éxito" },
    ],
  },
  en: {
    title: "Page not found | DT Growth Partners",
    kicker: "Error 404",
    heading: "This page doesn't exist",
    body: "The link may be mistyped or the page may have moved. Here's where to go next:",
    home: "Back to home",
    whatsapp: "Message us on WhatsApp",
    links: [
      { href: "/servicios/meta-ads", label: "Meta Ads" },
      { href: "/servicios/desarrollo-web", label: "Web development" },
      { href: "/servicios/chatbots", label: "AI chatbots" },
      { href: "/servicios/sistemas-automatizaciones", label: "Automations" },
      { href: "/#casos", label: "Case studies" },
    ],
  },
};

const NotFound = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const t = TEXT[language === "en" ? "en" : "es"];

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07060F] px-6 text-white">
      <Helmet>
        <title>{t.title}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="pointer-events-none absolute -top-40 right-[10%] h-[520px] w-[520px] rounded-full bg-[#0F76D6] opacity-20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-[-80px] h-[460px] w-[460px] rounded-full bg-[#26BDF0] opacity-15 blur-[120px]" />

      <div className="relative z-10 max-w-xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#26BDF0]">{t.kicker}</span>
        <h1 className="mt-4 font-heading text-4xl font-normal tracking-[-0.02em] md:text-6xl">{t.heading}</h1>
        <p className="mt-5 font-body text-sm font-light text-white/70 md:text-base">{t.body}</p>
        <p className="mt-2 break-all font-mono text-xs text-white/40">{pathname}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90">
            {t.home}
          </a>
          <a
            href="https://wa.me/573007189383"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
          >
            {t.whatsapp}
          </a>
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 font-body text-sm text-white/60">
          {t.links.map((l) => (
            <a key={l.href} href={l.href} className="underline-offset-4 hover:text-white hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
};

export default NotFound;
