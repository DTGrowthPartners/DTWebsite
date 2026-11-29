import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import ServicesHorizontal from "@/components/home/ServicesHorizontal";
import WebsMarquee from "@/components/home/WebsMarquee";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import MethodSection from "@/components/home/MethodSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import ContactFormSection from "@/components/home/ContactFormSection";
import { FadeInView } from "@/components/animations";
import CurtainReveal from "@/components/effects/CurtainReveal";
import FaqSection, { faqSchema, type Faq } from "@/components/FaqSection";

const homeFaqs: Faq[] = [
  {
    question: "¿Qué hace DT Growth Partners?",
    answer: "Somos una agencia de crecimiento en Cartagena, Colombia. Hacemos publicidad en Meta Ads (Facebook, Instagram y WhatsApp), desarrollo web, chatbots con IA para WhatsApp e Instagram, automatizaciones y software de gestión hotelera (DT Hotels).",
  },
  {
    question: "¿Dónde están ubicados y en qué horario atienden?",
    answer: "Estamos en el Centro de Convenciones de Cartagena (Cl. 24 #8A-344, Getsemaní). Atendemos de lunes a viernes de 8:00 a.m. a 6:00 p.m., y por WhatsApp al +57 300 718 9383.",
  },
  {
    question: "¿Qué resultados han logrado para sus clientes?",
    answer: "Más de 5 millones de dólares en ventas generadas para clientes, más de 25 proyectos completados y un ROI promedio de 10x. Entre los casos publicados: un retail de bebidas que pasó de ROAS 1.3x a $29.2M COP en ventas, y un e-commerce que creció 92% en ventas en 6 meses.",
  },
  {
    question: "¿Cuánto cuesta trabajar con DT Growth Partners?",
    answer: "La gestión de Meta Ads tiene planes desde $2.000.000 COP al mes más el 10% de la inversión en anuncios. Desarrollo web, chatbots y automatizaciones se cotizan según el proyecto después de una sesión de diagnóstico.",
  },
  {
    question: "¿Cómo empiezo?",
    answer: "Agenda una sesión estratégica gratuita de 25 minutos, sin compromiso, por el formulario de contacto o escribiéndonos por WhatsApp al +57 300 718 9383.",
  },
];

// La organización (MarketingAgency) va en el HTML pre-renderizado de todas
// las páginas (scripts/prerender-meta.js); aquí solo el FAQ de la home.

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Agencia de Marketing Digital en Cartagena | DT Growth Partners"
        description="Pauta digital, Meta Ads y desarrollo web en Cartagena. Escalamos tu negocio con estrategias basadas en datos. Agenda una consulta gratis."
        canonical="https://dtgrowthpartners.com/"
        jsonLd={faqSchema(homeFaqs)}
      />
      <Navigation />
      <main>
        {/* El hero conserva su propia animación de entrada al cargar. */}
        <HeroSection />

        {/* Scroll horizontal pineado (no envolver: gestiona su propio scroll). */}
        <ServicesHorizontal />

        {/* Marquee de webs reales impulsado por el scroll */}
        <WebsMarquee />

        {/* Reveals al hacer scroll (framer-motion, se dispara una vez en viewport). */}
        <FadeInView><CaseStudiesSection /></FadeInView>
        {/* Cortina estilo swipe-slider al entrar desde Casos de Éxito */}
        <CurtainReveal><MethodSection /></CurtainReveal>
        <FadeInView><TeamSection /></FadeInView>
        {/* Cortina estilo swipe-slider al entrar desde Equipo */}
        <CurtainReveal><TestimonialsSection /></CurtainReveal>
        <FadeInView><CTASection /></FadeInView>
        <FaqSection faqs={homeFaqs} />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
