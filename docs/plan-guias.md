# Plan de guías (SEO) — praxiagestion.com.ar

15/12/2026. Objetivo: traer dueños de consultorios y clínicas desde Google con
guías que respondan una búsqueda concreta y terminen en "Pedí una demo".

No hay datos de volumen todavía (Search Console recién arranca): el orden sale
de la intención de compra y de dónde Praxia ya tiene algo distinto para mostrar.
A las 4 y 8 semanas se reordena con las búsquedas reales de Search Console.

## Reglas de cada guía

- Una búsqueda principal por guía (título y h1 la contienen); 900–1.500 palabras.
- Responde la pregunta aunque no compren: primero el cómo, Praxia después.
- Capturas reales de Odonto Demo / Kine Demo (como las del sitio), datos enmascarados.
- Nada inventado: ni testimonios ni cifras sin fuente; casos reales solo con permiso.
- Enlaces internos: a su especialidad, a precios y a otra guía; cierre con demo.
- Firma "Emanuel Inchauspe, Praxia" + fecha de actualización.
- Tono del sitio (DESIGN.md): le habla al dueño de clínica, sin jerga técnica.

## Tanda 1 — intención alta, diferencial claro (una por semana)

| # | Guía | Búsquedas que apunta | Lleva a |
|---|------|----------------------|---------|
| 1 | Recordatorios de turnos por WhatsApp: manual o automático, y cuánto cuesta cada uno | recordatorio de turnos por whatsapp, cómo reducir el ausentismo de pacientes, mensaje recordatorio turno | Inicio, precios |
| 2 | Cómo liquidar los honorarios de los profesionales de una clínica (publicada 17/12/2026) | liquidación de honorarios profesionales, porcentaje odontólogo clínica, cómo pagar a los profesionales | Inicio (caja y liquidación) |
| 3 | Cambiar de KinesioPlus a otro sistema: qué datos se pasan y cuánto tarda (publicada 21/12/2026) | alternativa a kinesioplus, exportar datos kinesioplus, sistema para kinesiología | Kinesiología |
| 4 | Cómo organizar los tratamientos FKT: sesiones, cupo por horario y obra social (publicada 24/12/2026) | sistema turnos kinesiología, planilla sesiones fkt, cupo pacientes kinesiología | Kinesiología |

## Tanda 2 — volumen mayor, más competencia

| # | Guía | Búsquedas | Lleva a |
|---|------|-----------|---------|
| 5 | Facturación electrónica ARCA para consultorios y profesionales de la salud | factura electrónica arca odontólogo, monotributo profesional de la salud factura | Precios |
| 6 | Odontograma digital: qué tiene que tener (dentición mixta, periodontograma) (publicada 28/12/2026) | odontograma digital, odontograma online, periodontograma | Odontología |
| 7 | Historia clínica electrónica en un consultorio chico: qué pide la ley | historia clínica electrónica ley 26.529, historia clínica digital consultorio | Seguridad |
| 8 | Turnos online para el consultorio: cómo dejar que el paciente reserve solo | turnos online consultorio, agenda online odontólogo | Precios (Autoagenda) |
| 9 | Presupuesto odontológico en cuotas: cómo armarlo y cobrarlo | presupuesto odontológico, financiar tratamiento dental en cuotas | Odontología |
| 10 | Excel o sistema de gestión: cuándo conviene pasar un consultorio | planilla excel consultorio, sistema de gestión para consultorio | Precios |

La 7 necesita revisión legal (borrador legal 4 bis como base). La 5 se publica
cuando la primera clínica facture por ARCA (mostrar algo real).

## Tanda 3 — después de medir

- Locales: "software para clínicas en Mar del Plata" (con el Perfil de Empresa de Google).
- Comparativas por especialidad, solo si Search Console muestra búsquedas de marcas.
- Reforzar las 2–3 guías que más impresiones tengan con poco clic (título/descripción).

## Técnica (hecha con la guía 1)

- Una página por guía: `src/pages/guia-<slug>.astro` con el layout `Guia.astro`
  (miga, firma, "Seguir leyendo", cierre, JSON-LD `Article` + `BreadcrumbList`).
- Metadatos en `src/data/guias.ts` (arman el índice `guias.html` y los enlaces).
- URLs planas (`guia-<slug>.html`) porque el sitio usa rutas relativas; en
  Search Console se filtran por `guia-`.
- Entran solas al sitemap. Enlace "Guías" en el pie.
- Piezas recreadas con textos reales (p. ej. `ChatWhatsApp.astro`) cuando la
  demo de staging no tiene datos suficientes para una captura.

## Flujo

1. Claude redacta borrador + capturas en una rama, PR draft.
2. Manu revisa datos y tono (lo que dice tiene que ser cierto en la app hoy).
3. Merge = publicado; pedir indexación de la URL en Search Console.
4. Reutilizar cada guía en Instagram (carrusel) y en el agente de WhatsApp.

## Medición

Search Console → Rendimiento, filtrado por `guia-`: impresiones, clics y
consultas a las 4 y 8 semanas; demos con origen en guías vía `origen.js`.
