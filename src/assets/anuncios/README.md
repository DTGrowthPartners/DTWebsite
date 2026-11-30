# Anuncios de los teléfonos (Meta Ads)

Los teléfonos del home (servicio 01 · Meta Ads) y de `/servicios/meta-ads`
muestran anuncios reales de DTGP y sus clientes, rotando como carrusel.
Salen solos de estas carpetas; no hay que tocar código para agregar o quitar.

| Carpeta | Teléfono | Formato |
|---|---|---|
| `feed/` | Facebook e Instagram | 4:5 o cuadrado (1080×1350 ideal) |
| `historias/` | Historias | 9:16 vertical (1080×1920) |
| `logos/` | foto de perfil de la marca | cuadrado |
| `textos.json` | texto del anuncio y del botón (opcional) | |

Nombre de cada archivo: `<marca>--<nombre>.webp`, por ejemplo
`equilibrio--depilacion-axila.webp`. La marca debe existir en
`src/components/ads/marcas.ts` (ahí están el nombre de la página, el usuario
de Instagram y el chat de WhatsApp de ejemplo de cada marca).
Hoy: `dtgp`, `equilibrio`, `arismendy`, `joyeria`, `bhk`.

## Agregar, quitar, ver

```bash
cd ~/DTWebsite
python3 scripts/anuncio.py lista
python3 scripts/anuncio.py agregar ~/ruta/anuncio.jpg --marca joyeria --tipo feed --texto "Aretes de esmeralda en oro de 18K 💚"
python3 scripts/anuncio.py agregar ~/ruta/video.mp4 --marca bhk --tipo historia --segundo 3   # usa un cuadro del video
python3 scripts/anuncio.py quitar joyeria--aretes-de-esmeralda
python3 scripts/anuncio.py logo ~/ruta/logo.png --marca bhk
```

El script reduce la imagen (480 px feed, 420 px historia), la pasa a webp
y guarda el texto en `textos.json`.

## Marca nueva

1. Agregarla en `src/components/ads/marcas.ts` (clave en minúsculas).
2. `python3 scripts/anuncio.py logo <logo> --marca <clave>`.
3. Agregar sus anuncios con `agregar`.

## Publicar

```bash
npm run build
sudo rsync -a --delete dist/ /var/www/DTWebsite/dist/ && sudo chown -R www-data:www-data /var/www/DTWebsite/dist
git add -A src/assets/anuncios && git commit -m "Anuncios: …" && git push
```

## Criterios

- Solo anuncios reales ya publicados por la marca (de Meta o sus estados).
- Clientes activos; si un cliente sale, quitar sus archivos y su logo.
- Promos con fecha vencida: rotarlas (el home no debe verse viejo).
- Pedir visto bueno al cliente si es la primera vez que sale.
