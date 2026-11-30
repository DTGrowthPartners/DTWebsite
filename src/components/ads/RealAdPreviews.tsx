import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react";

/**
 * Anuncios reales de DTGP y sus clientes dentro de los teléfonos de Meta Ads
 * (home y /servicios/meta-ads). Cada teléfono rota entre varios anuncios como
 * un carrusel; el chat de WhatsApp va sincronizado con el feed de Facebook
 * (el anuncio lleva a ese chat).
 *
 * Para agregar o cambiar anuncios: poner la imagen en src/assets/ads/
 * (~480 px de ancho, webp), importarla aquí y sumarla a FB_ADS, IG_ADS o
 * STORY_ADS. Si se agrega uno a FB_ADS, agregar también su chat en CHATS
 * (misma posición). Las fotos de perfil están en src/assets/ads/avatars/.
 */

// Fotos de perfil (logos de cada marca)
import avDtgp from "@/assets/ads/avatars/dtgp.webp";
import avTati from "@/assets/ads/avatars/tatiramos.webp";
import avEq from "@/assets/ads/avatars/equilibrio.webp";
import avCantina from "@/assets/ads/avatars/cantina.webp";
import avAya from "@/assets/ads/avatars/arismendy.webp";

// Feed (4:5 o cuadrado)
import imgTatiRamo from "@/assets/ads/ad-tatiramos-ramo-grado.webp";
import imgTatiSorpresa from "@/assets/ads/ad-tatiramos-sorpresa.webp";
import imgTatiBouquet from "@/assets/ads/ad-tatiramos-bouquet.webp";
import imgAyaBanos from "@/assets/ads/ad-arismendy-banos.webp";
import imgAyaBaterias from "@/assets/ads/ad-arismendy-baterias.webp";
import imgCantinaCerveza from "@/assets/ads/ad-cantina-cerveza.webp";
import imgCantinaDuetos from "@/assets/ads/ad-cantina-duetos.webp";
import imgDtgpCartagena from "@/assets/ads/ad-dtgp-cartagena.webp";
// Historias (9:16)
import imgEqStory from "@/assets/ads/ad-equilibrio-story.webp";
import imgAyaMaquinaria from "@/assets/ads/ad-arismendy-maquinaria.webp";
import imgCantinaChicas from "@/assets/ads/ad-cantina-chicas.webp";
import imgTatiAura from "@/assets/ads/ad-tatiramos-aura.webp";
import imgDtgpStory from "@/assets/ads/ad-dtgp-story.webp";

type Brand = { name: string; handle: string; avatar: string };

const BRANDS = {
  dtgp: { name: "DT Growth Partners", handle: "dtgrowthpartners", avatar: avDtgp },
  tati: { name: "Floristería Tati Ramos", handle: "Floristería Tati Ramos", avatar: avTati },
  eq: { name: "Equilibrio Clinic", handle: "equilibrio_clinic", avatar: avEq },
  cantina: { name: "La Cantina", handle: "La Cantina", avatar: avCantina },
  aya: { name: "Arismendy Andrade", handle: "Arismendy Andrade", avatar: avAya },
} satisfies Record<string, Brand>;

type Ad = { brand: Brand; img: string; text: string; link?: string };

const FB_ADS: Ad[] = [
  { brand: BRANDS.tati, img: imgTatiRamo, text: "👑 ¡El regalo más inolvidable para su graduación! 🎓🌹", link: "Ramo Gigante de Grado" },
  { brand: BRANDS.aya, img: imgAyaBanos, text: "Baños portátiles para tu obra en Cartagena 🚧", link: "Alquiler de baños portátiles" },
  { brand: BRANDS.cantina, img: imgCantinaCerveza, text: "Toda la cerveza a mitad de precio 🍻", link: "Reserva tu mesa" },
  { brand: BRANDS.tati, img: imgTatiSorpresa, text: "Flores de sorpresa para esa persona especial 🌹", link: "Pide por WhatsApp" },
];

const IG_ADS: Ad[] = [
  { brand: BRANDS.dtgp, img: imgDtgpCartagena, text: "¿Tu negocio en Cartagena merece más clientes? 📲" },
  { brand: BRANDS.tati, img: imgTatiBouquet, text: "Ramos frescos con entrega a domicilio en Cartagena 💐" },
  { brand: BRANDS.aya, img: imgAyaBaterias, text: "Venta y alquiler de baterías de baño 🏗️" },
  { brand: BRANDS.cantina, img: imgCantinaDuetos, text: "Noche de duetos en vivo 🎤" },
];

const STORY_ADS: Ad[] = [
  { brand: BRANDS.eq, img: imgEqStory, text: "" },
  { brand: BRANDS.aya, img: imgAyaMaquinaria, text: "" },
  { brand: BRANDS.cantina, img: imgCantinaChicas, text: "" },
  { brand: BRANDS.tati, img: imgTatiAura, text: "" },
  { brand: BRANDS.dtgp, img: imgDtgpStory, text: "" },
];

