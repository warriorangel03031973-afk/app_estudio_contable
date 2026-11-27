// src/data/materias/avanzado/laboral/unidad3.js
// Nivel Avanzado - Subsidios INSS, Maternidad y Riesgos Laborales en Nicaragua (Decreto 974, Código del Trabajo Art. 141)

export const unidad3 = {
  id: "av-cost-u3",
  numero: 3,
  titulo: "Subsidios INSS, Maternidad y Riesgos Laborales",
  subtitulo: "Cálculo de subsidios por enfermedad común, descanso pre y postnatal, accidentes de trabajo y recuperación ante el INSS en Nicaragua",
  tiempoLectura: "30 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "El subsidio por enfermedad común en Nicaragua se rige por el Reglamento General de la Ley de Seguridad Social (Decreto 974) y protege al trabajador asegurado cuando una enfermedad no profesional lo incapacita temporalmente para laborar. El cálculo parte de la incapacidad certificada por un médico del INSS o por un médico privado reconocido, y se determina sobre el promedio del salario cotizado de las últimas 8 semanas previas al inicio de la incapacidad. La prestación no cubre los primeros 3 días de incapacidad, conocidos como días de carencia, que corren por cuenta del trabajador o de un convenio interno más favorable; a partir del cuarto día el INSS reconoce el 60% de ese salario promedio. El subsidio se paga mientras subsista la incapacidad y tiene un límite legal de 52 semanas, prorrogable en casos calificados, por lo que el contador debe controlar la fecha de inicio y la vigencia del certificado para no duplicar pagos ni periodos."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Enfermedad Común según el Decreto 974: Carencia de 3 Días y 60% desde el Día 4",
      texto: "Base legal: Reglamento General de la Ley de Seguridad Social (Decreto 974) y Ley de Seguridad Social.\n• Los primeros 3 días de incapacidad por enfermedad común no generan subsidio (días de carencia).\n• Desde el día 4 y mientras dure la incapacidad, el INSS paga el 60% del salario promedio de las últimas 8 semanas cotizadas.\n• El subsidio por enfermedad común tiene un tope de 52 semanas por cada periodo de incapacidad.\n• El empleador debe reportar la novedad en la planilla del INSS y conservar el certificado de incapacidad como respaldo.\n• El tiempo de subsidio se considera tiempo de servicio para efectos de antigüedad, pero el monto pagado por el INSS no es salario pagado por el empleador.",
      citas: ["INSS-LABORAL"]
    },
    {
      tipo: "parrafo",
      texto: "El descanso por maternidad está regulado por el Art. 141 del Código del Trabajo (Ley 185): la trabajadora tiene derecho a 4 semanas de descanso prenatal y 8 semanas de descanso postnatal, es decir, 12 semanas equivalentes a 84 días calendario, remuneradas al 100% del salario. La prestación se financia de forma compartida: el INSS cubre el 60% y el empleador asume el 40% restante, de modo que la trabajadora no sufre reducción en su ingreso. En los riesgos laborales, que comprenden los accidentes de trabajo y las enfermedades profesionales, el régimen es más protector: el INSS reconoce el 60% del salario desde el primer día de incapacidad, sin aplicación de los 3 días de carencia, porque el origen del daño es la actividad laboral y no una enfermedad común. Ambos subsidios exigen certificación médica, reporte oportuno en la planilla y control de los plazos para evitar rechazos o pagos improcedentes."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Maternidad (Art. 141 CT) y Riesgos Laborales: Porcentajes y Responsabilidades",
      texto: "Base legal: Art. 141 del Código del Trabajo (Ley 185) y Reglamento General de la Ley de Seguridad Social (Decreto 974).\n• Maternidad: 4 semanas prenatales + 8 semanas postnatales = 84 días al 100% del salario.\n• Financiamiento de maternidad: 60% a cargo del INSS y 40% a cargo del empleador.\n• Riesgos laborales (accidentes de trabajo y enfermedad profesional): 60% del salario desde el día 1, sin días de carencia.\n• El subsidio de maternidad y el de riesgos laborales se calculan sobre el salario promedio cotizado y requieren certificación médica y reporte en la planilla del INSS.\n• El empleador debe pagar puntualmente su 40% en maternidad y no puede descontar al trabajador el subsidio que corresponde al INSS.",
      citas: ["INSS-LABORAL", "INSS-PATRONAL"]
    },
    {
      tipo: "parrafo",
      texto: "Los periodos de subsidio impactan directamente las cotizaciones y las prestaciones laborales. Durante la incapacidad, el INSS acredita las semanas cotizadas correspondientes al subsidio, pero el monto del subsidio no forma parte de la base salarial que el empleador paga, por lo que no se le descuenta el 7% laboral ni genera el 21.5% o 22.5% patronal sobre ese componente, salvo el tratamiento particular de la planilla. La antigüedad del trabajador continúa corriendo y las vacaciones se siguen acumulando a razón de 2.5 días por mes trabajado, aunque el pago efectivo del descanso se programe al reintegro. En el aguinaldo, el subsidio del INSS no integra la base de cálculo porque no es salario devengado pagado por el empleador; en cambio, el 40% de maternidad que paga la empresa sí constituye remuneración y debe incluirse en la base del décimo tercer mes. Estas diferencias obligan a separar en la nómina el subsidio del INSS, el aporte patronal y el salario ordinario para no distorsionar las provisiones de vacaciones y aguinaldo."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Contabilización de Cuentas por Cobrar al INSS y Control de Provisiones",
      texto: "1. Cuando el empleador adelanta el pago del subsidio, registre el Débito en Cuentas por Cobrar al INSS y el Crédito en Bancos o Sueldos por Pagar por el monto que el INSS reembolsará.\n2. En maternidad, separe el 60% del INSS (cuenta por cobrar) del 40% del empleador (gasto de personal), porque solo el aporte patronal integra la base de aguinaldo.\n3. Al recibir el reembolso del INSS, acredite la Cuentas por Cobrar al INSS contra Bancos y verifique que el monto coincida con la planilla reportada.\n4. Controle mensualmente la antigüedad de las cuentas por cobrar al INSS; los reclamos no reportados dentro del plazo pueden perder reconocimiento.\n5. Mantenga un auxiliar por trabajador con fechas de incapacidad, certificados, porcentajes aplicados y montos reclamados para sustentar auditorías del INSS y del MITRAB.",
      citas: ["INSS-LABORAL", "INSS-PATRONAL"]
    }
  ],
  ejemplos: [
    {
      titulo: "Subsidio por Enfermedad Común de 12 Días",
      enunciado: "Un empleado con salario mensual de C$ 15,000.00 presenta incapacidad por enfermedad común de 12 días (médico del INSS). Salario diario = C$ 15,000.00 / 30 = C$ 500.00. Días 1 al 3: carencia sin subsidio. Días 4 al 12 (9 días): subsidio del INSS al 60% = 9 × C$ 500.00 × 60% = C$ 2,700.00. El empleador adelanta el subsidio al trabajador y lo recupera del INSS.",
      explicacion: "1. Salario diario = C$ 15,000.00 / 30 días = C$ 500.00.\n2. Días de carencia (1 al 3): sin pago de subsidio.\n3. Días subsidiados (4 al 12): 9 días × C$ 500.00 = C$ 4,500.00 al 100%.\n4. Subsidio INSS al 60% = C$ 4,500.00 × 60% = C$ 2,700.00.\n5. El INSS no retiene el 7% laboral sobre el subsidio; tampoco genera aporte patronal sobre ese monto.\n6. Asiento por adelanto: Débito 1341 Cuentas por Cobrar al INSS C$ 2,700.00 / Crédito 2141 Nómina por Pagar C$ 2,700.00.\n7. Al reembolsar el INSS: Débito 1113 Bancos C$ 2,700.00 / Crédito 1341 Cuentas por Cobrar al INSS C$ 2,700.00.",
      asiento: [
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Subsidio Enfermedad)", debe: 2700.00, haber: 0 },
        { cuenta: "21411 - Nómina Fabril por Pagar (Subsidio Adelantado)", debe: 0, haber: 2700.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Reembolso INSS)", debe: 2700.00, haber: 0 },
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Subsidio Enfermedad)", debe: 0, haber: 2700.00 }
      ],
      cuentasT: [
        { cuenta: "Cuentas por Cobrar al INSS (Subsidio Enfermedad)", debe: ["2,700.00"], haber: ["2,700.00"], saldo: "Cero (recuperado del INSS)" },
        { cuenta: "Nómina por Pagar (Subsidio Adelantado al Trabajador)", debe: [], haber: ["2,700.00"], saldo: "Acreedor: C$ 2,700.00 (pagado al trabajador)" },
        { cuenta: "Bancos (Reembolso INSS)", debe: ["2,700.00"], haber: [], saldo: "Deudor: C$ 2,700.00 (efectivo recibido)" }
      ]
    },
    {
      titulo: "Subsidio por Maternidad de 84 Días (60% INSS + 40% Empleador)",
      enunciado: "Una trabajadora con salario mensual de C$ 20,000.00 accede a su descanso por maternidad: 4 semanas prenatales + 8 semanas postnatales = 84 días. Salario diario = C$ 20,000.00 / 30 = C$ 666.67. Total a cubrir = 84 días × C$ 666.67 = C$ 56,000.04 (aprox. C$ 56,000.00). Financiamiento: INSS 60% = C$ 33,600.00; empleador 40% = C$ 22,400.00.",
      explicacion: "1. Salario diario = C$ 20,000.00 / 30 días = C$ 666.67.\n2. 84 días de descanso al 100% = 84 × C$ 666.67 = C$ 56,000.04 ≈ C$ 56,000.00.\n3. Parte del INSS (60%) = C$ 56,000.00 × 60% = C$ 33,600.00.\n4. Parte del empleador (40%) = C$ 56,000.00 × 40% = C$ 22,400.00.\n5. Asiento de pago a la trabajadora: Débito 1341 Cuentas por Cobrar al INSS C$ 33,600.00; Débito 6121 Gastos de Personal (Maternidad 40%) C$ 22,400.00 / Crédito 2141 Nómina por Pagar C$ 56,000.00.\n6. El 40% del empleador integra la base de aguinaldo y vacaciones; el 60% del INSS no.\n7. Al reembolsar el INSS: Débito 1113 Bancos C$ 33,600.00 / Crédito 1341 Cuentas por Cobrar al INSS C$ 33,600.00.",
      asiento: [
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Maternidad 60%)", debe: 33600.00, haber: 0 },
        { cuenta: "61211 - Gastos de Personal (Maternidad Empleador 40%)", debe: 22400.00, haber: 0 },
        { cuenta: "21411 - Nómina Fabril por Pagar (Maternidad Total)", debe: 0, haber: 56000.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Reembolso INSS)", debe: 33600.00, haber: 0 },
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Maternidad 60%)", debe: 0, haber: 33600.00 }
      ],
      cuentasT: [
        { cuenta: "Cuentas por Cobrar al INSS (Maternidad 60%)", debe: ["33,600.00"], haber: ["33,600.00"], saldo: "Cero (reembolsado)" },
        { cuenta: "Gasto de Personal (Maternidad Empleador 40%)", debe: ["22,400.00"], haber: [], saldo: "Deudor: C$ 22,400.00" },
        { cuenta: "Nómina por Pagar (Maternidad Total a Trabajadora)", debe: [], haber: ["56,000.00"], saldo: "Acreedor: C$ 56,000.00 (pagado)" },
        { cuenta: "Bancos (Reembolso INSS Maternidad)", debe: ["33,600.00"], haber: [], saldo: "Deudor: C$ 33,600.00" }
      ]
    },
    {
      titulo: "Accidente de Trabajo desde el Día 1 (Sin Carencia)",
      enunciado: "Un empleado sufre un accidente de trabajo con incapacidad de 10 días. Salario mensual C$ 18,000.00 → diario C$ 600.00. En riesgos laborales no hay días de carencia: el INSS paga el 60% desde el día 1. Subsidio = 10 días × C$ 600.00 × 60% = C$ 3,600.00. El empleador adelanta el monto y lo recupera del INSS.",
      explicacion: "1. Salario diario = C$ 18,000.00 / 30 días = C$ 600.00.\n2. Riesgo laboral: sin días de carencia; subsidio desde el día 1.\n3. Subsidio INSS = 10 días × C$ 600.00 × 60% = C$ 3,600.00.\n4. El subsidio por accidente de trabajo no es salario pagado por el empleador; no se descuenta INSS laboral del 7% ni se causa aporte patronal sobre ese monto.\n5. Asiento por adelanto: Débito 1341 Cuentas por Cobrar al INSS (Riesgo Laboral) C$ 3,600.00 / Crédito 2141 Nómina por Pagar C$ 3,600.00.\n6. Al reembolsar el INSS: Débito 1113 Bancos C$ 3,600.00 / Crédito 1341 Cuentas por Cobrar al INSS C$ 3,600.00.",
      asiento: [
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Riesgo Laboral)", debe: 3600.00, haber: 0 },
        { cuenta: "21411 - Nómina Fabril por Pagar (Subsidio Accidente)", debe: 0, haber: 3600.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Reembolso INSS)", debe: 3600.00, haber: 0 },
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Riesgo Laboral)", debe: 0, haber: 3600.00 }
      ],
      cuentasT: [
        { cuenta: "Cuentas por Cobrar al INSS (Riesgo Laboral)", debe: ["3,600.00"], haber: ["3,600.00"], saldo: "Cero (recuperado del INSS)" },
        { cuenta: "Nómina por Pagar (Subsidio Accidente Adelantado)", debe: [], haber: ["3,600.00"], saldo: "Acreedor: C$ 3,600.00 (pagado al trabajador)" },
        { cuenta: "Bancos (Reembolso INSS Accidente)", debe: ["3,600.00"], haber: [], saldo: "Deudor: C$ 3,600.00" }
      ]
    },
    {
      titulo: "Cálculo de Promedio de Últimas 8 Semanas para Subsidio",
      enunciado: "Un trabajador con salario variable presentó 8 semanas de remuneraciones antes de su incapacidad por enfermedad común: C$ 8,000, C$ 9,000, C$ 8,500, C$ 9,500, C$ 8,200, C$ 8,800, C$ 9,100 y C$ 8,900 (pagos quincenales cada 2 semanas, 4 quincenas en 8 semanas). Calcular el salario promedio y el subsidio por 5 días subsidiados (después de 3 días de carencia).",
      explicacion: "1. Suma de las 4 quincenas de las últimas 8 semanas = C$ 8,000 + C$ 9,000 + C$ 8,500 + C$ 9,500 + C$ 8,200 + C$ 8,800 + C$ 9,100 + C$ 8,900 = C$ 70,000.00.\n2. Promedio por quincena = C$ 70,000.00 / 4 = C$ 17,500.00 mensual equivalente.\n3. Salario diario = C$ 17,500.00 / 30 días = C$ 583.33.\n4. Días subsidiados (después de 3 de carencia): 5 días × C$ 583.33 = C$ 2,916.65 al 100%.\n5. Subsidio INSS al 60% = C$ 2,916.65 × 60% = C$ 1,750.00.\n6. Asiento: Débito 1341 Cuentas por Cobrar al INSS C$ 1,750.00 / Crédito 2141 Nómina por Pagar C$ 1,750.00.",
      asiento: [
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Promedio 8 Semanas)", debe: 1750.00, haber: 0 },
        { cuenta: "21411 - Nómina Fabril por Pagar (Subsidio Enfermedad)", debe: 0, haber: 1750.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Reembolso INSS)", debe: 1750.00, haber: 0 },
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Promedio 8 Semanas)", debe: 0, haber: 1750.00 }
      ],
      cuentasT: [
        { cuenta: "Cuentas por Cobrar al INSS (Promedio 8 Semanas)", debe: ["1,750.00"], haber: ["1,750.00"], saldo: "Cero (reembolsado)" },
        { cuenta: "Nómina por Pagar (Subsidio Adelantado)", debe: [], haber: ["1,750.00"], saldo: "Acreedor: C$ 1,750.00" },
        { cuenta: "Bancos (Reembolso INSS Promedio 8 Semanas)", debe: ["1,750.00"], haber: [], saldo: "Deudor: C$ 1,750.00" }
      ]
    },
    {
      titulo: "Compensación de Subsidio en Factura del INSS",
      enunciado: "La empresa ha adelantado subsidios por enfermedad común y maternidad por un total de C$ 4,000.00, registrados en Cuentas por Cobrar al INSS. En la planilla del mes corriente le corresponde pagar al INSS la cuota patronal de C$ 6,000.00. Decide compensar: aplica los C$ 4,000.00 de CxC contra la cuota patronal y paga solo la diferencia de C$ 2,000.00.",
      explicacion: "1. Total de subsidios adelantados y cobrables al INSS = C$ 4,000.00.\n2. Cuota patronal del mes a pagar al INSS = C$ 6,000.00.\n3. Compensación: C$ 6,000.00 - C$ 4,000.00 = C$ 2,000.00 a pagar en efectivo.\n4. Asiento de compensación: Débito 21441 INSS Patronal e INATEC por Pagar C$ 6,000.00 / Crédito 1341 Cuentas por Cobrar al INSS C$ 4,000.00 / Crédito 1113 Bancos C$ 2,000.00.\n5. Esta compensación debe estar soportada con la planilla digital (VAF) del INSS y los comprobantes de reembolso de subsidios.\n6. El saldo de Cuentas por Cobrar al INSS queda en cero para este período.",
      asiento: [
        { cuenta: "21441 - INSS Patronal e INATEC por Pagar (Caja INSS)", debe: 6000.00, haber: 0 },
        { cuenta: "1341 - Cuentas por Cobrar al INSS (Subsidos Adelantados)", debe: 0, haber: 4000.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Pago Neto INSS)", debe: 0, haber: 2000.00 }
      ],
      cuentasT: [
        { cuenta: "Cuentas por Cobrar al INSS (Compensación Factura)", debe: ["4,000.00"], haber: ["4,000.00"], saldo: "Cero (compensado)" },
        { cuenta: "INSS Patronal e INATEC por Pagar (Cuota Mensual)", debe: ["6,000.00"], haber: [], saldo: "Deudor: C$ 6,000.00 (obligación cancelada)" },
        { cuenta: "Bancos (Pago Neto Diferencia al INSS)", debe: [], haber: ["2,000.00"], saldo: "Acreedor: C$ 2,000.00 (efectivo salida)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cost-u3-q1",
      pregunta: "¿Cuántos días de carencia tiene el subsidio por enfermedad común en Nicaragua antes de que el INSS comience a pagar?",
      opciones: [
        "Cero días",
        "Tres días",
        "Siete días",
        "Quince días"
      ],
      respuestaCorrecta: 1,
      explicacion: "Según el Decreto 974, los primeros 3 días de incapacidad por enfermedad común son días de carencia sin subsidio; a partir del día 4 el INSS paga el 60%."
    },
    {
      id: "av-cost-u3-q2",
      pregunta: "¿Qué porcentaje del salario promedio paga el INSS por enfermedad común a partir del cuarto día de incapacidad?",
      opciones: [
        "50%",
        "60%",
        "75%",
        "100%"
      ],
      respuestaCorrecta: 1,
      explicacion: "El INSS reconoce el 60% del salario promedio de las últimas 8 semanas cotizadas desde el día 4 de la incapacidad por enfermedad común."
    },
    {
      id: "av-cost-u3-q3",
      pregunta: "¿Sobre qué base se calcula el subsidio por enfermedad común?",
      opciones: [
        "El salario mínimo nacional",
        "El promedio del salario cotizado de las últimas 8 semanas",
        "El último salario mensual devengado",
        "El salario promedio de los últimos 6 meses"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Decreto 974 establece que el subsidio por enfermedad común se calcula sobre el promedio de las últimas 8 semanas cotizadas al INSS."
    },
    {
      id: "av-cost-u3-q4",
      pregunta: "¿Cuántas semanas de descanso prenatal le corresponden a la trabajadora según el Art. 141 del Código del Trabajo?",
      opciones: [
        "2 semanas",
        "4 semanas",
        "6 semanas",
        "8 semanas"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 141 del Código del Trabajo (Ley 185) otorga 4 semanas de descanso prenatal y 8 semanas de descanso postnatal."
    },
    {
      id: "av-cost-u3-q5",
      pregunta: "¿Cuántos días totales de descanso remunerado tiene la maternidad en Nicaragua?",
      opciones: [
        "42 días",
        "56 días",
        "84 días",
        "98 días"
      ],
      respuestaCorrecta: 2,
      explicacion: "4 semanas prenatales + 8 semanas postnatales = 12 semanas = 84 días calendario al 100% del salario."
    },
    {
      id: "av-cost-u3-q6",
      pregunta: "¿Cómo se financia el descanso por maternidad según la normativa nicaragüense?",
      opciones: [
        "100% a cargo del empleador",
        "100% a cargo del INSS",
        "60% INSS y 40% empleador",
        "50% INSS y 50% empleador"
      ],
      respuestaCorrecta: 2,
      explicacion: "La prestación de maternidad se financia 60% por el INSS y 40% por el empleador, para que la trabajadora reciba el 100% de su salario."
    },
    {
      id: "av-cost-u3-q7",
      pregunta: "¿Qué ocurre con el aguinaldo (décimo tercer mes) respecto al subsidio de maternidad?",
      opciones: [
        "El subsidio completo del INSS integra la base del aguinaldo",
        "Solo el 40% pagado por el empleador integra la base del aguinaldo",
        "El aguinaldo se suspende durante el descanso de maternidad",
        "El subsidio del INSS se descuenta del aguinaldo"
      ],
      respuestaCorrecta: 1,
      explicacion: "El subsidio del INSS no es salario devengado por el empleador; solo el 40% de maternidad pagado por la empresa constituye remuneración para la base del aguinaldo."
    },
    {
      id: "av-cost-u3-q8",
      pregunta: "¿Cuántos días de carencia se aplican al subsidio por riesgos laborales (accidente de trabajo)?",
      opciones: [
        "Tres días de carencia",
        "Cinco días de carencia",
        "Sin carencia, se paga desde el día 1",
        "Siete días de carencia"
      ],
      respuestaCorrecta: 2,
      explicacion: "En riesgos laborales el INSS reconoce el subsidio desde el primer día de incapacidad, sin aplicar los 3 días de carencia de la enfermedad común."
    },
    {
      id: "av-cost-u3-q9",
      pregunta: "¿Qué porcentaje del salario paga el INSS por riesgos laborales desde el día 1?",
      opciones: [
        "50%",
        "60%",
        "70%",
        "100%"
      ],
      respuestaCorrecta: 1,
      explicacion: "Para accidentes de trabajo y enfermedades profesionales, el INSS paga el 60% del salario desde el día 1, sin días de carencia."
    },
    {
      id: "av-cost-u3-q10",
      pregunta: "¿Qué efecto tiene el subsidio por enfermedad común sobre las vacaciones y el aguinaldo del trabajador?",
      opciones: [
        "El tiempo de subsidio no cuenta para antigüedad ni prestaciones",
        "El subsidio del INSS se descuenta de las vacaciones y el aguinaldo",
        "El tiempo de subsidio cuenta como tiempo de servicio, pero el monto del INSS no integra la base del aguinaldo",
        "El trabajador pierde todas sus prestaciones durante el subsidio"
      ],
      respuestaCorrecta: 2,
      explicacion: "El periodo de subsidio se considera tiempo de servicio y las vacaciones siguen acumulando, pero el subsidio del INSS no es salario pagado por el empleador, por lo que no integra la base de aguinaldo."
    },
    {
      id: "av-cost-u3-q11",
      pregunta: "¿Cuándo debe el empleador registrar una Cuenta por Cobrar al INSS?",
      opciones: [
        "Siempre que pague aguinaldo al trabajador",
        "Cuando el empleador adelanta el pago de un subsidio que el INSS debe reembolsar",
        "Solo en despidos por justa causa",
        "Nunca, el INSS paga directamente al trabajador"
      ],
      respuestaCorrecta: 1,
      explicacion: "La cuenta por cobrar al INSS se registra cuando el empresa adelanta el subsidio al trabajador y lo recupera mediante reembolso o compensación en la planilla del INSS."
    },
    {
      id: "av-cost-u3-q12",
      pregunta: "¿Cómo se compensa un saldo a favor del empleador en Cuentas por Cobrar al INSS?",
      opciones: [
        "Se descarta y se gastea como pérdida",
        "Se compensa contra la cuota patronal del INSS en la planilla mensual, pagando solo la diferencia",
        "Se devuelve al trabajador en efectivo",
        "Se transfiere a INATEC"
      ],
      respuestaCorrecta: 1,
      explicacion: "El empleador puede aplicar el saldo de Cuentas por Cobrar al INSS contra las cuotas patronales pendientes en la planilla digital (VAF) y pagar solo la diferencia al INSS."
    }
  ]
};
