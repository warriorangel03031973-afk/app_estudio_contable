// src/data/materias/avanzado/fiscal/unidad1.js
// Nivel Avanzado - IR Anual de Actividades Económicas (30%) vs. Pago Mínimo Definitivo (PMD) - Ley 822 Nicaragua

export const unidad1 = {
  id: "av-fisc-u1",
  numero: 1,
  titulo: "IR Anual de Rentas de Actividades Económicas (30%) vs. Pago Mínimo Definitivo (PMD)",
  subtitulo: "Hecho generador, alícuota 30%, tabla progresiva pequeños contribuyentes, PMD sobre renta bruta, regla del mayor, acreditación de anticipos y retenciones, exenciones del PMD - Ley 822, C$",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Hecho Generador y Contribuyentes de las Rentas de Actividades Económicas (Ley 822, Título I)\nEl hecho generador del Impuesto sobre la Renta de Actividades Económicas es la obtención de rentas gravadas provenientes de actividades comerciales, industriales, agropecuarias, de servicios, mineras o de cualquier otra actividad económica realizada de manera habitual dentro del territorio de Nicaragua. Son contribuyentes del IR las personas jurídicas (sociedades anónimas, de responsabilidad limitada, comanditas, cooperativas y demás entidades con personalidad jurídica) y las personas naturales que ejerzan actividades empresariales sujetas a contabilidad organizada. El período fiscal ordinario abarca del 1 de enero al 31 de diciembre de cada año. La liquidación definitiva se realiza mediante la presentación de la Declaración Jurada Anual ante la Dirección General de Ingresos (DGI) a más tardar el último día de febrero del año subsiguiente."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Alícuota General del 30% sobre la Renta Neta Imponible (Art. 52 Ley 822)",
      texto: "El impuesto se determina aplicando la alícuota general del treinta por ciento (30.0%) sobre la Renta Neta Imponible, que resulta de restar a los Ingresos Gravables del ejercicio los Costos y Gastos Deducibles debidamente soportados con factura legal timbrada y con retención en la fuente enterada cuando proceda (Art. 39 Ley 822). Renta Neta Imponible = Ingresos Gravables - Costos y Gastos Deducibles. El gasto de IR se registra en la cuenta 61111 y el saldo por pagar en la cuenta 21531. Las rentas de capital (dividendos, intereses) con retención definitiva del 15% no se computan nuevamente en la base gravable para evitar doble tributación."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Alícuotas Progresivas Especiales para Pequeños Contribuyentes (Ingresos Anuales hasta C$ 12,000,000)",
      texto: "La Ley 822 establece alícuotas progresivas reducidas para pequeños contribuyentes cuyos ingresos brutos anuales no excedan de C$ 12,000,000.00. En lugar de aplicar el 30% general sobre la renta neta, estos contribuyentes pueden optar por la tabla progresiva establecida en el Reglamento de la Ley 822, que graba tramos de renta neta con tasas menores (por ejemplo, un primer tramo exento o con tasa reducida, y tramos superiores con tasas escalonadas hasta alcanzar el 30%). Este beneficio busca aliviar la carga tributaria de las micro y pequeñas empresas (MYPES) nicaragüenses. El contribuyente debe evaluar anualmente qué esquema le resulta menos gravoso y aplicarlo de manera consistente en su declaración jurada."
    },
    {
      tipo: "parrafo",
      texto: "2. Naturaleza y Cálculo del Pago Mínimo Definitivo (PMD) sobre la Renta Bruta (Art. 61 Ley 822)\nEl Pago Mínimo Definitivo es un impuesto mínimo anual que se calcula sobre los Ingresos Brutos Gravables del ejercicio, independientemente de si la empresa obtuvo utilidad o pérdida. Se devenga mensualmente y se enteran doce (12) cuotas durante el año. La tasa mensual depende de la clasificación del contribuyente otorgada por la DGI:\n- Demás Contribuyentes (PYMES y contribuyentes generales): 1.0% mensual sobre ingresos brutos.\n- Principales Contribuyentes: 2.0% mensual sobre ingresos brutos.\n- Grandes Contribuyentes: 3.0% mensual sobre ingresos brutos.\nPMD Anual = Ingresos Brutos Anuales × Tasa Mensual (1%, 2% o 3%) × 12 meses.\nEl PMD actúa como piso tributario: aunque la empresa tenga pérdidas, debe haber pagado al menos el PMD acumulado del año."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Regla de Liquidación Anual: Se Paga el Monto MAYOR entre el IR del 30% y el PMD",
      texto: "Al cierre del ejercicio fiscal, el contribuyente debe calcular ambos montos y liquidar el que resulte MAYOR:\nOpción A: IR del 30% aplicado sobre la Renta Neta Imponible (Utilidad Fiscal).\nOpción B: PMD acumulado del año aplicado sobre los Ingresos Brutos (1%, 2% o 3% mensual × 12).\nImpuesto Causado Definitivo = Máximo(IR 30% sobre Renta Neta, PMD Anual sobre Renta Bruta).\nSi el IR del 30% es mayor, se paga la diferencia neto de acreditaciones. Si el PMD es mayor, se paga el PMD y el IR del 30% queda en C$ 0 (cuando hay pérdida) o se cubre con el PMD. Esta regla evita que las empresas con márgenes bajos tributen menos que el mínimo establecido por el Estado."
    },
    {
      tipo: "parrafo",
      texto: "3. Acreditación de Anticipos Mensuales y Retenciones en la Fuente\nUna vez determinado el Impuesto Causado Definitivo (el mayor entre el 30% y el PMD), la empresa puede acreditar en su declaración anual:\n- (-) Anticipos mensuales de PMD pagados durante el año a través de la cuenta 1172 (1%, 2% o 3% sobre ingresos brutos de cada mes).\n- (-) Retenciones en la fuente a cuenta del IR que sus clientes le efectuaron durante el año debidamente respaldadas con Comprobantes Oficiales de Retención timbrados por la DGI, a través de la cuenta 1173 (generalmente 2% sobre pagos por bienes y servicios).\nSaldo Neto a Pagar = Impuesto Causado - Anticipos PMD - Retenciones Sufridas.\nSi el saldo es positivo, se cancela a la DGI a más tardar el último día de febrero. Si el saldo es negativo (anticipos y retenciones superan el impuesto causado), se genera un saldo a favor que puede compensarse en ejercicios posteriores o solicitarse su devolución según procedimiento de la DGI."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Exenciones Objetivas y Subjetivas del PMD (Ley 822 y Reglamento)",
      texto: "Existen exenciones del pago del PMD en supuestos específicos:\n- Subjetiva (primeros 3 años): Las empresas que inicien operaciones están exentas de pagar PMD durante los primeros tres (3) ejercicios fiscales contados a partir del inicio de actividades, tiempo durante el cual solo liquidan el IR del 30% sobre su renta neta si hubiera utilidad.\n- Objetiva (precios controlados): Las empresas sujetas a régimen de precios controlados por el Estado (por ejemplo, ciertos productos de la canasta básica regulados) están exentas del PMD.\n- Caso fortuito o fuerza mayor: Las pérdidas derivadas de caso fortuito o fuerza mayor debidamente comprobadas pueden eximir del PMD del ejercicio afectado.\nEstas exenciones deben solicitarse y acreditarse ante la DGI con la documentación correspondiente."
    },
    {
      tipo: "parrafo",
      texto: "4. Plazo de Presentación y Pago de la Declaración Jurada Anual\nEl Formulario de la Declaración Jurada del IR Anual de Actividades Económicas debe presentarse a través de la Ventanilla Electrónica Tributaria (VET) de la DGI y el impuesto causado debe cancelarse a más tardar el último día del mes de FEBRERO (28 o 29 de febrero) del año subsiguiente al período fiscal liquidado. El incumplimiento de este plazo genera recargos moratorios y multas según el Código Tributario (Ley 562) y la Ley 822. Los anticipos mensuales de PMD se enteran dentro de los primeros cinco (5) días hábiles del mes siguiente al devengado."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: El IR 30% sobre Renta Neta supera al PMD (liquidación, acreditación de anticipos y retenciones, saldo a pagar a DGI)",
      enunciado: "La empresa 'Distribuidora Centroamérica S.A.' está clasificada como contribuyente general al 1% de PMD. Al 31 de diciembre reporta:\n• Ingresos brutos del año: C$ 25,000,000.00.\n• Renta Neta Imponible (Utilidad Fiscal tras conciliación Art. 52): C$ 4,000,000.00.\n• Anticipos mensuales de PMD al 1% pagados en el año (cuenta 1172): C$ 300,000.00 (1% de C$ 25,000,000 anual).\n• Retenciones de IR del 2% que le efectuaron sus clientes (cuenta 1173, comprobantes timbrados DGI): C$ 400,000.00.\nDeterminar el impuesto causado definitivo y el saldo neto a pagar ante la DGI en febrero.",
      explicacion: "1. Cálculo por Renta Neta (30%): C$ 4,000,000.00 × 30% = C$ 1,200,000.00.\n2. Cálculo por PMD (1% mensual × 12 sobre ingresos brutos): C$ 25,000,000.00 × 1% × 12 = C$ 300,000.00.\n3. Comparación: C$ 1,200,000.00 (IR 30%) > C$ 300,000.00 (PMD). El Impuesto Causado Definitivo es C$ 1,200,000.00.\n4. Liquidación del Saldo a Pagar:\n   • IR Causado Definitivo: C$ 1,200,000.00\n   • (-) Anticipos de PMD pagados (cuenta 1172): C$ 300,000.00\n   • (-) Retenciones sufridas (cuenta 1173): C$ 400,000.00\n   • (=) Saldo Neto a Pagar a la DGI: C$ 1,200,000 - 300,000 - 400,000 = C$ 500,000.00.\n5. El saldo de C$ 500,000.00 se cancela a la DGI a más tardar el último día de febrero del año siguiente.",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (IR Anual 30%)", debe: 1200000.00, haber: 0 },
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año", debe: 0, haber: 300000.00 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron", debe: 0, haber: 400000.00 },
        { cuenta: "21531 - IR Anual de Actividades Económicas por Pagar", debe: 0, haber: 500000.00 }
      ]
    },
    {
      titulo: "Caso 2: El PMD prevalece sobre el IR 30% (empresa con margen bajo o pérdida fiscal)",
      enunciado: "Una empresa comercial clasificada como contribuyente general al 1% de PMD tuvo Ingresos Brutos en el año por C$ 15,000,000.00. Debido a altos costos operativos y una merma de inventarios, registró una Pérdida Neta Fiscal de C$ 500,000.00. Pagó anticipos de PMD al 1% mensual por C$ 180,000.00 en el año y no tiene retenciones adicionales.",
      explicacion: "1. Cálculo por Renta Neta: Al haber pérdida fiscal (C$ 500,000.00), la base gravable es C$ 0.00 y el IR del 30% resulta en C$ 0.00.\n2. Cálculo por PMD (1% mensual × 12 sobre ingresos brutos): C$ 15,000,000.00 × 1% × 12 = C$ 180,000.00.\n3. Comparación: C$ 180,000.00 (PMD) > C$ 0.00 (IR 30%). Se aplica el mayor: el Impuesto Causado Definitivo es C$ 180,000.00.\n4. Como la empresa ya canceló mes a mes los C$ 180,000.00 en sus anticipos de PMD (cuenta 1172), su saldo pendiente al cierre es C$ 0.00.\n5. Importante: El PMD pagado de C$ 180,000.00 NO da derecho a devolución en efectivo aunque haya pérdida; actúa como piso mínimo de tributación definitiva (costo fiscal no recuperable).",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (PMD Definitivo)", debe: 180000.00, haber: 0 },
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año (Liquidación)", debe: 0, haber: 180000.00 }
      ]
    },
    {
      titulo: "Caso 3: Empresa con ingresos brutos menores a C$ 12 millones aplicando tabla progresiva de pequeños contribuyentes (Ley 822)",
      enunciado: "La empresa 'Servicios Profesionales del Pacífico S.R.L.' es un pequeño contribuyente con ingresos brutos anuales de C$ 9,500,000.00 (inferiores a C$ 12,000,000.00) y una Renta Neta Imponible de C$ 1,500,000.00. Está clasificada como contribuyente general al 1% de PMD. La tabla progresiva para pequeños contribuyentes del Reglamento de la Ley 822 establece, a modo ilustrativo: tramo 1 hasta C$ 500,000 al 0%, tramo 2 de C$ 500,001 a C$ 1,000,000 al 15%, y tramo 3 de C$ 1,000,001 en adelante al 25% (tasas referenciales sujetas al Reglamento vigente).\nDeterminar el IR bajo la tabla progresiva, compararlo con el IR general del 30% y con el PMD, y definir el impuesto causado.",
      explicacion: "1. Cálculo por IR general del 30%: C$ 1,500,000.00 × 30% = C$ 450,000.00.\n2. Cálculo por tabla progresiva de pequeños contribuyentes (ingresos < C$ 12,000,000):\n   - Tramo 1 (hasta C$ 500,000 al 0%): C$ 0.00.\n   - Tramo 2 (C$ 500,001 a C$ 1,000,000, es decir C$ 500,000 al 15%): C$ 75,000.00.\n   - Tramo 3 (C$ 1,000,001 a C$ 1,500,000, es decir C$ 500,000 al 25%): C$ 125,000.00.\n   - IR Progresivo Total: C$ 0 + 75,000 + 125,000 = C$ 200,000.00.\n3. Cálculo por PMD (1% mensual × 12 sobre ingresos brutos): C$ 9,500,000.00 × 1% × 12 = C$ 1,140,000.00.\n4. Comparación de las tres opciones:\n   - IR general 30%: C$ 450,000.00\n   - IR progresivo pequeño contribuyente: C$ 200,000.00\n   - PMD sobre renta bruta: C$ 1,140,000.00\n5. Aplicando la regla del mayor, el Impuesto Causado Definitivo es el PMD de C$ 1,140,000.00, ya que supera tanto al IR general como al progresivo.\n6. Si la empresa pagó anticipos de PMD mensuales por C$ 1,140,000.00, su saldo a pagar es C$ 0.00.",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (PMD Definitivo)", debe: 1140000.00, haber: 0 },
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año (Liquidación)", debe: 0, haber: 1140000.00 }
      ]
    },
    {
      titulo: "Caso 4: Registro mensual de anticipos a cuenta de IR y retenciones sufridas en ventas",
      enunciado: "Durante el mes de marzo de 2025, la empresa 'Comercializadora del Norte S.A.' (clasificada como contribuyente principal al 2% de PMD) registró:\n• Ingresos brutos del mes: C$ 3,000,000.00.\n• Anticipo de PMD del 2% mensual pagado en los primeros 5 días de abril: C$ 60,000.00.\n• Retenciones en la fuente del 2% que le efectuaron sus clientes en compras del mes (comprobantes timbrados DGI): C$ 35,000.00.\nRegistrar los asientos mensuales del anticipo de PMD y de las retenciones sufridas, que se acumularán para acreditar en la declaración anual de febrero del año siguiente.",
      explicacion: "1. Anticipo mensual de PMD (2% sobre ingresos brutos de C$ 3,000,000.00): C$ 60,000.00.\n   Este pago se registra como un anticipo a cuenta del IR anual (activo, cuenta 1172), no como gasto definitivo, pues se acreditará en la liquidación anual.\n2. Retenciones sufridas del 2% (comprobantes timbrados de clientes): C$ 35,000.00.\n   Este monto es un crédito fiscal a favor de la empresa (activo, cuenta 1173) que se acreditará contra el impuesto causado anual.\n3. Al cierre del año, los doce anticipos mensuales y las retenciones mensuales se suman y se acreditan contra el Impuesto Causado Definitivo (mayor entre IR 30% y PMD anual).",
      asiento: [
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año (Abono mensual)", debe: 60000.00, haber: 0 },
        { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 60000.00 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron (Abono mensual)", debe: 35000.00, haber: 0 },
        { cuenta: "61111 - Gastos de Administración / Compras (base de retención)", debe: 0, haber: 35000.00 }
      ]
    },
    {
      titulo: "Caso 5: Saldo a favor de IR cuando anticipos y retenciones superan el impuesto causado",
      enunciado: "La empresa 'Exportadora Gran Lago S.A.' (clasificada como gran contribuyente al 3% de PMD) reporta al 31 de diciembre:\n• Ingresos brutos del año: C$ 50,000,000.00.\n• Renta Neta Imponible (Utilidad Fiscal): C$ 600,000.00 (margen muy bajo por costos elevados).\n• Anticipos mensuales de PMD al 3% pagados en el año (cuenta 1172): C$ 1,800,000.00 (3% de C$ 50,000,000).\n• Retenciones de IR del 2% que le efectuaron sus clientes (cuenta 1173): C$ 1,000,000.00.\nDeterminar el impuesto causado y el saldo a favor generado.",
      explicacion: "1. Cálculo por Renta Neta (30%): C$ 600,000.00 × 30% = C$ 180,000.00.\n2. Cálculo por PMD (3% mensual × 12 sobre ingresos brutos): C$ 50,000,000.00 × 3% × 12 = C$ 18,000,000.00.\n3. Comparación: C$ 18,000,000.00 (PMD) > C$ 180,000.00 (IR 30%). El Impuesto Causado Definitivo es C$ 18,000,000.00.\n4. Liquidación del Saldo:\n   • IR Causado Definitivo (PMD): C$ 18,000,000.00\n   • (-) Anticipos de PMD pagados (cuenta 1172): C$ 1,800,000.00\n   • (-) Retenciones sufridas (cuenta 1173): C$ 1,000,000.00\n   • (=) Saldo Neto a Pagar: C$ 18,000,000 - 1,800,000 - 1,000,000 = C$ 15,200,000.00.\n5. En este caso, aunque los anticipos y retenciones suman C$ 2,800,000.00, el PMD es tan elevado (C$ 18,000,000.00) que aún queda un saldo a pagar de C$ 15,200,000.00. Si los anticipos y retenciones hubieran superado el impuesto causado, se habría generado un saldo a favor compensable en ejercicios futuros.",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (PMD Definitivo)", debe: 18000000.00, haber: 0 },
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año", debe: 0, haber: 1800000.00 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron", debe: 0, haber: 1000000.00 },
        { cuenta: "21531 - IR Anual de Actividades Económicas por Pagar", debe: 0, haber: 15200000.00 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-fisc-u1-q1",
      pregunta: "¿Cuál es la alícuota general del Impuesto sobre la Renta de Actividades Económicas que establece el Art. 52 de la Ley 822 en Nicaragua?",
      opciones: [
        "20%",
        "25%",
        "30%",
        "35%"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Art. 52 de la Ley de Concertación Tributaria fija una alícuota general del 30% sobre la renta neta imponible para personas jurídicas."
    },
    {
      id: "av-fisc-u1-q2",
      pregunta: "¿Qué porcentaje mensual de Pago Mínimo Definitivo (PMD) deben pagar los contribuyentes clasificados por la DGI como 'Grandes Contribuyentes'?",
      opciones: [
        "1.0%",
        "2.0%",
        "3.0%",
        "5.0%"
      ],
      respuestaCorrecta: 2,
      explicacion: "De conformidad con el Art. 61 de la Ley 822, los Grandes Contribuyentes pagan el 3.0% mensual sobre sus ingresos brutos."
    },
    {
      id: "av-fisc-u1-q3",
      pregunta: "¿Cómo opera la regla de comparación al cierre del período fiscal entre el 30% de la utilidad y el PMD acumulado?",
      opciones: [
        "Se promedian ambos valores y se paga la mitad",
        "Se liquida y paga de manera obligatoria el monto que resulte MAYOR entre ambos cálculos",
        "El contribuyente elige libremente cuál pagar",
        "Siempre se paga el 30% y el PMD se devuelve en efectivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Ley 822 establece que el impuesto definitivo del ejercicio es el monto que resulte mayor entre el 30% del IR sobre la renta neta y el total anual del PMD."
    },
    {
      id: "av-fisc-u1-q4",
      pregunta: "Si una empresa reporta pérdidas fiscales en su declaración anual, ¿qué sucede con las 12 cuotas de PMD pagadas durante el año?",
      opciones: [
        "La DGI las devuelve en un plazo de 30 días",
        "Se pierden como derecho de devolución; el Estado las retiene como impuesto mínimo definitivo ineludible",
        "Se convierten en acciones de la empresa",
        "Se anulan contablemente"
      ],
      respuestaCorrecta: 1,
      explicacion: "El PMD es un piso tributario irreductible; aun con pérdidas, la empresa no recibe devolución del PMD pagado en el año."
    },
    {
      id: "av-fisc-u1-q5",
      pregunta: "¿Cuál es la fecha límite legal para presentar la Declaración Jurada Anual del IR de Actividades Económicas ante la DGI?",
      opciones: [
        "El 31 de diciembre del mismo año",
        "A más tardar el último día del mes de febrero (28 o 29) del año subsiguiente",
        "El 31 de marzo de cada año",
        "El 30 de junio"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 97 de la Ley 822 establece que la declaración y pago del IR anual debe realizarse a más tardar el último día de febrero del año siguiente."
    },
    {
      id: "av-fisc-u1-q6",
      pregunta: "¿Qué porcentaje de PMD mensual aplica a las pequeñas y medianas empresas (Demás Contribuyentes) en Nicaragua?",
      opciones: [
        "0.5%",
        "1.0%",
        "2.0%",
        "3.0%"
      ],
      respuestaCorrecta: 1,
      explicacion: "La categoría general de 'Demás Contribuyentes' tributa un 1.0% mensual sobre sus ingresos brutos en concepto de PMD."
    },
    {
      id: "av-fisc-u1-q7",
      pregunta: "¿Qué documento oficial emitido por los clientes es indispensable para que los auditores de la DGI acepten la deducción de retenciones sufridas en la declaración anual?",
      opciones: [
        "Un correo electrónico simple",
        "El Comprobante Oficial de Retención timbrado y autorizado por la DGI",
        "El recibo de caja de la empresa",
        "Una copia de la cédula del cliente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Solo el Comprobante Oficial de Retención emitido por el agente retenedor timbrado por la DGI sirve como respaldo legal para acreditar retenciones."
    },
    {
      id: "av-fisc-u1-q8",
      pregunta: "¿Cuál es el límite de ingresos brutos anuales para que un contribuyente pueda acogerse a las alícuotas progresivas especiales de pequeños contribuyentes de la Ley 822?",
      opciones: [
        "C$ 5,000,000.00",
        "C$ 10,000,000.00",
        "C$ 12,000,000.00",
        "C$ 15,000,000.00"
      ],
      respuestaCorrecta: 2,
      explicacion: "La Ley 822 y su Reglamento establecen alícuotas progresivas reducidas para pequeños contribuyentes cuyos ingresos brutos anuales no excedan de C$ 12,000,000.00."
    },
    {
      id: "av-fisc-u1-q9",
      pregunta: "¿Durante cuántos ejercicios fiscales están exentas de pagar PMD las empresas que inician operaciones en Nicaragua?",
      opciones: [
        "1 año",
        "2 años",
        "3 años",
        "5 años"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las empresas que inician operaciones están exentas de pagar PMD durante los primeros tres (3) ejercicios fiscales contados a partir del inicio de actividades."
    },
    {
      id: "av-fisc-u1-q10",
      pregunta: "Si el IR Causado al 30% es C$ 700,000, los anticipos de PMD pagados fueron C$ 200,000 y las retenciones sufridas C$ 150,000, ¿cuánto se paga a la DGI en febrero?",
      opciones: [
        "C$ 700,000.00",
        "C$ 350,000.00",
        "C$ 550,000.00",
        "C$ 0.00"
      ],
      respuestaCorrecta: 1,
      explicacion: "Saldo a Pagar = Impuesto Causado (700,000) - Anticipos PMD (200,000) - Retenciones sufridas (150,000) = C$ 350,000.00."
    },
    {
      id: "av-fisc-u1-q11",
      pregunta: "¿Qué sucede si los anticipos de PMD y las retenciones sufridas en el año superan al Impuesto Causado Definitivo?",
      opciones: [
        "La DGI devuelve el excedente en efectivo de inmediato",
        "Se genera un saldo a favor que puede compensarse en ejercicios posteriores o solicitarse su devolución según procedimiento de la DGI",
        "El excedente se pierde y se transfiere al patrimonio",
        "Se aplica como crédito al ejercicio siguiente automáticamente sin trámite"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando las acreditaciones superan el impuesto causado, se genera un saldo a favor que puede compensarse en declaraciones futuras o solicitarse su devolución ante la DGI."
    },
    {
      id: "av-fisc-u1-q12",
      pregunta: "¿En qué plazo mensual deben enterarse los anticipos de PMD a la DGI?",
      opciones: [
        "Al final del año fiscal en febrero",
        "Dentro de los primeros cinco (5) días hábiles del mes siguiente al devengado",
        "Cada seis meses",
        "Solo cuando se presenta la declaración anual"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los anticipos mensuales de PMD se enteran dentro de los primeros cinco (5) días hábiles del mes siguiente al mes en que se devengaron los ingresos."
    }
  ]
};