// Un chat por anuncio de FB_ADS (misma posición): el anuncio lleva al WhatsApp.
// Conversaciones de ejemplo, no de clientes reales.
const CHATS: { name: string; msgs: [string, string]; reply: string }[] = [
  { name: "Laura G.", msgs: ["Hola, vi el ramo de grado en Facebook 🎓 ¿Lo tienen para el viernes?", "¿Hacen domicilio?"], reply: "¡Claro! Entregamos en toda Cartagena 🛵 ¿A qué dirección te lo enviamos?" },
  { name: "Andrés M.", msgs: ["Hola, vi lo de los baños portátiles 🚧 ¿Cuánto vale el alquiler?", "Es para una obra en Turbaco"], reply: "¡Hola Andrés! Te envío la cotización ya mismo. ¿Cuántas unidades necesitas?" },
  { name: "Camila R.", msgs: ["¡Hola! Vi lo de la cerveza a mitad de precio 🍻 ¿Aplica hoy?", "Somos 6"], reply: "¡Sí! Te reservamos la mesa 🙌 ¿A qué hora llegan?" },
  { name: "Valentina P.", msgs: ["Hola 🌹 ¿pueden llevar flores hoy a Bocagrande?", "Es una sorpresa 🤫"], reply: "¡Claro! Entregamos hoy mismo. ¿Qué mensaje va en la tarjeta? 💌" },
];

/* ─── Reloj compartido ───────────────────────────────────────────── */

const INTERVAL = 5200; // ms que dura cada anuncio
// Desfase por teléfono: cambian de a uno, no todos a la vez
const OFFSET = { fb: 0, ig: 1700, story: 3400 } as const;

/** Índice del anuncio que toca mostrar. Basado en el reloj: todos los
 *  teléfonos (y el chat sincronizado con Facebook) quedan coordinados. */
const useAdIndex = (len: number, offset: number) => {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || len < 2) return;
    const tick = () => setI(Math.floor((Date.now() - offset) / INTERVAL) % len);
    tick();
    const id = setInterval(tick, 400);
    return () => clearInterval(id);
  }, [len, offset, reduced]);
  return i;
};

/** Precarga la imagen siguiente para que el cambio no parpadee. */
const usePreload = (src: string) => {
  useEffect(() => {
    const im = new Image();
    im.decoding = "async";
    im.src = src;
  }, [src]);
};

