import { useSeo } from '@/hooks/useSeo';
import CabeceraPagina from '@components/sections/CabeceraPagina';
import { Link } from '@components/ui/Link';
import { legal, datosPendientes } from '@data/legal';
import { seoRutas } from '@data/seo';

interface Bloque {
  titulo: string;
  parrafos: string[];
}

interface Props {
  tipo: 'aviso' | 'privacidad' | 'cookies';
}

function bloques(tipo: Props['tipo']): Bloque[] {
  if (tipo === 'aviso') {
    return [
      {
        titulo: 'Datos identificativos del titular',
        parrafos: [
          `${legal.razonSocial}, con NIF ${legal.nif}, domicilio social en ${legal.domicilioFiscal}, correo electrónico ${legal.emailContacto} y teléfono ${legal.telefono}.`,
          `IRUS ${legal.irus}. ${legal.titulacion}, número de colegiado ${legal.numeroColegiado}.`,
        ],
      },
      {
        titulo: 'Objeto y condiciones de uso',
        parrafos: [
          'Este sitio informa sobre los servicios de laboratorio de prótesis dentales de Técnica Dental JV, dirigidos exclusivamente a clínicas dentales. El acceso y la navegación atribuyen la condición de usuario e implican la aceptación de este aviso legal.',
          'El usuario se compromete a utilizar el sitio y sus contenidos conforme a la ley, la buena fe y este aviso. No podrá emplearlos para fines ilícitos, lesivos o que puedan dañar, sobrecargar o impedir el funcionamiento del sitio.',
        ],
      },
      {
        titulo: 'Propiedad intelectual e industrial',
        parrafos: [
          'Los textos, fotografías, diseños, marcas, logotipos, código y demás contenidos del sitio pertenecen a su titular o se utilizan con autorización. No se concede al usuario ningún derecho de explotación sobre ellos y queda prohibida su reproducción, distribución, transformación o comunicación pública sin autorización, salvo que la ley lo permita.',
        ],
      },
      {
        titulo: 'Disponibilidad y responsabilidad',
        parrafos: [
          'Se procura mantener el sitio disponible, seguro y actualizado, pero no se garantiza la ausencia de interrupciones, errores o virus. La información tiene carácter informativo y no sustituye el acuerdo individual de cada trabajo con la clínica.',
          'El titular no responde de los daños derivados de fallos de redes, del navegador, del equipo del usuario ni del contenido o funcionamiento de sitios de terceros enlazados.',
        ],
      },
      {
        titulo: 'Notificaciones y legislación aplicable',
        parrafos: [
          'Las comunicaciones realizadas por los medios de contacto publicados serán eficaces cuando permitan acreditar su envío o recepción.',
          'Este aviso se rige por la legislación española. Para las cuestiones que puedan surgir se aplicarán los juzgados y tribunales que correspondan conforme a la normativa vigente.',
        ],
      },
    ];
  }

  if (tipo === 'cookies') {
    return [
      {
        titulo: 'Tecnologías utilizadas',
        parrafos: [
          'Guardamos tu elección sobre Google Maps en el almacenamiento local del navegador con la clave tdjv_mapa_v1. Puedes cambiarla en «Configurar cookies» al pie de página o borrar los datos del sitio en el navegador.',
          'No usamos herramientas de analítica ni cookies publicitarias propias. Los enlaces a WhatsApp y Google Maps abren servicios externos que aplican sus propias políticas.',
        ],
      },
      {
        titulo: 'Mapa opcional de Google',
        parrafos: [
          'Si aceptas, la página de contacto podrá cargar un mapa de Google. Al cargarlo, el navegador comunica a Google datos técnicos como la dirección IP. Google puede utilizar cookies.',
          'Si rechazas o cierras el aviso, el mapa permanece desactivado salvo que ya lo hubieras aceptado. Puedes consultar la dirección, ver el horario y abrir el enlace externo igualmente.',
          'Puedes retirar el permiso en «Configurar cookies». Al hacerlo se retira el mapa. Para eliminar cookies ya guardadas por Google, utiliza la configuración de tu navegador.',
        ],
      },
      {
        titulo: 'Cambios y contacto',
        parrafos: [
          'Si incorporamos otras tecnologías opcionales, actualizaremos esta política y solicitaremos una nueva elección antes de activarlas.',
          `Para cualquier duda sobre cookies o el mapa puedes escribir a ${legal.emailContacto}. Última revisión: ${legal.actualizado}.`,
        ],
      },
    ];
  }

  return [
    {
      titulo: 'Responsable del tratamiento',
      parrafos: [
        `${legal.razonSocial}, NIF ${legal.nif}, con domicilio en ${legal.domicilioFiscal}. Puedes contactar en ${legal.emailContacto} o ${legal.telefono}.`,
      ],
    },
    {
      titulo: 'Datos tratados y finalidades',
      parrafos: [
        'La web no tiene formularios de contacto, área de clientes ni subida de casos clínicos. Cuando una clínica llama o escribe por WhatsApp, podemos tratar los datos que facilite, como nombre, clínica, teléfono y contenido de la consulta, para responder, gestionar la relación profesional y prestar el servicio solicitado.',
        'Vercel recibe determinados datos técnicos necesarios para servir y proteger el sitio. Al activar el mapa en Contacto, tu navegador conecta con Google para mostrar la ubicación del laboratorio. No se toman decisiones automatizadas ni se elaboran perfiles individuales.',
      ],
    },
    {
      titulo: 'Base jurídica',
      parrafos: [
        'Las consultas y la preparación de servicios se tratan sobre la base de medidas precontractuales o de la ejecución de la relación contractual, según corresponda. El funcionamiento y la seguridad del sitio y la relación profesional con las clínicas se basan en el interés legítimo. El mapa de Google se activa con tu consentimiento, que puedes retirar desde «Configurar cookies» en el pie de página. Las comunicaciones comerciales que requieran consentimiento solo se enviarán cuando exista una autorización válida.',
      ],
    },
    {
      titulo: 'Destinatarios y transferencias',
      parrafos: [
        'Los datos no se venden ni se ceden para fines propios de terceros. Pueden acceder a ellos Vercel, como proveedor de alojamiento; Google, si activas el mapa; WhatsApp, si eliges utilizar ese canal; proveedores técnicos que necesiten la información mínima para ejecutar un encargo; y las autoridades cuando exista una obligación legal.',
        'Estos proveedores pueden tratar información fuera del Espacio Económico Europeo. Dicho tratamiento se realiza conforme a sus condiciones, garantías y mecanismos de transferencia aplicables. Puedes consultar sus políticas antes de utilizar sus servicios.',
      ],
    },
    {
      titulo: 'Conservación',
      parrafos: [
        'Conservamos los datos de las consultas durante el tiempo necesario para atenderlas. Si comienza una relación comercial, conservamos la información mientras dure y después durante los plazos legales aplicables y el tiempo necesario para atender posibles responsabilidades.',
      ],
    },
    {
      titulo: 'Derechos',
      parrafos: [
        `Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, así como retirar un consentimiento cuando sea la base del tratamiento, escribiendo a ${legal.emailContacto} o a ${legal.domicilioFiscal}. Puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).`,
      ],
    },
  ];
}

