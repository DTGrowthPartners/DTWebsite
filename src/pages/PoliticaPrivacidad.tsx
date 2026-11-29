import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

/**
 * Política de privacidad y tratamiento de datos personales.
 * Base: Ley 1581 de 2012 y Decreto 1377 de 2013 (compilado en el Decreto
 * 1074 de 2015), Colombia; sección aparte para usuarios del Espacio
 * Económico Europeo (RGPD). Describe lo que hace hoy la web: formulario de
 * contacto -> CRM DT-OS; formulario del Semillero -> Google Sheets;
 * GA4, Google Tag Manager, Meta Pixel y reCAPTCHA.
 * BORRADOR: debe revisarlo un abogado antes de darlo por definitivo.
 * NIT confirmado por el usuario el 29-nov-2026.
 */

const UPDATED = "29 de noviembre de 2026";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="font-heading text-2xl md:text-3xl font-normal tracking-[-0.02em] text-white">{title}</h2>
    <div className="mt-4 space-y-4 font-body text-sm md:text-base font-light leading-relaxed text-white/75">{children}</div>
  </section>
);

const Ul = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-[#26BDF0]">
    {items.map((it, i) => <li key={i}>{it}</li>)}
  </ul>
);

const PoliticaPrivacidad = () => (
  <div className="min-h-screen bg-[#07060F]">
    <SEO
      title="Política de Privacidad y Tratamiento de Datos | DT Growth Partners"
      description="Cómo DT Growth Partners recolecta, usa y protege tus datos personales según la Ley 1581 de 2012 de Colombia y el RGPD. Tus derechos y cómo ejercerlos."
      canonical="https://dtgrowthpartners.com/politica-de-privacidad"
    />
    <Navigation />
    <main className="mx-auto max-w-3xl px-8 pb-24 pt-36 md:px-16">
      <span className="text-sm font-body text-white/80">{"// Legal"}</span>
      <h1 className="mt-4 font-heading text-4xl md:text-6xl font-normal leading-[1] tracking-[-0.024em] text-white">
        Política de privacidad y tratamiento de datos personales
      </h1>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-white/40">Última actualización: {UPDATED}</p>

      <Section title="1. Responsable del tratamiento">
        <p>
          <strong className="text-white">DT Growth Partners</strong> («DTGP», «nosotros»), identificado con NIT 1143397563, con domicilio en el Centro de
          Convenciones, Cl. 24 #8A-344, Getsemaní, Cartagena de Indias, Bolívar, Colombia.
        </p>
        <Ul
          items={[
            <>Correo: <a className="text-[#26BDF0] hover:underline" href="mailto:info@dtgrowthpartners.com">info@dtgrowthpartners.com</a></>,
            <>WhatsApp y teléfono: <a className="text-[#26BDF0] hover:underline" href="https://wa.me/573007189383">+57 300 718 9383</a></>,
            <>Sitio web: dtgrowthpartners.com</>,
          ]}
        />
        <p>
          Esta política se rige por la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto
          1074 de 2015) y demás normas colombianas sobre protección de datos personales.
        </p>
      </Section>

      <Section title="2. Qué datos recolectamos">
        <p><strong className="text-white">Formulario de contacto:</strong> nombre, apellido, correo electrónico, teléfono (opcional), empresa (opcional) y el mensaje que nos escribas.</p>
        <p>
          <strong className="text-white">Formulario del Semillero DTGP:</strong> nombre completo, edad, WhatsApp, correo,
          ciudad de residencia, área de interés, disponibilidad de horario, otros compromisos, motivación, portafolio o
          proyecto, enlace a redes y, si lo adjuntas, tu hoja de vida.
        </p>
        <p><strong className="text-white">WhatsApp, correo y redes:</strong> los datos que tú compartas al escribirnos por esos canales.</p>
        <p>
          <strong className="text-white">Datos de navegación:</strong> dirección IP, tipo de dispositivo y navegador, páginas
          visitadas, origen de la visita e interacciones (por ejemplo, clics en WhatsApp), mediante cookies y tecnologías
          similares descritas en la sección 7.
        </p>
        <p>No solicitamos datos sensibles. Si decides compartir alguno en un mensaje, lo trataremos con la debida reserva y solo para atender tu solicitud.</p>
      </Section>

      <Section title="3. Para qué usamos tus datos (finalidades)">
        <Ul
          items={[
            "Responder tus solicitudes, preparar propuestas y agendar reuniones o sesiones de diagnóstico.",
            "Gestionar la relación comercial con clientes y prospectos en nuestro CRM.",
            "Enviarte información sobre nuestros servicios relacionada con tu solicitud. Puedes pedir en cualquier momento que dejemos de hacerlo.",
            "Evaluar postulaciones al Semillero DTGP y contactar a los candidatos.",
            "Medir y mejorar el sitio web y nuestras campañas publicitarias (analítica y medición de conversiones).",
            "Proteger el sitio contra spam y abuso.",
            "Cumplir obligaciones legales, contables y requerimientos de autoridades.",
          ]}
        />
      </Section>

      <Section title="4. Autorización">
        <p>
          Al marcar la casilla de aceptación de los formularios, o al escribirnos por nuestros canales, nos autorizas de
          forma previa, expresa e informada a tratar tus datos según esta política. Conservamos prueba de esa autorización.
        </p>
      </Section>

      <Section title="5. Con quién compartimos tus datos">
        <p>No vendemos tus datos. Solo los compartimos con proveedores que nos prestan servicios tecnológicos y que actúan como encargados del tratamiento:</p>
        <Ul
          items={[
            "Google (Google Analytics, Google Tag Manager, reCAPTCHA y Google Workspace / Google Sheets).",
            "Meta Platforms (Meta Pixel y WhatsApp).",
            "Nuestro proveedor de servidores, donde se alojan el sitio web y nuestro CRM.",
          ]}
        />
        <p>
          Algunos de estos proveedores almacenan información en servidores fuera de Colombia (por ejemplo, en Estados
          Unidos o Canadá). Al aceptar esta política autorizas esa transferencia, que se hace con proveedores que ofrecen
          niveles adecuados de protección de datos.
        </p>
        <p>También podremos entregar datos a autoridades cuando una ley o una orden judicial lo exija.</p>
      </Section>

      <Section title="6. Tus derechos">
        <p>Como titular de los datos tienes derecho a:</p>
        <Ul
          items={[
            "Conocer, actualizar y rectificar tus datos personales.",
            "Solicitar prueba de la autorización que nos diste.",
            "Ser informado sobre el uso que les hemos dado a tus datos.",
            "Revocar la autorización y pedir la supresión de tus datos, cuando no exista un deber legal o contractual de conservarlos.",
            "Acceder gratuitamente a tus datos personales.",
            "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley, después de haber agotado el trámite de consulta o reclamo ante nosotros.",
          ]}
        />
      </Section>

      <Section title="7. Cookies y tecnologías similares">
        <p>Usamos cookies y herramientas de terceros para que el sitio funcione, medir visitas y mejorar nuestras campañas:</p>
        <Ul
          items={[
            "Google Analytics 4 y Google Tag Manager: estadísticas de uso del sitio.",
            "Meta Pixel: medición de campañas en Facebook e Instagram.",
            "Google reCAPTCHA: protección del formulario contra spam (se carga solo al llegar al formulario).",
          ]}
        />
        <p>Puedes bloquear o borrar las cookies desde la configuración de tu navegador; algunas funciones del sitio podrían dejar de operar correctamente.</p>
      </Section>

      <Section title="8. Cómo ejercer tus derechos">
        <p>
          Escríbenos a <a className="text-[#26BDF0] hover:underline" href="mailto:info@dtgrowthpartners.com">info@dtgrowthpartners.com</a> con
          el asunto «Datos personales», indicando tu nombre, tu solicitud y un medio de contacto.
        </p>
        <Ul
          items={[
            <><strong className="text-white">Consultas:</strong> respondemos en un máximo de diez (10) días hábiles. Si no es posible, te informaremos el motivo y responderemos dentro de los cinco (5) días hábiles siguientes.</>,
            <><strong className="text-white">Reclamos</strong> (corrección, actualización, supresión o incumplimiento): respondemos en un máximo de quince (15) días hábiles, prorrogables por ocho (8) días hábiles más, informándote el motivo.</>,
          ]}
        />
      </Section>

      <Section title="9. Seguridad y conservación">
        <p>
          Aplicamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra pérdida, uso o
          acceso no autorizado. Conservamos los datos mientras sean necesarios para las finalidades descritas o mientras
          exista una obligación legal de hacerlo; después los eliminamos o anonimizamos.
        </p>
      </Section>

      <Section title="10. Usuarios en España y la Unión Europea (RGPD)">
        <p>
          Si estás en el Espacio Económico Europeo, también aplica el Reglamento General de Protección de Datos (RGPD).
          Tratamos tus datos con base en tu consentimiento (formularios y cookies de analítica y publicidad), en la
          ejecución de medidas precontractuales que tú solicitas (propuestas y reuniones) y en nuestro interés legítimo
          (seguridad del sitio).
        </p>
        <p>
          Además de los derechos anteriores, puedes ejercer los de oposición, limitación del tratamiento y portabilidad,
          y retirar tu consentimiento en cualquier momento, por el mismo correo. Si consideras que no hemos atendido tu
          solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).
        </p>
      </Section>

      <Section title="11. Cambios a esta política">
        <p>
          Podemos actualizar esta política. Publicaremos la versión vigente en esta página con su fecha de actualización
          y, si el cambio es sustancial, lo informaremos por los canales de contacto que tengamos contigo.
        </p>
        <p>Vigente desde el {UPDATED}.</p>
      </Section>
    </main>
    <Footer />
  </div>
);

export default PoliticaPrivacidad;
