# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro con salida estática (decidido 01/12/2026). Se sigue publicando por FTP en Ferozo (`public_html`) con la GitHub Action, ahora subiendo `dist/`. Ferozo ejecuta PHP: `lead.php` (formulario de demo + API de conversiones de Meta) se mantiene tal cual en `public/`. `public_html/app` es la app y el deploy de la web nunca la toca.

## Users

Primario: el dueño o la dueña de una clínica o consultorio de salud en Argentina, de cualquier especialidad, con 2 a 15 profesionales y recepción. Decide y paga. Hoy reparte el trabajo entre WhatsApp, papel, Excel o un sistema viejo (KinesioPlus), y a fin de mes no sabe con certeza cuánto cobró cada profesional ni cuánto se perdió en ausencias.

Secundario: el profesional que atiende solo o con una recepcionista (plan Esencial). Hoy los clientes son sobre todo de odontología y kinesiología, pero el sitio no tiene que alejar a otras especialidades (psicología, nutrición, fonoaudiología, etc.).

Quien llega al sitio viene de Instagram, Facebook, una recomendación o una demo, casi siempre desde el celular.

## Product Purpose

Praxia es el sistema de gestión de la clínica: turnos, historia clínica, presupuestos, caja y liquidaciones en un mismo lugar, con el módulo de la especialidad. El sitio tiene que dejar claro, en segundos, por qué una clínica lo necesita y llevar a pedir una demo o la prueba de 15 días.

## Positioning

- Multiespecialidad: un núcleo común (agenda, historia clínica, presupuestos, caja, analítica) que sirve a cualquier especialidad, más módulos propios donde los hay. Odontología y kinesiología son los módulos más desarrollados hoy; se muestran como ejemplos, nunca como límite (decidido 01/12/2026).
- Se paga por profesional que atiende; la recepción va sin cargo.
- La migración la hace Praxia (Excel, KinesioPlus, Google Calendar) y la puesta en marcha es por videollamada.
- Cada pago queda a nombre de quien hizo la prestación: liquidación por profesional sin planillas paralelas, incluso con pacientes compartidos.
- La clínica usa su propio logo y color en la app, los PDF y los consentimientos.
- PraxIA: asistente de IA incluido (dictado, evoluciones ordenadas, nota pre-consulta, textos al paciente); propone y el profesional revisa.

## Operating Context

Recepción da turnos y cobra; el profesional evoluciona y carga prestaciones; el dueño mira caja, liquidaciones y analítica. Recordatorios por WhatsApp (manual con mensaje armado, o automático por la API desde el número de la clínica). Obras sociales con aranceles propios. Pesos y dólares. Se usa en la computadora de recepción y en el celular, sin instalar nada.

## Capabilities and Constraints

En producción (01/12/2026), entre otros: agenda por profesional con cupo, turnos fijos y grupales, sala de espera; recordatorios y mensajes automáticos de WhatsApp; historia clínica con versiones y consentimientos firmados a distancia; presupuestos por fases y financiación en cuotas; caja, liquidaciones por prestación, pesos y dólares; aranceles por obra social; analítica; permisos por rol; feriados y reprogramación masiva; ausencias de profesionales.

Odontología: odontograma (dentición mixta), periodontograma, ATM, ortodoncia, laboratorio.
Kinesiología: tratamientos FKT con sesiones numeradas, evolución por sesión, cupo por horario.
Módulos opcionales: Stock, Entrenamiento (rutinas + portal del alumno).

Precios: Esencial USD 29, Profesional USD 59, Integral USD 129 por mes; anual con 2 meses sin cargo; las clínicas que ya pagaban conservan su precio hasta nov-2027 (bonificación "precio fundador", no es oferta pública); prueba de 15 días sin tarjeta. Se cobra en pesos al oficial del BNA.

Todo lo que el sitio afirme tiene que existir en la app. Ante la duda, se pregunta.

## Brand Commitments

- Nombre "Praxia" e isotipo de cruz (obligatorios). PraxIA se escribe así.
- Paleta y tipografía del sitio: libres; no tienen que copiar el manual de la app (decidido 01/12/2026).
- Voz: español rioplatense, de vos, concreta; nombra cosas de la clínica (turno, ficha, caja, liquidación, obra social), no promesas genéricas.
- Sin emojis en la interfaz; ✦ solo para PraxIA.

## Evidence on Hand

- La app real en `app.praxiagestion.com.ar` y capturas en `assets/img/screenshots/`.
- Video del hero (`assets/video/`) y video de 30 s (en el servidor, fuera de git).
- Clínicas reales usando Praxia: LAM y A-Mar Salud (kinesiología), MVP (kinesiología y área física), Urrutipi Estética Dental (odontología). Testimonios con permiso para publicar (15/12/2026): Josefina y Hernán de Nexo (odontología), Carola de recepción de MVP y Paulina, psicóloga. El 17/12/2026 se sumó Valentina, de Jacobs Gimenez (odontología). Viven en `src/data/testimonios.ts`.
- No hay todavía: logos de clientes, cifras publicables. No se inventan.

## Product Principles

1. Claridad antes que impresión: el dueño de clínica entiende qué gana en la primera pantalla, sea cual sea su especialidad.
2. Mostrar la clínica funcionando (turnos, cobros, liquidaciones) en vez de listar funciones.
3. Bajar el miedo al cambio: migración hecha por nosotros, prueba gratis, sin permanencia.
4. Transparencia como prueba: precios, costos de WhatsApp, datos que salen con la IA y seguridad, a la vista.
5. Solo afirmaciones verdaderas y verificables en la app.

## Accessibility & Inclusion

WCAG 2.1 AA (contraste, foco visible, navegación por teclado, `prefers-reduced-motion`). Primero celular.