export default function Legal({ tipo }: Props) {
  const esAviso = tipo === 'aviso';
  const esCookies = tipo === 'cookies';
  const ruta = esAviso ? '/aviso-legal' : esCookies ? '/cookies' : '/privacidad';

  useSeo(seoRutas[ruta]);

  return (
    <>
      <CabeceraPagina
        titulo={
          esAviso ? 'Aviso legal' : esCookies ? 'Política de cookies' : 'Política de privacidad'
        }
        entrada={
          esAviso
            ? 'Información sobre el titular del sitio y las condiciones de uso.'
            : esCookies
              ? 'Cómo guardamos tus preferencias y cuándo se carga Google Maps.'
              : 'Qué datos tratamos, para qué y cómo puedes ejercer tus derechos.'
        }
      />

      <section className="bg-fondo">
        <div className="contenedor py-20 md:py-28">
          {import.meta.env.DEV && datosPendientes && (
            <p className="mb-12 max-w-[62ch] rounded-base border border-acento bg-panel p-5 text-[15px] leading-relaxed text-tinta">
              Faltan datos fiscales por rellenar en <code>src/data/legal.ts</code>. No publicar esta
              página hasta completarlos y validarlos con un asesor.
            </p>
          )}

          <div className="max-w-[68ch]">
            {bloques(tipo).map((bloque) => (
              <div
                key={bloque.titulo}
                className="border-t border-linea py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="m-0 font-display text-xl leading-snug text-tinta">
                  {bloque.titulo}
                </h2>
                {bloque.parrafos.map((p) => (
                  <p
                    key={p.slice(0, 24)}
                    className="m-0 mt-4 text-[16px] leading-relaxed text-tinta-suave"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
            {esCookies && (
              <a
                href="https://policies.google.com/technologies/partner-sites?hl=es"
                rel="noopener noreferrer"
                target="_blank"
                className="underline"
              >
                Cómo utiliza Google la información de sitios que integran sus servicios
              </a>
            )}
            {tipo !== 'aviso' && (
              <p className="mt-8 text-[16px] text-tinta-suave">
                <Link
                  to={esCookies ? '/privacidad' : '/cookies'}
                  className="text-acento underline underline-offset-4 hover:text-tinta"
                >
                  {esCookies
                    ? 'Consultar la política de privacidad'
                    : 'Consultar la política de cookies'}
                </Link>
              </p>
            )}
            <p className="mt-10 text-[15px] text-tinta-suave">
              Última revisión: {legal.actualizado}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
