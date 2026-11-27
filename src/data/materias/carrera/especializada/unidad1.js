// src/data/materias/carrera/especializada/unidad1.js
// Nivel Universitario - Carrera - Unidad 1: Contabilidad Bancaria y Financiera (SIBOIF / MUC)

export const unidad1 = {
  id: "carr-esp-u1",
  numero: 1,
  titulo: "Contabilidad Bancaria y Financiera (SIBOIF / MUC)",
  subtitulo: "Regulación prudencial en Nicaragua, Manual Único de Cuentas, encaje legal BCN, cartera de créditos, provisiones y captaciones",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco Regulatorio del Sistema Financiero Nacional (SIBOIF y BCN) y estructura del Manual Único de Cuentas (MUC):\nEn Nicaragua, el sistema financiero se rige por la Ley No. 561, Ley General de Bancos, Instituciones Financieras y Grupos Financieros, y es supervisado por la Superintendencia de Bancos y Otras Instituciones Financieras (SIBOIF), mientras que el Banco Central de Nicaragua (BCN) es el ente rector de la política monetaria, cambiaria y crediticia. La SIBOIF emite las Normas Prudenciales que regulan el encaje legal, la cartera de créditos, las provisiones, los límites de concentración de riesgo, el gobierno corporativo y la solvencia de bancos, financieras, cooperativas de ahorro y crédito, sociedades de leasing, factoring y casas de cambio. El BCN fija el tipo de cambio de córdoba frente al dólar, administra las reservas internacionales, opera como banco de bancos y administra el depósito de encaje legal de todas las entidades del Sistema Financiero Nacional.\nToda institución supervisada debe llevar su contabilidad conforme al Manual Único de Cuentas (MUC), estructura decimal obligatoria organizada en siete clases principales: Clase 1 Activo (naturaleza deudora), Clase 2 Pasivo (naturaleza acreedora), Clase 3 Patrimonio o Capital Contable (naturaleza acreedora), Clase 4 Gastos (naturaleza deudora), Clase 5 Ingresos (naturaleza acreedora), Clase 6 Cuentas Contingentes y Clase 7 Cuentas de Orden. Cada clase se desglosa en subclases, grupos, cuentas y subcuentas de cinco dígitos; el primer dígito identifica la naturaleza patrimonial de la cuenta, lo que permite presentar estados financieros uniformes ante la SIBOIF y el BCN expresados en Córdobas (C$) y en Dólares Estadounidenses (US$)."
    },
    {
      tipo: "parrafo",
      texto: "2. Inversiones en naturaleza bancaria y presentación del balance por liquidez:\nA diferencia de una empresa comercial, la naturaleza bancaria invierte el orden tradicional de presentación del balance general: los activos de mayor liquidez se ubican primero, comenzando por Disponibilidades (caja y bancos propios), seguido del Encaje Legal depositado en el Banco Central de Nicaragua, inversiones en títulos valores, operaciones de crédito y finalmente activos no corrientes. En el lado de los pasivos, las Obligaciones con el Público se presentan primero (depósitos a la vista, de ahorro y certificados a plazo fijo), seguidas de los financiamientos recibidos del BCN y otras instituciones, el patrimonio y las cuentas de orden.\nEsta presentación responde a que el negocio bancario es de intermediación financiera: captura recursos del público mediante operaciones pasivas y los coloca mediante operaciones activas, manteniendo encajes y reservas prudenciales exigidos por la SIBOIF y el BCN. Las inversiones de liquidez inmediata se clasifican según su vencimiento y su calidad crediticia, valorándose a costo amortizado o valor razonable según su clasificación contable en el MUC, con reconocimiento de rendimientos por el método del devengo."
    },
    {
      tipo: "parrafo",
      texto: "3. Encaje Legal en moneda nacional y extranjera del Banco Central de Nicaragua:\nEl encaje legal es el depósito obligatorio que las entidades del Sistema Financiero Nacional deben mantener en el Banco Central de Nicaragua, calculado sobre la base de sus captaciones del público, tanto en moneda nacional (Córdobas C$) como en moneda extranjera (Dólares US$). El BCN establece el porcentaje de encaje por moneda y por tipo de depósito, y las entidades deben cumplir el requerimiento en promedio catorcenal: durante cada quincena se evalúa el saldo promedio del encaje contra el requerimiento calculado sobre el promedio de las bases de captación del período.\nEl cálculo del requerimiento catorcenal se obtiene multiplicando la base de captación promedio (depósitos a la vista, de ahorro y a plazo fijo, entre otros) por el porcentaje de encaje vigente para cada moneda. El cumplimiento se mide comparando el saldo promedio real mantenido en la cuenta de encaje del BCN con el requerimiento determinado. Cuando el saldo promedio es inferior al requerimiento, existe desencaje y el BCN aplica multas proporcionales al monto no cumplido y a los días de incumplimiento, además de exigir la regularización inmediata del depósito. El encaje no remunerado o parcialmente remunerado representa un costo de oportunidad para la entidad, por lo que su administración eficiente forma parte central de la gestión de activos y pasivos bancarios."
    },
    {
      tipo: "parrafo",
      texto: "4. Cartera de Créditos: estados, devengo de intereses, suspensión del reconocimiento de ingresos y clasificación de riesgo de deudores:\nLa cartera de créditos de una entidad financiera se clasifica según su estado de pago en: Vigente (cumple con sus obligaciones en los términos pactados), Prorrogada (se extiende el plazo original sin incumplimiento previo, bajo condiciones de la SIBOIF), Reestructurada (se modifican plazo, tasa o cuotas por deterioro de la capacidad de pago del deudor), Vencida (no se pagó el capital o los intereses en la fecha de vencimiento pactada) y en Cobro Judicial (se inicia proceso ejecutivo o de cobro judicial para recuperar el crédito).\nEl reconocimiento de ingresos por intereses sigue el criterio del devengo: se reconocen a medida que se generan mientras el crédito esté vigente. Cuando un crédito entra en mora mayor a 90 días, la entidad debe suspender el reconocimiento de intereses devengados y no contabilizarlos como ingreso hasta que se efectúe el pago real, evitando el reconocimiento ficticio de utilidades. Los intereses devengados y no pagados se mueven a cuentas de orden o se contraprovisionan según las Normas Prudenciales de la SIBOIF.\nLas Normas Prudenciales de la SIBOIF establecen cinco categorías de riesgo de deudores con sus porcentajes mínimos de provisión sobre el saldo de capital de cada operación: Categoría A Riesgo Normal, del 0 % al 1 %; Categoría B Riesgo Potencial, del 5 % al 20 %; Categoría C Riesgo Real, del 25 % al 50 %; Categoría D Dudosa Recuperación, del 55 % al 85 %; Categoría E Irrecuperable, del 100 %. La categoría se asigna considerando el comportamiento de pago, la situación financiera del deudor, las garantías o colateral y los indicadores macroeconómicos, y la provisión se registra como gasto en el estado de resultados y como cuenta de valuación que reduce el activo en el balance general.\nLos créditos en Categorías D y E requieren seguimiento intensivo, constitución de provisiones crecientes y, en la mayoría de los casos, el inicio de acciones de cobro judicial para preservar la cobertura del crédito y la solvencia de la entidad financiera supervisada."
    },
    {
      tipo: "parrafo",
      texto: "5. Operaciones Pasivas y cálculo del diferencial cambiario diario:\nLas operaciones pasivas son la captura de recursos del público mediante depósitos a la vista (disponibles inmediatamente mediante cheque o transferencia, sin plazo fijo y con remuneración nula o mínima), depósitos de ahorro (retiros limitados, remuneración modesta y libre disposición con restricciones) y certificados a plazo fijo (recursos inmovilizados por un plazo acordado con tasa de interés pactada, cancelables antes del vencimiento con penalidades según el contrato). Estas captaciones forman la base de financiamiento de las operaciones activas y constituyen la base de cálculo del encaje legal ante el Banco Central de Nicaragua.\nDado que el sistema financiero nicaragüense opera en dos monedas, Córdobas (C$) y Dólares (US$), las entidades mantienen activos y pasivos monetarios en ambas divisas. El diferencial cambiario diario se calcula comparando el valor de los activos monetarios en moneda extranjera con el valor de los pasivos monetarios en moneda extranjera, valorados ambos al tipo de cambio de referencia del BCN del día. La posición neta en moneda extranjera se valúa en Córdobas al tipo de cambio diario, y la diferencia entre la entrada y salida de divisas genera una ganancia o pérdida cambiaria que se reconoce en el estado de resultados del ejercicio, afectando el patrimonio y los requerimientos de encaje y liquidez en moneda extranjera."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Jurídico: Ley 561 y Normas Prudenciales de la SIBOIF",
      texto: "La Ley No. 561, Ley General de Bancos, Instituciones Financieras y Grupos Financieros, otorga a la SIBOIF la facultad de emitir Normas Prudenciales obligatorias sobre encaje legal, clasificación de cartera, provisiones para créditos, límites de exposición por deudor y grupos económicos, fondos propios mínimos y gobierno corporativo. El incumplimiento de estas normas acree sanciones administrativas, multas, intervención o la revocación de la licencia para operar en el Sistema Financiero Nacional de Nicaragua. La contabilidad de las entidades debe ceñirse al Manual Único de Cuentas (MUC) y reportarse periódicamente a la SIBOIF y al Banco Central de Nicaragua en Córdobas y Dólares.",
      citas: ["SIBOIF-MUC", "SIBOIF-NORMAS-PRUDENCIALES"]
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Control de mora y provisión prudencial",
      texto: "Monitoree diariamente los créditos que se aproximan a los 90 días de mora: antes de ese vencimiento, active gestiones de cobro, reestructuración o cobro judicial para evitar la suspensión del devengo de intereses y el salto a categorías de riesgo superiores. Recuerde que las provisiones de la Categoría E llegan al 100 % del capital de la operación, lo que impacta directamente el resultado del ejercicio y los fondos propios de la entidad.",
      citas: ["SIBOIF-CART"]
    }
  ],
  ejemplos: [
    {
      titulo: "Apertura de cuenta de ahorro y depósito a plazo fijo en Córdobas con mantenimiento de valor",
      enunciado: "Un cliente deposita en el banco C$ 100,000.00 en una cuenta de ahorro y C$ 200,000.00 en un Certificado de Depósito a Plazo Fijo (CDP) a 180 días, tasa 6% anual, ambos en Córdobas. El banco constituye el encaje legal del 12% ante el BCN sobre el total captado (C$ 36,000.00). Al cierre del mes se acredita al depositante el interés devengado del CDP (mantenimiento de valor) por C$ 3,000.00.",
      explicacion: "1. Captación: se recibe efectivo en bancos y se reconocen las obligaciones con el público en cuenta de ahorro y depósito a plazo fijo.\n2. Encaje legal: se deposita el 12% del total captado (C$ 36,000.00) en la cuenta de encaje del BCN, disminuyendo la caja/bancos del banco.\n3. Mantenimiento de valor: se acredita el interés devengado del plazo fijo como gasto por intereses de depósitos y se aumenta la obligación con el cuentahabiente.",
      asiento: [
        { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 300000.00, haber: 0 },
        { cuenta: "21312 - Obligaciones con el Público (Depósitos de Ahorro)", debe: 0, haber: 100000.00 },
        { cuenta: "21313 - Obligaciones con el Público (Depósitos a Plazo Fijo)", debe: 0, haber: 200000.00 },
        { cuenta: "11211 - Fondos en el Banco Central de Nicaragua (Encaje Legal)", debe: 36000.00, haber: 0 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (constitución de encaje)", debe: 0, haber: 36000.00 },
        { cuenta: "61212 - Gastos por Intereses de Depósitos (mantenimiento de valor)", debe: 3000.00, haber: 0 },
        { cuenta: "21313 - Obligaciones con el Público (Depósitos a Plazo Fijo, interés acreditado)", debe: 0, haber: 3000.00 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos e Instituciones Financieras", debe: ["300,000.00"], haber: ["36,000.00"], saldo: "Deudor: C$ 264,000.00" },
        { cuenta: "21312 Obligaciones con el Público (Depósitos de Ahorro)", debe: [], haber: ["100,000.00"], saldo: "Acreedor: C$ 100,000.00" },
        { cuenta: "21313 Obligaciones con el Público (Depósitos a Plazo Fijo)", debe: [], haber: ["200,000.00", "3,000.00"], saldo: "Acreedor: C$ 203,000.00" },
        { cuenta: "11211 Fondos en el BCN (Encaje Legal)", debe: ["36,000.00"], haber: [], saldo: "Deudor: C$ 36,000.00" },
        { cuenta: "61212 Gastos por Intereses de Depósitos", debe: ["3,000.00"], haber: [], saldo: "Deudor: C$ 3,000.00" }
      ]
    },
    {
      titulo: "Otorgamiento y desembolso de préstamo comercial con comisión de apertura",
      enunciado: "El banco otorga un préstamo comercial de C$ 500,000.00 a una empresa a 12 meses, tasa 12% anual. Cobra una comisión de apertura del 1% (C$ 5,000.00) y desembolsa el neto de C$ 495,000.00 a la cuenta corriente del cliente en Córdobas.",
      explicacion: "1. Se registra el crédito otorgado como activo de cartera por el valor nominal completo (C$ 500,000.00).\n2. Se desembolsa al cliente el neto tras retener la comisión de apertura (C$ 495,000.00), disminuyendo los fondos disponibles del banco.\n3. Se reconoce el ingreso por comisión de apertura cobrada al cliente.",
      asiento: [
        { cuenta: "11411 - Cartera de Créditos Comerciales (préstamo otorgado)", debe: 500000.00, haber: 0 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (desembolso neto al cliente)", debe: 0, haber: 495000.00 },
        { cuenta: "51112 - Ingresos por Comisiones Bancarias (apertura 1%)", debe: 0, haber: 5000.00 }
      ],
      cuentasT: [
        { cuenta: "11411 Cartera de Créditos Comerciales", debe: ["500,000.00"], haber: [], saldo: "Deudor: C$ 500,000.00" },
        { cuenta: "11131 Bancos e Instituciones Financieras", debe: [], haber: ["495,000.00"], saldo: "Acreedor: C$ 495,000.00" },
        { cuenta: "51112 Ingresos por Comisiones Bancarias", debe: [], haber: ["5,000.00"], saldo: "Acreedor: C$ 5,000.00" }
      ]
    },
    {
      titulo: "Devengo mensual de intereses corrientes y traslado a cartera vencida con suspensión de intereses",
      enunciado: "Un crédito comercial vigente de C$ 100,000.00 a tasa 12% anual devenga intereses mensuales de C$ 1,000.00. Al cuarto mes el cliente deja de pagar y el crédito acumula 95 días de mora; se traslada a cartera vencida y se suspende el reconocimiento de intereses por superar los 90 días de mora. Los intereses devengados y no cobrados de C$ 3,000.00 se dejan de reconocer como ingreso.",
      explicacion: "1. Devengo mensual de intereses corrientes mientras el crédito está vigente: se reconoce el derecho de cobro y el ingreso por intereses.\n2. Traslado a cartera vencida: al incumplirse el pago, el saldo de capital se reclasifica de cartera comercial a cartera vencida.\n3. Suspensión del reconocimiento de intereses: al superar los 90 días de mora, se revierten los intereses devengados no cobrados del estado de resultados y se eliminan del derecho de cobro.",
      asiento: [
        { cuenta: "11413 - Intereses Devengados a Cobrar (devengo 3 meses)", debe: 3000.00, haber: 0 },
        { cuenta: "41212 - Ingresos por Intereses de Cartera (devengo corriente)", debe: 0, haber: 3000.00 },
        { cuenta: "11412 - Cartera de Créditos Vencida (traslado de capital)", debe: 100000.00, haber: 0 },
        { cuenta: "11411 - Cartera de Créditos Comerciales (salida de cartera vigente)", debe: 0, haber: 100000.00 },
        { cuenta: "41212 - Ingresos por Intereses de Cartera (suspensión por mora > 90 días)", debe: 3000.00, haber: 0 },
        { cuenta: "11413 - Intereses Devengados a Cobrar (eliminación por suspensión)", debe: 0, haber: 3000.00 }
      ],
      cuentasT: [
        { cuenta: "11411 Cartera de Créditos Comerciales", debe: ["100,000.00"], haber: ["100,000.00"], saldo: "Saldada: C$ 0.00" },
        { cuenta: "11412 Cartera de Créditos Vencida", debe: ["100,000.00"], haber: [], saldo: "Deudor: C$ 100,000.00" },
        { cuenta: "11413 Intereses Devengados a Cobrar", debe: ["3,000.00"], haber: ["3,000.00"], saldo: "Saldada: C$ 0.00" },
        { cuenta: "41212 Ingresos por Intereses de Cartera", debe: ["3,000.00"], haber: ["3,000.00"], saldo: "Saldado: C$ 0.00" }
      ]
    },
    {
      titulo: "Cálculo y registro de provisión por deterioro de cartera según clasificación SIBOIF categorías A a E",
      enunciado: "Al cierre mensual el banco evalúa su cartera de créditos: C$ 10,000,000.00 en Categoría A (Riesgo Normal, 1%), C$ 2,000,000.00 en Categoría B (Riesgo Potencial, 5%), C$ 1,000,000.00 en Categoría C (Riesgo Real, 20%), C$ 500,000.00 en Categoría D (Dudosa Recuperación, 50%) y C$ 300,000.00 en Categoría E (Irrecuperable, 100%). Se calcula la provisión total requerida y se registra el gasto.",
      explicacion: "Provisiones por categoría: A: C$ 10,000,000 × 1% = C$ 100,000; B: C$ 2,000,000 × 5% = C$ 100,000; C: C$ 1,000,000 × 20% = C$ 200,000; D: C$ 500,000 × 50% = C$ 250,000; E: C$ 300,000 × 100% = C$ 300,000. Total provisión requerida: C$ 950,000.00. Se registra como gasto de provisión de cartera y como cuenta de valuación complementaria de activo que reduce el valor neto de la cartera.",
      asiento: [
        { cuenta: "61114 - Gastos por Provisiones de Cartera de Créditos", debe: 950000.00, haber: 0 },
        { cuenta: "11391 - Provisión Acumulada para Créditos Incobrables [CR]", debe: 0, haber: 950000.00 }
      ],
      cuentasT: [
        { cuenta: "61114 Gastos por Provisiones de Cartera de Créditos", debe: ["950,000.00"], haber: [], saldo: "Deudor: C$ 950,000.00" },
        { cuenta: "11391 Provisión Acumulada para Créditos Incobrables [CR]", debe: [], haber: ["950,000.00"], saldo: "Acreedor: C$ 950,000.00" }
      ]
    },
    {
      titulo: "Ajuste por diferencial cambiario diario BCN sobre saldos en dólares",
      enunciado: "El banco mantiene activos monetarios en dólares por US$ 1,000,000.00 (créditos en moneda extranjera) y pasivos monetarios en dólares por US$ 800,000.00 (depósitos del público en dólares), con una posición neta acreedora en dólares de US$ 200,000.00. El tipo de cambio de referencia del BCN pasa de C$ 36.50 por US$ (día 1) a C$ 36.80 por US$ (día 2), es decir, se devalúa el córdoba. Se ajusta la diferencia cambiaria diaria.",
      explicacion: "1. Revaluación del activo en dólares: US$ 1,000,000 × (36.80 - 36.50) = aumento de C$ 300,000.00 en el valor en córdobas de los créditos en dólares.\n2. Revaluación del pasivo en dólares: US$ 800,000 × (36.80 - 36.50) = aumento de C$ 240,000.00 en el valor en córdobas de los depósitos en dólares.\n3. Diferencial neto: como la posición neta es acreedora en dólares (más pasivo que activo en moneda extranjera) y se devalúa el córdoba, se reconoce una ganancia cambiaria neta de C$ 60,000.00 en el estado de resultados.",
      asiento: [
        { cuenta: "11411 - Cartera de Créditos en Moneda Extranjera (revaluación día 2)", debe: 300000.00, haber: 0 },
        { cuenta: "21313 - Obligaciones con el Público en Moneda Extranjera (revaluación depósitos dólares)", debe: 0, haber: 240000.00 },
        { cuenta: "71211 - Ganancia por Diferencia Cambiaria (ajuste diario BCN)", debe: 0, haber: 60000.00 }
      ],
      cuentasT: [
        { cuenta: "11411 Cartera de Créditos en Moneda Extranjera", debe: ["300,000.00"], haber: [], saldo: "Deudor: C$ 300,000.00" },
        { cuenta: "21313 Obligaciones con el Público en Moneda Extranjera", debe: [], haber: ["240,000.00"], saldo: "Acreedor: C$ 240,000.00" },
        { cuenta: "71211 Ganancia por Diferencia Cambiaria", debe: [], haber: ["60,000.00"], saldo: "Acreedor: C$ 60,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-esp-u1-q1",
      pregunta: "¿Cuál es la función principal de la Superintendencia de Bancos y Otras Instituciones Financieras (SIBOIF) en Nicaragua?",
      opciones: [
        "Supervisar y regular a bancos, financieras y otras instituciones del sistema financiero bajo la Ley 561",
        "Emitir billetes y monedas de Córdobas",
        "Cobrar impuestos y retenciones a la DGI",
        "Operar como banco comercial del público"
      ],
      respuestaCorrecta: 0,
      explicacion: "La SIBOIF es el ente regulador y supervisor del sistema financiero nicaragüense, facultado por la Ley No. 561 para emitir Normas Prudenciales y velar por la solvencia de las entidades supervisadas."
    },
    {
      id: "carr-esp-u1-q2",
      pregunta: "¿Qué entidad fija el tipo de cambio de referencia y administra el encaje legal en Nicaragua?",
      opciones: [
        "El Banco Central de Nicaragua (BCN)",
        "La Superintendencia de Bancos (SIBOIF)",
        "La Dirección General de Ingresos (DGI)",
        "El Ministerio de Hacienda y Crédito Público"
      ],
      respuestaCorrecta: 0,
      explicacion: "El BCN es el ente rector de la política monetaria, cambiaria y crediticia; fija el tipo de cambio y administra los depósitos de encaje legal de las entidades del sistema financiero."
    },
    {
      id: "carr-esp-u1-q3",
      pregunta: "¿Cuál es el orden correcto de las siete clases principales del Manual Único de Cuentas (MUC)?",
      opciones: [
        "1 Activo, 2 Pasivo, 3 Patrimonio, 4 Gastos, 5 Ingresos, 6 Cuentas Contingentes, 7 Cuentas de Orden",
        "1 Activo, 2 Pasivo, 3 Patrimonio, 4 Ingresos, 5 Gastos, 6 Cuentas de Orden, 7 Cuentas Contingentes",
        "1 Gastos, 2 Ingresos, 3 Activo, 4 Pasivo, 5 Patrimonio, 6 Contingentes, 7 de Orden",
        "1 Patrimonio, 2 Activo, 3 Pasivo, 4 Gastos, 5 Ingresos, 6 de Orden, 7 Contingentes"
      ],
      respuestaCorrecta: 0,
      explicacion: "El MUC organiza la estructura decimal en: Clase 1 Activo, Clase 2 Pasivo, Clase 3 Patrimonio, Clase 4 Gastos, Clase 5 Ingresos, Clase 6 Cuentas Contingentes y Clase 7 Cuentas de Orden."
    },
    {
      id: "carr-esp-u1-q4",
      pregunta: "¿Cómo se presentan los activos en el balance general de una entidad bancaria por su naturaleza?",
      opciones: [
        "De mayor liquidez primero, comenzando por Disponibilidades y Encaje Legal en el BCN",
        "De menor liquidez primero, comenzando por activos no corrientes",
        "En orden alfabético por nombre de cuenta",
        "Solo se presentan los activos en dólares"
      ],
      respuestaCorrecta: 0,
      explicacion: "Por naturaleza bancaria, el balance se invierte: activos de mayor liquidez primero (Disponibilidades, Encaje Legal, inversiones, cartera) y pasivos comenzando por las Obligaciones con el Público."
    },
    {
      id: "carr-esp-u1-q5",
      pregunta: "¿En qué parte del balance y en qué orden se presentan las Obligaciones con el Público en una entidad bancaria?",
      opciones: [
        "En el Pasivo, presentando primero depósitos a la vista, de ahorro y certificados a plazo fijo",
        "En el Activo, como inversiones de liquidez",
        "En el Patrimonio, como reservas del banco",
        "En las Cuentas de Orden, como compromisos contingentes"
      ],
      respuestaCorrecta: 0,
      explicacion: "Las Obligaciones con el Público (captaciones) son pasivos del banco y se presentan primero en el lado del pasivo del balance bancario, antes de otros financiamientos y el patrimonio."
    },
    {
      id: "carr-esp-u1-q6",
      pregunta: "¿Cómo se calcula el requerimiento de encaje legal en promedio catorcenal ante el BCN?",
      opciones: [
        "Multiplicando la base de captación promedio del período por el porcentaje de encaje vigente para cada moneda",
        "Sumando el saldo final de cada día del mes sin promedio",
        "Aplicando un 100% fijo sobre todos los depósitos",
        "Solo sobre depósitos en moneda extranjera"
      ],
      respuestaCorrecta: 0,
      explicacion: "El requerimiento catorcenal se obtiene multiplicando la base de captación promedio (depósitos a la vista, ahorro y plazo fijo) por el porcentaje de encaje vigente establecida por el BCN para cada moneda."
    },
    {
      id: "carr-esp-u1-q7",
      pregunta: "¿Qué sucede cuando el saldo promedio de encaje real es inferior al requerimiento determinado por el BCN?",
      opciones: [
        "Existe desencaje y el BCN aplica multas proporcionales al monto no cumplido y a los días de incumplimiento, exigiendo regularización inmediata",
        "El banco recibe un bono por ahorrar encaje",
        "No tiene consecuencia porque el encaje es solo referencial",
        "Se transfiere automáticamente el diferencial al patrimonio"
      ],
      respuestaCorrecta: 0,
      explicacion: "El desencaje (saldo promedio inferior al requerimiento) genera multas del BCN proporcionales al monto no cumplido y a los días de incumplimiento, además de la obligación de regularizar el depósito de inmediato."
    },
    {
      id: "carr-esp-u1-q8",
      pregunta: "¿Cuándo debe suspenderse el reconocimiento de intereses de un crédito bancario según las Normas Prudenciales de la SIBOIF?",
      opciones: [
        "Cuando el crédito entra en mora mayor a 90 días",
        "Solo cuando el cliente solicita la suspensión por escrito",
        "Al momento del vencimiento del crédito, aunque esté al día",
        "Nunca; los intereses siempre se reconocen por devengo"
      ],
      respuestaCorrecta: 0,
      explicacion: "Cuando un crédito entra en mora mayor a 90 días, la entidad debe suspender el reconocimiento de intereses devengados y no contabilizarlos como ingreso hasta que se efectúe el pago real."
    },
    {
      id: "carr-esp-u1-q9",
      pregunta: "¿Cuál es el porcentaje mínimo de provisión prudencial para un deudor clasificado en Categoría E (Irrecuperable) según la SIBOIF?",
      opciones: [
        "100% del saldo de capital de la operación",
        "1%",
        "20%",
        "50%"
      ],
      respuestaCorrecta: 0,
      explicacion: "La escala SIBOIF establece: A (0%-1%), B (5%-20%), C (25%-50%), D (55%-85%) y E (100%). La Categoría E requiere provisionar el 100% del saldo de capital."
    },
    {
      id: "carr-esp-u1-q10",
      pregunta: "¿Cuáles de las siguientes operaciones se clasifican como Operaciones Pasivas de un banco?",
      opciones: [
        "Depósitos a la vista, depósitos de ahorro y certificados a plazo fijo captados del público",
        "Préstamos comerciales y créditos hipotecarios otorgados",
        "Tarjetas de crédito emitidas a clientes",
        "Edificios y sucursales del banco"
      ],
      respuestaCorrecta: 0,
      explicacion: "Las operaciones pasivas son la captura de recursos del público (depósitos a la vista, ahorro y plazo fijo), que forman pasivos del banco y constituyen la base de financiamiento de las operaciones activas."
    },
    {
      id: "carr-esp-u1-q11",
      pregunta: "¿Cómo se calcula el diferencial cambiario diario sobre la posición neta en dólares de una entidad bancaria?",
      opciones: [
        "Comparando activos y pasivos monetarios en dólares valorados ambos al tipo de cambio de referencia del BCN del día",
        "Solo revaluando los activos en dólares al cierre del mes",
        "Usando un tipo de cambio fijo anual sin ajuste diario",
        "Solo sobre pasivos en dólares, ignorando los activos"
      ],
      respuestaCorrecta: 0,
      explicacion: "El diferencial cambiario diario se calcula comparando activos y pasivos monetarios en moneda extranjera valorados al tipo de cambio BCN del día; la diferencia se reconoce como ganancia o pérdida cambiaria en el estado de resultados."
    },
    {
      id: "carr-esp-u1-q12",
      pregunta: "¿Cómo se presenta la provisión para créditos incobrables en el balance general bajo el MUC?",
      opciones: [
        "Como una cuenta de valuación complementaria de activo con saldo acreedor que reduce el valor bruto de la cartera de créditos",
        "Como un pasivo corriente a nombre de los deudores",
        "Como un ingreso diferido en el estado de resultados",
        "Como parte del patrimonio de los accionistas"
      ],
      respuestaCorrecta: 0,
      explicacion: "Es una cuenta complementaria de activo (cuenta de valuación) con saldo acreedor que se presenta restando al saldo bruto de la cartera de créditos para mostrar su valor neto recuperable."
    }
  ]
};
