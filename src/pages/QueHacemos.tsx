import { Pagina, Siguiente, envio } from '@components/Clinica';
import { whatsappUrl } from '@data/site';
import { WhatsappLogo } from '@phosphor-icons/react';
import Piezas from '@components/Piezas';
import { garantia } from '@data/garantia';
import { servicios } from '@data/services';
export default function QueHacemos() {
  return (
    <Pagina
      ruta="/que-hacemos"
      title="Especialidades del laboratorio"
      intro="Elige el trabajo para consultar presupuesto y plazo por WhatsApp. No envíes datos de pacientes. No realizamos prótesis removible."
    >
      <nav className="index-jv" aria-label="Especialidades">
        {servicios.map((s) => (
          <a key={s.id} href={'#' + s.id}>
            {s.titulo}
          </a>
        ))}
        <a href="#garantia">Garantía</a>
      </nav>
      <div className="especialidades">
        {servicios.map((s) => (
          <section id={s.id} key={s.id}>
            <h2>{s.titulo}</h2>
            <div>
              <p>{s.detalle}</p>
              <p className="datos-clinica">
                <strong>¿Qué necesitamos de tu clínica?</strong>
                {s.resumen}
              </p>
              <Piezas servicio={s.id} />
              <div className="actions">
                <a
                  className="wa"
                  href={whatsappUrl(s.titulo)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsappLogo size={21} />
                  Pedir presupuesto
                </a>
                <Siguiente to={envio + '?trabajo=' + s.id}>Preparar el envío</Siguiente>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="panel-jv" id="garantia">
        <h2>Garantía y repeticiones</h2>
        <div className="coberturas">
          {garantia.coberturas.map((c) => (
            <div key={c.plazo}>
              <h3>{c.plazo}</h3>
              <p>{c.alcance}</p>
              <strong>{c.asumimos}.</strong>
            </div>
          ))}
        </div>
        <p>{garantia.limite}</p>
      </section>
      <section className="compromisos">
        <h2>Nuestros compromisos</h2>
        {garantia.compromisos.map((c) => (
          <details key={c.titulo}>
            <summary>{c.titulo}</summary>
            <p>{c.texto}</p>
          </details>
        ))}
      </section>
      <Siguiente to="/tecnologia">Ver cómo fabricamos las piezas</Siguiente>
    </Pagina>
  );
}
