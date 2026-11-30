import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react";
import { MARCAS, type ClaveMarca, type Marca } from "./marcas";
import textos from "@/assets/anuncios/textos.json";

/**
 * Anuncios reales de DTGP y sus clientes dentro de los teléfonos de Meta Ads
 * (home y /servicios/meta-ads), rotando como carrusel.
 *
 * Los anuncios salen solos de las carpetas (se leen al compilar):
 *   src/assets/anuncios/feed/<marca>--<nombre>.webp       Facebook e Instagram
 *   src/assets/anuncios/historias/<marca>--<nombre>.webp  Historias
 *   src/assets/anuncios/logos/<marca>.webp                foto de perfil
 * Agregar/quitar: scripts/anuncio.py (ver src/assets/anuncios/README.md).
 * El chat de WhatsApp sigue a la marca del anuncio de Facebook visible.
 */

type Anuncio = { clave: string; marca: ClaveMarca; info: Marca; img: string; texto: string; boton: string };

const feedFiles = import.meta.glob("/src/assets/anuncios/feed/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const historiaFiles = import.meta.glob("/src/assets/anuncios/historias/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const logoFiles = import.meta.glob("/src/assets/anuncios/logos/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const LOGOS: Record<string, string> = Object.fromEntries(
  Object.entries(logoFiles).map(([ruta, url]) => [ruta.split("/").pop()!.replace(".webp", ""), url])
);
const TEXTOS = textos as Record<string, { texto?: string; boton?: string }>;
const ORDEN_MARCAS = Object.keys(MARCAS) as ClaveMarca[];

/** Lee una carpeta y alterna las marcas (A, B, C, A, B…) para que no salgan
 *  dos anuncios seguidos de la misma marca. Ignora marcas que no existan. */
const cargar = (files: Record<string, string>): Anuncio[] => {
  const porMarca = new Map<ClaveMarca, Anuncio[]>();
  for (const [ruta, img] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
    const clave = ruta.split("/").pop()!.replace(".webp", "");
    const marca = clave.split("--")[0] as ClaveMarca;
    const info = MARCAS[marca];
    if (!info) continue;
    const t = TEXTOS[clave] ?? {};
    const lista = porMarca.get(marca) ?? [];
    lista.push({ clave, marca, info, img, texto: t.texto ?? info.texto, boton: t.boton ?? info.boton });
    porMarca.set(marca, lista);
  }
  const listas = ORDEN_MARCAS.map((m) => porMarca.get(m) ?? []).filter((l) => l.length);
  const out: Anuncio[] = [];
  for (let k = 0; out.length < listas.reduce((n, l) => n + l.length, 0); k++) {
    for (const l of listas) if (l[k]) out.push(l[k]);
  }
  return out;
};

const FEED = cargar(feedFiles);
const HISTORIAS = cargar(historiaFiles);

/* ─── Reloj compartido ───────────────────────────────────────────── */

const INTERVAL = 5200; // ms que dura cada anuncio
const OFFSET = { fb: 0, ig: 1700, story: 3400 } as const; // cambian de a uno

/** Índice según el reloj: todos los teléfonos quedan coordinados y el chat
 *  de WhatsApp coincide con el anuncio de Facebook. */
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

// Instagram usa el mismo grupo que Facebook, empezando a mitad de la lista
const fbAt = (i: number) => FEED[i % FEED.length];
const igAt = (i: number) => FEED[(i + Math.floor(FEED.length / 2)) % FEED.length];

/** Precarga la imagen siguiente para que el cambio no parpadee. */
const usePreload = (src?: string) => {
  useEffect(() => {
    if (!src) return;
    const im = new Image();
    im.decoding = "async";
    im.src = src;
  }, [src]);
};

const Fade = ({ k, children }: { k: string | number; children: ReactNode }) => (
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

const Avatar = ({ marca, size }: { marca: ClaveMarca; size: number }) =>
  LOGOS[marca] ? (
    <img
      src={LOGOS[marca]}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover ring-1 ring-black/10"
      style={{ width: size, height: size }}
    />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-full bg-[#0F76D6] text-white text-[6px] font-semibold" style={{ width: size, height: size }}>
      {MARCAS[marca].nombre.slice(0, 2).toUpperCase()}
    </span>
  );

/* ─── Previews ──────────────────────────────────────────────────── */

export const InstagramAdPreview = () => {
  const i = useAdIndex(FEED.length, OFFSET.ig);
  const ad = igAt(i);
  usePreload(igAt(i + 1)?.img);
  if (!ad) return null;
  return (
    <div className="absolute inset-0 bg-white font-body">
      <Fade k={ad.clave}>
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center justify-between px-2.5 pt-3 pb-1.5">
            <span className="text-[11px] font-semibold tracking-tight text-neutral-900">Instagram</span>
            <div className="flex items-center gap-2 text-neutral-900">
              <Heart className="h-3 w-3" strokeWidth={1.7} />
              <Send className="h-3 w-3" strokeWidth={1.7} />
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2 pb-1.5">
            <Avatar marca={ad.marca} size={20} />
            <div className="leading-tight min-w-0">
              <div className="text-[8px] font-semibold text-neutral-900 truncate">{ad.info.usuario}</div>
              <div className="text-[6.5px] text-neutral-500">Publicidad</div>
            </div>
            <MoreHorizontal className="ml-auto h-3 w-3 text-neutral-500" />
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden bg-neutral-100">
            <img src={ad.img} alt={`Anuncio real de ${ad.info.nombre} en Instagram`} decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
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
              <span className="font-semibold">{ad.info.usuario}</span> {ad.texto}
            </p>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export const FacebookAdPreview = () => {
  const i = useAdIndex(FEED.length, OFFSET.fb);
  const ad = fbAt(i);
  usePreload(fbAt(i + 1)?.img);
  if (!ad) return null;
  return (
    <div className="absolute inset-0 bg-white font-body">
      <Fade k={ad.clave}>
        <div className="absolute inset-0 flex flex-col">
          <div className="px-2.5 pt-2.5 pb-1 text-[11px] font-bold tracking-tight text-[#1877F2]">facebook</div>
          <div className="flex items-center gap-1.5 px-2 pb-1">
            <Avatar marca={ad.marca} size={18} />
            <div className="leading-tight min-w-0">
              <div className="text-[7.5px] font-semibold text-neutral-900 truncate">{ad.info.nombre}</div>
              <div className="text-[6px] text-neutral-500">Publicidad · 🌎</div>
            </div>
            <MoreHorizontal className="ml-auto h-2.5 w-2.5 text-neutral-400" />
          </div>
          <p className="px-2 pb-1 text-[6.5px] text-neutral-700 leading-snug line-clamp-2">{ad.texto}</p>
          <div className="relative flex-1 min-h-0 overflow-hidden bg-neutral-100">
            <img src={ad.img} alt={`Anuncio real de ${ad.info.nombre} en Facebook`} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex items-center justify-between gap-1 bg-neutral-100 px-2 py-1.5">
            <div className="leading-tight min-w-0">
              <div className="text-[5.5px] text-neutral-400">api.whatsapp.com</div>
              <div className="text-[6.5px] font-semibold text-neutral-800 truncate">{ad.boton}</div>
            </div>
            <span className="shrink-0 rounded bg-[#25D366] text-white text-[6px] font-medium px-1.5 py-0.5">WhatsApp</span>
          </div>
        </div>
      </Fade>
    </div>
  );
};

export const StoryPreview = () => {
  const i = useAdIndex(HISTORIAS.length, OFFSET.story);
  const ad = HISTORIAS[i % Math.max(1, HISTORIAS.length)];
  usePreload(HISTORIAS[(i + 1) % Math.max(1, HISTORIAS.length)]?.img);
  if (!ad) return null;
  return (
    <div className="absolute inset-0 bg-black font-body">
      <Fade k={ad.clave}>
        <img src={ad.img} alt={`Anuncio real de ${ad.info.nombre} en Historias de Instagram`} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-[2] flex items-center gap-1 px-1.5 pt-[26px]">
          <Avatar marca={ad.marca} size={15} />
          <span className="truncate text-[6.5px] text-white">
            {ad.info.usuario} · <span className="text-white/70">Publicidad</span>
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-2.5 flex justify-center">
          <span className="rounded-full bg-white px-2.5 py-1 text-[6.5px] font-semibold text-black">Enviar mensaje</span>
        </div>
      </Fade>
      {/* Barras de progreso: una por anuncio, como las historias reales */}
      <div className="absolute inset-x-0 top-0 z-[1] flex gap-0.5 px-1.5 pt-[21px]">
        {HISTORIAS.map((h, k) => (
          <span key={h.clave} className={`h-[2px] flex-1 rounded-full transition-colors duration-500 ${k <= i ? "bg-white" : "bg-white/30"}`} />
        ))}
      </div>
    </div>
  );
};

export const WhatsAppLeadPreview = () => {
  // Mismo reloj que Facebook: el chat es de la marca del anuncio visible
  const i = useAdIndex(FEED.length, OFFSET.fb);
  const ad = fbAt(i);
  if (!ad) return null;
  const chat = ad.info.chat;
  return (
    <div className="absolute inset-0 bg-[#EFE7DC] font-body">
      <Fade k={ad.clave}>
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center gap-1.5 bg-[#075E54] px-2 pt-3 pb-1.5 text-white">
            <span aria-hidden className="text-[11px] leading-none">‹</span>
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/90 text-[#075E54] text-[7px] font-semibold">
              {chat.nombre[0]}
            </span>
            <div className="flex-1 leading-tight min-w-0">
              <div className="text-[8px] font-medium truncate">{chat.nombre}</div>
              <div className="text-[6.5px] text-white/70">en línea</div>
            </div>
            <MoreHorizontal className="h-3 w-3" />
          </div>
          <div className="mx-auto mt-2 rounded-[5px] bg-white/90 px-1.5 py-0.5 text-[6px] text-neutral-500">
            Lead desde tu anuncio en Meta
          </div>
          <div className="flex-1 flex flex-col px-2 pt-2 gap-1 overflow-hidden">
            <div className="max-w-[88%] self-start rounded-[7px] rounded-tl-[2px] bg-white p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.mensajes[0]}
              <span className="block text-right text-[5.5px] text-neutral-400 mt-0.5">10:24</span>
            </div>
            <div className="max-w-[88%] self-start rounded-[7px] bg-white p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.mensajes[1]}
              <span className="block text-right text-[5.5px] text-neutral-400 mt-0.5">10:25</span>
            </div>
            <div className="max-w-[88%] self-end rounded-[7px] rounded-tr-[2px] bg-[#DCF8C6] p-1.5 text-[7.5px] text-neutral-800 leading-snug">
              {chat.respuesta}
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
