import { Link } from 'react-router-dom';
import { WhatsappLogo, Phone, MapPin } from '@phosphor-icons/react';
import { navegacion, contacto, telefonoUrl, CTA_TELEFONO } from '@data/site';
import { useSeo } from '@/hooks/useSeo';
import { seoRutas } from '@data/seo';
import type { ReactNode } from 'react';

import { envio, usePedido } from '@/hooks/usePedido';
export { envio };
export function Siguiente({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="next" to={to}>
      {children}
    </Link>
  );
}
export function Consulta({
  inicio = false,
  id = 'contacto',
  cierre = false,
}: {
  inicio?: boolean;
  id?: string;
  cierre?: boolean;
}) {
  const { href } = usePedido();
  return (
    <div id={id}>
      {!cierre && (
        <p className="respuesta-jv">
          <strong>Respondemos en menos de un día laborable.</strong>
        </p>
      )}
      <div className="actions">
        <a className="wa" href={href} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={23} aria-hidden />
          Pedir presupuesto
        </a>
        {inicio ? (
          <Siguiente to={envio}>Cómo enviar un caso</Siguiente>
        ) : (
          <a className="next" href={telefonoUrl}>
            <Phone size={20} aria-hidden />
            {CTA_TELEFONO}
          </a>
        )}
      </div>
      {!cierre && (
        <small>
          Revisa el mensaje en WhatsApp antes de enviarlo. Sin datos ni fotos de pacientes.
        </small>
      )}
    </div>
  );
}
export function CierreContacto({ inicio = false }: { inicio?: boolean }) {
  return (
    <section className="cierre">
      <div className="shell block-jv">
        <h2>{inicio ? '¿Tienes un caso en mente?' : 'Consulta tu primer trabajo'}</h2>
        <Consulta cierre id={inicio ? 'contacto-final' : 'contacto'} />
      </div>
    </section>
  );
}
export function Direccion({ children }: { children: ReactNode }) {
  return (
    <section className="location" id="ubicacion" aria-labelledby="ubicacion-titulo">
      <div className="address">
        <h2 id="ubicacion-titulo">Abastos, Valencia</h2>
        <p>{contacto.direccionCompleta}</p>
      </div>
      {children}
      <a className="wa map-link" href={contacto.mapsUrl} target="_blank" rel="noopener noreferrer">
        <MapPin size={20} />
        Abrir en Google Maps
      </a>
      <div className="hours">
        <h3>Horario del laboratorio</h3>
        <p>{contacto.horario}.</p>
      </div>
    </section>
  );
}
export function Pagina({
  ruta,
  title,
  intro,
  children,
  contact = false,
}: {
  ruta: string;
  title: string;
  intro: string;
  children: ReactNode;
  contact?: boolean;
}) {
  useSeo(seoRutas[ruta]);
  return (
    <div className="jv interior">
      <section className="pale">
        <div className="shell block-jv">
          <Link to="/">Inicio</Link> / {navegacion.find((item) => item.href === ruta)?.texto}
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          {contact && <Consulta />}
        </div>
      </section>
      <div className="shell block-jv">{children}</div>
      {!contact && ruta !== envio && <CierreContacto />}
    </div>
  );
}
