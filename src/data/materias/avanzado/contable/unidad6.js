// src/data/materias/avanzado/contable/unidad6.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 6 – Impuesto a las Ganancias: Corriente vs. Diferido (Sección 29 / NIC 12)

export const unidad6 = {
  id: "av-cont-u6",
  numero: 6,
  titulo: "Impuesto a las Ganancias: Impuesto Corriente vs. Impuesto Diferido (Sección 29 NIIF PYMES / NIC 12)",
  subtitulo: "Base Contable vs. Base Fiscal, Diferencias Permanentes y Temporarias, Activos y Pasivos por Impuesto Diferido, Medición al 30% IR Nicaragua, Presentación No Corriente - Ley 822, Córdobas C$",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Gasto Total por Impuesto a las Ganancias: Impuesto Corriente e Impuesto Diferido (Sección 29 NIIF PYMES / NIC 12)\nLa Sección 29 de las NIIF para PYMES, plenamente armonizada con la NIC 12 completa, establece que el gasto (o ingreso) total por impuesto a las ganancias presentado en el Estado de Resultado Integral se compone de dos partidas:\n- Impuesto Corriente: El impuesto sobre la renta que la entidad determina que debe pagar (o recuperar) por el período corriente, calculado conforme a la legislación fiscal vigente. En Nicaragua, bajo la Ley 822 Ley de Concertación Tributaria y su Reglamento, el Impuesto Corriente se calcula aplicando la alícuota general del 30% sobre la Renta Neta Imponible, la cual resulta de la Utilidad Contable antes de impuestos ajustada por las adiciones y deducciones que establece el Art. 43 y concordantes de la Ley 822 (gastos no deducibles, ingresos exentos/no computables, límites a deducciones).\n- Impuesto Diferido: El efecto fiscal futuro (cargo o abono a resultados) que surge de recuperar o liquidar el importe en libros de activos y pasivos. Representa el impuesto que se pagará (o recuperará) en períodos futuros como consecuencia de diferencias temporarias entre la base contable y la base fiscal de los elementos de los estados financieros, y de pérdidas fiscales o créditos fiscales no utilizados que puedan compensarse.\n\nGasto Total por Impuesto a las Ganancias = Impuesto Corriente (+/-) Impuesto Diferido\n\nEste gasto total se presenta en el Estado de Resultado Integral como una sola línea: \"Gasto por impuesto sobre la renta\" (o \"Ingreso por impuesto sobre la renta\" si es neto positivo), desagregando en notas los componentes corriente y diferido."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Normativa nicaragüense: Ley 822, Reglamento y Sección 29 NIIF PYMES",
      texto: "• Ley 822 Art. 1 y 30: Sujetos pasivos IR (personas jurídicas domiciliadas en Nicaragua) y alícuota general 30% sobre renta neta imponible.\n• Ley 822 Art. 43: Gastos no deducibles (multas, sanciones, gastos sin soporte fiscal válido, donaciones exceso 10% utilidad neta, provisiones no pagadas Art. 45, etc.).\n• Ley 822 Art. 44 y Reglamento: Tasas máximas de depreciación fiscal (edificios 5%, maquinaria 10%, equipo transporte 20%, equipo cómputo 50%, etc.). La depreciación contable que exceda lo fiscal genera diferencia temporaria.\n• Ley 822 Art. 52: Obligación de presentar conciliación fiscal (Utilidad Contable -> Renta Neta Imponible) junto con la declaración jurada de IR.\n• Sección 29 NIIF PYMES: Requiere reconocer activo/pasivo por impuesto diferido por TODAS las diferencias temporarias (método del balance), usando la tasa \"enacted\" (30% en Nicaragua). No admite el método de deferral (solo diferencias de timing).\n• Sección 29.26-29.27: Los activos y pasivos por impuesto diferido SIEMPRE se clasifican como NO CORRIENTES en el Estado de Situación Financiera, independientemente de cuándo se espere su realización o liquidación.\n• Sección 29.31: Se compensa activo y pasivo por impuesto diferido solo si existe derecho legal exigible a compensar impuestos corrientes y se refieren al mismo sujeto pasivo y misma autoridad tributaria (DGI Nicaragua).",
      citas: ["LCT-ART1", "LCT-ART30", "LCT-ART43", "LCT-ART44", "LCT-ART52", "NIIF-SEC29"]
    },
    {
      tipo: "parrafo",
      texto: "2. Base Contable vs. Base Fiscal de Activos y Pasivos (Definiciones Técnicas Sección 29.7-29.10)\nLa medición del impuesto diferido requiere comparar dos valores para cada activo y pasivo:\n\nBASE CONTABLE (Carrying Amount): El importe en que se reconoce un activo o un pasivo en el Estado de Situación Financiera según NIIF para PYMES (costo menos depreciación acumulada y deterioro, valor razonable, valor presente, etc.).\n\nBASE FISCAL (Tax Base):\n- Base Fiscal de un ACTIVO: El importe que será deducible fiscalmente contra los beneficios económicos gravables que se obtendrán al recuperar el importe en libros del activo. Si la recuperación del importe en libros no tiene consecuencias fiscales (ej. activo revaluado sin efecto fiscal), la base fiscal es igual a la base contable.\n  Fórmula práctica: Base Fiscal Activo = Importe en libros - Deducciones fiscales futuras pendientes por ese activo.\n  Ejemplo: Maquinaria costo C$ 1,000,000. Depreciación contable acumulada C$ 300,000. Base contable = C$ 700,000. Depreciación fiscal acumulada (Art. 44, 10% anual) = C$ 100,000/año x 3 años = C$ 300,000. Base fiscal = Costo C$ 1,000,000 - Dep. fiscal acum. C$ 300,000 = C$ 700,000. Si dep. fiscal > dep. contable, base fiscal < base contable -> diferencia temporaria imponible -> PID.\n\n- Base Fiscal de un PASIVO: El importe en libros del pasivo MENOS cualquier importe que sea deducible fiscalmente en períodos futuros con respecto a ese pasivo.\n  Fórmula práctica: Base Fiscal Pasivo = Importe en libros - Importes deducibles fiscalmente en el futuro.\n  Ejemplo: Provisión por indemnización laboral Art. 45 acumulada contablemente C$ 500,000. Base contable = C$ 500,000. Para fines fiscales (Art. 43 LCT), la provisión NO es deducible hasta que se PAGUE efectivamente. Deducciones fiscales futuras = C$ 500,000 (cuando se pague). Base fiscal = C$ 500,000 - C$ 500,000 = C$ 0. Base contable (C$ 500,000) > Base fiscal (C$ 0) -> diferencia temporaria deducible -> AID."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla mnemotécnica para identificar AID vs. PID en Nicaragua (30%)",
      texto: "COMPARE base contable (BC) vs. base fiscal (BF) para cada partida:\n\nACTIVOS:\n- BC > BF -> Diferencia Temporaria IMPONIBLE -> PASIVO por Impuesto Diferido (PID)\n  (Ej. Depreciación fiscal acelerada > depreciación contable; Revaluación PPE sin efecto fiscal)\n- BC < BF -> Diferencia Temporaria DEDUCIBLE -> ACTIVO por Impuesto Diferido (AID)\n  (Ej. Deterioro contable > límite fiscal 2%; Gasto contabilizado antes de ser deducible fiscalmente)\n\nPASIVOS:\n- BC > BF -> Diferencia Temporaria DEDUCIBLE -> ACTIVO por Impuesto Diferido (AID)\n  (Ej. Provisiones Art. 45, garantías, bonos acumulados contablemente pero deducibles al pago)\n- BC < BF -> Diferencia Temporaria IMPONIBLE -> PASIVO por Impuesto Diferido (PID)\n  (Ej. Ingresos percibidos por anticipado gravables al devengo fiscal pero no contable - raro)\n\nMEDICIÓN: Diferencia Temporaria (absoluto BC - BF) x Tasa IR vigente (30% en Nicaragua).\nRECUPERABILIDAD AID: Solo reconocer AID si es PROBABLE que haya utilidad gravable futura suficiente para utilizarlo. Reevaluar cada cierre.\nPRESENTACIÓN: AID y PID SIEMPRE No Corrientes. Compensar solo si mismo sujeto pasivo y misma autoridad (DGI) y derecho legal exigible."
    },
    {
      tipo: "parrafo",
      texto: "3. Diferencias Permanentes vs. Diferencias Temporarias\n\nDIFERENCIAS PERMANENTES:\nSon diferencias entre la utilidad contable y la renta neta imponible que NO se revierten en períodos futuros. Surgen de partidas que se reconocen en contabilidad pero NUNCA son deducibles/gravables fiscalmente, o viceversa. Afectan la conciliación fiscal del año (Utilidad Contable -> Renta Neta Imponible) y determinan la Tasa Efectiva de Impuesto (Gasto IR Total / Utilidad Antes de IR), pero NO generan activo ni pasivo por impuesto diferido.\nEjemplos típicos en Nicaragua (Ley 822 Art. 43 y concordantes):\n- Gastos no deducibles: Multas y sanciones DGI/ALMA; gastos sin factura o soporte fiscal válido; donaciones que exceden el 10% de la utilidad neta; gastos de representación sin comprobante; intereses de deudas con partes relacionadas no deducibles; provisiones para indemnizaciones laborales (Art. 45) mientras no se paguen; provisiones para garantías mientras no se paguen; deterioro de cartera que excede el límite fiscal del 2% (Art. 44 Reglamento).\n- Ingresos no computables / exentos: Dividendos recibidos de sociedades nicaragüenses que ya pagaron IR (retención 15% Art. 50 LCT es pago único y definitivo); ganancias por venta de activos fijos exentas (raro); ingresos de zonas francas bajo régimen especial.\n\nDIFERENCIAS TEMPORARIAS (Generan Impuesto Diferido):\nSon diferencias entre la base contable y la base fiscal de un activo o pasivo que se ORIGINAN en un período y se REVIERTEN en uno o más períodos futuros. Se dividen en:\n\nA) DIFERENCIAS TEMPORARIAS IMPONIBLES -> Generan PASIVO POR IMPUESTO DIFERIDO (PID):\n- Base Contable del Activo > Base Fiscal del Activo (se recuperará más valor contable del que se podrá deducir fiscalmente).\n- Base Contable del Pasivo < Base Fiscal del Pasivo (se liquidará menos valor contable del que será deducible fiscalmente).\nEjemplos Nicaragua:\n1. Depreciación fiscal acelerada (Art. 44 LCT, tasas máximas) MAYOR que depreciación contable lineal -> Base fiscal del activo < Base contable -> PID.\n2. Superávit por revaluación de PPE (Sección 17, modelo revaluación): El mayor valor contable no tiene base fiscal (costo histórico fiscal) -> Base contable > Base fiscal (cero efecto fiscal) -> PID sobre la diferencia. Al depreciar el exceso, el PID se revierte.\n3. Ingresos percibidos por anticipado que son gravables al percibo (régimen caja fiscal) pero se devengan contablemente en el futuro.\n\nB) DIFERENCIAS TEMPORARIAS DEDUCIBLES -> Generan ACTIVO POR IMPUESTO DIFERIDO (AID):\n- Base Contable del Activo < Base Fiscal del Activo (se podrá deducir fiscalmente más de lo que vale en libros).\n- Base Contable del Pasivo > Base Fiscal del Pasivo (se liquidará más valor contable del que será deducible fiscalmente, o hay deducciones fiscales futuras pendientes).\nEjemplos Nicaragua:\n1. Provisiones por garantías o indemnizaciones laborales Art. 45 acumuladas contablemente (Sección 21) que serán deducibles SOLO AL PAGARSE (Art. 43 LCT). Base contable pasivo > 0; Base fiscal = 0 -> AID.\n2. Deterioro de cuentas por cobrar (Sección 11) contabilizado bajo NIIF (expected credit loss) que EXCEDE el límite fiscal deducible del 2% sobre saldos (Art. 44 Reglamento LCT). Base contable activo (neto deterioro NIIF) < Base fiscal (neto 2% fiscal) -> AID.\n3. Pérdidas fiscales no utilizadas y créditos fiscales (IVA crédito, retenciones) compensables en períodos futuros (Art. 31 LCT: pérdidas se compensan en los 3 ejercicios siguientes).\n4. Gastos contabilizados por devengo (ej. bonos, vacaciones) deducibles fiscalmente al pago efectivo."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Conciliación Fiscal Obligatoria (Art. 52 Ley 822) - Esquema Práctico Nicaragua",
      texto: "La conciliación que la DGI exige en la declaración jurada y en notas (Sección 29.31) sigue este esquema:\n\nUTILIDAD CONTABLE ANTES DE IMPUESTOS\n(+/-) Diferencias Permanentes:\n  (+) Gastos no deducibles Art. 43 (multas, sin factura, provisiones no pagadas Art. 45, deterioro exceso 2%, etc.)\n  (-) Ingresos no computables / exentos (dividendos con retención 15%, zona franca, etc.)\n  (+/-) Otros ajustes permanentes\n(=) RENTA NETA IMPONIBLE (Base IR Corriente)\n(+) Pérdidas fiscales ejercicios anteriores compensadas (límite 3 años Art. 31)\n(=) BASE GRAVABLE FINAL\nx 30% (Alícuota general IR personas jurídicas Ley 822 Art. 30)\n(=) IMPUESTO CORRIENTE DEL EJERCICIO\n\n(+/-) IMPUESTO DIFERIDO (Variación neta AID/PID del período):\n  (+) Aumento PID / Disminución AID (Cargo a resultados = Gasto IR Diferido)\n  (-) Disminución PID / Aumento AID (Abono a resultados = Ingreso IR Diferido)\n(=) GASTO (INGRESO) TOTAL POR IMPUESTO A LAS GANANCIAS\n\nREVELACIÓN EN NOTAS (Sección 29.31):\n- Conciliación tasa efectiva vs. 30% teórica.\n- Desglose de diferencias temporarias principales (origen, monto, AID/PID).\n- Evaluación recuperabilidad AID (utilidad gravable futura estimada).\n- Cambios en tasa impositiva (si hubiere reforma legal)."
    },
    {
      tipo: "parrafo",
      texto: "4. Medición, Evaluación de Recuperabilidad y Presentación\n\nMEDICIÓN (Sección 29.18-29.25):\nEl impuesto diferido se mide usando las tasas impositivas que se esperan que apliquen en el período en que el activo se realice o el pasivo se liquide, basadas en tasas \"enacted\" o \"substantively enacted\" a la fecha del reporte. En Nicaragua, la tasa corporativa general es el 30% (Ley 822 Art. 30) y ha sido estable por años; si hubiera una reforma aprobada con vigencia futura, se usaría la nueva tasa para diferencias que se reviertan en ese futuro.\nFórmula: Impuesto Diferido = Diferencia Temporaria (|BC - BF|) x Tasa IR (30%).\n\nEVALUACIÓN DE RECUPERABILIDAD DE ACTIVOS POR IMPUESTO DIFERIDO (AID) (Sección 29.24-29.25):\nUn AID se reconoce SOLO en la medida en que sea PROBABLE (más probable que no, >50%) que la entidad genere utilidad gravable futura suficiente contra la cual pueda utilizarse la diferencia temporaria deducible, la pérdida fiscal o el crédito fiscal. La evaluación considera:\n- Utilidades gravables proyectadas (basadas en planes de negocio, presupuestos, historia reciente).\n- Diferencias temporarias imponibles existentes que reviertan en los mismos períodos (fuente de utilidad gravable).\n- Estrategias de planificación fiscal viables (ej. venta de activos con plusvalía latente).\n- Vigencia de pérdidas fiscales (en Nicaragua: 3 ejercicios siguientes Art. 31 LCT).\nSi la recuperabilidad NO es probable, el AID NO se reconoce (o se reduce el ya reconocido). Se reevalúa en cada fecha de cierre.\n\nPRESENTACIÓN EN ESTADO DE SITUACIÓN FINANCIERA (Sección 29.26-29.27):\n- Activos por impuesto diferido: SIEMPRE No Corrientes.\n- Pasivos por impuesto diferido: SIEMPRE No Corrientes.\n- Compensación (Offsetting): Permitida SOLO si: (a) La entidad tiene derecho legal exigible a compensar los importes reconocidos (misma autoridad tributaria DGI, mismo sujeto pasivo RUC); y (b) Tiene la intención de liquidar el activo y el pasivo en forma neta o realizar el activo y liquidar el pasivo simultáneamente. En Nicaragua, al ser un solo sujeto pasivo ante DGI, la compensación es usual: se presenta el NETO (AID - PID) como una sola partida No Corriente (activo si AID > PID, pasivo si PID > AID).\n\nPRESENTACIÓN EN ESTADO DE RESULTADO INTEGRAL (Sección 29.30):\n- Gasto (Ingreso) por impuesto corriente: Separado o neteado con diferido en una línea \"Gasto por impuesto sobre la renta\".\n- Gasto (Ingreso) por impuesto diferido: Revelado en notas con desglose por origen (variación AID, variación PID, pérdidas fiscales, cambio de tasa)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Cálculo del Impuesto Corriente (30%) partiendo de la Utilidad Contable antes de impuestos, sumando gastos no deducibles permanentes (multas y gastos sin factura) y restando ingresos exentos",
      enunciado: "La empresa 'Manufacturas del Istmo S.A.' presenta al 31 diciembre 2025:\nUtilidad Contable antes de IR: C$ 12,500,000.\nGastos contabilizados NO deducibles fiscalmente (Art. 43 LCT):\n- Multas DGI por presentación extemporánea: C$ 75,000.\n- Gastos de representación sin factura válida: C$ 120,000.\n- Provisión indemnización laboral Art. 45 acumulada (no pagada): C$ 400,000.\n- Deterioro de cartera NIIF: C$ 350,000 (límite fiscal 2% = C$ 80,000 deducible; exceso C$ 270,000 no deducible).\nIngresos NO computables / exentos:\n- Dividendos recibidos de filial nicaragüense (retención 15% Art. 50 LCT, pago definitivo): C$ 300,000.\nLa empresa tiene pérdidas fiscales de ejercicios anteriores pendientes de compensar: C$ 500,000 (dentro de los 3 años Art. 31).\nCalcule: (a) Renta Neta Imponible, (b) Base Gravable Final, (c) Impuesto Corriente 30%, (d) Tasa Efectiva de Impuesto.",
      explicacion: "CONCILIACIÓN FISCAL - Manufacturas del Istmo S.A. - Año 2025 (C$)\n\n1. UTILIDAD CONTABLE ANTES DE IR: C$ 12,500,000\n\n2. AJUSTES POR DIFERENCIAS PERMANENTES:\n   (+) Multas DGI: 75,000\n   (+) Gastos sin factura: 120,000\n   (+) Provisión Art. 45 no pagada: 400,000\n   (+) Deterioro cartera exceso 2%: 270,000\n   (-) Dividendos exentos (retención 15% definitiva): (300,000)\n   Total ajustes permanentes: +565,000\n\n3. RENTA NETA IMPONIBLE (antes de pérdidas anteriores): 12,500,000 + 565,000 = C$ 13,065,000\n\n4. COMPENSACIÓN PÉRDIDAS FISCALES ANTERIORES (Art. 31 LCT, máx. 3 años):\n   Pérdidas disponibles: 500,000\n   Límite: Renta neta imponible 13,065,000\n   Compensadas: 500,000\n\n5. BASE GRAVABLE FINAL: 13,065,000 - 500,000 = C$ 12,565,000\n\n6. IMPUESTO CORRIENTE 30% (Ley 822 Art. 30): 12,565,000 x 30% = C$ 3,769,500\n\n7. TASA EFECTIVA DE IMPUESTO:\n   Gasto IR Total (solo corriente en este caso, sin diferido) / Utilidad antes de IR\n   = 3,769,500 / 12,500,000 = 30.16%\n   (La tasa efectiva supera el 30% teórico por el efecto neto de gastos no deducibles permanentes).\n\nASIENTO CONTABLE:\nDebe: 61111 - Gasto IR Corriente (30%) ......................... 3,769,500\nHaber: 21531 - IR Anual por Pagar .............................. 3,769,500",
      asiento: [
        { "cuenta": "61111 - Gasto IR Corriente (30%)", "debe": 3769500.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 3769500.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Contable antes IR", "debe": [], "haber": ["12,500,000.00"], "saldo": "Acreedor: C$ 12,500,000.00" },
        { "cuenta": "Gastos No Deducibles Permanentes", "debe": ["865,000.00"], "haber": [], "saldo": "Deudor: C$ 865,000.00" },
        { "cuenta": "Ingresos Exentos (Dividendos)", "debe": [], "haber": ["300,000.00"], "saldo": "Acreedor: C$ 300,000.00" },
        { "cuenta": "Renta Neta Imponible", "debe": ["13,065,000.00"], "haber": [], "saldo": "Deudor: C$ 13,065,000.00" },
        { "cuenta": "Pérdidas Fiscales Compensadas", "debe": [], "haber": ["500,000.00"], "saldo": "Acreedor: C$ 500,000.00" },
        { "cuenta": "Base Gravable Final", "debe": ["12,565,000.00"], "haber": [], "saldo": "Deudor: C$ 12,565,000.00" },
        { "cuenta": "IR Corriente 30%", "debe": ["3,769,500.00"], "haber": [], "saldo": "Deudor: C$ 3,769,500.00" }
      ]
    },
    {
      titulo: "Caso 2: Determinación y registro de un Pasivo por Impuesto Diferido (PID) por diferencia entre depreciación fiscal acelerada (Ley 822 Art. 44) y depreciación financiera lineal",
      enunciado: "La empresa 'Industrial Mecánica S.A.' adquirió el 1 enero 2024 una maquinaria por C$ 5,000,000.\n- Contablemente (NIIF PYMES Sección 17): Vida útil 10 años, valor residual C$ 0, depreciación LINEAL = C$ 500,000/año.\n- Fiscalmente (Ley 822 Art. 44, Reglamento): Tasa máxima maquinaria = 10% sobre saldo decreciente (acelerada) O 10% lineal. La empresa opta por el método de saldo decreciente al 10% para fines fiscales.\nAl 31 diciembre 2024 (año 1):\n- Depreciación contable: C$ 500,000. Valor en libros contable: C$ 4,500,000.\n- Depreciación fiscal (10% saldo decreciente): 5,000,000 x 10% = C$ 500,000. Base fiscal: C$ 4,500,000.\nAl 31 diciembre 2025 (año 2):\n- Depreciación contable: C$ 500,000. Valor en libros contable: C$ 4,000,000.\n- Depreciación fiscal (10% sobre saldo fiscal 4,500,000): 4,500,000 x 10% = C$ 450,000. Base fiscal: C$ 4,050,000.\nDetermine la diferencia temporaria al 31 dic 2025, el PID resultante (30%), y registre los asientos de 2024 y 2025.",
      explicacion: "ANÁLISIS DE DIFERENCIA TEMPORARIA IMPONIBLE -> PASIVO POR IMPUESTO DIFERIDO (PID)\n\nAL 31 DICIEMBRE 2024 (Año 1):\n- Base Contable (Valor en libros): C$ 4,500,000\n- Base Fiscal: C$ 4,500,000\n- Diferencia Temporaria: 4,500,000 - 4,500,000 = C$ 0\n- PID 31 dic 2024: C$ 0\n- Gasto IR Diferido 2024: C$ 0\n\nAL 31 DICIEMBRE 2025 (Año 2):\n- Base Contable (Valor en libros): C$ 4,000,000\n- Base Fiscal: C$ 4,050,000\n- Diferencia Temporaria IMPONIBLE: Base Contable > Base Fiscal = 4,000,000 - 4,050,000 = -C$ 50,000 (valor absoluto 50,000)\n  *Interpretación: El activo vale MÁS en libros (4,000,000) de lo que se podrá deducir fiscalmente en el futuro (4,050,000 es la base, pero la deducción fiscal futura total será 5,000,000 - 4,050,000 = 950,000 vs deducción contable futura 1,000,000). La diferencia temporaria imponible es C$ 50,000.\n- PID al 31 dic 2025: 50,000 x 30% = C$ 15,000\n- PID al 31 dic 2024: C$ 0\n- Gasto IR Diferido 2025 (Aumento PID): C$ 15,000 (Cargo a resultados)\n\nASIENTO 31 DIC 2024: No hay PID, solo depreciación normal.\n  Debe: 61111 - Gasto Depreciación Maquinaria .............. 500,000\n  Haber: 12191 - Depreciación Acumulada Maquinaria ....... 500,000\n\nASIENTO 31 DIC 2025:\n  Debe: 61111 - Gasto Depreciación Maquinaria .............. 500,000\n  Haber: 12191 - Depreciación Acumulada Maquinaria ....... 500,000\n  Debe: 61111 - Gasto IR Diferido (Aumento PID) .......... 15,000\n  Haber: 21811 - Pasivo por Impuesto Diferido ............. 15,000\n\nREVELACIÓN EN NOTAS 2025:\n- Diferencia temporaria imponible por depreciación: C$ 50,000 (origen: depreciación fiscal 10% saldo decreciente vs. contable lineal).\n- PID reconocido: C$ 15,000 (30%). Se revertirá en años futuros al converger ambas bases al valor residual cero.\n- Tasa usada: 30% (Ley 822 Art. 30, enacted).",
      asiento: [
        { "cuenta": "61111 - Gasto Depreciación Maquinaria (2025)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 500000.00 },
        { "cuenta": "61111 - Gasto IR Diferido (Aumento PID)", "debe": 15000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido", "debe": 0, "haber": 15000.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Maquinaria (Costo)", "debe": ["5,000,000.00"], "haber": [], "saldo": "Deudor: C$ 5,000,000.00" },
        { "cuenta": "12191 Dep. Acum. Contable (31 dic 2025)", "debe": [], "haber": ["1,000,000.00"], "saldo": "Acreedor [CR]: C$ 1,000,000.00" },
        { "cuenta": "Base Contable 31 dic 2025", "debe": ["4,000,000.00"], "haber": [], "saldo": "Deudor: C$ 4,000,000.00" },
        { "cuenta": "Base Fiscal 31 dic 2025", "debe": ["4,050,000.00"], "haber": [], "saldo": "Deudor: C$ 4,050,000.00" },
        { "cuenta": "Diferencia Temporaria Imponible", "debe": ["50,000.00"], "haber": [], "saldo": "Deudor: C$ 50,000.00" },
        { "cuenta": "21811 Pasivo Imp. Diferido (PID)", "debe": [], "haber": ["15,000.00"], "saldo": "Acreedor: C$ 15,000.00" },
        { "cuenta": "61111 Gasto IR Diferido 2025", "debe": ["15,000.00"], "haber": [], "saldo": "Deudor: C$ 15,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Determinación y registro de un Activo por Impuesto Diferido (AID) originado por una provisión de garantías o indemnización laboral Art. 45 no deducible hasta su pago",
      enunciado: "Al 31 diciembre 2025, la empresa 'Servicios Técnicos S.A.' reconoce contablemente (Sección 21 NIIF PYMES) una provisión por indemnización laboral Ley 185 Art. 45 (antigüedad) por C$ 800,000, correspondiente a obligaciones devengadas por empleados que serán pagadas al momento de la terminación del contrato (despido o renuncia).\n- Base Contable del Pasivo (Provisión): C$ 800,000.\n- Base Fiscal del Pasivo: Según Art. 43 Ley 822, las provisiones por indemnizaciones NO son deducibles hasta que se PAGUEN efectivamente. Deducciones fiscales futuras = C$ 800,000. Base Fiscal = Importe en libros (800,000) - Deducciones futuras (800,000) = C$ 0.\n- Diferencia Temporaria DEDUCIBLE: Base Contable (800,000) > Base Fiscal (0) = C$ 800,000.\n- AID al 30%: 800,000 x 30% = C$ 240,000.\nLa gerencia evalúa que es PROBABLE (>50%) que la empresa genere utilidad gravable futura suficiente para utilizar este AID (historial de utilidades positivas, plan de negocio 2026-2028 con crecientes).\nRegistre el asiento de reconocimiento de la provisión y el AID asociado al 31 dic 2025.",
      explicacion: "RECONOCIMIENTO DE ACTIVO POR IMPUESTO DIFERIDO (AID) POR PROVISIÓN ART. 45\n\nANÁLISIS TÉCNICO (Sección 29):\n- Pasivo contable: Provisión indemnizaciones Art. 45 = C$ 800,000 (Sección 21, obligación presente, probable salida de recursos, estimable).\n- Tratamiento fiscal (Art. 43 LCT): Gasto deducible SOLO AL PAGO EFECTIVO. No hay deducción en 2025.\n- Base Contable del Pasivo: C$ 800,000.\n- Base Fiscal del Pasivo: C$ 800,000 - C$ 800,000 (deducción futura al pago) = C$ 0.\n- Diferencia Temporaria DEDUCIBLE: BC Pasivo > BF Pasivo = 800,000 - 0 = C$ 800,000.\n  *Esto significa que en el futuro, al pagar, la empresa deducirá C$ 800,000 fiscalmente, reduciendo IR futuro. Ese beneficio fiscal futuro es un ACTIVO hoy.\n- AID = 800,000 x 30% = C$ 240,000.\n- Evaluación recuperabilidad: PROBABLE (historial utilidades, proyecciones positivas). Se reconoce íntegro.\n\nASIENTO 31 DIC 2025:\nDebe: 61311 - Gasto por Indemnización Laboral (Provisión Art. 45) ... 800,000\nHaber: 21711 - Provisión Indemnizaciones por Pagar [Pasivo Corriente/No Corriente según vencimiento] .............. 800,000\n\nDebe: 11811 - Activo por Impuesto Diferido (AID Provisión Art. 45) ........................................................ 240,000\nHaber: 61111 - Ingreso por Impuesto Diferido (Reducción gasto IR total) ................................................ 240,000\n\nEFECTO EN ESTADO DE RESULTADOS 2025:\n- Gasto Indemnización: +800,000\n- Ingreso IR Diferido: -240,000 (reduce gasto IR total)\n- Gasto IR Corriente: Calculado sobre renta imponible SIN deducir la provisión (no deducible 2025).\n- Gasto IR Total = IR Corriente - 240,000.\n\nREVELACIÓN EN NOTAS:\n- Origen AID: Diferencia temporaria deducible por provisión indemnización Art. 45 C$ 800,000.\n- AID reconocido: C$ 240,000 (30%).\n- Recuperabilidad: Probable, basado en proyecciones de utilidad gravable 2026-2028.\n- Se revertirá al pagarse las indemnizaciones (cuando se genere la deducción fiscal).",
      asiento: [
        { "cuenta": "61311 - Gasto por Indemnización Laboral (Provisión Art. 45)", "debe": 800000.00, "haber": 0 },
        { "cuenta": "21711 - Provisión Indemnizaciones por Pagar", "debe": 0, "haber": 800000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (AID Provisión Art. 45)", "debe": 240000.00, "haber": 0 },
        { "cuenta": "61111 - Ingreso por Impuesto Diferido (Reducción gasto IR)", "debe": 0, "haber": 240000.00 }
      ],
      cuentasT: [
        { "cuenta": "61311 Gasto Indemnización Art. 45", "debe": ["800,000.00"], "haber": [], "saldo": "Deudor: C$ 800,000.00" },
        { "cuenta": "21711 Provisión Indemnizaciones", "debe": [], "haber": ["800,000.00"], "saldo": "Acreedor: C$ 800,000.00" },
        { "cuenta": "Base Contable Pasivo", "debe": ["800,000.00"], "haber": [], "saldo": "Deudor: C$ 800,000.00" },
        { "cuenta": "Base Fiscal Pasivo", "debe": ["0.00"], "haber": [], "saldo": "Deudor: C$ 0.00" },
        { "cuenta": "Diferencia Temporaria Deducible", "debe": ["800,000.00"], "haber": [], "saldo": "Deudor: C$ 800,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (AID)", "debe": ["240,000.00"], "haber": [], "saldo": "Deudor: C$ 240,000.00" },
        { "cuenta": "61111 Ingreso IR Diferido", "debe": [], "haber": ["240,000.00"], "saldo": "Acreedor: C$ 240,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Reversión en el año siguiente de un Activo por Impuesto Diferido cuando se paga efectivamente la provisión acumulada",
      enunciado: "Continuando el Caso 3: En marzo 2026, un empleado con antigüedad cubierta por la provisión de C$ 800,000 es despedido. La empresa paga la indemnización legal correspondiente: C$ 200,000 (parte de la provisión).\nAl 31 diciembre 2025, la provisión era C$ 800,000 y el AID asociado C$ 240,000 (30%).\nAl pagar C$ 200,000 en 2026:\n- La provisión contable disminuye en C$ 200,000.\n- Fiscalmente, el pago de C$ 200,000 ES DEDUCIBLE en 2026 (Art. 43 LCT: deducible al pago).\n- La diferencia temporaria deducible se reduce en C$ 200,000 (ya no habrá deducción futura por ese monto).\n- El AID debe reducirse en 200,000 x 30% = C$ 60,000.\nRegistre el asiento del pago y la reversión parcial del AID en 2026.",
      explicacion: "REVERSIÓN DE ACTIVO POR IMPUESTO DIFERIDO (AID) AL PAGO EFECTIVO DE PROVISIÓN\n\nSITUACIÓN AL 31 DIC 2025 (Cierre anterior):\n- Provisión Art. 45: C$ 800,000\n- AID (30% x 800,000): C$ 240,000\n\nEVENTO MARZO 2026: Pago indemnización C$ 200,000\n\nEFECTO CONTABLE:\n- Disminuye pasivo provisión: 21711 (Haber) C$ 200,000\n- Disminuye banco/efectivo: 11131 (Debe) C$ 200,000\n\nEFECTO FISCAL (Art. 43 LCT):\n- El pago de C$ 200,000 ES DEDUCIBLE en la declaración IR 2026.\n- Esto reduce la renta neta imponible 2026 en C$ 200,000.\n- Ahorro de IR corriente 2026 = 200,000 x 30% = C$ 60,000.\n\nEFECTO SOBRE AID:\n- La diferencia temporaria deducible original era C$ 800,000 (deducción futura total).\n- Al pagarse C$ 200,000, esa parte YA NO es deducción futura (se convierte en deducción actual 2026).\n- Diferencia temporaria deducible remanente = 800,000 - 200,000 = C$ 600,000.\n- AID requerido al 31 marzo 2026 (proporcional) = 600,000 x 30% = C$ 180,000.\n- AID anterior = C$ 240,000.\n- Reducción AID (Reversión) = 240,000 - 180,000 = C$ 60,000.\n- Esto genera un GASTO POR IMPUESTO DIFERIDO (cargo a resultados) de C$ 60,000 en 2026.\n\nASIENTO MARZO 2026:\nDebe: 21711 - Provisión Indemnizaciones por Pagar ............. 200,000\nHaber: 11131 - Bancos / Efectivo .............................. 200,000\n\nDebe: 61111 - Gasto IR Diferido (Reversión AID) .............. 60,000\nHaber: 11811 - Activo por Impuesto Diferido .................. 60,000\n\nNOTA: El ahorro de IR Corriente 2026 (C$ 60,000 menor IR a pagar) se refleja en el cálculo del IR Corriente 2026 (base imponible menor). El Gasto IR Diferido de C$ 60,000 compensa contablemente ese beneficio para que el Gasto IR Total refleje la tasa efectiva sobre la utilidad contable.\n\nESTADO DE RESULTADOS 2026 (Impacto neto):\n- No hay gasto por provisión (ya se reconoció 2025).\n- Gasto IR Diferido: +60,000 (reversión AID).\n- IR Corriente: Menor en 60,000 por deducción del pago.\n- Gasto IR Total 2026: Sin efecto neto por esta partida (se compensan).",
      asiento: [
        { "cuenta": "21711 - Provisión Indemnizaciones por Pagar", "debe": 200000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos / Efectivo", "debe": 0, "haber": 200000.00 },
        { "cuenta": "61111 - Gasto IR Diferido (Reversión AID)", "debe": 60000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido", "debe": 0, "haber": 60000.00 }
      ],
      cuentasT: [
        { "cuenta": "21711 Provisión Indemnizaciones (Saldo 31 dic 2025)", "debe": [], "haber": ["800,000.00"], "saldo": "Acreedor: C$ 800,000.00" },
        { "cuenta": "21711 Provisión (Pago mar 2026)", "debe": ["200,000.00"], "haber": [], "saldo": "Deudor: C$ 200,000.00" },
        { "cuenta": "21711 Provisión (Saldo mar 2026)", "debe": [], "haber": ["600,000.00"], "saldo": "Acreedor: C$ 600,000.00" },
        { "cuenta": "11811 AID (Saldo 31 dic 2025)", "debe": ["240,000.00"], "haber": [], "saldo": "Deudor: C$ 240,000.00" },
        { "cuenta": "11811 AID (Reversión mar 2026)", "debe": [], "haber": ["60,000.00"], "saldo": "Acreedor: C$ 60,000.00" },
        { "cuenta": "11811 AID (Saldo mar 2026)", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "61111 Gasto IR Diferido 2026", "debe": ["60,000.00"], "haber": [], "saldo": "Deudor: C$ 60,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Caso integral completo: cálculo de Impuesto Corriente + Impuesto Diferido, asientos contables y presentación de la sección de Impuesto a las Ganancias en el Estado de Resultados",
      enunciado: "La empresa 'Agroindustrial Nicaragüense S.A.' presenta la siguiente información al 31 diciembre 2025 (C$):\n\nUTILIDAD CONTABLE ANTES DE IR: 18,000,000\n\nDIFERENCIAS PERMANENTES 2025:\n- Multas DGI: 100,000\n- Gastos sin factura válida: 150,000\n- Donaciones exceso 10% utilidad neta: 80,000\n- Dividendos recibidos (retención 15% definitiva): (250,000)\n\nDIFERENCIAS TEMPORARIAS (Variación 2025):\n1. Depreciación: Fiscal (Art. 44, 10% saldo decr.) > Contable (Lineal 10 años). Diferencia temporaria imponible ORIGINADA en 2025: C$ 400,000 (Base Contable > Base Fiscal).\n2. Provisión Garantías (Sección 21): Acumulada contablemente C$ 600,000 en 2025. No deducible hasta pago (Art. 43). Diferencia temporaria deducible ORIGINADA en 2025: C$ 600,000 (Base Contable Pasivo > Base Fiscal Pasivo = 0).\n3. Deterioro Cartera (Sección 11): Deterioro NIIF contabilizado 2025: C$ 500,000. Límite fiscal deducible 2%: C$ 100,000. Exceso no deducible 2025 (diferencia permanente): C$ 400,000. [Nota: El C$ 100,000 deducible fiscal no genera diferencia temporaria; el exceso C$ 400,000 es permanente].\n\nSALDOS IMPUESTO DIFERIDO AL 31 DIC 2024:\n- PID por depreciación (saldos años anteriores): C$ 120,000\n- AID por provisión garantías (años anteriores): C$ 90,000\n\nTAZA IR NICARAGUA: 30% (Ley 822 Art. 30). EVALUACIÓN RECUPERABILIDAD AID: PROBABLE.\n\nCalcule: (a) Conciliación fiscal completa, (b) IR Corriente 2025, (c) Variación Impuesto Diferido 2025 (PID y AID), (d) Gasto IR Total, (e) Asientos contables 2025, (f) Presentación en Estado de Resultados y Situación Financiera.",
      explicacion: "CASO INTEGRAL COMPLETO - Agroindustrial Nicaragüense S.A. - 2025 (C$)\n\n========================================\n(A) CONCILIACIÓN FISCAL - IR CORRIENTE 2025\n========================================\nUTILIDAD CONTABLE ANTES DE IR ........................... 18,000,000\n\nAJUSTES DIFERENCIAS PERMANENTES:\n(+) Multas DGI ................................................ 100,000\n(+) Gastos sin factura ........................................ 150,000\n(+) Donaciones exceso 10% ..................................... 80,000\n(+) Deterioro cartera exceso 2% (500,000 - 100,000) ........ 400,000\n(-) Dividendos exentos (retención 15% definitiva) ........ (250,000)\nTotal Diferencias Permanentes NETO ........................ +480,000\n\nRENTA NETA IMPONIBLE (Base IR Corriente) ................. 18,480,000\n\nIMPUESTO CORRIENTE 30% (Ley 822 Art. 30) ................. 5,544,000\n\n========================================\n(B) IMPUESTO DIFERIDO - VARIACIÓN 2025\n========================================\nTASA: 30%\n\n1. PID - DEPRECIACIÓN (Diferencia Temporaria IMPONIBLE):\n   Diferencia temporaria ORIGINADA 2025: 400,000 (BC Activo > BF Activo)\n   PID ORIGINADO 2025: 400,000 x 30% = 120,000 (Aumento PID = Gasto IR Diferido)\n   PID Saldo 31 dic 2024: 120,000\n   PID Saldo 31 dic 2025: 120,000 + 120,000 = 240,000\n\n2. AID - PROVISIÓN GARANTÍAS (Diferencia Temporaria DEDUCIBLE):\n   Diferencia temporaria ORIGINADA 2025: 600,000 (BC Pasivo 600,000 > BF Pasivo 0)\n   AID ORIGINADO 2025: 600,000 x 30% = 180,000 (Aumento AID = Ingreso IR Diferido)\n   AID Saldo 31 dic 2024: 90,000\n   AID Saldo 31 dic 2025: 90,000 + 180,000 = 270,000\n\n3. DETERIORO CARTERA EXCESO 2%: Es DIFERENCIA PERMANENTE (ya incluido en IR Corriente). No genera impuesto diferido.\n\nRESUMEN VARIACIÓN IMPUESTO DIFERIDO 2025:\n- Gasto IR Diferido (Aumento PID): +120,000\n- Ingreso IR Diferido (Aumento AID): -180,000\n- IR DIFERIDO NETO 2025 (INGRESO): -60,000 (Reduce gasto IR total)\n\n========================================\n(C) GASTO TOTAL POR IMPUESTO A LAS GANANCIAS 2025\n========================================\nIR Corriente .............................................. 5,544,000\nIR Diferido Neto (Ingreso) ................................ (60,000)\nGASTO TOTAL POR IMPUESTO (Estado Resultados) ............ 5,484,000\n\nTASA EFECTIVA = 5,484,000 / 18,000,000 = 30.47%\n\n========================================\n(D) ASIENTOS CONTABLES 31 DIC 2025\n========================================\n1. IR CORRIENTE:\n   Debe: 61111 - Gasto IR Corriente (30%) ................. 5,544,000\n   Haber: 21531 - IR Anual por Pagar ...................... 5,544,000\n\n2. IMPUESTO DIFERIDO - PID DEPRECIACIÓN:\n   Debe: 61111 - Gasto IR Diferido (Aumento PID) .......... 120,000\n   Haber: 21811 - Pasivo por Impuesto Diferido ............ 120,000\n\n3. IMPUESTO DIFERIDO - AID PROVISIÓN GARANTÍAS:\n   Debe: 11811 - Activo por Impuesto Diferido ............. 180,000\n   Haber: 61111 - Ingreso IR Diferido (Aumento AID) ....... 180,000\n\n========================================\n(E) PRESENTACIÓN EN ESTADOS FINANCIEROS 31 DIC 2025\n========================================\nESTADO DE RESULTADO INTEGRAL (Extracto):\nUtilidad antes de impuesto a las ganancias ................ 18,000,000\nGasto por impuesto sobre la renta ......................... (5,484,000)\n  Incluye:\n    IR Corriente .......................................... 5,544,000\n    IR Diferido (Ingreso neto) ............................ (60,000)\nGanancia neta del ejercicio ............................... 12,516,000\n\nESTADO DE SITUACIÓN FINANCIERA (Clasificado - No Corriente):\nACTIVO NO CORRIENTE:\n  Activo por impuesto diferido (AID neto) ................. 270,000\nPASIVO NO CORRIENTE:\n  Pasivo por impuesto diferido (PID) ...................... 240,000\n\nNOTA: En Nicaragua, misma autoridad (DGI) y mismo sujeto (RUC único). Compensación neta permitida:\nAID Neto Presentado = 270,000 - 240,000 = 30,000 (Activo No Corriente)\nO presentación bruta con revelación de compensación en notas.\n\nREVELACIÓN EN NOTAS (Sección 29.31):\n- Conciliación tasa efectiva 30.47% vs 30% teórica (explicar diferencias permanentes netas +480,000).\n- Desglose PID: Origen depreciación acelerada fiscal. Saldo 240,000. Se revertirá al converger bases.\n- Desglose AID: Origen provisiones garantías. Saldo 270,000. Recuperabilidad probable (proyecciones utilidades).\n- Compensación neta presentada: AID 270,000 - PID 240,000 = 30,000 Activo No Corriente.",
      asiento: [
        { "cuenta": "61111 - Gasto IR Corriente (30%)", "debe": 5544000.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 5544000.00 },
        { "cuenta": "61111 - Gasto IR Diferido (Aumento PID Depreciación)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido", "debe": 0, "haber": 120000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (AID Provisiones)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "61111 - Ingreso IR Diferido (Aumento AID)", "debe": 0, "haber": 180000.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Contable antes IR", "debe": [], "haber": ["18,000,000.00"], "saldo": "Acreedor: C$ 18,000,000.00" },
        { "cuenta": "Diferencias Permanentes Neto", "debe": ["480,000.00"], "haber": [], "saldo": "Deudor: C$ 480,000.00" },
        { "cuenta": "Renta Neta Imponible", "debe": ["18,480,000.00"], "haber": [], "saldo": "Deudor: C$ 18,480,000.00" },
        { "cuenta": "IR Corriente 30%", "debe": ["5,544,000.00"], "haber": [], "saldo": "Deudor: C$ 5,544,000.00" },
        { "cuenta": "PID Depreciación (Saldo 31 dic 2024)", "debe": [], "haber": ["120,000.00"], "saldo": "Acreedor: C$ 120,000.00" },
        { "cuenta": "PID Depreciación (Origen 2025)", "debe": [], "haber": ["120,000.00"], "saldo": "Acreedor: C$ 120,000.00" },
        { "cuenta": "21811 PID Total 31 dic 2025", "debe": [], "haber": ["240,000.00"], "saldo": "Acreedor: C$ 240,000.00" },
        { "cuenta": "AID Provisiones (Saldo 31 dic 2024)", "debe": ["90,000.00"], "haber": [], "saldo": "Deudor: C$ 90,000.00" },
        { "cuenta": "AID Provisiones (Origen 2025)", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "11811 AID Total 31 dic 2025", "debe": ["270,000.00"], "haber": [], "saldo": "Deudor: C$ 270,000.00" },
        { "cuenta": "Gasto IR Diferido (PID)", "debe": ["120,000.00"], "haber": [], "saldo": "Deudor: C$ 120,000.00" },
        { "cuenta": "Ingreso IR Diferido (AID)", "debe": [], "haber": ["180,000.00"], "saldo": "Acreedor: C$ 180,000.00" },
        { "cuenta": "IR Diferido Neto (Ingreso)", "debe": [], "haber": ["60,000.00"], "saldo": "Acreedor: C$ 60,000.00" },
        { "cuenta": "GASTO IR TOTAL 2025", "debe": ["5,484,000.00"], "haber": [], "saldo": "Deudor: C$ 5,484,000.00" },
        { "cuenta": "AID Neto Presentado (270,000 - 240,000)", "debe": ["30,000.00"], "haber": [], "saldo": "Deudor: C$ 30,000.00 (Activo No Corriente)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u6-q1",
      pregunta: "Según la Sección 29 NIIF PYMES / NIC 12, ¿cómo se compone el Gasto Total por Impuesto a las Ganancias que se presenta en el Estado de Resultado Integral?",
      opciones: [
        "Solo el Impuesto Corriente calculado fiscalmente",
        "Impuesto Corriente + / - Impuesto Diferido (efecto fiscal futuro de recuperar/liquidar importe en libros de activos y pasivos)",
        "Solo el Impuesto Diferido calculado al 30%",
        "La diferencia entre IR pagado e IR devengado"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 29 establece que el gasto (ingreso) total por impuesto = Impuesto Corriente (determinado fiscalmente sobre renta neta imponible del año, 30% en Nicaragua) +/- Impuesto Diferido (efecto fiscal futuro de diferencias temporarias)."
    },
    {
      id: "av-cont-u6-q2",
      pregunta: "En Nicaragua, ¿cuál es la alícuota general del Impuesto sobre la Renta (IR) para personas jurídicas según la Ley 822 Art. 30?",
      opciones: [
        "15%",
        "25%",
        "30%",
        "35%"
      ],
      respuestaCorrecta: 2,
      explicacion: "La Ley 822 Ley de Concertación Tributaria, Art. 30, establece una alícuota general del 30% para personas jurídicas domiciliadas en Nicaragua sobre la renta neta imponible."
    },
    {
      id: "av-cont-u6-q3",
      pregunta: "¿Cuál es la definición técnica de Base Fiscal de un ACTIVO según la Sección 29 NIIF PYMES?",
      opciones: [
        "El valor razonable del activo a la fecha del reporte",
        "El importe que será deducible fiscalmente contra los beneficios económicos gravables que se obtendrán al recuperar el importe en libros del activo",
        "El costo histórico del activo menos depreciación fiscal acumulada",
        "El importe en libros del activo según NIIF"
      ],
      respuestaCorrecta: 1,
      explicacion: "Base Fiscal de un Activo (Sección 29.8): El importe que será deducible fiscalmente cuando se recupere el importe en libros del activo. Si la recuperación no tiene consecuencias fiscales, BF = BC."
    },
    {
      id: "av-cont-u6-q4",
      pregunta: "¿Cuál es la definición técnica de Base Fiscal de un PASIVO según la Sección 29 NIIF PYMES?",
      opciones: [
        "El valor presente de los flujos de caja futuros",
        "El importe en libros del pasivo menos cualquier importe que sea deducible fiscalmente en períodos futuros con respecto a ese pasivo",
        "El monto nominal de la deuda",
        "El costo amortizado del pasivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Base Fiscal de un Pasivo (Sección 29.9): Importe en libros del pasivo MENOS cualquier importe deducible fiscalmente en el futuro. Ej. Provisión Art. 45: BC = monto provisto, BF = 0 (deducible al pago), diferencia temporaria deducible = AID."
    },
    {
      id: "av-cont-u6-q5",
      pregunta: "Las DIFERENCIAS PERMANENTES (ej. multas DGI, gastos sin factura, dividendos exentos) ¿generan activo o pasivo por impuesto diferido?",
      opciones: [
        "Sí, generan Activo por Impuesto Diferido (AID)",
        "Sí, generan Pasivo por Impuesto Diferido (PID)",
        "NO, afectan la conciliación fiscal del año y la tasa efectiva, pero NO generan impuesto diferido",
        "Generan ambos, AID y PID, que se compensan"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las diferencias permanentes (gastos no deducibles Art. 43 LCT, ingresos exentos) se revierten NUNCA. Solo afectan la conciliación: Utilidad Contable -> Renta Neta Imponible -> IR Corriente, y la tasa efectiva. No hay diferencia temporaria -> no hay impuesto diferido."
    },
    {
      id: "av-cont-u6-q6",
      pregunta: "Una Diferencia Temporaria IMPONIBLE (Base Contable Activo > Base Fiscal Activo, o Base Contable Pasivo < Base Fiscal Pasivo) genera:",
      opciones: [
        "Un Activo por Impuesto Diferido (AID)",
        "Un Pasivo por Impuesto Diferido (PID)",
        "Ni AID ni PID",
        "Un ingreso diferido inmediato"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia Temporaria Imponible -> se pagará MÁS impuesto en el futuro al recuperar/liquidar -> PASIVO por Impuesto Diferido (PID). Ejemplos: Depreciación fiscal acelerada > contable; Revaluación PPE sin efecto fiscal."
    },
    {
      id: "av-cont-u6-q7",
      pregunta: "Una Diferencia Temporaria DEDUCIBLE (Base Contable Activo < Base Fiscal Activo, o Base Contable Pasivo > Base Fiscal Pasivo) genera:",
      opciones: [
        "Un Activo por Impuesto Diferido (AID)",
        "Un Pasivo por Impuesto Diferido (PID)",
        "Solo afecta el IR Corriente",
        "Una reserva en el patrimonio"
      ],
      respuestaCorrecta: 0,
      explicacion: "Diferencia Temporaria Deducible -> se pagará MENOS impuesto en el futuro (habrá deducción fiscal futura) -> ACTIVO por Impuesto Diferido (AID). Ejemplos: Provisiones Art. 45/garantías (deducibles al pago); Deterioro NIIF > límite fiscal 2%; Pérdidas fiscales compensables."
    },
    {
      id: "av-cont-u6-q8",
      pregunta: "En Nicaragua, la depreciación fiscal acelerada (Art. 44 LCT, ej. 10% saldo decreciente) MAYOR que la depreciación contable lineal genera:",
      opciones: [
        "Un Activo por Impuesto Diferido (AID)",
        "Un Pasivo por Impuesto Diferido (PID)",
        "Una diferencia permanente",
        "No genera efecto fiscal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Depreciación fiscal > contable -> Base Fiscal Activo < Base Contable Activo -> Diferencia Temporaria IMPONIBLE -> PID. Al 30%: PID = (Dep. Fiscal Acum. - Dep. Contable Acum.) x 30%."
    },
    {
      id: "av-cont-u6-q9",
      pregunta: "Una provisión por indemnización laboral Art. 45 acumulada contablemente (Sección 21) pero NO deducible fiscalmente hasta su PAGO EFECTIVO (Art. 43 LCT) genera:",
      opciones: [
        "Un Pasivo por Impuesto Diferido (PID)",
        "Un Activo por Impuesto Diferido (AID)",
        "Una diferencia permanente (gasto no deducible永远)",
        "No genera efecto en impuestos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Provisión Art. 45: BC Pasivo = monto provisto (ej. 800,000). BF Pasivo = 0 (deducible futuro al pago = 800,000). BC > BF -> Diferencia Temporaria DEDUCIBLE -> AID = Diferencia x 30%. Se revierte al pagarse (Casos 3 y 4)."
    },
    {
      id: "av-cont-u6-q10",
      pregunta: "Según la Sección 29.26-29.27 NIIF PYMES, ¿cómo se clasifican SIEMPRE los Activos y Pasivos por Impuesto Diferido en el Estado de Situación Financiera?",
      opciones: [
        "Corrientes si se esperan realizar/liquidar en 12 meses, No Corrientes en caso contrario",
        "SIEMPRE como No Corrientes, independientemente de cuándo se espere su realización o liquidación",
        "Como Corrientes si la tasa de IR es 30%",
        "En el Patrimonio como reservas"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 29.26-29.27 es taxativa: Activos y Pasivos por Impuesto Diferido SIEMPRE se clasifican como NO CORRIENTES, sin excepción por plazo de realización."
    },
    {
      id: "av-cont-u6-q11",
      pregunta: "¿Cuándo se puede compensar (offsetting) Activo por Impuesto Diferido (AID) y Pasivo por Impuesto Diferido (PID) presentándolos NETOS en el Estado de Situación Financiera?",
      opciones: [
        "Siempre, porque son del mismo rubro",
        "Nunca, deben presentarse brutos",
        "Solo si existe DERECHO LEGAL EXIGIBLE a compensar impuestos corrientes, mismo sujeto pasivo y misma autoridad tributaria (DGI Nicaragua), y la intención de liquidar netamente",
        "Solo si la empresa está en zona franca"
      ],
      respuestaCorrecta: 2,
      explicacion: "Sección 29.27: Compensación permitida SOLO si (a) derecho legal exigible a compensar impuestos corrientes (misma autoridad DGI, mismo RUC), y (b) intención de liquidar neto o realizar/liquidar simultáneamente. En Nicaragua usualmente se compensa neto."
    },
    {
      id: "av-cont-u6-q12",
      pregunta: "En la evaluación de RECUPERABILIDAD de un Activo por Impuesto Diferido (AID) según Sección 29.24-29.25, ¿qué criterio se usa para decidir si se reconoce?",
      opciones: [
        "Si es POSIBLE (>0%) que haya utilidad gravable futura",
        "Si es PROBABLE (>50%, más probable que no) que haya utilidad gravable futura suficiente para utilizar la diferencia temporaria deducible",
        "Si la empresa tiene pérdidas fiscales pendientes",
        "Si el AID supera el 10% del activo total"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 29.24: AID se reconoce SOLO en la medida en que sea PROBABLE (más probable que no, >50%) que la entidad genere utilidad gravable futura suficiente. Se consideran: proyecciones, diferencias temporarias imponibles que reviertan en mismos períodos, estrategias fiscales viables. Se reevalúa cada cierre."
    }
  ]
};