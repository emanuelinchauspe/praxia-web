# Sitio nuevo de Praxia: plan

Decidido el 01/12/2026: le habla primero al dueño de clínica, de cualquier especialidad (odontología y kinesiología son ejemplos, no el límite); multipágina en Astro (estático, FTP a Ferozo); el producto se muestra con UI recreada en HTML, no con capturas; el manual de marca es obligatorio solo en logo y nombre; código directo, sin maqueta de imagen: la dirección visual se escribe en `DESIGN.md` y se revisa sobre lo construido. Producto: ver `PRODUCT.md`.

## La idea que ordena todo

El sitio actual lista funciones. El nuevo cuenta **un día en la clínica**: recepción da el turno, el recordatorio sale solo, el profesional atiende y evoluciona, el paciente paga, y a fin de mes cada profesional cobra lo que le corresponde sin una planilla. El dueño se reconoce en ese recorrido y entiende por qué necesita Praxia sin leer una lista de funciones.

## Mapa del sitio

| Página | Para qué | Contenido |
|---|---|---|
| Inicio `/` | Entender en 10 s y pedir demo | Promesa + CTA · lo que hoy se pierde · un día en la clínica · especialidad · cambiarse es fácil · prueba · precios en una línea · confianza · CTA |
| Especialidades `/especialidades` | Que cualquier especialidad se vea incluida | El núcleo sirve a todas; módulos propios de odontología y kinesiología como ejemplos; "¿tu especialidad no está?" con contacto |
| Odontología `/odontologia` | SEO y detalle de especialidad | Odontograma (dentición mixta), periodontograma, presupuesto por pieza y por fases, cuotas, laboratorio, ATM y ortodoncia, aranceles por obra social, pesos y dólares |
| Kinesiología `/kinesiologia` | SEO y detalle de especialidad | Tratamientos FKT con sesiones numeradas, cupo por horario y turnos grupales, reprogramación por feriados, ausentes, migración desde KinesioPlus, módulo Entrenamiento |
| Precios `/precios` | Decidir plan y sacarse dudas | 3 planes, anual, precio fundador, qué incluye, costo de WhatsApp, créditos de IA, preguntas frecuentes (tipo de cambio, baja, migración, prueba) |
| Seguridad e IA `/seguridad` | Confianza | Aislamiento por clínica, 2FA, backups, auditoría, permisos por rol; PraxIA: qué datos salen, a quién, qué no se guarda |
| Demo, Gracias, Privacidad, Términos | Igual que hoy | Se migran sin cambiar lógica (`lead.php`, píxel, origen) |

Los anclas viejas (`/#precios`, `/#seguridad`, `/#praxia`) redirigen a las páginas nuevas con un script chico en el Inicio.

## Inicio, sección por sección

1. **Promesa.** Titular sobre el resultado para el dueño (turnos, cobros y liquidaciones en orden), sin nombrar especialidades. CTA principal "Pedí una demo" (formulario de `demo.html`) con la línea "Después, 15 días gratis sin tarjeta. Migramos tus pacientes."; secundario "Mirá cómo funciona" (baja a "Un día en la clínica" o abre el video de 30 s). "Probalo 15 días" vuelve como botón propio solo cuando exista el alta automática: hoy la prueba arranca después de la demo, al crear la clínica. A la derecha, la agenda de la clínica recreada en HTML con varios profesionales y la sala de espera moviéndose.
2. **Lo que hoy se pierde.** Tres situaciones del dueño con su costo concreto (el turno que no vino, la liquidación a mano, la ficha que no aparece), cada una con su respuesta en Praxia al lado. Sin íconos ni tarjetas.
3. **Un día en la clínica.** Recorrido en 5 momentos (recepción → recordatorio → consulta → cobro → fin de mes), cada uno con su pieza de UI recreada. En el celular, en vertical; en la computadora, con desplazamiento.
4. **Tu especialidad.** El núcleo sirve a cualquier especialidad; odontología y kinesiología aparecen como los módulos más completos (odontograma, sesiones FKT), junto a otras especialidades que ya trabajan con el núcleo. Link a Especialidades.
5. **Cambiarse es fácil.** Migramos tus pacientes (Excel, KinesioPlus, Google Calendar), puesta en marcha por videollamada, 15 días gratis sin tarjeta, sin permanencia.
6. **Clínicas que ya lo usan.** Testimonios con nombre, foto y clínica cuando lleguen. Hasta entonces la sección no se publica: nada de citas inventadas.
7. **Precio en una línea.** "Pagás por quien atiende, la recepción va sin cargo. Desde USD 29." Link a Precios.
8. **Confianza.** Seguridad y PraxIA en un bloque corto, link a la página.
9. **Cierre.** CTA de demo.

