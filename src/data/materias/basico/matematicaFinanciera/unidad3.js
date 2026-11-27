// src/data/materias/basico/matematicaFinanciera/unidad3.js
// Nivel Básico - Matemática Financiera: Unidad 3 – Anualidades Vencidas, Anticipadas, Diferidas y Perpetuidades

export const unidad3 = {
  id: "bas-matfin-u3",
  numero: 3,
  titulo: "Anualidades Vencidas, Anticipadas, Diferidas y Perpetuidades",
  subtitulo: "Series uniformes de pagos, valor presente y valor futuro de anualidades, cálculo de rentas, fondos de ahorro y aplicación contable en Nicaragua (C$)",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto y Clasificación de las Anualidades:\nUna Anualidad (o Renta) es una sucesión de pagos, depósitos o retiros generalmente iguales (R), realizados a intervalos iguales de tiempo (mensual, trimestral, anual) con una tasa de interés compuesta constante.\n\nClasificación principal:\n• Según el momento del pago: Vencidas u Ordinarias (al final de cada período, ej. cuotas de préstamos bancarios) vs. Anticipadas (al inicio de cada período, ej. alquileres de bodegas u oficinas, primas de seguros).\n• Según el inicio de los pagos: Inmediatas (comienzan en el primer período) vs. Diferidas (tienen un período de gracia k antes del primer pago).\n• Según su duración: Ciertas (número fijo de pagos n) vs. Perpetuidades (pagos infinitos, ej. fondos patrimoniales o acciones preferentes)."
    },
    {
      tipo: "parrafo",
      texto: "2. Fórmulas de Anualidades Vencidas (Ordinarias):\n• Valor Futuro (Monto acumulado): VF = R × [((1 + i)^n - 1) / i]\n• Valor Presente (Capital equivalente hoy): VP = R × [(1 - (1 + i)^(-n)) / i]\n• Cálculo de la Renta (Cuota) dado el VP: R = VP × [i / (1 - (1 + i)^(-n))]\n• Cálculo de la Renta (Depósito) dado el VF: R = VF × [i / ((1 + i)^n - 1)]\nNota: La tasa i y el número de períodos n deben coincidir con la periodicidad de la renta R."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Anualidades en Arrendamientos y Beneficios en Nicaragua (NIIF 16 / NIIF PYMES)",
      texto: "• Arrendamientos Financieros (NIIF PYMES Secc. 20 / NIIF 16): Al firmar un contrato de leasing de maquinaria o vehículos con cuotas periódicas iguales, la empresa debe reconocer un Activo por Derecho de Uso (12311) y un Pasivo por Arrendamiento (22311) al Valor Presente de las cuotas futuras (anualidad).\n• Alquileres Operativos Anticipados: Los cánones pagados por adelantado generan un activo diferido o gasto mensual deducible ante la DGI (Art. 39 LCT) con retención en la fuente del 10% o 2% según corresponda.",
      citas: ["NIIF-SEC20", "LCT-ART39"]
    },
    {
      tipo: "parrafo",
      texto: "3. Anualidades Anticipadas, Diferidas y Perpetuidades:\n• Anualidades Anticipadas: Como cada pago se realiza un período antes que en una anualidad vencida, tanto el VP como el VF se multiplican por (1 + i):\n  VF_ant = VF_venc × (1 + i)\n  VP_ant = VP_venc × (1 + i)\n• Anualidades Diferidas: Si el primer pago vencido ocurre después de k períodos de gracia, primero se calcula el VP al inicio del período de pagos y luego se descuenta k períodos hasta hoy:\n  VP_dif = R × [(1 - (1 + i)^(-n)) / i] × (1 + i)^(-k)\n• Perpetuidades: Cuando n tiende a infinito, el término (1 + i)^(-n) tiende a cero, simplificándose a:\n  VP_perp = R / i"
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Diferencia práctica entre cuota vencida y anticipada",
      texto: "En Nicaragua, las cuotas de préstamos bancarios son vencidas (se pagan 30 días después del desembolso), mientras que los contratos de alquiler de locales comerciales, bodegas y pólizas de seguro suelen ser anticipados (se pagan el día 1 de cada mes o año).",
      citas: []
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Fondo de ahorro empresarial mediante anualidad vencida (Valor Futuro)",
      enunciado: "Para adquirir una nueva máquina empacadora dentro de 6 meses, una empresa deposita al final de cada mes C$ 25,000.00 en una cuenta de reserva que rinde 12% anual capitalizable mensualmente (1% mensual). Calcule el monto acumulado al mes 6 y registre el primer depósito.",
      explicacion: "1. Tasa mensual i = 12% / 12 = 1% = 0.01; n = 6 meses.\n2. VF = 25,000 × [((1.01)^6 - 1) / 0.01] = 25,000 × 6.152015 = C$ 153,800.38.\n3. Intereses totales ganados en los 6 meses: 153,800.38 - (25,000 × 6) = C$ 3,800.38.\nRegistro del depósito mensual en fondo de uso restringido (11211).",
      asiento: [
        { cuenta: "11211 - Fondos de Uso Restringido (Garantías Bancarias y Licitaciones)", debe: 25000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 25000.00 }
      ],
      cuentasT: [
        { cuenta: "11211 Fondo Reserva", debe: ["25,000.00"], haber: [], saldo: "Deudor: C$ 25,000.00" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["25,000.00"], saldo: "Acreedor: C$ 25,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Valor presente de un contrato de arrendamiento financiero (NIIF 16)",
      enunciado: "Una empresa firma un arrendamiento financiero de equipo de cómputo y oficina por 3 años con cuotas anuales vencidas de C$ 40,000.00 a una tasa implícita del 10% efectivo anual. Calcule el Valor Presente del arrendamiento y registre el reconocimiento inicial.",
      explicacion: "1. VP = 40,000 × [(1 - (1.10)^(-3)) / 0.10] = 40,000 × 2.486852 = C$ 99,474.08.\n2. Según NIIF 16 / NIIF PYMES Secc. 20, se reconoce el Activo por Derecho de Uso (12311) contra el Pasivo por Arrendamiento (22311) por C$ 99,474.08.",
      asiento: [
        { cuenta: "12311 - Activos por Derecho de Uso (Arrendamientos NIIF 16)", debe: 99474.08, haber: 0 },
        { cuenta: "22311 - Pasivos por Arrendamiento Financiero Largo Plazo (NIIF 16)", debe: 0, haber: 99474.08 }
      ],
      cuentasT: [
        { cuenta: "12311 Derecho de Uso", debe: ["99,474.08"], haber: [], saldo: "Deudor: C$ 99,474.08" },
        { cuenta: "22311 Pasivo Arrend.", debe: [], haber: ["99,474.08"], saldo: "Acreedor: C$ 99,474.08" }
      ]
    },
    {
      titulo: "Caso 3: Alquiler anticipado anual de bodega (Anualidad Anticipada)",
      enunciado: "Una distribuidora alquila una bodega pagando C$ 18,000.00 al inicio de cada mes. Si desea liquidar hoy por adelantado los próximos 4 meses con un descuento equivalente al 12% anual (1% mensual), calcule el valor presente anticipado y registre el pago.",
      explicacion: "1. VP_ant = R × [(1 - (1.01)^(-4)) / 0.01] × (1.01) = 18,000 × 3.901966 × 1.01 = C$ 70,937.72.\n2. Ahorro frente a pagar C$ 72,000.00 sin descuento: C$ 1,062.28.\nSe registra como pago anticipado en 11611 (o gastos diferidos).",
      asiento: [
        { cuenta: "11611 - Seguros Pagados por Anticipado", debe: 70937.72, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 70937.72 }
      ],
      cuentasT: [
        { cuenta: "11611 Pagos Anticipados", debe: ["70,937.72"], haber: [], saldo: "Deudor: C$ 70,937.72" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["70,937.72"], saldo: "Acreedor: C$ 70,937.72" }
      ]
    },
    {
      titulo: "Caso 4: Compra de maquinaria con período de gracia (Anualidad Diferida)",
      enunciado: "Se adquiere maquinaria industrial mediante 4 cuotas anuales vencidas de C$ 60,000.00, pero el proveedor otorga 2 años completos de gracia (el primer pago se hará al final del año 3), con una tasa del 12% anual. Calcule el valor presente hoy y registre la compra.",
      explicacion: "1. VP al final del año 2 (k = 2): 60,000 × [(1 - (1.12)^(-4)) / 0.12] = 60,000 × 3.037349 = C$ 182,240.96.\n2. Descuento por los 2 años de gracia hasta hoy: VP_0 = 182,240.96 / (1.12)^2 = C$ 145,281.38.\nSe registra la maquinaria en PPE (12121) contra deuda a largo plazo (22111).",
      asiento: [
        { cuenta: "12121 - Edificios e Instalaciones Fabriles y Comerciales", debe: 145281.38, haber: 0 },
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo", debe: 0, haber: 145281.38 }
      ],
      cuentasT: [
        { cuenta: "12121 Instalaciones Fabriles", debe: ["145,281.38"], haber: [], saldo: "Deudor: C$ 145,281.38" },
        { cuenta: "22111 Pasivo LP", debe: [], haber: ["145,281.38"], saldo: "Acreedor: C$ 145,281.38" }
      ]
    },
    {
      titulo: "Caso 5: Fondo patrimonial perpetuo para becas técnicas (Perpetuidad)",
      enunciado: "Una empresa desea constituir un fondo perpetuo bancario que genere C$ 15,000.00 mensuales de forma indefinida para becas de capacitación técnica, sabiendo que el banco ofrece un 9% anual capitalizable mensualmente (0.75% mensual). Calcule el capital necesario hoy y registre la transferencia.",
      explicacion: "1. Tasa mensual i = 9% / 12 = 0.75% = 0.0075.\n2. Valor Presente de la perpetuidad: VP = R / i = 15,000 / 0.0075 = C$ 2,000,000.00.\nCon C$ 2,000,000.00 depositados al 0.75% mensual se generan exactamente C$ 15,000.00 mensuales a perpetuidad sin tocar el capital.",
      asiento: [
        { cuenta: "11211 - Fondos de Uso Restringido (Garantías Bancarias y Licitaciones)", debe: 2000000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 2000000.00 }
      ],
      cuentasT: [
        { cuenta: "11211 Fondo Perpetuo", debe: ["2,000,000.00"], haber: [], saldo: "Deudor: C$ 2,000,000.00" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["2,000,000.00"], saldo: "Acreedor: C$ 2,000,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-matfin-u3-q1",
      pregunta: "¿Cuál es la diferencia entre una anualidad vencida y una anualidad anticipada?",
      opciones: [
        "La vencida tiene tasa fija y la anticipada variable",
        "En la vencida los pagos se hacen al final de cada período; en la anticipada, al inicio",
        "La anticipada solo dura un año",
        "La vencida no usa interés compuesto"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las anualidades ordinarias o vencidas ocurren al cierre del período; las anticipadas, al comienzo."
    },
    {
      id: "bas-matfin-u3-q2",
      pregunta: "¿Qué factor convierte el Valor Presente de una anualidad vencida en una anualidad anticipada?",
      opciones: ["Dividir entre (1 + i)", "Multiplicar por (1 + i)", "Restar i", "Elevar al cuadrado"],
      respuestaCorrecta: 1,
      explicacion: "Cada pago anticipado ocurre un período antes, por lo que su valor presente y futuro son (1 + i) veces los de la anualidad vencida."
    },
    {
      id: "bas-matfin-u3-q3",
      pregunta: "¿Qué es una anualidad diferida?",
      opciones: [
        "Una serie de pagos cuyo primer flujo ocurre después de un período de gracia",
        "Una deuda que nunca se paga",
        "Un pago único al contado",
        "Una renta con tasa cero"
      ],
      respuestaCorrecta: 0,
      explicacion: "Las anualidades diferidas presentan k períodos de gracia antes de comenzar la serie de pagos."
    },
    {
      id: "bas-matfin-u3-q4",
      pregunta: "¿Cuál es la fórmula del Valor Presente de una perpetuidad vencida?",
      opciones: ["VP = R × i", "VP = R / i", "VP = R × (1 + i)", "VP = R / (1 + i)"],
      respuestaCorrecta: 1,
      explicacion: "Cuando n tiende a infinito, el valor presente de una renta perpetua es simplemente VP = R / i."
    },
    {
      id: "bas-matfin-u3-q5",
      pregunta: "Si se requiere una renta mensual perpetua de C$ 10,000.00 al 1% mensual, ¿qué capital debe invertirse hoy?",
      opciones: ["C$ 100,000.00", "C$ 500,000.00", "C$ 1,000,000.00", "C$ 10,000,000.00"],
      respuestaCorrecta: 2,
      explicacion: "VP = 10,000 / 0.01 = C$ 1,000,000.00."
    },
    {
      id: "bas-matfin-u3-q6",
      pregunta: "Bajo NIIF 16 / NIIF PYMES Sección 20, ¿cómo se valúa inicialmente el Pasivo por Arrendamiento Financiero?",
      opciones: [
        "Por la suma aritmética de todas las cuotas sin descontar",
        "Por el Valor Presente de los pagos futuros por arrendamiento",
        "Por el valor de desecho del activo",
        "Por el 15% del valor del contrato"
      ],
      respuestaCorrecta: 1,
      explicacion: "El pasivo por arrendamiento se mide inicialmente al valor presente de las cuotas futuras descontadas a la tasa implícita o incremental."
    },
    {
      id: "bas-matfin-u3-q7",
      pregunta: "¿Qué ejemplo cotidiano en Nicaragua corresponde típicamente a una anualidad anticipada?",
      opciones: [
        "El pago de cuotas mensuales de un préstamo hipotecario",
        "El pago mensual de alquiler de un local comercial el día 1 de cada mes",
        "El cobro de aguinaldo en diciembre",
        "La liquidación de prestaciones al renunciar"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los alquileres comerciales se pactan pagaderos por adelantado al inicio de cada mes."
    },
    {
      id: "bas-matfin-u3-q8",
      pregunta: "Si se depositan C$ 10,000.00 al final de cada año durante 3 años al 10% anual, ¿cuál es el Valor Futuro acumulado?",
      opciones: ["C$ 30,000.00", "C$ 33,100.00", "C$ 36,410.00", "C$ 31,000.00"],
      respuestaCorrecta: 1,
      explicacion: "VF = 10,000 × [((1.10)^3 - 1) / 0.10] = 10,000 × 3.31 = C$ 33,100.00."
    },
    {
      id: "bas-matfin-u3-q9",
      pregunta: "En la fórmula de anualidad, ¿qué condición debe cumplirse siempre entre R, i y n?",
      opciones: [
        "La tasa i debe ser siempre anual aunque los pagos sean mensuales",
        "La periodicidad de la tasa i y del número de períodos n debe coincidir con la frecuencia de la renta R",
        "El plazo n debe ser múltiplo de 12",
        "La renta R debe crecer 10% cada año"
      ],
      respuestaCorrecta: 1,
      explicacion: "Pagos mensuales requieren tasa efectiva mensual y número total de meses."
    },
    {
      id: "bas-matfin-u3-q10",
      pregunta: "¿Qué cuenta se debita al reconocer inicialmente un contrato de leasing bajo NIIF 16?",
      opciones: [
        "12311 - Activos por Derecho de Uso",
        "61115 - Servicios Básicos y Alquileres",
        "51111 - Costo de Ventas",
        "21211 - Proveedores Nacionales"
      ],
      respuestaCorrecta: 0,
      explicacion: "NIIF 16 exige reconocer un Activo por Derecho de Uso (12311) frente al Pasivo por Arrendamiento (22311)."
    },
    {
      id: "bas-matfin-u3-q11",
      pregunta: "¿Cuál es el Valor Presente de 2 pagos anuales vencidos de C$ 12,100.00 al 10% anual?",
      opciones: ["C$ 24,200.00", "C$ 21,000.00", "C$ 22,000.00", "C$ 20,000.00"],
      respuestaCorrecta: 1,
      explicacion: "VP = 12,100 / 1.10 + 12,100 / 1.21 = 11,000 + 10,000 = C$ 21,000.00."
    },
    {
      id: "bas-matfin-u3-q12",
      pregunta: "¿Por qué se llama 'fondo de amortización' o de reserva a una anualidad acumulada?",
      opciones: [
        "Porque acumula depósitos periódicos e intereses para alcanzar una meta futura (VF)",
        "Porque registra la depreciación de edificios",
        "Porque cancela un préstamo inmediatamente",
        "Porque es un impuesto municipal"
      ],
      respuestaCorrecta: 0,
      explicacion: "Un fondo de ahorro o amortización acumula cuotas periódicas que capitalizan intereses hasta reunir un monto futuro objetivo."
    }
  ]
};
