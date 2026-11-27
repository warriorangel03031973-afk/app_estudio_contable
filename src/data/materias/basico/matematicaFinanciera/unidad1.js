// src/data/materias/basico/matematicaFinanciera/unidad1.js
// Nivel Básico - Matemática Financiera: Unidad 1 – Interés Simple, Descuento Bancario y Ecuaciones de Valor

export const unidad1 = {
  id: "bas-matfin-u1",
  numero: 1,
  titulo: "Interés Simple, Descuento Bancario y Ecuaciones de Valor",
  subtitulo: "Valor del dinero en el tiempo, interés simple comercial y exacto, descuento bancario y racional, y ecuaciones de valor equivalente en Córdobas (C$)",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. El Valor del Dinero en el Tiempo y Concepto de Interés Simple:\nEl principio fundamental de la Matemática Financiera establece que un Córdoba (C$) recibido hoy vale más que un Córdoba recibido en el futuro, debido a su capacidad de generar rendimientos (costo de oportunidad), el riesgo crediticio y la pérdida de poder adquisitivo por inflación.\n\nEl Interés Simple (I) es el rendimiento o costo financiero que se calcula exclusivamente sobre el capital inicial o principal (C), sin que los intereses generados se acumulen al capital para producir nuevos intereses. Se utiliza en operaciones de corto plazo (menores o iguales a un año) en Nicaragua: pagarés comerciales, líneas de crédito revolventes, sobregiros, certificados a plazo corto y financiamiento de inventarios.\n\nFórmulas fundamentales:\n• Interés Simple: I = C × i × t\n• Monto o Valor Futuro: M = C + I = C × (1 + i × t)\n• Capital o Valor Presente: C = M / (1 + i × t)\nDonde C es el capital inicial, i es la tasa de interés en tanto por uno (por período) y t es el tiempo expresado en la misma unidad que la tasa."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento Fiscal de Intereses en Nicaragua (Ley 822 - LCT)",
      texto: "• Rentas de Capital Mobiliario (Art. 15 y 87 LCT): Los intereses percibidos por depósitos bancarios o préstamos otorgados en Nicaragua están sujetos a una retención definitiva del 15% sobre el rendimiento bruto (registrada en la cuenta 11731 si es acreditable o deducida directamente por la institución financiera).\n• Deducibilidad de Gastos Financieros (Art. 39 LCT): Los intereses pagados por préstamos bancarios o comerciales (cuenta 61311) son deducibles del IR anual siempre que el financiamiento esté vinculado a la generación de renta gravable y respaldado por contrato/pagaré.",
      citas: ["LCT-ART39", "LCT-ART87"]
    },
    {
      tipo: "parrafo",
      texto: "2. Interés Simple Comercial (Ordinario) vs. Interés Simple Exacto:\nCuando el plazo t se mide en días, existen dos convenciones para convertir días a años:\n• Interés Comercial u Ordinario (Año Bancario = 360 días): t = días / 360. Es el estándar aplicado por la banca comercial nicaragüense (Banpro, Lafise, BAC, Ficohsa) porque simplifica el cálculo y produce un interés ligeramente mayor.\n• Interés Exacto o Real (Año Calendario = 365 días, o 366 en bisiesto): t = días / 365. Se utiliza en operaciones gubernamentales, bonos del Estado y ciertos contratos civiles.\n\nPara contar los días exactos entre dos fechas se usa el calendario real (ej. enero 31, febrero 28/29, marzo 31, abril 30...), excluyendo el día inicial e incluyendo el día de vencimiento."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Consistencia obligatoria entre tasa (i) y tiempo (t)",
      texto: "Nunca mezcles unidades distintas en la fórmula I = C × i × t. Si la tasa es anual (ej. 18% anual), el tiempo t debe expresarse en años (ej. 90 días / 360 = 0.25 años; 6 meses / 12 = 0.50 años). Si la tasa es mensual (1.5% mensual), t debe expresarse en meses.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Descuento Comercial (Bancario) vs. Descuento Racional (Matemático):\nCuando una empresa necesita liquidez antes del vencimiento de un pagaré o letra de cambio por cobrar, puede descontarlo en un banco o financiera:\n• Descuento Bancario o Comercial (D): Se calcula sobre el Valor Nominal o Monto al vencimiento (M) usando una tasa de descuento (d):\n  D = M × d × t\n  Valor Líquido o Efectivo Recibido (VL) = M - D = M × (1 - d × t)\n  Nota: Como D se calcula sobre M (y no sobre C), la tasa de rendimiento real para el banco es superior a d.\n• Descuento Racional o Justo (Dr): Se calcula sobre el Valor Actual (C) del documento: Dr = M - M / (1 + i × t)."
    },
    {
      tipo: "parrafo",
      texto: "4. Ecuaciones de Valor Equivalente a Interés Simple:\nEn la práctica comercial nicaragüense es frecuente renegociar deudas vencidas o por vencer sustituyendo varios pagarés por un único pago o por un nuevo plan de cuotas. Una Ecuación de Valor iguala la suma de los valores de las obligaciones originales con la suma de los valores de las nuevas obligaciones, trasladando todas las cantidades a una fecha común denominada Fecha Focal (FF):\n• Si un flujo es anterior a la Fecha Focal, se capitaliza (se lleva al futuro): M = C × (1 + i × t).\n• Si un flujo es posterior a la Fecha Focal, se descuenta (se trae al presente): C = M / (1 + i × t).\nEn interés simple, el resultado varía ligeramente según la Fecha Focal elegida, por lo que en todo contrato de reestructuración debe pactarse expresamente la fecha focal."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Depósito a plazo fijo a 90 días con interés simple comercial y retención IR",
      enunciado: "Comercializadora del Norte S.A. coloca C$ 400,000.00 en un Certificado de Depósito a 90 días en moneda nacional al 8% anual simple (base 360 días). Al vencimiento, el banco acredita el capital más los intereses netos tras aplicar la retención definitiva del 15% de IR sobre rendimientos financieros.",
      explicacion: "1. Cálculo del interés bruto: I = 400,000 × 0.08 × (90 / 360) = C$ 8,000.00.\n2. Retención IR 15% (Art. 87 LCT): 8,000 × 15% = C$ 1,200.00.\n3. Interés neto acreditado en bancos: 8,000 - 1,200 = C$ 6,800.00.\n4. Total recibido al vencimiento: 400,000 + 6,800 = C$ 406,800.00.",
      asiento: [
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 406800.00, haber: 0 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron (Credito Tributario)", debe: 1200.00, haber: 0 },
        { cuenta: "11141 - Equivalentes de Efectivo (Depósitos a Plazo hasta 90 días)", debe: 0, haber: 400000.00 },
        { cuenta: "41211 - Ganancia por Diferencial Cambiario BCN y Rendimientos", debe: 0, haber: 8000.00 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos C$", debe: ["406,800.00"], haber: [], saldo: "Deudor: C$ 406,800.00" },
        { cuenta: "11731 Retenciones IR", debe: ["1,200.00"], haber: [], saldo: "Deudor: C$ 1,200.00" },
        { cuenta: "11141 Depósitos a Plazo", debe: [], haber: ["400,000.00"], saldo: "Acreedor: C$ 400,000.00" },
        { cuenta: "41211 Rendimientos Financieros", debe: [], haber: ["8,000.00"], saldo: "Acreedor: C$ 8,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Préstamo bancario de corto plazo con interés simple exacto vs. comercial",
      enunciado: "Una PyME en León obtiene un préstamo de C$ 150,000.00 a 120 días al 18% anual simple. Calcule el interés comercial (base 360) para contabilizar el pago total al vencimiento y compárelo con el interés exacto (base 365).",
      explicacion: "• Interés Comercial (360 días): I = 150,000 × 0.18 × (120 / 360) = C$ 9,000.00.\n• Interés Exacto (365 días): I = 150,000 × 0.18 × (120 / 365) = C$ 8,876.71.\n• Diferencia bancaria a favor del banco: C$ 123.29.\nAl vencimiento se cancela el principal (21311) más el gasto financiero comercial (61311) contra Bancos (11131) por C$ 159,000.00.",
      asiento: [
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente)", debe: 150000.00, haber: 0 },
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 9000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 159000.00 }
      ],
      cuentasT: [
        { cuenta: "21311 Préstamo CP", debe: ["150,000.00"], haber: [], saldo: "Saldado (cancelación)" },
        { cuenta: "61311 Gasto Intereses", debe: ["9,000.00"], haber: [], saldo: "Deudor: C$ 9,000.00" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["159,000.00"], saldo: "Acreedor: C$ 159,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Descuento bancario de un pagaré de cliente antes del vencimiento",
      enunciado: "Distribuidora Pacífico S.A. posee un pagaré por cobrar de un cliente por valor nominal de C$ 200,000.00 que vence en 60 días. Para obtener liquidez inmediata, lo descuenta hoy en el banco a una tasa de descuento comercial del 15% anual (base 360 días).",
      explicacion: "1. Descuento Bancario: D = M × d × t = 200,000 × 0.15 × (60 / 360) = C$ 5,000.00.\n2. Valor Líquido recibido en Bancos: VL = 200,000 - 5,000 = C$ 195,000.00.\n3. El descuento de C$ 5,000.00 se registra como gasto financiero (61311) y se da de baja la cuenta por cobrar al cliente (11311) si el descuento es sin recurso.",
      asiento: [
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 195000.00, haber: 0 },
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 5000.00, haber: 0 },
        { cuenta: "11311 - Clientes Nacionales (Cuentas por Cobrar Comerciales)", debe: 0, haber: 200000.00 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos C$", debe: ["195,000.00"], haber: [], saldo: "Deudor: C$ 195,000.00" },
        { cuenta: "61311 Descuento Bancario", debe: ["5,000.00"], haber: [], saldo: "Deudor: C$ 5,000.00" },
        { cuenta: "11311 Clientes Nacionales", debe: [], haber: ["200,000.00"], saldo: "Acreedor: C$ 200,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Descuento racional vs. compra al contado con descuento por pronto pago",
      enunciado: "Un proveedor local ofrece mercadería por C$ 100,000.00 (más IVA 15% = C$ 115,000.00) a crédito de 60 días, o bien con un descuento financiero por pronto pago del 3% sobre el valor neto si se cancela de contado hoy. La empresa paga hoy con cheque.",
      explicacion: "1. Descuento por pronto pago: 100,000 × 3% = C$ 3,000.00.\n2. Costo neto del inventario (NIIF PYMES Secc. 13): 100,000 - 3,000 = C$ 97,000.00.\n3. IVA Crédito Fiscal 15% sobre base neta: 97,000 × 15% = C$ 14,550.00.\n4. Total pagado con cheque: 97,000 + 14,550 = C$ 111,550.00.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías (Bodega Central)", debe: 97000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal (Acreditable 15%)", debe: 14550.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 111550.00 }
      ],
      cuentasT: [
        { cuenta: "11511 Inventario", debe: ["97,000.00"], haber: [], saldo: "Deudor: C$ 97,000.00" },
        { cuenta: "11711 IVA Crédito", debe: ["14,550.00"], haber: [], saldo: "Deudor: C$ 14,550.00" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["111,550.00"], saldo: "Acreedor: C$ 111,550.00" }
      ]
    },
    {
      titulo: "Caso 5: Ecuación de valor equivalente para reestructuración de deuda con proveedor",
      enunciado: "Una empresa debe a su proveedor C$ 60,000.00 que vencen en 2 meses y C$ 80,000.00 que vencen en 6 meses. Acuerda sustituir ambas deudas por un pago inicial hoy de C$ 40,000.00 y un pago único al mes 4 (Fecha Focal = mes 4), pactando una tasa de interés simple del 12% anual (1% mensual).",
      explicacion: "Trasladamos todos los flujos a la Fecha Focal (mes 4) con i = 1% mensual:\n• Deuda 1 (mes 2 -> mes 4, capitaliza 2 meses): 60,000 × (1 + 0.01 × 2) = C$ 61,200.00.\n• Deuda 2 (mes 6 -> mes 4, descuenta 2 meses): 80,000 / (1 + 0.01 × 2) = C$ 78,431.37.\n• Total deudas en FF = 61,200.00 + 78,431.37 = C$ 139,631.37.\n• Pago hoy (mes 0 -> mes 4, capitaliza 4 meses): 40,000 × (1 + 0.01 × 4) = C$ 41,600.00.\n• Saldo por pagar en el mes 4 (X): 139,631.37 - 41,600.00 = C$ 98,031.37.\nAsiento por el pago inicial de C$ 40,000.00 y registro del nuevo pagaré consolidado.",
      asiento: [
        { cuenta: "21211 - Proveedores Nacionales Moneda Nacional (C$)", debe: 140000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 40000.00 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente)", debe: 0, haber: 100000.00 }
      ],
      cuentasT: [
        { cuenta: "21211 Proveedores", debe: ["140,000.00"], haber: [], saldo: "Saldado por novación" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["40,000.00"], saldo: "Acreedor: C$ 40,000.00" },
        { cuenta: "21311 Documento CP", debe: [], haber: ["100,000.00"], saldo: "Acreedor: C$ 100,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-matfin-u1-q1",
      pregunta: "¿Cuál es la característica principal del interés simple?",
      opciones: [
        "Los intereses se capitalizan mensualmente al principal",
        "Los intereses se calculan únicamente sobre el capital inicial",
        "La tasa de interés aumenta cada trimestre",
        "Solo se aplica a préstamos hipotecarios de largo plazo"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el interés simple (I = C × i × t), los intereses nunca se suman al capital para generar nuevos intereses."
    },
    {
      id: "bas-matfin-u1-q2",
      pregunta: "¿Cuántos días utiliza la banca comercial en Nicaragua para calcular el interés simple ordinario o comercial?",
      opciones: ["365 días", "366 días", "360 días", "300 días"],
      respuestaCorrecta: 2,
      explicacion: "El año comercial o bancario estándar consta de 360 días (12 meses de 30 días)."
    },
    {
      id: "bas-matfin-u1-q3",
      pregunta: "Si se invierten C$ 100,000.00 al 12% anual simple durante 6 meses, ¿cuánto es el interés bruto generado?",
      opciones: ["C$ 12,000.00", "C$ 6,000.00", "C$ 3,000.00", "C$ 1,200.00"],
      respuestaCorrecta: 1,
      explicacion: "I = 100,000 × 0.12 × (6 / 12) = C$ 6,000.00."
    },
    {
      id: "bas-matfin-u1-q4",
      pregunta: "Según la Ley 822 (LCT) en Nicaragua, ¿qué porcentaje de retención definitiva de IR se aplica generalmente a los intereses ganados en depósitos bancarios?",
      opciones: ["2%", "10%", "15%", "30%"],
      respuestaCorrecta: 2,
      explicacion: "Las rentas de capital mobiliario (intereses financieros) están sujetas a una retención del 15% según la LCT."
    },
    {
      id: "bas-matfin-u1-q5",
      pregunta: "En el descuento bancario o comercial (D = M × d × t), ¿sobre qué valor se calcula el descuento?",
      opciones: [
        "Sobre el valor presente o líquido",
        "Sobre el valor nominal o monto al vencimiento (M)",
        "Únicamente sobre los intereses acumulados",
        "Sobre el capital social de la empresa"
      ],
      respuestaCorrecta: 1,
      explicacion: "El descuento comercial o bancario se calcula directamente sobre el valor nominal al vencimiento del documento."
    },
    {
      id: "bas-matfin-u1-q6",
      pregunta: "Un pagaré de C$ 50,000.00 que vence en 90 días se descuenta al 16% anual comercial. ¿Cuál es el valor líquido recibido?",
      opciones: ["C$ 48,000.00", "C$ 42,000.00", "C$ 49,000.00", "C$ 46,000.00"],
      respuestaCorrecta: 0,
      explicacion: "D = 50,000 × 0.16 × (90 / 360) = C$ 2,000.00. Valor líquido = 50,000 - 2,000 = C$ 48,000.00."
    },
    {
      id: "bas-matfin-u1-q7",
      pregunta: "¿Qué cuenta contable del catálogo nicaragüense se debita al pagar intereses por un préstamo bancario?",
      opciones: [
        "41211 - Ganancia por Diferencial Cambiario y Rendimientos",
        "61311 - Intereses Bancarios y Pérdida Cambiaria",
        "21311 - Préstamos Bancarios Corto Plazo",
        "11141 - Equivalentes de Efectivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los intereses pagados constituyen un gasto financiero de naturaleza deudora registrado en 61311."
    },
    {
      id: "bas-matfin-u1-q8",
      pregunta: "En una ecuación de valor equivalente, ¿qué es la 'Fecha Focal'?",
      opciones: [
        "El día en que se firmó la escritura constitutiva",
        "La fecha común elegida para comparar y sumar flujos de efectivo equivalentes",
        "El último día del año fiscal (31 de diciembre)",
        "La fecha en que vence el IVA ante la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "La fecha focal es el punto de referencia temporal al que se trasladan todas las deudas originales y los nuevos pagos."
    },
    {
      id: "bas-matfin-u1-q9",
      pregunta: "Al trasladar un pago hacia el pasado (antes de su vencimiento) para llevarlo a la fecha focal en interés simple, ¿qué operación se aplica?",
      opciones: [
        "Capitalización: C × (1 + i × t)",
        "Descuento racional: M / (1 + i × t)",
        "Multiplicación por el IVA 15%",
        "División entre 365 sin tasa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Para traer un monto futuro hacia una fecha anterior se calcula su valor presente mediante M / (1 + i × t)."
    },
    {
      id: "bas-matfin-u1-q10",
      pregunta: "¿Cuál es la diferencia entre interés comercial e interés exacto para un mismo capital, tasa y plazo?",
      opciones: [
        "El interés exacto siempre es mayor que el comercial",
        "Ambos arrojan exactamente el mismo monto",
        "El interés comercial (base 360) es ligeramente mayor que el exacto (base 365)",
        "El interés exacto no utiliza tasa de interés"
      ],
      respuestaCorrecta: 2,
      explicacion: "Al dividir entre un denominador menor (360 en lugar de 365), el interés comercial resulta mayor."
    },
    {
      id: "bas-matfin-u1-q11",
      pregunta: "¿Qué capital produce un monto de C$ 106,000.00 en 6 meses al 12% anual simple?",
      opciones: ["C$ 94,000.00", "C$ 100,000.00", "C$ 99,200.00", "C$ 102,000.00"],
      respuestaCorrecta: 1,
      explicacion: "C = M / (1 + i × t) = 106,000 / (1 + 0.12 × 0.5) = 106,000 / 1.06 = C$ 100,000.00."
    },
    {
      id: "bas-matfin-u1-q12",
      pregunta: "Según NIIF para PYMES (Sección 13), ¿cómo afecta un descuento financiero por pronto pago obtenido en la compra de mercadería?",
      opciones: [
        "Se registra como un ingreso por ventas",
        "Reduce directamente el costo de adquisición del inventario",
        "Aumenta el IVA Crédito Fiscal",
        "Se registra en el Patrimonio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los descuentos comerciales y por pronto pago se deducen del costo de adquisición de los inventarios."
    }
  ]
};
