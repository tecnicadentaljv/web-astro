/**
 * SEO por ruta, en un único sitio.
 *
 * Lo leen dos consumidores:
 *   1. useSeo(), que lo aplica en cliente al navegar dentro de la SPA.
 *   2. scripts/prerender.mjs, que lo escribe en el HTML estático de cada ruta.
 *
 * Ese segundo consumidor es el importante: los crawlers de WhatsApp, LinkedIn
 * y Facebook no ejecutan JavaScript. Sin prerender, compartir cualquier ruta
 * que no sea la home mostraba la tarjeta de la home.
 */

export interface SeoRuta {
  titulo: string;
  descripcion: string;
  noindex?: boolean;
}

export const seoRutas: Record<string, SeoRuta> = {
  '/': {
    titulo: 'Laboratorio de prótesis dentales en Valencia',
    descripcion:
      'Laboratorio dental en Valencia especializado en prótesis fija, implantes, arcadas y carillas. En Abastos, para clínicas con escaneado o modelo físico.',
  },
  '/quienes-somos': {
    titulo: 'El equipo del laboratorio en Abastos, Valencia',
    descripcion:
      'Dos técnicos de Técnica Dental Badal tomaron el relevo en Abastos, Valencia. Conoce al equipo de Técnica Dental JV y cómo coordinamos cada encargo.',
  },
  '/que-hacemos': {
    titulo: 'Prótesis fija, implantes y estética en Valencia',
    descripcion:
      'Prótesis fija, implantes, arcadas completas, férulas de descarga y carillas. Laboratorio dental en Valencia para clínicas.',
  },
  '/tecnologia': {
    titulo: 'Diseño dental digital y acabado manual en Valencia',
    descripcion:
      'Escáner de sobremesa, CAD/CAM, impresión 3D y acabado manual de cerámica y férulas. Así trabajamos los casos en Técnica Dental JV.',
  },
  '/contacto': {
    titulo: 'Contacto y horario en Abastos, Valencia',
    descripcion:
      'Contacta con Técnica Dental JV por WhatsApp o teléfono. Laboratorio dental en C. del Palleter 23, 46008 València. Solo trabajamos con clínicas.',
  },
  '/como-enviar-un-caso': {
    titulo: 'Cómo enviar un escaneado o modelo dental a Valencia',
    descripcion:
      'Cómo enviar un escaneado o un modelo físico a nuestro laboratorio dental en Valencia. Consulta las opciones de envío desde tu ciudad, el presupuesto y los plazos.',
  },
  '/blog': {
    titulo: 'Blog',
    descripcion:
      'Notas prácticas para clínicas sobre flujo digital, casos sobre implantes y trabajo de laboratorio.',
    noindex: true,
  },
  '/aviso-legal': {
    titulo: 'Aviso legal',
    descripcion: 'Aviso legal e información del titular del sitio web de Técnica Dental JV.',
  },
  '/privacidad': {
    titulo: 'Política de privacidad',
    descripcion:
      'Cómo trata Técnica Dental JV los datos personales de las clínicas con las que trabaja.',
  },
  '/cookies': {
    titulo: 'Política de cookies',
    descripcion:
      'Cómo gestionar las preferencias de Google Maps y el almacenamiento local de Técnica Dental JV.',
  },
};

/** Rutas que se prerenderizan y que van al sitemap. */
export const rutasPublicas = Object.keys(seoRutas);
