#!/usr/bin/env python3
"""
Anuncios de los teléfonos de Meta Ads (home y /servicios/meta-ads).

Los anuncios viven en src/assets/anuncios/:
  feed/<marca>--<nombre>.webp       -> rotan en los teléfonos de Facebook e Instagram
  historias/<marca>--<nombre>.webp  -> rotan en el teléfono de Historias
  logos/<marca>.webp                -> foto de perfil de la marca
  textos.json                       -> texto opcional de cada anuncio

Agregar o quitar un anuncio = agregar o quitar un archivo. La web los toma
sola al compilar (import.meta.glob en src/components/ads/RealAdPreviews.tsx).
Las marcas (nombre, usuario, chat de WhatsApp) están en src/components/ads/marcas.ts.

Uso:
  python3 scripts/anuncio.py lista
  python3 scripts/anuncio.py agregar <imagen|video> --marca equilibrio --tipo feed|historia
                             [--texto "Texto del anuncio"] [--boton "Texto del enlace"]
                             [--nombre corto] [--segundo 3]
  python3 scripts/anuncio.py quitar <marca--nombre>
  python3 scripts/anuncio.py logo <imagen> --marca bhk [--fondo "#ffffff"]

Después: npm run build y publicar (ver src/assets/anuncios/README.md).
"""
import argparse, json, os, re, subprocess, sys, tempfile, unicodedata
from PIL import Image

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "assets", "anuncios")
TEXTOS = os.path.join(RAIZ, "textos.json")
MARCAS_TS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "components", "ads", "marcas.ts")
ANCHO = {"feed": 480, "historia": 420}
CARPETA = {"feed": "feed", "historia": "historias"}


def slug(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:40] or "anuncio"


def marcas_validas():
    src = open(MARCAS_TS, encoding="utf-8").read()
    return set(re.findall(r"^\s{2}([a-z0-9]+): \{", src, re.M))


def leer_textos():
    return json.load(open(TEXTOS, encoding="utf-8")) if os.path.exists(TEXTOS) else {}


def guardar_textos(d):
    json.dump(dict(sorted(d.items())), open(TEXTOS, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    open(TEXTOS, "a").write("\n")


def abrir(ruta, segundo):
    if ruta.lower().endswith((".mp4", ".mov", ".m4v", ".webm")):
        tmp = tempfile.mktemp(suffix=".jpg")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(segundo), "-i", ruta, "-frames:v", "1", "-q:v", "2", tmp], check=True)
        return Image.open(tmp)
    return Image.open(ruta)


def cmd_lista(_):
    textos = leer_textos()
    for tipo, carpeta in CARPETA.items():
        d = os.path.join(RAIZ, carpeta)
        fs = sorted(f for f in os.listdir(d) if f.endswith(".webp")) if os.path.isdir(d) else []
        print(f"\n{carpeta} ({len(fs)})")
        for f in fs:
            k = f[:-5]
            print(f"  {k:45s} {textos.get(k, {}).get('texto', '')}")
    print("\nlogos:", ", ".join(sorted(f[:-5] for f in os.listdir(os.path.join(RAIZ, "logos")))))


def cmd_agregar(a):
    if a.marca not in marcas_validas():
        sys.exit(f"Marca '{a.marca}' no está en marcas.ts. Válidas: {', '.join(sorted(marcas_validas()))}")
    if not os.path.exists(os.path.join(RAIZ, "logos", a.marca + ".webp")):
        print(f"Aviso: falta el logo de {a.marca} (python3 scripts/anuncio.py logo <imagen> --marca {a.marca})")
    im = abrir(a.archivo, a.segundo).convert("RGB")
    w = ANCHO[a.tipo]
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    nombre = f"{a.marca}--{slug(a.nombre or a.texto or os.path.splitext(os.path.basename(a.archivo))[0])}"
    destino = os.path.join(RAIZ, CARPETA[a.tipo], nombre + ".webp")
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    im.save(destino, quality=80, method=6)
    if a.texto or a.boton:
        t = leer_textos()
        t[nombre] = {k: v for k, v in (("texto", a.texto), ("boton", a.boton)) if v}
        guardar_textos(t)
    print(f"OK {os.path.relpath(destino)} {im.size[0]}x{im.size[1]} {os.path.getsize(destino)//1024} KB")


def cmd_quitar(a):
    hecho = False
    for carpeta in CARPETA.values():
        p = os.path.join(RAIZ, carpeta, a.nombre + ".webp")
        if os.path.exists(p):
            os.remove(p); hecho = True; print("Quitado", os.path.relpath(p))
    t = leer_textos()
    if t.pop(a.nombre, None) is not None:
        guardar_textos(t)
    if not hecho:
        sys.exit("No existe. Mira los nombres con: python3 scripts/anuncio.py lista")


def cmd_logo(a):
    im = Image.open(a.archivo).convert("RGBA")
    N = 192
    fondo = Image.new("RGBA", (N, N), a.fondo)
    inner = int(N * (1 - 2 * a.margen))
    im.thumbnail((inner, inner), Image.LANCZOS)
    fondo.paste(im, ((N - im.width) // 2, (N - im.height) // 2), im)
    destino = os.path.join(RAIZ, "logos", a.marca + ".webp")
    fondo.resize((96, 96), Image.LANCZOS).convert("RGB").save(destino, quality=88, method=6)
    print("OK", os.path.relpath(destino))


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = p.add_subparsers(dest="cmd", required=True)
sub.add_parser("lista").set_defaults(f=cmd_lista)
ag = sub.add_parser("agregar"); ag.set_defaults(f=cmd_agregar)
ag.add_argument("archivo"); ag.add_argument("--marca", required=True)
ag.add_argument("--tipo", choices=["feed", "historia"], required=True)
ag.add_argument("--texto"); ag.add_argument("--boton"); ag.add_argument("--nombre")
ag.add_argument("--segundo", type=float, default=2, help="cuadro a usar si es video")
qu = sub.add_parser("quitar"); qu.set_defaults(f=cmd_quitar); qu.add_argument("nombre")
lo = sub.add_parser("logo"); lo.set_defaults(f=cmd_logo)
lo.add_argument("archivo"); lo.add_argument("--marca", required=True)
lo.add_argument("--fondo", default="#ffffff"); lo.add_argument("--margen", type=float, default=0.1)
a = p.parse_args(); a.f(a)
