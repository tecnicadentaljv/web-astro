import { useSeo } from '@/hooks/useSeo';
import { seoRutas } from '@data/seo';
import { faq } from '@data/faq';
import { Link } from 'react-router-dom';
import { MapPin, Scan, Package } from '@phosphor-icons/react';
import { CierreContacto, Consulta, Siguiente, envio } from '@components/Clinica';
import { piezas } from '@data/piezas';
const destacados = [
  ['protesis-fija', 'Prótesis fija', 'Coronas y puentes'],
  ['implantes', 'Implantes', 'Piezas unitarias y arcadas'],
  ['carillas', 'Estética dental', 'Carillas y cerámica'],
  ['ferulas', 'Férulas', 'Férulas de descarga'],
] as const;
const pasos = [
  ['Cuéntanos qué necesitas', 'Indica la pieza, si tienes escaneado o modelo y la fecha prevista.'],
  ['Revisamos el caso', 'Te explicamos cómo enviarlo y comprobamos si falta algún registro.'],
  ['Acordamos la entrega', 'Concretamos las pruebas y la fecha contigo antes de fabricar.'],
];
export default function Home() {
  useSeo(seoRutas['/']);
  return (
    <div className="jv">
      <section className="blue">
        <div className="shell hero">
          <div>
            <Link className="place" to="/contacto#ubicacion">
              <MapPin weight="fill" size={17} />
              Abastos · Valencia
            </Link>
            <h1>
              Laboratorio de prótesis dental <span>para clínicas de Valencia</span>
            </h1>
            <p className="lead">
              ¿Una corona, una arcada o unas carillas? Consulta precio y plazo con el responsable de
              tu caso. Trabajamos con escaneados y modelos físicos.
            </p>
            <Consulta inicio />
          </div>
          <div className="drawing" aria-hidden="true">
            <img src="/favicon.svg" width="320" height="320" alt="" />
          </div>
        </div>
      </section>
      <section className="shell block-jv" id="especialidades">
        <p className="label">Especialidades</p>
        <h2>¿Qué necesita tu clínica?</h2>
        <div className="services">
          {destacados.map(([id, titulo, descripcion]) => {
            const foto =
              piezas.find((pieza) => pieza.servicio === id) ??
              (id === 'carillas'
                ? piezas.find((pieza) => pieza.servicio === 'estetica')
                : undefined);
            return (
              <Link className="service" key={id} to={'/que-hacemos#' + id}>
                <div className="service-photo" aria-hidden="true">
                  {foto && (
                    <img
                      src={'/fotos/' + foto.archivo}
                      width={foto.ancho}
                      height={foto.alto}
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  )}
                </div>
                <div className="service-copy">
                  <h3>{titulo}</h3>
                  <span>{descripcion}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="process" id="flujo">
        <div className="shell block-jv">
          <p className="label">Primer encargo</p>
          <h2>Del primer contacto a la entrega</h2>
          <ol className="three">
            {pasos.map(([titulo, texto], i) => (
              <li key={titulo}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="routes">
            <Link to={envio + '#digital'}>
              <Scan size={29} />
              Tengo un escaneado
            </Link>
            <Link to={envio + '#fisico'}>
              <Package size={29} />
              Tengo un modelo físico
            </Link>
          </div>
        </div>
      </section>
      <section className="shell block-jv pair" id="por-que">
        <div id="compromiso">
          <p className="label">El laboratorio</p>
          <h2>Seis personas en Abastos</h2>
          <p>
            En la calle del Palleter se fabrican prótesis desde hace más de treinta años. Dos
            técnicos de ese mismo taller dirigen hoy Técnica Dental JV.
          </p>
          <Siguiente to="/quienes-somos">Conocer al equipo</Siguiente>
          <div id="garantia">
            <Siguiente to="/que-hacemos#garantia">Garantía y repeticiones</Siguiente>
          </div>
        </div>
        <div id="preguntas">
          <h2>Preguntas frecuentes</h2>
          {faq.map((f) => (
            <details key={f.pregunta}>
              <summary>{f.pregunta}</summary>
              <p>{f.respuesta}</p>
            </details>
          ))}
        </div>
      </section>
      <CierreContacto inicio />
    </div>
  );
}
