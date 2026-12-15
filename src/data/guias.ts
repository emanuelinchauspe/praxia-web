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
];

export const guiaUrl = (slug: string) => `guia-${slug}.html`;
