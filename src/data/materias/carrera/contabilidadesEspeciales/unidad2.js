// src/data/materias/carrera/contabilidadesEspeciales/unidad2.js
// Nivel Universitario - Carrera - Unidad 2: Contabilidad de Cooperativas en Nicaragua (Ley 499 / CONACOOP)

export const unidad2 = {
  id: "carr-ce-u2",
  numero: 2,
  titulo: "Contabilidad de Cooperativas en Nicaragua",
  subtitulo:
    "Ley 499 y Reglamento, MEFCCA/CONACOOP, certificados de aportación e inversión, reservas irrepartibles, distribución de excedentes, tratamiento fiscal DGI",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      texto:
        "1. Marco Legal: Ley General de Cooperativas (Ley 499) y su Reglamento:\nEn Nicaragua, las cooperativas se rigen por la Ley No. 499, Ley General de Cooperativas, y su Reglamento. La supervisión recae en el Ministerio de la Economía Familiar, Comunitaria, Cooperativa y Asociativa (MEFCCA) y en la Comisión Nacional de Cooperativas (CONACOOP), ente que regula, inspecciona y otorga personería jurídica. Las cooperativas pueden ser de ahorro y crédito, agropecuarias, de consumo, de servicios, entre otras, y se constituyen con personería jurídica tras inscripción en CONACOOP.",
    },
    {
      tipo: "parrafo",
      texto:
        "2. Estructura Patrimonial Cooperativa:\nA diferencia de una sociedad mercantil, el patrimonio de una cooperativa se basa en Certificados de Aportación (capital social variable, reembolsable al retirarse el asociado), Certificados de Inversión (aportaciones voluntarias de asociados o terceros con retorno), y Reservas Irrepartibles obligatorias que no se distribuyen entre asociados: Reserva Legal, Fondo de Educación Cooperativa y Fondo de Previsión Social. Estas reservas son indivisibles y, en caso de disolución, se destinan a fines cooperativos afines, no a los asociados.",
    },
    {
      tipo: "parrafo",
      texto:
        "3. Distribución de Excedentes Netos del Ejercicio:\nLos excedentes netos (utilidades) de una cooperativa no se distribuyen como dividendos tradicionales. La Ley 499 establece que una parte se destina a reservas irrepartibles obligatorias y otra parte se distribuye a los asociados en proporción a sus operaciones con la cooperativa (retorno cooperativo), no en proporción al capital aportado. Es decir, el asociado que más compró, vendió o ahorró a través de la cooperativa recibe mayor retorno, independientemente de cuántos certificados de aportación tenga.",
    },
    {
      tipo: "parrafo",
      texto:
        "4. Tratamiento Fiscal Especial:\nLas cooperativas gozan de exenciones tributarias bajo la Ley 499 (por ejemplo, exención de ciertos impuestos municipales y nacionales sobre operaciones con asociados), pero actúan como agentes retenedores ante la DGI cuando pagan rentas a terceros no asociados (retención en la fuente del IR, IVA débito fiscal). Las operaciones con asociados no asociados tienen tratamientos diferentes: con asociados pueden estar exentas; con terceros no asociados se aplica la tributación ordinaria (IVA 15%, IR 30% vs PMD).",
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Jurídico: Ley 499 y CONACOOP",
      texto:
        "La Ley No. 499, Ley General de Cooperativas de Nicaragua, y su Reglamento establecen los principios cooperativos (adhesión voluntaria y abierta, gestión democrática, participación económica de los asociados, autonomía e independencia, educación y cooperación entre cooperativas, interés por la comunidad). CONACOOP es la entidad rectora que otorga personería jurídica, supervisa el cumplimiento y puede intervenir cooperativas en caso de irregularidades. MEFCCA coordina la política de economía familiar y cooperativa.",
      citas: ["LEY-499", "CONACOOP-REGLAMENTO"],
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Diferencia clave: Retorno Cooperativo vs. Dividendo",
      texto:
        "En una sociedad mercantil, el dividendo se reparte según las acciones poseídas (capital). En una cooperativa, el retorno a los asociados se reparte según las operaciones realizadas con la cooperativa (uso de los servicios). Un asociado con poco capital pero muchas operaciones puede recibir más retorno que un asociado con mucho capital pero pocas operaciones.",
      citas: ["LEY-499-EXCEDENTES"],
    },
  ],
  ejemplos: [
    {
      titulo: "Constitución de cooperativa con suscripción y pago de Certificados de Aportación",
      enunciado:
        "Se constituye una cooperativa agropecuaria de ahorro y crédito con 20 asociados fundadores. Cada asociado suscribe 10 Certificados de Aportación a C$ 1,000.00 cada uno (C$ 10,000.00 por asociado), total C$ 200,000.00. El 50% se paga en efectivo al momento de la constitución (C$ 100,000.00) y el 50% restante se compromete a pagar en un plazo de 6 meses (C$ 100,000.00 pendiente).",
      explicacion:
        "1. Se registran los Certificados de Aportación suscritos y pagados en efectivo como patrimonio de la cooperativa (crédito a cuenta de capital/aportes).\n2. Se registra la porción pendiente de pago como cuentas por cobrar a asociados (débito), ya que es un compromiso de pago futuro de los asociados.\n3. Al recibir los pagos pendientes, se baja la cuenta por cobrar y se aumenta la caja/bancos.",
      asiento: [
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (pago inicial 50%)", debe: 100000.00, haber: 0 },
        { cuenta: "11321 - Cuentas por Cobrar a Asociados (aporte pendiente 50%)", debe: 100000.00, haber: 0 },
        { cuenta: "31111 - Certificados de Aportación Suscritos y Pagados (capital variable)", debe: 0, haber: 200000.00 },
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos y Otras Instituciones Financieras",
          debe: ["100,000.00"],
          haber: [],
          saldo: "Deudor: C$ 100,000.00",
        },
        {
          cuenta: "11321 Cuentas por Cobrar a Asociados",
          debe: ["100,000.00"],
          haber: [],
          saldo: "Deudor: C$ 100,000.00",
        },
        {
          cuenta: "31111 Certificados de Aportación Suscritos y Pagados",
          debe: [],
          haber: ["200,000.00"],
          saldo: "Acreedor: C$ 200,000.00",
        },
      ],
    },
    {
      titulo: "Distribución de excedentes anuales aplicando porcentajes legales",
      enunciado:
        "Una cooperativa de ahorro y crédito cerró el ejercicio con excedentes netos de C$ 500,000.00. Según sus estatutos y la Ley 499, se destina: 10% a Reserva Legal (C$ 50,000.00), 5% a Fondo de Educación Cooperativa (C$ 25,000.00), 5% a Fondo de Previsión Social (C$ 25,000.00) y el 80% restante (C$ 400,000.00) se distribuye a los asociados como retorno cooperativo proporcional a sus operaciones.",
      explicacion:
        "1. Se segregan las reservas irrepartibles obligatorias: Reserva Legal, Fondo de Educación y Fondo de Previsión Social. Estas no se reparten entre asociados.\n2. El remanente (80% de los excedentes) se distribuye como retorno cooperativo a los asociados en proporción a sus operaciones con la cooperativa (volumen de compras, ventas, ahorros, créditos).\n3. El retorno a asociados se registra como pasivo por pagar hasta que se efectúe el abono en sus cuentas o se pague en efectivo.",
      asiento: [
        { cuenta: "62011 - Excedentes Netos del Ejercicio (distribución)", debe: 500000.00, haber: 0 },
        { cuenta: "31211 - Reserva Legal Irrepartible", debe: 0, haber: 50000.00 },
        { cuenta: "31221 - Fondo de Educación Cooperativa Irrepartible", debe: 0, haber: 25000.00 },
        { cuenta: "31231 - Fondo de Previsión Social Irrepartible", debe: 0, haber: 25000.00 },
        { cuenta: "21811 - Retorno Cooperativo por Pagar a Asociados", debe: 0, haber: 400000.00 },
      ],
      cuentasT: [
        {
          cuenta: "62011 Excedentes Netos del Ejercicio",
          debe: ["500,000.00"],
          haber: [],
          saldo: "Saldada: C$ 0.00",
        },
        {
          cuenta: "31211 Reserva Legal Irrepartible",
          debe: [],
          haber: ["50,000.00"],
          saldo: "Acreedor: C$ 50,000.00",
        },
        {
          cuenta: "31221 Fondo de Educación Cooperativa",
          debe: [],
          haber: ["25,000.00"],
          saldo: "Acreedor: C$ 25,000.00",
        },
        {
          cuenta: "31231 Fondo de Previsión Social",
          debe: [],
          haber: ["25,000.00"],
          saldo: "Acreedor: C$ 25,000.00",
        },
        {
          cuenta: "21811 Retorno Cooperativo por Pagar a Asociados",
          debe: [],
          haber: ["400,000.00"],
          saldo: "Acreedor: C$ 400,000.00",
        },
      ],
    },
    {
      titulo: "Operaciones con asociados vs. terceros no asociados y retenciones en la fuente",
      enunciado:
        "La cooperativa vende insumos agrícolas a un asociado por C$ 50,000.00 + IVA 15% (C$ 7,500.00), total C$ 57,500.00, pagado al contado. También presta servicios de almacenamiento a un tercero no asociado por C$ 30,000.00 + IVA 15% (C$ 4,500.00), total bruto C$ 34,500.00. El cliente tercero practica una retención en la fuente del IR del 10% sobre el monto sin IVA (C$ 3,000.00), por lo que el neto recibido en bancos es de C$ 31,500.00. La retención sufrida es un anticipo de impuesto a favor de la cooperativa (activo), no un pasivo.",
      explicacion:
        "1. Venta a asociado: se registra el ingreso por ventas (C$ 50,000.00) y el IVA débito fiscal (C$ 7,500.00), cobrado al contado en bancos (C$ 57,500.00).\n2. Venta a tercero no asociado: se registra el ingreso por servicios (C$ 30,000.00) y el IVA débito fiscal (C$ 4,500.00). El cliente retiene el 10% de IR sobre el monto sin IVA (C$ 3,000.00), que se registra como anticipo de impuesto retenido (activo 11421, debe), no como pasivo. El neto recibido en bancos es C$ 31,500.00.\n3. El IVA se declara en la VET mensual y la retención IR sufrida se acredita como anticipo contra el impuesto anual de la cooperativa.",
      asiento: [
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (venta asociado contado)", debe: 57500.00, haber: 0 },
        { cuenta: "41111 - Ingresos por Ventas a Asociados", debe: 0, haber: 50000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar (venta asociado)", debe: 0, haber: 7500.00 },
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (venta tercero neto)", debe: 31500.00, haber: 0 },
        { cuenta: "11421 - Anticipo IR Retenido por Terceros (10% sobre C$ 30,000)", debe: 3000.00, haber: 0 },
        { cuenta: "41211 - Ingresos por Servicios a Terceros No Asociados", debe: 0, haber: 30000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar (venta tercero)", debe: 0, haber: 4500.00 },
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos y Otras Instituciones Financieras",
          debe: ["57,500.00", "31,500.00"],
          haber: [],
          saldo: "Deudor: C$ 89,000.00",
        },
        {
          cuenta: "41111 Ingresos por Ventas a Asociados",
          debe: [],
          haber: ["50,000.00"],
          saldo: "Acreedor: C$ 50,000.00",
        },
        {
          cuenta: "21541 IVA Débito Fiscal por Pagar",
          debe: [],
          haber: ["7,500.00", "4,500.00"],
          saldo: "Acreedor: C$ 12,000.00",
        },
        {
          cuenta: "11421 Anticipo IR Retenido por Terceros",
          debe: ["3,000.00"],
          haber: [],
          saldo: "Deudor: C$ 3,000.00",
        },
        {
          cuenta: "41211 Ingresos por Servicios a Terceros No Asociados",
          debe: [],
          haber: ["30,000.00"],
          saldo: "Acreedor: C$ 30,000.00",
        },
      ],
    },
  ],
  evaluacion: [
    {
      id: "carr-ce-u2-q1",
      pregunta: "¿Qué entidad otorga personería jurídica y supervisa a las cooperativas en Nicaragua?",
      opciones: [
        "CONACOOP (Comisión Nacional de Cooperativas)",
        "DGI (Dirección General de Ingresos)",
        "SIBOIF (Superintendencia de Bancos)",
        "MEFCCA solo, sin CONACOOP",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "CONACOOP es la entidad rectora que otorga personería jurídica, regula, inspecciona y supervisa a las cooperativas en Nicaragua bajo la Ley 499 y su Reglamento.",
    },
    {
      id: "carr-ce-u2-q2",
      pregunta: "¿Cuál es la diferencia principal entre el patrimonio de una cooperativa y el de una sociedad mercantil?",
      opciones: [
        "La cooperativa usa Certificados de Aportación (capital variable reembolsable) y reservas irrepartibles, no acciones",
        "La cooperativa no tiene patrimonio",
        "El patrimonio de la cooperativa se divide según las acciones poseídas",
        "Las reservas de la cooperativa se reparten como dividendos al finalizar el año",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "En una cooperativa el capital es variable (Certificados de Aportación reembolsables al retirarse el asociado) y existen reservas irrepartibles (Legal, Educación, Previsión Social) que no se distribuyen entre asociados.",
    },
    {
      id: "carr-ce-u2-q3",
      pregunta: "¿Cómo se distribuyen los excedentes netos de una cooperativa según la Ley 499?",
      opciones: [
        "Parte a reservas irrepartibles obligatorias y parte como retorno cooperativo proporcional a las operaciones con la cooperativa",
        "Todo se reparte en proporción al capital aportado por cada asociado",
        "Todo se queda en la cooperativa como reserva general",
        "Se distribuye solo entre la junta directiva",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Los excedentes se distribuyen: una parte va a reservas irrepartibles obligatorias (Legal, Educación, Previsión Social) y el remanente se reparte como retorno cooperativo según las operaciones (compras, ventas, ahorros) de cada asociado con la cooperativa, no según su capital.",
    },
    {
      id: "carr-ce-u2-q4",
      pregunta: "¿Qué son los Certificados de Inversión en una cooperativa?",
      opciones: [
        "Aportaciones voluntarias de asociados o terceros con retorno, distintas al capital social",
        "Bonos de deuda a largo plazo emitidos al Estado",
        "Acciones de la cooperativa negociables en bolsa",
        "Certificados de depósito a plazo fijo del BCN",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Los Certificados de Inversión son aportaciones voluntarias (no son el capital social obligatorio) que asociados o terceros pueden hacer a la cooperativa a cambio de un retorno pactado. No confieren derechos de voto ni son parte del capital social variable.",
    },
    {
      id: "carr-ce-u2-q5",
      pregunta:
        "Una cooperativa tiene excedentes netos de C$ 100,000.00. Si destina 10% a Reserva Legal, 5% a Fondo de Educación y 5% a Fondo de Previsión Social, ¿cuánto queda para retorno a asociados?",
      opciones: ["C$ 80,000.00", "C$ 100,000.00", "C$ 20,000.00", "C$ 95,000.00"],
      respuestaCorrecta: 0,
      explicacion:
        "Reserva Legal: C$ 10,000 (10%). Fondo Educación: C$ 5,000 (5%). Fondo Previsión: C$ 5,000 (5%). Total reservas: C$ 20,000. Retorno a asociados: C$ 100,000 - C$ 20,000 = C$ 80,000 (80%).",
    },
    {
      id: "carr-ce-u2-q6",
      pregunta:
        "¿Cómo se trata fiscalmente la venta de insumos a un asociado vs. a un tercero no asociado bajo la Ley 499?",
      opciones: [
        "Con asociados puede haber exenciones; con terceros no asociados se aplica tributación ordinaria (IVA 15%, IR)",
        "Ambas se tratan igual: siempre exentas",
        "Con asociados se paga más impuesto que con terceros",
        "Solo se cobra IVA a asociados, nunca a terceros",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "La Ley 499 otorga beneficios fiscales a las operaciones cooperativas con sus asociados (posibles exenciones), pero las operaciones con terceros no asociados se gravan bajo las reglas ordinarias (IVA 15%, IR 30% o PMD, retenciones en la fuente).",
    },
    {
      id: "carr-ce-u2-q7",
      pregunta: "¿Qué son las Reservas Irrepartibles en una cooperativa?",
      opciones: [
        "Fondos de reserva que no se distribuyen entre asociados y, al disolverse, se destinan a fines cooperativos afines",
        "Reservas que se reparten como bonos al final del año",
        "Capital aportado que se devuelve al asociado al retirarse",
        "Ganancias retenidas temporalmente por la junta directiva",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Las Reservas Irrepartibles (Legal, Educación Cooperativa, Previsión Social) son fondos obligatorios que no se distribuyen entre los asociados. En caso de disolución de la cooperativa, se destinan a otras cooperativas o fines cooperativos afines, nunca se reparten entre los ex-asociados.",
    },
    {
      id: "carr-ce-u2-q8",
      pregunta:
        "Una cooperativa retiene el 10% de IR sobre servicios prestados a un tercero no asociado por C$ 30,000.00 (sin IVA). ¿Cuánto se retiene y enterará a la DGI?",
      opciones: ["C$ 3,000.00", "C$ 3,450.00", "C$ 30,000.00", "C$ 1,500.00"],
      respuestaCorrecta: 0,
      explicacion:
        "La retención IR del 10% se calcula sobre el monto sin IVA (base gravable). C$ 30,000 × 10% = C$ 3,000.00. El IVA se calcula por separado y no forma parte de la base de la retención de IR sobre servicios.",
    },
  ],
};
