import { useLocation, useNavigate } from 'react-router-dom';
import {
  CaretDown,
  Check,
  Phone,
  WhatsappLogo,
  Scan,
  Package,
  CalendarCheck,
} from '@phosphor-icons/react';
import { Pagina, Siguiente, envio } from '@components/Clinica';
import { usePedido } from '@/hooks/usePedido';
import { servicios } from '@data/services';
import { whatsappUrl, telefonoUrl, CTA_TELEFONO, contacto, type CanalCaso } from '@data/site';

function Consultar({ trabajo, canal }: { trabajo?: string; canal: CanalCaso }) {
  return (
    <a className="wa" href={whatsappUrl(trabajo, canal)} target="_blank" rel="noopener noreferrer">
      <WhatsappLogo size={21} />
      {canal === 'digital' ? 'Consultar envío digital' : 'Coordinar entrega física'}
    </a>
  );
}
export default function Envio() {
  const { servicio, href } = usePedido();
  const navigate = useNavigate();
  const { hash } = useLocation();
  return (
    <Pagina
      ruta={envio}
      title="Cómo enviar un caso"
      intro="Elige escaneado o modelo físico. Abriremos un mensaje en WhatsApp para que lo revises y añadas el número de piezas y la fecha prevista. Evita incluir datos o fotos de pacientes."
    >
      <div className="pedido">
        <div className="selector-trabajo">
          <span id="tipo-trabajo">
            Tipo de trabajo <span>(opcional)</span>
          </span>
          <details
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
            onKeyDown={(e) => {
              const menu = e.currentTarget;
              if (e.key === 'Escape') {
                menu.open = false;
                menu.querySelector('summary')?.focus();
              }
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                menu.open = true;
                const opciones = Array.from(menu.querySelectorAll('button'));
                const i = opciones.findIndex((b) => b === e.target);
                const delta = e.key === 'ArrowDown' ? 1 : -1;
                opciones[
                  i < 0
                    ? delta === 1
                      ? 0
                      : opciones.length - 1
                    : (i + delta + opciones.length) % opciones.length
                ]?.focus();
              }
            }}
          >
            <summary
              id="pieza"
              aria-labelledby="tipo-trabajo valor-pieza"
              aria-describedby="ayuda-pieza"
            >
              <span id="valor-pieza">{servicio?.titulo ?? 'Consulta general'}</span>
              <CaretDown size={20} aria-hidden />
            </summary>
            <div className="opciones-trabajo">
              {[{ id: '', titulo: 'Consulta general' }, ...servicios].map((s) => (
                <button
                  type="button"
                  key={s.id}
                  aria-pressed={s.id === (servicio?.id ?? '')}
                  onClick={(e) => {
                    const menu = e.currentTarget.closest('details');
                    if (menu) {
                      menu.open = false;
                      menu.querySelector('summary')?.focus({ preventScroll: true });
                    }
                    navigate(
                      { pathname: envio, search: s.id ? '?trabajo=' + s.id : '', hash },
                      { replace: true, preventScrollReset: true },
                    );
                  }}
                >
                  {s.titulo}
                  {s.id === (servicio?.id ?? '') && <Check size={18} aria-hidden />}
                </button>
              ))}
            </div>
          </details>
        </div>
        <small id="ayuda-pieza">
          Si eliges una especialidad, la incluiremos en el mensaje de WhatsApp.
        </small>
      </div>
      <div className="pair row-jv opciones-envio">
        <section id="digital">
          <Scan className="icono-jv" size={52} weight="duotone" aria-hidden />
          <h2>Tengo un escaneado</h2>
          <p>
            Dinos qué escáner y plataforma utilizas. Te indicaremos el formato y el canal de envío
            antes de que exportes el archivo.
          </p>
          <Consultar trabajo={servicio?.titulo} canal="digital" />
          <p>
            Confirma la recepción con el responsable. Si falta algún registro, te indicaremos qué
            completar antes del diseño.
          </p>
          <Siguiente to="/tecnologia">Del escaneado al acabado</Siguiente>
        </section>
        <section id="fisico">
          <Package className="icono-jv" size={52} weight="duotone" aria-hidden />
          <h2>Tengo un modelo físico</h2>
          <p>
            Puedes traer el modelo o la impresión a Abastos o consultar cómo enviarlo desde tu
            ciudad. Si necesitas una recogida, dinos tu localidad para confirmar disponibilidad y
            coste.
          </p>
          <Consultar trabajo={servicio?.titulo} canal="fisico" />
          <p>
            {contacto.direccionCompleta}. {contacto.horario}.
          </p>
          <Siguiente to="/contacto#ubicacion">Ver ubicación y mapa</Siguiente>
        </section>
      </div>
      <section id="fecha" className="pair panel-jv">
        <div>
          <CalendarCheck size={42} weight="duotone" aria-hidden />
          <h2>Presupuesto y plazo de entrega</h2>
        </div>
        <div>
          <p>
            Si aún no tienes los registros, puedes consultar las condiciones del primer trabajo.
            Para implantes, indica el sistema y la conexión si los conoces.
          </p>
          <p>
            El mensaje inicia la consulta. Tras revisar el caso, acordamos contigo el presupuesto,
            las pruebas y la fecha antes de fabricar.
          </p>
          <div className="actions">
            <a className="wa" href={href} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={21} />
              Pedir presupuesto
            </a>
            <a className="next" href={telefonoUrl}>
              <Phone size={20} />
              {CTA_TELEFONO}
            </a>
          </div>
        </div>
      </section>
      <Siguiente to="/que-hacemos">Qué preparar para cada especialidad</Siguiente>
    </Pagina>
  );
}
