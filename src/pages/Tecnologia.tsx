import { Pagina, Siguiente, envio } from '@components/Clinica';
import { Scan, Cube, Printer, PaintBrush } from '@phosphor-icons/react';
const fases = [
  [
    Scan,
    'Escaneado y modelo',
    'Si recibimos un modelo físico, lo digitalizamos con el escáner de sobremesa. Si tu clínica trabaja con escáner intraoral, comprobamos primero el formato y revisamos el archivo.',
  ],
  [
    Cube,
    'Diseño CAD/CAM',
    'Diseñamos la pieza en el laboratorio. En trabajos sobre implantes revisamos el sistema, la conexión y los aditamentos antes de continuar.',
  ],
  [
    Printer,
    'Impresión y fresado',
    'Imprimimos modelos y férulas en 3D en Abastos. Para las piezas que requieren fresado trabajamos con un centro externo de Valencia.',
  ],
  [
    PaintBrush,
    'Acabado manual',
    'Estratificamos y caracterizamos la cerámica a mano y contrastamos el color con las referencias acordadas. En las férulas, el pulido y el ajuste final también son manuales.',
  ],
] as const;
export default function Tecnologia() {
  return (
    <Pagina
      ruta="/tecnologia"
      title="Diseño digital y acabado manual"
      intro="Dos formas de empezar el trabajo en Abastos, con un archivo de tu escáner o con un modelo que digitalizamos aquí."
    >
      <div className="fases">
        {fases.map(([Icono, title, text]) => (
          <section key={title}>
            <Icono className="icono-jv" size={52} weight="duotone" aria-hidden />
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <div className="actions">
        <Siguiente to={envio + '#digital'}>Preparar un escaneado</Siguiente>
        <Siguiente to="/que-hacemos">Ver especialidades</Siguiente>
      </div>
    </Pagina>
  );
}
