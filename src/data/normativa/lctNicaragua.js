// src/data/normativa/lctNicaragua.js
// Ley No. 822 - Ley de Concertación Tributaria de Nicaragua y sus reformas

export const lctNicaragua = {
  "LCT-ART11": {
    id: "LCT-ART11",
    titulo: "Art. 11 LCT: Rentas de Actividades Económicas",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo II",
    resumen: "Define los ingresos obtenidos por la realización de actividades comerciales, industriales, agropecuarias, forestales, pesqueras, mineras y de servicios.",
    texto: "Son rentas de actividades económicas los ingresos devengados o percibidos en dinero o en especie por la realización de actividades comerciales, industriales, agropecuarias, de servicios y otras.",
    aplicacionNica: "Base fundamental para clasificar el giro del negocio frente a la DGI y determinar los ingresos constitutivos de renta gravable."
  },
  "LCT-ART23": {
    id: "LCT-ART23",
    titulo: "Art. 23 LCT: Tarifa Progresiva IR Laboral",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título II, Capítulo III",
    resumen: "Tarifa progresiva aplicable a las rentas del trabajo de residentes, con una base exenta hasta C$ 100,000.00 anuales (o C$ 8,333.33 mensuales netos tras deducir INSS laboral).",
    texto: "Estracto de la escala anual:\n• De C$ 0.01 a C$ 100,000.00: 0% (Exento)\n• De C$ 100,000.01 a C$ 200,000.00: 15% sobre el exceso de 100,000\n• De C$ 200,000.01 a C$ 350,000.00: C$ 15,000 + 20% sobre el exceso de 200,000\n• De C$ 350,000.01 a C$ 500,000.00: C$ 45,000 + 25% sobre el exceso de 350,000\n• Más de C$ 500,000.01: C$ 82,500 + 30% sobre el exceso de 500,000.",
    aplicacionNica: "Se aplica obligatoriamente en la planilla nicaragüense calculando la proyección anual del salario, deduciendo el 7% de INSS Laboral y dividiendo la retención resultante entre 12 mensualidades o 24 quincenas."
  },
  "LCT-ART52": {
    id: "LCT-ART52",
    titulo: "Art. 52 LCT: Alícuota del IR de Actividades Económicas (30%)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo V",
    resumen: "Establece la tasa del 30% sobre la Renta Neta Imponible anual para personas jurídicas y personas naturales con actividades económicas.",
    texto: "La alícuota del IR a pagar sobre la renta neta de actividades económicas será del treinta por ciento (30%). Para personas naturales se aplicará la tarifa que resulte de la escala progresiva.",
    aplicacionNica: "Al final del período fiscal (31 de diciembre), la empresa compara el 30% del IR Anual frente a la sumatoria de los anticipos mensuales del Pago Mínimo Definitivo (PMD). Se paga el monto que resulte mayor."
  },
  "LCT-ART61": {
    id: "LCT-ART61",
    titulo: "Art. 61 LCT: Pago Mínimo Definitivo (PMD)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo VI",
    resumen: "Anticipo mensual obligatorio calculado sobre los ingresos brutos devengados o percibidos, variando entre 1%, 2% y 3% según la clasificación de la DGI.",
    texto: "Los contribuyentes del IR de actividades económicas están sujetos a un Pago Mínimo Definitivo mensual:\n• Grandes Contribuyentes: 3.0%\n• Principales Contribuyentes: 2.0%\n• Demás Contribuyentes: 1.0%\nCalculado sobre los ingresos brutos mensuales.",
    aplicacionNica: "Aun si una empresa tiene pérdidas contables y fiscales en el año, no tiene derecho a devolución de este impuesto; el PMD actúa como piso mínimo fiscal recaudatorio para el fisco nicaragüense."
  },
  "LCT-ART87": {
    id: "LCT-ART87",
    titulo: "Art. 87 LCT: Retenciones Definitivas y en la Fuente",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo VIII",
    resumen: "Obligación de actuar como Agente de Retención en compras de bienes y servicios superiores a C$ 1,000.00.",
    texto: "Las personas jurídicas y naturales designadas están obligadas a retener a cuenta del IR en compras locales de bienes y servicios. Tasas principales:\n• Compra de Bienes en general: 2.0%\n• Servicios en general (técnicos/empresas): 2.0%\n• Servicios Profesionales (personas naturales): 10.0%\n• Arrendamiento de Bienes Muebles/Inmuebles: 1.5% - 2.0%\n• Dietas a directores: 15.0%\n• Pagos a No Residentes: 15.0% - 20.0%",
    aplicacionNica: "La retención de 2% en bienes aplica únicamente sobre el subtotal antes de IVA cuando la factura supera C$ 1,000.00 córdobas. Se entera a la DGI a más tardar el día 5 del mes siguiente."
  },
  "LCT-ART107": {
    id: "LCT-ART107",
    titulo: "Art. 107 LCT: Impuesto al Valor Agregado (IVA 15%)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título III, Capítulo I",
    resumen: "Crea el IVA con una alícuota general del 15% aplicable a la enajenación de bienes, prestación de servicios y uso o goce de bienes en el territorio nacional.",
    texto: "La alícuota del IVA es del quince por ciento (15%), salvo las exportaciones que están gravadas con tasa cero por ciento (0%).",
    aplicacionNica: "El IVA opera bajo el principio de traslación: la empresa cobra IVA Débito Fiscal al cliente (Pasivo) y paga IVA Crédito Fiscal al proveedor (Activo). Se declara y liquida en el formulario DGI 01 mensual."
  },
  "LCT-ART108": {
    id: "LCT-ART108",
    titulo: "Art. 108 LCT: Técnica del Débito y Crédito Fiscal de IVA",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título III, Capítulo II",
    resumen: "Define el derecho al crédito fiscal por IVA pagado en compras de bienes y servicios directamente vinculados a la actividad gravada.",
    texto: "Los contribuyentes tendrán derecho a deducir del débito fiscal del período el crédito fiscal correspondiente al IVA soportado en la adquisición o importación de bienes y servicios indispensables para la realización de operaciones gravadas.",
    aplicacionNica: "Si el débito fiscal supera al crédito fiscal, resulta saldo a pagar a la DGI. Si el crédito fiscal es mayor, genera un saldo a favor compensable en los siguientes períodos fiscales."
  },
  "PLAN-ARB-IMI": {
    id: "PLAN-ARB-IMI",
    titulo: "Impuesto Municipal sobre Ingresos (IMI 1%)",
    categoria: "Plan de Arbitrios Municipal (Decreto 10-91 y Ley 40)",
    referencia: "Plan de Arbitrios del Municipio de Managua / Municipios de la República",
    resumen: "Grava con el 1% los ingresos brutos mensuales percibidos por ventas de bienes o servicios dentro de la circunscripción de cada Alcaldía.",
    texto: "Toda persona natural o jurídica que se dedique al comercio o prestación de servicios pagará mensualmente un impuesto del 1% sobre sus ingresos brutos percibidos en el municipio.",
    aplicacionNica: "Se paga mensualmente en las cajas de la Alcaldía correspondiente (ej. ALMA en Managua) dentro de los primeros 15 días del mes siguiente. Requiere retención municipal del 1% entre contribuyentes cuando compran servicios/bienes."
  },

  // =========================================================================
  // LEY 822 - LEY DE CONCERTACIÓN TRIBUTARIA - ENTRADAS GENERALES Y ARTÍCULOS
  // =========================================================================
  "LCT": {
    id: "LCT",
    titulo: "Ley No. 822 - Ley de Concertación Tributaria de Nicaragua (Marco General)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley No. 822, Ley de Concertación Tributaria de Nicaragua y sus reformas",
    resumen: "Norma tributaria principal de Nicaragua. Regula el Impuesto sobre la Renta (rentas del trabajo y de actividades económicas), el Impuesto al Valor Agregado (IVA), las retenciones definitivas y en la fuente, el Pago Mínimo Definitivo (PMD), las obligaciones formales y el procedimiento de fiscalización de la DGI.",
    texto: "La Ley 822 establece el sistema tributario nicaragüense:\n• Título I: Impuesto sobre la Renta (rentas de actividades económicas y rentas del trabajo).\n• Título II: Rentas del trabajo y tarifa progresiva del IR laboral.\n• Título III: Impuesto al Valor Agregado (IVA 15%).\n• Títulos IV al IX: Pago Mínimo Definitivo, retenciones, registro de compras/ventas, declaraciones y procedimientos.\nLas alícuotas principales son IR actividades económicas 30% (Art. 52), IVA 15% (Art. 107) e IR laboral progresivo (Art. 23).",
    aplicacionNica: "Es la base de toda obligación tributaria en Nicaragua. Toda persona natural o jurídica con actividad económica debe inscribirse en el RUC, llevar contabilidad y presentar declaraciones juradas ante la DGI."
  },
  "LCT-ART1": {
    id: "LCT-ART1",
    titulo: "Art. 1 LCT: Objeto y Contribuyentes del IR",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo I",
    resumen: "Establece que están sujetos al Impuesto sobre la Renta las personas naturales y jurídicas que obtengan rentas de actividades económicas o rentas del trabajo en Nicaragua, y define el territorio de aplicación del tributo.",
    texto: "Están sujetos al Impuesto sobre la Renta las personas naturales y jurídicas, nacionales o extranjeras, que obtengan rentas de fuente nicaragüense, ya sea por actividades comerciales, industriales, agropecuarias, de servicios o por rentas del trabajo.",
    aplicacionNica: "Define quién debe inscribirse en el RUC y declarar el IR ante la DGI, incluyendo a extranjeros con ingresos de fuente nicaragüense."
  },
  "LCT-ART7": {
    id: "LCT-ART7",
    titulo: "Art. 7 LCT: Exoneraciones e Ingresos No Gravados",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo I",
    resumen: "Enumera los ingresos que no están gravados con el IR, como ciertas exoneraciones otorgadas por ley, donaciones a entidades autorizadas y la enajenación ocasional de bienes de uso (salvo vehículos).",
    texto: "No constituyen renta gravable, entre otros: (a) las exoneraciones expresamente establecidas en leyes especiales; (b) las donaciones a entidades benéficas autorizadas; (c) la ganancia por enajenación ocasional de activos fijos usados, salvo vehículos automotores; (d) los seguros de vida recibidos por el beneficiario.",
    aplicacionNica: "La venta ocasional de un activo fijo usado (muebles, equipos) no genera IVA ni IR, pero la venta de vehículos sí está gravada con IVA y la ganancia tributa."
  },
  "LCT-ART19": {
    id: "LCT-ART19",
    titulo: "Art. 19 LCT: Rentas y Determinación de la Base Imponible",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo II",
    resumen: "Regla de determinación de las rentas sujetas a IR: los ingresos se rigen por el principio del devengo (cuando se devengan o perciben, según el caso) y las deducciones por costos y gastos necesarios para generar la renta.",
    texto: "La renta neta imponible se obtiene restando de las rentas brutas los costos y gastos necesarios e indispensablemente relacionados con la obtención de la renta gravable, debidamente comprobados con facturas timbradas de la DGI.",
    aplicacionNica: "Solo los gastos comprobados con factura timbrada de la DGI son deducibles; los gastos sin factura no son deducibles y no generan crédito fiscal de IVA."
  },
  "LCT-ART30": {
    id: "LCT-ART30",
    titulo: "Art. 30 LCT: Registro de Compras y Ventas",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo III",
    resumen: "Obligación de llevar y presentar a la DGI el Registro de Compras y el Registro de Ventas, detallando todas las operaciones gravadas con sus respectivas facturas timbradas y el IVA débito/crédito fiscal.",
    texto: "Todo contribuyente del IR de actividades económicas y del IVA debe llevar un Registro de Compras y un Registro de Ventas actualizado, registrando cada operación con el NIT del cliente/proveedor, número de factura timbrada, monto, IVA y retenciones practicadas.",
    aplicacionNica: "Base de la declaración mensual del IVA (formulario DGI 01) y de la conciliación fiscal del IR anual. La falta de estos registros habilita a la DGI para determinar de oficio."
  },
  "LCT-ART38": {
    id: "LCT-ART38",
    titulo: "Art. 38 LCT: Gastos Deducibles y No Deducibles",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo IV",
    resumen: "Establece qué gastos son deducibles para determinar la renta neta imponible y cuáles no (multas, donaciones no autorizadas, gastos sin factura timbrada, etc.).",
    texto: "Son deducibles los gastos necesarios e indispensables para generar renta gravable. NO son deducibles: multas y sanciones, donaciones no autorizadas, regalos, gastos de representación excesivos, y todo gasto no soportado con factura timbrada de la DGI.",
    aplicacionNica: "La DGI puede desautorizar deducciones no comprobadas, lo que aumenta la renta neta imponible y el IR a pagar, además de generar sanciones."
  },
  "LCT-ART39": {
    id: "LCT-ART39",
    titulo: "Art. 39 LCT: Gastos No Deducibles y Límites de Deducción",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo IV",
    resumen: "Detalla gastos no deducibles y límites específicos, como el límite del 2% para provisiones de cartera y la no deducibilidad de intereses de deudas no productivas.",
    texto: "Entre los gastos no deducibles figuran: multas, intereses de deudas no relacionadas con la actividad productiva, y provisiones de cartera que excedan el 2% del saldo de clientes al cierre del ejercicio (Art. 39 num. 18 LCT).",
    aplicacionNica: "Clave en la conciliación fiscal: la provisión de cartera contable (NIIF 9 PCE) que exceda el 2% fiscal es gasto no deducible y genera diferencia temporaria (impuesto diferido)."
  },
  "LCT-ART43": {
    id: "LCT-ART43",
    titulo: "Art. 43 LCT: Conciliación Fiscal y Gastos No Deducibles",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo V",
    resumen: "Regula la conciliación entre la utilidad contable y la renta neta imponible, agregando gastos no deducibles y restando ingresos no computables para calcular el IR 30%.",
    texto: "Para determinar la renta neta imponible, se parte de la utilidad (o pérdida) contable, se suman los gastos no deducibles (según Art. 38 y 39 LCT) y se restan los ingresos no computables, aplicando luego la alícuota del 30%.",
    aplicacionNica: "Es el núcleo de la declaración anual del IR (31 de diciembre): utilidad contable NIIF → conciliación Art. 43 LCT → renta neta imponible → IR 30%."
  },
  "LCT-ART44": {
    id: "LCT-ART44",
    titulo: "Art. 44 LCT: Depreciación y Amortización Fiscal",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo V / Reglamento Art. 44",
    resumen: "Establece las tasas máximas anuales de depreciación fiscal por clase de activo (línea recta obligatoria) y de amortización de intangibles, usadas como límite de deducción fiscal.",
    texto: "Tasas máximas de depreciación fiscal (línea recta): edificios industriales y comerciales 5% (20 años), maquinaria y equipos 10% (10 años), vehículos de reparto/trabajo 20% (5 años), otros vehículos 12.5% (8 años), equipos de cómputo 50% (2 años). Intangibles: software 20% (5 años), patentes y marcas 10% (10 años).",
    aplicacionNica: "Si la depreciación contable excede la fiscal, el exceso es gasto no deducible y genera un activo por impuesto diferido (30%)."
  },
  "LCT-ART45": {
    id: "LCT-ART45",
    titulo: "Art. 45 LCT: Inventarios y Métodos de Costeo",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo V",
    resumen: "Autoriza únicamente los métodos de costeo PEPS (primeras entradas primeras salidas) y Costo Promedio Ponderado para fines fiscales; prohíbe UEPS.",
    texto: "Para efectos del Impuesto sobre la Renta, los inventarios se valuarán al menor entre el costo y el valor de mercado, usando exclusivamente el método PEPS o el método de Costo Promedio Ponderado. Queda prohibido el método UEPS.",
    aplicacionNica: "Armoniza con NIC 2 / Sección 13 NIIF PYMES. La destrucción de inventario por merma u obsolescencia requiere acta notarial o delegado fiscal de la DGI (Art. 39 LCT)."
  },
  "LCT-ART51": {
    id: "LCT-ART51",
    titulo: "Art. 51 LCT: Retención del 1% en Compras a Personas Naturales",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo VIII",
    resumen: "Obliga a retener el 1% a cuenta del IR al comprar bienes muebles usados a personas naturales que no sean comerciantes, enterándolo a la DGI.",
    texto: "Las personas jurídicas y los comerciantes que compren bienes muebles usados a personas naturales no comerciantes deberán retener el uno por ciento (1%) del precio de compra a cuenta del Impuesto sobre la Renta del vendedor.",
    aplicacionNica: "Aplica en compras de vehículos usados, maquinaria o equipos a personas naturales. La retención es definitiva para el vendedor si no declara renta anual."
  },
  "LCT-ART53": {
    id: "LCT-ART53",
    titulo: "Art. 53 LCT: Registro de Inmuebles y Retención en Compraventas",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo IX",
    resumen: "Regula la retención e información que deben presentar los notarios y el Registro de la Propiedad Inmueble sobre compraventas de inmuebles, para control del IR y plusvalía.",
    texto: "Los notarios públicos y el Registro de la Propiedad Inmueble deben informar a la DGI las compraventas de inmuebles, y pueden aplicar retenciones a cuenta del IR sobre la plusvalía generada en la enajenación de bienes inmuebles.",
    aplicacionNica: "Relevante en la contabilización de adquisiciones y ventas de inmuebles (plusvalía) y en el control de la DGI sobre transferencias de propiedad raíz."
  },
  "LCT-ART89": {
    id: "LCT-ART89",
    titulo: "Art. 89 LCT: Retención Definitiva del 15% sobre Dividendos y Utilidades",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título I, Capítulo VIII",
    resumen: "Establece la retención definitiva del 15% sobre dividendos y utilidades repartidas a socios y accionistas, la cual extingue la obligación del socio de declarar ese ingreso.",
    texto: "Sobre los dividendos, utilidades o participaciones repartidas a socios o accionistas se retendrá el quince por ciento (15%) a título definitivo. La sociedad que reparte debe enterar la retención a la DGI en los primeros cinco días del mes siguiente al pago.",
    aplicacionNica: "El socio no incluye esos dividendos en su declaración anual del IR. La retención del 15% es costo de financiamiento por capital propio para la empresa."
  },
  "LCT-ART97": {
    id: "LCT-ART97",
    titulo: "Art. 97 LCT: Plazo de Prescripción del Derecho Fiscal (4 años)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Título de Prescripción",
    resumen: "Fija en cuatro (4) años el plazo de prescripción para que la DGI determine y exija el pago de tributos, contados desde el día siguiente al vencimiento del plazo para presentar la declaración jurada.",
    texto: "El derecho de la Administración Tributaria para determinar y exigir el pago de cualquier tributo se prescribe en cuatro (4) años. El plazo se extiende a seis (6) años cuando hay omisión de declaración, declaración falsa o fraude del contribuyente.",
    aplicacionNica: "El contribuyente debe conservar declaraciones y soportes al menos seis años para poder oponer la prescripción si la DGI intenta determinar tributos fuera de plazo."
  },
  "LCT-IR": {
    id: "LCT-IR",
    titulo: "Impuesto sobre la Renta (Ley 822) - Marco General",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Ley 822, Títulos I y II",
    resumen: "Impuesto directo sobre las rentas de actividades económicas (alícuota 30%) y rentas del trabajo (tarifa progresiva con base exenta), regulado por la Ley 822.",
    texto: "• IR de actividades económicas: alícuota del 30% sobre la renta neta imponible anual (Art. 52).\n• IR laboral: tarifa progresiva anual con base exenta de C$ 100,000.00 (Art. 23).\n• Se determina por ejercicio fiscal (1 enero - 31 diciembre) y se declara y paga anualmente, con anticipos mensuales (PMD) para actividades económicas.",
    aplicacionNica: "Es el principal tributo de las empresas en Nicaragua; se concilia anualmente entre utilidad contable NIIF y renta neta imponible fiscal."
  },
  "LCT-REGL": {
    id: "LCT-REGL",
    titulo: "Reglamento de la Ley No. 822 (Ley de Concertación Tributaria)",
    categoria: "Ley de Concertación Tributaria (Ley 822)",
    referencia: "Reglamento de la Ley 822, Decreto Ejecutivo",
    resumen: "Desarrolla operativamente la Ley 822: tasas de depreciación fiscal (Art. 44), procedimientos de fiscalización, obligaciones formales, retenciones y formas de declaración ante la DGI.",
    texto: "El Reglamento de la Ley 822 detalla la aplicación de la norma: depreciación fiscal por clase de activo, retenciones en la fuente, registro de compras y ventas, plazos de presentación de declaraciones y el procedimiento de determinación de oficio.",
    aplicacionNica: "Referencia obligatoria para el Contador Público Autorizado al preparar declaraciones juradas y atender fiscalizaciones de la DGI."
  }
};
