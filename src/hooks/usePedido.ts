import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { servicios } from '@data/services';
import { whatsappUrl } from '@data/site';

export const envio = '/como-enviar-un-caso';
export function usePedido() {
  const { pathname, search, hash } = useLocation();
  // El HTML prerenderizado se comparte entre todas las variantes del enlace.
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  const enEnvio = pathname.replace(/\/$/, '') === envio;
  const ancla = hash.slice(1);
  const id = enEnvio
    ? new URLSearchParams(search).get('trabajo')
    : pathname === '/que-hacemos'
      ? ancla
      : null;
  const servicio = listo ? servicios.find((s) => s.id === id) : undefined;
  const canal = listo && enEnvio && (ancla === 'digital' || ancla === 'fisico') ? ancla : undefined;
  return { servicio, href: whatsappUrl(servicio?.titulo, canal) };
}
