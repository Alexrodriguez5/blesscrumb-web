# Informe de implementación · Tienda web BlessCrumb v1

Fecha: 17 de diciembre de 2026

## Resultado
Tienda funcional que compila sin errores: catálogo de 3 galletas, carrito persistente, formulario validado y pedido por
WhatsApp (Click to Chat, `wa.me`). Las fotos son las reales que envió David (recortadas de la foto de la caja).

## Lo que se verificó (pruebas ejecutadas, no simuladas)
- `npm run build`: OK, sin errores de TypeScript.
- `npm test`: 28 de 28 pruebas pasan: catálogo (3 productos, los 3 con arequipe, chocolates no confundidos, fotos de su fila,
  precios: las tres a $ 5.000, definidos por David), carrito (no negativos, no inexistentes, no sin precio, no agotados, totales, datos corruptos),
  mensaje y enlace de WhatsApp (codificación, «&» en observaciones, domicilio por confirmar, recoger), validación y flujo completo.
- Navegador real (Chromium, 1440 px y 390 px): agregar, cambiar cantidades, validar, enviar. El enlace generado abre `wa.me`
  con el mensaje completo. Cero errores de consola.
- Lighthouse (build de producción, servidor local sin compresión):
  - Móvil: Rendimiento 98 · Accesibilidad 100 · Buenas prácticas 100 · SEO 100. LCP 2,3 s · CLS 0 · TBT 40 ms.
  - Escritorio: 100 · 100 · 100 · 100. LCP 0,5 s · CLS 0.
  - Páginas legales: Accesibilidad, Buenas prácticas y SEO 100.
- No se pudo abrir wa.me de verdad desde el servidor de pruebas (red bloqueada): se verificó el enlace generado.
  Falta probar en un celular real cuando haya número.

## Decisiones
- Vite + React + TypeScript, sin librerías de animación (CSS + 1 bucle `requestAnimationFrame` para la inclinación). JS ≈ 85 KB gzip.
- HTML pre-renderizado al compilar (mejor LCP y SEO) e hidratación con React.
- Galleta del hero: inclinación según el cursor, brillo, flotación, sombra y aureola. **No hay giro 3D falso**: solo existe la
  vista superior. El visor 360° está listo para cuando haya una secuencia real de fotos.
- «El secreto está en el centro»: no hay foto del corte, así que el relleno se explica con texto y primeros planos reales
  de la superficie. La zona para la foto del corte queda preparada (`FillingSection.tsx`, `cutPhoto`).
- Carrito: panel lateral en escritorio, hoja inferior en móvil y barra fija inferior «Ver mi pedido» al alcance del pulgar.
- Datos personales: no se envían a ningún servidor; el carrito (solo productos) se guarda en el navegador.
- Autorización de tratamiento de datos obligatoria en el formulario (Ley 1581 de 2012).

## Datos que faltan (la tienda no vende hasta tenerlos)
1. Número de WhatsApp. 2. ~~Precios de las 3 galletas~~ (listo: $ 5.000 cada una, 17-dic). 3. Ciudad. 4. Barrios/zonas y tarifas de domicilio.
5. Punto de recogida. 6. Horario. 7. Métodos de pago. 8. Redes sociales. 9. Correo/teléfono de contacto.
10. Razón social o nombre, NIT/cédula y dirección (obligatorios por art. 50 de la Ley 1480 de 2011).
11. Ingredientes y alérgenos. 12. Si los precios incluyen impuestos. 13. Plazo para reportar un pedido en mal estado. 14. Dominio.

## Limitaciones y recomendaciones
- Las fotos vienen de una sola imagen de 896×1195 px: cada galleta mide ~270 px y se amplió. Se ven bien, pero con
  fotos individuales en alta resolución (fondo liso, luz de ventana) la tienda ganaría mucha nitidez.
- Fotos pendientes: corte con el arequipe y, si se quiere el giro 360°, 24–36 fotos alrededor de la galleta.
- Las políticas son un borrador con marcadores amarillos: revisarlas con un abogado antes de publicar.
- Antes de publicar: búsqueda en la SIC del nombre BlessCrumb (pendiente desde la marca).


## Cambio 17-dic-2026

Las tres galletas quedan a $ 5.000 (`src/catalog/products.ts`). Pruebas: 28/28 OK después del cambio; `npm run build` OK. La vista previa se actualizó con ese precio.
