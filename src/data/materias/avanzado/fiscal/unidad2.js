// src/data/materias/avanzado/fiscal/unidad2.js
// Nivel Avanzado - Conciliación Contable-Fiscal de Renta (Arts. 39 al 43 Ley 822)

export const unidad2 = {
  id: "av-fisc-u2",
  numero: 2,
  titulo: "Conciliación Contable - Fiscal de Renta (Arts. 39 al 43 Ley 822)",
  subtitulo: "De la Utilidad Contable a la Renta Neta Gravable: Gastos Deducibles vs. No Deducibles, Ingresos Exentos y Deducciones Adicionales - Ley 822, C$",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Propósito y Estructura de la Conciliación Fiscal\nLa Utilidad (o Pérdida) Contable antes de Impuestos determinada bajo NIIF para PYMES casi nunca coincide con la Renta Neta Gravable que exige la DGI para fines del Impuesto sobre la Renta. La Conciliación Fiscal es el procedimiento técnico-legal extracontable que parte del resultado financiero y lo ajusta mediante adicionar los gastos no deducibles y deducir los ingresos no gravables o exentos, con el fin de determinar la base sobre la cual se aplica la alícuota del 30%.\n\nFórmula estructural del papel de trabajo:\nUtilidad Contable antes de Impuestos\n(+) Gastos No Deducibles del ejercicio (multas, gastos sin factura, exceso de donaciones, provisiones no pagadas, etc.)\n(-) Ingresos No Gravables / Exentos (dividendos ya tributados, intereses con retención definitiva, etc.)\n(-) Deducciones Adicionales o Especiales (cuando el Reglamento las autorice)\n(=) RENTA NETA GRAVABLE (base sobre la cual se calcula el IR del 30%).\n\nEste ajuste no modifica la contabilidad de la empresa; se realiza exclusivamente en un papel de trabajo fiscal que acompaña la Declaración Jurada Anual presentada a la DGI a más tardar el último día de febrero del año siguiente."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Requisitos Generales de Deducibilidad de Gastos (Art. 39 Ley de Concertación Tributaria)",
      texto: "Para que un gasto sea admitido como deducible del IR en Nicaragua, debe cumplir simultáneamente las cuatro condiciones imperativas siguientes:\n1. Causalidad y Necesidad: Ser estrictamente necesario para la generación de rentas gravadas o para el mantenimiento de la fuente productora de esas rentas.\n2. Devengo Efectivo: Haberse devengado dentro del período fiscal que se liquida (1 de enero al 31 de diciembre).\n3. Soporte Documental Legal: Estar respaldado con factura legal autorizada por la DGI, que contenga el número RUC válido del proveedor y cumpla con el pie de imprenta fiscal o facturación electrónica vigente.\n4. Cumplimiento de Agente Retenedor: Haber efectuado y enterado a la DGI la retención en la fuente correspondiente (Art. 87 LCT). Todo gasto sujeto a retención que se pague sin practicarse la retención se convierte automáticamente en GASTO NO DEDUCIBLE, independientemente de su causalidad contable.\nEl incumplimiento de cualquiera de estas cuatro condiciones hace que el gasto sea rechazado en la conciliación fiscal y se sume a la utilidad contable para recomponer la renta neta gravable."
    },
    {
      tipo: "parrafo",
      texto: "2. Catálogo de Gastos No Deducibles más Frecuentes en Nicaragua (Art. 43 Ley 822 y Reglamento)\nLa Ley 822 prohíbe taxativamente la deducción de las siguientes partidas, las cuales deben adicionarse a la utilidad contable en la conciliación fiscal:\n- Multas, recargos moratorios y sanciones fiscales (DGI, ALMA, INSS, MITRAB, Alcaldías).\n- El propio Impuesto sobre la Renta (IR) y el Impuesto Municipal sobre Inmuebles (IMI) cuando no corresponda como costo.\n- Gastos personales de socios, accionistas o directivos no relacionados con el giro del negocio.\n- Gastos sin respaldo documental válido (recibos informales, facturas sin RUC, sin pie de imprenta).\n- Gastos sujetos a retención en la fuente sobre los cuales no se practicó ni enteró la retención correspondiente.\n- Donaciones que excedan el límite legal del diez por ciento (10%) de la renta neta gravable o entregadas a entidades no autorizadas por ley.\n- Provisiones y reservas no autorizadas fiscalmente (provisión de indemnización Art. 45 CT mientras no se pague, provisiones para garantías no pagadas, reservas contables arbitrarias).\n- Exceso de depreciación contable por encima de las tasas máximas establecidas en el Art. 44 del Reglamento de la Ley 822.\n- Cuentas incobrables que no cumplan los requisitos legales de gestión de cobro y antigüedad establecidos en el Art. 42 LCT y su Reglamento.\nEstos gastos nunca generan activo ni pasivo por impuesto diferido, pues son diferencias permanentes que no se revierten en ejercicios futuros."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Ingresos No Gravables / Exentos en la Conciliación Fiscal",
      texto: "Los siguientes ingresos se restan de la utilidad contable en la conciliación fiscal porque ya tributaron o no constituyen renta gravable:\n- Dividendos percibidos de sociedades residentes nicaragüenses que ya sufrieron el Impuesto sobre la Renta correspondiente (para evitar la doble imposición).\n- Rentas sujetas a retención definitiva en la fuente (como intereses bancarios o ganancias de capital con retención definitiva del 15%).\n- Diferencial cambiario no realizado, según la normativa vigente de la DGI y el Banco Central de Nicaragua (BCN).\n- Cualquier otra renta expresamente exenta por ley especial.\nAl restarlos, se evita que paguen el 30% corporativo una segunda vez, respetando el principio de no doble tributación consignado en la Ley 822."
    },
    {
      tipo: "parrafo",
      texto: "3. Diferencias Permanentes vs. Diferencias Temporarias en la Conciliación\nLas Diferencias Permanentes son partidas contables que nunca serán deducibles (o gravables) fiscalmente en ningún ejercicio futuro (ej. multas DGI, gastos sin soporte, donaciones exceso 10%). Afectan únicamente la tasa efectiva de impuesto del año en curso y no generan impuesto diferido.\nLas Diferencias Temporarias son partidas deducibles (o gravables) en un ejercicio fiscal distinto al de su registro contable (ej. provisiones por cuentas incobrables que exceden el límite fiscal, provisiones laborales acumuladas no pagadas). Estas sí originan Activos o Pasivos por Impuestos Diferidos, regulados por la Sección 29 de NIIF para PYMES / NIC 12, y se miden a la tasa del 30% (Ley 822 Art. 30)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Cuadro completo de Conciliación Contable-Fiscal anual de una empresa comercial en Managua",
      enunciado: "La empresa 'Comercializadora del Pacífico S.A.' de Managua presenta al 31 de diciembre 2025 una Utilidad Contable antes de Impuestos de C$ 1,850,000.00 determinada bajo NIIF para PYMES. La auditoría fiscal identifica las siguientes partidas registradas en el estado de resultados que requieren ajuste en la conciliación fiscal:\n1. Multas y recargos moratorios cancelados a la DGI por presentación extemporánea: C$ 45,000.00 (No deducible Art. 43).\n2. Gastos varios de oficina soportados con recibos informales sin RUC: C$ 60,000.00 (No deducible Art. 43).\n3. Donaciones entregadas a una entidad benéfica que exceden el 10% de la renta neta gravable: C$ 80,000.00 (No deducible el exceso Art. 43).\n4. Provisión laboral por indemnización Art. 45 acumulada contablemente pero no pagada al trabajador: C$ 120,000.00 (No deducible hasta su pago efectivo).\n5. Dividendos cobrados de otra sociedad residente nicaragüense que ya sufrió retención definitiva del 15%: C$ 50,000.00 (Ingreso no gravable, se resta).\nDeterminar la Renta Neta Gravable y el Impuesto Corriente del 30%.",
      explicacion: "CUADRO DE CONCILIACIÓN CONTABLE-FISCAL - Comercializadora del Pacífico S.A. - Año 2025 (C$)\n\nUtilidad Contable antes de Impuestos: C$ 1,850,000.00\n\nADICIONES (Gastos No Deducibles Art. 43):\n(+) Multas y recargos DGI: C$ 45,000.00\n(+) Gastos sin factura válida (sin RUC): C$ 60,000.00\n(+) Exceso de donaciones sobre el 10%: C$ 80,000.00\n(+) Provisión laboral Art. 45 no pagada: C$ 120,000.00\nTotal Adiciones: C$ 305,000.00\n\nDEDUCCIONES (Ingresos No Gravables / Exentos):\n(-) Dividendos recibidos (retención definitiva 15%): C$ 50,000.00\nTotal Deducciones: C$ 50,000.00\n\nRENTA NETA GRAVABLE: C$ 1,850,000 + 305,000 - 50,000 = C$ 2,105,000.00\n\nIMPUESTO CORRIENTE (30% sobre Renta Neta Gravable):\nC$ 2,105,000.00 × 30% = C$ 631,500.00\n\nASIENTO CONTABLE DE PROVISIÓN DEL IR:\nDebe: 61111 - Gasto de Impuesto sobre la Renta (IR Corriente) ... C$ 631,500.00\nHaber: 21531 - Provisión IR Anual por Pagar a la DGI ........... C$ 631,500.00",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (IR Corriente)", debe: 631500.00, haber: 0 },
        { cuenta: "21531 - Provisión IR Anual por Pagar a la DGI", debe: 0, haber: 631500.00 }
      ]
    },
    {
      titulo: "Caso 2: Evaluación fiscal de cuentas incobrables (Art. 42 LCT): cálculo del límite deducible y ajuste en conciliación por exceso provisionado bajo NIIF",
      enunciado: "La empresa 'Distribuidora Centro S.A.' mantiene al 31 de diciembre 2025 una cartera de cuentas por cobrar por C$ 5,000,000.00. Bajo NIIF para PYMES (Sección 11), el contador ha provisionado un deterioro de cartera por C$ 250,000.00 basado en pérdidas crediticias esperadas. Para fines fiscales, el Art. 42 de la Ley 822 y su Reglamento establecen que las cuentas incobrables son deducibles solo cuando: (a) hayan sido objeto de gestiones de cobro documentadas, (b) tengan una antigüedad superior a 180 días desde el vencimiento, y (c) se haya iniciado juicio ejecutivo o gestión de cobranza judicial. De la cartera total, solo C$ 100,000.00 cumplen con todos los requisitos legales de antigüedad y gestión de cobro.\nDeterminar el límite deducible fiscal, el exceso no deducible y el ajuste en conciliación fiscal.",
      explicacion: "1. Deterioro contable bajo NIIF (perdidas crediticias esperadas): C$ 250,000.00.\n2. Límite deducible fiscal (Art. 42 LCT): Solo C$ 100,000.00 cumplen requisitos de antigüedad >180 días y gestión de cobro documentada.\n3. Exceso no deducible: C$ 250,000.00 - C$ 100,000.00 = C$ 150,000.00.\n4. Ajuste en conciliación fiscal: El exceso de C$ 150,000.00 se adiciona a la utilidad contable como gasto no deducible (diferencia permanente, no se revierte).\n5. Impacto en IR: El exceso de C$ 150,000.00 aumenta la renta neta gravable y genera IR adicional de C$ 45,000.00 (150,000 × 30%).\n6. Tratamiento futuro: Cuando las cuentas se escrituren efectivamente como incobrables cumpliendo los requisitos legales, se podrán deducir en ese ejercicio futuro (diferencia temporaria si aplica Sección 29, o permanente según la naturaleza).\n\nASIENTO DE AJUSTE FISCAL (solo para conciliación, no afecta libros contables):\nDébito: Utilidad Contable (ajuste conciliación) C$ 150,000.00\nCrédito: Renta Neta Gravable (adición) C$ 150,000.00",
      asiento: [
        { cuenta: "61311 - Gastos de Administración (Ajuste fiscal exceso deterioro cartera)", debe: 150000.00, haber: 0 },
        { cuenta: "11391 - Deterioro Acumulado de Cartera [CR] (reversión exceso fiscal)", debe: 0, haber: 150000.00 },
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (IR adicional 30% sobre exceso)", debe: 45000.00, haber: 0 },
        { cuenta: "21531 - Provisión IR Anual por Pagar a la DGI", debe: 0, haber: 45000.00 }
      ]
    },
    {
      titulo: "Caso 3: Cálculo del límite deducible de donaciones (tope del 10% sobre renta neta gravable antes de la donación) y ajuste del excedente no deducible",
      enunciado: "La empresa 'Constructores del Sur S.A.' presenta una Utilidad Contable antes de Impuestos de C$ 2,000,000.00. Durante el año realizó donaciones a instituciones sin fines de lucro autorizadas por C$ 300,000.00. Para fines fiscales, el Art. 39 numeral 10 de la Ley 822 limita la deducción de donaciones autorizadas a un máximo del diez por ciento (10%) de la renta gravable. La empresa no tiene otros gastos no deducibles ni ingresos exentos.\nDeterminar el límite deducible de donaciones, el excedente no deducible y el IR resultante.",
      explicacion: "1. Utilidad Contable antes de Impuestos: C$ 2,000,000.00.\n2. Donaciones realizadas: C$ 300,000.00.\n3. Límite deducible fiscal (10% de la renta neta gravable antes de la donación):\n   Dado que no hay otros ajustes, la renta gravable antes de considerar donaciones es C$ 2,000,000.00.\n   Límite = C$ 2,000,000.00 × 10% = C$ 200,000.00.\n4. Excedente no deducible: C$ 300,000.00 - C$ 200,000.00 = C$ 100,000.00.\n5. Conciliación fiscal:\n   Utilidad Contable: C$ 2,000,000.00\n   (+) Excedente de donaciones no deducible: C$ 100,000.00\n   (=) Renta Neta Gravable: C$ 2,100,000.00\n6. Impuesto Corriente (30%): C$ 2,100,000.00 × 30% = C$ 630,000.00.\n7. Si no se hiciera el ajuste y se dedujeran los C$ 300,000 completos, la renta sería C$ 1,700,000 y el IR C$ 510,000, lo cual sería incorrecto ante la DGI.\n8. El excedente de C$ 100,000.00 no es deducible en este ejercicio ni en futuros (diferencia permanente).",
      asiento: [
        { cuenta: "61311 - Gastos de Administración (Donaciones realizadas)", debe: 300000.00, haber: 0 },
        { cuenta: "21711 - Provisión de Donaciones por Pagar / Bancos", debe: 0, haber: 300000.00 },
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (IR Corriente 30%)", debe: 630000.00, haber: 0 },
        { cuenta: "21531 - Provisión IR Anual por Pagar a la DGI", debe: 0, haber: 630000.00 }
      ]
    },
    {
      titulo: "Caso 4: Impacto fiscal de un gasto sin retención en la fuente practicada (rechazo de deducibilidad en auditoría DGI y asiento de provisión de ajuste)",
      enunciado: "La empresa 'Servicios Integrales S.A.' pagó C$ 120,000.00 a un proveedor independiente por servicios técnicos de consultoría en diciembre de 2025. El gerente emitió el cheque directamente sin practicarle la retención en la fuente del 10% de IR (C$ 12,000.00) ni enterarla a la DGI. La factura del proveedor tiene RUC válido y pie de imprenta fiscal, pero falta el cumplimiento de la obligación de agente retenedor (Art. 39 y 87 LCT). En la auditoría fiscal anual, el contador debe determinar el impacto en la conciliación y registrar el ajuste correspondiente.\nCalcular el gasto no deducible, el IR adicional y el asiento de provisión.",
      explicacion: "1. Gasto contabilizado: C$ 120,000.00 (con factura válida, RUC, pie de imprenta).\n2. Retención omitida: 10% de C$ 120,000.00 = C$ 12,000.00 (debió enterarse a la DGI).\n3. Consecuencia fiscal (Art. 39 y 43 LCT): Al no practicarse ni enterarse la retención, el GASTO TOTAL de C$ 120,000.00 se convierte en NO DEDUCIBLE para la empresa en su declaración anual, no solo el 10% omitido.\n4. Conciliación fiscal: Se adicionan C$ 120,000.00 a la utilidad contable.\n5. IR adicional generado: C$ 120,000.00 × 30% = C$ 36,000.00.\n6. Contingencia adicional: La empresa debe enterar a la DGI la retención omitida de C$ 12,000.00 más recargos moratorios y multas por presentación extemporánea.\n7. Asiento de ajuste: Se registra el gasto no deducible en conciliación y la provisión del IR adicional.\n\nASIENTO EN CONSOLIDACIÓN FISCAL:\nDebe: 61311 - Gastos de Administración (Consultoría, gasto no deducible) ... C$ 120,000.00\nHaber: 21531 - Provisión IR Anual por Pagar (30% adicional) ............. C$ 36,000.00\nHaber: 21721 - Retención en la Fuente omitida por enterar (DGI) ........ C$ 12,000.00\nHaber: 21531 - Diferencia en ajuste de conciliación .................... C$ 72,000.00\n(El saldo de C$ 72,000 representa el efecto neto en la provisión de IR tras considerar la retención omitida).",
      asiento: [
        { cuenta: "61311 - Gastos de Administración (Consultoría sin retención)", debe: 120000.00, haber: 0 },
        { cuenta: "21531 - Provisión IR Anual por Pagar (IR adicional 30%)", debe: 0, haber: 36000.00 },
        { cuenta: "21721 - Retención en la Fuente omitida por enterar a la DGI", debe: 0, haber: 12000.00 },
        { cuenta: "61111 - Ajuste de Conciliación Fiscal (Gasto No Deducible)", debe: 0, haber: 72000.00 }
      ]
    },
    {
      titulo: "Caso 5: Registro contable del cierre fiscal anual integrando el impuesto corriente determinado en la conciliación",
      enunciado: "La empresa 'Industrias del Istmo S.A.' cierra su ejercicio fiscal al 31 de diciembre 2025. Tras completar el papel de trabajo de conciliación fiscal, se determina lo siguiente:\n- Utilidad Contable antes de Impuestos: C$ 3,500,000.00.\n- Gastos No Deducibles (multas DGI C$ 50,000, gastos sin factura C$ 70,000, provisión laboral no pagada C$ 90,000): C$ 210,000.00.\n- Ingresos No Gravables (dividendos con retención definitiva): C$ 40,000.00.\n- Renta Neta Gravable: C$ 3,670,000.00.\n- Impuesto Corriente (30%): C$ 1,101,000.00.\n- Anticipos de PMD pagados durante el año (cuenta 1172): C$ 400,000.00.\n- Retenciones sufridas de clientes (cuenta 1173): C$ 300,000.00.\nRegistrar el asiento contable de cierre del ejercicio fiscal anual integrando el impuesto corriente, las acreditaciones y el saldo neto a pagar a la DGI en febrero.",
      explicacion: "CIERRE FISCAL ANUAL - Industrias del Istmo S.A. - 31 diciembre 2025 (C$)\n\n1. CONCILIACIÓN FISCAL:\n   Utilidad Contable antes de Impuestos: C$ 3,500,000.00\n   (+) Gastos No Deducibles: C$ 210,000.00\n   (-) Ingresos No Gravables: C$ 40,000.00\n   (=) Renta Neta Gravable: C$ 3,670,000.00\n   Impuesto Corriente (30%): C$ 3,670,000.00 × 30% = C$ 1,101,000.00\n\n2. ACREDITACIONES:\n   (-) Anticipos de PMD pagados (1172): C$ 400,000.00\n   (-) Retenciones sufridas (1173): C$ 300,000.00\n   Total Acreditaciones: C$ 700,000.00\n\n3. SALDO NETO A PAGAR A LA DGI:\n   C$ 1,101,000.00 - 700,000.00 = C$ 401,000.00\n   Se cancela a más tardar el último día de febrero del año siguiente.\n\n4. ASIENTO CONTABLE DE CIERRE FISCAL:\n   Debe: 61111 - Gasto de Impuesto sobre la Renta (IR Corriente) .... C$ 1,101,000.00\n   Haber: 11721 - Anticipos de PMD Pagados en el Año ................ C$ 400,000.00\n   Haber: 11731 - Retenciones de IR que nos Efectuaron ............. C$ 300,000.00\n   Haber: 21531 - IR Anual de Actividades Económicas por Pagar ..... C$ 401,000.00\n\nEste asiento cierra el ejercicio fiscal, reconoce el gasto de IR del año, acredita los pagos anticipados y retenciones, y registra la obligación pendiente con la DGI.",
      asiento: [
        { cuenta: "61111 - Gasto de Impuesto sobre la Renta (IR Corriente)", debe: 1101000.00, haber: 0 },
        { cuenta: "11721 - Anticipos de PMD Pagados en el Año", debe: 0, haber: 400000.00 },
        { cuenta: "11731 - Retenciones de IR que nos Efectuaron", debe: 0, haber: 300000.00 },
        { cuenta: "21531 - IR Anual de Actividades Económicas por Pagar", debe: 0, haber: 401000.00 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-fisc-u2-q1",
      pregunta: "¿Cuál es el primer paso de la Conciliación Fiscal de Renta en Nicaragua?",
      opciones: [
        "Aplicar directamente el 30% sobre la Utilidad Contable",
        "Partir de la Utilidad (o Pérdida) Contable antes de Impuestos determinada bajo NIIF para PYMES",
        "Calcular el PMD sobre los ingresos brutos",
        "Presentar la declaración jurada en febrero"
      ],
      respuestaCorrecta: 1,
      explicacion: "La conciliación fiscal parte siempre de la Utilidad Contable antes de Impuestos (NIIF para PYMES) y se ajustan los gastos no deducibles e ingresos no gravables para llegar a la Renta Neta Gravable."
    },
    {
      id: "av-fisc-u2-q2",
      pregunta: "¿Cuál de los siguientes NO es un requisito de deducibilidad de gastos según el Art. 39 de la Ley 822?",
      opciones: [
        "Causalidad y necesidad para generar renta gravable",
        "Devengo efectivo en el período fiscal",
        "Pago en efectivo exclusivamente (no se acepta cheque ni transferencia)",
        "Soporte documental con factura autorizada por DGI y retención enterada"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Art. 39 no exige pago en efectivo; acepta cheque, transferencia u otro medio. Los requisitos son causalidad, devengo, soporte documental y retención enterada."
    },
    {
      id: "av-fisc-u2-q3",
      pregunta: "Si una empresa cancela una multa de la DGI por C$ 25,000, ¿cómo se trata en la conciliación fiscal?",
      opciones: [
        "Es 100% deducible como gasto administrativo",
        "Es gasto no deducible y se adiciona a la utilidad contable (Art. 43 LCT)",
        "Es deducible solo si supera C$ 50,000",
        "Se convierte en activo por impuesto diferido"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las multas y sanciones fiscales son gastos no deducibles expresos del Art. 43 LCT y se adicionan a la utilidad contable para recomponer la renta neta gravable."
    },
    {
      id: "av-fisc-u2-q4",
      pregunta: "¿Cuál es el límite máximo de deducción de donaciones a instituciones autorizadas según el Art. 39 numeral 10 de la Ley 822?",
      opciones: [
        "Hasta el 5% de la renta gravable",
        "Hasta el 10% de la renta neta gravable",
        "Son 100% deducibles sin límite",
        "No son deducibles en ningún caso"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 39 numeral 10 limita la deducción de donaciones autorizadas a un máximo del diez por ciento (10%) de la renta neta gravable."
    },
    {
      id: "av-fisc-u2-q5",
      pregunta: "Una provisión por indemnización laboral Art. 45 acumulada contablemente pero NO pagada al trabajador, ¿es deducible fiscalmente?",
      opciones: [
        "Sí, mensualmente al acumularse el 8.33%",
        "No, solo es deducible en el ejercicio en que se paga efectivamente la indemnización",
        "Sí, al 50% en el año de provisión y 50% al año siguiente",
        "Nunca es deducible para el empleador"
      ],
      respuestaCorrecta: 1,
      explicacion: "La provisión contable es gasto no deducible temporal; se vuelve deducible fiscalmente solo al pagarse efectivamente la indemnización al trabajador despedido."
    },
    {
      id: "av-fisc-u2-q6",
      pregunta: "¿Qué sucede si una empresa paga un servicio técnico de C$ 20,000 sin practicarle la retención en la fuente del 2%?",
      opciones: [
        "El gasto es deducible al 100%",
        "El gasto total se convierte en no deducible según Art. 39 y 43 LCT",
        "Solo se pierde la deducción del 2% retenido",
        "El proveedor asume la multa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Todo gasto sujeto a retención que se pague sin practicarse la retención se convierte automáticamente en gasto no deducible (total del gasto, no solo el porcentaje omitido)."
    },
    {
      id: "av-fisc-u2-q7",
      pregunta: "¿Cuál de los siguientes ingresos se RESTA en la conciliación fiscal porque ya tributó o no es gravable?",
      opciones: [
        "Ventas de mercaderías del ejercicio",
        "Dividendos recibidos de sociedad residente que ya sufrió retención definitiva del 15%",
        "Ingresos por intereses de préstamos otorgados",
        "Rentas por arrendamiento de locales"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los dividendos de sociedades residentes que ya pagaron IR se restan para evitar doble tributación, al igual que intereses con retención definitiva y diferencial cambiario no realizado."
    },
    {
      id: "av-fisc-u2-q8",
      pregunta: "Según el Art. 42 LCT y su Reglamento, ¿cuándo son deducibles las cuentas incobrables?",
      opciones: [
        "Siempre que el contador las provisione bajo NIIF",
        "Cuando tengan antigüedad superior a 180 días, gestiones de cobro documentadas y se haya iniciado juicio ejecutivo o gestión de cobranza judicial",
        "Solo si el cliente se declara en quiebra",
        "Nunca son deducibles"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 42 LCT establece requisitos estrictos: antigüedad >180 días, gestiones de cobro documentadas y acción judicial de cobranza para que sea deducible."
    },
    {
      id: "av-fisc-u2-q9",
      pregunta: "¿Qué tipo de diferencia genera una multa fiscal de la DGI en la conciliación?",
      opciones: [
        "Diferencia Temporaria que genera Activo por Impuesto Diferido",
        "Diferencia Permanente que no genera impuesto diferido",
        "Diferencia Temporaria que genera Pasivo por Impuesto Diferido",
        "No genera diferencia alguna"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las multas fiscales son diferencias permanentes (nunca deducibles en ningún ejercicio futuro) y no generan impuesto diferido según la Sección 29 NIIF."
    },
    {
      id: "av-fisc-u2-q10",
      pregunta: "Si la Utilidad Contable es C$ 1,000,000 y hay Gastos No Deducibles por C$ 150,000 e Ingresos No Gravables por C$ 30,000, ¿cuál es la Renta Neta Gravable?",
      opciones: [
        "C$ 880,000.00",
        "C$ 1,000,000.00",
        "C$ 1,120,000.00",
        "C$ 1,150,000.00"
      ],
      respuestaCorrecta: 2,
      explicacion: "Renta Neta Gravable = 1,000,000 + 150,000 (adiciones) - 30,000 (deducciones) = C$ 1,120,000.00."
    },
    {
      id: "av-fisc-u2-q11",
      pregunta: "¿Cuál es el plazo límite para presentar la Declaración Jurada Anual del IR ante la DGI?",
      opciones: [
        "31 de diciembre del mismo año",
        "Último día de febrero (28 o 29) del año subsiguiente",
        "31 de marzo",
        "30 de junio"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 97 de la Ley 822 establece que la declaración y pago del IR anual debe realizarse a más tardar el último día de febrero del año siguiente al ejercicio fiscal."
    },
    {
      id: "av-fisc-u2-q12",
      pregunta: "¿Cómo se clasifican los gastos personales de socios o directivos no relacionados con el giro del negocio en la conciliación fiscal?",
      opciones: [
        "Son 100% deducibles como gastos de representación",
        "Son gastos no deducibles (Art. 43 LCT) y se adicionan a la utilidad contable",
        "Son deducibles solo si tienen factura",
        "Generan activo por impuesto diferido"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los gastos personales de socios o directivos no relacionados con el negocio son gastos no deducibles expresos del Art. 43 LCT."
    }
  ]
};