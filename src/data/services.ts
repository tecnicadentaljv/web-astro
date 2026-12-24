export const servicios = [
  [
    'protesis-fija',
    'Prótesis fija',
    'Fabricamos coronas unitarias y puentes, también de cerámica sobre estructura metálica. Revisamos los márgenes, el espacio y los puntos de contacto.',
    'Indica el número de piezas, el material previsto y si necesitamos coordinar el color.',
  ],
  [
    'implantes',
    'Prótesis sobre implantes',
    'Trabajamos con restauraciones atornilladas y cementadas. Verificamos la compatibilidad de los componentes antes de diseñar.',
    'Para la primera consulta, identifica el sistema, la conexión y los aditamentos disponibles.',
  ],
  [
    'trabajos-grandes',
    'Arcadas completas',
    'En rehabilitaciones y puentes de varias piezas sobre implantes, planificamos contigo las pruebas intermedias.',
    'Indica la extensión del trabajo y las fechas previstas para poder valorar el calendario.',
  ],
  [
    'carillas',
    'Carillas',
    'Acordamos con tu clínica el color y el nivel de caracterización de las carillas antes de trabajar la cerámica.',
    'Cuéntanos cuántas piezas necesitas. El técnico te indicará qué referencias de color aportar y por qué canal.',
  ],
  [
    'estetica',
    'Cerámica y estética',
    'Estratificamos la cerámica a mano y trabajamos la textura superficial y el brillo en el laboratorio.',
    'Comenta con el equipo el acabado que buscas y si necesitas coordinar una toma de color.',
  ],
  [
    'ferulas',
    'Férulas de descarga',
    'Combinamos diseño digital e impresión 3D con pulido y ajuste manual.',
    'Dinos si partes de un modelo o de un escaneado para concretar los registros necesarios. Consulta la cobertura específica de férulas más abajo.',
  ],
].map(([id, titulo, detalle, resumen]) => ({
  id,
  titulo,
  detalle,
  resumen,
  destacado: ['protesis-fija', 'implantes', 'carillas'].includes(id),
}));
export const noHacemos = {
  titulo: 'Prótesis removible',
  texto: 'No realizamos prótesis removible.',
};
