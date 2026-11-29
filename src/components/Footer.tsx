import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";
// En el footer va el logo con el nombre completo: mantiene el reconocimiento
// de "DT Growth Partners" mientras se posiciona DTGP.
import logo from "@/assets/dtgp-logo-nombre.png";

const Footer = () => {
  const { t } = useLanguage();

  // Modo presentación: oculta el botón flotante de WhatsApp durante reuniones.
  // Se activa/desactiva con la tecla "P" y se recuerda mientras dure la sesión.
  const [presentationMode, setPresentationMode] = useState(
    () => typeof window !== "undefined" && sessionStorage.getItem("dt-presentation") === "1"
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "p" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;

      setPresentationMode((prev) => {
        const next = !prev;
        sessionStorage.setItem("dt-presentation", next ? "1" : "0");
        toast(next ? "Modo presentación activado" : "Modo presentación desactivado", {
          description: next
            ? "Botón de WhatsApp oculto. Pulsa \"P\" para mostrarlo."
            : "Botón de WhatsApp visible de nuevo.",
        });
        return next;
      });
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // El flotante de WhatsApp aparece tras scrollear: en el hero de cada página
  // ya hay CTAs a la vista y el botón tapaba elementos al aterrizar.
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowWhatsApp(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative bg-[#07060F]">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex py-2" id="logito">
              <img src={logo} alt="DTGP — DT Growth Partners" width={170} />
            </Link>
            <p className="text-sm text-white/70 font-body font-light leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 space-y-1">
              <p>{t("footer.address")}</p>
              <p>{t("footer.hours")}</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=DT%20Growth%20Partners%2C%20Cl.%2024%20%238A-344%2C%20Getseman%C3%AD%2C%20Cartagena"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 text-[#26BDF0]/80 hover:text-[#26BDF0] transition-colors"
              >
                {t("footer.directions")} ↗
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-5">{t("nav.services")}</h4>
            <ul className="space-y-2.5 text-sm text-white/70 font-body font-light">
              <li>
                <Link to="/servicios/meta-ads" className="hover:text-white transition-colors">
                  Meta Ads Performance
                </Link>
              </li>
              <li>
                <Link to="/servicios/desarrollo-web" className="hover:text-white transition-colors">
                  {t("services.webDev")}
                </Link>
              </li>
              <li>
                <Link to="/servicios/sistemas-automatizaciones" className="hover:text-white transition-colors">
                  {t("services.automation")}
                </Link>
              </li>
              <li>
                <Link to="/servicios/chatbots" className="hover:text-white transition-colors">
                  Chatbots Inteligentes
                </Link>
              </li>
              <li>
                <Link to="/servicios/sistema-hoteles" className="hover:text-white transition-colors">
                  {t("nav.services.hotels")}
                </Link>
              </li>
            </ul>
            {/* Páginas locales: enlazarlas desde todo el sitio les da fuerza en Google */}
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mt-8 mb-4">{t("footer.inCartagena")}</h4>
            <ul className="space-y-2 text-[13px] text-white/55 font-body font-light">
              {[
                ["/servicios/agencia-marketing-digital-cartagena", "Agencia de marketing digital"],
                ["/servicios/meta-ads-cartagena", "Meta Ads"],
                ["/servicios/instagram-ads-cartagena", "Instagram Ads"],
                ["/servicios/whatsapp-marketing-cartagena", "WhatsApp marketing"],
                ["/servicios/pauta-digital-cartagena", "Pauta digital"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-5">{t("footer.company")}</h4>
            <ul className="space-y-2.5 text-sm text-white/70 font-body font-light">
              <li>
                <a href="/#casos" className="hover:text-white transition-colors">
                  {t("nav.cases")}
                </a>
              </li>
              <li>
                <a href="/#nosotros" className="hover:text-white transition-colors">
                  {t("nav.team")}
                </a>
              </li>
              <li>
                <a href="/#metodo" className="hover:text-white transition-colors">
                  {t("method.label")}
                </a>
              </li>
              <li>
                <Link to="/semillero" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <span>Semillero DTGP</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-[#0F76D6]/30 text-[#26BDF0] border border-[#0F76D6]/40">
                    Prácticas
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mb-5">{t("footer.contact")}</h4>
            <ul className="space-y-2.5 text-sm text-white/70 font-body font-light">
              <li>
                <a href="https://wa.me/573007189383" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp +57 300 718 9383
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/dtgrowth" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/DTGrowthPartners" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/dtgrowthpartners/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="mailto:info@dtgrowthpartners.com" className="hover:text-white transition-colors">
                  info@dtgrowthpartners.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ciudades: sede en Cartagena + mercados que se atienden.
            Cada ciudad se enlaza cuando tiene su página real. */}
        <div className="mt-14 pt-10 border-t border-white/10 flex flex-col items-center gap-4 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 shrink-0">
            {t("footer.citiesLabel")}
          </span>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 md:gap-x-3 gap-y-2 font-heading text-lg md:text-xl tracking-[-0.01em]">
            {[
              { city: "Cartagena", hq: true },
              { city: "Barranquilla", href: "/servicios/agencia-marketing-digital-barranquilla" },
              { city: "Bogotá" },
              { city: "Medellín" },
              { city: "Madrid", note: t("footer.spain") },
            ].map((c, i) => (
              <li key={c.city} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="hidden md:inline text-[#26BDF0]/60">·</span>}
                {"href" in c && c.href ? (
                  <Link to={c.href} className="text-white/60 underline decoration-white/20 underline-offset-[6px] hover:text-white hover:decoration-[#26BDF0] transition-colors">
                    {c.city}
                  </Link>
                ) : (
                  <span className={c.hq ? "text-white" : "text-white/60"}>{c.city}</span>
                )}
                {c.hq && (
                  <span className="rounded-full border border-[#26BDF0]/40 bg-[#0F76D6]/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#26BDF0]">
                    {t("footer.hq")}
                  </span>
                )}
                {c.note && <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">{c.note}</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* Firma serif gigante, muy tenue — remate de página */}
        {/* Tamaño en unidades de contenedor (cqi): ocupa justo el ancho del
            footer en cualquier pantalla, sin quedar cortado. */}
        <div aria-hidden className="mt-16 [container-type:inline-size] select-none">
          <div className="font-heading text-white/[0.06] text-[11cqi] leading-none whitespace-nowrap">
            DT Growth Partners
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          <p>© {new Date().getFullYear()} DT Growth Partners · NIT 1143397563. {t("footer.copyright")}</p>
          <p className="mt-3">
            <Link to="/politica-de-privacidad" className="hover:text-white transition-colors">{t("footer.privacy")}</Link>
          </p>
        </div>
        {!presentationMode && (
          /* Wrapper posiciona: .liquid-glass fuerza position:relative y pisaría el fixed */
          <div
            className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
              showWhatsApp ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
          <a
            href="https://api.whatsapp.com/send/?phone=573007189383&text=Hola!%20vengo%20de%20su%20web%20y%20estoy%20interesado%20en%20sus%20servicios%20de%3A&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass w-14 h-14 rounded-full flex items-center justify-center text-white bg-[#07060F]/45 shadow-[0_0_25px_rgba(38,189,240,0.25)] hover:scale-110 hover:shadow-[0_0_35px_rgba(38,189,240,0.45)] transition-all duration-300"
          >
            <img
              src="https://img.icons8.com/ios11/512/FFFFFF/whatsapp.png"
              alt="WhatsApp"
              className="w-8 h-8"
            />
          </a>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
