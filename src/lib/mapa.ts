import { createContext } from 'react';
export type PreferenciaMapa = 'aceptado' | 'rechazado';
export const claveMapa = 'tdjv_mapa_v1';
export const MapaContext = createContext({ permitido: false, configurar: () => {} });
