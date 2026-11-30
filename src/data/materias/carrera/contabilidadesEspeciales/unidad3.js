// src/data/materias/carrera/contabilidadesEspeciales/unidad3.js
// Nivel Universitario - Carrera - Unidad 3: Contabilidad de Empresas Constructoras (Sección 23 NIIF PYMES / NIIF 15)

export const unidad3 = {
  id: "carr-ce-u3",
  numero: 3,
  titulo: "Contabilidad de Empresas Constructoras",
  subtitulo:
    "NIIF 15 / Sección 23 NIIF PYMES: contratos a lo largo del tiempo, porcentaje de terminación, anticipos, retenciones en garantía, contratos onerosos, centros de costos por obra",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto:
        "1. Características contables del sector construcción:\nUna empresa constructora organiza su contabilidad por centros de costos, donde cada obra o proyecto es un centro de costos independiente. Se acumulan costos directos (materiales, mano de obra directa, maquinaria asignada) y costos indirectos de obra (alquiler de equipos, supervisión, seguros, transporte) que se distribuyen entre las obras activas usando una base de asignación (horas máquina, valor de mano de obra directa, etc.). Cada obra tiene su propio presupuesto y se mide su rentabilidad individual.",
    },
    {
      tipo: "parrafo",
      texto:
        "2. Reconocimiento de ingresos por contratos a lo largo del tiempo: Método del Porcentaje de Terminación:\nBajo NIIF 15 / Sección 23 NIIF PYMES, cuando el control del bien o servicio se transfiere al cliente a lo largo del tiempo (obra en construcción para un cliente específico), la empresa reconoce ingresos por el grado de avance de la obra. El método más usado es el de los costos incurridos: Grado de Avance = Costos Incurridos a la Fecha / Costo Total Estimado del Contrato. Los ingresos reconocidos = Precio Total del Contrato × Grado de Avance, y se compara contra lo facturado para determinar ingresos devengados no facturados (activo) o facturación excedente (pasivo contractual).",
    },
    {
      tipo: "parrafo",
      texto:
        "3. Manejo de anticipos, avances facturados y retenciones en garantía:\nEl anticipo recibido del cliente al iniciar la obra es un pasivo contractual (obligación de realizar la obra futura) y se amortiza a medida que avanza la construcción. Los avances de obra facturados se reconocen como ingresos cuando se alcanza el hito de facturación. La retención en garantía (típicamente 5% a 10% del valor de cada factura, retenida por el contratante hasta la entrega final y aceptación de la obra) se registra como un activo por cobrar a largo/corto plazo (retención en garantía a recibir) y se libera al finalizar el contrato y vencer el período de garantía.",
    },
    {
      tipo: "parrafo",
      texto:
        "4. Reconocimiento inmediato de pérdidas en contratos onerosos:\nSi en cualquier momento se estima que los costos totales para completar el contrato superarán los ingresos totales del contrato (contrato oneroso), la pérdida total esperada se reconoce inmediatamente en el estado de resultados del periodo en que se identifica, no al finalizar la obra. Se registra una provisión por pérdidas en contratos de construcción y se ajusta el costo estimado a futuro.",
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Normativo: NIIF 15 y Sección 23 NIIF PYMES",
      texto:
        "La NIIF 15 Ingresos de Actividades Ordinarias procedentes de Contratos con Clientes y la Sección 23 de las NIIF para PYMES establecen el modelo de cinco pasos para el reconocimiento de ingresos. Para contratos de construcción, el ingreso se reconoce a lo largo del tiempo cuando el cliente recibe y consume los beneficios a medida que la entidad los realiza, o cuando el obra se construye en el terreno del cliente y el cliente controla el trabajo en proceso. El método de los costos incurridos es el más común para medir el progreso hacia el cumplimiento de la obligación de desempeño.",
      citas: ["NIIF-15", "NIIF-PYMES-SECCION-23"],
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Control de grados de avance en Nicaragua",
      texto:
        "Lacta un registro mensual por obra con: (1) costos incurridos acumulados, (2) costo total estimado revisado, (3) grado de avance, (4) ingresos acumulados reconocidos, (5) facturado al cliente y (6) retención en garantía retenida. Esto permite detectar obras con desviaciones de costo y anticipar contratos onerosos antes del cierre del ejercicio.",
      citas: ["NIIF-15-PRACTICA"],
    },
  ],
  ejemplos: [
    {
      titulo: "Recepción de anticipo de obra del 20% y amortización proporcional en la primera planilla de avance",
      enunciado:
        "Una constructora firma un contrato de construcción de una vivienda por C$ 5,000,000.00. El cliente paga un anticipo del 20% al inicio (C$ 1,000,000.00). En el primer mes se incursiona C$ 400,000.00 en costos de obra y se completa el 10% de la obra. Se factura al cliente el primer avance por C$ 500,000.00.",
      explicacion:
        "1. Recepción del anticipo: se registra como pasivo contractual (obligación de construir), no como ingreso.\n2. Cálculo del grado de avance: C$ 400,000.00 costos incurridos / C$ 5,000,000.00 costo total estimado = 8%. Pero como se facturó el 10% de la obra (C$ 500,000.00 / C$ 5,000,000.00 = 10%), se reconoce ingreso por el grado de avance real (10% × C$ 5,000,000.00 = C$ 500,000.00).\n3. Amortización del anticipo: de los C$ 500,000.00 facturados, C$ 100,000.00 se aplican a cancelar el anticipo recibido (20% de C$ 500,000.00 facturado = C$ 100,000.00 de anticipo amortizado).\n4. Se reconoce ingreso por obra devengada (C$ 500,000.00) y se descuenta el anticipo amortizado como parte del cobro.",
      asiento: [
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (anticipo recibido)", debe: 1000000.00, haber: 0 },
        { cuenta: "21821 - Pasivo Contractual - Anticipos Recibidos de Clientes (obra)", debe: 0, haber: 1000000.00 },
        { cuenta: "11521 - Inventario de Obras en Proceso - Vivienda X (costos incurridos)", debe: 400000.00, haber: 0 },
        { cuenta: "51611 - Materiales Directos de Construcción", debe: 0, haber: 200000.00 },
        { cuenta: "51621 - Mano de Obra Directa de Obra", debe: 0, haber: 150000.00 },
        { cuenta: "51631 - Costos Indirectos de Obra (CIF)", debe: 0, haber: 50000.00 },
        { cuenta: "11331 - Clientes por Contratos de Construcción (facturación avance)", debe: 500000.00, haber: 0 },
        { cuenta: "41111 - Ingresos por Contratos de Construcción (10% avance)", debe: 0, haber: 500000.00 },
        { cuenta: "21821 - Pasivo Contractual - Anticipos Recibidos (amortización 20% de facturación)", debe: 100000.00, haber: 0 },
        { cuenta: "11331 - Clientes por Contratos de Construcción (anticipo aplicado a la factura)", debe: 0, haber: 100000.00 },
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos y Otras Instituciones Financieras",
          debe: ["1,000,000.00"],
          haber: [],
          saldo: "Deudor: C$ 1,000,000.00",
        },
        {
          cuenta: "21821 Pasivo Contractual - Anticipos Recibidos",
          debe: ["100,000.00"],
          haber: ["1,000,000.00"],
          saldo: "Acreedor: C$ 900,000.00",
        },
        {
          cuenta: "11521 Inventario de Obras en Proceso - Vivienda X",
          debe: ["400,000.00"],
          haber: [],
          saldo: "Deudor: C$ 400,000.00",
        },
        {
          cuenta: "11331 Clientes por Contratos de Construcción",
          debe: ["500,000.00"],
          haber: ["100,000.00"],
          saldo: "Deudor: C$ 400,000.00",
        },
        {
          cuenta: "41111 Ingresos por Contratos de Construcción",
          debe: [],
          haber: ["500,000.00"],
          saldo: "Acreedor: C$ 500,000.00",
        },
      ],
    },
    {
      titulo: "Cálculo de grado de avance, reconocimiento de ingreso devengado y registro de retención en garantía",
      enunciado:
        "Una constructora tiene un contrato de edificio comercial por C$ 10,000,000.00. Al cierre del segundo mes, ha incurrido C$ 3,000,000.00 en costos y el costo total estimado es C$ 8,000,000.00. El grado de avance es 37.5%. Se factura al cliente un avance de C$ 3,500,000.00 con una retención en garantía del 10% (C$ 350,000.00 retenida, se paga neto C$ 3,150,000.00). El ingreso devengado del mes es C$ 1,750,000.00 y el costo de contrato reconocido del mes es C$ 1,400,000.00.",
      explicacion:
        "Paso 1 - Acumulación de costos del mes en obra en proceso: se cargan a 11521 los costos directos e indirectos incurridos en el periodo (materiales C$ 800,000.00, mano de obra directa C$ 500,000.00 y costos indirectos C$ 200,000.00), total C$ 1,500,000.00.\nPaso 2 - Reconocimiento de ingreso devengado y costo de contrato reconocido: se transfiere de obra en proceso a costo de ventas C$ 1,400,000.00 (costo reconocido del mes) y se registra el ingreso devengado de C$ 1,750,000.00. La diferencia entre lo facturado (C$ 3,500,000.00) y el ingreso devengado (C$ 1,750,000.00) se registra en 21531 como facturación anticipada / excedente de facturación sobre ingreso devengado.\nPaso 3 - Cobro de planilla con retención en garantía: se cobra el neto de C$ 3,150,000.00 en bancos y se registra la retención en garantía del 10% (C$ 350,000.00) como activo por cobrar (11332), liquidando la factura completa de C$ 3,500,000.00 contra el cliente.",
      asiento: [
        { cuenta: "11521 - Inventario de Obras en Proceso - Edificio Comercial (costos del mes)", debe: 1500000.00, haber: 0 },
        { cuenta: "51611 - Materiales Directos de Construcción", debe: 0, haber: 800000.00 },
        { cuenta: "51621 - Mano de Obra Directa de Obra", debe: 0, haber: 500000.00 },
        { cuenta: "51631 - Costos Indirectos de Obra (CIF)", debe: 0, haber: 200000.00 },
        { cuenta: "51111 - Costo de Contratos de Construcción (costo reconocido del mes)", debe: 1400000.00, haber: 0 },
        { cuenta: "11521 - Inventario de Obras en Proceso - Edificio Comercial (traslado a costo)", debe: 0, haber: 1400000.00 },
        { cuenta: "11331 - Clientes por Contratos de Construcción (facturación bruta)", debe: 3500000.00, haber: 0 },
        { cuenta: "41111 - Ingresos por Contratos de Construcción (ingreso devengado del mes)", debe: 0, haber: 1750000.00 },
        { cuenta: "21531 - Anticipos / Facturación Anticipada de Obra (diferencia facturada)", debe: 0, haber: 1750000.00 },
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (cobro neto 90%)", debe: 3150000.00, haber: 0 },
        { cuenta: "11332 - Retención en Garantía por Cobrar (10% del avance facturado)", debe: 350000.00, haber: 0 },
        { cuenta: "11331 - Clientes por Contratos de Construcción (liquidación de factura)", debe: 0, haber: 3500000.00 },
      ],
      cuentasT: [
        {
          cuenta: "11521 Inventario de Obras en Proceso - Edificio Comercial",
          debe: ["1,500,000.00"],
          haber: ["1,400,000.00"],
          saldo: "Deudor: C$ 100,000.00",
        },
        {
          cuenta: "51611 Materiales Directos de Construcción",
          debe: [],
          haber: ["800,000.00"],
          saldo: "Acreedor: C$ 800,000.00",
        },
        {
          cuenta: "51621 Mano de Obra Directa de Obra",
          debe: [],
          haber: ["500,000.00"],
          saldo: "Acreedor: C$ 500,000.00",
        },
        {
          cuenta: "51631 Costos Indirectos de Obra (CIF)",
          debe: [],
          haber: ["200,000.00"],
          saldo: "Acreedor: C$ 200,000.00",
        },
        {
          cuenta: "51111 Costo de Contratos de Construcción",
          debe: ["1,400,000.00"],
          haber: [],
          saldo: "Deudor: C$ 1,400,000.00",
        },
        {
          cuenta: "41111 Ingresos por Contratos de Construcción",
          debe: [],
          haber: ["1,750,000.00"],
          saldo: "Acreedor: C$ 1,750,000.00",
        },
        {
          cuenta: "21531 Anticipos / Facturación Anticipada de Obra",
          debe: [],
          haber: ["1,750,000.00"],
          saldo: "Acreedor: C$ 1,750,000.00",
        },
        {
          cuenta: "11331 Clientes por Contratos de Construcción",
          debe: ["3,500,000.00"],
          haber: ["3,500,000.00"],
          saldo: "Saldada: C$ 0.00",
        },
        {
          cuenta: "11332 Retención en Garantía por Cobrar",
          debe: ["350,000.00"],
          haber: [],
          saldo: "Deudor: C$ 350,000.00",
        },
        {
          cuenta: "11131 Bancos y Otras Instituciones Financieras",
          debe: ["3,150,000.00"],
          haber: [],
          saldo: "Deudor: C$ 3,150,000.00",
        },
      ],
    },
    {
      titulo: "Ajuste por incremento en costos estimados y reconocimiento de pérdida esperada en contrato oneroso",
      enunciado:
        "Una constructora tiene un contrato de carretera por C$ 20,000,000.00. Al mes 6, ha incurrido C$ 14,000,000.00 y estima que el costo total para completar subirá de C$ 18,000,000.00 a C$ 22,000,000.00 por incremento en precios de materiales. Como el costo total estimado (C$ 22,000,000.00) supera el precio del contrato (C$ 20,000,000.00), el contrato es oneroso con una pérdida esperada de C$ 2,000,000.00.",
      explicacion:
        "1. Determinación de contrato oneroso: costo total estimado (C$ 22,000,000.00) > precio del contrato (C$ 20,000,000.00) → pérdida esperada de C$ 2,000,000.00.\n2. Reconocimiento inmediato: la pérdida total esperada se reconoce en el estado de resultados del periodo actual, no al finalizar la obra.\n3. Se registra una provisión por pérdida en contrato de construcción y se ajusta el costo estimado a futuro, afectando el grado de avance y los ingresos futuros.\n4. El costo ya incurrido (C$ 14,000,000.00) se mantiene en obra en proceso; la provisión cubre la diferencia futura.",
      asiento: [
        { cuenta: "61711 - Pérdida Esperada en Contratos de Construcción Onerosos", debe: 2000000.00, haber: 0 },
        { cuenta: "21921 - Provision para Pérdidas en Contratos de Construcción", debe: 0, haber: 2000000.00 },
      ],
      cuentasT: [
        {
          cuenta: "61711 Pérdida Esperada en Contratos de Construcción Onerosos",
          debe: ["2,000,000.00"],
          haber: [],
          saldo: "Deudor: C$ 2,000,000.00",
        },
        {
          cuenta: "21921 Provision para Pérdidas en Contratos de Construcción",
          debe: [],
          haber: ["2,000,000.00"],
          saldo: "Acreedor: C$ 2,000,000.00",
        },
      ],
    },
  ],
  evaluacion: [
    {
      id: "carr-ce-u3-q1",
      pregunta:
        "¿Qué método se usa bajo NIIF 15 / Sección 23 NIIF PYMES para medir el progreso de un contrato de construcción cuando el cliente controla la obra a lo largo del tiempo?",
      opciones: [
        "Método del porcentaje de terminación basado en costos incurridos / costo total estimado",
        "Método de reconocimiento al finalizar la obra (método del contrato completado)",
        "Método de línea recta mensual independiente del avance",
        "Método de facturación mensual sin relación con costos",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "El método de los costos incurridos (costo incurrido a la fecha ÷ costo total estimado) es el más usado para medir el grado de avance y reconocer ingresos a lo largo del tiempo en contratos de construcción.",
    },
    {
      id: "carr-ce-u3-q2",
      pregunta:
        "¿Cómo se trata contablemente un anticipo recibido del cliente al iniciar una obra?",
      opciones: [
        "Como pasivo contractual (obligación de construir futura), no como ingreso",
        "Como ingreso inmediato al recibirlo",
        "Como reducción directa del costo de la obra",
        "Como activo por cobrar al cliente",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "El anticipo es una obligación de realizar la obra futura. Se registra como pasivo contractual y se amortiza a medida que se avanza en la construcción y se facturan los avances.",
    },
    {
      id: "carr-ce-u3-q3",
      pregunta:
        "Una constructora tiene un contrato por C$ 10,000,000. Ha incurrido C$ 3,000,000 y el costo total estimado es C$ 8,000,000. ¿Cuál es el grado de avance y los ingresos acumulados reconocidos?",
      opciones: [
        "37.5% y C$ 3,750,000.00",
        "30% y C$ 3,000,000.00",
        "37.5% y C$ 3,000,000.00",
        "80% y C$ 8,000,000.00",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Grado de avance = C$ 3,000,000 / C$ 8,000,000 = 37.5%. Ingresos acumulados reconocidos = 37.5% × C$ 10,000,000 = C$ 3,750,000.00.",
    },
    {
      id: "carr-ce-u3-q4",
      pregunta:
        "¿Qué es una retención en garantía en un contrato de construcción?",
      opciones: [
        "Un porcentaje (5%-10%) del valor de cada factura retenido por el contratante hasta la entrega final y aceptación de la obra",
        "Un pago anticipado del cliente antes de iniciar la obra",
        "Un descuento por pago pronto al contratista",
        "Un impuesto municipal sobre la construcción",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "La retención en garantía es un porcentaje del valor de cada factura que el contratante retiene como seguridad de que el contratista cumplirá con la obra y subsanará defectos durante el período de garantía. Se libera al finalizar la obra y vencer la garantía.",
    },
    {
      id: "carr-ce-u3-q5",
      pregunta:
        "¿Cuándo debe reconocerse una pérdida en un contrato de construcción oneroso?",
      opciones: [
        "Inmediatamente en el estado de resultados del periodo en que se identifica que los costos totales superarán los ingresos del contrato",
        "Solo al finalizar la obra cuando se conozca el costo real final",
        "Al cabo de 12 meses desde el inicio del contrato",
        "Nunca; las pérdidas de construcción no son deducibles",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Bajo NIIF 15 / Sección 23, si se espera que los costos totales del contrato superen los ingresos totales, la pérdida total esperada se reconoce de inmediato en el periodo en que se identifica, mediante una provisión por contratos onerosos.",
    },
    {
      id: "carr-ce-u3-q6",
      pregunta:
        "Una constructora tiene un contrato por C$ 20,000,000. El costo total estimado subió a C$ 22,000,000. ¿Cuál es la pérdida esperada del contrato oneroso?",
      opciones: ["C$ 2,000,000.00", "C$ 22,000,000.00", "C$ 20,000,000.00", "C$ 0.00"],
      respuestaCorrecta: 0,
      explicacion:
        "Pérdida esperada = Costo total estimado (C$ 22,000,000) - Precio del contrato (C$ 20,000,000) = C$ 2,000,000.00. Esta pérdida se reconoce inmediatamente en el estado de resultados.",
    },
    {
      id: "carr-ce-u3-q7",
      pregunta:
        "¿Qué cuenta del catálogo nicaragüense se usa para registrar el costo acumulado de una obra en proceso?",
      opciones: [
        "11521 Inventario de Productos en Proceso / Obras en Proceso",
        "12111 Bienes Inmuebles",
        "51611 Materiales Directos de Construcción",
        "21821 Pasivo Contractual - Anticipos Recibidos",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Los costos acumulados de una obra en construcción se acumulan en el inventario de productos en proceso (obra en proceso), cuenta 11521, hasta que se reconocen los ingresos y se traslada el costo reconocido al costo de ventas.",
    },
    {
      id: "carr-ce-u3-q8",
      pregunta:
        "¿Cómo se contabiliza el ingreso devengado de un mes en un contrato de construcción bajo el porcentaje de terminación?",
      opciones: [
        "Ingreso del mes = Ingresos acumulados reconocidos del mes actual menos ingresos acumulados reconocidos del mes anterior",
        "Ingreso del mes = total facturado al cliente en el mes",
        "Ingreso del mes = costo incurrido en el mes",
        "Ingreso del mes = precio del contrato dividido por meses de duración",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "El ingreso devengado del mes se calcula como la diferencia entre los ingresos acumulados reconocidos al cierre del mes actual y los ingresos acumulados reconocidos al cierre del mes anterior, basado en el cambio del grado de avance.",
    },
  ],
};
