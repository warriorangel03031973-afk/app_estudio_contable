// src/data/materias/avanzado/laboral/unidad1.js
// Nivel Avanzado - Nómina Avanzada y Liquidaciones Laborales en Nicaragua (Código del Trabajo Ley 185, Ley de Seguridad Social, Ley 822)

export const unidad1 = {
  id: "av-cost-u1",
  numero: 1,
  titulo: "Nómina Variable, Comisiones, Séptimo Día y Proyección de IR",
  subtitulo: "Cálculo de séptimo día por remuneración variable, horas extras mixtas y retención de IR sobre ingresos ocasionales en Nicaragua",
  tiempoLectura: "30 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "En el sector nicaragüense, una parte sustancial de la fuerza laboral devenga remuneraciones variables: comisiones sobre ventas, bonos por productividad e incentivos por cumplimiento de metas o trabajo a destajo. Es fundamental distinguir la remuneración fija (sueldo base garantizado) de la variable (comisiones, bonos e incentivos), porque ambas integran el salario ordinario según el Art. 84 del Código del Trabajo (Ley 185). Toda percepción habitual que el trabajador reciba por sus servicios forma parte integrante del salario para todos los efectos legales: cotización al INSS Laboral (7%), INSS Patronal, INATEC (2%) y la base de cálculo de vacaciones, aguinaldo, séptimo día e indemnización. El Código del Trabajo y la Ley 822 regulan la integración salarial y el cálculo de deducciones para esta modalidad."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Cálculo Obligatorio del Séptimo Día sobre Comisiones y Salario Variable (Art. 64 CT)",
      texto: "El Art. 64 del Código del Trabajo establece que todo trabajador que labore seis días continuos en la semana tiene derecho irrenunciable a un día de descanso remunerado (el séptimo día).\n• Para trabajadores con salario mensual o quincenal fijo: el pago del día de descanso ya se encuentra incluido en la remuneración convenida.\n• Para trabajadores comisionistas puros o por unidad de obra (a destajo): como no tienen sueldo base, el séptimo día debe calcularse y pagarse por separado dividiendo el total de comisiones devengadas en los seis días de labor entre seis.\nFórmula: Séptimo Día = Total Comisiones Devengadas en la Semana / 6 días hábiles.\nEl empleador debe liquidarlo por separado en la nómina, identificándolo claramente como Séptimo Día o Descanso Semanal Remunerado, sin perjuicio de la base para INSS e IR."
    },
    {
      tipo: "parrafo",
      texto: "Jornadas de trabajo y horas extras según el Código del Trabajo de Nicaragua: jornada diurna 8 horas diarias y 48 horas semanales; jornada nocturna 7 horas diarias y 42 horas semanales; jornada mixta 7.5 horas diarias y 45 horas semanales. El trabajador que exceda su jornada diaria o semanal tiene derecho al pago de horas extraordinarias con un recargo del 100% (pago doble) sobre el valor de la hora normal correspondiente. En la jornada mixta, las horas que excedan el límite de 7.5 horas diarias se retribuyen según su naturaleza: diurnas con recargo doble sobre la hora diurna y nocturnas con recargo doble sobre la hora nocturna. Las horas extras tienen un límite legal de 3 horas diarias y 9 horas semanales, y siempre generan las cargas patronales y laborales correspondientes (INSS e INATEC)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Cálculo Práctico de Horas Extras Dobles en Jornada Mixta",
      texto: "1. Identifique el tipo de jornada y su límite diario: diurna 8h, nocturna 7h, mixta 7.5h.\n2. Valor hora normal = Salario Mensual / 30 días / horas de la jornada.\n3. Horas extras diurnas = valor hora diurna x 2 (recargo 100%).\n4. Horas extras nocturnas = valor hora nocturna x 2 (recargo 100%).\n5. En jornada mixta, clasifique cada hora extra como diurna o nocturna según el horario en que se laboró.\n6. Sobre el monto de horas extras también se descuenta INSS Laboral (7%) y se causa INSS Patronal e INATEC.\nRecomendación: registre por colaborador el detalle de horas extras diurnas y nocturnas con el comprobante de asistencia, para sustentar la deducibilidad fiscal y evitar observaciones del MITRAB."
    },
    {
      tipo: "parrafo",
      texto: "Proyección anual del IR Laboral (Art. 23 Ley 822): dado que las comisiones y los salarios variables fluctúan mes a mes, el reglamento de la Ley de Concertación Tributaria contempla el método de proyección de expectativas. En cada mes se proyecta la remuneración multiplicando el neto imponible de ese mes por 12 meses, se aplica la escala progresiva del Art. 23 y se deduce la cuota mensual resultante de dividir el impuesto anual entre 12. Esto permite que las retenciones mensuales se ajusten gradualmente durante el año. Al cierre del ejercicio fiscal en diciembre, el empleador está obligado a realizar la Liquidación y Ajuste Anual de Rentas del Trabajo, sumando todos los ingresos efectivamente percibidos en el año (sueldo base, comisiones, bonos, vacaciones pagadas y cualquier ingreso ocasional) y comparándolos con las retenciones practicadas mes a mes, para ajustar el saldo a favor o en contra del colaborador."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento Fiscal de Pagos Ocasionales: Bonos, Vacaciones Pagadas y Comisiones Extraordinarias",
      texto: "Los pagos ocasionales tributan mediante recálculo de la expectativa anual del Art. 23 Ley 822:\n• Bonos y pagos por productividad: se incluyen en la base de proyección mensual y en el ajuste anual de diciembre; si se pagan fuera del calendario regular, el empleador debe recalcular inmediatamente la expectativa anual y retener el diferencial correspondiente.\n• Vacaciones pagadas en dinero: están gravadas al IR y sujetas a INSS Laboral (7%); a diferencia del aguinaldo, que está exento.\n• Comisiones extraordinarias: al percibirse se recalcula la expectativa anual de IR y se ajustan las retenciones de los meses subsiguientes.\nEl empleador debe documentar el carácter ocasional o habitual de cada percepción, porque las comisiones permanentes integran el salario ordinario desde el inicio (Art. 84 CT), mientras que las comisiones esporádicas tienen tratamiento fiscal particular según su frecuencia y magnitud."
    }
  ],
  ejemplos: [
    {
      titulo: "Ejecutivo de Ventas: Sueldo Básico + Comisiones y Séptimo Día",
      enunciado: "Un ejecutivo de ventas de una distribuidora comercial devenga un salario básico mensual de C$ 10,000.00 y comisiones por colocación de créditos de C$ 14,000.00 (total devengado C$ 24,000.00). En la misma semana laboró de lunes a sábado y acumuló comisiones devengadas de C$ 4,800.00. Calcular el séptimo día remunerado, INSS laboral 7%, retención de IR por proyección anual Art. 23 Ley 822, cargas patronales (INSS 22.5% e INATEC 2%) y el neto a pagar.",
      explicacion: "1. Devengado mensual = C$ 10,000.00 (básico) + C$ 14,000.00 (comisiones) = C$ 24,000.00.\n2. Séptimo Día semanal = C$ 4,800.00 / 6 días hábiles = C$ 800.00 (Art. 64 CT).\n3. INSS Laboral (7% sobre C$ 24,000.00) = C$ 1,680.00.\n4. Salario neto imponible mensual = C$ 24,000.00 - C$ 1,680.00 = C$ 22,320.00.\n5. Proyección anual (C$ 22,320.00 × 12) = C$ 267,840.00.\n6. IR Art. 23 Ley 822 (tramo C$ 200,000.01 a C$ 350,000.00 al 20% con cuota fija C$ 15,000): Exceso = C$ 267,840 - C$ 200,000 = C$ 67,840. IR anual = C$ 15,000 + (C$ 67,840 × 20%) = C$ 28,568.00. Retención mensual IR = C$ 28,568.00 / 12 = C$ 2,380.67.\n7. Salario neto a recibir = C$ 24,000.00 - C$ 1,680.00 - C$ 2,380.67 = C$ 19,939.33.\n8. Cargas patronales: INSS Patronal 22.5% × C$ 24,000 = C$ 5,400.00; INATEC 2% × C$ 24,000 = C$ 480.00; total C$ 5,880.00.",
      asiento: [
        { "cuenta": "61211 - Gastos de Venta (Sueldos y Comisiones)", "debe": 24000.00, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (INSS Patronal 22.5%)", "debe": 5400.00, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (Aporte INATEC 2%)", "debe": 480.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral (7%) por Pagar", "debe": 0, "haber": 1680.00 },
        { "cuenta": "21521 - Retención IR Salarial por Pagar (DGI)", "debe": 0, "haber": 2380.67 },
        { "cuenta": "21441 - INSS Patronal e INATEC por Pagar (Caja INSS)", "debe": 0, "haber": 5880.00 },
        { "cuenta": "11131 - Bancos e Instituciones Financieras (Pago Neto)", "debe": 0, "haber": 19939.33 }
      ],
      cuentasT: [
        { "cuenta": "Nómina Total Bruta (Sueldo + Comisiones)", "debe": ["24,000.00"], "haber": [], "saldo": "Deudor: C$ 24,000.00" },
        { "cuenta": "INSS Laboral por Pagar", "debe": [], "haber": ["1,680.00"], "saldo": "Acreedor: C$ 1,680.00" },
        { "cuenta": "IR Salarial por Pagar (DGI)", "debe": [], "haber": ["2,380.67"], "saldo": "Acreedor: C$ 2,380.67" },
        { "cuenta": "INSS Patronal e INATEC por Pagar", "debe": [], "haber": ["5,880.00"], "saldo": "Acreedor: C$ 5,880.00" },
        { "cuenta": "Pago Neto al Trabajador", "debe": [], "haber": ["19,939.33"], "saldo": "Acreedor: C$ 19,939.33" }
      ]
    },
    {
      titulo: "Horas Extras en Jornada Nocturna y Mixta",
      enunciado: "Un comercio tiene dos empleados: un guardia de seguridad con jornada nocturna y un dependiente de tienda con jornada mixta. El guardia devenga C$ 10,500.00 mensuales y trabajó 6 horas extra nocturnas. El dependiente devenga C$ 9,000.00 mensuales y trabajó 3 horas extra diurnas y 2 horas extra nocturnas. Calcular el valor de la hora normal, el pago de horas extras al 100%, el INSS laboral 7%, las cargas patronales y el neto a pagar de cada uno.",
      explicacion: "Guardia (jornada nocturna 7h/día, 42h/semana): Valor hora normal = C$ 10,500.00 / 30 días / 7h = C$ 50.00. Hora extra nocturna = C$ 50.00 × 2 = C$ 100.00. Total extra = 6 × C$ 100.00 = C$ 600.00. Devengado = C$ 10,500.00 + C$ 600.00 = C$ 11,100.00. INSS laboral 7% = C$ 777.00. Neto = C$ 10,323.00.\nDependiente (jornada mixta 7.5h/día, 45h/semana): Valor hora normal = C$ 9,000.00 / 30 días / 7.5h = C$ 40.00. Hora extra diurna = C$ 40.00 × 2 = C$ 80.00 (3h = C$ 240.00). Hora extra nocturna = C$ 40.00 × 2 = C$ 80.00 (2h = C$ 160.00). Total extra = C$ 400.00. Devengado = C$ 9,000.00 + C$ 400.00 = C$ 9,400.00. INSS laboral 7% = C$ 658.00. Neto = C$ 8,742.00.\nTotales empresa: Devengado = C$ 20,500.00; INSS laboral retenido = C$ 1,435.00; Neto a pagar = C$ 19,065.00. Cargas patronales: INSS Patronal 22.5% × C$ 20,500 = C$ 4,612.50; INATEC 2% × C$ 20,500 = C$ 410.00; total C$ 5,022.50.",
      asiento: [
        { "cuenta": "61211 - Gastos de Venta (Sueldos y Horas Extras)", "debe": 20500.00, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (INSS Patronal 22.5%)", "debe": 4612.50, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (Aporte INATEC 2%)", "debe": 410.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral (7%) por Pagar", "debe": 0, "haber": 1435.00 },
        { "cuenta": "21441 - INSS Patronal e INATEC por Pagar (Caja INSS)", "debe": 0, "haber": 5022.50 },
        { "cuenta": "11131 - Bancos e Instituciones Financieras (Pago Neto Nómina)", "debe": 0, "haber": 19065.00 }
      ],
      cuentasT: [
        { "cuenta": "Nómina Total Bruta (Sueldos + Horas Extras)", "debe": ["20,500.00"], "haber": [], "saldo": "Deudor: C$ 20,500.00" },
        { "cuenta": "INSS Laboral por Pagar", "debe": [], "haber": ["1,435.00"], "saldo": "Acreedor: C$ 1,435.00" },
        { "cuenta": "INSS Patronal e INATEC por Pagar", "debe": [], "haber": ["5,022.50"], "saldo": "Acreedor: C$ 5,022.50" },
        { "cuenta": "Pago Neto a Empleados", "debe": [], "haber": ["19,065.00"], "saldo": "Acreedor: C$ 19,065.00" }
      ]
    },
    {
      titulo: "Proyección de IR Laboral Mensual con INSS 7%",
      enunciado: "Un trabajador con salario variable devenga un sueldo base de C$ 8,000.00 y comisiones mensuales de C$ 12,000.00 (total devengado C$ 20,000.00). Calcular el INSS laboral 7%, el neto imponible mensual, la proyección anual del IR según el Art. 23 Ley 822, la retención mensual de IR y el neto a recibir.",
      explicacion: "1. Devengado mensual = C$ 8,000.00 (base) + C$ 12,000.00 (comisiones) = C$ 20,000.00.\n2. INSS Laboral (7% sobre C$ 20,000.00) = C$ 1,400.00.\n3. Salario neto imponible mensual = C$ 20,000.00 - C$ 1,400.00 = C$ 18,600.00.\n4. Proyección anual = C$ 18,600.00 × 12 = C$ 223,200.00.\n5. IR Art. 23 Ley 822 (tramo C$ 200,000.01 a C$ 350,000.00 al 20% con cuota fija C$ 15,000): Exceso = C$ 223,200 - C$ 200,000 = C$ 23,200. IR anual = C$ 15,000 + (C$ 23,200 × 20%) = C$ 19,640.00. Retención mensual IR = C$ 19,640.00 / 12 = C$ 1,636.67.\n6. Neto a recibir = C$ 20,000.00 - C$ 1,400.00 - C$ 1,636.67 = C$ 16,963.33.",
      asiento: [
        { "cuenta": "61211 - Gastos de Venta (Sueldo Base + Comisiones)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral (7%) por Pagar", "debe": 0, "haber": 1400.00 },
        { "cuenta": "21521 - Retención IR Salarial por Pagar (DGI)", "debe": 0, "haber": 1636.67 },
        { "cuenta": "11131 - Bancos e Instituciones Financieras (Pago Neto)", "debe": 0, "haber": 16963.33 }
      ],
      cuentasT: [
        { "cuenta": "Devengado Mensual (Base + Comisiones)", "debe": ["20,000.00"], "haber": [], "saldo": "Deudor: C$ 20,000.00" },
        { "cuenta": "INSS Laboral por Pagar", "debe": [], "haber": ["1,400.00"], "saldo": "Acreedor: C$ 1,400.00" },
        { "cuenta": "IR Salarial por Pagar (DGI)", "debe": [], "haber": ["1,636.67"], "saldo": "Acreedor: C$ 1,636.67" },
        { "cuenta": "Pago Neto al Trabajador", "debe": [], "haber": ["16,963.33"], "saldo": "Acreedor: C$ 16,963.33" }
      ]
    },
    {
      titulo: "Retención de IR sobre Bono Ocasional",
      enunciado: "Un empleado con salario mensual de C$ 10,000.00 recibe un bono ocasional de productividad por cierre de año de C$ 15,000.00, pagado fuera del calendario regular. Calcular el recálculo de la expectativa anual del IR (Art. 23 Ley 822), el INSS laboral 7%, la nueva retención mensual de IR y el neto a pagar del mes del bono.",
      explicacion: "1. Devengado del mes con bono = C$ 10,000.00 + C$ 15,000.00 = C$ 25,000.00.\n2. INSS Laboral (7% sobre C$ 25,000.00) = C$ 1,750.00.\n3. Salario neto imponible del mes = C$ 25,000.00 - C$ 1,750.00 = C$ 23,250.00.\n4. Proyección anual de expectativa (mes con bono proyectado) = C$ 23,250.00 × 12 = C$ 279,000.00.\n5. IR Art. 23 Ley 822 (tramo C$ 200,000.01 a C$ 350,000.00 al 20% con cuota fija C$ 15,000): Exceso = C$ 279,000 - C$ 200,000 = C$ 79,000. IR anual = C$ 15,000 + (C$ 79,000 × 20%) = C$ 30,800.00. Retención mensual IR = C$ 30,800.00 / 12 = C$ 2,566.67.\n6. Neto a pagar del mes = C$ 25,000.00 - C$ 1,750.00 - C$ 2,566.67 = C$ 20,683.33.\nNota: el bono ocasional eleva la expectativa anual y el empleador recalcula inmediatamente la retención de IR en el mes de percepción.",
      asiento: [
        { "cuenta": "61211 - Gastos de Venta (Sueldo + Bono Ocasional)", "debe": 25000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral (7%) por Pagar", "debe": 0, "haber": 1750.00 },
        { "cuenta": "21521 - Retención IR Salarial por Pagar (DGI)", "debe": 0, "haber": 2566.67 },
        { "cuenta": "11131 - Bancos e Instituciones Financieras (Pago Neto)", "debe": 0, "haber": 20683.33 }
      ],
      cuentasT: [
        { "cuenta": "Devengado del Mes (Sueldo + Bono Ocasional)", "debe": ["25,000.00"], "haber": [], "saldo": "Deudor: C$ 25,000.00" },
        { "cuenta": "INSS Laboral por Pagar", "debe": [], "haber": ["1,750.00"], "saldo": "Acreedor: C$ 1,750.00" },
        { "cuenta": "IR Salarial por Pagar (DGI)", "debe": [], "haber": ["2,566.67"], "saldo": "Acreedor: C$ 2,566.67" },
        { "cuenta": "Pago Neto al Trabajador", "debe": [], "haber": ["20,683.33"], "saldo": "Acreedor: C$ 20,683.33" }
      ]
    },
    {
      titulo: "Contabilización Completa de Nómina Comercial (INSS Patronal 22.5% e INATEC 2%)",
      enunciado: "Una tienda comercial paga la nómina mensual de tres empleados: empleado 1 sueldo C$ 12,000.00, empleado 2 sueldo C$ 9,500.00 y empleado 3 sueldo C$ 7,200.00. Calcular el total de sueldos brutos, el INSS laboral 7% retenido, el neto a pagar, y las cargas patronales (INSS Patronal 22.5% e INATEC 2%). Registrar el asiento contable completo.",
      explicacion: "Empleado 1: Sueldo C$ 12,000.00, INSS laboral 7% = C$ 840.00, Neto C$ 11,160.00.\nEmpleado 2: Sueldo C$ 9,500.00, INSS laboral 7% = C$ 665.00, Neto C$ 8,835.00.\nEmpleado 3: Sueldo C$ 7,200.00, INSS laboral 7% = C$ 504.00, Neto C$ 6,696.00.\nTotales empresa: Sueldos brutos = C$ 28,700.00; INSS laboral retenido = C$ 2,009.00; Neto a pagar = C$ 26,691.00.\nCargas patronales: INSS Patronal 22.5% × C$ 28,700 = C$ 6,457.50; INATEC 2% × C$ 28,700 = C$ 574.00; total cargas patronales = C$ 7,031.50.",
      asiento: [
        { "cuenta": "61211 - Gastos de Venta (Sueldos Comerciales)", "debe": 28700.00, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (INSS Patronal 22.5%)", "debe": 6457.50, "haber": 0 },
        { "cuenta": "61211 - Gastos de Venta (Aporte INATEC 2%)", "debe": 574.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral (7%) por Pagar", "debe": 0, "haber": 2009.00 },
        { "cuenta": "21441 - INSS Patronal e INATEC por Pagar (Caja INSS)", "debe": 0, "haber": 7031.50 },
        { "cuenta": "11131 - Bancos e Instituciones Financieras (Pago Neto Nómina)", "debe": 0, "haber": 26691.00 }
      ],
      cuentasT: [
        { "cuenta": "Sueldos Brutos Totales Nómina", "debe": ["28,700.00"], "haber": [], "saldo": "Deudor: C$ 28,700.00" },
        { "cuenta": "INSS Laboral por Pagar", "debe": [], "haber": ["2,009.00"], "saldo": "Acreedor: C$ 2,009.00" },
        { "cuenta": "INSS Patronal e INATEC por Pagar", "debe": [], "haber": ["7,031.50"], "saldo": "Acreedor: C$ 7,031.50" },
        { "cuenta": "Pago Neto Nómina", "debe": [], "haber": ["26,691.00"], "saldo": "Acreedor: C$ 26,691.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-lab-u1-q1",
      pregunta: "¿Forman parte del Salario Ordinario las comisiones mercantiles e incentivos habituales según el Art. 84 del Código del Trabajo de Nicaragua?",
      opciones: [
        "No, son gratificaciones voluntarias exentas de seguridad social",
        "Sí, forman parte integral del salario para cotización al INSS, retención de IR y prestaciones sociales",
        "Solo si superan el salario mínimo de la construcción",
        "Solo si el trabajador tiene contrato indefinido"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 84 del Código del Trabajo establece que el salario ordinario se integra por las percepciones habituales como comisiones e incentivos, afectando cotizaciones al INSS, retención de IR y prestaciones sociales."
    },
    {
      id: "av-lab-u1-q2",
      pregunta: "¿Cómo se calcula el Séptimo Día para un trabajador comisionista puro o a destajo según el Art. 64 del Código del Trabajo?",
      opciones: [
        "Se le paga un salario mínimo general",
        "Se divide el total de comisiones devengadas en los seis días de trabajo entre seis",
        "No tiene derecho al séptimo día por ser comisionista",
        "Se le paga el 15% sobre las ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Séptimo Día se calcula dividiendo el total de comisiones devengadas en la semana entre los 6 días hábiles laborados (Art. 64 CT)."
    },
    {
      id: "av-lab-u1-q3",
      pregunta: "¿Cuántas horas diarias y semanales tiene la jornada nocturna según el Código del Trabajo de Nicaragua?",
      opciones: [
        "8 horas diarias y 48 horas semanales",
        "7 horas diarias y 42 horas semanales",
        "7.5 horas diarias y 45 horas semanales",
        "10 horas diarias y 60 horas semanales"
      ],
      respuestaCorrecta: 1,
      explicacion: "La jornada nocturna es de 7 horas diarias y 42 horas semanales; la diurna es de 8/48 y la mixta de 7.5/45."
    },
    {
      id: "av-lab-u1-q4",
      pregunta: "¿Qué recargo legal se aplica al trabajador por horas extraordinarias según el Código del Trabajo de Nicaragua?",
      opciones: [
        "Recargo del 50% sobre la hora normal",
        "Recargo del 100% (pago doble) sobre la hora normal diurna o nocturna",
        "No hay recargo, solo se paga la hora normal",
        "Recargo del 200% sobre la hora normal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las horas extras se retribuyen con un recargo del 100% (pago doble) sobre el valor de la hora normal correspondiente (diurna o nocturna)."
    },
    {
      id: "av-lab-u1-q5",
      pregunta: "¿Cuál es el método de proyección del IR Laboral para ingresos variables según el Art. 23 de la Ley 822?",
      opciones: [
        "Retener siempre la alícuota máxima del 25%",
        "Multiplicar el neto imponible del mes por 12, aplicar la escala progresiva y dividir el IR anual entre 12",
        "No retener IR hasta el cierre del ejercicio fiscal",
        "Retener el 7% del salario base solamente"
      ],
      respuestaCorrecta: 1,
      explicacion: "El método de proyección de expectativas proyecta el neto imponible mensual × 12, aplica la escala progresiva del Art. 23 y la retención mensual es el IR anual dividido entre 12."
    },
    {
      id: "av-lab-u1-q6",
      pregunta: "¿Qué ajuste obligatorio debe realizar el empleador en diciembre para trabajadores con ingresos variables?",
      opciones: [
        "Aumentar el salario en un 20%",
        "Liquidación y Ajuste Anual de Rentas del Trabajo comparando el IR real anual con las retenciones practicadas",
        "Perdonar las retenciones de todo el año",
        "Pagar el doble de comisiones en diciembre"
      ],
      respuestaCorrecta: 1,
      explicacion: "El empleador debe conciliar el IR real causado en todo el ejercicio frente a las retenciones mes a mes para ajustar el saldo a favor o en contra del colaborador."
    },
    {
      id: "av-lab-u1-q7",
      pregunta: "¿Están las vacaciones pagadas en dinero sujetas al Impuesto sobre la Renta según el Art. 23 de la Ley 822?",
      opciones: [
        "No, están totalmente exentas como el aguinaldo",
        "Sí, están gravadas al IR y sujetas al INSS Laboral (7%)",
        "Solo si superan los C$ 50,000 anuales",
        "Solo para empleados del sector público"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las vacaciones pagadas en dinero constituyen ingreso gravable al IR y sujetas a INSS Laboral; a diferencia del aguinaldo, que está exento (Art. 97 CT)."
    },
    {
      id: "av-lab-u1-q8",
      pregunta: "¿Está el aguinaldo (Décimo Tercer Mes) exento de cotización al INSS y retención del IR?",
      opciones: [
        "No, paga el 7% de INSS y el IR progresivo",
        "Sí, está totalmente exento de INSS e IR según el Art. 97 CT",
        "Solo paga INSS patronal pero no IR",
        "Solo paga IR pero no INSS"
      ],
      respuestaCorrecta: 1,
      explicacion: "El aguinaldo es totalmente exento de cotización al INSS y de retención del Impuesto sobre la Renta del Trabajo."
    },
    {
      id: "av-lab-u1-q9",
      pregunta: "¿Cuál es el límite máximo legal de horas extraordinarias por día según el Código del Trabajo de Nicaragua?",
      opciones: [
        "2 horas diarias",
        "3 horas diarias y 9 horas semanales",
        "4 horas diarias sin límite semanal",
        "No hay límite legal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las horas extras tienen un límite legal de 3 horas diarias y 9 horas semanales."
    },
    {
      id: "av-lab-u1-q10",
      pregunta: "¿Sobre qué base se calcula la retención del INSS Laboral del 7% en una nómina variable?",
      opciones: [
        "Solo sobre el salario básico fijo",
        "Sobre la totalidad del total devengado (sueldo, comisiones, bonos y horas extras)",
        "Solo sobre las comisiones extraordinarias",
        "Sobre el salario mínimo de la rama de comercio"
      ],
      respuestaCorrecta: 1,
      explicacion: "El INSS Laboral del 7% se aplica sobre la totalidad de las percepciones ordinarias y extraordinarias devengadas por el trabajador."
    },
    {
      id: "av-lab-u1-q11",
      pregunta: "¿Qué porcentaje aporta el empleador al INATEC sobre la masa salarial bruta devengada?",
      opciones: [
        "0.5%",
        "1.0%",
        "2.0%",
        "3.0%"
      ],
      respuestaCorrecta: 2,
      explicacion: "El aporte patronal al INATEC es del 2.0% sobre el total devengado de sueldos y salarios brutos de la nómina."
    },
    {
      id: "av-lab-u1-q12",
      pregunta: "¿Qué porcentaje de INSS Patronal aplica a una empresa comercial general sobre la nómina?",
      opciones: [
        "21.5%",
        "22.5%",
        "7.0%",
        "2.0%"
      ],
      respuestaCorrecta: 1,
      explicacion: "El INSS Patronal para empresas generales es del 22.5% sobre la masa salarial bruta devengada; el 7.0% es el INSS Laboral del trabajador y el 2.0% es el INATEC patronal."
    }
  ]
};