import { useContext } from 'react';
import { MapTrifold } from '@phosphor-icons/react';
import { Pagina, Siguiente, Direccion, envio } from '@components/Clinica';
import { MapaContext } from '@/lib/mapa';
import { contacto } from '@data/site';

export default function Contacto() {
  const { permitido, configurar } = useContext(MapaContext);
  return (
    <Pagina
      ruta="/contacto"
      title="Habla con nosotros"
      intro="¿Tienes una fecha prevista? Cuéntanos qué pieza necesita tu clínica y si tienes un escaneado o un modelo. Te ayudamos a preparar el primer envío."
      contact
    >
      <Direccion>
        {permitido ? (
          <div className="map map-container">
            <iframe
              className="map-frame"
              title="Técnica Dental JV en la calle del Palleter, 23, Valencia"
              src={contacto.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="map consent-map">
            <MapTrifold weight="duotone" size={54} />
            <h3>Mapa de Google</h3>
            <p>Puedes activar el mapa aquí o abrirlo directamente en Google Maps.</p>
            <button className="wa" onClick={configurar}>
              Configurar el mapa
            </button>
          </div>
        )}
      </Direccion>
      <div id="preguntas" className="actions">
        <Siguiente to={envio}>Cómo enviar un caso</Siguiente>
        <Siguiente to="/que-hacemos">Consultar especialidades</Siguiente>
      </div>
    </Pagina>
  );
}
