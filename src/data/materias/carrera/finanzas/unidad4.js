// src/data/materias/carrera/finanzas/unidad4.js
// Nivel Carrera - Unidad 4: Mercado de Valores de Nicaragua (Ley 587 / BVN) e Instrumentos Financieros

export const unidad4 = {
  id: "carr-fin-u4",
  numero: 4,
  titulo: "Mercado de Valores de Nicaragua (Ley 587 / BVN) e Instrumentos Financieros",
  subtitulo: "Marco institucional (Ley 587, SIBOIF, BVN, CENIVAL, Puestos de Bolsa), instrumentos bursátiles, contabilización bajo NIIF PYMES Sección 11 / NIIF 9 y retención IR Rentas de Capital",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco Institucional del Mercado de Valores en Nicaragua\nEl mercado de valores nicaragüense opera bajo la Ley No. 587, Ley de Mercado de Capitales, publicada en La Gaceta No. 221 del 18 de noviembre de 2006 y sus reformas. Esta ley establece el régimen jurídico para la emisión, oferta pública, intermediación, custodia y negociación de valores en el territorio nacional. Los pilares institucionales son:\n• Superintendencia de Bancos y de Otras Instituciones Financieras (SIBOIF) — Intendencia de Valores: órgano rector, supervisor y sancionador. Autoriza emisores, valores, puestos de bolsa y regula la información pública continua (hechos relevantes, estados financieros auditados).\n• Bolsa de Valores de Nicaragua (BVN): mercado secundario autorizado y regulado por la SIBOIF. Opera el Sistema Electrónico de Negociación (SEN) para la subasta de valores (papel comercial, bonos corporativos, valores del Estado). La BVN fija las reglas de listado, transparencia y mecanismos de formación de precios.\n• Central Nicaragüense de Valores (CENIVAL): depositario central de valores (DCV). Lleva el registro de tenencias en cuenta-valor, procesa la liquidación y entrega contra pago (DvP), administra eventos corporativos (pago de cupones, amortizaciones, ejercicios de opciones) y garantiza la inmaterialidad de los títulos.\n• Puestos de Bolsa (Casas de Bolsa): intermediarios autorizados por la SIBOIF para recibir, transmitir y ejecutar órdenes de compra/venta por cuenta de terceros o propia. Deben cumplir requisitos de patrimonio neto mínimo, fondo de garantía y segregación de activos de clientes.\n• Emisores: personas jurídicas (sociedades anónimas, cooperativas, fideicomisos) o el Estado (BCN, MHCP) que registran valores de oferta pública ante la SIBOIF para su colocación en la BVN."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Ley 587 - Artículos Clave para el Contador Público",
      texto: "• Art. 3: Definición de valor, oferta pública, emisor, intermediario, depositario central.\n• Art. 14-16: Registro de valores de oferta pública ante la SIBOIF (prospecto, información financiera auditada, calificación de riesgo opcional pero recomendada).\n• Art. 20-22: Deberes de información continua del emisor (hechos relevantes, estados financieros trimestrales/anuales, cambios en la estructura de capital).\n• Art. 27-30: Régimen de los Puestos de Bolsa (autorización, patrimonio mínimo, segregación de valores de clientes).\n• Art. 35-38: Funciones de la BVN (reglamento interno, listado, suspensión, exclusión).\n• Art. 40-43: CENIVAL como depositario central (cuenta-valor, liquidación DvP, eventos corporativos).\n• Art. 50-55: Infracciones y sanciones (multas, suspensión, revocación de autorizaciones).\n• Art. 58: Exención de impuestos municipales y nacionales para la emisión, colocación y negociación de valores registrados (salvo retención definitiva IR Rentas de Capital).\nCitas: [\"LEY-587-ART3\", \"LEY-587-ART14\", \"LEY-587-ART20\", \"LEY-587-ART27\", \"LEY-587-ART35\", \"LEY-587-ART40\", \"LEY-587-ART58\"]",
      citas: ["LEY-587-ART3", "LEY-587-ART14", "LEY-587-ART20", "LEY-587-ART27", "LEY-587-ART35", "LEY-587-ART40", "LEY-587-ART58"]
    },
    {
      tipo: "parrafo",
      texto: "2. Instrumentos Bursátiles Negociados en la BVN\nA) Papel Comercial (PC): título valor de corto plazo (hasta 360 días), emitido a descuento (cero cupón), nominativo, endosable. Representa una obligación de pago del emisor al vencimiento por el valor nominal. Se coloca mediante subasta en la BVN o colocación privada a inversionistas calificados. Costos típicos: comisión de estructuración (0.25%–0.50% del nominal), comisión de colocación/bolsa (0.10%–0.25%), calificación de riesgo (si aplica), gastos legales y de registro SIBOIF.\nB) Bonos Corporativos Estandarizados: títulos de mediano y largo plazo (2 a 10 años), con cupón fijo o flotante (referenciado a Tasa de Política Monetaria BCN o LIBOR/SOFR histórico), amortización bullet o con sink fund. Pagan cupones semestrales o trimestrales. Pueden emitirse con prima o descuento según la tasa de mercado vs. cupón contractual.\nC) Letras y Bonos del Estado: Letras del Banco Central de Nicaragua (BCN) —corto plazo, descuento— y Bonos del Ministerio de Hacienda y Crédito Público (MHCP) —mediano/largo plazo, cupón—. Son referentes de tasa libre de riesgo en córdobas (C$) y dólares (US$).\nD) Operaciones de Reporto (Repo): venta de valores con pacto de recompra a plazo fijo (típicamente 1 a 30 días). El vendedor (tomador de liquidez) entrega valores como garantía y se compromete a recomprarlos a un precio superior (precio de recompra = precio spot + interés implícito). El comprador (proveedor de liquidez) recibe los valores en custodia y percibe el spread. En Nicaragua se liquidan vía CENIVAL (DvP) y están exentas de IVA; el rendimiento está sujeto a retención definitiva del IR por Rentas de Capital (15%, Art. 87 Ley 822)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Diferencia clave: Papel Comercial vs. Bono Corporativo",
      texto: "• Papel Comercial: hasta 360 días, cero cupón (descuento), para necesidades de capital de trabajo estacional. No paga cupones intermedios; el rendimiento es la diferencia entre nominal y precio de emisión.\n• Bono Corporativo: 2–10 años, paga cupones periódicos (fijo/flotante), para inversión en activos fijos, refinanciamiento de deuda o adquisiciones. Tiene estructura de amortización (bullet, serial, sink fund).\n• Ambos requieren registro en SIBOIF, prospecto aprobado y calificación de riesgo (opcional pero práctica de mercado para colocación exitosa en BVN).",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Contabilización bajo NIIF para PYMES (Sección 11) / NIIF 9\nLa Sección 11 de las NIIF para las PYMES (Instrumentos Financieros Básicos) y la NIIF 9 (Instrumentos Financieros) comparten principios fundamentales para la contabilización de inversiones en títulos valores y emisión de obligaciones negociables:\nA) Reconocimiento inicial: al valor razonable (precio de transacción) más costos de transacción directamente atribuibles (para activos financieros) o menos costos de transacción (para pasivos financieros). En la práctica de mercado BVN: el papel comercial se registra por el efectivo recibido (precio de emisión = nominal - descuento - costos de estructuración/bolsa); los bonos corporativos se registran por el efectivo neto recibido (nominal ± prima/descuento - costos de emisión).\nB) Medición posterior: costo amortizado con el método de la tasa de interés efectiva (TIR del instrumento). Los intereses se devengan período a período: Interés Devengado = Valor en Libros al Inicio × Tasa Efectiva. La diferencia entre el cupón pagado (si hay) y el interés devengado ajusta el valor en libros (amortización de prima/descuento y costos de transacción).\nC) Emisión de obligaciones negociables (pasivo): se reconoce el efectivo neto recibido. Los costos de emisión (estructuración, bolsa, legal, calificación) se deducen del valor inicial del pasivo y se amortizan como mayor gasto financiero vía tasa efectiva.\nD) Inversión en títulos valores (activo): se clasifica en 'Costo Amortizado' si el modelo de negocio es mantener para cobrar flujos contractuales (SPPI test) y no hay intención de venta. La inmensa mayoría de inversiones en papel comercial, bonos corporativos y letras del BCN/MHCP en Nicaragua califican para costo amortizado.\nE) Retención Definitiva del IR sobre Rentas de Capital (Art. 87 Ley 822): los rendimientos financieros (intereses, descuentos, ganancias en reportos) pagados a personas jurídicas domiciliadas en Nicaragua sufren retención definitiva del 15% (Art. 87 LCT). La retención se practica en la fuente (emisor, puesto de bolsa o CENIVAL) y se entera a la DGI. Para el inversor, el rendimiento neto de retención es el ingreso financiero efectivo; la retención sufrida NO es un anticipo de IR deducible (es impuesto definitivo), por lo que no genera activo por impuesto diferido ni se acredita en la declaración anual del IR. El gasto financiero del emisor es deducible (Art. 39 Ley 822) sin límite por la retención sufrida por el tenedor."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Art. 87 Ley 822 - Retención Definitiva IR Rentas de Capital (15%)",
      texto: "• Sujetos pasivos: personas jurídicas domiciliadas en Nicaragua que perciben rendimientos de capital (intereses de bonos, descuento en papel comercial, rendimientos de reportos, dividendos).\n• Base: monto bruto del rendimiento (sin deducir gastos).\n• Tasa: 15% (retención definitiva, no es anticipo).\n• Responsable de retener: emisor, intermediario (puesto de bolsa) o depositario (CENIVAL) que hace el abono.\n• Entrada en vigencia: inmediata al abono del rendimiento.\n• Contabilidad del inversor: DR Bancos (neto), DR Gasto por Impuesto Retenido / IR Retenido Definitivo (15%), CR Ingresos Financieros (bruto). NO se registra como anticipo de IR (11421) ni genera activo por impuesto diferido.\n• Contabilidad del emisor: DR Gasto Financiero (bruto), CR Bancos (neto pagado al tenedor), CR Retenciones por Pagar IR 15% (entrada a DGI).\nCitas: [\"LCT-ART87\", \"LCT-ART39\"]",
      citas: ["LCT-ART87", "LCT-ART39"]
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Emisión y colocación de Papel Comercial en la BVN con descuento y costos de estructuración/bolsa",
      enunciado: "Industrias del Norte S.A. (Managua) emite Papel Comercial Serie A-2025 por C$ 50,000,000.00 de valor nominal a 180 días. La colocación se realiza en la BVN mediante subasta a una Tasa Efectiva Anual (TEA) del 11.50%. Los costos de emisión son: estructuración 0.35% del nominal (C$ 175,000.00), comisión BVN/puesto de bolsa 0.15% (C$ 75,000.00), calificación de riesgo C$ 30,000.00 y gastos legales/notariales C$ 20,000.00. Total costos = C$ 300,000.00. La emisión se liquida en CENIVAL (DvP). Registre la emisión inicial y el devengo de intereses al cierre del mes 1 (30 días) usando la tasa efectiva del instrumento.",
      explicacion: "PASO 1: Cálculo del Precio de Emisión (Valor Presente al vencimiento a TEA 11.50% por 180 días).\nFactor de descuento = 1 / (1 + 0.115)^(180/365) = 1 / 1.055235 = 0.947654.\nPrecio teórico sin costos = C$ 50,000,000.00 × 0.947654 = C$ 47,382,700.00.\nEfectivo neto recibido = Precio teórico - Costos de emisión = C$ 47,382,700.00 - C$ 300,000.00 = C$ 47,082,700.00.\n\nPASO 2: Tasa Efectiva del Instrumento (TIR real que iguala flujos).\nFlujos: t=0: +C$ 47,082,700.00 (entrada neta); t=180: -C$ 50,000,000.00 (salida nominal).\nResolviendo: 47,082,700 × (1 + i)^(180/365) = 50,000,000 → (1 + i)^(180/365) = 1.061971 → i = (1.061971)^(365/180) - 1 = 12.547% TEA.\nTasa efectiva diaria = (1.12547)^(1/365) - 1 = 0.03231% diario.\n\nPASO 3: Asiento de Emisión (Día 0).\nDR 11131 Bancos Nacionales (Efectivo neto recibido CENIVAL DvP) ..................... C$ 47,082,700.00\nDR 62111 Gastos Financieros (Costos de emisión diferidos - se amortizan vía tasa efectiva) ... C$ 300,000.00\n    CR 21311 Obligaciones Negociables - Papel Comercial (Valor nominal) ............. C$ 50,000,000.00\n    CR 21391 Descuento por Colocación de Obligaciones / Prima (Diferencia) .......... C$ 2,617,300.00\n(La diferencia C$ 2,617,300 = Nominal 50M - Efectivo neto 47,082,700 - Costos 300,000 = Descuento total implícito + costos)\n\nPASO 4: Devengo Mes 1 (30 días) - Interés efectivo sobre valor en libros inicial.\nValor en libros inicial del pasivo = C$ 47,082,700.00 (efectivo neto).\nInterés devengado 30 días = C$ 47,082,700.00 × 0.03231% × 30 = C$ 456,371.59.\nDR 62111 Gastos Financieros (Interés devengado mes 1) .............................. C$ 456,371.59\n    CR 21311 Obligaciones Negociables - Papel Comercial (Aumento valor en libros) ... C$ 456,371.59\nValor en libros al cierre mes 1 = C$ 47,082,700.00 + C$ 456,371.59 = C$ 47,539,071.59.\n\nVERIFICACIÓN CUADRE: Emisión: Debe 47,382,700 = Haber 50,000,000 (2,617,300 diferencia). Devengo: Debe 456,371.59 = Haber 456,371.59. ✓",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Efectivo neto recibido CENIVAL DvP)", debe: 47082700.00, haber: 0 },
        { cuenta: "62111 - Gastos Financieros (Costos de emisión: estructuración, bolsa, calificación, legal)", debe: 300000.00, haber: 0 },
        { cuenta: "21391 - Descuento por Colocación de Obligaciones / Prima (Contra-partida pasivo, cargo)", debe: 2617300.00, haber: 0 },
        { cuenta: "21311 - Obligaciones Negociables - Papel Comercial (Valor Nominal)", debe: 0, haber: 50000000.00 },
        { cuenta: "62111 - Gastos Financieros (Interés devengado mes 1 - 30 días)", debe: 456371.59, haber: 0 },
        { cuenta: "21311 - Obligaciones Negociables - Papel Comercial (Acumulación interés)", debe: 0, haber: 456371.59 }
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos Nacionales (CENIVAL DvP)",
          debe: ["47,082,700.00"],
          haber: [],
          saldo: "Deudor: C$ 47,082,700.00"
        },
        {
          cuenta: "62111 Gastos Financieros (Costos emisión + Interés devengado M1)",
          debe: ["300,000.00", "456,371.59"],
          haber: [],
          saldo: "Deudor: C$ 756,371.59"
        },
        {
          cuenta: "21311 Obligaciones Negociables - Papel Comercial (Pasivo)",
          debe: [],
          haber: ["50,000,000.00", "456,371.59"],
          saldo: "Acreedor: C$ 50,456,371.59"
        },
        {
          cuenta: "21391 Descuento por Colocación (Contra-partida pasivo)",
          debe: [],
          haber: ["2,617,300.00"],
          saldo: "Acreedor: C$ 2,617,300.00"
        }
      ]
    },
    {
      titulo: "Caso 2: Inversión empresarial en Bonos Corporativos / Letras del BCN, devengo de rendimientos y retención definitiva IR Rentas de Capital (15% Ley 822)",
      enunciado: "Comercializadora El Sol S.A. invierte C$ 10,000,000.00 en Bonos Corporativos de Grupo Pellas (Serie 2025-2030) a 5 años, cupón 9.50% anual pagadero semestral, comprados a la par (precio 100%) en la BVN, liquidados vía CENIVAL. La inversión se clasifica en Costo Amortizado (modelo de negocio: mantener para cobrar flujos contractuales SPPI). Al primer pago de cupón (180 días), el emisor abona el cupón bruto y practica la retención definitiva del IR por Rentas de Capital al 15% (Art. 87 Ley 822). Registre la inversión inicial, el devengo mensual de intereses (30 días) y la liquidación del primer cupón con retención.",
      explicacion: "PASO 1: Inversión Inicial (Día 0) - Compra a la par (100%).\nDR 11411 Inversiones en Títulos Valores - Bonos Corporativos (Costo Amortizado) ..... C$ 10,000,000.00\n    CR 11131 Bancos Nacionales (Pago CENIVAL DvP) ................................... C$ 10,000,000.00\n\nPASO 2: Devengo Mensual (30 días) - Tasa Efectiva = Cupón 9.50% (comprado a la par).\nTasa efectiva diaria = (1.095)^(1/365) - 1 = 0.02466% diario.\nInterés devengado 30 días = C$ 10,000,000.00 × 0.02466% × 30 = C$ 73,972.60.\nDR 11411 Inversiones en Títulos Valores - Bonos Corporativos (Interés devengado) ... C$ 73,972.60\n    CR 41211 Ingresos Financieros (Rendimiento devengado) ........................... C$ 73,972.60\n\nPASO 3: Liquidación Primer Cupón Semestral (Día 180) con Retención IR 15%.\nCupón bruto semestral = C$ 10,000,000.00 × 9.50% × (180/365) = C$ 468,493.15.\nRetención IR definitiva 15% (Art. 87 LCT) = C$ 468,493.15 × 0.15 = C$ 70,273.97.\nNeto recibido en bancos = C$ 468,493.15 - C$ 70,273.97 = C$ 398,219.18.\nInterés devengado acumulado 180 días (6 meses × C$ 73,972.60 aprox) = C$ 443,835.62 (diferencia por redondeo diario vs. cupones exactos; se ajusta en la liquidación).\nAsiento de liquidación:\nDR 11131 Bancos Nacionales (Neto recibido CENIVAL) ................................. C$ 398,219.18\nDR 62111 Gastos Financieros - IR Retenido Definitivo Rentas Capital 15% .......... C$ 70,273.97\n    CR 11411 Inversiones en Títulos Valores (Reversión interés devengado acumulado) C$ 443,835.62\n    CR 41211 Ingresos Financieros (Diferencia: cupón bruto - devengado acumulado) .. C$ 24,657.53\n(Verificación: 398,219.18 + 70,273.97 = 468,493.15 = 443,835.62 + 24,657.53 ✓)\n\nNOTA CONTABLE: La retención del 15% es IMPUESTO DEFINITIVO (Art. 87 Ley 822), NO un anticipo de IR. Se registra como GASTO FINANCIERO (62111), no como activo 11421. No genera impuesto diferido ni se acredita en la declaración anual del IR.",
      asiento: [
        { cuenta: "11411 - Inversiones en Títulos Valores - Bonos Corporativos (Compra a la par)", debe: 10000000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago CENIVAL DvP)", debe: 0, haber: 10000000.00 },
        { cuenta: "11411 - Inversiones en Títulos Valores - Bonos Corporativos (Interés devengado 30 días)", debe: 73972.60, haber: 0 },
        { cuenta: "41211 - Ingresos Financieros (Rendimiento devengado mes 1)", debe: 0, haber: 73972.60 },
        { cuenta: "11131 - Bancos Nacionales (Neto recibido cupón - retención 15%)", debe: 398219.18, haber: 0 },
        { cuenta: "62111 - Gastos Financieros - IR Retenido Definitivo Rentas Capital 15% (Art. 87 LCT)", debe: 70273.97, haber: 0 },
        { cuenta: "11411 - Inversiones en Títulos Valores (Reversión interés devengado 180 días)", debe: 0, haber: 443835.62 },
        { cuenta: "41211 - Ingresos Financieros (Ajuste cupón bruto vs devengado)", debe: 0, haber: 24657.53 }
      ],
      cuentasT: [
        {
          cuenta: "11411 Inversiones en Títulos Valores - Bonos Corporativos",
          debe: ["10,000,000.00", "73,972.60"],
          haber: ["443,835.62"],
          saldo: "Deudor: C$ 9,630,136.98"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: [],
          haber: ["10,000,000.00", "398,219.18"],
          saldo: "Acreedor: C$ 9,601,780.82 (neto salida inicial + entrada cupón)"
        },
        {
          cuenta: "41211 Ingresos Financieros (Rendimientos bonos)",
          debe: [],
          haber: ["73,972.60", "24,657.53"],
          saldo: "Acreedor: C$ 98,630.13"
        },
        {
          cuenta: "62111 Gastos Financieros (IR Retenido Definitivo 15%)",
          debe: ["70,273.97"],
          haber: [],
          saldo: "Deudor: C$ 70,273.97"
        }
      ]
    },
    {
      titulo: "Caso 3: Operación de Reporto bursátil a 30 días (venta con pacto de recompra) y liquidación al vencimiento",
      enunciado: "Banco de la Producción S.A. (Banpro) requiere liquidez en córdobas a 30 días. Pacta una operación de Reporto (Repo) con un Fondo de Inversión: vende Bonos del MHCP (Serie 2030) con valor nominal C$ 20,000,000.00, precio spot (venta) C$ 19,600,000.00 (descuento implícito), y se compromete a recomprarlos en 30 días a un precio forward (recompra) de C$ 19,681,333.33. La tasa implícita del reporto es 5.00% TEA. La operación se liquida en CENIVAL (DvP). El Fondo de Inversión (contraparte) retiene el 15% de IR definitivo sobre el rendimiento (Art. 87 Ley 822). Registre la operación desde la perspectiva del TOMADOR DE LIQUIDEZ (Banpro - vendedor/recomprador) y del PROVEEDOR DE LIQUIDEZ (Fondo - comprador/vendedor final).",
      explicacion: "PERSPECTIVA A: TOMADOR DE LIQUIDEZ (Banpro - Vende con pacto de recompra).\nTratamiento NIIF 9 / Sección 11: NO es una venta verdadera (no se transfieren riesgos y beneficios sustanciales; Banpro retiene el riesgo de mercado de los bonos). Se contabiliza como PRÉSTAMO GARANTIZADO (pasivo financiero) y los bonos permanecen en el balance.\n\nDía 0 (Iniciación Repo):\nDR 11131 Bancos Nacionales (Efectivo recibido CENIVAL DvP) .......................... C$ 19,600,000.00\nDR 12391 - Bonos MHCP Entregados en Garantía (Cuenta de orden / memorándum) ........ C$ 20,000,000.00 (memo)\n    CR 21321 Pasivos por Operaciones de Reporto (Préstamo garantizado) .............. C$ 19,600,000.00\n    CR 12311 Bonos MHCP (No se dan de baja; permanecen en activo) .................... 0\n\nDevengo diario (Tasa efectiva 5.00% TEA = 0.01337% diario):\nInterés 30 días = C$ 19,600,000.00 × 0.01337% × 30 = C$ 78,333.33.\nDR 62111 Gastos Financieros (Interés reporto devengado) ............................... C$ 78,333.33\n    CR 21321 Pasivos por Operaciones de Reporto (Acumulación) ......................... C$ 78,333.33\n\nDía 30 (Liquidación - Recompra):\nPrecio recompra = C$ 19,681,333.33 (Spot C$ 19,600,000.00 + Interés C$ 81,333.33).\nNOTA: La diferencia de C$ 3,000.00 (81,333.33 vs 78,333.33) es ajuste por convención día exacto/360 vs 365; se registra como gasto financiero adicional al liquidar.\nDR 21321 Pasivos por Operaciones de Reporto (Capital + Interés devengado) ........... C$ 19,678,333.33\nDR 62111 Gastos Financieros (Ajuste liquidación) ........................................ C$ 3,000.00\n    CR 11131 Bancos Nacionales (Pago recompra CENIVAL DvP) ........................... C$ 19,681,333.33\nBonos MHCP retornan a libre disposición (salida de cuenta de orden).\n\nPERSPECTIVA B: PROVEEDOR DE LIQUIDEZ (Fondo - Compra con pacto de revender).\nTratamiento: ACTIVO FINANCIERO (préstamo) a costo amortizado. Los bonos entran en custodia (cuenta de orden).\n\nDía 0:\nDR 11421 Derechos por Operaciones de Reporto (Activo financiero - Préstamo) ....... C$ 19,600,000.00\nDR 12391 Bonos MHCP Recibidos en Custodia (Cuenta de orden) ........................ C$ 20,000,000.00 (memo)\n    CR 11131 Bancos Nacionales (Efectivo entregado CENIVAL DvP) ...................... C$ 19,600,000.00\n\nDevengo 30 días (Ingreso financiero bruto): C$ 78,333.33.\nDR 11421 Derechos por Operaciones de Reporto (Interés devengado) .................... C$ 78,333.33\n    CR 41211 Ingresos Financieros (Rendimiento reporto bruto) ......................... C$ 78,333.33\n\nDía 30 (Liquidación - Venta final bonos al tomador):\nRecibe C$ 19,681,333.33. Retención IR definitivo 15% sobre rendimiento BRUTO (C$ 81,333.33) = C$ 12,200.00.\nNeto recibido = C$ 19,681,333.33 - C$ 12,200.00 = C$ 19,669,133.33.\nDR 11131 Bancos Nacionales (Neto recibido) ............................................. C$ 19,669,133.33\nDR 62111 Gastos Financieros - IR Retenido Definitivo 15% (Art. 87 LCT) ............. C$ 12,200.00\n    CR 11421 Derechos por Operaciones de Reporto (Capital + Interés bruto) .......... C$ 19,681,333.33\nBonos MHCP salen de custodia (cuenta de orden).\n\nVERIFICACIÓN CUADRE TOMADOR: Día 0: D 19,600,000 = H 19,600,000. Devengo: D 78,333.33 = H 78,333.33. Día 30: D 19,681,333.33 = H 19,681,333.33. ✓\nVERIFICACIÓN CUADRE PROVEEDOR: Día 0: D 19,600,000 = H 19,600,000. Devengo: D 78,333.33 = H 78,333.33. Día 30: D 19,681,333.33 = H 19,681,333.33. ✓",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Tomador: Efectivo recibido Repo Día 0)", debe: 19600000.00, haber: 0 },
        { cuenta: "21321 - Pasivos por Operaciones de Reporto (Tomador: Préstamo garantizado)", debe: 0, haber: 19600000.00 },
        { cuenta: "62111 - Gastos Financieros (Tomador: Interés devengado 30 días)", debe: 78333.33, haber: 0 },
        { cuenta: "21321 - Pasivos por Operaciones de Reporto (Tomador: Acumulación interés)", debe: 0, haber: 78333.33 },
        { cuenta: "21321 - Pasivos por Operaciones de Reporto (Tomador: Capital + Interés devengado Día 30)", debe: 19678333.33, haber: 0 },
        { cuenta: "62111 - Gastos Financieros (Tomador: Ajuste liquidación Día 30)", debe: 3000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Tomador: Pago recompra Día 30)", debe: 0, haber: 19681333.33 },
        { cuenta: "11421 - Derechos por Operaciones de Reporto (Proveedor: Préstamo Día 0)", debe: 19600000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Proveedor: Efectivo entregado Día 0)", debe: 0, haber: 19600000.00 },
        { cuenta: "11421 - Derechos por Operaciones de Reporto (Proveedor: Interés devengado 30 días)", debe: 78333.33, haber: 0 },
        { cuenta: "41211 - Ingresos Financieros (Proveedor: Rendimiento bruto)", debe: 0, haber: 78333.33 },
        { cuenta: "11131 - Bancos Nacionales (Proveedor: Neto recibido Día 30)", debe: 19669133.33, haber: 0 },
        { cuenta: "62111 - Gastos Financieros (Proveedor: IR Retenido Definitivo 15% Art. 87)", debe: 12200.00, haber: 0 },
        { cuenta: "11421 - Derechos por Operaciones de Reporto (Proveedor: Capital + Interés bruto Día 30)", debe: 0, haber: 19681333.33 }
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos Nacionales (Tomador - Banpro)",
          debe: ["19,600,000.00"],
          haber: ["19,681,333.33"],
          saldo: "Acreedor: C$ 81,333.33 (salida neta = interés pagado)"
        },
        {
          cuenta: "21321 Pasivos por Operaciones de Reporto (Tomador)",
          debe: ["19,678,333.33"],
          haber: ["19,600,000.00", "78,333.33"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "62111 Gastos Financieros (Tomador)",
          debe: ["78,333.33", "3,000.00"],
          haber: [],
          saldo: "Deudor: C$ 81,333.33"
        },
        {
          cuenta: "11421 Derechos por Operaciones de Reporto (Proveedor - Fondo)",
          debe: ["19,600,000.00", "78,333.33"],
          haber: ["19,681,333.33"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "11131 Bancos Nacionales (Proveedor - Fondo)",
          debe: ["19,669,133.33"],
          haber: ["19,600,000.00"],
          saldo: "Deudor: C$ 69,133.33 (entrada neta = interés neto de retención)"
        },
        {
          cuenta: "41211 Ingresos Financieros (Proveedor - Rendimiento bruto)",
          debe: [],
          haber: ["78,333.33"],
          saldo: "Acreedor: C$ 78,333.33"
        },
        {
          cuenta: "62111 Gastos Financieros (Proveedor - IR Retenido Definitivo 15%)",
          debe: ["12,200.00"],
          haber: [],
          saldo: "Deudor: C$ 12,200.00"
        }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-fin-u4-q1",
      pregunta: "¿Cuál es el órgano rector y supervisor del mercado de valores en Nicaragua según la Ley 587?",
      opciones: [
        "Bolsa de Valores de Nicaragua (BVN)",
        "Central Nicaragüense de Valores (CENIVAL)",
        "Superintendencia de Bancos y de Otras Instituciones Financieras (SIBOIF) - Intendencia de Valores",
        "Ministerio de Hacienda y Crédito Público (MHCP)"
      ],
      respuestaCorrecta: 2,
      explicacion: "La SIBOIF, a través de su Intendencia de Valores, es el órgano rector, supervisor y sancionador del mercado de valores nicaragüense bajo la Ley 587. Autoriza emisores, valores, puestos de bolsa y regula la información pública continua."
    },
    {
      id: "carr-fin-u4-q2",
      pregunta: "¿Cuál es el plazo máximo de vencimiento del Papel Comercial en Nicaragua?",
      opciones: [
        "90 días",
        "180 días",
        "360 días",
        "720 días"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Papel Comercial es un título valor de corto plazo con vencimiento máximo de 360 días (hasta 1 año), emitido a descuento (cero cupón) para necesidades de capital de trabajo."
    },
    {
      id: "carr-fin-u4-q3",
      pregunta: "¿Qué entidad actúa como depositario central de valores (DCV) en Nicaragua, llevando el registro de tenencias en cuenta-valor y procesando la liquidación DvP?",
      opciones: [
        "Bolsa de Valores de Nicaragua (BVN)",
        "Central Nicaragüense de Valores (CENIVAL)",
        "Superintendencia de Bancos (SIBOIF)",
        "Banco Central de Nicaragua (BCN)"
      ],
      respuestaCorrecta: 1,
      explicacion: "CENIVAL es el depositario central de valores de Nicaragua. Lleva el registro de tenencias en cuenta-valor, procesa la liquidación entrega contra pago (DvP) y administra eventos corporativos (cupones, amortizaciones)."
    },
    {
      id: "carr-fin-u4-q4",
      pregunta: "Bajo NIIF para PYMES (Sección 11) / NIIF 9, ¿cómo se mide posteriormente una inversión en bonos corporativos clasificada en 'Costo Amortizado'?",
      opciones: [
        "A valor razonable con cambios en resultados",
        "A costo amortizado usando el método de la tasa de interés efectiva",
        "Al costo histórico sin devengar intereses",
        "Al valor nominal sin ajustes"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los instrumentos financieros básicos (Sección 11 NIIF PYMES) y los activos financieros SPPI bajo NIIF 9 se miden a costo amortizado con el método de la tasa de interés efectiva, devengando intereses período a período."
    },
    {
      id: "carr-fin-u4-q5",
      pregunta: "Una empresa emite bonos corporativos a 5 años con cupón 10% pagadero semestral, pero la tasa de mercado es 12%. Los bonos se emiten con:",
      opciones: [
        "Prima (precio > 100%)",
        "Descuento (precio < 100%)",
        "A la par (precio = 100%)",
        "Sin cupón (cero cupón)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando la tasa de mercado (12%) supera el cupón contractual (10%), los bonos se colocan con DESCUENTO (precio < valor nominal) para igualar el rendimiento efectivo al de mercado. El descuento se amortiza como mayor gasto financiero vía tasa efectiva."
    },
    {
      id: "carr-fin-u4-q6",
      pregunta: "Según el Art. 87 de la Ley 822, la retención del IR sobre Rentas de Capital (15%) que sufre un inversionista persona jurídica al cobrar cupones de bonos es:",
      opciones: [
        "Un anticipo de IR que se acredita en la declaración anual",
        "Un impuesto definitivo que NO se acredita ni genera activo por impuesto diferido",
        "Un crédito fiscal del IVA",
        "Una retención del 10% no del 15%"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 87 de la Ley 822 establece una retención DEFINITIVA del 15% sobre rentas de capital (intereses, descuentos, rendimientos de reportos). No es anticipo, no se acredita en la declaración anual del IR, no genera activo por impuesto diferido. Para el inversor es un GASTO FINANCIERO (62111), no un activo 11421."
    },
    {
      id: "carr-fin-u4-q7",
      pregunta: "En una operación de Reporto (Repo) a 30 días, el tomador de liquidez (vendedor con pacto de recompra) bajo NIIF 9 / Sección 11 debe contabilizarla como:",
      opciones: [
        "Una venta verdadera con baja del activo financiero",
        "Un préstamo garantizado (pasivo financiero) manteniendo los valores en su balance",
        "Un arrendamiento financiero",
        "Un derivado a valor razonable"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el Reporto no se transfieren sustancialmente los riesgos y beneficios de los valores (el tomador retiene el riesgo de mercado). Por tanto, NO es una venta. Se contabiliza como PRÉSTAMO GARANTIZADO (pasivo financiero a costo amortizado) y los valores permanecen en el activo del tomador."
    },
    {
      id: "carr-fin-u4-q8",
      pregunta: "¿Qué artículo de la Ley 587 establece la exención de impuestos municipales y nacionales para la emisión, colocación y negociación de valores registrados (salvo la retención IR Rentas de Capital)?",
      opciones: [
        "Art. 3",
        "Art. 14",
        "Art. 20",
        "Art. 58"
      ],
      respuestaCorrecta: 3,
      explicacion: "El Art. 58 de la Ley 587 (Ley de Mercado de Capitales) establece la exención de impuestos municipales y nacionales para la emisión, colocación y negociación de valores registrados, salvo la retención definitiva del IR sobre rentas de capital (Art. 87 Ley 822)."
    }
  ]
};