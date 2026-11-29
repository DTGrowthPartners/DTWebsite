import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "./context/LanguageContext";
import SmoothScroll, { scrollToTarget } from "./lib/smooth-scroll";
import { initConversionTracking } from "./lib/analytics";
import { useEffect, lazy, Suspense } from "react";
import Index from "./pages/Index";
const MetaAds = lazy(() => import("./pages/MetaAds"));
const DesarrolloWeb = lazy(() => import("./pages/DesarrolloWeb"));
const SistemasAutomatizaciones = lazy(() => import("./pages/SistemasAutomatizaciones"));
const ChatbotsIA = lazy(() => import("./pages/ChatbotsIA"));
const SistemaHoteles = lazy(() => import("./pages/SistemaHoteles"));
const CaseStudyRetailLicores = lazy(() => import("./pages/CaseStudyRetailLicores"));
const CaseStudyEscalamientoTrimestral = lazy(() => import("./pages/CaseStudyEscalamientoTrimestral"));
const CaseStudyRestaurante = lazy(() => import("./pages/CaseStudyRestaurante"));
const Semillero = lazy(() => import("./pages/Semillero"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PoliticaPrivacidad = lazy(() => import("./pages/PoliticaPrivacidad"));

// SEO Service Pages (lazy loaded)
const PublicidadDigitalCartagena = lazy(() => import("./pages/servicios/PublicidadDigitalCartagena"));
const MetaAdsCartagena = lazy(() => import("./pages/servicios/MetaAdsCartagena"));
const FacebookAdsCartagena = lazy(() => import("./pages/servicios/FacebookAdsCartagena"));
const AgenciaPublicidadCartagena = lazy(() => import("./pages/servicios/AgenciaPublicidadCartagena"));
const PautaDigitalCartagena = lazy(() => import("./pages/servicios/PautaDigitalCartagena"));
const InstagramAdsCartagena = lazy(() => import("./pages/servicios/InstagramAdsCartagena"));
const PublicidadRedesSocialesCartagena = lazy(() => import("./pages/servicios/PublicidadRedesSocialesCartagena"));
const AgenciaMarketingDigitalCartagena = lazy(() => import("./pages/servicios/AgenciaMarketingDigitalCartagena"));
const CampanasPublicitariasCartagena = lazy(() => import("./pages/servicios/CampanasPublicitariasCartagena"));
const WhatsAppMarketingCartagena = lazy(() => import("./pages/servicios/WhatsAppMarketingCartagena"));
const AgenciaMarketingDigitalBarranquilla = lazy(() => import("./pages/servicios/AgenciaMarketingDigitalBarranquilla"));

const queryClient = new QueryClient();

declare global {
  interface Window {
    fbq: (action: string, event: string, params?: Record<string, unknown>) => void;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();

  // Tracking de conversiones (clics a WhatsApp, teléfono y correo) hacia
  // dataLayer/GA4. Es idempotente, así que basta con montarlo una vez.
  useEffect(() => {
    initConversionTracking();
  }, []);

  useEffect(() => {
    // Reinicia el scroll al cambiar de ruta usando Lenis si está activo.
    scrollToTarget(0, { immediate: true });
  }, [pathname]);

  // Dispara el evento PageView del Meta Pixel
  useEffect(() => {
    const trackPageView = () => {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
      }
    };

    // Pequeño delay para asegurar que el pixel esté cargado
    const timer = setTimeout(trackPageView, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <SmoothScroll>
            <ScrollToTop />
            <Suspense fallback={<div className="min-h-screen bg-black" />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/about-me" element={<Navigate to="/#servicios" replace />} />
                <Route path="/gestion-de-anuncios" element={<Navigate to="/servicios/meta-ads" replace />} />
                <Route path="/servicios/meta-ads" element={<MetaAds />} />
                <Route path="/servicios/desarrollo-web" element={<DesarrolloWeb />} />
                <Route path="/servicios/sistemas-automatizaciones" element={<SistemasAutomatizaciones />} />
                <Route path="/servicios/chatbots" element={<ChatbotsIA />} />
                <Route path="/servicios/sistema-hoteles" element={<SistemaHoteles />} />
                <Route path="/sistemaHoteles" element={<Navigate to="/servicios/sistema-hoteles" replace />} />
                <Route path="/sistemahoteles" element={<Navigate to="/servicios/sistema-hoteles" replace />} />
                <Route path="/casos-exito/retail-bebidas" element={<CaseStudyRetailLicores />} />
                <Route path="/casos-exito/escalamiento-trimestral" element={<CaseStudyEscalamientoTrimestral />} />
                <Route path="/casos-exito/reconocimiento-local-restaurante" element={<CaseStudyRestaurante />} />
                {/* SEO Service Pages */}
                <Route path="/servicios/publicidad-digital-cartagena" element={<PublicidadDigitalCartagena />} />
                <Route path="/servicios/meta-ads-cartagena" element={<MetaAdsCartagena />} />
                <Route path="/servicios/facebook-ads-cartagena" element={<FacebookAdsCartagena />} />
                <Route path="/servicios/agencia-publicidad-cartagena" element={<AgenciaPublicidadCartagena />} />
                <Route path="/servicios/pauta-digital-cartagena" element={<PautaDigitalCartagena />} />
                <Route path="/servicios/instagram-ads-cartagena" element={<InstagramAdsCartagena />} />
                <Route path="/servicios/publicidad-redes-sociales-cartagena" element={<PublicidadRedesSocialesCartagena />} />
                <Route path="/servicios/agencia-marketing-digital-cartagena" element={<AgenciaMarketingDigitalCartagena />} />
                <Route path="/servicios/campanas-publicitarias-cartagena" element={<CampanasPublicitariasCartagena />} />
                <Route path="/servicios/whatsapp-marketing-cartagena" element={<WhatsAppMarketingCartagena />} />
                {/* Programa de Práctica y Talento Semillero DTGP */}
                <Route path="/servicios/agencia-marketing-digital-barranquilla" element={<AgenciaMarketingDigitalBarranquilla />} />
                <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
                <Route path="/semillero" element={<Semillero />} />
                <Route path="/trabaja-con-nosotros" element={<Semillero />} />
                <Route path="/trabajaconnosotros" element={<Semillero />} />
                <Route path="/preview-semillero" element={<Semillero />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </SmoothScroll>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
