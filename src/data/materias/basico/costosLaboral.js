// src/data/materias/basico/costosLaboral.js
// Nivel Básico - Derecho Laboral, Nómina, INSS, IR Laboral y Prestaciones Sociales en Nicaragua

export const unidadesCostosLaboralBasico = [
  // =========================================================================
  // UNIDAD 1: NÓMINA FIJA, HORAS EXTRAS, INSS (7%) E IR LABORAL
  // =========================================================================
  {
    id: "bas-lab-u1",
    numero: 1,
    titulo: "Nómina Ordinaria, Horas Extras, INSS e IR Laboral",
    subtitulo: "Jornada laboral diurna, recargo del 100% en horas extras, deducción del INSS 7% y cálculo progresivo del IR salarial (Art. 23 LCT)",
    tiempoLectura: "28 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: `La nómina o planilla laboral es el documento técnico y legal donde se registran las remuneraciones ordinarias, extraordinarias, deducciones obligatorias de ley y saldos netos a favor de los colaboradores en Nicaragua, de conformidad con el Código del Trabajo (Ley 185) y la Ley de Concertación Tributaria (Ley 822).`
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Jornada Ordinaria y Cálculo de la Hora Ordinaria y Extra",
        texto: `• Jornada Ordinaria Diurna: 8 horas al día, 48 horas semanales. Para efectos del cálculo salarial mensual en base 30 días, se computan 240 horas al mes (30 días × 8 horas).
• Valor de la Hora Ordinaria = Salario Básico Mensual / 240 horas.
• Horas Extraordinarias (Art. 62 CT): El trabajo efectivo realizado fuera de la jornada ordinaria constituye hora extra y se remunerará obligatoriamente con un recargo del CIEN POR CIENTO (100%) más del valor de la hora ordinaria (pago doble):
Valor Hora Extra = Valor Hora Ordinaria × 2.`,
        citas: ["CT-ART58"]
      },
      {
        tipo: "parrafo",
        texto: `1. Deducción del INSS Laboral (7.0%):
Por mandato del Decreto 06-2019 de reformas a la Ley de Seguridad Social, el empleador debe deducir mensualmente el siete por ciento (7.0%) sobre el TOTAL DEVENGADO del colaborador (incluyendo salario ordinario, horas extras, comisiones e incentivos). En Nicaragua no existe techo salarial para la cotización de seguridad social.`
      },
      {
        tipo: "parrafo",
        texto: `2. Procedimiento Paso a Paso del IR sobre Rentas del Trabajo (Art. 23 Ley 822):
Para determinar la retención en la fuente del IR laboral a un trabajador con remuneración fija mensual, se aplica el siguiente procedimiento reglado:

• Paso 1: Totalizar las remuneraciones gravadas del mes (Salario Básico + Horas Extras + Comisiones).
• Paso 2: Deducir el 7.0% de INSS Laboral -> Obtenemos el Salario Neto Mensual Imponible.
• Paso 3: Proyectar el salario al ejercicio anual multiplicando el Salario Neto Mensual por 12 meses -> Obtenemos la Renta Neta Anual Proyectada.
• Paso 4: Ubicar la Renta Neta Anual en la escala progresiva del Art. 23 de la LCT:
  - De C$ 0.01 a C$ 100,000.00: 0% (Tramo EXENTO de impuesto).
  - De C$ 100,000.01 a C$ 200,000.00: 15% sobre el exceso de C$ 100,000.
  - De C$ 200,000.01 a C$ 350,000.00: C$ 15,000 + 20% sobre el exceso de C$ 200,000.
  - De C$ 350,000.01 a C$ 500,000.00: C$ 45,000 + 25% sobre el exceso de C$ 350,000.
  - De C$ 500,000.01 a más: C$ 82,500 + 30% sobre el exceso de C$ 500,000.
• Paso 5: Dividir el Impuesto Anual Resultante entre 12 mensualidades (o 24 quincenas) para obtener la retención periódica exacta.`
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "El Mínimo Exento Salarial en Nicaragua",
        texto: `Dado que el primer tramo de C$ 100,000.00 anuales está gravado al 0%, un trabajador cuyo salario bruto mensual sea igual o inferior a C$ 8,960.57 (C$ 8,333.33 netos tras restar el 7% de INSS) no paga NI UN SOLO CÓRDOBA de Impuesto sobre la Renta.`,
        citas: ["LCT-ART23", "INSS-LABORAL"]
      }
    ],
    ejemplos: [
      {
        titulo: "Trabajador con Salario Fijo de C$ 8,500.00 Mensuales (Tramo Exento)",
        enunciado: "Calcular la nómina neta de un asistente administrativo que devenga un salario básico fijo mensual de C$ 8,500.00 sin horas extras.",
        explicacion: `1. Salario Bruto Devengado: C$ 8,500.00.
2. Deducción INSS Laboral (7% de C$ 8,500): C$ 595.00.
3. Salario Neto Mensual Imponible: C$ 8,500.00 - C$ 595.00 = C$ 7,905.00.
4. Proyección Anual (C$ 7,905.00 × 12): C$ 94,860.00 anuales.
5. Como C$ 94,860.00 es menor al tramo exento de C$ 100,000.00, el IR Laboral es C$ 0.00 (Exento 100%).
6. Neto a pagar en transferencia bancaria: C$ 8,500.00 - C$ 595.00 = C$ 7,905.00.`,
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Sueldos y Salarios)", debe: 8500.00, haber: 0 },
          { cuenta: "21511 - Retención INSS Laboral (7%) por Pagar", debe: 0, haber: 595.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago Neto)", debe: 0, haber: 7905.00 }
        ],
        cuentasT: [
          {
            cuenta: "61111 Gastos de Administración (Sueldos)",
            debe: ["8,500.00"],
            haber: [],
            saldo: "Deudor: C$ 8,500.00"
          },
          {
            cuenta: "21511 Retención INSS Laboral (7%)",
            debe: [],
            haber: ["595.00"],
            saldo: "Acreedor: C$ 595.00"
          },
          {
            cuenta: "11131 Bancos (Pago Neto)",
            debe: [],
            haber: ["7,905.00"],
            saldo: "Acreedor: C$ 7,905.00 (salida)"
          }
        ]
      },
      {
        titulo: "Trabajador con Salario de C$ 16,000.00 más 10 Horas Extras en el Mes",
        enunciado: "Un supervisor de operaciones con salario básico mensual de C$ 16,000.00 laboró 10 horas extraordinarias diurnas durante el mes. Calcular horas extras, deducción de INSS Laboral, retención de IR laboral y salario neto a cobrar.",
        explicacion: `1. Valor Hora Ordinaria = C$ 16,000.00 / 240 horas = C$ 66.67 por hora.
2. Valor Hora Extra (con 100% recargo) = C$ 66.67 × 2 = C$ 133.33 por hora.
3. Total Horas Extras (10 horas × C$ 133.33) = C$ 1,333.33.
4. Total Salario Bruto Devengado = C$ 16,000.00 + C$ 1,333.33 = C$ 17,333.33.
5. Deducción INSS Laboral (7% sobre C$ 17,333.33) = C$ 1,213.33.
6. Salario Neto Mensual Imponible = C$ 17,333.33 - C$ 1,213.33 = C$ 16,120.00.
7. Proyección Anual (C$ 16,120.00 × 12 meses) = C$ 193,440.00.
8. Cálculo de IR en Tabla Art. 23 LCT (Tramo de C$ 100,000.01 a C$ 200,000.00 al 15%):
   • Exceso sobre C$ 100,000 = C$ 193,440.00 - C$ 100,000.00 = C$ 93,440.00.
   • Impuesto Anual Proyectado = C$ 93,440.00 × 15% = C$ 14,016.00.
   • Retención Mensual de IR = C$ 14,016.00 / 12 meses = C$ 1,168.00.
9. Neto a Cobrar por el Trabajador = C$ 17,333.33 - C$ 1,213.33 (INSS) - C$ 1,168.00 (IR) = C$ 14,952.00.`,
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Sueldos y Horas Extras)", debe: 17333.33, haber: 0 },
          { cuenta: "21511 - Retención INSS Laboral (7%) por Pagar", debe: 0, haber: 1213.33 },
          { cuenta: "21521 - Retención IR Salarial por Pagar (DGI)", debe: 0, haber: 1168.00 },
          { cuenta: "21411 - Sueldos y Salarios por Pagar (Nómina Neta)", debe: 0, haber: 14952.00 }
        ],
        cuentasT: [
          {
            cuenta: "61111 Gastos de Administración",
            debe: ["17,333.33"],
            haber: [],
            saldo: "Deudor: C$ 17,333.33"
          },
          {
            cuenta: "21511 Retención INSS Laboral",
            debe: [],
            haber: ["1,213.33"],
            saldo: "Acreedor: C$ 1,213.33"
          },
          {
            cuenta: "21521 Retención IR Salarial",
            debe: [],
            haber: ["1,168.00"],
            saldo: "Acreedor: C$ 1,168.00"
          },
          {
            cuenta: "21411 Sueldos por Pagar (Neto)",
            debe: [],
            haber: ["14,952.00"],
            saldo: "Acreedor: C$ 14,952.00"
          }
        ]
      },
      {
        titulo: "Asiento Contable de Nómina Mensual Completa del Supervisor",
        enunciado: "Registrar el asiento de diario formal de la nómina del supervisor del ejercicio anterior, provisionando el gasto y reconociendo los pasivos por pagar.",
        explicacion: "Se debita Gastos de Administración por el total devengado (C$ 17,333.33) y se acreditan las cuentas de pasivo por retenciones (INSS 7% e IR) y Sueldos por Pagar.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Sueldos y Horas Extras)", debe: 17333.33, haber: 0 },
          { cuenta: "21511 - Retención INSS Laboral (7%) por Pagar", debe: 0, haber: 1213.33 },
          { cuenta: "21521 - Retención IR Salarial por Pagar (DGI)", debe: 0, haber: 1168.00 },
          { cuenta: "21411 - Sueldos y Salarios por Pagar (Nómina Neta)", debe: 0, haber: 14952.00 }
        ],
        cuentasT: [
          {
            cuenta: "61111 Gastos de Administración",
            debe: ["17,333.33"],
            haber: [],
            saldo: "Deudor: C$ 17,333.33"
          },
          {
            cuenta: "21511 Retención INSS Laboral",
            debe: [],
            haber: ["1,213.33"],
            saldo: "Acreedor: C$ 1,213.33"
          },
          {
            cuenta: "21521 Retención IR Salarial",
            debe: [],
            haber: ["1,168.00"],
            saldo: "Acreedor: C$ 1,168.00"
          },
          {
            cuenta: "21411 Sueldos por Pagar",
            debe: [],
            haber: ["14,952.00"],
            saldo: "Acreedor: C$ 14,952.00"
          }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-lab-u1-q1",
        pregunta: "¿Por cuántas horas mensuales se divide el salario básico para determinar el valor de la hora ordinaria en una jornada diurna en Nicaragua?",
        opciones: [
          "160 horas",
          "200 horas",
          "240 horas (30 días × 8 horas)",
          "300 horas"
        ],
        respuestaCorrecta: 2,
        explicacion: "El estándar laboral legal en Nicaragua divide el salario mensual entre 240 horas para calcular el valor por hora ordinaria."
      },
      {
        id: "bas-lab-u1-q2",
        pregunta: "¿Cuál es el recargo legal obligatorio aplicable a las horas extraordinarias según el Art. 62 del Código del Trabajo?",
        opciones: [
          "25% adicional",
          "50% adicional",
          "100% adicional (se remunera al doble de la hora ordinaria)",
          "150% adicional"
        ],
        respuestaCorrecta: 2,
        explicacion: "El Código del Trabajo de Nicaragua ordena remunerar las horas extras con un 100% más del valor ordinario (pago doble)."
      },
      {
        id: "bas-lab-u1-q3",
        pregunta: "¿Cuál es la tasa de cotización que se deduce obligatoriamente al colaborador en concepto de INSS Laboral?",
        opciones: [
          "5.5%",
          "6.25%",
          "7.0%",
          "8.33%"
        ],
        respuestaCorrecta: 2,
        explicacion: "El Decreto Ejecutivo 06-2019 fija en 7.0% la tasa de cotización laboral del régimen obligatorio de seguridad social."
      },
      {
        id: "bas-lab-u1-q4",
        pregunta: "Para calcular la base imponible del IR laboral (Art. 23 LCT), ¿qué concepto debe restarse primero del salario devengado?",
        opciones: [
          "El 15% de IVA",
          "La deducción del 7% del INSS Laboral",
          "El 2% de INATEC",
          "La cuota de préstamo bancario"
        ],
        respuestaCorrecta: 1,
        explicacion: "El aporte al INSS Laboral (7%) es un gasto no constitutivo de renta y se deduce del salario devengado antes de calcular la proyección del IR."
      },
      {
        id: "bas-lab-u1-q5",
        pregunta: "¿Cuál es el monto máximo anual de renta neta del trabajo que se encuentra completamente EXENTO de retención de IR en Nicaragua?",
        opciones: [
          "Hasta C$ 50,000.00",
          "Hasta C$ 75,000.00",
          "Hasta C$ 100,000.00 anuales",
          "Hasta C$ 150,000.00"
        ],
        respuestaCorrecta: 2,
        explicacion: "La escala progresiva del Art. 23 de la LCT establece una alícuota del 0% para rentas netas del trabajo de hasta C$ 100,000.00 al año."
      },
      {
        id: "bas-lab-u1-q6",
        pregunta: "Si un trabajador tiene un salario básico de C$ 12,000 al mes, ¿cuál es el valor de una hora extraordinaria?",
        opciones: [
          "C$ 50.00",
          "C$ 75.00",
          "C$ 100.00",
          "C$ 150.00"
        ],
        respuestaCorrecta: 2,
        explicacion: "Hora Ordinaria = 12,000 / 240 = C$ 50.00. Hora Extra (con 100% recargo) = C$ 50.00 × 2 = C$ 100.00."
      },
      {
        id: "bas-lab-u1-q7",
        pregunta: "¿Qué alícuota de IR aplica al exceso de renta imponible anual comprendida en el tramo de C$ 100,000.01 a C$ 200,000.00?",
        opciones: [
          "10%",
          "15%",
          "20%",
          "25%"
        ],
        respuestaCorrecta: 1,
        explicacion: "El segundo tramo de la tarifa progresiva del Art. 23 grava con el 15% el exceso sobre los primeros C$ 100,000.00."
      },
      {
        id: "bas-lab-u1-q8",
        pregunta: "¿En qué cuenta del pasivo corriente se registra la cuota del 7% retenida a los empleados antes de enterarla a la seguridad social?",
        opciones: [
          "1113 Bancos",
          "2151 Retención INSS Laboral (7%) por Pagar",
          "6111 Gastos de Administración",
          "3111 Capital Social"
        ],
        respuestaCorrecta: 1,
        explicacion: "El valor retenido al trabajador es una obligación por pagar a la seguridad social clasificada en el pasivo '2151 Retención INSS Laboral'."
      }
    ]
  },

  // =========================================================================
  // UNIDAD 2: CARGAS PATRONALES DIFERENCIADAS (<50 VS >=50) Y PROVISIONES
  // =========================================================================
  {
    id: "bas-lab-u2",
    numero: 2,
    titulo: "Cargas Patronales y Provisiones Laborales",
    subtitulo: "INSS Patronal diferenciado (21.5% vs 22.5%), aporte al INATEC (2%) y las tres provisiones del 8.33% (Aguinaldo, Vacaciones e Indemnización)",
    tiempoLectura: "25 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: `En Nicaragua, el costo real de contratar a un colaborador no se limita al salario nominal pactado. El empleador asume por imperativo legal aportaciones patronales mensuales al régimen de seguridad social y de capacitación técnica, además de provisionar mensualmente las contingencias y derechos irrenunciables de los trabajadores.`
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "La Regla Diferenciada del INSS Patronal (Decreto 06-2019)",
        texto: `La reforma al Reglamento General de la Ley de Seguridad Social estableció dos alícuotas patronales según el número total de trabajadores en la nómina de la empresa:
• Empleadores con MENOS DE 50 trabajadores: Aportan el 21.50% sobre la masa salarial bruta.
• Empleadores con 50 O MÁS trabajadores: Aportan el 22.50% sobre la masa salarial bruta.
Ambas alícuotas cubren los regímenes de Enfermedad, Maternidad, Invalidez, Vejez, Muerte y Riesgos Profesionales.`,
        citas: ["INSS-PATRONAL"]
      },
      {
        tipo: "parrafo",
        texto: `1. Aporte Patronal Obligatorio al INATEC (2.0%):
Creado por el Decreto No. 40-94, todos los empleadores del sector público y privado deben aportar mensualmente al Instituto Nacional Tecnológico (INATEC) un importe equivalente al dos por ciento (2.0%) sobre el total de sueldos y salarios brutos devengados por su personal. Se cancela conjuntamente en la factura única del INSS a más tardar el día 18 del mes siguiente.`
      },
      {
        tipo: "parrafo",
        texto: `2. Las Tres Provisiones Mensuales del 8.33% (Pasivos Laborales Acumulativos):
Cada mes, la empresa debe reconocer el gasto y la obligación acumulada por tres beneficios laborales fundamentales:

• Décimo Tercer Mes (Aguinaldo) - 8.33% (1/12):
Equivale a un mes de salario por año trabajado (Art. 93 CT). Por mandato del Art. 97 del Código del Trabajo, el aguinaldo es INEMBARGABLE y está completamente EXENTO de deducción de INSS y de retención del IR.

• Vacaciones Remuneradas - 8.33% (2.5 días por mes trabajado):
Todo trabajador tiene derecho a 15 días continuos de descanso remunerado por cada seis meses de labor continua (Art. 76 CT), totalizando 30 días de descanso pagado al año.

• Indemnización por Antigüedad (Art. 45 CT) - 8.33%:
Provisión contingente para solventar la indemnización legal por terminación unilateral del contrato: un mes de salario por cada uno de los primeros 3 años y 20 días por año a partir del cuarto año, con un tope legal estricto de cinco (5) meses.`
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Factor del Costo Real Laboral para el Empleador",
        texto: `Por cada C$ 100.00 de salario ordinario devengado, la carga real para una empresa en Nicaragua representa:
• Empresa <50 trabajadores: C$ 100 (Salario) + C$ 21.50 (INSS) + C$ 2.00 (INATEC) + C$ 25.00 (3 Provisiones del 8.33%) = C$ 148.50 (un 48.50% adicional).
• Empresa >=50 trabajadores: C$ 100 + C$ 22.50 + C$ 2.00 + C$ 25.00 = C$ 149.50 (un 49.50% adicional).`,
        citas: ["INATEC-APORTE", "CT-ART76", "CT-ART93", "CT-ART45"]
      }
    ],
    ejemplos: [
      {
        titulo: "Liquidación de Cargas y Provisiones para una PYME de 25 Empleados",
        enunciado: "Una empresa comercial cuenta con 25 empleados en nómina que devengan una masa salarial bruta mensual total de C$ 150,000.00. Siendo menor a 50 trabajadores, aplica la alícuota del 21.50% de INSS Patronal. Se determinan todas las cargas patronales y provisiones del mes.",
        explicacion: `1. Salarios brutos devengados: C$ 150,000.00.
2. INSS Patronal (21.50% de C$ 150,000): C$ 32,250.00.
3. INATEC Patronal (2.0% de C$ 150,000): C$ 3,000.00.
4. Provisión Décimo Tercer Mes (8.33%): C$ 12,500.00.
5. Provisión Vacaciones (8.33%): C$ 12,500.00.
6. Provisión Indemnización Art. 45 (8.33%): C$ 12,500.00.
Costo patronal adicional del mes: C$ 32,250 + 3,000 + 12,500 + 12,500 + 12,500 = C$ 72,750.00.`,
        asiento: [
          { cuenta: "61111 - Gastos de Personal (INSS Patronal 21.5%)", debe: 32250.00, haber: 0 },
          { cuenta: "61111 - Gastos de Personal (INATEC 2%)", debe: 3000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Personal (Provisión Aguinaldo 8.33%)", debe: 12500.00, haber: 0 },
          { cuenta: "61111 - Gastos de Personal (Provisión Vacaciones 8.33%)", debe: 12500.00, haber: 0 },
          { cuenta: "61111 - Gastos de Personal (Provisión Indemnización 8.33%)", debe: 12500.00, haber: 0 },
          { cuenta: "21441 - INSS Patronal e INATEC por Pagar (Caja INSS)", debe: 0, haber: 35250.00 },
          { cuenta: "21431 - Provisión Décimo Tercer Mes por Pagar", debe: 0, haber: 12500.00 },
          { cuenta: "21421 - Provisión Vacaciones por Pagar", debe: 0, haber: 12500.00 },
          { cuenta: "22211 - Provisión Indemnización Art. 45 por Pagar", debe: 0, haber: 12500.00 }
        ],
        cuentasT: [
          {
            cuenta: "61111 Gastos de Personal (INSS)",
            debe: ["32,250.00"],
            haber: [],
            saldo: "Deudor: C$ 32,250.00"
          },
          {
            cuenta: "21441 INSS Patronal e INATEC por Pagar",
            debe: [],
            haber: ["35,250.00"],
            saldo: "Acreedor: C$ 35,250.00"
          }
        ]
      },
      {
        titulo: "Liquidación Patronal para una Empresa Mediana de 80 Empleados",
        enunciado: "Una empresa industrial cuenta con 80 colaboradores activos en planilla, devengando una masa salarial de C$ 800,000.00 mensuales. Al superar el umbral de 50 trabajadores, aplica la alícuota superior del 22.50% de INSS Patronal. Se calcula el aporte ante el INSS e INATEC.",
        explicacion: `1. Masa salarial: C$ 800,000.00.
2. INSS Patronal (22.50%): C$ 800,000.00 × 22.5% = C$ 180,000.00.
3. INATEC Patronal (2.0%): C$ 800,000.00 × 2% = C$ 16,000.00.
4. Factura Única mensual pagadera al INSS = C$ 180,000.00 + C$ 16,000.00 = C$ 196,000.00.`,
        asiento: [
          { cuenta: "61111 - Gastos de Personal (INSS Patronal 22.5%)", debe: 180000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Personal (Aporte INATEC 2%)", debe: 16000.00, haber: 0 },
          { cuenta: "21441 - INSS Patronal e INATEC por Pagar", debe: 0, haber: 196000.00 }
        ],
        cuentasT: [
          {
            cuenta: "61111 Gastos de Personal (INSS)",
            debe: ["180,000.00"],
            haber: [],
            saldo: "Deudor: C$ 180,000.00"
          },
          {
            cuenta: "21441 INSS Patronal e INATEC por Pagar",
            debe: [],
            haber: ["196,000.00"],
            saldo: "Acreedor: C$ 196,000.00"
          }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-lab-u2-q1",
        pregunta: "¿Cuál es la alícuota de INSS Patronal aplicable a una empresa que cuenta con 35 colaboradores en Nicaragua?",
        opciones: [
          "19.0%",
          "21.50%",
          "22.50%",
          "25.0%"
        ],
        respuestaCorrecta: 1,
        explicacion: "Las empresas con menos de 50 trabajadores cotizan una tasa patronal del 21.50% de acuerdo con el Decreto 06-2019."
      },
      {
        id: "bas-lab-u2-q2",
        pregunta: "¿Cuál es la alícuota de INSS Patronal que debe pagar un empleador que tiene 60 trabajadores activos?",
        opciones: [
          "21.50%",
          "22.50%",
          "24.0%",
          "26.0%"
        ],
        respuestaCorrecta: 1,
        explicacion: "A partir de 50 trabajadores inclusive, la alícuota patronal del INSS se eleva al 22.50% sobre la planilla devengada."
      },
      {
        id: "bas-lab-u2-q3",
        pregunta: "¿Qué porcentaje mensual obligatorio sobre la planilla bruta debe aportar el empleador al INATEC?",
        opciones: [
          "1.0%",
          "1.5%",
          "2.0%",
          "3.0%"
        ],
        respuestaCorrecta: 2,
        explicacion: "El Decreto 40-94 establece un aporte patronal obligatorio del 2.0% sobre la nómina total devengada con destino al INATEC."
      },
      {
        id: "bas-lab-u2-q4",
        pregunta: "¿Qué porcentaje mensual del salario ordinario debe provisionarse para cubrir el Décimo Tercer Mes (Aguinaldo)?",
        opciones: [
          "5.00%",
          "7.00%",
          "8.33% (equivalente a 1/12)",
          "10.00%"
        ],
        respuestaCorrecta: 2,
        explicacion: "El aguinaldo equivale a un mes de salario al año dividido entre 12 meses: 1 / 12 = 8.3333% mensual."
      },
      {
        id: "bas-lab-u2-q5",
        pregunta: "¿Cuántos días de descanso remunerado acumula mensualmente un trabajador en concepto de vacaciones en Nicaragua?",
        opciones: [
          "1.25 días por mes",
          "2.0 días por mes",
          "2.5 días por mes (equivalente a 30 días anuales o 15 días por semestre)",
          "3.0 días por mes"
        ],
        respuestaCorrecta: 2,
        explicacion: "El Art. 76 del Código del Trabajo otorga 15 días de descanso por cada seis meses de labor continua, lo que equivale a 2.5 días acumulados por mes."
      },
      {
        id: "bas-lab-u2-q6",
        pregunta: "¿Qué protección legal especial otorga el Art. 97 del Código del Trabajo al Décimo Tercer Mes (Aguinaldo)?",
        opciones: [
          "Solo puede pagarse en mercancías del empleador",
          "Es inembargable y está totalmente exento de cotizaciones al INSS y de retenciones del IR",
          "Se le aplica una deducción especial del 15% para el Estado",
          "Puede compensarse con deudas comerciales del trabajador"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Código del Trabajo blinda el aguinaldo: no sufre descuento de seguridad social, no paga IR y no puede ser embargado salvo por pensión de alimentos."
      },
      {
        id: "bas-lab-u2-q7",
        pregunta: "¿En qué fecha límite del mes debe cancelarse la factura única del INSS e INATEC en los bancos autorizados?",
        opciones: [
          "El día 5 del mes",
          "A más tardar el día 18 del mes siguiente al liquidado",
          "El último día de cada mes",
          "Cada tres meses"
        ],
        respuestaCorrecta: 1,
        explicacion: "El reglamento de recaudación del INSS fija el día 18 del mes subsiguiente como fecha de vencimiento ordinario para cancelar la factura de cotizaciones patronales y laborales."
      },
      {
        id: "bas-lab-u2-q8",
        pregunta: "Sumando las tres provisiones laborales legales (Aguinaldo 8.33%, Vacaciones 8.33% e Indemnización Art. 45 8.33%), ¿cuál es el porcentaje mensual acumulado?",
        opciones: [
          "15.00%",
          "20.00%",
          "25.00% (la cuarta parte de la masa salarial mensual)",
          "30.00%"
        ],
        respuestaCorrecta: 2,
        explicacion: "Las tres provisiones suman exactamente un 25.0% mensual sobre los salarios devengados: 8.3333% × 3 = 25.00%."
      }
    ]
  }
];