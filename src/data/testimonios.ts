// Valoraciones reales de clientes, con permiso para publicarlas con su nombre
// (confirmado por Manu el 15/12/2026; el de Valentina, el 17/12/2026). Texto como
// lo escribió cada uno, con tildes y puntuación corregidas (el de Valentina pasa a
// tercera persona lo que le decía a Ema). No se inventan ni se editan para vender más.
export interface Testimonio {
  id: string;
  cita: string;
  firma: string;
  odontologia?: boolean;
}

export const testimonios: Testimonio[] = [
  {
    id: 'josefina-nexo',
    cita:
      'Con el uso de Praxia me cambió la dinámica del consultorio. Desde agendar un paciente, la historia clínica y el odontograma digitalizado, realizar la evolución diaria del paciente y hasta los presupuestos a pasar, me ahorra mucho tiempo y llego a hacerlo en la propia consulta.',
    firma: 'Josefina, Nexo',
    odontologia: true,
  },
  {
    id: 'hernan-nexo',
    cita:
      'Muy recomendable. Agiliza el trabajo de papelerío de historias clínicas. El dictado por voz del odontograma es de gran ayuda y rápido, se puede hacer desde el celular, y la ventaja de tener en cualquier dispositivo toda la información de pacientes, agenda y organización es buenísimo.',
    firma: 'Hernán, Nexo',
    odontologia: true,
  },
  {
    id: 'carola-mvp',
    cita:
      'La verdad es que desde mi rol de secretaria en el centro MVP, Praxia me facilitó mucho el trabajo diario. Me permite organizar mejor los turnos, tener un control más claro de los pacientes y gestionar todo de una manera más rápida. Adquirir una herramienta así nos ayudó mucho.',
    firma: 'Carola, recepción de MVP',
  },
  {
    id: 'paulina-psicologa',
    cita:
      'El uso de Praxia me permitió tener todo en un solo lugar, agenda con los turnos, ficha de pacientes, historias clínicas donde voy cargando todos los avances y una mejor organización financiera porque voy registrando tanto los ingresos como los gastos mensuales. Esta última función me resulta muy útil a la hora de realizar la facturación, porque puedo visualizar toda la información que necesito en una sola pantalla.',
    firma: 'Paulina, psicóloga',
  },
  {
    id: 'valentina-jacobs-gimenez',
    cita:
      'Praxia nos ayudó a organizarnos en el consultorio: digitalizamos historias clínicas, planes de tratamiento y presupuestos, y centralizamos todo en un mismo lugar. Adjuntamos radiografías en orden cronológico y tenemos recordatorios de cuándo les tocan los controles a los pacientes. Nos simplificó el día a día y nos ayudó a ordenar las finanzas del consultorio. Estamos contentos con el sistema y con la atención de Ema, súper personalizada, con mucha paciencia y siempre con buena onda. ¡Lo recomendamos!',
    firma: 'Valentina, Jacobs Gimenez',
    odontologia: true,
  },
];
