// Guías del sitio (docs/plan-guias.md). Cada una es una página
// src/pages/guia-<slug>.astro con el layout Guia.astro; esta lista arma el
// índice (guias.html), el "Seguir leyendo" y el JSON-LD.
export interface GuiaMeta {
  slug: string;
  titulo: string;
  /** Título corto para el índice y los enlaces. */
  corto: string;
  descripcion: string;
  /** ISO, fecha de publicación y de última revisión. */
  publicada: string;
  actualizada: string;
  minutos: number;
}

export const guias: GuiaMeta[] = [
  {
    slug: 'recordatorios-de-turnos-por-whatsapp',
    titulo: 'Recordatorios de turnos por WhatsApp: manual o automático, y cuánto cuesta cada uno',
    corto: 'Recordatorios de turnos por WhatsApp',
    descripcion:
      'Las tres formas de recordar turnos por WhatsApp en un consultorio, cuánto cuesta cada una en tiempo y en plata, qué tiene que decir el mensaje y qué pasa cuando el paciente confirma o cancela.',
    publicada: '2026-12-15',
    actualizada: '2026-12-15',
    minutos: 7,
  },
  {
    slug: 'liquidacion-de-honorarios-profesionales',
    titulo: 'Cómo liquidar los honorarios de los profesionales de una clínica',
    corto: 'Liquidación de honorarios profesionales',
    descripcion:
      'Liquidar por lo cobrado o por prestación realizada, qué porcentaje se lleva cada profesional (general, por obra social o fijo), qué tiene que mostrar la liquidación y los errores más comunes.',
    publicada: '2026-12-17',
    actualizada: '2026-12-17',
    minutos: 7,
  },
  {
    slug: 'cambiar-de-kinesioplus',
    titulo: 'Cambiar de KinesioPlus a otro sistema: qué datos se pasan y cuánto tarda',
    corto: 'Cambiar de KinesioPlus a otro sistema',
    descripcion:
      'Dónde guarda KinesioPlus tus datos, qué se pasa a un sistema nuevo (pacientes, tratamientos con sus sesiones y turnos), qué hay que revisar antes y cómo hacer el día del cambio sin perder turnos.',
    publicada: '2026-12-21',
    actualizada: '2026-12-21',
    minutos: 6,
  },
  {
    slug: 'organizar-tratamientos-fkt',
    titulo: 'Cómo organizar los tratamientos FKT: sesiones, cupo por horario y obra social',
    corto: 'Cómo organizar los tratamientos FKT',
    descripcion:
      'Qué anotar de cada tratamiento de kinesiología, cómo agendar la serie de sesiones, calcular el cupo por horario, resolver las faltas y qué hacer cuando la obra social autoriza otra cantidad.',
    publicada: '2026-12-24',
    actualizada: '2026-12-24',
    minutos: 7,
  },
  {
    slug: 'odontograma-digital',
    titulo: 'Odontograma digital: qué tiene que tener para usarlo todos los días',
    corto: 'Odontograma digital: qué tiene que tener',
    descripcion:
      'Qué mirar en un odontograma digital antes de elegirlo: caras y colores, versiones por fecha, dentición mixta, periodontograma con comparación y paso al presupuesto. Con seis preguntas para la demo.',
    publicada: '2026-12-28',
    actualizada: '2026-12-28',
    minutos: 7,
  },
];

export const guiaUrl = (slug: string) => `guia-${slug}.html`;
