// src/data/catalogoCuentas.js
// Catálogo de Cuentas e Instructivo de Dinámica Contable (NIIF para PYMES y NIIF Full - Nicaragua)
// Estructura de 5 niveles:
// 1 Dígito: Elemento | 2 Dígitos: Subgrupo | 3 Dígitos: Cuenta Mayor | 4 Dígitos: Divisionaria | 5 Dígitos: Subcuenta Analítica / Detalle

export const CATALOGO_CUENTAS = [
  // =========================================================================
  // 1. ACTIVOS (Naturaleza Deudora)
  // =========================================================================

  // 11. ACTIVO CORRIENTE
  // 111 Efectivo y Equivalentes de Efectivo
  {
    codigo: "11111",
    nombre: "Caja General Moneda Nacional (C$)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1111 Caja General",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Dinero en efectivo físico en córdobas (moneda de curso legal de Nicaragua) recaudado de ventas de mostrador y cobros directos de cartera.",
    seCarga: [
      "Por los cobros en efectivo por ventas de contado en moneda nacional.",
      "Por cobranzas directas a clientes en córdobas no depositadas de inmediato.",
      "Por aportaciones iniciales de capital de los socios en efectivo nacional.",
      "Por sobrantes de caja determinados en arqueos sorpresivos."
    ],
    seAcredita: [
      "Por los depósitos íntegros en cuentas bancarias comerciales a más tardar el siguiente día hábil.",
      "Por pagos menores excepcionales autorizados por la gerencia.",
      "Por faltantes de caja atribuidos a responsabilidad del cajero."
    ],
    notaNica: "Por sanas normas de control interno y reglas de bancarización de la DGI, todo cobro en efectivo debe depositarse intacto en bancos antes de 24 horas."
  },
  {
    codigo: "11112",
    nombre: "Caja General Moneda Extranjera (US$)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1111 Caja General",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Divisas extranjeras (principalmente dólares de EE.UU.) recibidas en cobros y ventas, valuadas al tipo de cambio oficial del Banco Central de Nicaragua (BCN).",
    seCarga: [
      "Por ingresos en divisas convertidos a córdobas al tipo de cambio oficial de la fecha de la transacción.",
      "Por ajuste cambiario positivo mensual según el tipo de cambio oficial del BCN."
    ],
    seAcredita: [
      "Por depósitos en cuentas bancarias en dólares o venta de divisas en mesa de cambio.",
      "Por ajuste cambiario negativo mensual por devaluación del córdoba frente al dólar."
    ],
    notaNica: "El Art. 39 de la Ley 822 (LCT) reconoce la deducción o gravabilidad de las diferencias cambiarias devengadas al tipo de cambio oficial publicado por el BCN."
  },
  {
    codigo: "11121",
    nombre: "Fondo Fijo Caja Chica Administración",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1112 Fondos Fijos",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Monto fijo bajo custodia del responsable administrativo para cubrir gastos menores y de urgencia que no justifican emitir cheques o transferencias bancarias.",
    seCarga: [
      "Por la constitución inicial del fondo fijo mediante cheque o transferencia bancaria.",
      "Por aumentos permanentes en el monto autorizado del fondo."
    ],
    seAcredita: [
      "Por reducciones definitivas en el importe del fondo asignado.",
      "Por la cancelación o liquidación final de la caja chica."
    ],
    notaNica: "En los reembolsos periódicos NO se acredita esta cuenta; se cargan los gastos según facturas con RUC timbradas por la DGI y se acredita Bancos (11131)."
  },
  {
    codigo: "11131",
    nombre: "Bancos Cuentas Corrientes Moneda Nacional (C$)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1113 Bancos e Instituciones Financieras",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Disponibilidades monetarias depositadas en cuentas de cheques en bancos del sistema financiero nicaragüense supervisados por la SIBOIF (Banpro, BAC, Lafise, BDF, Ficohsa).",
    seCarga: [
      "Por depósitos de cobros, transferencias ACH/SIPAGO y ventas.",
      "Por desembolsos de créditos bancarios otorgados a la empresa.",
      "Por transferencias recibidas de clientes o socios."
    ],
    seAcredita: [
      "Por cheques emitidos y transferencias electrónicas a proveedores y nóminas.",
      "Por débitos automáticos por comisiones bancarias, cuotas de préstamos e impuestos debitados por la DGI."
    ],
    notaNica: "Base para la conciliación bancaria mensual obligatoria. Los cheques en tránsito y notas de débito no registradas deben conciliarse antes de emitir balances."
  },
  {
    codigo: "11132",
    nombre: "Bancos Cuentas Corrientes Moneda Extranjera (US$)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1113 Bancos e Instituciones Financieras",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Depósitos bancarios en dólares estadounidenses destinados a liquidar importaciones, transferencias al exterior y servicios contratados en divisas.",
    seCarga: [
      "Por transferencias internacionales recibidas y compras de divisas.",
      "Por ajuste por ganancia cambiaria según tipo de cambio oficial BCN."
    ],
    seAcredita: [
      "Por pagos de transferencias SWIFT/ACH a proveedores del exterior.",
      "Por ajuste por pérdida cambiaria al cierre de mes."
    ],
    notaNica: "Toda transacción se registra contablemente en córdobas al tipo de cambio oficial del BCN a la fecha de la operación, manteniendo el control bimonetario en auxiliares."
  },
  {
    codigo: "11141",
    nombre: "Equivalentes de Efectivo (Depósitos a Plazo hasta 90 días)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "111 Efectivo y Equivalentes",
    cuentaDivisionaria: "1114 Inversiones de Corto Plazo",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Inversiones a muy corto plazo de gran liquidez fácilmente convertibles en importes determinados de efectivo, con vencimiento no mayor a tres meses desde su adquisición (NIC 7 / Sec. 7 NIIF).",
    seCarga: [
      "Por la constitución de certificados de depósito a plazo fijo de 30 a 90 días.",
      "Por los rendimientos devengados pendientes de cobro."
    ],
    seAcredita: [
      "Por la redención o cancelación del certificado acreditándose a la cuenta bancaria corriente."
    ],
    notaNica: "Bajo la NIC 7 y NIIF 18, estos instrumentos forman parte del saldo de apertura y cierre del Estado de Flujos de Efectivo."
  },
  {
    codigo: "11211",
    nombre: "Fondos de Uso Restringido (Garantías Bancarias y Licitaciones)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "112 Fondos Restringidos",
    cuentaDivisionaria: "1121 Fondos en Custodia",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Fondos monetarios inmovilizados temporalmente para respaldar cartas de crédito de importación, fianzas de cumplimiento de licitaciones públicas o embargos judiciales.",
    seCarga: [
      "Por la pignoración o congelamiento de fondos ordenado por bancos o juzgados mercantiles."
    ],
    seAcredita: [
      "Por la liberación de las garantías tras cumplirse el contrato de suministro o la orden judicial."
    ],
    notaNica: "No pueden incluirse dentro de Efectivo y Equivalentes en el Estado de Flujos de Efectivo debido a la restricción legal sobre su disponibilidad inmediata."
  },

  // 113 Deudores Comerciales y Otras Cuentas por Cobrar
  {
    codigo: "11311",
    nombre: "Clientes Nacionales (Cuentas por Cobrar Comerciales)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "113 Deudores Comerciales",
    cuentaDivisionaria: "1131 Clientes",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Derechos de cobro exigibles a clientes por ventas de mercaderías o prestación de servicios al crédito en el territorio nacional soportadas con facturas timbradas por la DGI.",
    seCarga: [
      "Por el importe total de las facturas de venta al crédito (subtotal + IVA 15%).",
      "Por intereses moratorios contractualmente pactados y facturados."
    ],
    seAcredita: [
      "Por los cobros parciales o totales efectuados a clientes.",
      "Por devoluciones sobre ventas y rebajas comerciales acordadas.",
      "Por retenciones en la fuente aplicadas por Grandes Contribuyentes DGI (1% o 2%).",
      "Por castigo de cuentas incobrables imputadas al deterioro acumulado."
    ],
    notaNica: "Si el cliente es retenedor de la DGI, el cobro en efectivo será del 98% o 99% del subtotal más el IVA no retenido; la diferencia se soporta con el Comprobante de Retención Fiscal."
  },
  {
    codigo: "11312",
    nombre: "Clientes del Exterior (Exportaciones)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "113 Deudores Comerciales",
    cuentaDivisionaria: "1131 Clientes",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Créditos otorgados a compradores internacionales por ventas de exportación de café, carne, azúcar, oro, lácteos u otros rubros comerciales nicaragüenses.",
    seCarga: [
      "Por la facturación de exportación a tasa cero (Art. 109 LCT) valuada al tipo de cambio BCN.",
      "Por diferencial cambiario positivo."
    ],
    seAcredita: [
      "Por recepción de transferencias internacionales bancarias vía carta de crédito o cobranza documental.",
      "Por diferencial cambiario negativo."
    ],
    notaNica: "Las exportaciones definitivas están exentas con derecho a acreditación (Tasa Cero) según el Art. 109 de la Ley 822."
  },
  {
    codigo: "11321",
    nombre: "Cuentas por Cobrar a Partes Relacionadas",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "113 Deudores Comerciales",
    cuentaDivisionaria: "1132 Partes Relacionadas",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Créditos y préstamos concedidos a empresas matrices, subsidiarias, afiliadas o accionistas con control significativo (Sección 33 NIIF PYMES).",
    seCarga: [
      "Por préstamos financieros o ventas entre compañías del mismo grupo empresarial."
    ],
    seAcredita: [
      "Por pagos y liquidaciones monetarias recibidas de la vinculada."
    ],
    notaNica: "Sujetas a las reglas de Precios de Transferencia de la Ley 822 (Arts. 93 al 106). Deben pactarse a precios de libre competencia entre partes independientes."
  },
  {
    codigo: "11331",
    nombre: "Préstamos a Funcionarios y Empleados",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "113 Deudores Comerciales",
    cuentaDivisionaria: "1133 Personal y Empleados",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Anticipos de salarios o préstamos personales otorgados a los trabajadores con autorización escrita para ser deducidos quincenal o mensualmente de su nómina.",
    seCarga: [
      "Por el desembolso del préstamo o anticipo entregado al trabajador."
    ],
    seAcredita: [
      "Por las cuotas deducidas de la planilla de pago ordinaria (máximo legal permitido por el Art. 89 del Código del Trabajo)."
    ],
    notaNica: "El Art. 89 del Código del Trabajo limita las deducciones salariales para evitar embargos excesivos que vulneren el salario mínimo inembargable."
  },
  {
    codigo: "11391",
    nombre: "Deterioro Acumulado de Cartera de Clientes [CR]",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "113 Deudores Comerciales",
    cuentaDivisionaria: "1139 Deterioro de Cartera",
    naturaleza: "Acreedora",
    clasificacion: "Cuenta Complementaria de Activo / Valuación",
    definicion: "Estimación acumulada de pérdidas crediticias esperadas por incobrabilidad de clientes (Sección 11 NIIF PYMES y NIIF 9). Reduce el valor bruto de clientes a su importe recuperable.",
    seCarga: [
      "Por el castigo contable definitivo de facturas de clientes tras agotarse gestiones judiciales o prescripción mercantil.",
      "Por reversión de estimaciones excesivas del ejercicio anterior."
    ],
    seAcredita: [
      "Por el gasto por deterioro de cuentas por cobrar reconocido al cierre de cada periodo contable."
    ],
    notaNica: "Límite Fiscal DGI (Art. 39 numeral 18 LCT): En Nicaragua solo es deducible del IR el 2% del saldo de la cartera de clientes al cierre fiscal. Cualquier exceso financiero genera una Diferencia Temporaria y Activo por Impuesto Diferido (NIC 12 / Sec. 29)."
  },

  // 114 Anticipos
  {
    codigo: "11411",
    nombre: "Anticipos a Proveedores Nacionales",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "114 Anticipos a Terceros",
    cuentaDivisionaria: "1141 Anticipos a Proveedores",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Entregas dinerarias anticipadas a proveedores a cuenta de futuras compras de inventarios o insumos antes de recibir la mercadería o factura definitiva.",
    seCarga: [
      "Por el pago o desembolso del anticipo mediante cheque o transferencia."
    ],
    seAcredita: [
      "Por la aplicación del adelanto contra la factura definitiva de compra recibida con la mercadería en bodega."
    ],
    notaNica: "El anticipo no genera crédito fiscal del IVA en Nicaragua hasta que el proveedor emita la factura formal con IVA desglosado timbrada por la DGI."
  },

  // 115 Inventarios
  {
    codigo: "11511",
    nombre: "Inventario de Mercaderías (Bodega Central)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "115 Inventarios",
    cuentaDivisionaria: "1151 Inventario de Mercaderías",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Bienes adquiridos por la empresa comercial para su reventa en el curso ordinario del negocio sin someterlos a transformación industrial (NIC 2 / Sec. 13 NIIF).",
    seCarga: [
      "Por el costo de adquisición de mercaderías (precio de compra neto de descuentos + fletes + seguros + aranceles de importación DAI/ISC).",
      "Por devoluciones de clientes al costo de venta original.",
      "Por sobrantes justificados en tomas físicas de inventario."
    ],
    seAcredita: [
      "Por la salida de mercadería por ventas registradas al costo (método PEPS o Promedio Ponderado).",
      "Por devoluciones a proveedores de mercaderías defectuosas.",
      "Por mermas y deterioros autorizados por la DGI."
    ],
    notaNica: "El Art. 48 de la Ley 822 autoriza en Nicaragua exclusivamente los métodos PEPS y Costo Promedio Ponderado. Se prohíbe el método UEPS (LIFO)."
  },
  {
    codigo: "11521",
    nombre: "Inventario de Productos en Proceso",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "115 Inventarios",
    cuentaDivisionaria: "1152 Producción en Proceso",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Bienes en fase intermedia de manufactura en plantas industriales evaluados según su grado de avance en Materia Prima Directa y Costos de Conversión (MOD y CIF).",
    seCarga: [
      "Por los materiales directos entregados por bodega a la línea fabril.",
      "Por la mano de obra directa aplicada con cargas sociales INSS/INATEC.",
      "Por los costos indirectos de fabricación (CIF) aplicados."
    ],
    seAcredita: [
      "Por el costo acumulado de los productos terminados y transferidos al almacén de producto terminado."
    ],
    notaNica: "Base fundamental para el cálculo de la Producción Equivalente en sistemas fabriles de Chichigalpa, Matagalpa y zonas francas."
  },
  {
    codigo: "11591",
    nombre: "Deterioro de Inventarios (Valor Neto Realizable) [CR]",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "115 Inventarios",
    cuentaDivisionaria: "1159 Deterioro de Inventarios",
    naturaleza: "Acreedora",
    clasificacion: "Cuenta Complementaria de Activo / Valuación",
    definicion: "Ajuste por obsolescencia, merma o daño físico para valuar los inventarios al menor entre el costo de adquisición y su Valor Neto Realizable (VNR = Precio venta estimado - Costos de terminación y venta).",
    seCarga: [
      "Por la baja contable de inventarios obsoletos o destruidos debidamente presenciados por delegados de la DGI.",
      "Por reversión del deterioro cuando el VNR se recupera en el mercado."
    ],
    seAcredita: [
      "Por el reconocimiento de la pérdida por desvalorización de inventarios contra los resultados del ejercicio."
    ],
    notaNica: "Para que la destrucción de inventario por merma u obsolescencia sea deducible del IR, el Art. 39 num. 16 LCT exige solicitar la presencia de un inspector fiscal de la DGI para levantar acta oficial de destrucción."
  },

  // 116 Pagos Anticipados
  {
    codigo: "11611",
    nombre: "Seguros Pagados por Anticipado",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "116 Gastos Pagados por Anticipado",
    cuentaDivisionaria: "1161 Seguros Anticipados",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Primas pagadas a aseguradoras locales (Iniser, Mapfre, Seguros América, Lafise) por pólizas de incendio, transporte, vehículos o fidelidad cuya cobertura abarca periodos futuros.",
    seCarga: [
      "Por el desembolso o contratación de primas anuales de seguro sin incluir IVA."
    ],
    seAcredita: [
      "Por la amortización mensual proporcional que se transfiere a gastos de venta o administración según el transcurso del tiempo de cobertura."
    ],
    notaNica: "Cumple con el principio de devengo contable y evita distorsionar los resultados de un solo mes cargando la póliza anual completa."
  },
  {
    codigo: "11621",
    nombre: "Alquileres Pagados por Anticipado",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "116 Gastos Pagados por Anticipado",
    cuentaDivisionaria: "1162 Alquileres Anticipados",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Pagos anticipados de arrendamiento de locales, oficinas o equipos cuya cobertura abarca periodos futuros (NIIF PYMES Sec. 18).",
    seCarga: [
      "Por el pago de canon de arrendamiento por adelantado para periodos futuros."
    ],
    seAcredita: [
      "Por la amortización mensual proporcional que se transfiere a gasto de alquiler según transcurso del plazo contractual."
    ],
    notaNica: "El IVA 15% se acredita al momento del pago; la amortización del anticipado no genera IVA."
  },
  {
    codigo: "11631",
    nombre: "Suscripciones Pagadas por Anticipado",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "116 Gastos Pagados por Anticipado",
    cuentaDivisionaria: "1163 Suscripciones Anticipadas",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Pagos anticipados por suscripciones anuales de software, revistas, bases de datos y servicios digitales cuya cobertura abarca periodos futuros.",
    seCarga: [
      "Por el pago de suscripciones anuales por adelantado."
    ],
    seAcredita: [
      "Por la amortización mensual proporcional que se transfiere a gasto de suscripciones según consumo del beneficio."
    ],
    notaNica: "Si el servicio incluye IVA 15%, se acredita al momento del pago en 11711."
  },
  {
    codigo: "11651",
    nombre: "Publicidad Pagada por Anticipado",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "116 Gastos Pagados por Anticipado",
    cuentaDivisionaria: "1165 Publicidad Anticipada",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Pagos anticipados por campañas publicitarias y propaganda cuyos beneficios se reciben en periodos futuros.",
    seCarga: [
      "Por el pago de campañas publicitarias contratadas por adelantado."
    ],
    seAcredita: [
      "Por la amortización proporcional a medida que se ejecutan las acciones publicitarias."
    ],
    notaNica: "Si el servicio publicitario incluye IVA 15%, se acredita al momento del pago en 11711."
  },

  // 117 Impuestos Pagados por Anticipado
  {
    codigo: "11711",
    nombre: "IVA Crédito Fiscal (Acreditable 15%)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "117 Impuestos Pagados por Anticipado",
    cuentaDivisionaria: "1171 Impuesto al Valor Agregado",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Impuesto al Valor Agregado del 15% pagado por la empresa en compras locales de bienes y servicios gravados o en aduanas en importaciones definitivas (Art. 107 y 117 LCT).",
    seCarga: [
      "Por el IVA del 15% facturado por proveedores debidamente inscritos en la DGI con facturas que cumplan los requisitos fiscales.",
      "Por el IVA pagado en pólizas de importación ante la Dirección General de Servicios Aduaneros (DGA)."
    ],
    seAcredita: [
      "Mensualmente al cierre de periodo fiscal para compensarse contra el IVA Débito Fiscal (21541) en la declaración mensual en la VET.",
      "Por devoluciones o notas de crédito recibidas de proveedores."
    ],
    notaNica: "No es acreditable el IVA pagado en adquisiciones de bienes o servicios destinados a actividades exentas que no otorgan derecho a crédito fiscal (Art. 119 LCT)."
  },
  {
    codigo: "11721",
    nombre: "Anticipos del Pago Mínimo Definitivo (PMD Mensual)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "117 Impuestos Pagados por Anticipado",
    cuentaDivisionaria: "1172 Anticipos del IR",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Anticipos mensuales pagados a la DGI según los Arts. 61 al 70 de la Ley 822 (1% para otros contribuyentes, 2% para principales y 3% para grandes contribuyentes) calculados sobre los ingresos brutos devengados.",
    seCarga: [
      "Por los pagos mensuales realizados ante la DGI en la Ventanilla Electrónica Tributaria (VET) dentro de los primeros 15 días del mes siguiente."
    ],
    seAcredita: [
      "Al 31 de diciembre al aplicarse como crédito contra el Impuesto sobre la Renta anual (30% sobre renta neta o sumatoria de PMD, el que resulte mayor)."
    ],
    notaNica: "El PMD es un piso recaudatorio mínimo: si el IR anual del 30% es menor que la suma de anticipos pagados, la empresa no recibe devolución; la suma de anticipos se convierte en el impuesto definitivo del año."
  },
  {
    codigo: "11731",
    nombre: "Retenciones de IR que nos Efectuaron (Credito Tributario)",
    grupo: "1. Activos",
    subgrupo: "11. Activo Corriente",
    cuentaMayor: "117 Impuestos Pagados por Anticipado",
    cuentaDivisionaria: "1173 Retenciones Soportadas",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Retenciones de IR en la fuente aplicadas a la empresa por clientes designados como Agentes Retenedores por la DGI (1% en venta de bienes, 2% en servicios) amparadas con su comprobante fiscal de retención.",
    seCarga: [
      "Por el valor de las retenciones deducidas por clientes al momento del cobro de facturas."
    ],
    seAcredita: [
      "En la declaración mensual del PMD o anual del IR acreditándose como pago a cuenta directo ante la DGI."
    ],
    notaNica: "Para poder acreditar la retención, la empresa debe poseer físicamente o en el sistema de la VET el Comprobante de Retención emitido por el agente retenedor."
  },

  // 12. ACTIVO NO CORRIENTE
  // 121 Propiedad, Planta y Equipo
  {
    codigo: "12111",
    nombre: "Terrenos Urbanos y Rurales",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "121 Propiedad, Planta y Equipo",
    cuentaDivisionaria: "1211 Bienes Inmuebles",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Predios urbanos o fincas rurales propiedad de la empresa donde se asientan plantas industriales, sucursales, almacenes o edificios administrativos.",
    seCarga: [
      "Por el precio de compra del terreno en escritura pública notarial + honorarios legales + impuestos de transmisión IBI y Catastro.",
      "Por mejoras permanentes que incrementan el valor económico del inmueble."
    ],
    seAcredita: [
      "Por la venta o expropiación del predio al costo en libros."
    ],
    notaNica: "Los terrenos tienen vida útil indefinida; por tanto, bajo NIIF y la Ley 822 NO se deprecian, salvo que se trate de canteras o sitios de extracción minera."
  },
  {
    codigo: "12121",
    nombre: "Edificios e Instalaciones Fabriles y Comerciales",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "121 Propiedad, Planta y Equipo",
    cuentaDivisionaria: "1212 Construcciones e Inmuebles",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Estructuras físicas de mampostería, galpones y edificaciones permanentes utilizadas para alojar operaciones productivas o administrativas.",
    seCarga: [
      "Por el costo de construcción o adquisición de las edificaciones.",
      "Por adiciones o remodelaciones capitalizables que amplían su capacidad o vida útil."
    ],
    seAcredita: [
      "Por la enajenación, demolición o baja por siniestro del inmueble."
    ],
    notaNica: "Vida útil fiscal en Nicaragua: 20 años (tasa de depreciación lineal del 5% anual según Art. 44 del Reglamento de la Ley 822)."
  },
  {
    codigo: "12131",
    nombre: "Mobiliario y Equipo de Oficina",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "121 Propiedad, Planta y Equipo",
    cuentaDivisionaria: "1213 Mobiliario y Enseres",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Escritorios, sillas ejecutivas, archiveros metálicos, mesas de conferencia y equipos menores utilizados en oficinas comerciales y administrativas.",
    seCarga: [
      "Por el costo de compra de muebles y enseres de oficina."
    ],
    seAcredita: [
      "Por venta, descarte o retiro por obsolescencia."
    ],
    notaNica: "Vida útil fiscal según Ley 822: 5 años (depreciación del 20% anual lineal)."
  },
  {
    codigo: "12141",
    nombre: "Equipo de Transporte y Vehículos de Reparto",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "121 Propiedad, Planta y Equipo",
    cuentaDivisionaria: "1214 Vehículos de Transporte",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Camiones de distribución, furgones, camionetas y motocicletas asignadas a la logística de ventas o gestiones corporativas.",
    seCarga: [
      "Por el valor de adquisición + trámites de matrícula, aduana e impuestos no recuperables."
    ],
    seAcredita: [
      "Por venta, permuta o baja por siniestro vehicular."
    ],
    notaNica: "Vida útil fiscal según Ley 822: 5 años (20% anual). Los vehículos de lujo para directivos tienen restricciones de deducibilidad si no son indispensables para la actividad económica."
  },
  {
    codigo: "12191",
    nombre: "Depreciación Acumulada de PPE [CR]",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "121 Propiedad, Planta y Equipo",
    cuentaDivisionaria: "1219 Depreciación Acumulada",
    naturaleza: "Acreedora",
    clasificacion: "Cuenta Complementaria de Activo / Valuación",
    definicion: "Distribución sistemática y acumulada del costo de los activos fijos depreciables a lo largo de su vida útil estimada (NIC 16 / Sec. 17 NIIF).",
    seCarga: [
      "Por la cancelación de la depreciación acumulada de un activo dado de baja o vendido."
    ],
    seAcredita: [
      "Por la cuota mensual de depreciación registrada contra gastos de operación o costo de fabricación."
    ],
    notaNica: "Se presenta deduciendo a los activos fijos en el Estado de Situación Financiera. Las diferencias entre la depreciación técnica NIIF y la tabla fiscal de la Ley 822 generan impuestos diferidos."
  },
  {
    codigo: "12211",
    nombre: "Activos Intangibles (Software, Licencias y Patentes)",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "122 Activos Intangibles",
    cuentaDivisionaria: "1221 Intangibles y Software",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Activos no monetarios sin apariencia física (licencias ERP como SAP o Softland, patentes industriales, marcas registradas) con vida útil finita (NIC 38 / Sec. 18 NIIF).",
    seCarga: [
      "Por el costo de adquisición de licencias y desarrollo de software."
    ],
    seAcredita: [
      "Por la baja o extinción de los derechos contractuales."
    ],
    notaNica: "La amortización de software y sistemas en Nicaragua se realiza fiscalmente en un plazo habitual de 2 a 5 años según la vida del derecho."
  },
  {
    codigo: "12391",
    nombre: "Amortización Acumulada de Intangibles [CR]",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "122 Activos Intangibles",
    cuentaDivisionaria: "1229 Amortización Acumulada",
    naturaleza: "Acreedora",
    clasificacion: "Cuenta Complementaria de Activo / Valuación",
    definicion: "Distribución sistemática y acumulada del costo de los activos intangibles amortizables a lo largo de su vida útil estimada (NIC 38 / Sec. 18 NIIF). Reduce el valor bruto del intangible a su valor neto en libros.",
    seCarga: [
      "Por la cancelación de la amortización acumulada de un intangible dado de baja o vendido."
    ],
    seAcredita: [
      "Por la cuota mensual de amortización registrada contra gasto de amortización de intangibles."
    ],
    notaNica: "Se presenta deduciendo a los activos intangibles en el Estado de Situación Financiera. Las diferencias entre la amortización contable y la fiscal de la Ley 822 generan impuestos diferidos."
  },
  {
    codigo: "12311",
    nombre: "Activos por Derecho de Uso (Arrendamientos NIIF 16)",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "123 Derecho de Uso",
    cuentaDivisionaria: "1231 Inmuebles y Vehículos en Arrendamiento",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Representa el derecho contractual del arrendatario a utilizar un activo subyacente (edificio comercial, maquinaria o flota vehicular) durante el plazo del arrendamiento medido al valor presente de los pagos futuros (NIIF 16 / Sec. 20 NIIF).",
    seCarga: [
      "Al inicio del contrato por el valor presente de los pagos de arrendamiento futuros más costos directos iniciales."
    ],
    seAcredita: [
      "Por la terminación anticipada o vencimiento del contrato de arrendamiento."
    ],
    notaNica: "La NIIF 16 elimina el modelo fuera de balance: exige capitalizar el activo y amortizarlo a lo largo del contrato, reconociendo el pasivo correlativo."
  },
  {
    codigo: "12811",
    nombre: "Activo por Impuesto sobre la Renta Diferido",
    grupo: "1. Activos",
    subgrupo: "12. Activo No Corriente",
    cuentaMayor: "128 Impuesto Diferido",
    cuentaDivisionaria: "1281 Activos Fiscales Diferidos",
    naturaleza: "Deudora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Cantidades de impuestos sobre las ganancias a recuperar en periodos futuros relacionadas con diferencias temporarias deducibles (NIC 12 / Sec. 29 NIIF).",
    seCarga: [
      "Por el efecto fiscal (30% en Nicaragua) sobre diferencias temporarias deducibles (provisiones de litigios, cartera mayor al 2%, vacaciones no pagadas en el año)."
    ],
    seAcredita: [
      "Por la reversión del beneficio fiscal cuando el gasto se hace deducible efectivamente ante la DGI en años posteriores."
    ],
    notaNica: "Requiere probabilidad comprobada de que la entidad generará rentas fiscales gravables futuras para absorber la deducción."
  },

  // =========================================================================
  // 2. PASIVOS (Naturaleza Acreedora)
  // =========================================================================

  // 21. PASIVO CORRIENTE
  // 212 Cuentas por Pagar Comerciales
  {
    codigo: "21211",
    nombre: "Proveedores Nacionales Moneda Nacional (C$)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "212 Cuentas por Pagar Comerciales",
    cuentaDivisionaria: "2121 Proveedores",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligaciones comerciales contraídas con distribuidores locales por adquisición de mercaderías e insumos al crédito.",
    seCarga: [
      "Por los pagos realizados mediante transferencias bancarias o cheques.",
      "Por notas de crédito recibidas por devoluciones o descuentos concedidos."
    ],
    seAcredita: [
      "Por el importe neto a pagar de las facturas de compras al crédito (restando retenciones en la fuente aplicadas)."
    ],
    notaNica: "Si la empresa es Agente Retenedor de la DGI, está obligada por ley a retener el 1% o 2% del subtotal en el momento del pago y enterarlo al fisco."
  },
  {
    codigo: "21212",
    nombre: "Proveedores del Exterior Moneda Extranjera (US$)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "212 Cuentas por Pagar Comerciales",
    cuentaDivisionaria: "2121 Proveedores",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Deudas con fabricantes internacionales por importaciones de inventarios, repuestos y materias primas valoradas en moneda extranjera.",
    seCarga: [
      "Por pagos mediante cartas de crédito o transferencias telegráficas SWIFT.",
      "Por ajuste cambiario positivo cuando el tipo de cambio oficial baja."
    ],
    seAcredita: [
      "Por la liquidación de pólizas de importación y facturas comerciales del exterior.",
      "Por ajuste cambiario por devaluación del córdoba al cierre mensual."
    ],
    notaNica: "Las diferencias cambiarias generadas en pasivos comerciales en divisas son deducibles o gravables del IR (Art. 39 LCT)."
  },

  // 213 Préstamos Corto Plazo
  {
    codigo: "21311",
    nombre: "Préstamos Bancarios Corto Plazo (Porción Corriente)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "213 Obligaciones Financieras Corto Plazo",
    cuentaDivisionaria: "2131 Préstamos Bancarios",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Líneas de crédito revolvente para capital de trabajo y la porción del principal de préstamos bancarios a largo plazo que vence dentro de los 12 meses siguientes (Sección 4 NIIF).",
    seCarga: [
      "Por las amortizaciones periódicas al capital del préstamo.",
      "Por la cancelación total de sobregiros o pagarés comerciales."
    ],
    seAcredita: [
      "Por el desembolso de líneas de crédito revolvente bancarias.",
      "Por la reclasificación al cierre de la porción corriente de préstamos a largo plazo (de 22111 a 21311)."
    ],
    notaNica: "Requisito de reclasificación obligatoria bajo NIIF para PYMES Sección 4 para no distorsionar la Razón Corriente y el Capital de Trabajo Neto."
  },

  // 214 Gastos Acumulados y Provisiones Laborales por Pagar
  {
    codigo: "21411",
    nombre: "Nóminas y Salarios por Pagar",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "214 Beneficios a Empleados por Pagar",
    cuentaDivisionaria: "2141 Salarios y Sueldos",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Salarios ordinarios y extraordinarios devengados por los trabajadores al final del periodo quincenal o mensual pendientes de desembolso neto.",
    seCarga: [
      "Por el pago efectivo a los colaboradores mediante transferencia ACH de nómina o cheques."
    ],
    seAcredita: [
      "Por el valor neto devengado de la nómina (Sueldo bruto - INSS Laboral 7% - IR Laboral - Deducciones autorizadas)."
    ],
    notaNica: "El Art. 83 del Código del Trabajo establece que el salario debe pagarse en moneda nacional en el lugar y plazos pactados (máximo cada 15 días para operarios y mensual para administrativos)."
  },
  {
    codigo: "21421",
    nombre: "Provisión de Vacaciones por Pagar (2.5 días por mes)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "214 Beneficios a Empleados por Pagar",
    cuentaDivisionaria: "2142 Prestaciones Sociales",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligación patronal devengada mes a mes por el descanso anual remunerado de 15 días continuos por cada seis meses de trabajo (2.5 días de salario por mes acumulado, Art. 76 CT).",
    seCarga: [
      "Por los pagos de vacaciones disfrutadas en descansos físicos.",
      "Por la liquidación de vacaciones compensadas al finalizar el contrato laboral."
    ],
    seAcredita: [
      "Por la provisión mensual patronal (Salario devengado / 30 días × 2.5 días = 8.333% del salario ordinario)."
    ],
    notaNica: "El Art. 78 del Código del Trabajo prohíbe compensar en dinero las vacaciones durante la vigencia de la relación laboral; solo se liquidan en efectivo al finalizar el contrato de trabajo."
  },
  {
    codigo: "21431",
    nombre: "Provisión de Décimo Tercer Mes (Aguinaldo 1/12)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "214 Beneficios a Empleados por Pagar",
    cuentaDivisionaria: "2143 Aguinaldo de Ley",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Pasivo laboral devengado mensual equivalente a la doceava parte (8.333%) de las retribuciones ordinarias para pagar el sueldo adicional anual de aguinaldo (Arts. 93 al 99 CT).",
    seCarga: [
      "Por el desembolso formal del décimo tercer mes en los primeros 10 días de diciembre de cada año.",
      "Por la liquidación proporcional en finiquitos de retiro."
    ],
    seAcredita: [
      "Por la acumulación mensual de la provisión (8.333% de la planilla ordinaria mensual)."
    ],
    notaNica: "El Art. 97 del Código del Trabajo declara el décimo tercer mes como beneficio inembargable y exento de deducciones del INSS laboral e IR del trabajo."
  },
  {
    codigo: "21441",
    nombre: "INSS Patronal (21.5%/22.5%) e INATEC (2%) por Pagar",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "214 Beneficios a Empleados por Pagar",
    cuentaDivisionaria: "2144 Aportes Patronales de Seguridad Social",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Aporte patronal obligatorio para financiar el régimen integral de seguridad social (IVM, salud y riesgos profesionales) más el 2% de capacitación técnica del INATEC.",
    seCarga: [
      "Por el pago mensual a través del portal de facturación en línea del INSS dentro de los primeros 15 días del mes."
    ],
    seAcredita: [
      "Por la causación contable del gasto mensual (21.5% o 22.5% de INSS patronal según el número de empleados + 2% de INATEC calculado sobre el salario bruto cotizable)."
    ],
    notaNica: "Empresas con menos de 50 trabajadores aportan 21.5% patronal; empresas con 50 o más aportan 22.5%. El 2% del INATEC es universal e independiente del tamaño."
  },

  // 215 Retenciones de Ley por Liquidar
  {
    codigo: "21511",
    nombre: "Retención INSS Laboral por Pagar (7%)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "215 Retenciones Tributarias y Laborales",
    cuentaDivisionaria: "2151 Retenciones de Seguridad Social",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Cotización del 7% retenida del salario devengado de los trabajadores que la empresa custodia como agente recaudador para enterar al INSS.",
    seCarga: [
      "Por el pago mensual y enteramiento de las cuotas al INSS junto con la factura patronal."
    ],
    seAcredita: [
      "Por la retención del 7% practicada al empleado en cada quincena o mes en la nómina."
    ],
    notaNica: "La retención del INSS laboral es deducible para determinar la base del IR del trabajo (Art. 19 LCT)."
  },
  {
    codigo: "21521",
    nombre: "Retención IR de Rentas del Trabajo por Pagar",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "215 Retenciones Tributarias y Laborales",
    cuentaDivisionaria: "2152 Retenciones IR Salarios",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Retención en la fuente del Impuesto sobre la Renta laboral calculada según la tarifa progresiva del Art. 23 de la Ley 822 deducida a los colaboradores que devengan más de C$ 100,000 netos al año.",
    seCarga: [
      "Por el pago mensual del impuesto a la DGI en el formulario de la VET dentro de los primeros 15 días del mes."
    ],
    seAcredita: [
      "Por la retención aplicada a los trabajadores en nómina mediante la fórmula de proyección anual."
    ],
    notaNica: "El agente retenedor responde solidariamente ante el fisco por retenciones no practicadas o no enteradas en tiempo y forma (Art. 25 CTr)."
  },
  {
    codigo: "21531",
    nombre: "Retenciones en la Fuente del IR por Pagar (DGI)",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "215 Retenciones Tributarias y Laborales",
    cuentaDivisionaria: "2153 Retenciones en la Fuente DGI",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Retenciones definitivas o a cuenta del IR practicadas a terceros por compra de bienes (1% o 2%), servicios técnicos (10%), honorarios profesionales (10%), dietas a directivos (12.5% o 25%) y alquileres comerciales (12% o 15%).",
    seCarga: [
      "Por el entero a la DGI en la declaración mensual de retenciones en la VET."
    ],
    seAcredita: [
      "Por la retención aplicada a proveedores o prestadores de servicios al momento del pago de la factura."
    ],
    notaNica: "La empresa debe entregar al proveedor el Comprobante de Retención dentro de los 3 días hábiles siguientes al pago."
  },
  {
    codigo: "21541",
    nombre: "IVA Débito Fiscal (Trasladado 15%) por Pagar",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "215 Retenciones Tributarias y Laborales",
    cuentaDivisionaria: "2154 Débito Fiscal IVA",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Impuesto al Valor Agregado del 15% cobrado o trasladado por la empresa a sus clientes en ventas de bienes y servicios gravados en Nicaragua (Art. 107 LCT).",
    seCarga: [
      "Por la compensación mensual contra el IVA Crédito Fiscal acreditable (11711).",
      "Por notas de crédito emitidas a clientes por devoluciones sobre ventas."
    ],
    seAcredita: [
      "Por el 15% de IVA devengado en cada factura de venta emitida."
    ],
    notaNica: "Si el Débito supera al Crédito, el saldo neto se entera a la DGI antes del día 15 del mes siguiente; si el Crédito supera al Débito, genera saldo a favor compensable en meses venideros."
  },
  {
    codigo: "21551",
    nombre: "Impuesto Municipal sobre Ingresos (IMI 1%) y Retenciones Alcaldía",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "215 Retenciones Tributarias y Laborales",
    cuentaDivisionaria: "2155 Tributos Municipales",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Impuesto municipal del 1% sobre los ingresos brutos mensuales derivados de ventas de bienes y servicios dentro de la jurisdicción municipal (Managua u otras alcaldías) según el Plan de Arbitrios.",
    seCarga: [
      "Por el pago mensual ante la tesorería de la Alcaldía correspondiente."
    ],
    seAcredita: [
      "Por el 1% causado sobre la facturación bruta mensual del mes vencido.",
      "Por retenciones municipales del 1% o 2% practicadas a proveedores locales."
    ],
    notaNica: "De acatamiento obligatorio ante el gobierno local para mantener la Matrícula Municipal activa y evitar cierres de establecimientos."
  },
  {
    codigo: "21811",
    nombre: "Pasivo por Impuesto sobre la Renta Diferido",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "218 Impuesto Diferido",
    cuentaDivisionaria: "2181 Pasivos Fiscales Diferidos",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligación de pagar impuesto sobre la renta en periodos futuros relacionada con diferencias temporarias gravables (NIC 12 / Sec. 29 NIIF). Surge cuando la amortización fiscal excede a la contable o los ingresos se reconocen antes fiscalmente que contablemente.",
    seCarga: [
      "Por la reversión del beneficio fiscal cuando la diferencia temporaria se revierte y el gasto se hace deducible efectivamente ante la DGI."
    ],
    seAcredita: [
      "Por el efecto fiscal (30% en Nicaragua) sobre diferencias temporarias gravables (amortización fiscal > contable de intangibles, ingresos devengados por cobrar)."
    ],
    notaNica: "La tasa de impuesto sobre la renta en Nicaragua es del 30% (Ley 822)."
  },
  {
    codigo: "21911",
    nombre: "Provisión por Garantías de Productos",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "219 Provisiones",
    cuentaDivisionaria: "2191 Garantías",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligación presente por evento pasado (venta con garantía) donde es probable (>50%) que haya salida de recursos y el monto es estimable fiablemente (NIC 37 / Sec. 21 NIIF). Se mide al mejor estimado basado en experiencia histórica.",
    seCarga: [
      "Por la atención y liquidación de reclamos de garantía (repuestos, mano de obra, reparaciones)."
    ],
    seAcredita: [
      "Por el ajuste anual de la provisión basado en % histórico sobre ventas del período (Débito gasto 61116)."
    ],
    notaNica: "Art. 43 LCT: Esta provisión contable NO es deducible del IR hasta que se materialice el gasto real (pago de repuestos o mano de obra). Genera Activo por Impuesto Diferido."
  },
  {
    codigo: "21921",
    nombre: "Provisión por Litigios",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "219 Provisiones",
    cuentaDivisionaria: "2192 Litigios",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligación presente por demanda judicial o administrativa donde es probable (>50%) la pérdida y el monto es estimable fiablemente (NIC 37 / Sec. 21 NIIF). Incluye indemnizaciones laborales Art. 45 CT, demandas civiles y fiscales.",
    seCarga: [
      "Por el pago de sentencias, conciliaciones o acuerdos extrajudiciales."
    ],
    seAcredita: [
      "Por el reconocimiento inicial de la provisión al mejor estimado (Débito gasto 61117)."
    ],
    notaNica: "Art. 43 LCT: Provisiones para litigios NO son deducibles hasta el pago real. Genera Activo por Impuesto Diferido (base × 30%)."
  },
  {
    codigo: "21931",
    nombre: "Provisión por Reestructuración",
    grupo: "2. Pasivos",
    subgrupo: "21. Pasivo Corriente",
    cuentaMayor: "219 Provisiones",
    cuentaDivisionaria: "2193 Reestructuración",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligación que surge al anunciar un plan formal y detallado de reestructuración (cierre de planta, despidos masivos) que genera expectativa válida en los afectados (NIC 37.72 / Sec. 21 NIIF). Incluye indemnizaciones Art. 45 CT, preaviso, vacaciones/aguinaldo pendientes y costos legales.",
    seCarga: [
      "Por el pago de indemnizaciones, finiquitos y costos de ejecución del plan de reestructuración."
    ],
    seAcredita: [
      "Por el reconocimiento de la provisión al anunciar el plan detallado públicamente (Débito gasto 61118)."
    ],
    notaNica: "La obligación surge en la fecha del anuncio, no al pagar. Art. 43 LCT: NO deducible hasta el pago real. Genera Activo por Impuesto Diferido."
  },

  // 22. PASIVO NO CORRIENTE
  {
    codigo: "22111",
    nombre: "Préstamos Bancarios a Largo Plazo",
    grupo: "2. Pasivos",
    subgrupo: "22. Pasivo No Corriente",
    cuentaMayor: "221 Deuda Financiera No Corriente",
    cuentaDivisionaria: "2211 Préstamos Bancarios LP",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Obligaciones contractuales con instituciones bancarias para financiar inversiones de capital con vencimiento contractual superior a 12 meses desde la fecha del balance.",
    seCarga: [
      "Por la reclasificación anual de las cuotas que vencerán en los próximos 12 meses a la cuenta de Pasivo Corriente (21311)."
    ],
    seAcredita: [
      "Por los desembolsos de créditos hipotecarios o prendarios recibidos en bancos."
    ],
    notaNica: "Los intereses pactados con entidades supervisadas por la SIBOIF son deducibles del IR en el periodo en que se devengan (Art. 39 LCT)."
  },
  {
    codigo: "22211",
    nombre: "Provisión de Indemnización por Antigüedad (Art. 45 CT)",
    grupo: "2. Pasivos",
    subgrupo: "22. Pasivo No Corriente",
    cuentaMayor: "222 Provisiones Laborales No Corrientes",
    cuentaDivisionaria: "2221 Indemnización por Retiro",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Pasivo laboral acumulado por indemnización por terminación de contrato por tiempo indeterminado conforme a la escala del Art. 45 del Código del Trabajo (1 mes por cada uno de los primeros 3 años + 20 días por año a partir del cuarto, con tope de 5 meses de salario).",
    seCarga: [
      "Por el pago efectivo de la indemnización al trabajador al momento de su despido sin justa causa o renuncia con acuerdo."
    ],
    seAcredita: [
      "Por la provisión mensual contable reconocida bajo NIIF para PYMES (Sección 28)."
    ],
    notaNica: "Tratamiento Fiscal (Art. 39 LCT): Esta provisión contable NO es deducible del IR en el año en que se crea, sino hasta el año en que se paga efectivamente al colaborador. Genera una Diferencia Temporaria Deducible y un Activo por Impuesto Diferido (NIC 12 / Sec. 29)."
  },
  {
    codigo: "22311",
    nombre: "Pasivos por Arrendamiento Financiero Largo Plazo (NIIF 16)",
    grupo: "2. Pasivos",
    subgrupo: "22. Pasivo No Corriente",
    cuentaMayor: "223 Pasivos por Arrendamiento",
    cuentaDivisionaria: "2231 Arrendamientos LP",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Porción de los pagos futuros de arrendamiento que vence después de 12 meses, descontados a la tasa de interés implícita del contrato de arrendamiento (NIIF 16 / Sec. 20).",
    seCarga: [
      "Por la reclasificación anual de las cuotas corrientes que vencen en los siguientes 12 meses."
    ],
    seAcredita: [
      "Por el reconocimiento inicial del contrato de arrendamiento capitalizable a largo plazo."
    ],
    notaNica: "Armoniza con el Activo por Derecho de Uso (12311) en el balance general."
  },

  // =========================================================================
  // 3. PATRIMONIO NETO (Naturaleza Acreedora)
  // =========================================================================
  {
    codigo: "31111",
    nombre: "Capital Social Suscrito y Pagado",
    grupo: "3. Patrimonio",
    subgrupo: "31. Patrimonio Institucional",
    cuentaMayor: "311 Capital Social",
    cuentaDivisionaria: "3111 Capital Aportado",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Aporte en dinero o bienes realizado por los socios fundadores debidamente formalizado en escritura pública de constitución inscrita en el Registro Público Mercantil de Nicaragua (Código de Comercio).",
    seCarga: [
      "Por reducciones de capital social aprobadas por asamblea extraordinaria de accionistas.",
      "Por liquidación y devolución del haber social a los accionistas al disolverse la sociedad."
    ],
    seAcredita: [
      "Por las aportaciones de capital pagadas por los socios al constituir la empresa o en aumentos de capital social."
    ],
    notaNica: "El Art. 121 del Código de Comercio de Nicaragua exige escritura pública y registro mercantil obligatorio para que el capital social surta efectos jurídicos frente a terceros."
  },
  {
    codigo: "31211",
    nombre: "Reserva Legal (5% hasta el 10% del Capital)",
    grupo: "3. Patrimonio",
    subgrupo: "31. Patrimonio Institucional",
    cuentaMayor: "312 Reservas Patrimoniales",
    cuentaDivisionaria: "3121 Reserva Legal Mercantil",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Fondo de previsión obligatorio exigido por el Art. 247 del Código de Comercio para absorber pérdidas futuras sin descapitalizar la sociedad.",
    seCarga: [
      "Únicamente para absorber pérdidas netas acumuladas cuando las utilidades retenidas no sean suficientes."
    ],
    seAcredita: [
      "Por la segregación anual obligatoria del 5% de las utilidades líquidas netas del ejercicio hasta que el fondo alcance al menos el 10% del capital social suscrito."
    ],
    notaNica: "Es un mandato imperativo del Código de Comercio de Nicaragua. La reserva legal no puede repartirse como dividendo en efectivo entre los socios."
  },
  {
    codigo: "31311",
    nombre: "Resultados Acumulados (Utilidades Retenidas / Pérdidas)",
    grupo: "3. Patrimonio",
    subgrupo: "31. Patrimonio Institucional",
    cuentaMayor: "313 Resultados Acumulados",
    cuentaDivisionaria: "3131 Utilidades Retenidas",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Ganancias netas acumuladas de periodos fiscales anteriores que la asamblea general de accionistas decidió reinvertir en la empresa o mantener pendientes de distribución.",
    seCarga: [
      "Por la distribución y pago de dividendos a socios (sujetos a la retención definitiva del 15% de rentas de capital según Art. 89 LCT).",
      "Por absorción de pérdidas netas de ejercicios anteriores.",
      "Por capitalización de utilidades mediante emisión de nuevas acciones."
    ],
    seAcredita: [
      "Por el traslado de las utilidades netas del ejercicio al cierre del periodo tras aprobarse los balances anuales."
    ],
    notaNica: "La distribución de dividendos en Nicaragua causa retención definitiva del 15% del IR sobre Rentas de Capital (Art. 89 Ley 822) que la sociedad debe retener y enterar a la DGI."
  },
  {
    codigo: "31411",
    nombre: "Resultado del Ejercicio Corriente",
    grupo: "3. Patrimonio",
    subgrupo: "31. Patrimonio Institucional",
    cuentaMayor: "314 Resultado del Período",
    cuentaDivisionaria: "3141 Utilidad o Pérdida del Año",
    naturaleza: "Acreedora",
    clasificacion: "Patrimonial / Balance",
    definicion: "Saldo neto de ganancias o pérdidas generado por la empresa en el ejercicio anual que corre del 01 de enero al 31 de diciembre tras deducir costos, gastos e IR.",
    seCarga: [
      "Por la pérdida neta del periodo liquidada en el cierre contable.",
      "Al inicio del siguiente periodo al trasladarse el saldo a Resultados Acumulados (31311)."
    ],
    seAcredita: [
      "Por la ganancia neta líquida del periodo transferida desde la cuenta liquidadora Pérdidas y Ganancias."
    ],
    notaNica: "Vínculo directo entre el Estado de Resultados y el Estado de Situación Financiera al cierre del ejercicio anual."
  },

  // =========================================================================
  // 4. INGRESOS (Naturaleza Acreedora)
  // =========================================================================
  {
    codigo: "41111",
    nombre: "Venta de Mercaderías Gravadas con IVA 15%",
    grupo: "4. Ingresos",
    subgrupo: "41. Ingresos Operacionales",
    cuentaMayor: "411 Ventas Netas",
    cuentaDivisionaria: "4111 Ventas Comerciales",
    naturaleza: "Acreedora",
    clasificacion: "De Resultados",
    definicion: "Ingresos obtenidos por ventas locales de bienes y productos sujetos a la alícuota general del 15% del Impuesto al Valor Agregado (NIIF 15 / Sec. 23 NIIF).",
    seCarga: [
      "Al cierre del ejercicio (31 de diciembre) para cancelar su saldo contra Pérdidas y Ganancias.",
      "Por devoluciones y descuentos concedidos sobre ventas si se llevan en cuentas complementarias."
    ],
    seAcredita: [
      "Por el importe neto de las ventas gravadas facturadas a clientes sin incluir el IVA 15%."
    ],
    notaNica: "Constituye la base imponible del 1% del Pago Mínimo Definitivo (PMD) ante la DGI y del 1% del Impuesto Municipal sobre Ingresos (IMI) ante la Alcaldía."
  },
  {
    codigo: "41112",
    nombre: "Venta de Mercaderías y Bienes Exentos de IVA",
    grupo: "4. Ingresos",
    subgrupo: "41. Ingresos Operacionales",
    cuentaMayor: "411 Ventas Netas",
    cuentaDivisionaria: "4111 Ventas Comerciales",
    naturaleza: "Acreedora",
    clasificacion: "De Resultados",
    definicion: "Ingresos devengados por venta de artículos de la canasta básica exentos de IVA por ley (arroz, frijoles, azúcar, leche líquida, medicinas, libros escolares) según los Arts. 109 y 127 de la Ley 822.",
    seCarga: [
      "Al 31 de diciembre contra Pérdidas y Ganancias."
    ],
    seAcredita: [
      "Por la facturación de bienes exentos a consumidores finales o distribuidores."
    ],
    notaNica: "No se traslada IVA 15% al cliente. La empresa debe llevar control separado de ventas gravadas y exentas para calcular la prorrata de crédito fiscal del IVA si incurre en compras mixtas."
  },
  {
    codigo: "41211",
    nombre: "Ganancia por Diferencial Cambiario BCN y Rendimientos",
    grupo: "4. Ingresos",
    subgrupo: "41. Ingresos Operacionales",
    cuentaMayor: "412 Ingresos Financieros y Otros",
    cuentaDivisionaria: "4121 Rendimientos Financieros",
    naturaleza: "Acreedora",
    clasificacion: "De Resultados",
    definicion: "Ingresos financieros por intereses ganados en depósitos a plazo bancarios y utilidad cambiaria devengada al reexpresar activos monetarios en moneda extranjera al tipo de cambio oficial del BCN.",
    seCarga: [
      "Al cierre fiscal contra Pérdidas y Ganancias."
    ],
    seAcredita: [
      "Por los intereses acreditados en cuentas de bancos.",
      "Por la ganancia cambiaria neta al cierre de cada mes."
    ],
    notaNica: "Bajo NIIF 18 (§60), estos ingresos se clasifican en la 'Categoría de Inversión' separada de la categoría de Operación."
  },

  // =========================================================================
  // 5. COSTOS (Naturaleza Deudora)
  // =========================================================================
  {
    codigo: "51111",
    nombre: "Costo de Ventas de Mercaderías",
    grupo: "5. Costos",
    subgrupo: "51. Costos de Venta y Producción",
    cuentaMayor: "511 Costo de Ventas",
    cuentaDivisionaria: "5111 Costo Mercaderías Vendidas",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Costo histórico de adquisición de las mercaderías vendidas a clientes reconocido simultáneamente con el ingreso por venta (fórmula: Inventario Inicial + Compras Netas - Inventario Final).",
    seCarga: [
      "Por el costo de adquisición de las mercaderías retiradas de almacén para entrega a clientes."
    ],
    seAcredita: [
      "Por devoluciones de productos de clientes reincorporados al almacén al costo original.",
      "Al 31 de diciembre por el asiento de cierre contra Pérdidas y Ganancias."
    ],
    notaNica: "El Art. 48 de la Ley 822 establece que el costo de ventas debe determinarse de forma comprobable en libros contables mediante PEPS o Promedio Ponderado para ser aceptado fiscalmente."
  },
  {
    codigo: "51121",
    nombre: "Variación en Precio de Materiales Directos",
    grupo: "5. Costos",
    subgrupo: "51. Costos de Venta y Producción",
    cuentaMayor: "511 Costo de Ventas",
    cuentaDivisionaria: "5112 Variaciones Estándar",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Diferencia entre el precio real pagado por las materias primas y el costo estándar presupuestado: (Precio Real - Precio Estándar) × Cantidad Real Comprada.",
    seCarga: [
      "Por variaciones desfavorables (se pagó más del costo estándar)."
    ],
    seAcredita: [
      "Por variaciones favorables (se pagó menos del costo estándar) o al cierre contra Costo de Ventas."
    ],
    notaNica: "Métrica estándar para control de compras y proveedores en plantas industriales."
  },
  {
    codigo: "51131",
    nombre: "Variación en Eficiencia de Materiales Directos",
    grupo: "5. Costos",
    subgrupo: "51. Costos de Venta y Producción",
    cuentaMayor: "511 Costo de Ventas",
    cuentaDivisionaria: "5113 Variaciones Estándar",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Diferencia entre la cantidad real de materia prima consumida en producción y la cantidad estándar permitida valuada al costo estándar: (Cantidad Real - Cantidad Estándar) × Costo Estándar.",
    seCarga: [
      "Por variaciones desfavorables por desperdicio de materia prima en planta."
    ],
    seAcredita: [
      "Por variaciones favorables por optimización de insumos o al cierre del ciclo fabril."
    ],
    notaNica: "Permite a la gerencia industrial detectar mermas anormales y fugas de materiales."
  },
  {
    codigo: "51211",
    nombre: "Costo de Mano de Obra Directa (MOD Fabril)",
    grupo: "5. Costos",
    subgrupo: "51. Costos de Venta y Producción",
    cuentaMayor: "512 Costos de Conversión",
    cuentaDivisionaria: "5121 Mano de Obra Directa",
    naturaleza: "Deudora",
    clasificacion: "De Resultados / Costos",
    definicion: "Salarios y beneficios devengados por operarios que transforman directamente la materia prima en producto terminado en plantas de producción.",
    seCarga: [
      "Por la nómina devengada por operarios fabriles + INSS patronal (21.5%/22.5%) + INATEC (2%) + provisiones de ley."
    ],
    seAcredita: [
      "Al transferirse al costo del inventario de productos en proceso o producto terminado."
    ],
    notaNica: "Debe incluir todas las cargas sociales obligatorias de la legislación laboral nicaragüense."
  },
  {
    codigo: "51311",
    nombre: "Costos Indirectos de Fabricación (CIF)",
    grupo: "5. Costos",
    subgrupo: "51. Costos de Venta y Producción",
    cuentaMayor: "513 Costos Indirectos",
    cuentaDivisionaria: "5131 CIF Aplicados",
    naturaleza: "Deudora",
    clasificacion: "De Resultados / Costos",
    definicion: "Costos de fábrica que no se rastrean directamente a una unidad de producto: energía eléctrica de planta, supervisión fabril, depreciación de maquinaria y materiales indirectos.",
    seCarga: [
      "Por los consumos reales o aplicados de suministros y servicios fabriles."
    ],
    seAcredita: [
      "Por la absorción de los CIF hacia el inventario en proceso o terminado."
    ],
    notaNica: "Bajo la NIC 2 y Sección 13 de NIIF PYMES, los CIF fijos deben asignarse basándose en la capacidad normal de trabajo de los medios de producción."
  },

  // =========================================================================
  // 6. GASTOS DE OPERACIÓN (Naturaleza Deudora)
  // =========================================================================
  {
    codigo: "61111",
    nombre: "Sueldos y Salarios de Administración",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Remuneraciones y Personal",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Remuneraciones ordinarias y extraordinarias devengadas por el personal de dirección ejecutiva, contabilidad, recursos humanos y recepción.",
    seCarga: [
      "Por la nómina devengada mensual del personal administrativo."
    ],
    seAcredita: [
      "Al 31 de diciembre por el asiento de cierre de ejercicio contra Pérdidas y Ganancias."
    ],
    notaNica: "Para ser deducible del IR (Art. 39 LCT), los sueldos deben estar reportados formalmente en las planillas de cotización del INSS."
  },
  {
    codigo: "61112",
    nombre: "Cargas Sociales y Prestaciones de Administración",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Remuneraciones y Personal",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto patronal por INSS patronal (21.5% o 22.5%), INATEC (2%), provisión de vacaciones (8.33%) y aguinaldo (8.33%) del personal administrativo.",
    seCarga: [
      "Por el devengo mensual de las obligaciones laborales y aportes de seguridad social."
    ],
    seAcredita: [
      "Al cierre de cuentas nominales contra Pérdidas y Ganancias."
    ],
    notaNica: "Deducibles del IR según Art. 39 num. 3 LCT por ser cargas patronales obligatorias de leyes sociales nicaragüenses."
  },
  {
    codigo: "61113",
    nombre: "Papelería, Útiles de Oficina y Enseres",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Consumo de papelería membretada, tóner de impresoras, carpetas, útiles de oficina y artículos de limpieza para las oficinas centrales.",
    seCarga: [
      "Por la adquisición y consumo de suministros con factura timbrada con RUC."
    ],
    seAcredita: [
      "Al 31 de diciembre contra Pérdidas y Ganancias."
    ],
    notaNica: "Debe estar soportado con facturas timbradas por la DGI para respaldar el gasto deducible."
  },
  {
    codigo: "61114",
    nombre: "Depreciación del Ejercicio (Oficinas y Administración)",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Depreciaciones y Amortizaciones",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto periódico por el desgaste, uso y obsolescencia de los edificios administrativos, mobiliario y equipos de oficina.",
    seCarga: [
      "Por la cuota mensual de depreciación calculada sistemáticamente."
    ],
    seAcredita: [
      "Al 31 de diciembre contra Pérdidas y Ganancias."
    ],
    notaNica: "Su contrapartida contable es la cuenta complementaria de activo Depreciación Acumulada de PPE (12191)."
  },
  {
    codigo: "61115",
    nombre: "Servicios Básicos y Alquileres de Oficinas",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Servicios y Arrendamientos",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Pago de energía eléctrica (Disnorte-Dissur), agua potable (ENACAL), telefonía e internet (Claro/Tigo) y arrendamiento de oficinas administrativas.",
    seCarga: [
      "Por los recibos oficiales y facturas devengadas en el mes."
    ],
    seAcredita: [
      "Al cierre anual contra Pérdidas y Ganancias."
    ],
    notaNica: "En alquileres comerciales a personas naturales, la empresa debe retener el 12% o 15% definitivo del IR por Rentas de Capital Inmobiliario (Art. 87 LCT)."
  },
  {
    codigo: "61211",
    nombre: "Sueldos y Comisiones de Venta",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "612 Gastos de Ventas",
    cuentaDivisionaria: "6121 Personal Comercial",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Salarios base, viáticos comerciales y comisiones devengadas por la fuerza de ventas y personal de despacho de mercadería.",
    seCarga: [
      "Por las planillas mensuales de comisiones y sueldos del equipo de ventas."
    ],
    seAcredita: [
      "Al 31 de diciembre contra Pérdidas y Ganancias."
    ],
    notaNica: "Las comisiones son salario ordinario según el Art. 85 CT y cotizan obligatoriamente para INSS e indemnización laboral."
  },
  {
    codigo: "61212",
    nombre: "Publicidad, Propaganda y Fletes de Entrega",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "612 Gastos de Ventas",
    cuentaDivisionaria: "6121 Promoción y Distribución",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Campañas en medios digitales, radio, vallas publicitarias y costo de transporte y fletes terrestres para entrega de pedidos a clientes.",
    seCarga: [
      "Por las facturas de agencias de publicidad y cooperativas de transporte."
    ],
    seAcredita: [
      "Al 31 de diciembre contra Pérdidas y Ganancias."
    ],
    notaNica: "En servicios de transporte terrestre contratados, se retiene el 2% de IR en la fuente si el transportista no es retenedor propio (Art. 67 LCT)."
  },
  {
    codigo: "61311",
    nombre: "Intereses Bancarios y Pérdida Cambiaria",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "613 Gastos Financieros",
    cuentaDivisionaria: "6131 Costos Financieros",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Intereses sobre préstamos comerciales, comisiones bancarias por transferencias ACH/SIPAGO y pérdida neta originada por la fluctuación del córdoba frente al dólar en pasivos en moneda extranjera.",
    seCarga: [
      "Por los débitos bancarios por intereses y notas de ajuste cambiario mensual al tipo de cambio BCN."
    ],
    seAcredita: [
      "Al cierre de cuentas nominales contra Pérdidas y Ganancias."
    ],
    notaNica: "Bajo la NIIF 18 (§61), estos gastos forman la 'Categoría de Financiación'. El Art. 39 num. 1 LCT establece la regla de subcapitalización deducible hasta 3 veces el patrimonio contable."
  },
  {
    codigo: "61116",
    nombre: "Gasto por Garantías de Productos",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto por ajuste de provisión para garantías de productos basado en % histórico sobre ventas del período. Contrapartida de la cuenta 21911 Provisión por Garantías.",
    seCarga: [
      "Por el ajuste anual o mensual de la provisión para garantías (Débito 61116 / Haber 21911)."
    ],
    seAcredita: [
      "Por reversión de provisión excesiva al cierre del ejercicio."
    ],
    notaNica: "Art. 43 LCT: No es deducible hasta que se pague efectivamente el reclamo de garantía. Genera Activo por Impuesto Diferido."
  },
  {
    codigo: "61117",
    nombre: "Gasto por Litigios Laborales y Civiles",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto por reconocimiento de provisión para litigios probables (indemnizaciones Art. 45 CT, demandas civiles, fiscales). Contrapartida de la cuenta 21921 Provisión por Litigios.",
    seCarga: [
      "Por el reconocimiento inicial de la provisión al mejor estimado (Débito 61117 / Haber 21921)."
    ],
    seAcredita: [
      "Por reversión de excedente de provisión cuando el pago real es menor al estimado (crédito 41211)."
    ],
    notaNica: "Art. 43 LCT: No es deducible hasta el pago real de la sentencia o conciliación. Genera Activo por Impuesto Diferido (base × 30%)."
  },
  {
    codigo: "61118",
    nombre: "Gasto por Reestructuración",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto por reconocimiento de provisión para reestructuración al anunciar plan formal y detallado (cierre de planta, despidos masivos). Contrapartida de la cuenta 21931 Provisión por Reestructuración.",
    seCarga: [
      "Por el reconocimiento de la provisión al anunciar el plan de reestructuración (Débito 61118 / Haber 21931)."
    ],
    seAcredita: [
      "Por reversión de excedente cuando los pagos reales son menores al estimado."
    ],
    notaNica: "Art. 43 LCT: No es deducible hasta el pago real de indemnizaciones y costos de reestructuración. Genera Activo por Impuesto Diferido (base × 30%)."
  },
  {
    codigo: "61121",
    nombre: "Gastos de Investigación y Desarrollo (Fase Investigación)",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gastos de la fase de investigación de proyectos de desarrollo interno que NIC 38 (Sec. 18 NIIF) prohíbe capitalizar. Se reconocen como gasto del período en que se incurren (ej. estudios de factibilidad, prototipos, evaluación de tecnologías).",
    seCarga: [
      "Por los costos de la fase de investigación de proyectos de software o procesos internos."
    ],
    seAcredita: [
      "No se acredita normalmente; se cierra al resultado del ejercicio."
    ],
    notaNica: "NIC 38.54: Los gastos de investigación NUNCA se capitalizan. Solo la fase de desarrollo (si cumple 6 criterios) es capitalizable como activo intangible."
  },
  {
    codigo: "61119",
    nombre: "Amortización de Activos Intangibles",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto periódico por la amortización sistemática de activos intangibles de vida útil finita (software, licencias, patentes, desarrollos internos) según NIC 38 / Sec. 18 NIIF. Contrapartida: 12391 Amortización Acumulada de Intangibles [CR].",
    seCarga: [
      "Por la cuota mensual de amortización calculada por línea recta (costo / vida útil en meses)."
    ],
    seAcredita: [
      "No se acredita; su contrapartida es la cuenta de valoración 12391."
    ],
    notaNica: "La amortización contable y la fiscal (Ley 822 Art. 44) pueden diferir, generando impuesto diferido."
  },
  {
    codigo: "61120",
    nombre: "Gasto por Impuesto sobre la Renta Diferido",
    grupo: "6. Gastos",
    subgrupo: "61. Gastos de Operación",
    cuentaMayor: "611 Gastos de Administración",
    cuentaDivisionaria: "6111 Gastos Administrativos Generales",
    naturaleza: "Deudora",
    clasificacion: "De Resultados",
    definicion: "Gasto o ingreso por el reconocimiento de impuesto diferido derivado de diferencias temporarias entre la contabilidad NIIF y la fiscal Ley 822 (NIC 12 / Sec. 29 NIIF).",
    seCarga: [
      "Por la reversión de Activo Imp. Diferido cuando el gasto se hace deducible fiscalmente."
    ],
    seAcredita: [
      "Por el reconocimiento de Activo Imp. Diferido por provisiones no deducibles (Art. 43 LCT)."
    ],
    notaNica: "Tasa de IR en Nicaragua: 30% (Ley 822)."
  }
];

