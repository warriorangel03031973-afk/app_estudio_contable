// src/data/materias/avanzado/laboral/unidad2.js
// Nivel Avanzado - Liquidación Laboral Completa e Indemnización por Antigüedad (Código del Trabajo Ley 185, Ley 822)

export const unidad2 = {
  id: "av-cost-u2",
  numero: 2,
  titulo: "Liquidación Laboral Completa e Indemnización por Antigüedad",
  subtitulo: "Cálculo de prestaciones finales según el Código del Trabajo de Nicaragua (Ley 185), exenciones de IR y contabilización",
  tiempoLectura: "30 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "La terminación del contrato de trabajo en Nicaragua se regula por el Código del Trabajo (Ley 185) y las prestaciones derivadas se liquidan bajo el régimen laboral y fiscal de la Ley 822. En el caso de renuncia del trabajador con preaviso de 15 días, el empleador paga únicamente las vacaciones proporcionales no gozadas y el décimo tercero proporcional, sin indemnización por antigüedad. En el despido sin justa causa derivado de decisión unilateral patronal (Art. 45 CT), se liquidan vacaciones proporcionales, décimo tercero proporcional y la indemnización por antigüedad. En el despido con justa causa (Art. 48 CT), el trabajador percibe solamente las vacaciones proporcionales y el décimo tercero proporcional. En el mutuo acuerdo entre las partes, las prestaciones se pactan con relevancia laboral."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Causales de Terminación y Prestaciones Correspondientes",
      texto: "• Renuncia con preaviso de 15 días: Pago de vacaciones proporcionales no gozadas y décimo tercero proporcional. No procede indemnización por antigüedad.\n• Despido sin justa causa (Art. 45 CT): Liquidación de vacaciones proporcionales no gozadas, décimo tercero proporcional y indemnización por antigüedad.\n• Despido con justa causa (Art. 48 CT): Pago de vacaciones proporcionales y décimo tercero proporcional. No aplica indemnización por antigüedad.",
      citas: ["CT-ART45", "CT-ART48", "CT-ART63"]
    },
    {
      tipo: "parrafo",
      texto: "1. Cálculo de la Indemnización por Antigüedad según el Art. 45 del Código del Trabajo: para contratos de tiempo indeterminado terminados por despido sin justa causa, la indemnización equivale a 1 mes de salario por cada uno de los primeros 3 años de servicio y 20 días de salario por cada año adicional a partir del cuarto año. La fracción de año se liquida proporcionalmente entre meses y días. El tope máximo legal es de 5 meses de salario, alcanzado cuando el trabajador acumula aproximadamente 6 años de antigüedad."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Salario Diario y Proporcionalidad en la Indemnización",
      texto: "En el régimen nicaragüense el mes se computa de 30 días. Salario diario = Salario mensual o salario promedio de los últimos 6 meses dividido entre 30. Para liquidar la indemnización se calcula por fracciones: meses completos y fracción de mes o día proporcional. El tope de 5 meses se aplica siempre sin excederlo.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "2. Vacaciones proporcionales acumuladas no gozadas se calculan con el factor de 2.5 días por mes, equivalente a 0.0833333 de mes, multiplicado por la antigüedad laborada. El Décimo Tercer Mes o aguinaldo proporcional se calcula como 1 mes por cada año contado del 1 de diciembre al 30 de noviembre del año siguiente."
    },
    {
      tipo: "parrafo",
      texto: "3. El salario base de cálculo para la liquidación es el último salario ordinario, o bien el promedio de los últimos 6 meses de remuneraciones ordinarias devengadas cuando el trabajador tiene una remuneración variable (salario mixto o comisiones)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento Fiscal de Liquidaciones Laborales según Art. 19 de la Ley 822",
      texto: "Las indemnizaciones por antigüedad hasta el tope de 5 meses de salario y el aguinaldo hasta 1 mes de salario están exentos de retención del IR y de cotización al INSS según el Art. 19 de la Ley 822. Únicamente sobre los salarios pendientes del trabajador y sobre las vacaciones pagadas se retiene el INSS Laboral (7%) y se retiene el IR mediante el método de proyección de expectativas.",
      citas: ["LCT-ART19", "LCT"]
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Despido sin justa causa - 4 años y 8 meses de antigüedad",
      enunciado: "Un colaborador administrativo con salario mensual ordinario de C$ 12,000.00 es despedido sin justa causa tras acumular 4 años y 8 meses de antigüedad. Al corte tiene 15 días de salario pendiente, 10 días de vacaciones acumuladas no gozadas (4 meses) y 8 meses de Décimo Tercer Mes proporcional. Calcule la liquidación conforme al Art. 45 CT, las retenciones de INSS (7%) e IR (Ley 822) únicamente sobre los conceptos gravados y registre el asiento contable.",
      explicacion: "1. Salario diario: C$ 12,000.00 / 30 = C$ 400.00.\n2. Salario pendiente (15 días): 15 × C$ 400.00 = C$ 6,000.00 (gravado INSS e IR).\n3. Vacaciones proporcionales (10 días): 10 × C$ 400.00 = C$ 4,000.00 (gravado INSS e IR).\n4. Décimo Tercer Mes proporcional (8 meses): (8 / 12) × C$ 12,000.00 = C$ 8,000.00 (exento Art. 19 Ley 822).\n5. Indemnización Art. 45 CT (4 años y 8 meses): 3 meses por los primeros 3 años (C$ 36,000.00) + 20 días por el 4.º año (20 × C$ 400.00 = C$ 8,000.00) + fracción de 8 meses sobre 20 días/año ((8 / 12) × 20 × C$ 400.00 = C$ 5,333.33) = C$ 49,333.33 (exento Art. 19 Ley 822, por debajo del tope de C$ 60,000.00).\n6. Total Liquidación Bruta: C$ 6,000.00 + C$ 4,000.00 + C$ 8,000.00 + C$ 49,333.33 = C$ 67,333.33.\n7. Retenciones sobre conceptos gravados (Salario + Vacaciones = C$ 10,000.00): INSS Laboral 7% = C$ 700.00. Neto gravable = C$ 9,300.00 × 12 = C$ 111,600.00 anuales -> IR Art. 23 Ley 822: (C$ 111,600.00 - C$ 100,000.00) × 15% = C$ 1,740.00 / 12 = C$ 145.00.\n8. Neto a pagar al trabajador: C$ 67,333.33 - C$ 700.00 - C$ 145.00 = C$ 66,488.33.",
      asiento: [
        { "cuenta": "61111 - Sueldos y Salarios de Administración (Salario Pendiente)", "debe": 6000.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Vacaciones)", "debe": 4000.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Aguinaldo)", "debe": 8000.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Indemnización Art. 45 CT)", "debe": 49333.33, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral por Pagar (7%)", "debe": 0, "haber": 700.00 },
        { "cuenta": "21521 - Retención IR de Rentas del Trabajo por Pagar", "debe": 0, "haber": 145.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 66488.33 }
      ],
      cuentasT: [
        { "cuenta": "61111 Sueldos Pendientes", "debe": ["6,000.00"], "haber": [], "saldo": "Deudor: C$ 6,000.00" },
        { "cuenta": "61112 Prestaciones Laborales", "debe": ["4,000.00", "8,000.00", "49,333.33"], "haber": [], "saldo": "Deudor: C$ 61,333.33" },
        { "cuenta": "21511 INSS Laboral 7%", "debe": [], "haber": ["700.00"], "saldo": "Acreedor: C$ 700.00" },
        { "cuenta": "21521 IR Trabajo por Pagar", "debe": [], "haber": ["145.00"], "saldo": "Acreedor: C$ 145.00" },
        { "cuenta": "11131 Bancos C$ (Pago Neto)", "debe": [], "haber": ["66,488.33"], "saldo": "Acreedor: C$ 66,488.33" }
      ]
    },
    {
      titulo: "Caso 2: Renuncia voluntaria con 7 años de antigüedad",
      enunciado: "Un trabajador con salario mensual ordinario de C$ 15,000.00 presenta su renuncia voluntaria con preaviso de 15 días tras 7 años continuos de servicio. Al momento de su retiro tiene 15 días de salario pendiente (preaviso laborado), 15 días de vacaciones acumuladas (6 meses) y 6 meses de aguinaldo proporcional. Calcule la liquidación aplicando el tope máximo legal de 5 meses del Art. 45 CT, las retenciones sobre conceptos gravados y el asiento contable.",
      explicacion: "1. Salario diario: C$ 15,000.00 / 30 = C$ 500.00.\n2. Salario pendiente (15 días): 15 × C$ 500.00 = C$ 7,500.00 (gravado INSS e IR).\n3. Vacaciones proporcionales (15 días): 15 × C$ 500.00 = C$ 7,500.00 (gravado INSS e IR).\n4. Décimo Tercer Mes proporcional (6 meses): (6 / 12) × C$ 15,000.00 = C$ 7,500.00 (exento Art. 19 Ley 822).\n5. Indemnización Art. 45 CT (7 años): El cálculo sin tope excede los 5 meses, por lo que se aplica el tope máximo legal de 5 meses = 5 × C$ 15,000.00 = C$ 75,000.00 (exento Art. 19 Ley 822).\n6. Total Liquidación Bruta: C$ 7,500.00 + C$ 7,500.00 + C$ 7,500.00 + C$ 75,000.00 = C$ 97,500.00.\n7. Retenciones sobre conceptos gravados (C$ 7,500.00 + C$ 7,500.00 = C$ 15,000.00): INSS Laboral 7% = C$ 1,050.00. Neto gravable = C$ 13,950.00 × 12 = C$ 167,400.00 anuales -> IR Art. 23 Ley 822: (C$ 167,400.00 - C$ 100,000.00) × 15% = C$ 10,110.00 / 12 = C$ 842.50.\n8. Neto a pagar al trabajador: C$ 97,500.00 - C$ 1,050.00 - C$ 842.50 = C$ 95,607.50.",
      asiento: [
        { "cuenta": "61111 - Sueldos y Salarios de Administración (Preaviso Laborado)", "debe": 7500.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Vacaciones)", "debe": 7500.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Aguinaldo)", "debe": 7500.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Indemnización Tope 5 Meses)", "debe": 75000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral por Pagar (7%)", "debe": 0, "haber": 1050.00 },
        { "cuenta": "21521 - Retención IR de Rentas del Trabajo por Pagar", "debe": 0, "haber": 842.50 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 95607.50 }
      ],
      cuentasT: [
        { "cuenta": "61111 Sueldos Pendientes", "debe": ["7,500.00"], "haber": [], "saldo": "Deudor: C$ 7,500.00" },
        { "cuenta": "61112 Prestaciones Laborales", "debe": ["7,500.00", "7,500.00", "75,000.00"], "haber": [], "saldo": "Deudor: C$ 90,000.00" },
        { "cuenta": "21511 INSS Laboral 7%", "debe": [], "haber": ["1,050.00"], "saldo": "Acreedor: C$ 1,050.00" },
        { "cuenta": "21521 IR Trabajo por Pagar", "debe": [], "haber": ["842.50"], "saldo": "Acreedor: C$ 842.50" },
        { "cuenta": "11131 Bancos C$ (Pago Neto)", "debe": [], "haber": ["95,607.50"], "saldo": "Acreedor: C$ 95,607.50" }
      ]
    },
    {
      titulo: "Caso 3: Despido con justa causa Art. 48 CT",
      enunciado: "Un trabajador con salario mensual de C$ 12,000.00 y 5 años de antigüedad es despedido con justa causa autorizada por el MITRAB conforme al Art. 48 del Código del Trabajo. Tiene 18 días de salario pendiente, 15 días de vacaciones acumuladas y 5 meses de aguinaldo proporcional. Demuestre la pérdida de la indemnización y registre la liquidación neta.",
      explicacion: "1. Salario diario: C$ 12,000.00 / 30 = C$ 400.00.\n2. Indemnización Art. 45 CT: C$ 0.00 (por despido con justa causa conforme Art. 48 CT se pierde el derecho a indemnización por antigüedad).\n3. Salario pendiente (18 días): 18 × C$ 400.00 = C$ 7,200.00 (gravado INSS e IR).\n4. Vacaciones acumuladas (15 días): 15 × C$ 400.00 = C$ 6,000.00 (gravado INSS e IR).\n5. Décimo Tercer Mes proporcional (5 meses): (5 / 12) × C$ 12,000.00 = C$ 5,000.00 (exento Art. 19 Ley 822).\n6. Total Liquidación Bruta: C$ 7,200.00 + C$ 6,000.00 + C$ 5,000.00 = C$ 18,200.00.\n7. Retenciones sobre conceptos gravados (C$ 7,200.00 + C$ 6,000.00 = C$ 13,200.00): INSS Laboral 7% = C$ 924.00. Neto gravable = C$ 12,276.00 × 12 = C$ 147,312.00 anuales -> IR Art. 23 Ley 822: (C$ 147,312.00 - C$ 100,000.00) × 15% = C$ 7,096.80 / 12 = C$ 591.40.\n8. Neto a pagar al trabajador: C$ 18,200.00 - C$ 924.00 - C$ 591.40 = C$ 16,684.60.",
      asiento: [
        { "cuenta": "61111 - Sueldos y Salarios de Administración (Salario Pendiente)", "debe": 7200.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Vacaciones)", "debe": 6000.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Aguinaldo)", "debe": 5000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral por Pagar (7%)", "debe": 0, "haber": 924.00 },
        { "cuenta": "21521 - Retención IR de Rentas del Trabajo por Pagar", "debe": 0, "haber": 591.40 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 16684.60 }
      ],
      cuentasT: [
        { "cuenta": "61111 Sueldos Pendientes", "debe": ["7,200.00"], "haber": [], "saldo": "Deudor: C$ 7,200.00" },
        { "cuenta": "61112 Prestaciones Laborales", "debe": ["6,000.00", "5,000.00"], "haber": [], "saldo": "Deudor: C$ 11,000.00" },
        { "cuenta": "21511 INSS Laboral 7%", "debe": [], "haber": ["924.00"], "saldo": "Acreedor: C$ 924.00" },
        { "cuenta": "21521 IR Trabajo por Pagar", "debe": [], "haber": ["591.40"], "saldo": "Acreedor: C$ 591.40" },
        { "cuenta": "11131 Bancos C$ (Pago Neto)", "debe": [], "haber": ["16,684.60"], "saldo": "Acreedor: C$ 16,684.60" }
      ]
    },
    {
      titulo: "Caso 4: Liquidación con salario variable - promedio últimos 6 meses",
      enunciado: "Un ejecutivo de ventas con salario variable (sueldo básico + comisiones habituales) devengó en los últimos 6 meses: C$ 12,000.00, C$ 15,000.00, C$ 10,000.00, C$ 13,000.00, C$ 14,000.00 y C$ 17,000.00. Es despedido sin justa causa con 3 años y 6 meses de antigüedad, 6 días de vacaciones pendientes y 4 meses de aguinaldo proporcional. Calcule la indemnización y aguinaldo sobre el promedio de 6 meses, las vacaciones sobre el último salario ordinario y registre el asiento.",
      explicacion: "1. Salario promedio ordinario (últimos 6 meses): (12,000 + 15,000 + 10,000 + 13,000 + 14,000 + 17,000) / 6 = C$ 81,000.00 / 6 = C$ 13,500.00 (Diario promedio = C$ 450.00).\n2. Último salario ordinario (mes 6): C$ 17,000.00 (Diario último = C$ 17,000.00 / 30 = C$ 566.67).\n3. Indemnización Art. 45 CT (3 años y 6 meses sobre promedio): 3 × C$ 13,500.00 (C$ 40,500.00) + (6 / 12) × 20 días × C$ 450.00 (C$ 4,500.00) = C$ 45,000.00 (exento).\n4. Décimo Tercer Mes proporcional (4 meses sobre promedio): (4 / 12) × C$ 13,500.00 = C$ 4,500.00 (exento).\n5. Vacaciones proporcionales (6 días sobre último salario ordinario): 6 × (C$ 17,000.00 / 30) = C$ 3,400.00 (gravado INSS e IR).\n6. Total Liquidación Bruta: C$ 45,000.00 + C$ 4,500.00 + C$ 3,400.00 = C$ 52,900.00.\n7. Retenciones sobre concepto gravado (Vacaciones C$ 3,400.00): INSS Laboral 7% = C$ 238.00. Neto gravable proyectado: (C$ 3,400.00 - C$ 238.00) × 12 = C$ 37,944.00 (< C$ 100,000.00 -> Exento de IR).\n8. Neto a pagar al trabajador: C$ 52,900.00 - C$ 238.00 = C$ 52,662.00.",
      asiento: [
        { "cuenta": "61211 - Sueldos y Comisiones de Venta (Vacaciones Último Salario)", "debe": 3400.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Aguinaldo Promedio)", "debe": 4500.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Indemnización Art. 45 CT)", "debe": 45000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral por Pagar (7%)", "debe": 0, "haber": 238.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 52662.00 }
      ],
      cuentasT: [
        { "cuenta": "61211 Vacaciones Ventas", "debe": ["3,400.00"], "haber": [], "saldo": "Deudor: C$ 3,400.00" },
        { "cuenta": "61112 Prestaciones Promedio", "debe": ["4,500.00", "45,000.00"], "haber": [], "saldo": "Deudor: C$ 49,500.00" },
        { "cuenta": "21511 INSS Laboral 7%", "debe": [], "haber": ["238.00"], "saldo": "Acreedor: C$ 238.00" },
        { "cuenta": "11131 Bancos C$ (Pago Neto)", "debe": [], "haber": ["52,662.00"], "saldo": "Acreedor: C$ 52,662.00" }
      ]
    },
    {
      titulo: "Caso 5: Asiento contable aplicando provisiones acumuladas",
      enunciado: "Se liquida a un empleado administrativo con derecho a: salario pendiente del mes C$ 8,000.00, vacaciones C$ 6,000.00, aguinaldo C$ 5,000.00 e indemnización Art. 45 CT C$ 45,000.00 (total bruto C$ 64,000.00). La empresa tenía registrados los siguientes saldos de pasivo acumulado: Provisión de Vacaciones (21421) C$ 5,200.00, Provisión de Décimo Tercer Mes (21431) C$ 4,500.00 y Provisión de Indemnización (22211) C$ 42,000.00. Registre la aplicación de las provisiones, el ajuste de las diferencias del mes contra gasto, las retenciones de INSS e IR y la salida neta de Bancos.",
      explicacion: "1. Aplicación de provisiones acumuladas (débito a pasivos): Vacaciones C$ 5,200.00 (21421) + Aguinaldo C$ 4,500.00 (21431) + Indemnización C$ 42,000.00 (22211) = C$ 51,700.00.\n2. Diferencias del mes no provisionadas (débito a gasto 61112): Vacaciones (6,000 - 5,200 = C$ 800.00) + Aguinaldo (5,000 - 4,500 = C$ 500.00) + Indemnización (45,000 - 42,000 = C$ 3,000.00) = C$ 4,300.00.\n3. Salario pendiente del mes (débito a gasto 61111): C$ 8,000.00.\n4. Total cargos (Debe): C$ 51,700.00 + C$ 4,300.00 + C$ 8,000.00 = C$ 64,000.00.\n5. Retenciones sobre conceptos gravados (Salario C$ 8,000.00 + Vacaciones C$ 6,000.00 = C$ 14,000.00): INSS Laboral 7% = C$ 980.00. Neto gravable = C$ 13,020.00 × 12 = C$ 156,240.00 anuales -> IR Art. 23 Ley 822: (C$ 156,240.00 - C$ 100,000.00) × 15% = C$ 8,436.00 / 12 = C$ 703.00.\n6. Salida neta de Bancos: C$ 64,000.00 - C$ 980.00 - C$ 703.00 = C$ 62,317.00.",
      asiento: [
        { "cuenta": "21421 - Provisión de Vacaciones por Pagar (2.5 días por mes)", "debe": 5200.00, "haber": 0 },
        { "cuenta": "21431 - Provisión de Décimo Tercer Mes (Aguinaldo 1/12)", "debe": 4500.00, "haber": 0 },
        { "cuenta": "22211 - Provisión de Indemnización por Antigüedad (Art. 45 CT)", "debe": 42000.00, "haber": 0 },
        { "cuenta": "61111 - Sueldos y Salarios de Administración (Salario Pendiente)", "debe": 8000.00, "haber": 0 },
        { "cuenta": "61112 - Cargas Sociales y Prestaciones de Administración (Ajuste Diferencias Mes)", "debe": 4300.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral por Pagar (7%)", "debe": 0, "haber": 980.00 },
        { "cuenta": "21521 - Retención IR de Rentas del Trabajo por Pagar", "debe": 0, "haber": 703.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 62317.00 }
      ],
      cuentasT: [
        { "cuenta": "21421 Provisión Vacaciones", "debe": ["5,200.00"], "haber": [], "saldo": "Saldado (aplicación)" },
        { "cuenta": "21431 Provisión Aguinaldo", "debe": ["4,500.00"], "haber": [], "saldo": "Saldado (aplicación)" },
        { "cuenta": "22211 Provisión Indemnización", "debe": ["42,000.00"], "haber": [], "saldo": "Saldado (aplicación)" },
        { "cuenta": "61111 / 61112 Gastos del Mes", "debe": ["8,000.00", "4,300.00"], "haber": [], "saldo": "Deudor: C$ 12,300.00" },
        { "cuenta": "21511 / 21521 Retenciones DGI/INSS", "debe": [], "haber": ["980.00", "703.00"], "saldo": "Acreedor: C$ 1,683.00" },
        { "cuenta": "11131 Bancos C$ (Pago Neto)", "debe": [], "haber": ["62,317.00"], "saldo": "Acreedor: C$ 62,317.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cost-u2-q1",
      pregunta: "Un trabajador con salario mensual de C$ 1,200.00 (o $1,200) es despedido sin justa causa con 3 años y 8 meses de antigüedad (calculado proporcionalmente sobre 3 años + 8 meses). ¿A cuánto asciende su indemnización por antigüedad?",
      opciones: [
        "a) $3,600",
        "b) $4,400",
        "c) $4,800",
        "d) $5,200"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: $3,600 (primeros 3 años) + $800 (8 meses fraccionarios: 8/12 × $1,200). Total $4,400, por debajo del tope de $6,000."
    },
    {
      id: "av-cost-u2-q2",
      pregunta: "¿Qué prestaciones recibe un trabajador despedido con justa causa Art. 48?",
      opciones: [
        "a) Indemnización + vacaciones + décimo tercero",
        "b) Solo vacaciones proporcionales y décimo tercero proporcional",
        "c) Solo el décimo tercero",
        "d) Ninguna prestación"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: el Art. 48 del Código del Trabajo establece la pérdida de la indemnización por antigüedad, pero se deben pagar las vacaciones proporcionales y el décimo tercero proporcional."
    },
    {
      id: "av-cost-u2-q3",
      pregunta: "¿Cuál es el tope máximo legal de indemnización por antigüedad según la normativa nicaragüense?",
      opciones: [
        "a) 3 meses de salario",
        "b) 5 meses de salario",
        "c) 6 meses de salario",
        "d) No hay tope máximo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: el tope máximo legal es de 5 meses de salario según el Art. 45 del Código del Trabajo, alcanzado aproximadamente a los 6 años de antigüedad."
    },
    {
      id: "av-cost-u2-q4",
      pregunta: "¿Cómo se calculan las vacaciones proporcionales no gozadas en Nicaragua?",
      opciones: [
        "a) 1.5 días por mes de servicio",
        "b) 2.5 días por mes de servicio (0.0833333 de mes por cada mes trabajado)",
        "c) 1 día por mes de servicio",
        "d) 3 días por mes de servicio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: según el Código del Trabajo, las vacaciones equivalen a 2.5 días por mes trabajado (0.0833333 de mes por cada mes de antigüedad laborada)."
    },
    {
      id: "av-cost-u2-q5",
      pregunta: "¿Cómo se calcula el décimo tercer mes o aguinaldo proporcional?",
      opciones: [
        "a) 1 mes por cada año laborado, contado del 1 de diciembre al 30 de noviembre del año siguiente",
        "b) 1.5 meses por cada año laborado",
        "c) 1 mes proporcional sobre los últimos 6 meses de sueldo",
        "d) 2 meses si la antigüedad es mayor a 5 años"
      ],
      respuestaCorrecta: 0,
      explicacion: "Correcto: el aguinaldo se calcula sobre el período del 1 de diciembre al 30 de noviembre del año siguiente, equivalente a 1 mes por año completo."
    },
    {
      id: "av-cost-u2-q6",
      pregunta: "¿Cuál es el salario de cálculo para la liquidación cuando el trabajador tiene remuneración variable?",
      opciones: [
        "a) El último salario ordinario recibido",
        "b) El promedio de los últimos 6 meses de remuneraciones ordinarias devengadas",
        "c) El salario más alto de los últimos 6 meses",
        "d) El salario mínimo nacional"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: cuando existe remuneración variable (comisiones o incentivos), la indemnización y el aguinaldo se calculan con el promedio de los últimos 6 meses."
    },
    {
      id: "av-cost-u2-q7",
      pregunta: "¿Qué porcentaje de retención de INSS laboral se aplica sobre las liquidaciones según la Ley 822?",
      opciones: [
        "a) 5%",
        "b) 7%",
        "c) 9%",
        "d) No se retiene INSS en liquidaciones"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: el INSS laboral retiene el 7% únicamente sobre los salarios pendientes y vacaciones pagadas, dejando exentos aguinaldo e indemnización (Art. 19 Ley 822)."
    },
    {
      id: "av-cost-u2-q8",
      pregunta: "¿Hasta cuánto está exento de retención del Impuesto a las Rentas (IR) la indemnización por antigüedad según Art. 19 de la Ley 822?",
      opciones: [
        "a) Hasta 3 meses de salario",
        "b) Hasta 5 meses de salario",
        "c) Hasta 6 meses de salario",
        "d) Toda indemnización está exenta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: las indemnizaciones por antigüedad hasta el tope legal de 5 meses de salario están exentas de retención del IR."
    },
    {
      id: "av-cost-u2-q9",
      pregunta: "¿Cuál es el factor de cálculo para las vacaciones proporcionales no gozadas?",
      opciones: [
        "a) 0.05 de mes por cada mes trabajado",
        "b) 0.0833333 de mes por cada mes trabajado (equivalente a 2.5 días por mes)",
        "c) 0.10 de mes por cada mes trabajado",
        "d) 0.0666667 de mes por cada mes trabajado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: las vacaciones proporcionales se calculan con el factor de 2.5 días por mes, equivalente a 1/12 = 0.0833333 de mes."
    },
    {
      id: "av-cost-u2-q10",
      pregunta: "En un despido sin justa causa con 6 años y 2 meses de antigüedad, ¿cuánto es la indemnización por antigüedad (sueldo $1,000 mensuales)?",
      opciones: [
        "a) $6,000 (tope máximo de 5 meses)",
        "b) $5,000 (tope máximo)",
        "c) $6,200 (calculado por años completos)",
        "d) $4,833.33 (promedio proporcional)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: con 6 años y 2 meses de antigüedad se alcanza y supera el límite de 5 meses, por lo que aplica el tope máximo legal de 5 × $1,000 = $5,000."
    },
    {
      id: "av-cost-u2-q11",
      pregunta: "¿Qué ocurre con el derecho a indemnización por antigüedad en un despido con justa causa Art. 48?",
      opciones: [
        "a) Se reduce a la mitad",
        "b) Se pierde totalmente",
        "c) Se mantiene si el trabajador tiene más de 5 años",
        "d) Se convierte en prestación voluntaria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Correcto: el Art. 48 del Código del Trabajo establece la pérdida total del derecho a la indemnización por antigüedad cuando el despido es por justa causa."
    }
  ]
};
