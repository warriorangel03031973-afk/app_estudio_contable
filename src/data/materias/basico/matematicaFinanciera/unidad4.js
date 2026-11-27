export const unidad4 = {
  id: "bas-matfin-u4",
  numero: 4,
  titulo: "Tablas de Amortización en Córdobas y Dólares (Cuota Nivelada vs. Saldos Insolutos)",
  subtitulo: "Sistema Francés (cuota fija), Sistema Alemán (amortización fija) y Sistema Americano (interés solo + balón final) con tratamiento contable y fiscal en Nicaragua",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Concepto de Amortización y Tipos de Cuotas:\nLa amortización es el proceso de extinguir una deuda mediante pagos periódicos que incluyen capital e interés. En Nicaragua, los tres sistemas principales son:\n• Sistema Francés (Cuota Nivelada): La cuota total (R) es constante en todos los períodos. Al inicio, la mayor parte es interés; al final, la mayor parte es capital. Es el estándar en préstamos hipotecarios, vehiculares y de consumo (Banpro, Lafise, BAC). Fórmula: R = C × [i / (1 - (1 + i)^(-n))].\n• Sistema Alemán (Amortización Fija de Capital): Se amortiza la misma cantidad de capital en cada período (C / n). El interés decrece linealmente, por lo que la cuota total (R) es decreciente. Usado en algunos créditos corporativos y de maquinaria.\n• Sistema Americano (Interés Solo + Balón Final): Se pagan solo intereses durante la vida del préstamo y el capital completo al vencimiento (cuota 'balón'). Común en bonos corporativos, financiamiento de proyectos y emisiones de valores."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Regulación BCN y SIBOIF: Tablas de Amortización y TCEA",
      contenido: "• Circular BCN: Las instituciones financieras deben entregar al deudor la tabla de amortización completa antes de la firma, mostrando desglose: Capital Amortizado, Interés Devengado, Saldo Insoluto y Cuota Total.\n• TCEA (Tasa de Costo Efectivo Anual): Debe incluir comisiones de apertura, seguros obligatorios, gastos notariales y cualquier cargo financiero, expresada como TEA equivalente. El cliente debe poder comparar TCEA entre bancos.\n• Retención IR (Ley 822 Art. 39): El interés pagado por el deudor es deducible; el banco retiene 15% IR sobre el rendimiento si el deudor es persona natural, o emite certificado de retención para personas jurídicas."
    },
    {
      tipo: "parrafo",
      contenido: "2. Tablas de Amortización en Moneda Extranjera (USD) y Riesgo Cambiario:\nEn Nicaragua es frecuente contratar préstamos en Dólares USA (USD) con pagos en Córdobas (C$) al tipo de cambio oficial BCN del día del pago. Esto genera:\n• Diferencial Cambiario Activo/Pasivo: Si la tasa de cambio sube (depreciación del C$), el deudor paga más C$ por la misma cuota USD, generando pérdida cambiaria (Gasto RIF 61311). Si baja, genera ganancia (Ingreso RIF 41211).\n• Cobertura Natural (Natural Hedge): Empresas exportadoras con ingresos en USD prefieren deuda en USD para igualar flujos de caja.\n• Contabilización: El pasivo se registra en USD (cuenta 21311/22111 en moneda extranjera) y se reexpresa mensualmente a C$ al tipo BCN oficial. La diferencia va a RIF (Resultado Integral de Financiamiento)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Elección del Sistema de Amortización según Perfil de Caja",
      contenido: "• Cuota Nivelada (Francés): Ideal para flujos estables y predecibles (nómina, suscripciones). Facilita presupuesto mensual.\n• Amortización Fija (Alemán): Ideal para empresas con caja decreciente esperada o que quieren reducir deuda rápido al inicio.\n• Interés Solo (Americano): Solo para proyectos con flujos futuros ciertos (venta de inmueble, cosecha, refinanciamiento). Riesgo alto si no hay liquidez al final."
    },
    {
      tipo: "parrafo",
      contenido: "3. Construcción de Tabla de Amortización (Sistema Francés) - Ejemplo Paso a Paso:\nPara un préstamo de C$ 1,000,000 al 12% anual capitalizable mensualmente (i = 1% mensual) a 12 meses:\n1) Cuota R = 1,000,000 × [0.01 / (1 - 1.01^(-12))] = C$ 88,848.79.\n2) Período 1: Interés = 1,000,000 × 1% = C$ 10,000.00; Capital = 88,848.79 - 10,000 = C$ 78,848.79; Saldo = 921,151.21.\n3) Período 2: Interés = 921,151.21 × 1% = C$ 9,211.51; Capital = 79,637.28; Saldo = 841,513.93.\n... así hasta período 12 donde Saldo = 0.\nTotal pagado = 88,848.79 × 12 = C$ 1,066,185.48; Interés total = C$ 66,185.48."
    },
    {
      tipo: "parrafo",
      contenido: "4. Tratamiento Contable y Fiscal de la Tabla:\n• Devengo mensual: Debe 61311 Intereses Bancarios / Haber 21311 Préstamo CP (porción interés).\n• Pago cuota: Debe 21311 Préstamo CP (porción capital + interés) / Haber 11131 Bancos.\n• Reclasificación: Al inicio de cada año, la porción de capital a pagar en los próximos 12 meses se reclasifica de Largo Plazo (22111) a Corto Plazo (21311).\n• Conciliación: Al cierre mensual, el saldo contable del préstamo debe igualar el 'Saldo Insoluto' de la tabla del banco. Diferencias indican errores de devengo, comisiones no registradas o tipo de cambio incorrecto en préstamos USD."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Tabla de Amortización Sistema Francés - Préstamo Hipotecario en C$",
      enunciado: "Construcciones del Pacífico S.A. obtiene un préstamo hipotecario de C$ 2,400,000.00 a 15 años (180 meses) al 11% anual capitalizable mensualmente (0.9167% mensual). Construya la tabla para los primeros 3 meses y registre el devengo y pago del mes 1.",
      explicacion: "1. Tasa mensual i = 11% / 12 = 0.9166667% = 0.009166667. n = 180 meses.\n2. Cuota R = 2,400,000 × [0.009166667 / (1 - 1.009166667^(-180))] = C$ 27,326.84.\n3. Mes 1: Interés = 2,400,000 × 0.009166667 = C$ 22,000.00; Capital = 27,326.84 - 22,000 = C$ 5,326.84; Saldo = 2,394,673.16.\n4. Mes 2: Interés = 2,394,673.16 × 0.009166667 = C$ 21,951.18; Capital = 5,375.66; Saldo = 2,389,297.50.\n5. Mes 3: Interés = 2,389,297.50 × 0.009166667 = C$ 21,902.40; Capital = 5,424.44; Saldo = 2,383,873.06.\nTotal intereses primer año ≈ C$ 258,000; Capital amortizado ≈ C$ 70,000.\n\nAsiento de pago de la cuota 1 (devengo interés + amortización capital + pago):\nDebe: 61311 Intereses Bancarios (22,000.00)\nDebe: 21311 Préstamos Bancarios CP - Capital (5,326.84)\nHaber: 11131 Bancos C$ (27,326.84)",
      asiento: [
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 22000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente - Capital)", debe: 5326.84, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 27326.84 }
      ],
      cuentasT: [
        { cuenta: "61311 Interés Mes 1", debe: ["22,000.00"], haber: [], saldo: "Deudor: C$ 22,000.00" },
        { cuenta: "21311 Préstamo CP (Capital)", debe: ["5,326.84"], haber: [], saldo: "Deudor: C$ 5,326.84 (amortización)" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["27,326.84"], saldo: "Acreedor: C$ 27,326.84 (pago total)" }
      ]
    },
    {
      titulo: "Caso 2: Préstamo en USD con pago en C$ y diferencial cambiario (Sistema Francés)",
      enunciado: "Exportadora Café Nicaragüense S.A. toma un préstamo de US$ 50,000.00 a 3 años (36 meses) al 8% anual capitalizable mensualmente, con pagos en Córdobas al tipo de cambio BCN del día de pago. Tipo BCN inicial: C$ 36.50/US$. Cuota mensual en USD: US$ 1,566.88. Mes 1: Tipo BCN C$ 36.60. Mes 2: Tipo BCN C$ 36.80. Calcule pagos en C$, diferencial cambiario y registre mes 1.",
      explicacion: "1. Cuota USD = 50,000 × [0.08/12 / (1 - (1+0.08/12)^(-36))] = US$ 1,566.88.\n2. Mes 1: Pago C$ = 1,566.88 × 36.60 = C$ 57,347.81.\n   Interés USD = 50,000 × 0.0066667 = US$ 333.33; Interés C$ = 333.33 × 36.60 = C$ 12,200.00.\n   Capital USD = 1,566.88 - 333.33 = US$ 1,233.55; Capital C$ = 1,233.55 × 36.60 = C$ 45,147.81.\n3. Diferencial cambiario mes 1: No hay (es el primer pago al tipo del día).\n4. Mes 2: Tipo BCN 36.80. Pago C$ = 1,566.88 × 36.80 = C$ 57,661.18.\n   Diferencial vs. tipo anterior (36.60): +0.20 × 1,566.88 = +C$ 313.38 (Pérdida cambiaria por depreciación C$).\n5. Se registra gasto RIF por la diferencia.\n\nAsiento de pago de la cuota 1 (interés + capital en C$ al tipo de cambio del día):\nDebe: 61311 Intereses Bancarios (12,200.00)\nDebe: 21311 Préstamos Bancarios CP - Capital (45,147.81)\nHaber: 11131 Bancos C$ (57,347.81)",
      asiento: [
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 12200.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente - Capital)", debe: 45147.81, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 57347.81 }
      ],
      cuentasT: [
        { cuenta: "61311 Interés Mes 1 (C$)", debe: ["12,200.00"], haber: [], saldo: "Deudor: C$ 12,200.00" },
        { cuenta: "21311 Préstamo CP (Capital C$)", debe: ["45,147.81"], haber: [], saldo: "Deudor: C$ 45,147.81 (amortización)" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["57,347.81"], saldo: "Acreedor: C$ 57,347.81 (pago)" }
      ]
    },
    {
      titulo: "Caso 3: Sistema Alemán (Amortización Fija de Capital) - Crédito de Maquinaria",
      enunciado: "Una agroindustria financia C$ 3,000,000.00 en maquinaria a 5 años (60 meses) al 10% anual capitalizable mensualmente, bajo Sistema Alemán: amortización fija de capital C$ 50,000.00/mes + interés decreciente sobre saldo. Construya primeros 3 meses y compare cuota total vs. Sistema Francés.",
      explicacion: "1. Amortización capital fija = 3,000,000 / 60 = C$ 50,000.00/mes.\n2. Tasa mensual i = 10% / 12 = 0.83333%.\nMes 1: Interés = 3,000,000 × 0.0083333 = C$ 25,000.00; Cuota = 50,000 + 25,000 = C$ 75,000.00; Saldo = 2,950,000.\nMes 2: Interés = 2,950,000 × 0.0083333 = C$ 24,583.33; Cuota = 74,583.33; Saldo = 2,900,000.\nMes 3: Interés = 2,900,000 × 0.0083333 = C$ 24,166.67; Cuota = 74,166.67; Saldo = 2,850,000.\nTotal interés 5 años (Alemán) = C$ 762,500. Sistema Francés (R = C$ 63,741.33) total = C$ 824,480. Ahorro en Alemán = C$ 61,980 (paga más capital al inicio).\n\nAsiento de pago de la cuota 1 (interés + amortización fija capital):\nDebe: 61311 Intereses Bancarios (25,000.00)\nDebe: 21311 Préstamos Bancarios CP - Capital (50,000.00)\nHaber: 11131 Bancos C$ (75,000.00)",
      asiento: [
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 25000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente - Capital)", debe: 50000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 75000.00 }
      ],
      cuentasT: [
        { cuenta: "61311 Interés Mes 1", debe: ["25,000.00"], haber: [], saldo: "Deudor: C$ 25,000.00" },
        { cuenta: "21311 Préstamo CP (Capital)", debe: ["50,000.00"], haber: [], saldo: "Deudor: C$ 50,000.00 (amortización fija)" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["75,000.00"], saldo: "Acreedor: C$ 75,000.00 (cuota total)" }
      ]
    },
    {
      titulo: "Caso 4: Sistema Americano (Interés Solo + Balón Final) - Bono Corporativo",
      enunciado: "Una corporación emite bonos por US$ 200,000.00 a 4 años al 9% anual, pagando cupones semestrales de interés solo y devolviendo el principal al vencimiento. Cuota semestral interés = 200,000 × 4.5% = US$ 9,000.00. Al vencimiento (período 8) paga US$ 209,000.00 (9,000 interés + 200,000 principal). Registre únicamente el pago final del período 8 (vencimiento): principal + interés.",
      explicacion: "1. Tasa semestral = 9% / 2 = 4.5%. Cupones: 8 períodos.\n2. Períodos 1-7: Solo interés US$ 9,000.00. Pasivo mantiene valor nominal US$ 200,000.00.\n3. Período 8 (vencimiento): Interés US$ 9,000 + Principal US$ 200,000 = US$ 209,000.\n4. Total interés pagado = 8 × 9,000 = US$ 72,000. Costo efectivo mayor que sistemas amortizables.\n5. Contabilidad: Interés devengado semestralmente (61311 / 22111). Pago cupón (22111 / 11131). Al vencimiento: Principal + interés.\n\nAsiento de pago del cupón final (período 8 - vencimiento): Principal + Interés:\nDebe: 22111 Préstamos Bancarios LP - Principal (200,000.00)\nDebe: 61311 Intereses Bancarios (9,000.00)\nHaber: 11131 Bancos (209,000.00)",
      asiento: [
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo (Principal)", debe: 200000.00, haber: 0 },
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 9000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 209000.00 }
      ],
      cuentasT: [
        { cuenta: "22111 Pasivo LP (Pago Principal)", debe: ["200,000.00"], haber: [], saldo: "Saldado: 0.00" },
        { cuenta: "61311 Interés Cupón 8", debe: ["9,000.00"], haber: [], saldo: "Deudor: US$ 9,000.00" },
        { cuenta: "11131 Bancos (Pago Final)", debe: [], haber: ["209,000.00"], saldo: "Acreedor: US$ 209,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Refinanciamiento de deuda: De Sistema Americano a Sistema Francés",
      enunciado: "Una empresa tiene un bono corporativo (Sistema Americano) de C$ 5,000,000.00 al 12% anual con 2 años restantes (paga C$ 600,000/año interés + C$ 5,000,000 balón final). Decide refinanciarlo con un préstamo bancario a 2 años en Sistema Francés al 11% anual. Calcule la nueva cuota mensual, compare flujo de caja anual y registre la novación (cancelación bono anterior + reconocimiento nuevo préstamo + pago comisión).",
      explicacion: "1. Situación actual (Americano): Año 1: C$ 600,000 interés; Año 2: C$ 5,600,000 (600k interés + 5M principal). Flujo muy concentrado al final.\n2. Nuevo préstamo (Francés): C$ 5,000,000 al 11% anual (i = 0.91667% mensual), 24 meses.\n   R = 5,000,000 × [0.0091667 / (1 - 1.0091667^(-24))] = C$ 232,286.72/mes.\n   Flujo anual = 232,286.72 × 12 = C$ 2,787,440.64 (mucho más suave).\n3. Interés total Francés = (232,286.72 × 24) - 5,000,000 = C$ 574,881.28 vs. Americano C$ 1,200,000. Ahorro C$ 625,118.\n4. Novación: Se cancela bono anterior (22111) y se reconoce nuevo préstamo (21311). Se paga comisión C$ 50,000.\n\nAsiento de novación (cancelación bono anterior + reconocimiento nuevo préstamo + pago comisión):\nDebe: 22111 Préstamos Bancarios LP (Cancelación bono anterior) = 5,000,000.00\nHaber: 21311 Préstamos Bancarios CP (Nuevo préstamo) = 5,000,000.00\nDebe: 61311 Intereses Bancarios y Comisiones = 50,000.00\nHaber: 11131 Bancos C$ = 50,000.00",
      asiento: [
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo (Cancelación bono anterior)", debe: 5000000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Nuevo préstamo)", debe: 0, haber: 5000000.00 },
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria (Comisiones)", debe: 50000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 50000.00 }
      ],
      cuentasT: [
        { cuenta: "22111 Bono Americano (Cancelado)", debe: ["5,000,000.00"], haber: [], saldo: "Saldado: 0.00" },
        { cuenta: "21311 Nuevo Préstamo Francés (Reconocido)", debe: [], haber: ["5,000,000.00"], saldo: "Acreedor: C$ 5,000,000.00" },
        { cuenta: "61311 Comisiones Refinanciamiento", debe: ["50,000.00"], haber: [], saldo: "Deudor: C$ 50,000.00 (gasto)" },
        { cuenta: "11131 Bancos C$ (Pago Comisión)", debe: [], haber: ["50,000.00"], saldo: "Acreedor: C$ 50,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-matfin-u4-q1",
      pregunta: "En el Sistema Francés de amortización (cuota nivelada), ¿qué ocurre con la composición de la cuota a lo largo del tiempo?",
      opciones: [
        "El interés aumenta y el capital disminuye",
        "La cuota total disminuye mes a mes",
        "Al inicio predomina el interés; al final predomina el capital",
        "El capital amortizado es constante cada mes"
      ],
      respuestaCorrecta: 2,
      explicacion: "En el Sistema Francés, la cuota es fija. Al inicio el saldo es alto y genera más interés; al final el saldo es bajo y casi todo va a capital."
    },
    {
      id: "bas-matfin-u4-q2",
      pregunta: "¿Cuál es la característica principal del Sistema Alemán (amortización fija de capital)?",
      opciones: [
        "La cuota total es constante",
        "Se amortiza la misma cantidad de capital en cada período",
        "Solo se pagan intereses hasta el vencimiento",
        "La tasa de interés cambia cada mes"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el Sistema Alemán, la amortización de capital es constante (C/n). El interés decrece y la cuota total es decreciente."
    },
    {
      id: "bas-matfin-u4-q3",
      pregunta: "En un préstamo bajo Sistema Americano, ¿qué se paga en el último período?",
      opciones: [
        "Solo la cuota de interés habitual",
        "El capital total (balón) más el interés del último período",
        "Nada, la deuda se cancela automáticamente",
        "El doble de la cuota habitual"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el Sistema Americano se pagan solo intereses durante la vida del préstamo y al vencimiento se paga el principal completo (balón) más el interés final."
    },
    {
      id: "bas-matfin-u4-q4",
      pregunta: "Un préstamo de C$ 1,000,000.00 a 12% anual capitalizable mensualmente a 12 meses bajo Sistema Francés. ¿Cuál es la cuota mensual aproximada?",
      opciones: ["C$ 83,333.00", "C$ 88,849.00", "C$ 92,000.00", "C$ 100,000.00"],
      respuestaCorrecta: 1,
      explicacion: "R = 1,000,000 × [0.01 / (1 - 1.01^(-12))] = C$ 88,848.79."
    },
    {
      id: "bas-matfin-u4-q5",
      pregunta: "En una tabla de amortización en Dólares (USD) con pagos en Córdobas (C$) al tipo de cambio BCN del día, si el C$ se deprecia (tipo sube), ¿qué ocurre con el pago en C$?",
      opciones: [
        "El pago en C$ disminuye",
        "El pago en C$ aumenta (genera pérdida cambiaria)",
        "El pago en C$ no cambia",
        "El banco asume la diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si el tipo de cambio sube (más C$ por US$), la misma cuota USD requiere más Córdobas, generando pérdida cambiaria para el deudor."
    },
    {
      id: "bas-matfin-u4-q6",
      pregunta: "¿Qué cuenta contable registra el diferencial cambiario por depreciación del C$ en un préstamo USD pagado en C$?",
      opciones: [
        "41111 - Ventas Netas",
        "61311 - Intereses Bancarios y Pérdida Cambiaria",
        "21311 - Préstamos Bancarios CP",
        "11131 - Bancos"
      ],
      respuestaCorrecta: 1,
      explicacion: "La pérdida cambiaria por depreciación de la moneda local frente a la deuda en moneda extranjera se registra en el Resultado Integral de Financiamiento (RIF) como gasto en 61311."
    },
    {
      id: "bas-matfin-u4-q7",
      pregunta: "En el Sistema Francés, si la tasa de interés aumenta, ¿qué sucede con la cuota mensual?",
      opciones: [
        "Disminuye",
        "Aumenta",
        "No cambia",
        "Se vuelve negativa"
      ],
      respuestaCorrecta: 1,
      explicacion: "La cuota R = C × [i / (1 - (1+i)^(-n))] es directamente proporcional a la tasa i."
    },
    {
      id: "bas-matfin-u4-q8",
      pregunta: "¿Qué sistema de amortización resulta en menor interés total pagado para un mismo préstamo (capital, tasa, plazo)?",
      opciones: [
        "Sistema Francés",
        "Sistema Alemán",
        "Sistema Americano",
        "Todos iguales"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Sistema Alemán amortiza más capital al inicio (cuotas fijas de capital), reduciendo el saldo sobre el que se calculan intereses futuros. Por tanto, el interés total es menor."
    },
    {
      id: "bas-matfin-u4-q9",
      pregunta: "Al refinanciar un bono bajo Sistema Americano (interés solo + balón) a un préstamo bancario Sistema Francés, ¿qué mejora típicamente en el flujo de caja?",
      opciones: [
        "El flujo se concentra más al final",
        "El flujo se suaviza con cuotas mensuales constantes y menores picos",
        "El flujo se vuelve impredecible",
        "Se elimina el pago de intereses"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Sistema Francés distribuye capital e interés en cuotas iguales mensuales, evitando el pago 'balón' final masivo del Sistema Americano."
    },
    {
      id: "bas-matfin-u4-q10",
      pregunta: "En la contabilización mensual de un préstamo Sistema Francés, ¿qué asiento registra el devengo del interés?",
      opciones: [
        "Debe 11131 Bancos / Haber 61311 Intereses",
        "Debe 61311 Intereses / Haber 21311 Préstamo CP",
        "Debe 21311 Préstamo CP / Haber 61311 Intereses",
        "Debe 61311 Intereses / Haber 11131 Bancos"
      ],
      respuestaCorrecta: 1,
      explicacion: "El devengo mensual: Debe 61311 Gasto Interés / Haber 21311 Préstamo CP (acreedor por interés devengado). Al pagar: Debe 21311 / Haber 11131."
    },
    {
      id: "bas-matfin-u4-q11",
      pregunta: "¿Qué exige la normativa BCN/SIBOIF que las instituciones financieras entreguen al deudor ANTES de firmar un préstamo?",
      opciones: [
        "Solo el contrato firmado",
        "La tabla de amortización completa con desglose de capital, interés, saldo y cuota",
        "Un certificado de solvencia",
        "El estado de resultados del banco"
      ],
      respuestaCorrecta: 1,
      explicacion: "La transparencia exige entregar la tabla completa para que el cliente conozca exactamente cuánto pagará, desglosado por componente."
    },
    {
      id: "bas-matfin-u4-q12",
      pregunta: "Para una empresa exportadora con ingresos en USD, ¿qué tipo de deuda genera 'cobertura natural' (natural hedge)?",
      opciones: [
        "Deuda en Córdobas",
        "Deuda en Dólares (USD)",
        "Deuda en Euros",
        "Deuda en Unidades de Valor Real (UVR)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si los ingresos son en USD y la deuda también es en USD, las fluctuaciones del tipo de cambio afectan igual a ambos lados, reduciendo el riesgo neto."
    }
  ]
};