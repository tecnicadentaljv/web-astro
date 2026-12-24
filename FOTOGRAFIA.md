# Fotografía de producto

Priorizar una corona o puente, una arcada sobre implantes y una carilla. La web también funciona sin imágenes.

## Condiciones comunes

- **Fondo**: paño negro mate, sin brillo. Un trozo de fieltro o terciopelo
  barato va perfecto. Nada de fondos blancos ni de mesa de trabajo con cosas.
- **Luz**: de ventana, **lateral**, nunca frontal. La luz lateral es la que
  saca la textura de la cerámica. Si entra muy dura, un folio a modo de
  difusor. **Flash apagado siempre.**
- **Cámara**: modo macro si el móvil lo tiene. **Sin zoom digital**: mejor
  acercar el móvil que ampliar en pantalla.
- **Estabilidad**: apoyar el móvil en algo o usar trípode. A esa distancia
  cualquier temblor se nota.
- **Cantidad**: disparar 10 o 15 de cada una y descartar después. Sale
  gratis y la diferencia entre la buena y la mediocre está en el enfoque.
- **Formato**: la máxima calidad que dé el móvil. No enviar por WhatsApp,
  que recomprime. Pasar por cable, AirDrop, Drive o correo como "archivo original".

## Las seis tomas

| # | Archivo | Qué | Formato |
|---|---|---|---|
| 1 | `corona.jpg` | Corona de cerámica sola, muy de cerca. La estrella. | 3:2 horizontal |
| 2 | `implante.jpg` | Estructura atornillada sobre análogos de implante. | 3:2 horizontal |
| 3 | `arcada.jpg` | Arcada completa montada en modelo, vista de tres cuartos. | 3:2 horizontal |
| 4 | `carillas.jpg` | Carillas a contraluz, para que se vea la translucidez. | 3:2 horizontal |
| 5 | `manos.jpg` | Manos estratificando cerámica, pincel a la vista, sin cara. | 3:4 vertical |
| 6 | `ferula.jpg` | Férula recién pulida, con el brillo del pulido. | 1:1 cuadrada |

## Encuadre

Llenar el encuadre con la pieza. El error típico es dejar demasiado aire
alrededor: la pieza acaba pequeña y la foto pierde toda la fuerza. Si dudas,
acércate más.

En la 4 (carillas a contraluz) colocar la pieza entre la ventana y el móvil,
apoyada en algo que la sujete de canto. Es la foto más difícil y la más
espectacular si sale.

En la 5 (manos) cuidado con el fondo: que detrás no haya cajas, cables ni
papeles. Un paño oscuro detrás y listo.

## Incorporar una pieza

1. Validar derechos y contenido con el laboratorio. Quitar metadatos, identificadores, etiquetas y reflejos. Guardar originales y borradores fuera de la web.
2. Exportar una copia WebP o AVIF a tamaño de presentación, sin ampliar. Colocar únicamente la versión autorizada en public/fotos/.
3. Añadir a piezas en src/data/piezas.ts el servicio, nombre de archivo sin ruta, ancho y alto reales en píxeles, texto alternativo y pie aprobado. Usar solo datos comprobados. Las fotografías del equipo o del proceso no son piezas.
4. Ejecutar npm run build, npm test y npm run preview. Revisar en móvil y escritorio. Las tres primeras imágenes aparecen en portada y todas en su especialidad. Retirar también el archivo público si se revoca la autorización.
