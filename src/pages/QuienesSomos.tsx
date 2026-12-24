import { Pagina, Siguiente } from '@components/Clinica';
export default function QuienesSomos() {
  return (
    <Pagina
      ruta="/quienes-somos"
      title="El equipo de Abastos"
      intro="En la calle del Palleter, en Valencia, seis personas trabajamos juntas para que tu clínica tenga un contacto directo desde la primera consulta hasta la entrega."
    >
      <section className="panel-jv historia">
        <h2>De Técnica Dental Badal a Técnica Dental JV</h2>
        <div className="pair">
          <p>
            Durante más de treinta años, Técnica Dental Badal trabajó con numerosas clínicas
            dentales desde este mismo taller de Abastos. Dos de sus técnicos tomamos el relevo y hoy
            dirigimos el laboratorio con un nuevo nombre, Técnica Dental JV.
          </p>
          <p>
            Con la nueva marca queremos que trabajar con nosotros sea más ágil y sencillo. Desde el
            primer mensaje te indicamos qué necesitamos para empezar y acordamos contigo las pruebas
            y la fecha de entrega antes de fabricar.
          </p>
        </div>
      </section>
      <div className="pair">
        <section>
          <h2>Quién lleva tu caso</h2>
          <p>
            El responsable del caso habla contigo y coordina al equipo de diseño digital, metales,
            cerámica y acabado. Puedes preguntarle por una prueba o por el estado de una pieza sin
            tener que explicar de nuevo el encargo.
          </p>
          <Siguiente to="/contacto">Horario y ubicación en Abastos</Siguiente>
        </section>
        <section>
          <h2>Del diseño a la mesa de trabajo</h2>
          <p>
            Antes de fabricar, revisamos el espacio disponible, los márgenes y las referencias de
            color. Si detectamos una duda, la resolvemos con la clínica. En el taller damos a la
            cerámica su textura y caracterización a mano.
          </p>
          <Siguiente to="/tecnologia">Cómo combinamos CAD y acabado manual</Siguiente>
        </section>
      </div>
    </Pagina>
  );
}