/**
 * Función utilitaria para filtrar el catálogo de 5 dígitos por término de búsqueda y grupo
 */
export function searchCatalogoCuentas(searchTerm = '', grupoFilter = 'Todos') {
  const term = searchTerm.toLowerCase().trim();
  return CATALOGO_CUENTAS.filter(cuenta => {
    const matchesTerm = !term ||
      cuenta.codigo.toLowerCase().includes(term) ||
      cuenta.nombre.toLowerCase().includes(term) ||
      cuenta.definicion.toLowerCase().includes(term) ||
      cuenta.cuentaMayor.toLowerCase().includes(term) ||
      (cuenta.cuentaDivisionaria && cuenta.cuentaDivisionaria.toLowerCase().includes(term));

    let matchesGrupo = true;
    if (grupoFilter === '1. Activos') matchesGrupo = cuenta.grupo.includes('Activos');
    else if (grupoFilter === '2. Pasivos') matchesGrupo = cuenta.grupo.includes('Pasivos');
    else if (grupoFilter === '3. Patrimonio') matchesGrupo = cuenta.grupo.includes('Patrimonio');
    else if (grupoFilter === '4-6. Resultados') matchesGrupo = cuenta.grupo.includes('Ingresos') || cuenta.grupo.includes('Costos') || cuenta.grupo.includes('Gastos');

    return matchesTerm && matchesGrupo;
  });
}