## Funciones: qué va dónde

Decidido el 01/12/2026. Regla: arriba, el dolor diario del dueño de cualquier especialidad; abajo, lo que le importa a quien ya está decidiendo.

1. **Hero.** Solo cuatro: agenda de varios profesionales, WhatsApp que confirma solo, cobros y caja, liquidación de fin de mes ya hecha. Debajo del CTA, las razones para cambiarse: migración, 15 días gratis, recepción sin cargo.
2. **Un día en la clínica.** Una función por momento: turno (agenda, sala de espera) → recordatorio automático por WhatsApp → consulta (historia clínica, evoluciones, dictado con PraxIA) → presupuesto por fases con firma → cobro (caja, obra social, cuotas) → fin de mes (liquidación por profesional).
3. **Especialidades.** Odontología: odontograma con dentición mixta, periodontograma, presupuesto por pieza, laboratorio. Kinesiología: tratamientos FKT (sesiones numeradas, cambio de días, ausentes, cierre), área física, Entrenamiento. En el Inicio, una pieza de cada una como gancho.
4. **Precios, Seguridad o detalle.** Permisos por rol, auditoría, 2FA, aislamiento, backups, analítica, Stock, pesos y dólares, cuotas, feriados, ausencias de profesionales, reprogramación masiva, identidad de la clínica, soporte con tickets.

PraxIA no va en el hero: ahí lo hace ver como un SaaS más "con IA"; en el momento de la consulta se ve el tiempo que ahorra.

## Piezas de UI recreada (componentes Astro)

**Cambio del 01/12/2026:** después de construir las fases 3 a 5 y de la auditoría, el producto pasa a mostrarse con capturas reales (ver "Captura real" en `DESIGN.md`). Siguen recreados solo la calculadora, el WhatsApp del paciente, el odontograma táctil y los ejemplos de PraxIA. La lista de abajo queda como registro.

Con datos de ejemplo, livianas, accesibles, que respetan `prefers-reduced-motion`:

- Agenda semanal con varios profesionales y sala de espera.
- Recordatorio de WhatsApp con la confirmación del paciente.
- Ficha del paciente con saldo y próximo turno.
- Odontograma de pocas piezas que se marca al tocar una cara.
- Serie de sesiones FKT con ausente y reprogramación.
- Caja del día y liquidación por profesional.
- PraxIA (la demo actual, rediseñada).

## Fases (un PR cada una)

0. **Producto y plan.** `PRODUCT.md` y este documento. Hecho.
1. **Dirección visual.** Hecho: la agenda de turnos en papel que pasa a Praxia, con la paleta de Praxia, fijada en `DESIGN.md` el 01/12. Referencia construida en `.impeccable/mocks/decision/agenda-praxia.html`.
2. **Base en Astro.** Migrar las páginas actuales 1:1, deploy subiendo `dist/`, `lead.php` en `public/`, CI de chequeo adaptado. Riesgo: el FTP borra lo que había subido y ya no está; revisar qué archivos del servidor no están en git (video de 30 s, `praxia-lead-config.php`) antes del primer deploy.
3. **Inicio nuevo** con las piezas de UI.
4. **Odontología y Kinesiología.**
5. **Precios y Seguridad e IA.**
6. **Testimonios** cuando lleguen; imagen OG real, sitemap, revisión de Lighthouse y accesibilidad.

## Pendiente de vos

- Pedir testimonios (frase, foto, permiso para nombre y clínica) a LAM, A-Mar Salud, MVP y Urrutipi.
