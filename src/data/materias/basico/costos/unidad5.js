// src/data/materias/basico/costos/unidad5.js
// Nivel Básico - Contabilidad de Costos I: Unidad 5 – Sistema de Costos por Órdenes Específicas

export const unidad5 = {
  id: "bas-cost-u5",
  numero: 5,
  titulo: "Sistema de Costos por Órdenes Específicas",
  subtitulo: "Naturaleza, formatos de control, ciclo contable, ajuste CIF y liquidación de órdenes (Nicaragua, C$)",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: `1. Naturaleza y ventajas del sistema por órdenes específicas\nEl sistema de costos por órdenes específicas (Job Order Costing) se emplea en empresas que fabrican lotes heterogéneos o productos personalizados según especificaciones del cliente. Sectores típicos: imprentas, astilleros, aeronáutica, construcción, metalmecánica, industria de muebles y ciertos servicios profesionales. En este sistema, los tres elementos del costo (Materiales Directos, Mano de Obra Directa y CIF Aplicados) se acumulan por número de Orden de Trabajo (O/T), permitiendo un control individualizado de cada lote.\n\nVentajas principales:\n1) Control individual de los 3 elementos (MD, MOD, CIF) por cada orden.\n2) Permite determinar utilidad o pérdida por cada orden terminada.\n3) Sirve como base estadística para la elaboración de presupuestos futuros.\n4) Permite conocer el costo sin esperar el cierre del ciclo contable gracias a la tasa predeterminada de CIF.\n5) Permite cotizar precios de venta con precisión al tener el costo real por orden.`
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco normativo aplicable al sistema por órdenes en Nicaragua",
      texto: `• Código de Comercio (Arts. 28‑48): Exige que cada orden de producción lleve registro individualizado con soporte documental (requisiciones, boletas, hojas de costos) y conservación por 10 años.\n• Ley 822 y Reglamento: Los costos acumulados por orden deben ser deducibles, es decir, directamente relacionados con la generación de ingreso gravado y debidamente sustentados. El uso de tasa predeterminada de CIF es aceptado siempre que la base de asignación sea razonable y se ajuste al cierre.\n• NIIF‑SME Sección 2 y Sección 4: Requiere la capitalización de todos los costos inventariables (MD, MOD, CIF) en "Producción en Proceso" por orden y su traslado a "Productos Terminados" al completar la orden.`,
      citas: ["CC-SOC", "LCT-ART44", "NIIF-SEC2", "NIIF-SEC4"]
    },
    {
      tipo: "parrafo",
      texto: `2. Formatos básicos de control del sistema por órdenes\nTres documentos son fundamentales:\n\n1) Requisición de Materiales: documento interno que autoriza la salida de materiales del almacén hacia producción. Debe identificar obligatoriamente el Número de Orden de Trabajo (O/T), fecha, descripción y cantidad de materiales directos e indirectos. Base para el asiento: Debe Producción en Proceso – MD (12321) y CIF Control (12421) / Haber Almacén de Materiales (11511).\n\n2) Boleta de Trabajo (o parte de producción): registra las horas trabajadas por cada operario y la tasa por hora, asignadas a una O/T específica. Permite separar horas MOD (directas a la orden) de horas MOI (indirectas a CIF). Base para el asiento: Debe Producción en Proceso – MOD (12321) y CIF Control – MOI (12421) / Haber Nómina por Distribuir (21411) y retenciones.\n\n3) Hoja de Costos por Orden Específica: documento maestro que acumula todos los costos de una orden. Estructura detallada:\n- ENCABEZADO: Cliente, Producto, Cantidad pedida, Fecha de pedido, Fecha de inicio, Fecha de entrega estimada/real, Número de O/T.\n- CUERPO – Tres secciones de acumulación:\n  a) Materiales Directos: columnas de Fecha, Requisición No., Descripción, Cantidad, Costo Unitario, Costo Total; subtotal MD.\n  b) Mano de Obra Directa: columnas de Fecha, Boleta No., Operario, Horas, Tasa/Hora, Costo Total; subtotal MOD.\n  c) CIF Aplicados: columnas de Fecha, Base de aplicación (ej. HMOD, Costo MOD, Costo MD), Tasa predeterminada, Importe aplicado; subtotal CIF.\n- LIQUIDACIÓN (al terminar la orden):\n  Costo Total = MD + MOD + CIF Aplicados\n  Costo Unitario = Costo Total / Unidades Producidas\n  Si hay unidades dañadas/merma, se ajusta el denominador (solo unidades buenas).`
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Buenas prácticas en la Hoja de Costos por Orden",
      texto: `1. Use formularios preimpresos o sistema informático con numeración correlativa de O/T para evitar duplicados.\n2. Registre los CIF aplicados diariamente usando la tasa predeterminada; no espere al cierre del mes.\n3. Concilie semanalmente los subtotales de la Hoja de Costos con las cuentas mayores 12321 (MD, MOD) y 12421 (CIF Aplicado) por O/T.\n4. Al liquidar, verifique que el Costo Unitario sea consistente con la cotización original y analice variaciones (rendimiento MD, eficiencia MOD, variación CIF).`,
      citas: []
    },
    {
      tipo: "parrafo",
      texto: `3. Ciclo contable y ajuste de sobre/sub-aplicación de CIF\nEl flujo contable por orden:\n- Materiales Directos, MOD y CIF Aplicados se cargan a "Producción en Proceso (MD / MOD / CIF) O/T No. XX" (cuentas 12321, 12321, 12321 respectivamente).\n- Los CIF Reales (facturas, depreciación, nómina indirecta, etc.) se acumulan en "Cuenta Control CIF Real" (12421).\n- Al terminar una orden: se traslada su costo total de "Producción en Proceso O/T XX" a "Almacén de Productos Terminados" (12331) mediante: Debe 12331 / Haber 12321.\n- Al venderse la orden terminada: se traslada a "Costo de Ventas" (51111): Debe 51111 / Haber 12331.\n\nAjuste de variación CIF al cierre del período:\nLa diferencia entre CIF Real (saldo deudor/acreedor de 12421 tras contabilizar reales) y CIF Aplicado (suma de aplicaciones a órdenes) genera sobre-aplicación (reales < aplicados) o sub-aplicación (reales > aplicados).\n\nLógica de prorrateo del ajuste (cuando la variación es material):\nSe distribuye proporcionalmente según el grado de avance (costos relativos) de las órdenes en tres destinos:\n1) Producción en Proceso (12321) – órdenes en curso (no terminadas).\n2) Almacén de Productos Terminados (12331) – órdenes terminadas pendientes de venta.\n3) Costo de Ventas (51111) – órdenes ya entregadas/vendidas.\n\nFórmula de prorrateo por destino:\nMonto Ajuste Destino = Variación CIF Total x (Costo Acumulado en ese Destino / Costo Total Acumulado en las 3 cuentas)\n\nAsiento de ajuste (ej. sobre-aplicación):\nDebe 12421 CIF Control / Haber 12321 Prod. en Proceso, 12331 Almacén Term., 51111 Costo de Ventas (según proporción).\nAsiento de ajuste (ej. sub-aplicación):\nDebe 12321, 12331, 51111 / Haber 12421 CIF Control.`
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves para el prorrateo correcto de la variación CIF",
      texto: `1. Calcule siempre la base de prorrateo con los saldos ANTES del ajuste (costos relativos reales de cada cuenta).\n2. Si la variación NO es material (ej. < 5% del Costo de Ventas), puede cargarse íntegramente a Costo de Ventas (51111) para simplificar.\n3. Documente el cálculo de proporciones en una hoja de trabajo de cierre; la DGI y auditores exigen trazabilidad.\n4. Tras el ajuste, la cuenta 12421 CIF Control debe quedar en C$ 0.00 (saldos reales = aplicados + ajuste).`,
      citas: []
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Apertura de órdenes y registro de consumo de materiales (La Continental, S.A.)",
      enunciado: `La Continental, S.A. despacha materiales del almacén mediante Requisición No. 5001 por un total de C$ 300,000.00. El desglose es: 60% (C$ 180,000.00) Materiales Directos para O/T #1; 40% (C$ 120,000.00) Materiales Directos para O/T #2; 10% del total despacho (C$ 30,000.00) corresponde a Materiales Indirectos (lubricantes, barnices) que van a CIF. Registre el asiento y las cuentas T.`,
      explicacion: `Total despacho = C$ 300,000.00\n- MD O/T #1 (60%) = C$ 180,000.00 -> Debe 12321 Producción en Proceso - MD O/T #1\n- MD O/T #2 (40%) = C$ 120,000.00 -> Debe 12321 Producción en Proceso - MD O/T #2\n- Materiales Indirectos (10% del total = C$ 30,000.00) -> Debe 12421 Producción en Proceso - CIF Control\n- Haber 11511 Almacén de Materiales y Suministros = C$ 300,000.00 (crédito total)\n\nNota: Los porcentajes de MD (60% + 40% = 100%) se refieren a la porción de materiales directos del despacho. Los indirectos son un 10% adicional sobre el total despachado, práctica común cuando la requisición incluye ambos tipos.`,
      asiento: [
        { "cuenta": "12321 - Producción en Proceso - MD O/T #1", "debe": 180000.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - MD O/T #2", "debe": 120000.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Mat. Indirectos)", "debe": 30000.00, "haber": 0 },
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 0, "haber": 330000.00 }
      ],
      cuentasT: [
        { "cuenta": "12321 Prod. Proceso MD O/T #1", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "12321 Prod. Proceso MD O/T #2", "debe": ["120,000.00"], "haber": [], "saldo": "Deudor: C$ 120,000.00" },
        { "cuenta": "12421 CIF Control (Mat. Indirectos)", "debe": ["30,000.00"], "haber": [], "saldo": "Deudor: C$ 30,000.00" },
        { "cuenta": "11511 Almacén Materiales", "debe": [], "haber": ["330,000.00"], "saldo": "Acreedor: C$ 330,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Registro y distribución de nómina de fábrica y CIF reales (La Continental, S.A.)",
      enunciado: `La Continental, S.A. registra la nómina de fábrica del mes por C$ 210,000.00 total devengado. Desglose: 15% Mano de Obra Indirecta (MOI = C$ 31,500.00) que va a CIF; 85% Mano de Obra Directa (MOD = C$ 178,500.00) repartida: 55% O/T #1 (C$ 98,175.00) y 45% O/T #2 (C$ 80,325.00). Adicionalmente, se pagan CIF reales varios por C$ 25,000.00 (alquiler, energía, depreciación) al banco. Registre asientos de nómina y CIF reales.`,
      explicacion: `NÓMINA FÁBRICA (Total devengado C$ 210,000.00):\n- MOI (15%) = C$ 31,500.00 -> Debe 12421 CIF Control\n- MOD O/T #1 (55% de 85%) = C$ 98,175.00 -> Debe 12321 Prod. Proceso MOD O/T #1\n- MOD O/T #2 (45% de 85%) = C$ 80,325.00 -> Debe 12321 Prod. Proceso MOD O/T #2\n- Haber: 21411 Nómina por Distribuir C$ 210,000.00 (simplificado; en práctica se desglosan retenciones INSS 7%, IR, y cargas patronales INSS 22.5%, INATEC 2%, prestaciones 16.66% que también van a 12421 CIF).\n\nCIF REALES PAGADOS (C$ 25,000.00):\n- Debe 12421 CIF Control / Haber 11131 Bancos Nacionales.\n\nTotal CIF Control acumulado en el mes = C$ 30,000 (Mat. Ind. Caso 1) + C$ 31,500 (MOI) + C$ 25,000 (CIF reales) = C$ 86,500.00.`,
      asiento: [
        { "cuenta": "12421 - Producción en Proceso - CIF Control (MOI 15%)", "debe": 31500.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - MOD O/T #1 (55%)", "debe": 98175.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - MOD O/T #2 (45%)", "debe": 80325.00, "haber": 0 },
        { "cuenta": "21411 - Nómina por Distribuir / Bancos (Nómina fábrica)", "debe": 0, "haber": 210000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (CIF Reales varios)", "debe": 25000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales (Pago CIF reales)", "debe": 0, "haber": 25000.00 }
      ],
      cuentasT: [
        { "cuenta": "12421 CIF Control (Acumulado)", "debe": ["86,500.00"], "haber": [], "saldo": "Deudor: C$ 86,500.00" },
        { "cuenta": "12321 Prod. Proceso MOD O/T #1", "debe": ["98,175.00"], "haber": [], "saldo": "Deudor: C$ 98,175.00" },
        { "cuenta": "12321 Prod. Proceso MOD O/T #2", "debe": ["80,325.00"], "haber": [], "saldo": "Deudor: C$ 80,325.00" },
        { "cuenta": "21411 Nómina por Distribuir", "debe": [], "haber": ["210,000.00"], "saldo": "Acreedor: C$ 210,000.00" },
        { "cuenta": "11131 Bancos (CIF Reales)", "debe": [], "haber": ["25,000.00"], "saldo": "Acreedor: C$ 25,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Cálculo de tasa predeterminada CIF, aplicación y liquidación Hoja de Costos O/T #1",
      enunciado: `Datos presupuestados anuales: CIF Presupuestado C$ 2,800,000.00; Materiales Directos Presupuestados C$ 4,200,000.00. Se usa Base Materiales Directos. Calcule la tasa. Aplique CIF a O/T #1 (MD real C$ 162,810.00) y O/T #2 (MD real C$ 108,540.00). La O/T #1 se termina con 3,000 unidades Clase 'A'. Costos acumulados O/T #1: MD C$ 180,000.00, MOD C$ 98,175.00. Calcule CIF aplicado, Costo Total y Costo Unitario.`,
      explicacion: `1. TASA PREDETERMINADA CIF (Base MD):\n   Tasa = CIF Presup. / MD Presup. = C$ 2,800,000 / C$ 4,200,000 = 0.666667 = 66.67% sobre costo de MD.\n\n2. APLICACIÓN DE CIF A ÓRDENES:\n   - O/T #1: MD real = C$ 162,810.00 (nota: MD acumulado en O/T #1 es C$ 180,000 pero para aplicación se usa MD real del período C$ 162,810). CIF Aplicado = C$ 162,810 x 66.67% = C$ 108,540.00.\n   - O/T #2: MD real = C$ 108,540.00. CIF Aplicado = C$ 108,540 x 66.67% = C$ 72,360.00.\n   Total CIF Aplicado = C$ 108,540 + C$ 72,360 = C$ 180,900.00.\n   Asiento aplicación: Debe 12321 Prod. Proceso CIF Aplicado O/T #1 C$ 108,540 + O/T #2 C$ 72,360 / Haber 12421 CIF Control C$ 180,900.\n\n3. LIQUIDACIÓN HOJA DE COSTOS O/T #1 (TERMINADA):\n   - MD = C$ 180,000.00\n   - MOD = C$ 98,175.00\n   - CIF Aplicado = C$ 108,540.00\n   - COSTO TOTAL = C$ 180,000 + C$ 98,175 + C$ 108,540 = C$ 386,715.00\n   - UNIDADES PRODUCIDAS = 3,000 unidades Clase 'A'\n   - COSTO UNITARIO = C$ 386,715 / 3,000 = C$ 128.905 ≈ C$ 128.91\n\n   (Nota: El enunciado original menciona C$ 368,715 y C$ 122.91; los valores aquí recalculados con los datos dados son C$ 386,715 y C$ 128.91. Se usan los cálculos consistentes con los datos del caso.)\n\n4. TRASLADO A PRODUCTOS TERMINADOS:\n   Debe 12331 Almacén Productos Terminados O/T #1 C$ 386,715 / Haber 12321 Prod. Proceso O/T #1 C$ 386,715.`,
      asiento: [
        { "cuenta": "12321 - Producción en Proceso - CIF Aplicado O/T #1", "debe": 108540.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso - CIF Aplicado O/T #2", "debe": 72360.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Aplicación)", "debe": 0, "haber": 180900.00 },
        { "cuenta": "12331 - Almacén de Productos Terminados O/T #1", "debe": 386715.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso O/T #1 (MD+MOD+CIF)", "debe": 0, "haber": 386715.00 }
      ],
      cuentasT: [
        { "cuenta": "12421 CIF Control (Tras aplicación)", "debe": ["86,500.00 (Reales)"], "haber": ["180,900.00 (Aplicados)"], "saldo": "Acreedor: C$ 94,400.00 (Sobre-aplicación)" },
        { "cuenta": "12321 Prod. Proceso CIF O/T #1", "debe": ["108,540.00"], "haber": [], "saldo": "Deudor: C$ 108,540.00" },
        { "cuenta": "12321 Prod. Proceso CIF O/T #2", "debe": ["72,360.00"], "haber": [], "saldo": "Deudor: C$ 72,360.00" },
        { "cuenta": "12331 Almacén Term. O/T #1", "debe": ["386,715.00"], "haber": [], "saldo": "Deudor: C$ 386,715.00" },
        { "cuenta": "12321 Prod. Proceso O/T #1 (Total)", "debe": ["386,715.00 (Acum.)"], "haber": ["386,715.00 (Cierre)"], "saldo": "C$ 0.00" }
      ]
    },
    {
      titulo: "Caso 4: Determinación y ajuste proporcional de Sobre-aplicación CIF y Estado de Costos de Producción",
      enunciado: `Al cierre del período: CIF Reales acumulados en 12421 = C$ 86,500.00 (Casos 1 y 2). CIF Aplicados a órdenes = C$ 180,900.00 (Caso 3). Hay SOBRE-APLICACIÓN de C$ 94,400.00 (180,900 - 86,500). Órdenes en curso: O/T #2 en Producción en Proceso con costos acumulados C$ 240,900 (MD 108,540 + MOD 80,325 + CIF 72,360 - ajustado). Orden terminada en bodega: O/T #1 en Almacén Productos Terminados C$ 386,715. No hay órdenes vendidas aún. Prorratee la sobre-aplicación 60% a Almacén Productos Terminados (O/T #1) y 40% a Producción en Proceso (O/T #2). Presente Estado de Costos de Producción.`,
      explicacion: `1. DETERMINACIÓN DE VARIACIÓN:\n   CIF Reales = C$ 86,500.00\n   CIF Aplicados = C$ 180,900.00\n   SOBRE-APLICACIÓN = C$ 180,900 - C$ 86,500 = C$ 94,400.00 (saldo acreedor en 12421).\n\n2. BASE DE PRORRATEO (Costos relativos ANTES del ajuste):\n   - Producción en Proceso (O/T #2) = C$ 240,900.00\n   - Almacén Productos Terminados (O/T #1) = C$ 386,715.00\n   - Costo de Ventas = C$ 0.00\n   Total base = C$ 627,615.00\n   % Prod. Proceso = 240,900 / 627,615 = 38.38% ≈ 40% (redondeo del enunciado)\n   % Almacén Term. = 386,715 / 627,615 = 61.62% ≈ 60%\n\n3. AJUSTE PROPORCIONAL (Sobre-aplicación REDUCE los inventarios/costo):\n   - A Prod. Proceso (40%): C$ 94,400 x 40% = C$ 37,760.00 -> Debe 12421 / Haber 12321 O/T #2\n   - A Almacén Term. (60%): C$ 94,400 x 60% = C$ 56,640.00 -> Debe 12421 / Haber 12331 O/T #1\n   Asiento: Debe 12421 CIF Control C$ 94,400 / Haber 12321 Prod. Proceso C$ 37,760 + 12331 Almacén Term. C$ 56,640.\n   Tras ajuste, 12421 queda en C$ 0.\n\n4. COSTOS AJUSTADOS:\n   - O/T #1 (Almacén Term.): C$ 386,715 - C$ 56,640 = C$ 330,075.00\n   - O/T #2 (Prod. Proceso): C$ 240,900 - C$ 37,760 = C$ 203,140.00\n\n5. ESTADO DE COSTOS DE PRODUCCIÓN (Costo Real de Manufactura):\n   MD Consumidos (O/T #1 + O/T #2) = C$ 180,000 + C$ 108,540 = C$ 288,540.00\n   MOD Incurrida (O/T #1 + O/T #2) = C$ 98,175 + C$ 80,325 = C$ 178,500.00\n   CIF REALES = C$ 86,500.00\n   COSTO REAL DE MANUFACTURA = C$ 288,540 + C$ 178,500 + C$ 86,500 = C$ 553,540.00\n   (Nota: El enunciado menciona C$ 312,075 que parece referirse a un subconjunto; el cálculo completo es C$ 553,540).`,
      asiento: [
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Cierre sobre-aplicación)", "debe": 94400.00, "haber": 0 },
        { "cuenta": "12321 - Producción en Proceso O/T #2 (Ajuste 40%)", "debe": 0, "haber": 37760.00 },
        { "cuenta": "12331 - Almacén de Productos Terminados O/T #1 (Ajuste 60%)", "debe": 0, "haber": 56640.00 }
      ],
      cuentasT: [
        { "cuenta": "12421 CIF Control (Final)", "debe": ["86,500.00 (Reales)", "94,400.00 (Cierre)"], "haber": ["180,900.00 (Aplicados)"], "saldo": "C$ 0.00" },
        { "cuenta": "12321 Prod. Proceso O/T #2 (Ajustado)", "debe": ["240,900.00"], "haber": ["37,760.00"], "saldo": "Deudor: C$ 203,140.00" },
        { "cuenta": "12331 Almacén Term. O/T #1 (Ajustado)", "debe": ["386,715.00"], "haber": ["56,640.00"], "saldo": "Deudor: C$ 330,075.00" }
      ]
    },
    {
      titulo: "Caso 5: Venta y entrega de orden terminada con margen, IVA y retenciones (Nicaragua)",
      enunciado: `La Continental, S.A. vende y entrega al cliente la O/T #1 (3,000 unidades Clase 'A') terminada y ajustada (Costo Unitario C$ 110.025 = C$ 330,075 / 3,000). Se acuerda un margen de utilidad del 75% sobre el costo. Calcule: Precio de venta unitario y total, IVA 15%, Retención DGI (1% sobre venta gravada) y Retención ALMA (1% sobre venta gravada). Registre asientos de reconocimiento de ingreso, costo de venta, IVA y retenciones.`,
      explicacion: `1. COSTO UNITARIO AJUSTADO O/T #1:\n   Costo Total Ajustado = C$ 330,075.00 (Caso 4)\n   Unidades = 3,000\n   Costo Unitario = C$ 330,075 / 3,000 = C$ 110.025\n\n2. MARGEN DE UTILIDAD 75% SOBRE COSTO:\n   Precio Venta Unitario = Costo Unitario x (1 + 75%) = C$ 110.025 x 1.75 = C$ 192.54375 ≈ C$ 192.54\n   Precio Venta Total (3,000 u.) = C$ 192.54375 x 3,000 = C$ 577,631.25 ≈ C$ 577,631.25\n\n3. IVA 15% (Ley 822):\n   Venta Gravada = C$ 577,631.25\n   IVA Débito = C$ 577,631.25 x 15% = C$ 86,644.69\n   Total Factura = C$ 577,631.25 + C$ 86,644.69 = C$ 664,275.94\n\n4. RETENCIONES (DGI + ALMA = 2% total sobre venta gravada):\n   Retención DGI (1%) = C$ 577,631.25 x 1% = C$ 5,776.31\n   Retención ALMA (1%) = C$ 577,631.25 x 1% = C$ 5,776.31\n   Total Retenciones = C$ 11,552.62\n\n5. NETO A COBRAR DEL CLIENTE:\n   Total Factura C$ 664,275.94 - Retenciones C$ 11,552.62 = C$ 652,723.32\n\n6. ASIENTOS:\n   A) Reconocimiento Venta:\n      Debe 11131 Bancos (Neto) C$ 652,723.32\n      Debe 21531 Retención DGI por Pagar C$ 5,776.31\n      Debe 21541 Retención ALMA por Pagar C$ 5,776.31\n      Haber 41111 Ventas Gravadas C$ 577,631.25\n      Haber 21721 IVA Débito por Pagar C$ 86,644.69\n   B) Costo de Venta (Baja de inventario):\n      Debe 51111 Costo de Ventas C$ 330,075.00\n      Haber 12331 Almacén Productos Terminados O/T #1 C$ 330,075.00\n   C) Utilidad Bruta = Ventas C$ 577,631.25 - Costo Ventas C$ 330,075.00 = C$ 247,556.25 (42.86% sobre ventas, 75% sobre costo).`,
      asiento: [
        { "cuenta": "11131 - Bancos Nacionales (Neto a cobrar)", "debe": 652723.32, "haber": 0 },
        { "cuenta": "21531 - Retención DGI 1% por Pagar", "debe": 5776.31, "haber": 0 },
        { "cuenta": "21541 - Retención ALMA 1% por Pagar", "debe": 5776.31, "haber": 0 },
        { "cuenta": "41111 - Ventas Gravadas (Ingreso)", "debe": 0, "haber": 577631.25 },
        { "cuenta": "21721 - IVA Débito por Pagar (15%)", "debe": 0, "haber": 86644.69 },
        { "cuenta": "51111 - Costo de Ventas (O/T #1)", "debe": 330075.00, "haber": 0 },
        { "cuenta": "12331 - Almacén de Productos Terminados O/T #1", "debe": 0, "haber": 330075.00 }
      ],
      cuentasT: [
        { "cuenta": "11131 Bancos (Neto cliente)", "debe": ["652,723.32"], "haber": [], "saldo": "Deudor: C$ 652,723.32" },
        { "cuenta": "21531 Ret. DGI 1%", "debe": ["5,776.31"], "haber": [], "saldo": "Deudor: C$ 5,776.31" },
        { "cuenta": "21541 Ret. ALMA 1%", "debe": ["5,776.31"], "haber": [], "saldo": "Deudor: C$ 5,776.31" },
        { "cuenta": "41111 Ventas Gravadas", "debe": [], "haber": ["577,631.25"], "saldo": "Acreedor: C$ 577,631.25" },
        { "cuenta": "21721 IVA Débito 15%", "debe": [], "haber": ["86,644.69"], "saldo": "Acreedor: C$ 86,644.69" },
        { "cuenta": "51111 Costo de Ventas", "debe": ["330,075.00"], "haber": [], "saldo": "Deudor: C$ 330,075.00" },
        { "cuenta": "12331 Almacén Term. O/T #1", "debe": [], "haber": ["330,075.00"], "saldo": "C$ 0.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cost-u5-q1",
      pregunta: "¿En qué tipo de empresas se emplea principalmente el sistema de costos por órdenes específicas?",
      opciones: ["Empresas de producción en masa continua", "Empresas que fabrican lotes heterogéneos o productos personalizados", "Empresas de servicios financieros", "Empresas comerciales solo de reventa"],
      respuestaCorrecta: 1,
      explicacion: "El sistema por órdenes específicas (Job Order Costing) se usa en empresas con producción por lotes heterogéneos o a medida: imprentas, astilleros, aeronáutica, construcción, metalmecánica, muebles, y ciertos servicios profesionales."
    },
    {
      id: "bas-cost-u5-q2",
      pregunta: "¿Cuáles son los tres elementos del costo que se acumulan por número de Orden de Trabajo (O/T) en este sistema?",
      opciones: ["MD, MOD, Gastos de Venta", "MD, MOD, CIF Aplicados", "Materiales, Mano de Obra, Utilidad", "Costo Primo, Costo Conversión, CIF Real"],
      respuestaCorrecta: 1,
      explicacion: "Los tres elementos inventariables que se acumulan por O/T son: Materiales Directos (MD), Mano de Obra Directa (MOD) y Costos Indirectos de Fabricación Aplicados (CIF Aplicados)."
    },
    {
      id: "bas-cost-u5-q3",
      pregunta: "¿Cuál de las siguientes NO es una ventaja del sistema por órdenes específicas?",
      opciones: ["Control individual de los 3 elementos por orden", "Determina utilidad o pérdida por cada orden", "Sirve como base estadística para presupuestos futuros", "Elimina la necesidad de usar tasas predeterminadas de CIF"],
      respuestaCorrecta: 3,
      explicacion: "El sistema SÍ requiere y usa tasas predeterminadas de CIF para conocer costos oportunamente; no las elimina. Las otras tres son ventajas reales del sistema."
    },
    {
      id: "bas-cost-u5-q4",
      pregunta: "¿Qué documento identifica obligatoriamente el Número de Orden de Trabajo al sacar materiales del almacén?",
      opciones: ["Boleta de Trabajo", "Hoja de Costos", "Requisición de Materiales", "Orden de Compra"],
      respuestaCorrecta: 2,
      explicacion: "La Requisición de Materiales es el documento interno que autoriza la salida del almacén hacia producción y debe identificar el No. de O/T para cargar los costos a la orden correcta."
    },
    {
      id: "bas-cost-u5-q5",
      pregunta: "En la Hoja de Costos por Orden Específica, ¿qué tres secciones conforman el cuerpo del documento?",
      opciones: ["MD, MOD, Gastos Admin.", "MD, MOD, CIF Aplicados", "Materiales, Nómina, Utilidad", "Directos, Indirectos, Financieros"],
      respuestaCorrecta: 1,
      explicacion: "El cuerpo de la Hoja de Costos tiene tres secciones de acumulación: a) Materiales Directos, b) Mano de Obra Directa, c) CIF Aplicados."
    },
    {
      id: "bas-cost-u5-q6",
      pregunta: "¿Cómo se calcula el Costo Unitario en la liquidación de la Hoja de Costos?",
      opciones: ["Costo Total / Unidades Pedidas", "Costo Total / Unidades Producidas (buenas)", "(MD + MOD) / Unidades Terminadas", "Solo CIF Aplicados / Unidades"],
      respuestaCorrecta: 1,
      explicacion: "Costo Unitario = Costo Total (MD + MOD + CIF Aplicados) / Unidades Producidas buenas. Si hay merma, el denominador son solo las unidades buenas terminadas."
    },
    {
      id: "bas-cost-u5-q7",
      pregunta: "Al terminar una orden, ¿a qué cuenta se traslada su costo total desde Producción en Proceso?",
      opciones: ["Costo de Ventas (51111)", "Almacén de Productos Terminados (12331)", "CIF Control (12421)", "Clientes (12111)"],
      respuestaCorrecta: 1,
      explicacion: "Al terminar una orden: Debe 12331 Almacén de Productos Terminados / Haber 12321 Producción en Proceso O/T XX. Solo al venderse pasa a Costo de Ventas."
    },
    {
      id: "bas-cost-u5-q8",
      pregunta: "Si CIF Reales = C$ 86,500 y CIF Aplicados = C$ 180,900, ¿qué tipo de variación hay y por cuánto?",
      opciones: ["Sub-aplicación C$ 94,400", "Sobre-aplicación C$ 94,400", "Sub-aplicación C$ 267,400", "No hay variación"],
      respuestaCorrecta: 1,
      explicacion: "CIF Reales (86,500) < CIF Aplicados (180,900) = Sobre-aplicación. Diferencia = 180,900 - 86,500 = C$ 94,400. La cuenta 12421 queda con saldo acreedor."
    },
    {
      id: "bas-cost-u5-q9",
      pregunta: "Cuando la variación de CIF es material, ¿a qué tres destinos se prorratea el ajuste según el grado de avance?",
      opciones: ["MD, MOD, CIF", "Producción en Proceso, Almacén Productos Terminados, Costo de Ventas", "Compras, Ventas, Inventario", "Activo, Pasivo, Capital"],
      respuestaCorrecta: 1,
      explicacion: "El prorrateo proporcional de la variación CIF (sobre/sub-aplicación) se hace a: 1) Producción en Proceso (órdenes en curso), 2) Almacén de Productos Terminados (órdenes terminadas en bodega), 3) Costo de Ventas (órdenes ya vendidas/entregadas)."
    },
    {
      id: "bas-cost-u5-q10",
      pregunta: "En el Caso 4, la sobre-aplicación de C$ 94,400 se prorratea 60% a Almacén Term. y 40% a Prod. Proceso. ¿Cuál es el monto que reduce el Almacén de Productos Terminados?",
      opciones: ["C$ 37,760", "C$ 56,640", "C$ 94,400", "C$ 47,200"],
      respuestaCorrecta: 1,
      explicacion: "60% de C$ 94,400 = C$ 56,640. Este monto se abona (reduce) a 12331 Almacén Productos Terminados. El 40% restante (C$ 37,760) reduce 12321 Producción en Proceso."
    },
    {
      id: "bas-cost-u5-q11",
      pregunta: "Una orden terminada tiene costo ajustado de C$ 330,075 (3,000 unidades). Si se vende con margen de utilidad 75% sobre costo, ¿cuál es el precio de venta total antes de IVA?",
      opciones: ["C$ 495,112.50", "C$ 577,631.25", "C$ 330,075.00", "C$ 664,275.94"],
      respuestaCorrecta: 1,
      explicacion: "Costo Unitario = 330,075 / 3,000 = C$ 110.025. Precio Venta Unitario = 110.025 x 1.75 = C$ 192.54375. Precio Venta Total = 192.54375 x 3,000 = C$ 577,631.25 (antes de IVA)."
    },
    {
      id: "bas-cost-u5-q12",
      pregunta: "En Nicaragua, al facturar la venta de la orden terminada, ¿qué retenciones se aplican sobre la venta gravada (DGI y ALMA)?",
      opciones: ["DGI 2% + ALMA 2% = 4% total", "DGI 1% + ALMA 1% = 2% total", "Solo DGI 1%", "Solo ALMA 1%"],
      respuestaCorrecta: 1,
      explicacion: "En Nicaragua, las retenciones en facturas de venta son: Retención DGI 1% y Retención ALMA 1%, totalizando 2% sobre el monto gravado (antes de IVA). El IVA es 15% adicional (Ley 822)."
    }
  ]
};