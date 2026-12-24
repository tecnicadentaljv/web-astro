import { piezas } from '@data/piezas';
import { Siguiente } from './Clinica';
import { servicios } from '@data/services';
import { whatsappUrl } from '@data/site';
export default function Piezas({ servicio }: { servicio?: string }) {
  const lista = servicio ? piezas.filter((p) => p.servicio === servicio) : piezas.slice(0, 3);
  if (!lista.length) return null;
  return (
    <div className="pieces">
      {lista.map((p) => (
        <figure key={p.archivo}>
          <img
            loading="lazy"
            decoding="async"
            src={'/fotos/' + p.archivo}
            width={p.ancho}
            height={p.alto}
            alt={p.alt}
          />
          <figcaption>{p.pie}</figcaption>
          <a
            className="next"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsappUrl(servicios.find((s) => s.id === p.servicio)?.titulo)}
          >
            Consultar un trabajo similar
          </a>
          {!servicio && <Siguiente to={'/que-hacemos#' + p.servicio}>Ver especialidad</Siguiente>}
        </figure>
      ))}
    </div>
  );
}
