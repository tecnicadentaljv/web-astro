# Técnica Dental JV, web pública

Web pública del laboratorio. **React + Vite + TypeScript + Tailwind CSS v4**, sin backend, sin base de datos y sin autenticación.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + cliente + SSR + prerender + sitemap
npm run preview
```

## Revisión local

Tras compilar, ejecutar npm test para verificar el HTML de las rutas, enlaces, imágenes, metadatos, sitemap y 404. La comprobación no envía mensajes ni publica.

El enrutador está en src/App.tsx. La guía /como-enviar-un-caso incluye los apartados #digital y #fisico. Editar textos en src/pages, datos de contacto en src/data/site.ts, especialidades en src/data/services.ts y piezas en src/data/piezas.ts. Ver FOTOGRAFIA.md.

La marca utiliza el vector de la papelería y azul de pantalla #203cff sobre blanco. Regenerar la tarjeta social con npm run og si cambia el logotipo. El sitemap se genera desde src/data/seo.ts. El blog queda fuera del índice.

## Build

```bash
npm run build     # typecheck + cliente + SSR + prerender + sitemap
npm run og        # regenera public/og-default.jpg
```

El build **prerenderiza 10 rutas**. Sin eso, los crawlers de WhatsApp, LinkedIn y Facebook solo veían la tarjeta de la home, porque no ejecutan JavaScript. Cada ruta sale con su title, description, canonical, `og:*` y robots correctos, y con los datos estructurados que le tocan: `FAQPage` solo en `/`, `BreadcrumbList` solo en las rutas interiores.

El sitemap se regenera desde `src/data/seo.ts` en cada build. No editarlo a mano.

## Privacidad y mapa

La aplicación no carga analítica ni registra clics. La tarjeta inicial solo controla el mapa de Google de Contacto. El permiso se guarda por separado de cualquier decisión antigua sobre estadísticas. Al rechazar, siguen disponibles la dirección y el enlace externo.

## Pendiente antes de publicar

Bloqueantes:

1. **Confirmar el alcance de la garantía**: el campo `limite` en `src/data/garantia.ts`. Publicar "2 años al 100%" es **la única frase de toda la web que genera responsabilidad real**, así que tiene que decir exactamente lo que el laboratorio está dispuesto a sostener. La redacción actual es una asunción razonable, no una confirmación.
2. **Fotografías autorizadas.** Ver FOTOGRAFIA.md.
3. **Validar los textos legales** con Sigma Consultoría Legal antes de publicar cambios: atribución del dato profesional del colegiado, tratamiento internacional de Vercel y WhatsApp, base jurídica y plazos de conservación. Los textos adaptan los documentos recibidos a esta web, pero requieren su conformidad.
4. **Comprobar `public/og-default.jpg`** a ojo. Se genera con `npm run og`, y el renderizador de SVG usa fuentes del sistema, no Archivo.
5. **Redirección 301 del `.es` al `.com`** en el hosting. El canonical ya apunta siempre al `.com`.

Sin hacer todavía:

- **Sección de casos** (`/casos`). Falta escribir 2 o 3 casos reales.
- **Trazabilidad de materiales**: marcas de cerámica y zirconio. El laboratorio no puede consultarlas hasta septiembre.
- **Reseñas de Google.** Silicom tiene 19 verificadas; 3Dental, 2. Es tarea operativa, no de web, pero es la más rentable.
- **Testimonios.** Se retiró la sección porque mostraba corchetes vacíos. Vuelve cuando haya valoraciones reales con nombre.

## Decisiones ya tomadas en el código

- **Garantía**: 2 años al 100% en prótesis fija, implantes, arcadas y carillas; 1 año al 50% en férulas. Es el dato más fuerte de la web y ningún competidor de Valencia publica el suyo. Va con cifras porque las cifras son verificables.
- Confirmar plazos, canales y condiciones de primer encargo antes de anunciarlos.
- **No se nombra al centro de fresado**: se dice abiertamente que se fresa fuera, sin exponer a un tercero que no lo ha autorizado.
- Contacto solo por **WhatsApp (699 979 387)**, **teléfono fijo (963 845 522)** y dirección física. Sin formulario y sin email visible.
- `whatsappUrl(contexto)` precarga el mensaje según desde dónde se pulse.
- **No se publican nombres del equipo**, por decisión del laboratorio. Sí el número de personas y los oficios.
- Mapa de Google opcional en Contacto.
- No se destaca prótesis removible; se explica abiertamente que no se hace.
- Blog creado como estructura vacía, en `noindex` hasta que haya artículos.
