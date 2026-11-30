/**
 * Marcas que pueden salir en los teléfonos de Meta Ads.
 * La clave (dtgp, equilibrio…) es el prefijo de los archivos en
 * src/assets/anuncios/{feed,historias}/<clave>--<nombre>.webp y el nombre
 * del logo en src/assets/anuncios/logos/<clave>.webp.
 *
 * Una marca sin anuncios en las carpetas no aparece: se puede dejar aquí
 * lista (como joyeria y bhk) y empieza a salir apenas se le cargan anuncios.
 *
 * `chat`: conversación de ejemplo que aparece en el teléfono de WhatsApp
 * cuando el anuncio de Facebook visible es de esa marca. No son clientes reales.
 */
export type Marca = {
  nombre: string; // nombre de la página de Facebook
  usuario: string; // usuario de Instagram (o el nombre si no se conoce)
  texto: string; // texto por defecto del anuncio (si no hay uno en textos.json)
  boton: string; // texto por defecto del enlace a WhatsApp en Facebook
  chat: { nombre: string; mensajes: [string, string]; respuesta: string };
};

export const MARCAS = {
  dtgp: {
    nombre: "DT Growth Partners",
    usuario: "dtgrowthpartners",
    texto: "¿Tu negocio en Cartagena merece más clientes? 📲",
    boton: "Diagnóstico gratis",
    chat: {
      nombre: "Daniela S.",
      mensajes: ["Hola, vi su anuncio 👋 Tengo una clínica y quiero más pacientes", "¿Cómo funciona el diagnóstico?"],
      respuesta: "¡Hola Daniela! Son 25 minutos por videollamada, sin costo. ¿Te sirve mañana a las 10?",
    },
  },
  equilibrio: {
    nombre: "Equilibrio Clinic",
    usuario: "equilibrio_clinic",
    texto: "Depilación láser con equipos Soprano, apta para todo tipo de piel ✨",
    boton: "Agenda tu valoración",
    chat: {
      nombre: "Mariana T.",
      mensajes: ["Hola, vi la promo de depilación láser 💫 ¿Sigue vigente?", "Me interesa axila + bikini"],
      respuesta: "¡Hola Mariana! Sí, aún hay cupos. ¿En qué sede te queda mejor?",
    },
  },
  arismendy: {
    nombre: "Arismendy Andrade",
    usuario: "Arismendy Andrade",
    texto: "Contenedores, baños portátiles y maquinaria para tu obra 🚧",
    boton: "Cotiza por WhatsApp",
    chat: {
      nombre: "Andrés M.",
      mensajes: ["Hola, vi el anuncio 🚧 ¿Cuánto vale el alquiler mensual?", "Es para una obra en Turbaco"],
      respuesta: "¡Hola Andrés! Te envío la cotización ya mismo. ¿Cuántas unidades necesitas?",
    },
  },
  joyeria: {
    nombre: "Caribe Jewelry",
    usuario: "Caribe Jewelry",
    texto: "Esmeraldas colombianas en oro de 18K 💚",
    boton: "Escríbenos",
    chat: {
      nombre: "Sofía L.",
      mensajes: ["Hola, vi los aretes de esmeralda 💚 ¿Tienen disponibles?", "Estoy en Cartagena esta semana"],
      respuesta: "¡Hola Sofía! Sí, te esperamos en el museo. ¿Quieres que te reservemos una visita?",
    },
  },
  bhk: {
    nombre: "BHK",
    usuario: "BHK",
    texto: "Nueva colección disponible 🛍️ Compra por WhatsApp",
    boton: "Ver colección",
    chat: {
      nombre: "Carlos P.",
      mensajes: ["Hola, vi la prenda del anuncio 🛍️ ¿Tienen talla M?", "¿Cuánto demora el envío?"],
      respuesta: "¡Hola Carlos! Sí hay talla M. ¿A qué ciudad te la enviamos?",
    },
  },
} satisfies Record<string, Marca>;

export type ClaveMarca = keyof typeof MARCAS;
