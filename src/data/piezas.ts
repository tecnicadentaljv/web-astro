// Solo piezas aprobadas para publicación. Mantener los borradores fuera del sitio.
export type Pieza = {
  servicio:
    | 'protesis-fija'
    | 'implantes'
    | 'carillas'
    | 'ferulas'
    | 'trabajos-grandes'
    | 'estetica';
  archivo: string;
  ancho: number;
  alto: number;
  alt: string;
  pie: string;
};
export const piezas: Pieza[] = [];
