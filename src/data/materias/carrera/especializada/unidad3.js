// src/data/materias/carrera/especializada/unidad3.js
// Nivel Carrera - Contabilidad Especializada: Unidad 3 - Seguros, Fianzas y Reaseguros (Ley 733, SIBOIF, Nicaragua)

export const unidad3 = {
  id: "carr-esp-u3",
  numero: 3,
  titulo: "Contabilidad de Seguros, Fianzas y Reaseguros (Ley 733)",
  subtitulo: "Regulación SIBOIF del sector asegurador en Nicaragua, emisión de pólizas, reservas técnicas, siniestros y contratos de reaseguro",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco Regulatorio y Supervisión del Sector Asegurador en Nicaragua (SIBOIF y Ley 733)\nLa Ley No. 733, Ley General de Seguros, Reaseguros y Fianzas, es el marco normativo que regula la operación de las entidades aseguradoras, reaseguradoras y fiadoras en la República de Nicaragua. La Superintendencia de Bancos y Otras Instituciones Financieras (SIBOIF) es el ente supervisor encargado de otorgar licencias de operación, registrar pólizas, inspeccionar la solvencia y asegurar el cumplimiento de las Normas Prudenciales aplicables a las aseguradoras. Ninguna persona natural o jurídica puede operar como aseguradora sin la autorización previa y por escrito de la SIBOIF, y los intermediarios de seguros (agentes y corredores) también deben estar debidamente inscritos y supervisados. Las expresiones monetarias de las pólizas pueden denominarse en Córdobas (C$) o en Dólares (US$), según lo pactado entre las partes y lo permitido por la normativa cambiaria vigente.\n\nLa SIBOIF clasifica el negocio asegurador en tres grandes ramos:\nA) Seguros Patrimoniales o de Daños: cubren pérdidas o daños a bienes, derechos e intereses patrimoniales (incendio, robo, transporte, responsabilidad civil, multiriesgo, transporte de cargas, entre otros).\nB) Seguros de Personas o de Vida: cubren riesgos sobre la vida, integridad física o salud de personas (vida individual, vida grupal, accidentes personales, salud, gastos médicos). Incluyen pólizas de largo plazo que generan reservas matemáticas.\nC) Fianzas: garantías accesorias mediante las cuales el fiador responde ante el beneficiario por el cumplimiento de obligaciones de un principal (fianzas de cumplimiento, licitaciones, aduaneras, judiciales, administrativas y de lease)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Normativo y Citas de la Supervisión Aseguradora",
      texto: "• Ley No. 733 (Ley General de Seguros, Reaseguros y Fianzas): establece los requisitos de constitución, patrimonio mínimo, licencia de operación, técnicas de suscripción y obligaciones de las entidades aseguradoras, reaseguradoras y fiadoras en Nicaragua.\n• Normas Prudenciales de la SIBOIF: regulan la solvencia, liquidez, reservas técnicas mínimas, reaseguro, inversiones técnicas y presentación de informes financieros al ente supervisor.\n• Ley No. 822 (Ley de Concertación Tributaria) y su Reglamento: rigen el tratamiento fiscal de primas, indemnizaciones, comisiones de reaseguro y retenciones del Impuesto sobre la Renta ante la DGI.",
      citas: ["SIBOIF-SEG", "SIBOIF-NORMAS-PRUDENCIALES", "LCT-ART53"]
    },
    {
      tipo: "parrafo",
      texto: "2. Estructura del Plan de Cuentas del Asegurador y Reconocimiento de Primas Emitidas, Devengadas y por Cobrar\nEl plan de cuentas de una entidad aseguradora en Nicaragua debe estructurarse para separar claramente las operaciones de suscripción (emisión de pólizas y cobro de primas) de las reservas técnicas, los siniestros y el reaseguro, valorando cada operación en la moneda de la póliza (Córdobas C$ o Dólares US$). Las cuentas clave incluyen:\n• 11xxx Bancos y Caja: primas recibidas por depósito, transferencia o cheque.\n• 13xxx Primas por Cobrar: prima devengada aún no cobrada del asegurado.\n• 411xx Primas Emitidas: total de la prima facturada al emitir o renovar la póliza, ingreso por devengarse a lo largo de la vigencia.\n• 412xx Primas Devengadas: porción de la prima emitida que ya se ganó al transcurrir el tiempo de riesgo, reconocida como ingreso del período.\n• 24xxx Prima Pagada por Anticipado / Prima No Devengada: pasivo por primas emitidas aún no devengadas.\n• 25xxx Reservas Técnicas Obligatorias: riesgos en curso, siniestros pendientes, matemática y catastróficas.\n\nReconocimiento de primas: la Prima Emitida se contabiliza al emitir la póliza y se distribuye linealmente a lo largo de la vigencia como Prima Devengada. Si la prima se paga fraccionada (mensual, trimestral o semestral), cada cuota se devenga proporcionalmente al periodo de cobertura que financia; el saldo pendiente de cuotas no vencidas se mantiene en Primas por Cobrar. En caso de cancelación por falta de pago del asegurado, se deja de devengar la prima correspondiente al periodo no cubierto, se cancela la cobertura y la prima por cobrar impagable se reclasifica como pérdida por deterioro o gasto de cancelación, documentando el aviso de cancelación conforme a la póliza y a la Ley 733."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Asientos Contables de Primas Fraccionadas y Cancelación por Falta de Pago",
      texto: "Ejemplo práctico: se emite una póliza de incendio por C$ 120,000.00 con vigencia de 12 meses y prima fraccionada en 4 cuotas trimestrales de C$ 30,000.00. Al emitir: Primas Emitidas C$ 120,000.00 (Haber) y Primas por Cobrar C$ 120,000.00 (Debe). Al cobrar la primera cuota: Bancos C$ 30,000.00 (Debe) y Primas por Cobrar C$ 30,000.00 (Haber). Cada mes se devenga 1/12 de la prima emitida: Primas Devengadas C$ 10,000.00 (Haber) contra la cuenta de prima no devengada. Si el asegurado deja de pagar la segunda cuota y la póliza se cancela por falta de pago, se deja de devengar el saldo no cubierto y la prima por cobrar impagable se transfiere a gasto de cancelación o pérdida por deterioro, con el soporte del aviso de cancelación notificado al asegurado."
    },
    {
      tipo: "parrafo",
      texto: "3. Reservas Técnicas Obligatorias según la Ley 733 y las Normas Prudenciales de la SIBOIF\nToda entidad aseguradora debe constituir y mantener reservas técnicas que garanticen el pago de futuras obligaciones con los asegurados y terceros, valoradas en la moneda de la póliza (Córdobas C$ o Dólares US$). Las reservas principales son:\nA) Reserva de Riesgos en Curso (prima no devengada): representa la porción de primas emitidas correspondiente al periodo de riesgo aún no transcurrido al cierre. Se calcula principalmente por el método 1/365 o 1/12 sobre la prima devengada pendiente, salvo que las Normas Prudenciales de la SIBOIF exijan bases más conservadoras.\nB) Reserva Matemática: aplicable a seguros de vida a largo plazo; representa el valor actuarial de las obligaciones futuras con los asegurados, calculada con tablas de mortalidad, tasas de interés técnicas y supuestos de permanencia, aprobados por la SIBOIF.\nC) Reserva para Siniestros Pendientes de Liquidación o Pago: incluye los siniestros ocurridos y notificados pero aún no liquidados (reserva por caso), más una reserva por siniestros ocurridos pero no reportados (IBNR), estimando el costo final de indemnización, gastos de ajuste y salvamentos.\nD) Reserva para Riesgos Catastróficos: reserva adicional para eventos de gran magnitud (terremotos, huracanes, inundaciones) que afecten simultáneamente a muchos asegurados, constituida según los parámetros de solvencia y exposición establecidos por la SIBOIF."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Sustento Normativo de las Reservas Técnicas",
      texto: "• Ley No. 733: obliga a las aseguradoras a constituir reservas técnicas suficientes para cubrir las obligaciones derivadas de las pólizas emitidas.\n• Normas Prudenciales de la SIBOIF: fijan los métodos de cálculo, las tasas de descuento y los requisitos de suficiencia y disponibilidad de activos que respalden cada reserva técnica.\n• NIIF para PYMES / NIIS (según aplique a la entidad): reconocimiento y medición de los contratos de seguro y las pasividades técnicas en los estados financieros.",
      citas: ["LEY-733-RESERVAS"]
    },
    {
      tipo: "parrafo",
      texto: "4. Contabilización del Siniestro: Aviso, Ajuste, Liquidación y Pago de Indemnizaciones\nEl ciclo contable del siniestro inicia con el aviso del asegurado dentro del plazo establecido en la póliza y la Ley 733. Contablemente:\n1) Aviso y provisión: al recibirse el aviso, se reconoce una provisión por siniestro pendiente de liquidación (cargo a Gasto por Siniestros y abono a Reserva para Siniestros Pendientes), estimando el costo probable de indemnización en C$ o US$.\n2) Ajuste y liquidación: el ajustador determina el monto de la pérdida, aplicando deducciones, depreciación y valores de rescate; se ajusta la reserva a la indemnización líquida aprobada.\n3) Pago de indemnización: se abona Bancos (C$ o US$) y se carga la Reserva para Siniestros Pendientes; si el pago excede la reserva provisionada, la diferencia se reconoce como gasto adicional del periodo.\n4) Recuperación de salvamentos: los bienes rescatados (salvamento) se registran como un activo temporal (Salvamentos por Recuperar) a su valor estimado de realización y se abonan en contra del gasto de siniestro o de la indemnización pagada al venderse.\n5) Deducibles: el deducible pactado en la póliza se retiene de la indemnización y se contabiliza como cargo contra el asegurado o como reducción del gasto de siniestro, según sea una franquicia que el asegurado asume directamente."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Reglas Prácticas para Salvamentos y Deducibles",
      texto: "El salvamento (bien recuperado tras el siniestro) nunca se ingresa como ingreso ordinario: se valora a su precio de mercado estimado, se contabiliza como recuperación del gasto de siniestro y se documenta con acta de peritaje. El deducible se informa al asegurado antes de la liquidación; si la aseguradora adelanta el pago íntegro, se registra una cuenta por cobrar al asegurado por el monto del deducible, exigible en efectivo (C$ o US$) o en el siguiente pago de prima. Todo pago de indemnización requiere factura o recibo de liberación firmado por el beneficiario, conservado como soporte fiscal ante la DGI conforme a la Ley 822."
    },
    {
      tipo: "parrafo",
      texto: "5. Contratos de Reaseguro: Cedido y Aceptado, Proporcional y No Proporcional\nEl reaseguro permite a la aseguradora (cedente) transferir parte del riesgo a un reasegurador. Se distingue el reaseguro cedido (la aseguradora cede riesgo) del reaseguro aceptado (la aseguradora asume riesgo de otra aseguradora). Los principales tipos son:\nA) Reaseguro proporcional - Cuota Parte: cedente y reasegurador comparten primas y siniestros en un porcentaje fijo (por ejemplo, 70 % cedente / 30 % reasegurador).\nB) Reaseguro proporcional - Excedente: la aseguradora retiene una parte por riesgo (retención) y cede el excedente que supere esa retención al reasegurador, en proporción a la suma asegurada.\nC) Reaseguro no proporcional - Exceso de Pérdida (XL): el reasegurador responde solo por siniestros que excedan un nivel de retención prioritario (por riesgo o por evento), pagando el exceso hasta un límite, sin participación proporcional en las primas.\nContablemente, las primas cedidas se registran como reducción de Primas Emitidas (o gasto de reaseguro cedido), y las primas aceptadas como ingreso de reaseguro asumido. Las comisiones de reaseguro (comisión de cesión, de participación o de corretaje) se reconocen como gasto o ingreso según corresponda, y los saldos con reaseguradores se llevan en cuentas de Primas por Cobrar a Reaseguradores, Recuperaciones de Siniestros por Cobrar y Proveedores Reaseguradores."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Retención Definitiva del 1.5 % del IR sobre Primas de Reaseguro Pagadas a No Residentes (Ley 822, Art. 53)",
      texto: "Conforme al Artículo 53 de la Ley No. 822, Ley de Concertación Tributaria, las primas de reaseguro pagadas por aseguradoras nicaragüenses a reaseguradores no residentes (sin domicilio ni establecimiento permanente en Nicaragua) están sujetas a una retención definitiva del 1.5 % sobre el Impuesto sobre la Renta. Contablemente, al pagar la prima cedida al reasegurador no residente en US$ o C$, se registra la prima cedida en su monto bruto, se reconoce la retención de IR del 1.5 % como un pasivo por retenciones por pagar a la DGI, y se abona el neto al reasegurador. Esta retención es definitiva para el no residente y debe declararse y pagarse a la DGI en los plazos de la LCT, con el soporte del contrato de reaseguro y el comprobante de retención.",
      citas: ["LCT-ART53", "LEY-733-REASEGURO"]
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Emisión y cobro de póliza de seguro patrimonial anual con IVA 15% y prima fraccionada",
      enunciado: "Una empresa nicaragüense contrata una póliza de incendio (seguro patrimonial) por un valor asegurado de C$ 500,000.00. La prima anual es C$ 120,000.00 más 15% de IVA (C$ 18,000.00), totalizando C$ 138,000.00. La prima se fracciona en 4 cuotas trimestrales de C$ 34,500.00 cada una. Al emitirse la póliza se registra la prima total y el IVA, y se cobra la primera cuota.",
      explicacion: "Al emitir la póliza se reconoce el derecho de cobro total por la prima más IVA, separando la prima como saldo no devengado (Reserva de Riesgos en Curso) y el IVA como débito fiscal por pagar a la DGI. Al cobrar la primera cuota se efectiviza parte del cobro en Bancos. Cada trimestre se devengará 1/4 de la prima (C$ 30,000.00) como ingreso del periodo.",
      asiento: [
        { cuenta: "13111 - Primas por Cobrar (prima + IVA póliza anual)", debe: 138000.00, haber: 0 },
        { cuenta: "24111 - Primas No Devengadas / Reserva Riesgos en Curso", debe: 0, haber: 120000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar (15%)", debe: 0, haber: 18000.00 },
        { cuenta: "11131 - Bancos Nacionales (cobro primera cuota trimestral)", debe: 34500.00, haber: 0 },
        { cuenta: "13111 - Primas por Cobrar (primera cuota cobrada)", debe: 0, haber: 34500.00 }
      ],
      cuentasT: [
        { cuenta: "13111 Primas por Cobrar", debe: ["138,000.00"], haber: ["34,500.00"], saldo: "Deudor: C$ 103,500.00" },
        { cuenta: "24111 Primas No Devengadas (Reserva Riesgos en Curso)", debe: [], haber: ["120,000.00"], saldo: "Acreedor: C$ 120,000.00" },
        { cuenta: "21541 IVA Débito Fiscal por Pagar (15%)", debe: [], haber: ["18,000.00"], saldo: "Acreedor: C$ 18,000.00" },
        { cuenta: "11131 Bancos Nacionales (cobro cuota 1)", debe: ["34,500.00"], haber: [], saldo: "Deudor: C$ 34,500.00" }
      ]
    },
    {
      titulo: "Caso 2: Constitución y devengo mensual de la Reserva de Riesgos en Curso",
      enunciado: "Al cerrar el primer mes de vigencia de la póliza de incendio del Caso 1 (prima anual C$ 120,000.00, vigencia 12 meses), se ha devengado 1/12 de la prima emitida (C$ 10,000.00). Se debe trasladar esa porción de la Reserva de Riesgos en Curso al ingreso por Primas Devengadas.",
      explicacion: "Se reconoce el devengo mensual de la prima: se disminuye la Reserva de Riesgos en Curso (prima no devengada) y se reconoce el ingreso mensual por la porción de riesgo ya transcurrida. Al cierre de los 12 meses la reserva se agotará totalmente y la prima completa se habrá devengado como ingreso.",
      asiento: [
        { cuenta: "24111 - Primas No Devengadas / Reserva Riesgos en Curso (devengo mes 1)", debe: 10000.00, haber: 0 },
        { cuenta: "41211 - Primas Devengadas (ingreso mensual de prima)", debe: 0, haber: 10000.00 }
      ],
      cuentasT: [
        { cuenta: "24111 Primas No Devengadas (Reserva Riesgos en Curso)", debe: ["10,000.00"], haber: ["120,000.00"], saldo: "Acreedor: C$ 110,000.00" },
        { cuenta: "41211 Primas Devengadas (ingreso del mes)", debe: [], haber: ["10,000.00"], saldo: "Acreedor: C$ 10,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Registro de aviso, ajuste y pago de siniestro vehicular con deducible y salvamento",
      enunciado: "Una póliza de auto cubre un vehículo asegurado por C$ 20,000.00. Ocurre un siniestro de colisión con pérdida reparable estimada en C$ 10,000.00. La póliza tiene un deducible de C$ 1,000.00 que asume el asegurado. Se recupera un salvamento (partes del vehículo) valorado en C$ 2,000.00. Se paga la indemnización neta al asegurado.",
      explicacion: "Se reconoce el gasto bruto del siniestro de C$ 10,000.00. Se registra el deducible de C$ 1,000.00 como cuenta por cobrar al asegurado y el salvamento de C$ 2,000.00 como reducción del gasto (recuperación). Se paga la indemnización neta de C$ 9,000.00 (C$ 10,000.00 menos C$ 1,000.00 de deducible). El soporte es el recibo de liberación firmado por el beneficiario, conforme a la Ley 822.",
      asiento: [
        { cuenta: "62111 - Gastos por Siniestros (indemnización bruta)", debe: 10000.00, haber: 0 },
        { cuenta: "13311 - Cuenta por Cobrar al Asegurado (Deducible)", debe: 1000.00, haber: 0 },
        { cuenta: "13211 - Salvamentos Recuperados (reducción de gasto)", debe: 0, haber: 2000.00 },
        { cuenta: "11131 - Bancos Nacionales (pago indemnización neta al asegurado)", debe: 0, haber: 9000.00 }
      ],
      cuentasT: [
        { cuenta: "62111 Gastos por Siniestros", debe: ["10,000.00"], haber: ["2,000.00"], saldo: "Deudor neto: C$ 8,000.00" },
        { cuenta: "13311 Cuenta por Cobrar al Asegurado (Deducible)", debe: ["1,000.00"], haber: [], saldo: "Deudor: C$ 1,000.00" },
        { cuenta: "13211 Salvamentos Recuperados", debe: [], haber: ["2,000.00"], saldo: "Acreedor: C$ 2,000.00" },
        { cuenta: "11131 Bancos Nacionales (pago indemnización)", debe: [], haber: ["9,000.00"], saldo: "Abono por pago: C$ 9,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Cesión de riesgo en reaseguro proporcional Cuota Parte con comisión y retención definitiva del 1.5% IR a reaseguradora extranjera",
      enunciado: "Una aseguradora nicaragüense cede el 30% de una póliza de incendio a un reasegurador no residente (sin establecimiento permanente en Nicaragua). La prima anual de la póliza es de US$ 100,000.00. La prima cedida (30%) asciende a US$ 30,000.00. El reasegurador reconoce una comisión de reaseguro del 25% sobre la prima cedida (US$ 7,500.00). Se aplica la retención definitiva del 1.5% del Impuesto sobre la Renta sobre la prima cedida al no residente (US$ 450.00) según el Art. 53 de la Ley 822.",
      explicacion: "Se registra el gasto por prima cedida al reasegurador (US$ 30,000.00) y el ingreso por comisión de reaseguro recibida (US$ 7,500.00). Se paga neto al reasegurador: US$ 30,000.00 - US$ 7,500.00 (comisión) - US$ 450.00 (retención IR) = US$ 22,050.00. La retención del 1.5% IR se contabiliza como pasivo por retenciones por pagar a la DGI, conforme al Art. 53 de la Ley 822, y es definitiva para el reasegurador no residente.",
      asiento: [
        { cuenta: "62211 - Prima Cedida a Reaseguradores (30% de US$ 100,000)", debe: 30000.00, haber: 0 },
        { cuenta: "41221 - Comisiones de Reaseguro Recibidas (25% de prima cedida)", debe: 0, haber: 7500.00 },
        { cuenta: "11131 - Bancos Nacionales en US$ (pago neto al reasegurador)", debe: 0, haber: 22050.00 },
        { cuenta: "21531 - Retención IR por Pagar a DGI (1.5% Art. 53 Ley 822)", debe: 0, haber: 450.00 }
      ],
      cuentasT: [
        { cuenta: "62211 Prima Cedida a Reaseguradores", debe: ["30,000.00"], haber: [], saldo: "Deudor: US$ 30,000.00" },
        { cuenta: "41221 Comisiones de Reaseguro Recibidas", debe: [], haber: ["7,500.00"], saldo: "Acreedor: US$ 7,500.00" },
        { cuenta: "11131 Bancos Nacionales en US$ (pago neto)", debe: [], haber: ["22,050.00"], saldo: "Abono por pago neto: US$ 22,050.00" },
        { cuenta: "21531 Retención IR por Pagar a DGI (1.5%)", debe: [], haber: ["450.00"], saldo: "Acreedor: US$ 450.00" }
      ]
    },
    {
      titulo: "Caso 5: Emisión de fianza de cumplimiento de contrato",
      enunciado: "Una constructora nicaragüense solicita una fianza de cumplimiento para un contrato de obra pública por C$ 500,000.00. La entidad fiadora emite la fianza cobrando una prima del 2% sobre el monto garantizado: C$ 10,000.00 más 15% de IVA (C$ 1,500.00), totalizando C$ 11,500.00. El contratante paga la prima al momento de la emisión.",
      explicacion: "Se registra el cobro de la prima de fianza más el IVA correspondiente. La prima de C$ 10,000.00 se reconoce como ingreso de primas emitidas del ramo de fianzas y el IVA de C$ 1,500.00 como débito fiscal por pagar a la DGI conforme a la Ley 822. La fianza constituye una garantía accesoria regulada por la Ley 733 y supervisada por la SIBOIF.",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (cobro prima de fianza + IVA)", debe: 11500.00, haber: 0 },
        { cuenta: "41131 - Primas Emitidas de Fianzas (2% de C$ 500,000)", debe: 0, haber: 10000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar (15%)", debe: 0, haber: 1500.00 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos Nacionales (cobro prima fianza)", debe: ["11,500.00"], haber: [], saldo: "Deudor: C$ 11,500.00" },
        { cuenta: "41131 Primas Emitidas de Fianzas", debe: [], haber: ["10,000.00"], saldo: "Acreedor: C$ 10,000.00" },
        { cuenta: "21541 IVA Débito Fiscal por Pagar (15%)", debe: [], haber: ["1,500.00"], saldo: "Acreedor: C$ 1,500.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-esp-u3-q1",
      pregunta: "¿Qué entidad nicaragüense supervisa y otorga licencias de operación a las aseguradoras, reaseguradoras y fiadoras según la Ley 733?",
      opciones: [
        "SIBOIF",
        "DGI",
        "CCPN",
        "INSS"
      ],
      respuestaCorrecta: 0,
      explicacion: "La Superintendencia de Bancos y Otras Instituciones Financieras (SIBOIF) es el ente supervisor del sector asegurador en Nicaragua, encargado de otorgar licencias, registrar pólizas y velar por el cumplimiento de las Normas Prudenciales bajo la Ley No. 733."
    },
    {
      id: "carr-esp-u3-q2",
      pregunta: "¿Cuál de las siguientes opciones NO forma parte de los tres grandes ramos de seguros clasificados por la SIBOIF bajo la Ley 733?",
      opciones: [
        "Seguros Patrimoniales o de Daños",
        "Seguros de Personas o de Vida",
        "Fianzas",
        "Seguros de Cultivos Agrícolas como ramo independiente principal"
      ],
      respuestaCorrecta: 3,
      explicacion: "La SIBOIF clasifica el negocio asegurador en tres grandes ramos: Seguros Patrimoniales o de Daños, Seguros de Personas/Vida y Fianzas. Los seguros de cultivos pueden incluirse dentro de seguros patrimoniales, pero no son un cuarto ramo principal independiente."
    },
    {
      id: "carr-esp-u3-q3",
      pregunta: "¿Qué cuenta contable representa la porción de prima emitida que aún no se ha devengado al cierre del período (prima no devengada)?",
      opciones: [
        "Reserva de Riesgos en Curso / Prima No Devengada",
        "Primas Devengadas",
        "Reserva Matemática",
        "Reserva para Siniestros Pendientes de Liquidación"
      ],
      respuestaCorrecta: 0,
      explicacion: "La Reserva de Riesgos en Curso (prima no devengada) representa la parte de la prima emitida correspondiente al periodo de riesgo aún no transcurrido, y se contabiliza como un pasivo técnico hasta que se devenga con el paso del tiempo."
    },
    {
      id: "carr-esp-u3-q4",
      pregunta: "¿Cuál es la reserva técnica obligatoria aplicable específicamente a los seguros de vida a largo plazo?",
      opciones: [
        "Reserva Matemática",
        "Reserva de Riesgos en Curso",
        "Reserva para Riesgos Catastróficos",
        "Reserva para Siniestros Pendientes de Liquidación"
      ],
      respuestaCorrecta: 0,
      explicacion: "La Reserva Matemática representa el valor actuarial de las obligaciones futuras de los seguros de vida a largo plazo, calculada con tablas de mortalidad, tasas de interés técnicas y supuestos de permanencia aprobados por la SIBOIF."
    },
    {
      id: "carr-esp-u3-q5",
      pregunta: "Al registrar el pago de una indemnización de siniestro con descuento del deducible pactado, ¿cómo se contabiliza el deducible?",
      opciones: [
        "Como una cuenta por cobrar al asegurado (activo)",
        "Como un ingreso ordinario inmediato de la aseguradora",
        "Como una reducción del pasivo técnico",
        "Como un gasto adicional de la aseguradora"
      ],
      respuestaCorrecta: 0,
      explicacion: "El deducible es la parte del siniestro que asume el asegurado. Si la aseguradora paga la indemnización íntegra, se registra una cuenta por cobrar al asegurado por el monto del deducible, exigible en efectivo o contra el siguiente pago de prima."
    },
    {
      id: "carr-esp-u3-q6",
      pregunta: "¿Qué representa el salvamento en la contabilización de siniestros?",
      opciones: [
        "El valor de los bienes recuperados tras el siniestro, registrado como reducción del gasto de siniestro o activo temporal",
        "El deducible pagado por el asegurado",
        "La prima no devengada al cierre del periodo",
        "La comisión de reaseguro recibida"
      ],
      respuestaCorrecta: 0,
      explicacion: "El salvamento son los bienes rescatados después del siniestro. Se valora a su precio estimado de realización, se contabiliza como recuperación del gasto de siniestro y se documenta con acta de peritaje; nunca se ingresa como ingreso ordinario."
    },
    {
      id: "carr-esp-u3-q7",
      pregunta: "En un reaseguro proporcional tipo Cuota Parte, ¿cómo participan el cedente y el reasegurador?",
      opciones: [
        "Comparten primas y siniestros en un porcentaje fijo acordado",
        "Solo el reasegurador responde por siniestros que excedan un límite de retención",
        "El cedente retiene el 100% del riesgo y el reasegurador no participa",
        "No existe comisión de reaseguro ni participación en primas"
      ],
      respuestaCorrecta: 0,
      explicacion: "En el reaseguro proporcional Cuota Parte, cedente y reasegurador comparten las primas y los siniestros en un porcentaje fijo (por ejemplo, 70% cedente y 30% reasegurador), con correspondiente comisión de reaseguro."
    },
    {
      id: "carr-esp-u3-q8",
      pregunta: "¿Qué retención definitiva aplica sobre las primas de reaseguro pagadas por una aseguradora nicaragüense a un reasegurador no residente, según el Artículo 53 de la Ley 822?",
      opciones: [
        "1.5% del Impuesto sobre la Renta",
        "15% de IVA",
        "2% de retención en la fuente",
        "No aplica ninguna retención"
      ],
      respuestaCorrecta: 0,
      explicacion: "El Artículo 53 de la Ley No. 822 (Ley de Concertación Tributaria) establece una retención definitiva del 1.5% sobre el Impuesto sobre la Renta para primas de reaseguro pagadas a reaseguradores no residentes, declarada y pagada ante la DGI."
    },
    {
      id: "carr-esp-u3-q9",
      pregunta: "¿En qué moneda(s) pueden denominarse las pólizas de seguros en Nicaragua conforme a la Ley 733 y la normativa cambiaria?",
      opciones: [
        "Córdobas (C$) o Dólares (US$)",
        "Solo Córdobas (C$)",
        "Solo Dólares (US$)",
        "Solo Euros"
      ],
      respuestaCorrecta: 0,
      explicacion: "Las expresiones monetarias de las pólizas de seguros en Nicaragua pueden denominarse en Córdobas (C$) o en Dólares (US$), según lo pactado entre las partes y lo permitido por la normativa cambiaria vigente."
    },
    {
      id: "carr-esp-u3-q10",
      pregunta: "¿Qué ocurre con la prima por cobrar cuando el asegurado cancela la póliza por falta de pago?",
      opciones: [
        "Se deja de devengar la prima del periodo no cubierto y la prima impagable se reclasifica como pérdida o gasto de cancelación",
        "Se transfiere automáticamente a las reservas técnicas de siniestros",
        "Se duplica el monto de la prima devengada",
        "Se ignora contablemente hasta el siguiente ejercicio fiscal"
      ],
      respuestaCorrecta: 0,
      explicacion: "Ante la cancelación por falta de pago, se deja de devengar la prima correspondiente al periodo de riesgo no cubierto, se cancela la cobertura y la prima por cobrar impagable se reclasifica como gasto de cancelación o pérdida por deterioro, con el aviso de cancelación notificado al asegurado."
    },
    {
      id: "carr-esp-u3-q11",
      pregunta: "¿Qué cuenta se acredita al reconocer el devengo mensual de la prima dentro de la Reserva de Riesgos en Curso?",
      opciones: [
        "Primas Devengadas (ingreso del periodo)",
        "Primas por Cobrar",
        "Bancos Nacionales",
        "Reserva para Siniestros Pendientes de Liquidación"
      ],
      respuestaCorrecta: 0,
      explicacion: "Al devengarse mensualmente la prima, se debita la Reserva de Riesgos en Curso (prima no devengada) y se acredita la cuenta de Primas Devengadas, reconociendo el ingreso por la porción de riesgo ya transcurrida."
    },
    {
      id: "carr-esp-u3-q12",
      pregunta: "¿Qué documento soporta fiscalmente el pago de indemnizaciones de siniestros ante la DGI conforme a la Ley 822?",
      opciones: [
        "Factura o recibo de liberación firmado por el beneficiario",
        "Solo la póliza de seguro",
        "Un correo electrónico entre asegurador y asegurado",
        "No se requiere soporte documental"
      ],
      respuestaCorrecta: 0,
      explicacion: "Todo pago de indemnización de siniestro requiere una factura o recibo de liberación firmado por el beneficiario, conservado como soporte fiscal ante la DGI conforme a la Ley No. 822."
    }
  ]
};
