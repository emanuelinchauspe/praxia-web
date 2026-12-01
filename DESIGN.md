# Praxia web: dirección visual

Fijada el 01/12/2026. Referencia construida: `.impeccable/mocks/decision/agenda-praxia.html` (fuera de git; este documento es la fuente).

## La idea

**La agenda de turnos en papel que pasa a Praxia.** El sitio se arma como una agenda abierta: hojas con renglones, columnas por profesional y horarios. Lo de antes (escrito a mano, tachado, con signos de pregunta) convive con lo de ahora (turnos cargados en Praxia, confirmados y cobrados). El dueño se reconoce en el papel y ve el cambio sin leer una lista de funciones.

Dos voces que no se mezclan:
- **A mano = el problema.** Nombres mal escritos, tachones, "llamar??", notas al margen. Solo en Kalam y solo para lo que hoy se pierde.
- **Tipeado = Praxia.** Turnos, estados, montos. Siempre en Outfit, con el color de su estado.

## Paleta

La de Praxia: el logo y la app usan la misma tinta y el mismo celeste.

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#1b2a3a` | Fondo de la tapa (detrás de la agenda), titulares, botón principal |
| `--ink-deep` | `#121e29` | Hover del botón principal |
| `--paper` | `#f6f5f1` | Hojas de la agenda |
| `--bone` | `#fafaf9` | Texto y botón sobre la tinta |
| `--rule` | `#dfe3e6` | Renglones (1 px cada 38 px) |
| `--muted` | `#55636c` | Texto secundario, encabezados de columna |
| `--graphite` | `#6e7c85` | Horarios, letra a mano en lápiz |
| `--spark` | `#2e8ea8` | Turno dado (borde) y resaltado del titular al 35 % |
| `--spark-text` | `#1f6f86` | Links y texto celeste sobre papel |
| `--success` | `#2e9b7a` | Confirmado por WhatsApp, cobrado |
| `--danger` | `#c05a3e` | Tachones, bordes y fondos de estados de error |
| `--danger-text` | `#9c4730` | Texto en ladrillo (fecha de la hoja, notas al margen): `--danger` no llega a 4,5:1 sobre el papel |

Los estados van con fondo del color al 12–13 % y un borde izquierdo de 3 px del color pleno. No se suman colores fuera de esta tabla. Para texto chico se usan `--muted`, `--spark-text` y `--danger-text`; `--graphite` y `--danger` quedan para bordes, fondos e íconos (01/12, auditoría de contraste).

## Tipografía

- **Outfit** (400–700) para todo lo de Praxia. Titular 700, de `clamp(40px, 4.6vw, 64px)`, interlineado 1.02 y tracking −0.025em.
- **Kalam** (400) solo para lo escrito a mano, a 16–19 px. Nunca en botones, titulares ni datos de Praxia.
- Fecha de la hoja en mayúsculas, 14 px y tracking 0.14em, en ladrillo. Es el único texto en mayúsculas espaciadas junto con los encabezados de columna.
- Horarios y montos con `font-variant-numeric: tabular-nums`.

## Piezas

- **Agenda abierta:** dos hojas sobre la tinta, radio de 3 px y una sombra baja, con un pliegue central suave. En pantallas menores a 900 px las hojas se apilan y el pliegue desaparece.
- **Renglones:** las filas de la agenda caen sobre el renglón (38 px). El contenido de cada sección se alinea a esa grilla cuando se pueda.
- **Turno cargado:** una línea, con elipsis si no entra, y el formato "Apellido, Nombre · Prestación".
- **Botones:** principal en tinta y secundario con borde de 1.5 px, ambos con radio de 2 px. El hero lleva "Pedí una demo" y "Mirá cómo funciona", con la línea de los 15 días debajo.
- **Nota al margen:** Kalam en ladrillo, rotada −2°, una por pantalla como máximo.
- **Captura real:** desde el 01/12 el producto se muestra con pantallas reales de la app, no recreadas: las piezas recreadas lo hacían ver más básico de lo que es. Salen de Odonto Demo y Kine Demo en staging con `npm run capturas` (`scripts/capturas.mjs`: reloj fijo en un día con datos, nombres de staging cambiados por los de ejemplo, teléfonos y documentos enmascarados) y se pegan sobre el papel con `Captura.astro`: borde de 1 px, radio de 3 px, sombra baja y link a la pantalla entera. El contenido se saca a 900 px de ancho para que se lea achicado; tablas anchas, a 1280. Se recrean en HTML solo la calculadora de precios, el WhatsApp del paciente, el odontograma que se toca y los ejemplos de PraxIA.

## Movimiento

Los turnos tipeados aparecen escalonados, con un desplazamiento de 4 px, 120 ms entre uno y otro y la curva `cubic-bezier(.22, 1, .36, 1)`. Lo escrito a mano no se anima. Todo respeta `prefers-reduced-motion`.

## Qué no

- Nada de mockups de laptop o celular flotando, tarjetas iguales con sombra para todo, títulos chicos en mayúsculas arriba de cada sección, íconos decorativos ni emojis.
- Nada de degradados ni de colores de marca nuevos.
- El papel no se vuelve un disfraz: sin manchas de café, sin clips ni texturas fotográficas. Alcanzan los renglones, el pliegue y la letra a mano.
- No nombrar especialidades en el titular. Los datos de ejemplo mezclan odontología y kinesiología.