const Fade = ({ k, children }: { k: string | number; children: React.ReactNode }) => (
  <AnimatePresence initial={false}>
    <motion.div
      key={k}
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

const Avatar = ({ brand, size }: { brand: Brand; size: number }) => (
  <img
    src={brand.avatar}
    alt=""
    width={size}
    height={size}
    className="shrink-0 rounded-full object-cover ring-1 ring-black/10"
    style={{ width: size, height: size }}
  />
);

/* ─── Previews ──────────────────────────────────────────────────── */

export const InstagramAdPreview = () => {
  const i = useAdIndex(IG_ADS.length, OFFSET.ig);
  const ad = IG_ADS[i];
  usePreload(IG_ADS[(i + 1) % IG_ADS.length].img);
  return (
    <div className="absolute inset-0 bg-white font-body">
      <Fade k={i}>
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center justify-between px-2.5 pt-3 pb-1.5">
            <span className="text-[11px] font-semibold tracking-tight text-neutral-900">Instagram</span>
            <div className="flex items-center gap-2 text-neutral-900">
              <Heart className="h-3 w-3" strokeWidth={1.7} />
              <Send className="h-3 w-3" strokeWidth={1.7} />
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2 pb-1.5">
            <Avatar brand={ad.brand} size={20} />
            <div className="leading-tight min-w-0">
              <div className="text-[8px] font-semibold text-neutral-900 truncate">{ad.brand.handle}</div>
              <div className="text-[6.5px] text-neutral-500">Publicidad</div>
            </div>
            <MoreHorizontal className="ml-auto h-3 w-3 text-neutral-500" />
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <img src={ad.img} alt={`Anuncio real de ${ad.brand.name} en Instagram`} decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
          </div>
          <div className="flex items-center justify-between bg-[#0F76D6] px-2.5 py-1.5">
            <span className="text-[8px] font-medium text-white">Enviar mensaje</span>
            <span className="text-[8px] text-white">›</span>
          </div>
          <div className="px-2 py-1.5 leading-tight">
            <div className="flex items-center gap-1.5 text-neutral-900 pb-0.5">
              <Heart className="h-2.5 w-2.5" strokeWidth={1.7} />
              <MessageCircle className="h-2.5 w-2.5" strokeWidth={1.7} />
              <Send className="h-2.5 w-2.5" strokeWidth={1.7} />
            </div>
            <p className="text-[6.5px] text-neutral-800 leading-snug line-clamp-2">
              <span className="font-semibold">{ad.brand.handle}</span> {ad.text}
            </p>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export const FacebookAdPreview = () => {
  const i = useAdIndex(FB_ADS.length, OFFSET.fb);
  const ad = FB_ADS[i];
  usePreload(FB_ADS[(i + 1) % FB_ADS.length].img);
  return (
    <div className="absolute inset-0 bg-white font-body">
      <Fade k={i}>
        <div className="absolute inset-0 flex flex-col">
          <div className="px-2.5 pt-2.5 pb-1 text-[11px] font-bold tracking-tight text-[#1877F2]">facebook</div>
          <div className="flex items-center gap-1.5 px-2 pb-1">
            <Avatar brand={ad.brand} size={18} />
            <div className="leading-tight min-w-0">
              <div className="text-[7.5px] font-semibold text-neutral-900 truncate">{ad.brand.name}</div>
              <div className="text-[6px] text-neutral-500">Publicidad · 🌎</div>
            </div>
            <MoreHorizontal className="ml-auto h-2.5 w-2.5 text-neutral-400" />
          </div>
          <p className="px-2 pb-1 text-[6.5px] text-neutral-700 leading-snug line-clamp-2">{ad.text}</p>
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <img src={ad.img} alt={`Anuncio real de ${ad.brand.name} en Facebook`} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex items-center justify-between gap-1 bg-neutral-100 px-2 py-1.5">
            <div className="leading-tight min-w-0">
              <div className="text-[5.5px] text-neutral-400">api.whatsapp.com</div>
              <div className="text-[6.5px] font-semibold text-neutral-800 truncate">{ad.link}</div>
            </div>
            <span className="shrink-0 rounded bg-[#25D366] text-white text-[6px] font-medium px-1.5 py-0.5">WhatsApp</span>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export const StoryPreview = () => {
  const i = useAdIndex(STORY_ADS.length, OFFSET.story);
  const ad = STORY_ADS[i];
  usePreload(STORY_ADS[(i + 1) % STORY_ADS.length].img);
  return (
    <div className="absolute inset-0 bg-black font-body">
      <Fade k={i}>
        <img src={ad.img} alt={`Anuncio real de ${ad.brand.name} en Historias de Instagram`} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-[2] flex items-center gap-1 px-1.5 pt-[26px]">
          <Avatar brand={ad.brand} size={15} />
          <span className="truncate text-[6.5px] text-white">
            {ad.brand.handle} · <span className="text-white/70">Publicidad</span>
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-2.5 flex justify-center">
          <span className="rounded-full bg-white px-2.5 py-1 text-[6.5px] font-semibold text-black">Enviar mensaje</span>
        </div>
      </Fade>
      {/* Barras de progreso: una por anuncio, como las historias reales */}
      <div className="absolute inset-x-0 top-0 z-[1] flex gap-0.5 px-1.5 pt-[21px]">
        {STORY_ADS.map((_, k) => (
          <span key={k} className={`h-[2px] flex-1 rounded-full transition-colors duration-500 ${k <= i ? "bg-white" : "bg-white/30"}`} />
        ))}
      </div>
    </div>
  );
};

export const WhatsAppLeadPreview = () => {
  // Mismo reloj que el feed de Facebook: el chat corresponde al anuncio visible
  const i = useAdIndex(FB_ADS.length, OFFSET.fb);
  const chat = CHATS[i % CHATS.length];
  return (
    <div className="absolute inset-0 bg-[#EFE7DC] font-body">
      <Fade k={i}>
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center gap-1.5 bg-[#075E54] px-2 pt-3 pb-1.5 text-white">
            <span aria-hidden className="text-[11px] leading-none">‹</span>
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/90 text-[#075E54] text-[7px] font-semibold">
              {chat.name[0]}
            </span>
            <div className="flex-1 leading-tight min-w-0">
              <div className="text-[8px] font-medium truncate">{chat.name}</div>
              <div className="text-[6.5px] text-white/70">en línea</div>
            </div>
            <MoreHorizontal className="h-3 w-3" />
          </div>
          <div className="mx-auto mt-2 rounded-[5px] bg-white/90 px-1.5 py-0.5 text-[6px] text-neutral-500">
            Lead desde tu anuncio en Meta
          </div>
          <div className="flex-1 flex flex-col px-2 pt-2 gap-1 overflow-hidden">
            <div className="max-w-[88%] self-start rounded-[7px] rounded-tl-[2px] bg-white p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.msgs[0]}
              <span className="block text-right text-[5.5px] text-neutral-400 mt-0.5">10:24</span>
            </div>
            <div className="max-w-[88%] self-start rounded-[7px] bg-white p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.msgs[1]}
              <span className="block text-right text-[5.5px] text-neutral-400 mt-0.5">10:25</span>
            </div>
            <div className="max-w-[88%] self-end rounded-[7px] rounded-tr-[2px] bg-[#DCF8C6] p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.reply}
              <span className="block text-right text-[5.5px] text-neutral-400 mt-0.5">10:26 ✓✓</span>
            </div>
          </div>
          <div className="flex items-center gap-1 p-1.5">
            <div className="flex-1 rounded-full bg-white px-2 py-1 text-[7px] text-neutral-400">Mensaje</div>
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <Send className="h-2.5 w-2.5" strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </Fade>
    </div>
  );
};
