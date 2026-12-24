/**
 * Datos globales del sitio.
 * Editar aquí antes de publicar: dominio y horario.
 */

export const site = {
  nombre: 'Técnica Dental JV',
  nombreCorto: 'JV',
  claim: 'Laboratorio de prótesis dentales en Valencia',
  descripcion:
    'Laboratorio de prótesis dentales en Valencia especializado en prótesis fija, implantes, arcadas completas, férulas y carillas. Trabajamos solo con clínicas.',
  // El .es redirige al .com mediante 301 en el hosting. El canonical es siempre el .com.
  url: 'https://www.tecnicadentaljv.com',
  idioma: 'es',
  localidad: 'València',
} as const;

const ubicacion = 'Carrer del Palleter, 23, 46008 València, España';
export const contacto = {
  whatsapp: '34699979387',
  telefono: '+34963845522',
  telefonoVisible: '963 845 522',

  direccion: 'C. del Palleter, 23, BAJO',
  codigoPostal: '46008',
  ciudad: 'València',
  direccionCompleta: 'C. del Palleter, 23, BAJO, 46008 València',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ubicacion),
  mapsEmbed:
    'https://www.google.com/maps?q=' + encodeURIComponent(ubicacion) + '&z=16&hl=es&output=embed',

  horario: 'Lunes a jueves de 8:00 a 18:30, viernes de 8:30 a 14:30',
  horarioCorto: 'Lunes a viernes',
} as const;

export const CTA_WHATSAPP = 'Escríbenos por WhatsApp';

/** Etiqueta única para la intención "llamar". */
export const CTA_TELEFONO = 'Llámanos';

export type CanalCaso = 'digital' | 'fisico';
// Solo se incluyen categorías del catálogo y modos de envío, nunca texto libre.
export function whatsappUrl(especialidad?: string, canal?: CanalCaso): string {
  const trabajo = especialidad
    ? 'un trabajo de ' + especialidad.toLowerCase()
    : 'un trabajo de prótesis';
  const envio =
    canal === 'digital'
      ? 'Tenemos un escaneado intraoral. ¿Cómo os lo hacemos llegar?'
      : canal === 'fisico'
        ? 'Tenemos un modelo físico o una impresión. ¿Cómo coordinamos la entrega?'
        : '¿Qué necesitáis para valorarlo y cómo os lo enviamos?';
  const mensaje =
    'Hola, somos una clínica dental. Queremos pedir presupuesto y consultar el plazo para ' +
    trabajo +
    '. ' +
    envio;
  return 'https://wa.me/' + contacto.whatsapp + '?text=' + encodeURIComponent(mensaje);
}

export const telefonoUrl = `tel:${contacto.telefono}`;

export const navegacion = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Especialidades', href: '/que-hacemos' },
  { texto: 'Cómo enviar un caso', href: '/como-enviar-un-caso' },
  { texto: 'El laboratorio', href: '/quienes-somos' },
  { texto: 'Tecnología', href: '/tecnologia' },
  { texto: 'Contacto', href: '/contacto' },
] as const;
