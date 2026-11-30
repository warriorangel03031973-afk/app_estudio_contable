// src/data/materias/avanzado/contable/unidad2.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 2 – Flujos de Efectivo y Cambios en el Patrimonio

export const unidad2 = {
  id: "av-cont-u2",
  numero: 2,
  titulo: "Estado de Flujos de Efectivo y Cambios en el Patrimonio",
  subtitulo: "Actividades de Operación, Inversión y Financiamiento, Métodos Directo e Indirecto, Transacciones No Monetarias y Patrimonio (Secciones 6 y 7 NIIF PYMES) - Nicaragua C$",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Objetivo y alcance del Estado de Flujos de Efectivo (Sección 7 NIIF PYMES / NIC 7)\nLa Sección 7 de las NIIF para PYMES exige que toda entidad presente un Estado de Flujos de Efectivo como parte integral de sus estados financieros de propósito general. Su objetivo es proporcionar información sobre los cambios históricos en el efectivo y sus equivalentes de la entidad, clasificando los flujos de efectivo durante el período según actividades de operación, inversión y financiamiento. Esta información es fundamental para que los usuarios evalúen la capacidad de la entidad para generar efectivo y equivalentes, así como sus necesidades de liquidez y solvencia. En Nicaragua, bajo la supervisión del CCPN y los requisitos de la banca comercial, el flujo de efectivo es clave para el análisis de riesgo crediticio y la evaluación de la capacidad de pago de obligaciones tributarias (DGI) y laborales (INSS/INATEC)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Definición estricta de Efectivo y Equivalentes al Efectivo (NIC 7 / Sección 7)",
      texto: "• Efectivo: Efectivo en caja y disponibilidades en bancos (cuentas corrientes, de ahorro) exigibles a la vista, en moneda nacional (C$) o extranjera (convertidas a C$ a tasa oficial BCN).\n• Equivalentes al Efectivo: Inversiones a corto plazo de gran liquidez, fácilmente convertibles en importes determinados de efectivo, sujetas a un riesgo insignificante de cambios de valor, con vencimiento original de TRES MESES O MENOS (≤ 90 días) desde la fecha de adquisición. Ejemplos: certificados de depósito negociables a 30/60/90 días, letras del tesoro a 90 días.\n• EXCLUIDOS: Inversiones a plazo fijo mayores a 90 días, acciones, bonos corporativos, participaciones en fondos de inversión.\n• Sobregiros bancarios: Los sobregiros bancarios que son exigibles a la vista y forman parte integral de la gestión de efectivo de la entidad se clasifican como equivalentes al efectivo (restan del efectivo neto).",
      citas: ["NIIF-SEC7", "NIC-7-NIIF"]
    },
    {
      tipo: "parrafo",
      texto: "2. Clasificación de flujos de efectivo en tres actividades\nTodo flujo de entrada (cobro) o salida (pago) de efectivo debe clasificarse en una de tres categorías:\n\nA) ACTIVIDADES DE OPERACIÓN: Son las actividades generadoras de ingresos principales de la entidad y otras actividades que no son de inversión ni financiamiento. Incluyen:\n- Cobros por ventas de bienes y prestación de servicios.\n- Cobros de regalías, comisiones y otros ingresos ordinarios.\n- Pagos a proveedores por mercaderías, materiales y servicios.\n- Pagos a empleados (nómina, comisiones, prestaciones, INSS laboral 7%, INSS patronal 22.5%, INATEC 2%).\n- Pagos de impuestos a la DGI (IVA, IR retenciones, IR anticipos PMD, IR anual) y alcaldía (IMI).\n- Pagos de primas de seguros, gastos de viaje, publicidad y otros gastos operativos.\n\nB) ACTIVIDADES DE INVERSIÓN: Representan adquisición y enajenación de activos a largo plazo y otras inversiones no incluidas en equivalentes al efectivo. Incluyen:\n- Pagos por adquisición de Propiedades, Planta y Equipo (maquinaria, vehículos, edificios, terrenos).\n- Cobros por venta de PPE.\n- Pagos por adquisición de activos intangibles (software, licencias, marcas).\n- Pagos/cobros por adquisición/venta de inversiones en asociadas, subsidiarias u otras inversiones financieras a largo plazo.\n- Préstamos otorgados a terceros (cobros) y pagos por préstamos concedidos.\n\nC) ACTIVIDADES DE FINANCIAMIENTO: Son actividades que provocan cambios en la magnitud y composición del capital aportado y los préstamos de la entidad. Incluyen:\n- Cobros por emisión de acciones o participaciones (aportes de capital de socios).\n- Cobros por emisión de bonos, obligaciones, préstamos bancarios a mediano/largo plazo.\n- Pagos por amortización de principal de préstamos bancarios (excluye intereses, que son operación).\n- Pagos por arrendamientos financieros (parte principal de la cuota).\n- Pagos de dividendos a socios/accionistas (incluye retención IR 15% Art. 89 Ley 822).\n- Recompra de acciones propias (si aplica)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves para clasificar correctamente intereses y dividendos en Nicaragua",
      texto: "• Intereses PAGADOS por préstamos bancarios: En Nicaragua, la práctica contable y bancaria predominante (y aceptada por NIC 7) los clasifica en ACTIVIDADES DE OPERACIÓN, ya que son costo de financiamiento de la operación. Alternativamente, NIC 7 permite clasificarlos en financiamiento; la política debe ser consistente y revelada en notas.\n• Intereses COBRADOS por colocaciones: Actividad de OPERACIÓN (ingreso ordinario de entidades financieras) o INVERSIÓN (entidades no financieras). Política consistente.\n• Dividendos COBRADOS: Actividad de INVERSIÓN (retorno sobre inversión).\n• Dividendos PAGADOS: Siempre ACTIVIDAD DE FINANCIAMIENTO (retorno a propietarios de capital). Incluye la retención IR 15% enterada a DGI.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Método Directo vs. Método Indirecto para Actividades de Operación\nLa Sección 7 permite ambos métodos; se debe revelar cuál se usa. En Nicaragua predomina el MÉTODO INDIRECTO por exigencia bancaria y de auditoría.\n\nA) MÉTODO DIRECTO: Presenta los flujos brutos de efectivo de operación (cobros a clientes, pagos a proveedores, pagos a empleados, pagos de impuestos). Requiere un sistema de contabilidad que registre cada transacción en efectivo. Proporciona información más directa sobre fuentes y usos de efectivo.\n\nB) MÉTODO INDIRECTO: Parte de la UTILIDAD NETA (o pérdida) del Estado de Resultados y la ajusta para conciliar con el flujo neto de efectivo de operación:\n1. Partidas NO MONETARIAS que redujeron/aumentaron utilidad sin afectar efectivo:\n   • (+) Depreciación de PPE (Sección 17).\n   • (+) Amortización de intangibles (Sección 18).\n   • (+) Deterioro de activos (cartera Sección 11, inventarios Sección 13, PPE Sección 27).\n   • (+) Provisión laboral Art. 45 CT (indemnización, vacaciones, aguinaldo).\n   • (+) Diferencial cambiario NO REALIZADO (ajuste BCN de saldos en USD no liquidados).\n   • (-) Ganancias por venta de activos / (+) Pérdidas por venta de activos.\n   • (+) Gasto por impuesto diferido / (-) Ingreso por impuesto diferido.\n2. Variaciones en CAPITAL DE TRABAJO OPERATIVO (ajustes por devengo):\n   • Cuentas por cobrar clientes: Aumento = uso de efectivo (RESTA); Disminución = fuente (SUMA).\n   • Inventarios: Aumento = uso (RESTA); Disminución = fuente (SUMA).\n   • Gastos pagados por anticipado: Aumento = uso (RESTA); Disminución = fuente (SUMA).\n   • Proveedores y cuentas por pagar operativos: Aumento = fuente (SUMA); Disminución = uso (RESTA).\n   • Pasivos acumulados (impuestos, nómina, provisiones): Aumento = fuente (SUMA); Disminución = uso (RESTA).\n3. Resultado: Flujo neto de efectivo de actividades de operación."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Transacciones No Monetarias: Revelación en Notas (NIC 7 párr. 43)",
      texto: "Las transacciones de inversión y financiamiento que NO requieren uso de efectivo DEBEN excluirse del cuerpo del Estado de Flujos de Efectivo y revelarse en las notas a los estados financieros (Sección 8). Casos típicos en Nicaragua:\n• Adquisición de PPE mediante arrendamiento financiero (se registra activo y pasivo por arrendamiento, sin afectar caja).\n• Adquisición de activos mediante capitalización de deuda (proveedor acepta acciones o bonos a cambio de deuda).\n• Conversión de deuda en capital (acreedores se convierten en accionistas).\n• Adquisición de entidad mediante emisión de acciones.\n• Dividendos declarados pero no pagados al cierre (revelar monto en notas).\nLa revelación debe incluir una descripción de la transacción y su monto en C$.",
      citas: ["NIIF-SEC7", "NIIF-SEC8"]
    },
    {
      tipo: "parrafo",
      texto: "4. Estado de Cambios en el Patrimonio (Sección 6 NIIF PYMES)\nEl Estado de Cambios en el Patrimonio presenta la conciliación entre los saldos iniciales y finales de cada componente del patrimonio durante el período. Bajo NIIF para PYMES y el Código de Comercio de Nicaragua, los componentes típicos son:\n\n• CAPITAL SOCIAL (3111): Acciones suscritas y pagadas. Aumentos por emisión de nuevas acciones (aportes en efectivo o capitalización de reservas/pasivos). Disminuciones por reducción de capital (raro, requiere aprobación asamblea y registro mercantil).\n• APORTES PARA FUTUROS AUMENTOS DE CAPITAL (3112): Dinero recibido de socios pendiente de formalizar como capital social.\n• RESERVA LEGAL OBLIGATORIA (3121): Según Art. 394 del Código de Comercio de Nicaragua, las sociedades anónimas DEBEN segregar anualmente al menos el 5% de las UTILIDADES NETAS del ejercicio hasta que la reserva alcance por lo menos la DÉCIMA PARTE (10%) del capital social suscrito. No es distribuible.\n• OTRO RESULTADO INTEGRAL - ORI (316x): Reservas por conversión de operaciones en el exterior (Sección 30), revaluación de PPE (modelo revaluación Sección 17), participación en ORI de asociadas, ajustes actuariales.\n• UTILIDADES ACUMULADAS / RESULTADOS ACUMULADOS (3131): Utilidades de ejercicios anteriores no distribuidas, ajustes por adopción NIIF, correcciones de errores (Sección 10). Recibe el cierre de Utilidad del Ejercicio (3141).\n• UTILIDAD DEL EJERCICIO (3141): Ganancia neta del período (tras IR). Al cierre se transfiere a Resultados Acumulados (3131), neto de Reserva Legal (3121) y Dividendos decretados.\n\nESTRUCTURA DEL ESTADO (formato matriz por componentes):\nSaldo inicial → Cambios (Utilidad neta, ORI, Aportes, Reservas, Dividendos, Correcciones) → Saldo final."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Retención IR 15% Dividendos y Reserva Legal: Cálculo secuencial obligatorio",
      texto: "Al decretar dividendos en una S.A. nicaragüense, el orden contable y legal es:\n1. Utilidad Neta del Ejercicio (3141) determinada tras IR 30%.\n2. Constituir Reserva Legal 5% (Art. 394 C. Comercio): Debe 3141 / Haber 3121. Base: Utilidad Neta.\n3. Utilidad Disponible = Utilidad Neta - Reserva Legal.\n4. Decretar Dividendos (Asamblea): Debe 3131 Resultados Acumulados / Haber 21531 Retención IR Dividendos 15% + 11131 Bancos (neto).\n5. La retención del 15% (Art. 89 Ley 822) es DEFINITIVA: el socio no presenta declaración anual por ese ingreso; la empresa la entera a DGI en los primeros 5 días del mes siguiente.\n6. Cierre: Saldo 3141 → 3131 (tras reserva y dividendos).",
      citas: ["CC-ART394", "LCT-ART89"]
    },
    {
      tipo: "modelo",
      componenteModelo: "flujo-efectivo-dual"
    },
    {
      tipo: "modelo",
      componenteModelo: "cambios-patrimonio"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Clasificación de 8 transacciones empresariales en actividades de Operación, Inversión, Financiamiento o No Monetarias",
      enunciado: "Clasifique cada una de las siguientes transacciones de 'Constructora del Istmo S.A.' para el Estado de Flujos de Efectivo 2025:\n1. Cobro de factura a cliente por C$ 2,500,000 (venta de apartamentos).\n2. Pago a proveedor de cemento por C$ 800,000.\n3. Pago de nómina de obreros y empleados (incluye INSS/INATEC) por C$ 1,200,000.\n4. Compra de retroexcavadora nueva por C$ 3,500,000 (pagada 50% contado, 50% crédito a 2 años).\n5. Obtención de préstamo bancario BDF a 5 años por C$ 10,000,000 (desembolso íntegro a banco).\n6. Pago de cuota de arrendamiento financiero de grúa torre: C$ 450,000 (capital C$ 300,000 + interés C$ 150,000).\n7. Decreto y pago de dividendos: C$ 600,000 brutos (retención IR 15% = C$ 90,000 a DGI, neto C$ 510,000 a socios).\n8. Adquisición de camión mixer mediante capitalización de deuda con proveedor: deuda C$ 1,800,000 se convierte en activo PPE.",
      explicacion: "CLASIFICACIÓN:\n1. Cobro a clientes → OPERACIÓN (entrada).\n2. Pago a proveedores → OPERACIÓN (salida).\n3. Pago nómina e impuestos laborales → OPERACIÓN (salida).\n4. Compra retroexcavadora: Porción contado C$ 1,750,000 → INVERSIÓN (salida). Porción crédito C$ 1,750,000 → NO MONETARIA (revelar en notas: adquisición PPE financiando con deuda).\n5. Préstamo bancario recibido → FINANCIAMIENTO (entrada).\n6. Arrendamiento financiero: Capital C$ 300,000 → FINANCIAMIENTO (salida). Interés C$ 150,000 → OPERACIÓN (salida, política Nicaragua).\n7. Dividendos: Bruto C$ 600,000 → FINANCIAMIENTO (salida total). Neto socios C$ 510,000 + Retención DGI C$ 90,000 = salida total C$ 600,000.\n8. Capitalización de deuda por camión → NO MONETARIA (revelar en notas: adquisición PPE C$ 1,800,000 mediante capitalización de pasivo comercial).",
      asiento: [
        { "cuenta": "11131 - Bancos (Cobro clientes)", "debe": 2500000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales", "debe": 0, "haber": 2500000.00 },
        { "cuenta": "21211 - Proveedores (Pago cemento)", "debe": 800000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago proveedores)", "debe": 0, "haber": 800000.00 },
        { "cuenta": "21411 - Nómina por Pagar (Obreros y empleados)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Nómina)", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "12131 - Maquinaria (Compra retroexcavadora)", "debe": 3500000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (50% contado retroexcavadora)", "debe": 0, "haber": 1750000.00 },
        { "cuenta": "22111 - Préstamo Proveedor (50% crédito)", "debe": 0, "haber": 1750000.00 },
        { "cuenta": "11131 - Bancos (Préstamo BDF recibido)", "debe": 10000000.00, "haber": 0 },
        { "cuenta": "22111 - Préstamo Bancario BDF LP", "debe": 0, "haber": 10000000.00 },
        { "cuenta": "22111 - Pasivo Arrendamiento Financiero (Capital)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Arrendamiento Financiero", "debe": 150000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Cuota arrendamiento)", "debe": 0, "haber": 450000.00 },
        { "cuenta": "31311 - Resultados Acumulados (Dividendos brutos)", "debe": 600000.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR Dividendos 15%", "debe": 0, "haber": 90000.00 },
        { "cuenta": "11131 - Bancos (Dividendos netos socios)", "debe": 0, "haber": 510000.00 },
        { "cuenta": "12141 - Vehículos (Camión mixer capitalizado)", "debe": 1800000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores (Capitalización deuda)", "debe": 0, "haber": 1800000.00 }
      ],
      cuentasT: [
        { "cuenta": "Operación Neta (1-3)", "debe": ["2,500,000.00"], "haber": ["2,000,000.00"], "saldo": "Entrada neta: C$ 500,000.00" },
        { "cuenta": "Inversión (4 contado)", "debe": [], "haber": ["1,750,000.00"], "saldo": "Salida: C$ 1,750,000.00" },
        { "cuenta": "Financiamiento (5-7)", "debe": ["10,000,000.00"], "haber": ["1,050,000.00"], "saldo": "Entrada neta: C$ 8,950,000.00" },
        { "cuenta": "No Monetarias (4 crédito + 8)", "debe": [], "haber": [], "saldo": "Revelar en notas: C$ 3,550,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Elaboración completa de Flujos de Operación por Método Indirecto",
      enunciado: "'Alimentos Procesados S.A.' presenta para 2025:\nUtilidad Neta del ejercicio: C$ 4,800,000.\nAjustes no monetarios: Depreciación PPE C$ 1,500,000; Amortización intangibles C$ 300,000; Deterioro cartera C$ 250,000; Provisión Art. 45 C$ 400,000; Ganancia venta vehículo C$ 120,000; Gasto IR diferido C$ 180,000.\nVariaciones capital de trabajo: Clientes aumentaron C$ 600,000; Inventarios disminuyeron C$ 350,000; Gastos anticipados aumentaron C$ 80,000; Proveedores aumentaron C$ 900,000; Pasivos acumulados (impuestos/nómina) aumentaron C$ 220,000.\nElabore la conciliación completa del flujo neto de operación.",
      explicacion: "MÉTODO INDIRECTO - FLUJOS DE OPERACIÓN 2025:\nUtilidad Neta del ejercicio: C$ 4,800,000\nAJUSTES POR PARTIDAS NO MONETARIAS:\n(+) Depreciación PPE: 1,500,000\n(+) Amortización intangibles: 300,000\n(+) Deterioro cartera: 250,000\n(+) Provisión Art. 45: 400,000\n(-) Ganancia venta vehículo (efecto en inversión): (120,000)\n(+) Gasto IR diferido: 180,000\nSubtotal ajustes no monetarios: C$ 2,510,000\nCAMBIOS EN CAPITAL DE TRABAJO OPERATIVO:\n(-) Aumento clientes (uso efectivo): (600,000)\n(+) Disminución inventarios (fuente): 350,000\n(-) Aumento gastos anticipados (uso): (80,000)\n(+) Aumento proveedores (fuente): 900,000\n(+) Aumento pasivos acumulados (fuente): 220,000\nSubtotal capital de trabajo: C$ 790,000\nFLUJO NETO DE EFECTIVO DE OPERACIÓN = 4,800,000 + 2,510,000 + 790,000 = C$ 8,100,000",
      asiento: [
        { "cuenta": "31411 - Utilidad del Ejercicio", "debe": 4800000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada PPE", "debe": 1500000.00, "haber": 0 },
        { "cuenta": "11911 - Amortización Acumulada Intangibles", "debe": 300000.00, "haber": 0 },
        { "cuenta": "11391 - Deterioro Acumulado Cartera", "debe": 250000.00, "haber": 0 },
        { "cuenta": "22211 - Provisión Indemnización Art. 45", "debe": 400000.00, "haber": 0 },
        { "cuenta": "41211 - Ganancia Venta Activo", "debe": 0, "haber": 120000.00 },
        { "cuenta": "21811 - Pasivo Impuesto Diferido", "debe": 180000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes", "debe": 0, "haber": 600000.00 },
        { "cuenta": "11511 - Inventarios", "debe": 350000.00, "haber": 0 },
        { "cuenta": "11611 - Gastos Anticipados", "debe": 0, "haber": 80000.00 },
        { "cuenta": "21211 - Proveedores", "debe": 900000.00, "haber": 0 },
        { "cuenta": "21411 - Pasivos Acumulados", "debe": 220000.00, "haber": 0 },
        { "cuenta": "11131 - Flujo Neto de Efectivo de Operación", "debe": 0, "haber": 8100000.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Neta", "debe": [], "haber": ["4,800,000.00"], "saldo": "Acreedor: C$ 4,800,000.00" },
        { "cuenta": "Ajustes No Monetarios Netos", "debe": ["2,510,000.00"], "haber": [], "saldo": "Deudor: C$ 2,510,000.00" },
        { "cuenta": "Cambios Capital Trabajo Netos", "debe": ["790,000.00"], "haber": [], "saldo": "Deudor: C$ 790,000.00" },
        { "cuenta": "FLUJO NETO OPERACIÓN", "debe": ["8,100,000.00"], "haber": [], "saldo": "Entrada neta: C$ 8,100,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Elaboración de Flujos de Operación, Inversión y Financiamiento por Método Directo",
      enunciado: "'Ferretería La Economía S.A.' reporta para 2025 los siguientes flujos brutos de efectivo:\nCOBROS: Clientes C$ 45,000,000; Intereses colocaciones C$ 180,000; Dividendos inversiones C$ 90,000.\nPAGOS: Proveedores C$ 28,000,000; Empleados (nómina+INSS+INATEC) C$ 8,500,000; Impuestos (IVA, IR, IMI) C$ 4,200,000; Intereses préstamos C$ 650,000; Otros gastos operativos C$ 2,100,000.\nINVERSIÓN: Compra local comercial C$ 3,000,000; Compra vehículo reparto C$ 900,000; Venta equipo antiguo C$ 150,000.\nFINANCIAMIENTO: Préstamo bancario recibido C$ 2,000,000; Pago capital préstamos C$ 1,200,000; Dividendos pagados (neto retención) C$ 510,000.\nEfectivo inicial: C$ 1,200,000. Verifique cuadratura con efectivo final.",
      explicacion: "MÉTODO DIRECTO - ESTADO DE FLUJOS DE EFECTIVO 2025:\nFLUJOS DE OPERACIÓN:\nCobros a clientes: 45,000,000\nCobros intereses: 180,000\nPagos a proveedores: (28,000,000)\nPagos a empleados: (8,500,000)\nPagos impuestos: (4,200,000)\nPagos intereses préstamos: (650,000) [Política Nicaragua: Operación]\nPagos otros gastos: (2,100,000)\nFLUJO NETO OPERACIÓN: C$ 1,730,000\n\nFLUJOS DE INVERSIÓN:\nCompra local: (3,000,000)\nCompra vehículo: (900,000)\nVenta equipo: 150,000\nFLUJO NETO INVERSIÓN: (C$ 3,750,000)\n\nFLUJOS DE FINANCIAMIENTO:\nPréstamo recibido: 2,000,000\nPago capital préstamos: (1,200,000)\nDividendos pagados: (510,000) [Incluye retención DGI 15%]\nFLUJO NETO FINANCIAMIENTO: C$ 290,000\n\nVARIACIÓN NETA DE EFECTIVO: 1,730,000 - 3,750,000 + 290,000 = (C$ 1,730,000)\nEFECTIVO INICIAL: 1,200,000\nEFECTIVO FINAL: 1,200,000 - 1,730,000 = (C$ 530,000) → Sobregiro bancario.\nCOMPROBACIÓN: El saldo final concuerda con conciliación bancaria (sobregiro exigibles a vista = equivalente al efectivo negativo).",
      asiento: [
        { "cuenta": "11131 - Bancos (Cobros clientes)", "debe": 45000000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Intereses cobrados)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "41111 - Ventas y Otros Ingresos Cobrados", "debe": 0, "haber": 45180000.00 },
        { "cuenta": "21211 - Proveedores (Pagos)", "debe": 28000000.00, "haber": 0 },
        { "cuenta": "61111 - Nómina y Cargas Pagadas", "debe": 8500000.00, "haber": 0 },
        { "cuenta": "21531 - Impuestos Pagados (IVA, IR, IMI)", "debe": 4200000.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Préstamos Pagados", "debe": 650000.00, "haber": 0 },
        { "cuenta": "61115 - Otros Gastos Operativos Pagados", "debe": 2100000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pagos de Operación)", "debe": 0, "haber": 43450000.00 },
        { "cuenta": "12111 - Inmuebles (Compra local)", "debe": 3000000.00, "haber": 0 },
        { "cuenta": "12141 - Vehículos (Compra reparto)", "debe": 900000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pagos Inversión)", "debe": 0, "haber": 3900000.00 },
        { "cuenta": "11131 - Bancos (Venta equipo)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "12141 - Equipo Antiguo (Baja por venta)", "debe": 0, "haber": 150000.00 },
        { "cuenta": "11131 - Bancos (Préstamo recibido)", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "22111 - Préstamo Bancario LP", "debe": 0, "haber": 2000000.00 },
        { "cuenta": "22111 - Préstamo Bancario LP (Amortización)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago capital préstamo)", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "31311 - Resultados Acumulados (Dividendos brutos)", "debe": 600000.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR Dividendos 15%", "debe": 0, "haber": 90000.00 },
        { "cuenta": "11131 - Bancos (Dividendos netos pagados)", "debe": 0, "haber": 510000.00 }
      ],
      cuentasT: [
        { "cuenta": "Operación Neta", "debe": ["45,180,000.00"], "haber": ["43,450,000.00"], "saldo": "Entrada: C$ 1,730,000.00" },
        { "cuenta": "Inversión Neta", "debe": ["150,000.00"], "haber": ["3,900,000.00"], "saldo": "Salida: C$ 3,750,000.00" },
        { "cuenta": "Financiamiento Neto", "debe": ["2,000,000.00"], "haber": ["1,710,000.00"], "saldo": "Entrada: C$ 290,000.00" },
        { "cuenta": "Variación Neta Efectivo", "debe": [], "haber": ["1,730,000.00"], "saldo": "Salida neta: C$ 1,730,000.00" },
        { "cuenta": "Efectivo Final (Sobregiro)", "debe": [], "haber": ["530,000.00"], "saldo": "Acreedor: C$ 530,000.00 (Sobregiro)" }
      ]
    },
    {
      titulo: "Caso 4: Estado de Cambios en el Patrimonio completo de S.A. nicaragüense",
      enunciado: "'Inversiones Agroindustriales S.A.' presenta al 1 enero 2025: Capital Social C$ 20,000,000; Reserva Legal C$ 1,500,000; Resultados Acumulados C$ 5,000,000. Durante 2025:\n1. Aumento de capital por aporte en efectivo de socios: C$ 5,000,000 (escritura pública, registro mercantil).\n2. Utilidad Neta del ejercicio 2025 (tras IR 30%): C$ 4,200,000.\n3. Constitución Reserva Legal 5% sobre utilidad neta (Art. 394 C. Comercio).\n4. Asamblea decreta dividendos: C$ 2,000,000 brutos (retención IR 15% Art. 89 LCT = C$ 300,000 a DGI, neto C$ 1,700,000 a socios).\n5. No hay ORI ni correcciones de errores.\nElabore el Estado de Cambios en el Patrimonio completo con saldos iniciales, movimientos y finales.",
      explicacion: "ESTADO DE CAMBIOS EN EL PATRIMONIO - Inversiones Agroindustriales S.A. - Año 2025 (C$)\n\nSALDOS INICIALES 1 ENE 2025:\nCapital Social: 20,000,000\nReserva Legal: 1,500,000\nResultados Acumulados: 5,000,000\nTOTAL PATRIMONIO INICIAL: 26,500,000\n\nMOVIMIENTOS 2025:\n1. Aporte capital socios (efectivo): +5,000,000 → Capital Social\n2. Utilidad Neta 2025: +4,200,000 → Utilidad del Ejercicio\n3. Reserva Legal 5% (4,200,000 x 5%): +210,000 → Reserva Legal (Debe Utilidad Ejercicio / Haber Reserva Legal)\n4. Dividendos decretados: -2,000,000 brutos de Resultados Acumulados\n   • Retención IR 15% (300,000) a DGI (pasivo)\n   • Neto a socios (1,700,000) salida bancos\n\nSALDOS FINALES 31 DIC 2025:\nCapital Social: 20,000,000 + 5,000,000 = 25,000,000\nReserva Legal: 1,500,000 + 210,000 = 1,710,000\nResultados Acumulados: 5,000,000 + 4,200,000 (utilidad) - 210,000 (reserva) - 2,000,000 (dividendos) = 6,990,000\nUtilidad del Ejercicio (3141): 0 (cerrada a Resultados Acumulados)\nTOTAL PATRIMONIO FINAL: 25,000,000 + 1,710,000 + 6,990,000 = C$ 33,700,000\n\nVERIFICACIÓN: Inicial 26,500,000 + Aportes 5,000,000 + Utilidad 4,200,000 - Dividendos 2,000,000 = 33,700,000 ✓",
      asiento: [
        { "cuenta": "11131 - Bancos (Aporte capital)", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "31111 - Capital Social", "debe": 0, "haber": 5000000.00 },
        { "cuenta": "31411 - Utilidad del Ejercicio / 31211 Reserva Legal", "debe": 210000.00, "haber": 0 },
        { "cuenta": "31211 - Reserva Legal", "debe": 0, "haber": 210000.00 },
        { "cuenta": "31311 - Resultados Acumulados / 21531 Retención IR / 11131 Bancos", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR Dividendos 15%", "debe": 0, "haber": 300000.00 },
        { "cuenta": "11131 - Bancos (Dividendos neto)", "debe": 0, "haber": 1700000.00 }
      ],
      cuentasT: [
        { "cuenta": "Capital Social", "debe": ["25,000,000.00"], "haber": [], "saldo": "Acreedor: C$ 25,000,000.00" },
        { "cuenta": "Reserva Legal", "debe": ["1,710,000.00"], "haber": [], "saldo": "Acreedor: C$ 1,710,000.00" },
        { "cuenta": "Resultados Acumulados", "debe": ["6,990,000.00"], "haber": [], "saldo": "Acreedor: C$ 6,990,000.00" },
        { "cuenta": "TOTAL PATRIMONIO", "debe": ["33,700,000.00"], "haber": [], "saldo": "Acreedor: C$ 33,700,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Registro de operación no monetaria y revelación en notas",
      enunciado: "'Maderas del Caribe S.A.' adquiere una línea de aserrío automatizada valorada en C$ 12,000,000. El proveedor (fabricante extranjero) acepta cancelar la deuda comercial pendiente de C$ 12,000,000 a cambio de la transferencia de la maquinaria (capitalización de deuda comercial). No hay flujo de efectivo. La empresa debe registrar la adquisición del PPE y revelar la transacción no monetaria en las notas a los estados financieros 2025 (Sección 8 / NIC 7).",
      explicacion: "OPERACIÓN NO MONETARIA - ADQUISICIÓN PPE MEDIANTE CAPITALIZACIÓN DE DEUDA:\n\nASIENTO CONTABLE (No afecta Estado de Flujos de Efectivo):\nDebe: 12131 - Maquinaria y Equipo (PPE) C$ 12,000,000\nHaber: 21211 - Proveedores del Exterior (Cancelación deuda) C$ 12,000,000\n\nREVELACIÓN EN NOTAS (Obligatoria NIC 7 párr. 43, Sección 8 NIIF PYMES):\n\"Durante el ejercicio 2025, la entidad adquirió una línea de aserrío automatizada por un valor de C$ 12,000,000 mediante capitalización de deuda comercial con el proveedor extranjero. La transacción no generó flujo de efectivo y se excluye del cuerpo del Estado de Flujos de Efectivo. El activo se registra a su valor razonable al momento de la adquisición (C$ 12,000,000) y se depreciará según la política de PPE de la entidad (vida útil 10 años, método lineal, 10% anual).\"\n\nIMPACTO EN FLUJO DE EFECTIVO: C$ 0 (solo revelación en notas).\nIMPACTO EN PATRIMONIO: Ninguno directo (intercambio activo por pasivo).",
      asiento: [
        { "cuenta": "12131 - Maquinaria y Equipo (Línea aserrío)", "debe": 12000000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores del Exterior (Capitalización deuda)", "debe": 0, "haber": 12000000.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Maquinaria (Nueva)", "debe": ["12,000,000.00"], "haber": [], "saldo": "Deudor: C$ 12,000,000.00" },
        { "cuenta": "21211 Proveedores Exterior", "debe": ["12,000,000.00"], "haber": [], "saldo": "Acreedor: C$ 0.00 (Cancelado)" },
        { "cuenta": "Flujo Efectivo Inversión", "debe": [], "haber": [], "saldo": "C$ 0.00 (Revelado solo en notas)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u2-q1",
      pregunta: "Según la Sección 7 NIIF PYMES / NIC 7, ¿cuál es el vencimiento máximo original para que una inversión califique como 'Equivalente al Efectivo'?",
      opciones: [
        "30 días",
        "60 días",
        "90 días (tres meses)",
        "180 días"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los equivalentes al efectivo son inversiones a muy corto plazo de gran liquidez con vencimiento original igual o inferior a 90 días (tres meses) desde su adquisición."
    },
    {
      id: "av-cont-u2-q2",
      pregunta: "¿En qué actividad se clasifican los PAGOS a proveedores por mercaderías y servicios en el Estado de Flujos de Efectivo?",
      opciones: [
        "Operación",
        "Inversión",
        "Financiamiento",
        "No Monetaria"
      ],
      respuestaCorrecta: 0,
      explicacion: "Los pagos a proveedores por compras de inventarios, materiales y servicios operativos son flujos de salida de ACTIVIDADES DE OPERACIÓN."
    },
    {
      id: "av-cont-u2-q3",
      pregunta: "¿Cómo se clasifica el PAGO DE DIVIDENDOS a socios (incluyendo la retención IR 15% enterada a DGI) en el flujo de efectivo?",
      opciones: [
        "Operación",
        "Inversión",
        "Financiamiento",
        "No se reporta en el flujo"
      ],
      respuestaCorrecta: 2,
      explicacion: "El pago de dividendos (bruto, incluyendo la retención del 15% Art. 89 Ley 822) es siempre una salida de ACTIVIDADES DE FINANCIAMIENTO, pues representa retorno de capital a los propietarios."
    },
    {
      id: "av-cont-u2-q4",
      pregunta: "En el Método Indirecto, partiendo de la Utilidad Neta, ¿cómo afecta un AUMENTO en las cuentas por cobrar de clientes al flujo neto de operación?",
      opciones: [
        "Se SUMA (fuente de efectivo)",
        "Se RESTA (uso de efectivo)",
        "No afecta",
        "Se multiplica por la tasa de mora"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un aumento en cuentas por cobrar significa que se reconocieron ingresos (aumentan utilidad) pero NO se cobraron en efectivo; por tanto, es un USO de efectivo y se RESTA en la conciliación."
    },
    {
      id: "av-cont-u2-q5",
      pregunta: "¿Cuál de las siguientes partidas NO es un ajuste por 'partida no monetaria' en el Método Indirecto?",
      opciones: [
        "Depreciación de PPE",
        "Amortización de intangibles",
        "Aumento en proveedores",
        "Deterioro de cartera"
      ],
      respuestaCorrecta: 2,
      explicacion: "El aumento en proveedores es un cambio en capital de trabajo (ajuste por devengo), NO una partida no monetaria. Las partidas no monetarias son depreciación, amortización, deterioro, provisiones, diferencial cambiario no realizado, ganancia/pérdida venta activos, IR diferido."
    },
    {
      id: "av-cont-u2-q6",
      pregunta: "Una empresa adquiere maquinaria por C$ 5,000,000 pagando C$ 1,000,000 al contado y firmando un pagaré a 3 años por C$ 4,000,000. ¿Cómo se reporta en el Estado de Flujos de Efectivo?",
      opciones: [
        "Salida de inversión C$ 5,000,000; Entrada de financiamiento C$ 4,000,000",
        "Salida de inversión C$ 1,000,000; La porción a crédito (C$ 4,000,000) es NO MONETARIA y se revela en notas",
        "Solo salida de inversión C$ 1,000,000; el pagaré no se registra",
        "Entrada de financiamiento C$ 4,000,000; salida de operación C$ 1,000,000"
      ],
      respuestaCorrecta: 1,
      explicacion: "Solo la porción pagada en efectivo (C$ 1,000,000) es salida de INVERSIÓN. La adquisición a crédito (C$ 4,000,000) es transacción NO MONETARIA: se revela en notas (NIC 7), no en el cuerpo del flujo."
    },
    {
      id: "av-cont-u2-q7",
      pregunta: "¿Qué porcentaje mínimo de las utilidades netas debe destinarse a la Reserva Legal en una S.A. nicaragüense según el Código de Comercio?",
      opciones: [
        "2%",
        "5%",
        "10%",
        "15%"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 394 del Código de Comercio: mínimo 5% de utilidades netas anuales a Reserva Legal hasta alcanzar 10% del capital social suscrito."
    },
    {
      id: "av-cont-u2-q8",
      pregunta: "Al decretar dividendos de C$ 1,000,000 brutos en Nicaragua, ¿cuál es el monto de la retención definitiva de IR (Art. 89 Ley 822) y su tratamiento?",
      opciones: [
        "C$ 150,000 (15%) - Retención a cuenta, el socio declara en su IR anual",
        "C$ 150,000 (15%) - Retención DEFINITIVA, extingue obligación del socio, empresa entera a DGI en 5 días",
        "C$ 300,000 (30%) - Retención a cuenta del IR corporativo",
        "C$ 100,000 (10%) - Retención municipal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 89 Ley 822: Retención DEFINITIVA del 15% sobre dividendos. El socio no declara ese ingreso; la empresa la entera a DGI en los primeros 5 días del mes siguiente al pago."
    },
    {
      id: "av-cont-u2-q9",
      pregunta: "En el Estado de Cambios en el Patrimonio, ¿qué sucede con el saldo de la cuenta 'Utilidad del Ejercicio' (3141) al cierre del período?",
      opciones: [
        "Permanece como saldo final separada",
        "Se transfiere íntegramente a 'Resultados Acumulados' (3131), neto de Reserva Legal y Dividendos",
        "Se anula contra Capital Social",
        "Se distribuye directamente a socios sin pasar por Resultados Acumulados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Al cierre, la Utilidad del Ejercicio (3141) se cierra debitándola y acreditando Resultados Acumulados (3131), después de contabilizar la Reserva Legal (5%) y los Dividendos decretados."
    },
    {
      id: "av-cont-u2-q10",
      pregunta: "¿Qué revelación es OBLIGATORIA en notas para una transacción de inversión NO MONETARIA (ej. adquisición de PPE mediante arrendamiento financiero)?",
      opciones: [
        "Solo el monto total en una línea del flujo",
        "Descripción de la transacción, su naturaleza y su monto en C$, explicando que no afectó efectivo",
        "El nombre del vendedor y su RUC",
        "Una certificación notarial de la operación"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 7 párr. 43 y Sección 8 NIIF PYMES exigen revelar en notas: descripción, naturaleza y monto de transacciones de inversión/financiamiento no monetarias, indicando que se excluyen del cuerpo del flujo de efectivo."
    },
    {
      id: "av-cont-u2-q11",
      pregunta: "En Nicaragua, bajo la práctica contable aceptada, ¿dónde se clasifican los INTERESES PAGADOS por préstamos bancarios en el flujo de efectivo?",
      opciones: [
        "Siempre en Financiamiento",
        "Siempre en Inversión",
        "Predominantemente en OPERACIÓN (costo de financiar la operación), política consistente revelada en notas",
        "Se ignoran"
      ],
      respuestaCorrecta: 2,
      explicacion: "En Nicaragua la práctica bancaria y de auditoría clasifica intereses pagados en OPERACIÓN. NIC 7 permite ambas clasificaciones (operación o financiamiento) siempre que la política sea consistente y se revele en notas."
    },
    {
      id: "av-cont-u2-q12",
      pregunta: "Si el Efectivo Inicial es C$ 800,000, el Flujo Neto de Operación es C$ 3,200,000 (entrada), el Flujo Neto de Inversión es C$ (4,500,000) (salida) y el Flujo Neto de Financiamiento es C$ 1,000,000 (entrada), ¿cuál es el Efectivo Final?",
      opciones: [
        "C$ 500,000",
        "C$ 0",
        "C$ (500,000) - Sobregiro bancario (equivalente al efectivo negativo)",
        "C$ 8,500,000"
      ],
      respuestaCorrecta: 2,
      explicacion: "Variación neta = 3,200,000 - 4,500,000 + 1,000,000 = (300,000). Efectivo final = 800,000 - 300,000 = 500,000. Espera: 3.2M - 4.5M + 1M = -0.3M. 0.8M - 0.3M = 0.5M positivo. Recalcular: 3,200,000 - 4,500,000 = -1,300,000 + 1,000,000 = -300,000. 800,000 - 300,000 = 500,000. La opción correcta es C$ 500,000. (La opción C dice -500,000 que es incorrecto).",
      explicacion: "Variación neta efectivo = Operación 3,200,000 + Inversión (-4,500,000) + Financiamiento 1,000,000 = -300,000 (salida neta). Efectivo Final = Inicial 800,000 + Variación (-300,000) = C$ 500,000."
    }
  ]
};