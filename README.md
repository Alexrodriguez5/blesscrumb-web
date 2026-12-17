# BlessCrumb · Tienda web

Tienda en línea de BlessCrumb: catálogo de las tres galletas, carrito y pedido por WhatsApp.
Vite + React 19 + TypeScript, sin backend. El HTML se pre-renderiza al compilar.

## Empezar

```bash
npm install            # .npmrc ya activa legacy-peer-deps
cp .env.example .env.local   # y completa los datos
npm run dev            # http://localhost:5173
npm test               # 28 pruebas (carrito, WhatsApp, validación, flujo completo)
npm run build          # genera dist/ listo para publicar
```

## Dónde se configura cada dato (un solo lugar para cada cosa)

| Dato | Archivo |
|---|---|
| Número de WhatsApp | `.env.local` → `VITE_WHATSAPP_NUMBER=57XXXXXXXXXX` (solo dígitos) |
| Dominio (canonical, sitemap, datos estructurados) | `.env.local` → `VITE_SITE_URL=https://...` |
| Precios, disponibilidad, textos de cada galleta | `src/catalog/products.ts` (`priceCOP`, `availability`) |
| Categorías (activar panadería, tortas…) | `src/catalog/categories.ts` (`active: true`) |
| Ciudad, zonas y tarifas de domicilio, punto de recogida, horarios, pagos, redes, contacto, razón social/NIT | `src/config/business.ts` |
| Fotos | `public/images/products/` (formato `nombre-400.webp` y `nombre-720.webp`) |

Precios actuales: las tres galletas a **$ 5.000** cada una (definido por David el 17-dic-2026).

Reglas que la tienda cumple sola:
- Sin precio (`priceCOP: null`) la galleta se ve pero **no se puede pedir**.
- `availability: 'sold_out'` la muestra agotada; `'hidden'` la oculta.
- Sin número de WhatsApp no se puede enviar el pedido (se avisa).
- Sin tarifa de domicilio, el mensaje dice «Domicilio: Por confirmar».
- Sin métodos de pago, el formulario no pregunta por el pago.
- Redes, contacto, ciudad y horario solo aparecen si tienen valor.

En `npm run dev` aparece al final de la página la lista de datos pendientes.

## Modo demostración

`VITE_DEMO_MODE=true` pone precios **de ejemplo** solo a las galletas que no tengan precio (ver `src/catalog/demo.ts`), muestra un aviso rojo y marca el
mensaje de WhatsApp como «PEDIDO DE PRUEBA». Sin número, abre WhatsApp para elegir el chat. **Nunca publicar así.**

## Agregar una galleta o categoría nueva

1. Fotos en `public/images/products/` (tamaños 400 y 720, fondo transparente).
2. Un objeto nuevo en `src/catalog/products.ts` con un `id` estable.
3. Si es otra categoría, `active: true` en `categories.ts`. Nada más cambia.

## Giro 360° de la galleta

`HeroCookie` acepta `spinFrames` (≥ 12 fotos reales alrededor de la galleta). Agrégalas como
`spinFrames: [...]` en el producto Oreo & Arequipe y el hero cambia solo a la vista giratoria
(arrastrar o flechas del teclado). Hoy no hay esas fotos, así que se usa inclinación y profundidad.

## Publicar

Cualquier hosting estático sirve (Vercel, Netlify, Cloudflare Pages). Comando `npm run build`, carpeta `dist`.
Configura las variables `VITE_*` en el panel del hosting. `vercel.json` y `public/_headers` ya traen caché y cabeceras de seguridad.
Para publicar en una subcarpeta usa `VITE_BASE=./`.

## Futuro: WhatsApp Business API

`buildOrderPayload()` (`src/lib/whatsapp.ts`) ya produce el pedido como objeto. Una función de servidor podría
recibirlo para notificar o automatizar. Los tokens de la API deben vivir en el servidor, nunca en variables `VITE_`.
