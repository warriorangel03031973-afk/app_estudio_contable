// src/data/materias/basico/matematicaFinanciera/unidad2.js
// Nivel Básico - Matemática Financiera: Unidad 2 – Interés Compuesto, Tasas Nominales, Efectivas y Equivalentes

export const unidad2 = {
  id: "bas-matfin-u2",
  numero: 2,
  titulo: "Interés Compuesto, Tasas Nominales, Efectivas y Equivalentes",
  subtitulo: "Capitalización compuesta, conversión de tasas nominales (j) a efectivas (TEA), tasas equivalentes, inflación y aplicación financiera en Nicaragua (C$)",
  tiempoLectura: "38 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto de Interés Compuesto y Capitalización:\nA diferencia del interés simple, en el Interés Compuesto los intereses generados al final de cada período se suman (capitalizan) al capital anterior, formando un nuevo capital sobre el cual se calculan los intereses del período siguiente. Este fenómeno de 'interés sobre interés' produce un crecimiento exponencial del dinero.\n\nFórmulas fundamentales:\n• Monto Compuesto (Valor Futuro): VF = VP × (1 + i)^n\n• Valor Presente (Descuento Compuesto): VP = VF / (1 + i)^n = VF × (1 + i)^(-n)\n• Tasa de interés por período: i = (VF / VP)^(1/n) - 1\n• Número de períodos: n = ln(VF / VP) / ln(1 + i)\nDonde i es la tasa efectiva por período de capitalización y n es el número total de períodos de capitalización."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Normativa Financiera y NIIF PYMES sobre Interés Compuesto en Nicaragua",
      texto: "• NIIF para PYMES Sección 11 (Instrumentos Financieros Básicos): Exige medir los préstamos y cuentas por cobrar/pagar de largo plazo al costo amortizado utilizando el método de la tasa de interés efectiva (capitalización compuesta).\n• Normativa SIBOIF y BCN: Las instituciones financieras supervisadas en Nicaragua están obligadas a informar al usuario tanto la tasa nominal anual como la Tasa de Costo Efectivo Anual (TCEA) o Tasa Efectiva Anual (TEA), garantizando transparencia en créditos y depósitos.",
      citas: ["NIIF-SEC11", "SIBOIF-MUC"]
    },
    {
      tipo: "parrafo",
      texto: "2. Tasa Nominal (j), Tasa Periódica (i) y Tasa Efectiva Anual (TEA):\n• Tasa Nominal (j): Es una tasa anual de referencia que indica cuántas veces al año (m) se capitalizan los intereses (ej. 18% anual capitalizable mensualmente, donde m = 12).\n• Tasa Periódica (i): Es la tasa efectiva de cada subperíodo de capitalización: i = j / m. Para el ejemplo anterior: i = 18% / 12 = 1.5% mensual.\n• Tasa Efectiva Anual (TEA): Es la tasa anual real que produce el mismo rendimiento que la tasa nominal capitalizada m veces al año:\n  TEA = (1 + j / m)^m - 1\nCon j = 18% y m = 12: TEA = (1 + 0.015)^12 - 1 = 19.56% anual."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla de Oro para Comparar Opciones de Crédito o Inversión",
      texto: "Nunca compares dos tasas nominales si tienen distinta frecuencia de capitalización (ej. 18% capitalizable mensual vs. 18.5% capitalizable semestral). Convierte siempre ambas a Tasa Efectiva Anual (TEA) para saber cuál cuesta menos en un préstamo o rinde más en una inversión.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Tasas Equivalentes y Ecuación de Valor a Interés Compuesto:\nDos tasas de interés con diferentes períodos de capitalización son equivalentes si producen el mismo Monto Compuesto al cabo de un año:\n  (1 + i1)^m1 = (1 + i2)^m2\nPor ejemplo, para hallar la tasa mensual equivalente a una TEA del 24%: i_mensual = (1.24)^(1/12) - 1 = 1.8087% mensual.\n\nEn una Ecuación de Valor a Interés Compuesto, a diferencia del interés simple, la Fecha Focal NO altera el resultado matemático porque la capitalización exponencial es invariante en el tiempo."
    },
    {
      tipo: "parrafo",
      texto: "4. Tasa Real vs. Tasa Nominal e Inflación (Ecuación de Fisher):\nEn economía e inversiones, la inflación (π) erosiona el poder de compra del rendimiento nominal (i_nom). La Tasa Real (r) mide el crecimiento verdadero del poder adquisitivo:\n  (1 + i_nom) = (1 + r) × (1 + π)  =>  r = (i_nom - π) / (1 + π)\nSi un certificado de depósito en Córdobas rinde 9% efectivo anual y la inflación anual es del 4.5%, la tasa real es (0.09 - 0.045) / 1.045 = 4.31%."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Certificado de Depósito a Plazo Fijo a 2 años con capitalización trimestral",
      enunciado: "Una empresa deposita C$ 250,000.00 en un banco nicaragüense al 10% anual capitalizable trimestralmente durante 2 años. Calcule el monto acumulado al vencimiento, el interés total ganado y registre el devengo del primer trimestre (con retención IR 15%).",
      explicacion: "1. Tasa trimestral: i = 10% / 4 = 2.5% = 0.025. Plazo: n = 2 × 4 = 8 trimestres.\n2. Monto a 2 años: VF = 250,000 × (1.025)^8 = C$ 304,600.72.\n3. Interés bruto total en 2 años: 304,600.72 - 250,000.00 = C$ 54,600.72.\n4. Interés bruto del 1er trimestre: 250,000 × 0.025 = C$ 6,250.00; retención IR 15% = C$ 937.50; neto capitalizado = C$ 5,312.50.",
      asiento: [
        { cuenta: "11141 - Equivalentes de Efectivo (Depósitos a Plazo hasta 90 días)", debe: 5312.50, haber: 0 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron (Credito Tributario)", debe: 937.50, haber: 0 },
        { cuenta: "41211 - Ganancia por Diferencial Cambiario BCN y Rendimientos", debe: 0, haber: 6250.00 }
      ],
      cuentasT: [
        { cuenta: "11141 Depósito Plazo", debe: ["5,312.50"], haber: [], saldo: "Deudor: C$ 5,312.50 (capitalizado)" },
        { cuenta: "11731 Retenciones IR", debe: ["937.50"], haber: [], saldo: "Deudor: C$ 937.50" },
        { cuenta: "41211 Rendimientos", debe: [], haber: ["6,250.00"], saldo: "Acreedor: C$ 6,250.00" }
      ]
    },
    {
      titulo: "Caso 2: Comparación de dos ofertas bancarias mediante Tasa Efectiva Anual (TEA)",
      enunciado: "Una industria necesita un préstamo de C$ 500,000.00 a 1 año. El Banco A ofrece 16% anual capitalizable mensualmente, y el Banco B ofrece 16.4% anual capitalizable semestralmente. Determine cuál opción tiene menor TEA y registre el desembolso inicial del préstamo elegido.",
      explicacion: "• Banco A (m = 12): TEA_A = (1 + 0.16 / 12)^12 - 1 = (1.013333)^12 - 1 = 17.23%.\n• Banco B (m = 2): TEA_B = (1 + 0.164 / 2)^2 - 1 = (1.082)^2 - 1 = 17.07%.\nAunque la tasa nominal del Banco B (16.4%) parece más alta, su TEA (17.07%) es menor que la del Banco A (17.23%). Se elige el Banco B y se registra la recepción de C$ 500,000.00.",
      asiento: [
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 500000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente)", debe: 0, haber: 500000.00 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos C$", debe: ["500,000.00"], haber: [], saldo: "Deudor: C$ 500,000.00" },
        { cuenta: "21311 Préstamo CP", debe: [], haber: ["500,000.00"], saldo: "Acreedor: C$ 500,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Valor presente de una obligación futura (documento cero cupón)",
      enunciado: "Una empresa firma hoy un pagaré a 3 años sin pagos intermedios por un monto final de C$ 665,500.00, pactando una tasa efectiva anual del 10% para adquirir una flotilla de vehículos. Calcule el valor de contado (VP) de los vehículos y contabilice la compra.",
      explicacion: "1. Valor Presente: VP = VF / (1 + i)^n = 665,500 / (1.10)^3 = 665,500 / 1.331 = C$ 500,000.00.\n2. Conforme a la NIIF para PYMES Sección 17 y Sección 11, el vehículo se reconoce inicialmente a su valor de contado (C$ 500,000.00) y el pasivo a largo plazo por el mismo valor presente (los C$ 165,500.00 restantes se devengarán como interés en los 3 años).",
      asiento: [
        { cuenta: "12141 - Equipo de Transporte y Vehículos de Reparto", debe: 500000.00, haber: 0 },
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo", debe: 0, haber: 500000.00 }
      ],
      cuentasT: [
        { cuenta: "12141 Vehículos", debe: ["500,000.00"], haber: [], saldo: "Deudor: C$ 500,000.00" },
        { cuenta: "22111 Pasivo LP", debe: [], haber: ["500,000.00"], saldo: "Acreedor: C$ 500,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Devengo de interés compuesto del año 1 sobre pasivo a largo plazo",
      enunciado: "Con los datos del Caso 3 (pasivo inicial de C$ 500,000.00 al 10% efectivo anual), calcule y registre el devengo de intereses compuestos correspondiente al primer año (capitalizados al saldo del pagaré).",
      explicacion: "1. Interés del Año 1 = 500,000.00 × 10% = C$ 50,000.00.\n2. Nuevo saldo del pasivo al cierre del Año 1 = 500,000 + 50,000 = C$ 550,000.00 (base para calcular C$ 55,000.00 de interés en el Año 2).",
      asiento: [
        { cuenta: "61311 - Intereses Bancarios y Pérdida Cambiaria", debe: 50000.00, haber: 0 },
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo", debe: 0, haber: 50000.00 }
      ],
      cuentasT: [
        { cuenta: "61311 Gasto Intereses", debe: ["50,000.00"], haber: [], saldo: "Deudor: C$ 50,000.00" },
        { cuenta: "22111 Pasivo LP", debe: [], haber: ["50,000.00"], saldo: "Acreedor: C$ 550,000.00 (acum.)" }
      ]
    },
    {
      titulo: "Caso 5: Ecuación de valor a interés compuesto para consolidar deudas",
      enunciado: "Una empresa tiene dos deudas: C$ 100,000.00 que vencen hoy y C$ 121,000.00 que vencen dentro de 2 años. Acuerda cancelar ambas con un pago de C$ 80,000.00 hoy y el resto dentro de 1 año, al 10% efectivo anual. Calcule el pago del año 1 y registre el abono inicial de hoy.",
      explicacion: "Usando Fecha Focal = Año 1 con i = 10%:\n• Deuda hoy -> Año 1: 100,000 × 1.10 = C$ 110,000.00.\n• Deuda Año 2 -> Año 1: 121,000 / 1.10 = C$ 110,000.00.\n• Total deudas en Año 1 = C$ 220,000.00.\n• Pago hoy (C$ 80,000) -> Año 1: 80,000 × 1.10 = C$ 88,000.00.\n• Pago requerido al Año 1 = 220,000 - 88,000 = C$ 132,000.00.\nContabilización del pago inicial de C$ 80,000.00 a proveedores.",
      asiento: [
        { cuenta: "21211 - Proveedores Nacionales Moneda Nacional (C$)", debe: 80000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 80000.00 }
      ],
      cuentasT: [
        { cuenta: "21211 Proveedores", debe: ["80,000.00"], haber: [], saldo: "Deudor (abono parcial)" },
        { cuenta: "11131 Bancos C$", debe: [], haber: ["80,000.00"], saldo: "Acreedor: C$ 80,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-matfin-u2-q1",
      pregunta: "¿Qué distingue fundamentalmente al interés compuesto del interés simple?",
      opciones: [
        "El interés compuesto solo se calcula sobre 360 días",
        "Los intereses generados en cada período se suman al capital para generar nuevos intereses",
        "La tasa nominal siempre es igual a la tasa efectiva",
        "No permite calcular valores presentes"
      ],
      respuestaCorrecta: 1,
      explicacion: "La capitalización de los intereses al final de cada período es la esencia del interés compuesto."
    },
    {
      id: "bas-matfin-u2-q2",
      pregunta: "Si una tasa nominal es del 18% anual capitalizable semestralmente, ¿cuál es la tasa periódica semestral (i)?",
      opciones: ["18%", "6%", "9%", "1.5%"],
      respuestaCorrecta: 2,
      explicacion: "Como hay 2 semestres en un año (m = 2), i = 18% / 2 = 9% semestral."
    },
    {
      id: "bas-matfin-u2-q3",
      pregunta: "¿Cuál es la Tasa Efectiva Anual (TEA) equivalente a una tasa del 12% anual capitalizable semestralmente?",
      opciones: ["12.00%", "12.36%", "12.68%", "13.00%"],
      respuestaCorrecta: 1,
      explicacion: "TEA = (1 + 0.12 / 2)^2 - 1 = (1.06)^2 - 1 = 1.1236 - 1 = 12.36%."
    },
    {
      id: "bas-matfin-u2-q4",
      pregunta: "Para una tasa nominal fija mayor que cero, ¿qué sucede con la TEA a medida que aumenta la frecuencia de capitalización (m)?",
      opciones: [
        "La TEA disminuye",
        "La TEA permanece constante",
        "La TEA aumenta",
        "La TEA se vuelve negativa"
      ],
      respuestaCorrecta: 2,
      explicacion: "A mayor frecuencia de capitalización en el año (mensual, diaria), mayor es la Tasa Efectiva Anual."
    },
    {
      id: "bas-matfin-u2-q5",
      pregunta: "Si se depositan C$ 100,000.00 al 10% efectivo anual durante 2 años, ¿cuál es el monto compuesto final?",
      opciones: ["C$ 120,000.00", "C$ 121,000.00", "C$ 110,000.00", "C$ 122,500.00"],
      respuestaCorrecta: 1,
      explicacion: "VF = 100,000 × (1.10)^2 = 100,000 × 1.21 = C$ 121,000.00."
    },
    {
      id: "bas-matfin-u2-q6",
      pregunta: "En una ecuación de valor a interés compuesto, ¿cómo afecta la elección de la Fecha Focal al resultado?",
      opciones: [
        "Cambia drásticamente según el mes elegido",
        "No afecta el resultado; la equivalencia es exacta en cualquier fecha focal",
        "Solo funciona si la fecha focal es el día cero",
        "Duplica el valor presente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Gracias a la propiedad exponencial (1+i)^n, trasladar flujos en interés compuesto produce la misma respuesta en cualquier fecha focal."
    },
    {
      id: "bas-matfin-u2-q7",
      pregunta: "Según la Sección 11 de NIIF para PYMES, ¿cómo se miden posteriormente los préstamos bancarios a largo plazo?",
      opciones: [
        "Al costo histórico sin intereses",
        "Al costo amortizado usando el método de la tasa de interés efectiva",
        "Al valor nominal sin descontar",
        "A valor de liquidación inmediata"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIIF para PYMES Sección 11 requiere el método del costo amortizado con tasa de interés efectiva."
    },
    {
      id: "bas-matfin-u2-q8",
      pregunta: "¿Qué mide la Tasa Real (r) mediante la ecuación de Fisher?",
      opciones: [
        "La tasa nominal sin descontar comisiones",
        "El rendimiento ajustado por el efecto de la inflación",
        "El porcentaje de retención de la DGI",
        "La tasa de depreciación fiscal"
      ],
      respuestaCorrecta: 1,
      explicacion: "La tasa real r = (i_nom - π) / (1 + π) refleja el incremento real del poder adquisitivo descontando la inflación."
    },
    {
      id: "bas-matfin-u2-q9",
      pregunta: "Si la tasa efectiva anual es del 12% y la inflación anual es del 4%, ¿cuál es aproximadamente la tasa real?",
      opciones: ["8.00%", "7.69%", "16.00%", "3.00%"],
      respuestaCorrecta: 1,
      explicacion: "r = (0.12 - 0.04) / (1 + 0.04) = 0.08 / 1.04 = 7.69%."
    },
    {
      id: "bas-matfin-u2-q10",
      pregunta: "Al adquirir un activo fijo mediante un pagaré a 3 años sin intereses explícitos, ¿por qué valor debe reconocerse inicialmente el activo según NIIF PYMES?",
      opciones: [
        "Por el monto total nominal del pagaré",
        "Por el valor presente descontado a una tasa de interés de mercado",
        "Por el doble del valor de factura",
        "Por cero hasta que se pague la última cuota"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando el pago se aplaza más allá de los términos comerciales normales, el costo es el valor presente de los pagos futuros."
    },
    {
      id: "bas-matfin-u2-q11",
      pregunta: "¿Qué fórmula permite despejar el número de períodos (n) en interés compuesto?",
      opciones: [
        "n = (VF - VP) / i",
        "n = ln(VF / VP) / ln(1 + i)",
        "n = VF × i / VP",
        "n = (1 + i) × VF"
      ],
      respuestaCorrecta: 1,
      explicacion: "Aplicando logaritmos a VF = VP(1+i)^n se obtiene n = ln(VF / VP) / ln(1 + i)."
    },
    {
      id: "bas-matfin-u2-q12",
      pregunta: "¿Cuál es el valor presente de C$ 144,000.00 a recibir dentro de 2 años si la tasa de descuento es 20% efectiva anual?",
      opciones: ["C$ 120,000.00", "C$ 100,000.00", "C$ 115,200.00", "C$ 96,000.00"],
      respuestaCorrecta: 1,
      explicacion: "VP = 144,000 / (1.20)^2 = 144,000 / 1.44 = C$ 100,000.00."
    }
  ]
};
