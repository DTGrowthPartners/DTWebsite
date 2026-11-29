import { useState, useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/LanguageContext";
import RotatingWord from "@/components/effects/RotatingWord";
import Aurora from "@/components/effects/Aurora";
import { Send, CheckCircle, XCircle, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { trackFormLead } from "@/lib/analytics";

// Declarar grecaptcha en el scope global
declare global {
  interface Window {
    grecaptcha: {
      render: (container: string | HTMLElement, parameters: {
        sitekey: string;
        theme?: 'light' | 'dark';
        size?: 'compact' | 'normal';
        callback?: (response: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
      }) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
      ready: (callback: () => void) => void;
    };
  }
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

const ContactFormSection = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [recaptchaToken, setRecaptchaToken] = useState<string>("");
  // Autorización de tratamiento de datos (Ley 1581 de 2012)
  const [privacyOk, setPrivacyOk] = useState(false);
  const [recaptchaError, setRecaptchaError] = useState<string>("");
  const recaptchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  /* GSAP: reveals escalonados de la sección */
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".cf-rev", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%", once: true },
      });

      gsap.from(".cf-chip", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 68%", once: true },
      });

      gsap.from(".cf-field", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 82%", once: true },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Site key de reCAPTCHA desde variables de entorno
  const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "6Lfcok8sAAAAAIEAjC1Q56__W7ao4VYxyGOQ6iLD";

  useEffect(() => {
    // Cargar el widget de reCAPTCHA cuando el componente se monta
    const loadRecaptcha = () => {
      if (window.grecaptcha && recaptchaRef.current && widgetIdRef.current === null) {
        try {
          widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, {
            sitekey: RECAPTCHA_SITE_KEY,
            theme: 'dark',
            size: 'normal',
            callback: (token: string) => {
              setRecaptchaToken(token);
              setRecaptchaError("");
            },
            'expired-callback': () => {
              setRecaptchaToken("");
              setRecaptchaError("El reCAPTCHA ha expirado. Por favor, inténtalo de nuevo.");
            },
            'error-callback': () => {
              setRecaptchaToken("");
              setRecaptchaError("Error al cargar reCAPTCHA. Verifica tu conexión.");
            }
          });
        } catch (error) {
          console.error('Error al cargar reCAPTCHA:', error);
          setRecaptchaError("Error al inicializar reCAPTCHA. Por favor, recarga la página.");
        }
      }
    };

    // Carga diferida: el script de Google (~0,5 MB) solo se pide cuando el
    // formulario está cerca de verse, no en cada página al abrir la web.
    const ready = () => window.grecaptcha?.ready(loadRecaptcha);
    const inject = () => {
      if (window.grecaptcha?.render) return ready();
      if (!document.getElementById("recaptcha-api")) {
        (window as any).__onRecaptchaLoad = () => (window as any).__recaptchaCbs?.forEach((f: () => void) => f());
        const s = document.createElement("script");
        s.id = "recaptcha-api";
        s.src = "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit&hl=es";
        s.async = true;
        document.head.appendChild(s);
      }
      ((window as any).__recaptchaCbs ||= []).push(ready);
    };

    const el = recaptchaRef.current;
    if (!el || !("IntersectionObserver" in window)) { inject(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); inject(); }
    }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [RECAPTCHA_SITE_KEY]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openWhatsApp = (data: FormData) => {
    const whatsappMessage = `Hola! Soy ${data.firstName} ${data.lastName}.${data.company ? ` De la empresa ${data.company}.` : ""}${data.message ? ` ${data.message}` : ""} Mi correo es ${data.email}${data.phone ? ` y mi teléfono es ${data.phone}` : ""}.`;
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=573007189383&text=${encodeURIComponent(whatsappMessage)}&type=phone_number&app_absent=0`;
    window.open(whatsappUrl, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!privacyOk) {
      alert(t("contact.privacyError"));
      return;
    }

    // Validar que el usuario haya completado el reCAPTCHA
    if (!recaptchaToken) {
      alert(t("contact.recaptchaError") || "Por favor, completa el reCAPTCHA para continuar.");
      return;
    }

    setStatus("sending");

    const formDataCopy = { ...formData };

    try {
      const response = await fetch(
        "https://os.dtgrowthpartners.com/api/crm/leads/public",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone || undefined,
            company: formData.company || undefined,
            message: formData.message || undefined,
            source: "website",
            sourceDetail: "contact-form",
            recaptchaToken: recaptchaToken, // Enviar el token al backend
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });
        setRecaptchaToken("");
        // Resetear el widget de reCAPTCHA
        if (widgetIdRef.current !== null && window.grecaptcha) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
        // El lead ya quedó guardado en el CRM: recién aquí es una conversión.
        trackFormLead({ has_company: Boolean(formDataCopy.company), has_phone: Boolean(formDataCopy.phone) });
        openWhatsApp(formDataCopy);
      } else {
        setStatus("error");
        // Resetear el widget de reCAPTCHA en caso de error
        if (widgetIdRef.current !== null && window.grecaptcha) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
        setRecaptchaToken("");
      }
    } catch {
      setStatus("error");
      // Resetear el widget de reCAPTCHA en caso de error
      if (widgetIdRef.current !== null && window.grecaptcha) {
        window.grecaptcha.reset(widgetIdRef.current);
      }
      setRecaptchaToken("");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setRecaptchaToken("");
    setRecaptchaError("");
    // Resetear el widget de reCAPTCHA
    if (widgetIdRef.current !== null && window.grecaptcha) {
      window.grecaptcha.reset(widgetIdRef.current);
    }
  };

  if (status === "success") {
    return (
      <section id="contacto" className="relative bg-black py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="liquid-glass rounded-[1.25rem] p-12 space-y-6">
              <div className="liquid-glass w-20 h-20 mx-auto rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-white text-4xl tracking-[-0.02em]">{t("contact.successTitle")}</h3>
              <p className="text-sm md:text-base text-white/80 font-body font-light">
                {t("contact.successMessage")}
              </p>
              <button
                onClick={resetForm}
                className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white font-body"
              >
                {t("contact.submit")}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section id="contacto" className="relative bg-black py-24 md:py-32">
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="liquid-glass rounded-[1.25rem] p-12 space-y-6">
              <div className="liquid-glass w-20 h-20 mx-auto rounded-full flex items-center justify-center">
                <XCircle className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-white text-4xl tracking-[-0.02em]">{t("contact.errorTitle")}</h3>
              <p className="text-sm md:text-base text-white/80 font-body font-light">
                {t("contact.errorMessage")}
              </p>
              <button
                onClick={resetForm}
                className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white font-body"
              >
                {t("contact.submit")}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const fieldCls =
    "w-full h-12 bg-white/[0.06] border border-white/15 rounded-xl px-4 text-base text-white font-body font-light placeholder:text-white/30 hover:border-white/30 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-[#26BDF0]/70 focus-visible:border-[#26BDF0]/70 transition-colors duration-300";
  const labelCls = "font-body text-[13px] font-medium text-white/75";

  return (
    <section id="contacto" ref={sectionRef} className="relative bg-[#07060F] py-24 md:py-32 overflow-hidden">
      <Aurora
        blobs={[
          { color: "blue", className: "bottom-[10%] left-[20%] w-[600px] h-[600px] opacity-25" },
          { color: "purple", className: "top-[10%] right-[10%] w-[480px] h-[480px] opacity-20", delay: "-5s" },
        ]}
      />
      <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16 lg:px-20">
        <span className="cf-rev block text-sm font-body text-white/80">{`// ${t("footer.contact")}`}</span>
        <h2 className="cf-rev mt-6 font-heading font-normal text-white text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.95] tracking-[-0.024em] max-w-4xl">
          {t("contact.title")} <RotatingWord words={t("contact.rotating").split("|")} interval={3300} className="font-semibold" />
        </h2>
        <p className="cf-rev mt-5 text-sm md:text-base text-white/80 font-body font-light max-w-xl">
          {t("contact.subtitle")}
        </p>

        {/* Canales directos como chips horizontales */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="https://api.whatsapp.com/send/?phone=573007189383&text=Hola!%20vengo%20de%20su%20web%20y%20estoy%20interesado%20en%20sus%20servicios%20de%3A&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="cf-chip liquid-glass rounded-full px-4 py-2 flex items-center gap-2 text-sm text-white font-body transition-transform duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> +57 300 718 9383
          </a>
          <a
            href="mailto:info@dtgrowthpartners.com"
            className="cf-chip liquid-glass rounded-full px-4 py-2 flex items-center gap-2 text-sm text-white font-body transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} /> info@dtgrowthpartners.com
          </a>
        </div>

        {/* Formulario editorial: campos subrayados, sin cajas */}
        <form ref={formRef} onSubmit={handleSubmit} className="mt-14 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-9">
            <div className="cf-field space-y-1.5">
              <label htmlFor="firstName" className={labelCls}>{t("contact.firstName")} *</label>
              <Input id="firstName" name="firstName" type="text" required value={formData.firstName} onChange={handleChange} className={fieldCls} />
            </div>
            <div className="cf-field space-y-1.5">
              <label htmlFor="lastName" className={labelCls}>{t("contact.lastName")} *</label>
              <Input id="lastName" name="lastName" type="text" required value={formData.lastName} onChange={handleChange} className={fieldCls} />
            </div>
            <div className="cf-field space-y-1.5">
              <label htmlFor="email" className={labelCls}>{t("contact.email")} *</label>
              <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className={fieldCls} />
            </div>
            <div className="cf-field space-y-1.5">
              <label htmlFor="phone" className={labelCls}>{t("contact.phone")}</label>
              <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className={fieldCls} />
            </div>
            <div className="cf-field space-y-1.5 md:col-span-2">
              <label htmlFor="company" className={labelCls}>{t("contact.company")}</label>
              <Input id="company" name="company" type="text" value={formData.company} onChange={handleChange} className={fieldCls} />
            </div>
            <div className="cf-field space-y-1.5 md:col-span-2">
              <label htmlFor="message" className={labelCls}>{t("contact.message")}</label>
              <Textarea id="message" name="message" rows={3} value={formData.message} onChange={handleChange} placeholder={t("contact.messagePlaceholder")} className={`${fieldCls} h-auto py-3 resize-none min-h-[110px]`} />
            </div>
          </div>

          {/* Autorización de tratamiento de datos */}
          <div className="cf-field mt-8">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                required
                type="checkbox"
                name="privacy"
                checked={privacyOk}
                onChange={(e) => setPrivacyOk(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-white/20 bg-black/40 accent-[#0F76D6]"
              />
              <span className="text-xs text-white/65 leading-relaxed font-body font-light">
                {t("contact.privacyPre")}{" "}
                <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="text-[#26BDF0] underline-offset-2 hover:underline">
                  {t("contact.privacyLink")}
                </a>
                .
              </span>
            </label>
          </div>

          {/* reCAPTCHA */}
          <div className="cf-field mt-6">
            <div ref={recaptchaRef}></div>
            {recaptchaError && <p className="mt-2 text-sm text-red-400">{recaptchaError}</p>}
          </div>

          <div className="cf-field mt-10">
            <Button
              type="submit"
              size="lg"
              className="rounded-full bg-white text-black font-body font-medium text-base px-10 h-14 hover:bg-white/90"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                t("contact.sending")
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  {t("contact.submit")}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactFormSection;
