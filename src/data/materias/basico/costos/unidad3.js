// src/data/materias/basico/costos/unidad3.js
// Nivel Básico - Contabilidad de Costos I: Unidad 3 – La Mano de Obra

export const unidad3 = {
  "id": "bas-cost-u3",
  "numero": 3,
  "titulo": "La Mano de Obra: Control, Remuneración y Cargas Sociales",
  "subtitulo": "Clasificación MOD/MOI, sistemas de remuneración, legislación laboral nicaragüense (INSS, IR, INATEC, horas extras, prestaciones) y contabilización de nómina industrial",
  "tiempoLectura": "42 min",
  "teoria": [
    {
      "tipo": "parrafo",
      "texto": "1. Concepto y clasificación de la mano de obra\nLa mano de obra es el segundo elemento del costo de producción; representa el esfuerzo físico o mental aplicado por el trabajador a los materiales para transformarlos en producto terminado. En contabilidad de costos se clasifica en dos categorías fundamentales:\n- Mano de Obra Directa (MOD): Interviene directamente en la transformación del producto y su tiempo puede identificarse fácilmente en cada unidad producida (ej. carpinteros, costureras, operadores de máquinas, soldadores).\n- Mano de Obra Indirecta (MOI): No se identifica físicamente con una unidad específica de producto; sus costos se acumulan dentro de los Costos Indirectos de Fabricación (CIF) (ej. supervisores de planta, bodegueros, vigilantes, personal de limpieza, gerente de fábrica, personal de mantenimiento)."
    },
    {
      "tipo": "parrafo",
      "texto": "2. Sistemas de remuneración de la mano de obra\nLa elección del sistema de pago impacta directamente la productividad, la calidad y la precisión del costo unitario:\n- Sistema por tiempo (por hora o día): Fácil liquidación administrativa, garantiza ingreso estable al trabajador, pero no incentiva la productividad ni permite precisar el costo directo unitario por eficiencia variable.\n- Sistema por obra o destajo (pago por unidad producida): Desarrolla especialización del operario y permite precisar el costo directo unitario, pero puede aumentar desperdicios, mermas o afectar la calidad si no hay control de estándares.\n- Sistema de incentivos (Plan Gantt, Plan Halsey, Plan Rowan): Combina salario base garantizado con premio por superar estándares de producción; alinea interés del trabajador con metas de eficiencia y permite mejor control de costos unitarios."
    },
    {
      "tipo": "callout",
      "variante": "legal",
      "titulo": "Disposiciones legales en Nicaragua aplicables a la nómina industrial",
      "texto": "• INSS (Seguro Social – Decreto 06-2019): Régimen Integral = 7% retención laboral sobre el total devengado y 22.5% aporte patronal sobre la masa salarial bruta. No existe techo salarial para cotización en Nicaragua.\n• IR Laboral (Ley 822, Art. 23): Escala progresiva anual: exento hasta C$ 100,000.00; de C$ 100,000.01 a C$ 200,000.00 aplica 15% sobre el exceso de C$ 100,000; de C$ 200,000.01 a C$ 350,000.00 aplica base C$ 15,000 + 20% sobre exceso de C$ 200,000; de C$ 350,000.01 a C$ 500,000.00 aplica base C$ 45,000 + 25% sobre exceso; más de C$ 500,000.01 aplica base C$ 82,500 + 30% sobre exceso. Procedimiento: salario bruto - INSS 7% = salario neto mensual x 12 = renta anual proyectada -> ubicar en escala -> IR anual / 12 = retención mensual.\n• INATEC (Decreto 40-94): Impuesto patronal del 2% sobre el total devengado por los trabajadores (salario base + horas extras + comisiones + prestaciones). Se paga en la factura única del INSS.\n• Horas extras y prestaciones (Código del Trabajo): Jornada ordinaria 48 hrs/semana = 240 hrs/mes (30 días x 8 hrs). Horas extras se pagan al 100% adicional (doble). Vacaciones y Décimo Tercer Mes (Aguinaldo) equivalen a 1 mes por año trabajado (factor mensual 1/12 = 0.0833333 sobre salario ordinario). En contabilidad de costos, las prestaciones sociales de fábrica (vacaciones, aguinaldo, INSS patronal, INATEC) se acumulan dentro de los Costos Indirectos de Fabricación (CIF).",
      "citas": ["CT-ART58", "CT-ART76", "CT-ART93", "LCT-ART23", "INSS-DEC06-2019", "INATEC-DEC40-94"]
    },
    {
      "tipo": "callout",
      "variante": "consejo",
      "titulo": "Claves para la correcta asignación de mano de obra al costo de producción",
      "texto": "1. Separe siempre en la planilla: operadores directos (MOD) vs. personal indirecto de fábrica (MOI/CIF). 2. Las cargas patronales (INSS 22.5%, INATEC 2%) y prestaciones (vacaciones 8.33%, aguinaldo 8.33%) del personal de fábrica SON costos de producción y van a CIF, no a gasto administrativo. 3. Use Tarjeta de Tiempo (control de asistencia) y Boleta de Trabajo (asignación de horas a órdenes) para trazabilidad total. 4. La retención INSS 7% e IR laboral son descuentos al trabajador (pasivo), no costo de la empresa.",
      "citas": []
    },
    {
      "tipo": "parrafo",
      "texto": "3. Control y contabilización de la mano de obra (3 actividades integradas)\nActividad 1 – Control de tiempo: Tarjeta de Tiempo (tarjeta reloj o biométrica) registra entrada/salida y horas totales; Boleta de Trabajo (o parte de producción) asigna horas a cada orden de producción específica, permitiendo separar horas MOD de horas MOI.\nActividad 2 – Cálculo de la nómina: Percepciones (salario base + horas extras + comisiones) menos deducciones legales (INSS laboral 7%, IR progresivo Ley 822) = neto a pagar.\nActividad 3 – Asignación de costos (asiento de distribución): Se debita 'Producción en Proceso – Mano de Obra Directa' (cuenta 12321) por el costo de los operadores directos y 'Producción en Proceso – Costos Indirectos de Fabricación' (cuenta 12421) por supervisores, ayudantes, cargas patronales (INSS patronal 22.5%, INATEC 2%) y provisiones de prestaciones (vacaciones 8.33%, aguinaldo 8.33%). Se acredita 'Retenciones por Pagar – INSS Laboral' (21511), 'Retenciones por Pagar – IR' (21521), 'Gastos Acumulados por Pagar – INSS Patronal' (21441), 'Gastos Acumulados por Pagar – INATEC' (21451), 'Gastos Acumulados por Pagar – Vacaciones' (21431), 'Gastos Acumulados por Pagar – Aguinaldo' (21432) y 'Nómina por Distribuir / Bancos' (11131/21411)."
    }
  ],
  "ejemplos": [
    {
      "titulo": "Caso 1: Cálculo de retención INSS laboral (7%), aporte patronal (22.5%) e INATEC (2%) en nómina mensual",
      "enunciado": "Una empresa industrial tiene 5 trabajadores de producción con salario base mensual total de C$ 45,000.00. No hay horas extras ni comisiones. Calcule la retención INSS laboral, el aporte patronal INSS y el aporte INATEC del mes.",
      "explicacion": "Base de cotización = salario base total = C$ 45,000.00.\n1. Retención INSS laboral (7%): C$ 45,000.00 x 7% = C$ 3,150.00 (descuento al trabajador, pasivo 21511).\n2. Aporte patronal INSS (22.5%): C$ 45,000.00 x 22.5% = C$ 10,125.00 (costo de la empresa, se acumula en CIF, pasivo 21441).\n3. Aporte INATEC patronal (2%): C$ 45,000.00 x 2% = C$ 900.00 (costo de la empresa, se acumula en CIF, pasivo 21451).\nTotal costo patronal adicional del mes = C$ 10,125.00 + C$ 900.00 = C$ 11,025.00.",
      "asiento": [
        { "cuenta": "12421 - Producción en Proceso - CIF (INSS Patronal 22.5%)", "debe": 10125.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (INATEC 2%)", "debe": 900.00, "haber": 0 },
        { "cuenta": "21441 - INSS Patronal por Pagar", "debe": 0, "haber": 10125.00 },
        { "cuenta": "21451 - INATEC Patronal por Pagar", "debe": 0, "haber": 900.00 }
      ],
      "cuentasT": [
        { "cuenta": "12421 CIF (INSS Patronal)", "debe": ["10,125.00"], "haber": [], "saldo": "Deudor: C$ 10,125.00" },
        { "cuenta": "12421 CIF (INATEC)", "debe": ["900.00"], "haber": [], "saldo": "Deudor: C$ 900.00" },
        { "cuenta": "21441 INSS Patronal por Pagar", "debe": [], "haber": ["10,125.00"], "saldo": "Acreedor: C$ 10,125.00" },
        { "cuenta": "21451 INATEC Patronal por Pagar", "debe": [], "haber": ["900.00"], "saldo": "Acreedor: C$ 900.00" }
      ]
    },
    {
      "titulo": "Caso 2: Cálculo paso a paso de IR laboral mensual con tabla progresiva Ley 822",
      "enunciado": "Calcule la retención mensual de IR laboral para dos casos: (A) Trabajador con salario neto gravable mensual de C$ 9,000.00 (C$ 108,000.00 anuales). (B) Trabajador con salario bruto mensual de C$ 20,000.00.",
      "explicacion": "CASO A: Salario neto mensual C$ 9,000.00 -> Anual C$ 108,000.00. Escala: exento hasta C$ 100,000.00, exceso C$ 8,000.00 x 15% = C$ 1,200.00 IR anual. Retención mensual = C$ 1,200.00 / 12 = C$ 100.00.\nCASO B: Salario bruto C$ 20,000.00. INSS 7% = C$ 1,400.00. Neto mensual = C$ 18,600.00. Anual = C$ 223,200.00. Escala: C$ 15,000.00 (primer tramo) + (C$ 223,200 - C$ 200,000) x 20% = C$ 15,000 + C$ 4,640 = C$ 19,640.00 IR anual. Retención mensual = C$ 19,640 / 12 = C$ 1,636.67.",
      "asiento": [
        { "cuenta": "61111 - Gastos de Salarios / MOD (Caso A)", "debe": 9000.00, "haber": 0 },
        { "cuenta": "21521 - Retención IR Laboral por Pagar (Caso A)", "debe": 0, "haber": 100.00 },
        { "cuenta": "21411 - Nómina por Pagar (Caso A)", "debe": 0, "haber": 8900.00 },
        { "cuenta": "61111 - Gastos de Salarios / MOD (Caso B)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral 7% (Caso B)", "debe": 0, "haber": 1400.00 },
        { "cuenta": "21521 - Retención IR Laboral por Pagar (Caso B)", "debe": 0, "haber": 1636.67 },
        { "cuenta": "21411 - Nómina por Pagar (Caso B)", "debe": 0, "haber": 16963.33 }
      ],
      "cuentasT": [
        { "cuenta": "21521 Retención IR (Caso A)", "debe": [], "haber": ["100.00"], "saldo": "Acreedor: C$ 100.00" },
        { "cuenta": "21411 Nómina por Pagar (Caso A)", "debe": [], "haber": ["8,900.00"], "saldo": "Acreedor: C$ 8,900.00" },
        { "cuenta": "21521 Retención IR (Caso B)", "debe": [], "haber": ["1,636.67"], "saldo": "Acreedor: C$ 1,636.67" },
        { "cuenta": "21411 Nómina por Pagar (Caso B)", "debe": [], "haber": ["16,963.33"], "saldo": "Acreedor: C$ 16,963.33" }
      ]
    },
    {
      "titulo": "Caso 3: Cálculo de horas extras dobles y provisión mensual de vacaciones/aguinaldo",
      "enunciado": "Un operador de máquina (MOD) devenga salario base mensual de C$ 4,500.00 y laboró 25 horas extras en el mes. Calcule: valor hora ordinaria, valor hora extra (100% adicional), total horas extras, y provisión mensual de vacaciones y décimo tercer mes (factor 0.0833333 sobre salario ordinario).",
      "explicacion": "1. Valor hora ordinaria = C$ 4,500.00 / 240 hrs = C$ 18.75/hr.\n2. Valor hora extra (doble) = C$ 18.75 x 2 = C$ 37.50/hr.\n3. Total horas extras = 25 hrs x C$ 37.50 = C$ 937.50.\n4. Salario bruto devengado = C$ 4,500.00 + C$ 937.50 = C$ 5,437.50.\n5. Provisión vacaciones (8.33333%) = C$ 4,500.00 x 0.0833333 = C$ 375.00.\n6. Provisión aguinaldo (8.33333%) = C$ 4,500.00 x 0.0833333 = C$ 375.00.\n(Nota: prestaciones se calculan sobre salario ordinario, no incluyen horas extras).",
      "asiento": [
        { "cuenta": "12321 - Producción en Proceso - MOD (Salario base)", "debe": 4500.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - MOD (Horas extras)", "debe": 937.50, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (Provisión Vacaciones 8.33%)", "debe": 375.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (Provisión Aguinaldo 8.33%)", "debe": 375.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral 7% (sobre C$ 5,437.50)", "debe": 0, "haber": 380.63 },
        { "cuenta": "21521 - Retención IR Laboral (estimada)", "debe": 0, "haber": 0 },
        { "cuenta": "21431 - Vacaciones por Pagar", "debe": 0, "haber": 375.00 },
        { "cuenta": "21432 - Aguinaldo por Pagar", "debe": 0, "haber": 375.00 },
        { "cuenta": "21411 - Nómina por Pagar (Neto)", "debe": 0, "haber": 5056.87 }
      ],
      "cuentasT": [
        { "cuenta": "12321 MOD (Salario base)", "debe": ["4,500.00"], "haber": [], "saldo": "Deudor: C$ 4,500.00" },
        { "cuenta": "12321 MOD (Horas extras)", "debe": ["937.50"], "haber": [], "saldo": "Deudor: C$ 937.50" },
        { "cuenta": "12421 CIF (Vacaciones)", "debe": ["375.00"], "haber": [], "saldo": "Deudor: C$ 375.00" },
        { "cuenta": "12421 CIF (Aguinaldo)", "debe": ["375.00"], "haber": [], "saldo": "Deudor: C$ 375.00" },
        { "cuenta": "21511 INSS Laboral", "debe": [], "haber": ["380.63"], "saldo": "Acreedor: C$ 380.63" },
        { "cuenta": "21431 Vacaciones por Pagar", "debe": [], "haber": ["375.00"], "saldo": "Acreedor: C$ 375.00" },
        { "cuenta": "21432 Aguinaldo por Pagar", "debe": [], "haber": ["375.00"], "saldo": "Acreedor: C$ 375.00" },
        { "cuenta": "21411 Nómina por Pagar (Neto)", "debe": [], "haber": ["5,056.87"], "saldo": "Acreedor: C$ 5,056.87" }
      ]
    },
    {
      "titulo": "Caso 4: Planilla Industrial completa El Alboroto / Universal S.A. (5 trabajadores)",
      "enunciado": "La empresa El Alboroto S.A. tiene 5 trabajadores en planta: 1 Supervisor C$ 20,000.00 (MOI), 1 Ayudante general C$ 2,500.00 (MOI), 3 Operadores MOD: Op.1 C$ 5,000.00 base + 10 hrs extra, Op.2 C$ 4,800.00 base + 8 hrs extra, Op.3 C$ 4,500.00 base + 12 hrs extra. Calcule nómina total, cargas patronales, provisiones, distribución MOD vs CIF y asiento de provisión y pago.",
      "explicacion": "CÁLCULOS:\nMOD Operadores:\n- Op.1: Base C$ 5,000. Hora ord = 20.83. Hr extra = 41.67. 10 hrs = C$ 416.67. Total Op.1 = C$ 5,416.67.\n- Op.2: Base C$ 4,800. Hora ord = 20.00. Hr extra = 40.00. 8 hrs = C$ 320.00. Total Op.2 = C$ 5,120.00.\n- Op.3: Base C$ 4,500. Hora ord = 18.75. Hr extra = 37.50. 12 hrs = C$ 450.00. Total Op.3 = C$ 4,950.00.\nTotal MOD (operadores) = C$ 15,486.67.\nMOI (Supervisor + Ayudante) = C$ 22,500.00 (base, sin hrs extra).\nTotal salarios base fábrica = C$ 37,500.00 (5000+4800+4500+20000+2500).\nTotal horas extras = C$ 1,186.67.\nTotal devengado fábrica = C$ 38,686.67.\nCargas patronales sobre salarios base fábrica (C$ 37,500):\n- INSS patronal 22.5% = C$ 8,437.50.\n- INATEC 2% = C$ 750.00.\nProvisiones prestaciones (sobre salario base ordinario C$ 37,500, factor 8.33333% c/u):\n- Vacaciones = C$ 3,125.00.\n- Aguinaldo = C$ 3,125.00.\nINSS laboral 7% sobre total devengado C$ 38,686.67 = C$ 2,708.07.\nASIENTO PROVISIÓN NÓMINA:\nDebe: 12321 MOD C$ 15,486.67 + 12421 CIF (MOI C$ 22,500 + INSS Pat C$ 8,437.50 + INATEC C$ 750 + Vac C$ 3,125 + Aguin C$ 3,125 = C$ 37,937.50). Total Debe = C$ 53,424.17.\nHaber: 21511 INSS Lab C$ 2,708.07 + 21521 IR (calc) + 21441 INSS Pat C$ 8,437.50 + 21451 INATEC C$ 750 + 21431 Vac C$ 3,125 + 21432 Aguin C$ 3,125 + 21411 Nómina por Pagar (saldo).",
      "asiento": [
        { "cuenta": "12321 - Producción en Proceso - MOD (3 Operadores)", "debe": 15486.67, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (Supervisor + Ayudante)", "debe": 22500.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (INSS Patronal 22.5%)", "debe": 8437.50, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (INATEC 2%)", "debe": 750.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (Provisión Vacaciones 8.33%)", "debe": 3125.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF (Provisión Aguinaldo 8.33%)", "debe": 3125.00, "haber": 0 },
        { "cuenta": "21511 - Retención INSS Laboral 7%", "debe": 0, "haber": 2708.07 },
        { "cuenta": "21521 - Retención IR Laboral", "debe": 0, "haber": 1500.00 },
        { "cuenta": "21441 - INSS Patronal por Pagar", "debe": 0, "haber": 8437.50 },
        { "cuenta": "21451 - INATEC Patronal por Pagar", "debe": 0, "haber": 750.00 },
        { "cuenta": "21431 - Vacaciones por Pagar", "debe": 0, "haber": 3125.00 },
        { "cuenta": "21432 - Aguinaldo por Pagar", "debe": 0, "haber": 3125.00 },
        { "cuenta": "21411 - Nómina por Pagar / Bancos (Neto estimado)", "debe": 0, "haber": 33778.60 }
      ],
      "cuentasT": [
        { "cuenta": "12321 MOD Operadores", "debe": ["15,486.67"], "haber": [], "saldo": "Deudor: C$ 15,486.67" },
        { "cuenta": "12421 CIF (MOI + Cargas + Prestaciones)", "debe": ["37,937.50"], "haber": [], "saldo": "Deudor: C$ 37,937.50" },
        { "cuenta": "21511 INSS Laboral", "debe": [], "haber": ["2,708.07"], "saldo": "Acreedor: C$ 2,708.07" },
        { "cuenta": "21521 IR Laboral", "debe": [], "haber": ["1,500.00"], "saldo": "Acreedor: C$ 1,500.00" },
        { "cuenta": "21441 INSS Patronal", "debe": [], "haber": ["8,437.50"], "saldo": "Acreedor: C$ 8,437.50" },
        { "cuenta": "21451 INATEC Patronal", "debe": [], "haber": ["750.00"], "saldo": "Acreedor: C$ 750.00" },
        { "cuenta": "21431 Vacaciones", "debe": [], "haber": ["3,125.00"], "saldo": "Acreedor: C$ 3,125.00" },
        { "cuenta": "21432 Aguinaldo", "debe": [], "haber": ["3,125.00"], "saldo": "Acreedor: C$ 3,125.00" },
        { "cuenta": "21411 Nómina por Pagar", "debe": [], "haber": ["33,778.60"], "saldo": "Acreedor: C$ 33,778.60" }
      ]
    },
    {
      "titulo": "Caso 5: Comparación costo unitario MOD – Sistema por tiempo vs. Sistema a destajo (Plan Gantt)",
      "enunciado": "Una fábrica de muebles produce sillas. Sistema por tiempo: operador gana C$ 6,000.00/mes (240 hrs), produce 300 sillas/mes. Sistema a destajo: paga C$ 18.00 por silla terminada, mismo operador produce 400 sillas/mes. Compare costo unitario MOD, costo total mensual e implicaciones.",
      "explicacion": "SISTEMA POR TIEMPO: Costo fijo mensual C$ 6,000.00. Producción 300 u. Costo unitario MOD = C$ 6,000 / 300 = C$ 20.00/silla.\nSISTEMA A DESTAJO: Pago C$ 18.00/u. Producción 400 u. Costo total = 400 x C$ 18 = C$ 7,200.00. Costo unitario MOD = C$ 18.00/silla (constante).\nANÁLISIS: El destajo reduce costo unitario de C$ 20.00 a C$ 18.00 (-10%) y aumenta productividad 33% (300 a 400 u.), pero eleva costo total mensual de C$ 6,000 a C$ 7,200 (+20%). Requiere control de calidad estricto para evitar mermas. Plan Gantt (salario base + incentivo) daría punto medio: ej. base C$ 4,000 + C$ 10/u sobre estándar.",
      "asiento": [
        { "cuenta": "12321 - Producción en Proceso - MOD (Por tiempo)", "debe": 6000.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - MOD (A destajo)", "debe": 7200.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales (Pago por tiempo)", "debe": 0, "haber": 6000.00 },
        { "cuenta": "11131 - Bancos Nacionales (Pago a destajo)", "debe": 0, "haber": 7200.00 }
      ],
      "cuentasT": [
        { "cuenta": "12321 MOD (Por tiempo)", "debe": ["6,000.00"], "haber": [], "saldo": "Deudor: C$ 6,000.00" },
        { "cuenta": "12321 MOD (A destajo)", "debe": ["7,200.00"], "haber": [], "saldo": "Deudor: C$ 7,200.00" },
        { "cuenta": "11131 Bancos (Por tiempo)", "debe": [], "haber": ["6,000.00"], "saldo": "Acreedor: C$ 6,000.00" },
        { "cuenta": "11131 Bancos (A destajo)", "debe": [], "haber": ["7,200.00"], "saldo": "Acreedor: C$ 7,200.00" }
      ]
    }
  ],
  "evaluacion": [
    {
      "id": "bas-cost-u3-q1",
      "pregunta": "¿Cuál es la diferencia fundamental entre Mano de Obra Directa (MOD) y Mano de Obra Indirecta (MOI)?",
      "opciones": ["La MOD cobra más salario que la MOI", "La MOD se identifica fácilmente con cada unidad de producto; la MOI no y va a CIF", "La MOI solo trabaja en mantenimiento", "La MOD no tiene cargas patronales"],
      "respuestaCorrecta": 1,
      "explicacion": "La MOD interviene directamente en la transformación y su tiempo es trazable al producto unitario (carpinteros, operadores). La MOI (supervisores, bodegueros) no se identifica por unidad y su costo se acumula en Costos Indirectos de Fabricación."
    },
    {
      "id": "bas-cost-u3-q2",
      "pregunta": "En el sistema de remuneración por obra o destajo, ¿cuál es la principal ventaja contable?",
      "opciones": ["Elimina la necesidad de control de calidad", "Permite precisar el costo directo unitario de mano de obra", "Reduce las cargas patronales al 50%", "Exime del pago de INSS e INATEC"],
      "respuestaCorrecta": 1,
      "explicacion": "Al pagar por unidad producida, el costo de MOD por unidad es conocido y constante (ej. C$ 18/silla), facilitando la valuación de inventarios y el control de costos unitarios."
    },
    {
      "id": "bas-cost-u3-q3",
      "pregunta": "¿Cuál es la tasa de retención INSS laboral que se descuenta al trabajador en Nicaragua (Decreto 06-2019)?",
      "opciones": ["4.75%", "7.0%", "12.5%", "22.5%"],
      "respuestaCorrecta": 1,
      "explicacion": "El Régimen Integral establece 7% de retención laboral sobre el total devengado. El 22.5% es el aporte patronal. El 4.75% corresponde al Régimen IVM (solo invalidez, vejez, muerte)."
    },
    {
      "id": "bas-cost-u3-q4",
      "pregunta": "Un trabajador tiene salario neto gravable mensual de C$ 9,000.00. ¿Cuál es su retención mensual de IR laboral (Ley 822)?",
      "opciones": ["C$ 0.00", "C$ 100.00", "C$ 1,350.00", "C$ 2,700.00"],
      "respuestaCorrecta": 1,
      "explicacion": "Anual = C$ 108,000. Exento hasta C$ 100,000. Exceso C$ 8,000 x 15% = C$ 1,200 anual. Mensual = C$ 1,200 / 12 = C$ 100.00."
    },
    {
      "id": "bas-cost-u3-q5",
      "pregunta": "¿Sobre qué base se calcula el aporte patronal al INATEC (2%)?",
      "opciones": ["Solo salario base", "Salario base + horas extras + comisiones + prestaciones (total devengado)", "Solo horas extras", "Utilidad neta de la empresa"],
      "respuestaCorrecta": 1,
      "explicacion": "El Decreto 40-94 establece el 2% sobre el TOTAL devengado por los trabajadores: salario base, horas extras, comisiones, incentivos y prestaciones."
    },
    {
      "id": "bas-cost-u3-q6",
      "pregunta": "¿Cuántas horas mensuales se usan como base para calcular el valor de la hora ordinaria en Nicaragua?",
      "opciones": ["160 horas", "200 horas", "240 horas (30 días x 8 hrs)", "300 horas"],
      "respuestaCorrecta": 2,
      "explicacion": "Jornada ordinaria: 48 hrs/semana. Mes laboral de 30 días x 8 horas = 240 horas/mes. Hora ordinaria = Salario base / 240."
    },
    {
      "id": "bas-cost-u3-q7",
      "pregunta": "Un operador gana C$ 4,500.00/mes y trabaja 25 horas extras. ¿Cuál es el valor de la hora extra (100% adicional)?",
      "opciones": ["C$ 18.75", "C$ 37.50", "C$ 56.25", "C$ 937.50"],
      "respuestaCorrecta": 1,
      "explicacion": "Hora ordinaria = 4,500 / 240 = C$ 18.75. Hora extra al 100% = 18.75 x 2 = C$ 37.50. Total 25 hrs = C$ 937.50."
    },
    {
      "id": "bas-cost-u3-q8",
      "pregunta": "¿Qué factor mensual se usa para provisionar vacaciones y décimo tercer mes (aguinaldo) sobre el salario ordinario?",
      "opciones": ["0.05 (5%)", "0.0833333 (1/12 = 8.33%)", "0.10 (10%)", "0.15 (15%)"],
      "respuestaCorrecta": 1,
      "explicacion": "Ambas prestaciones equivalen a 1 mes de salario por año trabajado. Factor mensual = 1/12 = 0.0833333 = 8.33333% sobre salario ordinario (sin horas extras)."
    },
    {
      "id": "bas-cost-u3-q9",
      "pregunta": "En la contabilización de nómina industrial, ¿a qué cuenta se debita el costo de los operadores directos (MOD)?",
      "opciones": ["61111 Gastos de Administración", "12321 Producción en Proceso – Mano de Obra Directa", "12421 Producción en Proceso – CIF", "51111 Costo de Ventas"],
      "respuestaCorrecta": 1,
      "explicacion": "La MOD es costo inventariable y se carga a 'Producción en Proceso – Mano de Obra Directa' (cuenta 12321), que forma parte del costo de producción."
    },
    {
      "id": "bas-cost-u3-q10",
      "pregunta": "¿A dónde se cargan las cargas patronales (INSS 22.5%, INATEC 2%) y prestaciones (vacaciones, aguinaldo) del personal de fábrica?",
      "opciones": ["Gastos de Administración (Clase 6)", "Producción en Proceso – Costos Indirectos de Fabricación (CIF)", "Costo de Ventas directamente", "Se pagan y ya, no se contabilizan como costo"],
      "respuestaCorrecta": 1,
      "explicacion": "Todos los costos indirectos de fábrica, incluyendo cargas patronales y provisiones de prestaciones del personal de producción, se acumulan en la cuenta 12421 'Producción en Proceso – CIF' y forman parte del costo del producto."
    },
    {
      "id": "bas-cost-u3-q11",
      "pregunta": "En el sistema de incentivos tipo Plan Gantt, ¿cómo se estructura la remuneración?",
      "opciones": ["Solo salario base fijo", "Salario base garantizado + premio por superar estándar de producción", "Solo pago por unidad producida", "Participación en utilidades anual"],
      "respuestaCorrecta": 1,
      "explicacion": "El Plan Gantt combina un salario base (garantía de ingreso) con un incentivo/premio cuando el trabajador supera el estándar de producción fijado, alineando productividad con ingreso."
    },
    {
      "id": "bas-cost-u3-q12",
      "pregunta": "¿Qué documento se usa para asignar horas de trabajo a cada orden de producción específica?",
      "opciones": ["Tarjeta de Tiempo (reloj)", "Boleta de Trabajo (parte de producción)", "Factura de venta", "Orden de compra"],
      "respuestaCorrecta": 1,
      "explicacion": "La Tarjeta de Tiempo controla asistencia total (entrada/salida). La Boleta de Trabajo asigna esas horas a órdenes específicas, permitiendo separar MOD (horas a órdenes) de MOI (horas indirectas)."
    }
  ]
};