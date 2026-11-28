export const unidad4 = {
  id: "adv-sup-u4",
  numero: 4,
  titulo: "Conversión de Estados Financieros a Moneda Extranjera (Moneda Funcional vs. Presentación)",
  subtitulo: "NIC 21 / NIIF PYMES Secc. 30: Moneda funcional, moneda de presentación, tasas de cambio (cierre, promedio, histórica), diferencia de conversión (ORI), hiperinflación (NIC 29) y consolidación de subsidiarias extranjeras",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Conceptos Fundamentales (NIC 21 / NIIF PYMES Secc. 30):\n• Moneda Funcional: Moneda del entorno económico principal donde opera la entidad (donde genera/gasta efectivo). No se elige, se DETERMINA por indicadores: moneda que influye en precios de venta, costos, financiación, flujos de caja. En Nicaragua, para entidades locales = Córdoba (C$). Para subsidiarias en el exterior = moneda de ese país (USD, EUR, CRC, etc.).\n• Moneda de Presentación: Moneda en que se presentan los EEFF (puede ser distinta a la funcional). Grupo nicaragüense con subsidiarias en Costa Rica/USA: Funcional Subs. = USD/CRC; Presentación Grupo = C$.\n• Moneda de Registro: Moneda en que se lleva la contabilidad diaria (puede ser funcional o de presentación)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Indicadores para Determinar Moneda Funcional (NIC 21.9-21.10)",
      contenido: "Primarios (mayor peso):\n1. Moneda que influye principalmente en precios de venta de bienes/servicios.\n2. Moneda que influye principalmente en costos de mano de obra, materiales, otros costos.\nSecundarios:\n3. Moneda en que se generan/gastan flujos de efectivo (financiación, cobros/pagos).\n4. Moneda en que se retienen los excedentes de efectivo.\nSi indicadores primarios dan monedas distintas -> mayor peso al que afecta precios/ventas. En duda -> moneda de presentación del grupo o moneda del país de la matriz."
    },
    {
      tipo: "parrafo",
      contenido: "2. Conversión de EEFF a Moneda de Presentación (NIC 21.38-21.42):\nCuando moneda funcional ≠ moneda de presentación:\n1. ACTIVOS Y PASIVOS (Balance): Tasa de CIERRE (tipo de cambio 31-dic).\n2. PATRIMONIO (Capital, Reservas, Resultados Acumulados): Tasa HISTÓRICA (fecha de cada aporte/operación). Capital social = tasa fecha constitución/aportes. Resultados Acumulados = tasa fecha de cada utilidad/pérdida (o promedio ponderado).\n3. INGRESOS Y GASTOS (Estado Resultados): Tasa PROMEDIO del período (promedio ponderado mensual/diario).\n4. FLUJOS DE EFECTIVO: Tasa promedio del período (o tasa fecha transacción si practicable).\n5. DIFERENCIA DE CONVERSIÓN: Resultado neto de aplicar tasas distintas -> Otro Resultado Integral (ORI) -> Patrimonio (Reserva por Conversión 31421). NO pasa por P&G."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Resumen Práctico de Tasas (NIC 21)",
      contenido: "• Balance (Activos/Pasivos): CIERRE (31-dic).\n• Patrimonio (Capital/Reservas): HISTÓRICA (fecha aporte).\n• Resultados (Ingresos/Gastos/Utilidad): PROMEDIO (promedio ponderado mes/año).\n• Flujo Efectivo: PROMEDIO (o tasa fecha transacción).\n• Diferencia Conversión -> ORI -> Patrimonio (31421 Reserva Conversión).\n• Goodwill/Activos Intangibles por adquisición en moneda extranjera: Se convierten a moneda funcional del adquirente usando tasa fecha adquisición; luego se tratan como activos de esa entidad (se convierten con las reglas arriba si entidad tiene moneda funcional distinta)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Hiperinflación (NIC 29 / NIIF PYMES Secc. 31):\nSi economía es hiperinflacionaria (inflación acumulada 3 años ≈ 100%):\n• EEFF se reexpresan en unidad de medida actual (potencia adquisitiva 31-dic) usando índice precios al consumidor (IPC).\n• Moneda funcional = moneda de presentación = moneda hiperinflacionaria reexpresada.\n• Activos/Pasivos no monetarios se reexpresan (costo histórico × factor IPC).\n• Patrimonio se reexpresa (capital histórico × factor).\n• Ganancia/Pérdida por posición neta monetaria -> P&G.\n• Nicaragua: No es economía hiperinflacionaria actualmente (inflación < 100% 3 años). Pero subsidiaras en países hiperinflacionarios (ej. Venezuela, Argentina en ciertos períodos) deben aplicar NIC 29 ANTES de convertir a moneda presentación del grupo."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Normativa Nicaragua: Tasas de Cambio BCN y Conversión",
      contenido: "• BCN publica tasas oficiales diarias (Compra/Venta/Promedio). Para conversión NIC 21 se usa Tasa Promedio Oficial BCN (o tasa de mercado si no hay oficial).\n• Ley 822 Art. 44: Ganancia/Pérdida cambiaria por tenencia de activos/pasivos en moneda extranjera -> RIF (Resultado Integral de Financiamiento). Deducible/gravable IR.\n• DGI: Requiere que la ganancia/pérdida cambiaria se calcule usando tasas BCN oficiales. Diferencia entre tasa contable y BCN -> Ajuste fiscal.\n• SIBOIF: Entidades financieras deben reportar posición cambiaria neta diaria y ganancia/pérdida cambiaria en RIF."
    },
    {
      tipo: "parrafo",
      contenido: "4. Consolidación de Subsidiarias Extranjeras (NIC 21 + NIC 27):\nProceso:\n1. Subsidiaria extranjera prepara EEFF en su MONEDA FUNCIONAL (ej. USD).\n2. Ajusta a políticas grupo (uniformidad) en su moneda funcional.\n3. Convierte EEFF a MONEDA DE PRESENTACIÓN DEL GRUPO (C$) usando NIC 21 (tasas cierre/promedio/histórica). Diferencia conversión -> ORI.\n4. Elimina transacciones/saldos intercompañía YA EN MONEDA DE PRESENTACIÓN (ya convertidos).\n5. Goodwill/Activos Intangibles de adquisición en moneda extranjera: Se convierten a moneda funcional del adquirente usando tasa fecha adquisición; luego se tratan como activos de la matriz (se convierten con reglas arriba si matriz tiene moneda funcional distinta).\n6. Diferencia de conversión de Goodwill/Intangibles -> ORI (parte de Reserva Conversión)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Conversión EEFF Subsidiaria USD a C$ (Moneda Presentación Grupo)",
      enunciado: "Subsidiaria 100% en Costa Rica (Moneda Funcional USD). EEFF 31-dic-202X (USD):\nActivo Total: 2,000,000 USD; Pasivo Total: 800,000 USD; Patrimonio: 1,200,000 USD (Capital 500,000 USD Histórica 35.00; Resultados Acum. 700,000 USD).\nIngresos: 3,000,000 USD; Gastos: 2,500,000 USD; Utilidad Neta: 500,000 USD.\nTasas BCN: Cierre 31-dic 37.00 C$/USD; Promedio año 36.50 C$/USD; Histórica Capital 35.00 C$/USD; Histórica Resultados Acum. (promedio) 36.00.\nConvierta EEFF a C$ (Moneda Presentación Grupo) y calcule Diferencia Conversión (ORI).",
      explicacion: "CONVERSIÓN NIC 21 (USD -> C$):\n1. ACTIVOS/PASIVOS (Balance): × Tasa CIERRE 37.00.\n   Activo Total = 2,000,000 × 37.00 = C$ 74,000,000.\n   Pasivo Total = 800,000 × 37.00 = C$ 29,600,000.\n2. PATRIMONIO:\n   Capital (500,000 USD) × Histórica 35.00 = C$ 17,500,000.\n   Resultados Acum. (700,000 USD) × Histórica promedio 36.00 = C$ 25,200,000.\n   Patrimonio Total Convertido = 17.5M + 25.2M = C$ 42,700,000.\n3. RESULTADOS (Ingresos/Gastos/Utilidad): × PROMEDIO 36.50.\n   Ingresos = 3,000,000 × 36.50 = C$ 109,500,000.\n   Gastos = 2,500,000 × 36.50 = C$ 91,250,000.\n   Utilidad Neta = 500,000 × 36.50 = C$ 18,250,000.\n4. DIFERENCIA CONVERSIÓN (ORI):\n   Patrimonio Convertido Cierre (Activos - Pasivos) = 74M - 29.6M = 44.4M.\n   Patrimonio Convertido Histórico = 42.7M.\n   Diferencia = 44.4M - 42.7M = C$ 1,700,000 -> ORI (Crédito 31421 Reserva Conversión).\n5. Consolidación: Sumar EEFF Convertidos a Matriz (ya en C$) + Eliminaciones normales.",
      asiento: [
        { "cuenta": "Activos Convertidos (2M USD × 37.00 Cierre)", "debe": 74000000.00, "haber": 0 },
        { "cuenta": "Pasivos Convertidos (800k USD × 37.00 Cierre)", "debe": 0, "haber": 29600000.00 },
        { "cuenta": "31111 - Capital Social (500k USD × 35.00 Hist.)", "debe": 0, "haber": 17500000.00 },
        { "cuenta": "31311 - Resultados Acumulados (700k USD × 36.00 Hist.)", "debe": 0, "haber": 25200000.00 },
        { "cuenta": "31421 - Reserva por Conversión de Moneda (ORI)", "debe": 0, "haber": 1700000.00 },
        { "cuenta": "41111 - Ingresos Convertidos (3M USD × 36.50 Prom.)", "debe": 109500000.00, "haber": 0 },
        { "cuenta": "61111 - Gastos Convertidos (2.5M USD × 36.50 Prom.)", "debe": 0, "haber": 91250000.00 },
        { "cuenta": "31411 - Utilidad Neta Convertida (500k USD × 36.50 Prom.)", "debe": 0, "haber": 18250000.00 }
      ],
      cuentasT: [
        { "cuenta": "Activo Total Convertido (2M USD × 37.00)", "debe": [], "haber": [], "saldo": "C$ 74,000,000.00" },
        { "cuenta": "Pasivo Total Convertido (800k USD × 37.00)", "debe": [], "haber": [], "saldo": "C$ 29,600,000.00" },
        { "cuenta": "Patrimonio Convertido (Histórica)", "debe": [], "haber": [], "saldo": "C$ 42,700,000.00" },
        { "cuenta": "Utilidad Neta Convertida (500k USD × 36.50)", "debe": [], "haber": [], "saldo": "C$ 18,250,000.00" },
        { "cuenta": "Diferencia Conversión (ORI)", "debe": [], "haber": [], "saldo": "C$ 1,700,000.00 (Crédito 31421)" }
      ]
    },
    {
      titulo: "Caso 2: Goodwill en Adquisición Extranjera y Conversión Posterior",
      enunciado: "Matriz Nicaraguense (C$) adquiere 100% empresa en Guatemala (Moneda Funcional GTQ) por 50,000,000 GTQ. Fecha adquisición: 1-jul-202X. Tasas: 1-jul 0.13 USD/GTQ (1 GTQ = 0.13 USD); 31-dic 0.128 USD/GTQ. BCN: 1 USD = 36.50 C$ (promedio), 37.00 C$ (cierre). Goodwill en GTQ = 20,000,000 GTQ. Convierta Goodwill a C$ (Moneda Presentación Grupo C$) en fecha adquisición y al 31-dic. Calcule diferencia conversión Goodwill (ORI).",
      explicacion: "Goodwill = Activo Intangible Vida Indefinida -> Se convierte como activo de la matriz.\n1. Fecha Adquisición (1-jul): Goodwill 20M GTQ × Tasa 1-jul (0.13 USD/GTQ × 36.50 C$/USD = 4.745 C$/GTQ) = 20M × 4.745 = C$ 94,900,000.\n   (O: 20M GTQ × 0.13 = 2.6M USD × 36.50 = 94.9M C$).\n2. 31-dic (Cierre): Goodwill 20M GTQ × Tasa Cierre (0.128 USD/GTQ × 37.00 C$/USD = 4.736 C$/GTQ) = 20M × 4.736 = C$ 94,720,000.\n3. Diferencia Conversión Goodwill (ORI) = 94.9M - 94.72M = -C$ 180,000 (Débito 31421 Reserva Conversión / Crédito Goodwill).\n   Goodwill final en C$ = 94.72M.\n   Diferencia va a ORI (31421 Reserva Conversión).",
      asiento: [
        { "cuenta": "12321 - Goodwill (Adquisición 1-jul: 20M GTQ × 4.745)", "debe": 94900000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Contraprestación pagada por Goodwill 1-jul)", "debe": 0, "haber": 94900000.00 },
        { "cuenta": "31421 - Reserva por Conversión de Moneda (ORI Goodwill)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "12321 - Goodwill (Ajuste Cierre 31-dic: -180,000)", "debe": 0, "haber": 180000.00 }
      ],
      cuentasT: [
        { "cuenta": "Goodwill Adquisición (20M GTQ × 4.745)", "debe": [], "haber": [], "saldo": "C$ 94,900,000.00" },
        { "cuenta": "Goodwill Cierre 31-dic (20M GTQ × 4.736)", "debe": [], "haber": [], "saldo": "C$ 94,720,000.00" },
        { "cuenta": "Diferencia Conversión Goodwill (ORI)", "debe": [], "haber": [], "saldo": "C$ -180,000.00 (Débito 31421)" },
        { "cuenta": "Goodwill Final en C$", "debe": [], "haber": [], "saldo": "C$ 94,720,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Subsidiaria en Economía Hiperinflacionaria (NIC 29) - Reexpresión Previa a Conversión",
      enunciado: "Subsidiaria en Argentina (Economía Hiperinflacionaria 202X). Moneda Funcional = ARS (Peso Argentino). IPC 1-ene = 100; IPC 31-dic = 250 (Inflación 150% año). EEFF históricos 31-dic (ARS históricos): Activo 500,000,000 ARS; Pasivo 200,000,000 ARS; Patrimonio 300,000,000 ARS. Ingresos 1,000,000,000 ARS; Gastos 800,000,000 ARS; Utilidad 200,000,000 ARS. Factor reexpresión = IPC 31-dic / IPC 1-ene = 250/100 = 2.5. Tasas: Cierre 31-dic 350 ARS/USD; Promedio 300 ARS/USD. BCN: 1 USD = 37.00 C$. Reexpresar EEFF a poder adquisitivo 31-dic (NIC 29) y luego convertir a C$ (Moneda Presentación Grupo).",
      explicacion: "PASO 1: REEXPRESIÓN NIC 29 (ARS Históricos -> ARS Poder Adquisitivo 31-dic):\nFactor = 250/100 = 2.5.\n• Activos/Pasivos NO Monetarios (Inventarios, PPE, Intangibles, Patrimonio Capital/Reservas): × 2.5.\n• Activos/Pasivos Monetarios (Efectivo, CxC, CxP, Préstamos, Pasivos Monetarios): NO se reexpresan (ya en poder adquisitivo actual).\n• Patrimonio (Resultados Acum., Utilidad): Se reexpresa usando factores medios.\n• Ganancia/Pérdida Posición Neta Monetaria -> P&G.\n\nSupongamos: 60% Activos No Monetarios, 40% Monetarios.\nActivos Reexpresados = (300M × 2.5) + (200M × 1.0) = 750M + 200M = 950M ARS.\nPasivos Reexpresados = (120M × 2.5) + (80M × 1.0) = 300M + 80M = 380M ARS.\nPatrimonio Reexpresado = 950M - 380M = 570M ARS.\nGanancia/Pérdida Posición Neta Monetaria = (Activos Monetarios - Pasivos Monetarios) × (1 - 1/Factor) = (200M - 80M) × (1 - 0.4) = 120M × 0.6 = 72M ARS (Pérdida -> Gasto P&G).\n\nPASO 2: CONVERSIÓN ARS Reexpresados -> C$ (Moneda Presentación):\nTasa Cierre 350 ARS/USD; BCN 37.00 C$/USD.\nActivo Total Reexpresado = 950M ARS / 350 = 2,714,286 USD × 37.00 = C$ 100,428,571.\nPatrimonio = 570M ARS / 350 = 1,628,571 USD × 37.00 = C$ 60,257,143.\nUtilidad = (Ingresos 2.5B - Gastos 2B - Pérdida Mon. 72M) = 428M ARS / Promedio 300 ARS/USD = 1.426M USD × 36.50 C$/USD = C$ 52,069,000.\nDiferencia Conversión -> ORI.",
      asiento: [
        { "cuenta": "Activos Reexpresados (NIC 29 - ARS)", "debe": 950000000.00, "haber": 0 },
        { "cuenta": "Pasivos Reexpresados (ARS)", "debe": 0, "haber": 380000000.00 },
        { "cuenta": "31111 - Patrimonio Reexpresado (NIC 29 - ARS)", "debe": 0, "haber": 570000000.00 },
        { "cuenta": "61111 - Gasto por Posición Neta Monetaria (NIC 29)", "debe": 72000000.00, "haber": 0 },
        { "cuenta": "31311 - Ajuste por Reexpresión Monetaria (Resultados)", "debe": 0, "haber": 72000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Activos Reexpresados (ARS)", "debe": [], "haber": [], "saldo": "950,000,000 ARS" },
        { "cuenta": "Pasivos Reexpresados (ARS)", "debe": [], "haber": [], "saldo": "380,000,000 ARS" },
        { "cuenta": "Pérdida Posición Neta Monetaria", "debe": ["72,000,000 ARS"], "haber": [], "saldo": "Gasto P&G" },
        { "cuenta": "Patrimonio Reexpresado (ARS)", "debe": [], "haber": [], "saldo": "570,000,000 ARS" },
        { "cuenta": "Convertido a C$ (÷ 350 × 37)", "debe": [], "haber": [], "saldo": "C$ 100,428,571 (Activo)" }
      ]
    },
    {
      titulo: "Caso 4: Flujo de Efectivo en Moneda Extranjera y Conversión (NIC 7 + NIC 21)",
      enunciado: "Matriz (C$) tiene Subsidiaria en El Salvador (USD). Subsidiaria reporta Flujo Efectivo 202X (USD):\nActividades Operación: Cobros clientes 500,000 USD; Pagos proveedores 300,000 USD; Pagos nómina 100,000 USD; Intereses pagados 20,000 USD; Impuestos pagados 30,000 USD. Flujo Neto Operación = 50,000 USD.\nInversión: Compra equipos 80,000 USD; Venta vehículo 10,000 USD. Flujo Neto Inversión = -70,000 USD.\nFinanciamiento: Préstamo recibido 100,000 USD; Pago préstamo 40,000 USD; Dividendos pagados 20,000 USD. Flujo Neto Financiamiento = 40,000 USD.\nEfectivo Inicial 20,000 USD; Efectivo Final 40,000 USD. Tasas: Promedio año 36.50 C$/USD; Cierre 37.00 C$/USD. Convierta Flujo Efectivo a C$ (Moneda Presentación) y consolide con Matriz.",
      explicacion: "CONVERSIÓN FLUJO EFECTIVO NIC 7 + NIC 21:\nFlujos de Efectivo -> Tasa PROMEDIO del período (36.50 C$/USD) para TODOS los flujos (Operación, Inversión, Financiamiento).\nEfectivo Inicial/Final (Balance): Tasa CIERRE (37.00).\nDiferencia por conversión efectivo -> ORI (parte de Reserva Conversión).\n\nCONVERSIÓN (USD → C$ × 36.50 Promedio):\nOperación:\n  Cobros clientes: 500,000 × 36.50 = 18,250,000 C$\n  Pagos proveedores: -300,000 × 36.50 = -10,950,000 C$\n  Pagos nómina: -100,000 × 36.50 = -3,650,000 C$\n  Intereses: -20,000 × 36.50 = -730,000 C$\n  Impuestos: -30,000 × 36.50 = -1,095,000 C$\n  Neto Operación: 50,000 × 36.50 = 1,825,000 C$\nInversión:\n  Compra equipos: -80,000 × 36.50 = -2,920,000 C$\n  Venta vehículo: 10,000 × 36.50 = 365,000 C$\n  Neto Inversión: -70,000 × 36.50 = -2,555,000 C$\nFinanciamiento:\n  Préstamo: 100,000 × 36.50 = 3,650,000 C$\n  Pago préstamo: -40,000 × 36.50 = -1,460,000 C$\n  Dividendos: -20,000 × 36.50 = -730,000 C$\n  Neto Financiamiento: 40,000 × 36.50 = 1,460,000 C$\nEfectivo Inicial: 20,000 USD × 37.00 (Cierre) = 740,000 C$\nEfectivo Final: 40,000 USD × 37.00 (Cierre) = 1,480,000 C$\nDiferencia Conversión Efectivo = (40,000 - 20,000) × (37.00 - 36.50) = 20,000 × 0.50 = 10,000 C$ -> ORI.",
      asiento: [
        { "cuenta": "Efectivo Inicial (20k USD × 37.00 Cierre)", "debe": 740000.00, "haber": 0 },
        { "cuenta": "Flujo Operación Neto (50k USD × 36.50 Prom.)", "debe": 1825000.00, "haber": 0 },
        { "cuenta": "Flujo Financiamiento Neto (40k USD × 36.50 Prom.)", "debe": 1460000.00, "haber": 0 },
        { "cuenta": "31421 - Diferencia por Conversión Efectivo (ORI)", "debe": 10000.00, "haber": 0 },
        { "cuenta": "Flujo Inversión Neto (-70k USD × 36.50 Prom.)", "debe": 0, "haber": 2555000.00 },
        { "cuenta": "Efectivo Final (40k USD × 37.00 Cierre)", "debe": 0, "haber": 1480000.00 }
      ],
      cuentasT: [
        { "cuenta": "Flujo Operación Neto (C$)", "debe": [], "haber": [], "saldo": "C$ 1,825,000.00" },
        { "cuenta": "Flujo Inversión Neto (C$)", "debe": [], "haber": [], "saldo": "C$ -2,555,000.00" },
        { "cuenta": "Flujo Financiamiento Neto (C$)", "debe": [], "haber": [], "saldo": "C$ 1,460,000.00" },
        { "cuenta": "Efectivo Final (C$)", "debe": [], "haber": [], "saldo": "C$ 1,480,000.00" },
        { "cuenta": "Diferencia Conversión Efectivo (ORI)", "debe": [], "haber": [], "saldo": "C$ 10,000.00 (Crédito 31421)" }
      ]
    },
    {
      titulo: "Caso 5: Diferencia de Conversión Acumulada (ORI) y su Reciclaje al Vender Subsidiaria",
      enunciado: "Matriz vendió 100% de Subsidiaria extranjera (USD) el 1-jul-202X. Al 30-jun (fecha venta), Reserva por Conversión (31421) acumulada = C$ 5,000,000 (Crédito). Precio venta = 1,500,000 USD × 37.00 = C$ 55,500,000. Valor Neto Contable Subsidiaria en C$ (al 30-jun) = C$ 40,000,000. Calcule Ganancia/Pérdida en Venta incluyendo reciclaje de la Reserva por Conversión (ORI) a P&G.",
      explicacion: "VENTA DE SUBSIDIARIA EXTRANJERA (NIC 21.48):\nAl perder control, la Reserva por Conversión (ORI) acumulada de ESA subsidiaria se RECICLA (reclasifica) de ORI a P&G.\n\n1. Valor Neto Contable Subsidiaria (C$) = C$ 40,000,000.\n2. Precio Venta = 1,500,000 USD × 37.00 = C$ 55,500,000.\n3. Ganancia en Venta (sin ORI) = 55.5M - 40M = C$ 15,500,000.\n4. RECICLAJE ORI: Reserva Conversión (31421) acumulada = C$ 5,000,000 (Crédito).\n   Al perder control -> Reciclar a P&G: Débito 31421 Reserva Conversión 5,000,000 / Crédito 41211 Ganancia Venta Subsidiaria 5,000,000.\n5. GANANCIA TOTAL EN VENTA (P&G) = Ganancia Venta 15.5M + ORI Reciclado 5M = C$ 20,500,000.\n\nASIENTO VENTA:\nDébito 11131 Bancos 55,500,000\nDébito 31421 Reserva Conversión (ORI) 5,000,000\nCrédito 11831 Inversión en Subsidiaria (VNC) 40,000,000\nCrédito 41211 Ganancia Venta Subsidiaria 20,500,000 (15.5M venta + 5M ORI).\n\nNota: Si ORI era Débito (saldo deudor), reciclaje = Crédito 31421 / Débito 61111 (Pérdida).",
      asiento: [
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 55500000.00, "haber": 0 },
        { "cuenta": "31421 - Reserva por Conversión de Moneda (ORI Reciclaje)", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Subsidiaria (VNC)", "debe": 0, "haber": 40000000.00 },
        { "cuenta": "41211 - Ganancia por Venta de Subsidiaria (Total)", "debe": 0, "haber": 20500000.00 }
      ],
      cuentasT: [
        { "cuenta": "Precio Venta (1.5M USD × 37)", "debe": [], "haber": [], "saldo": "C$ 55,500,000.00" },
        { "cuenta": "VNC Subsidiaria (C$)", "debe": [], "haber": [], "saldo": "C$ 40,000,000.00" },
        { "cuenta": "Ganancia Venta (Sin ORI)", "debe": [], "haber": [], "saldo": "C$ 15,500,000.00" },
        { "cuenta": "ORI Reciclado (31421)", "debe": ["5,000,000.00"], "haber": [], "saldo": "Reciclado a P&G" },
        { "cuenta": "Ganancia Total Venta (P&G)", "debe": [], "haber": [], "saldo": "C$ 20,500,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "adv-sup-u4-q1",
      pregunta: "Según NIC 21, ¿cuál es la definición de Moneda Funcional?",
      opciones: [
        "La moneda en que se presentan los EEFF",
        "La moneda del entorno económico principal donde opera la entidad",
        "La moneda en que se lleva la contabilidad diaria",
        "La moneda del país de la matriz"
      ],
      respuestaCorrecta: 1,
      explicacion: "Moneda Funcional = moneda del entorno económico principal donde opera la entidad (donde genera/gasta efectivo, fija precios, incurre costos). No se elige, se DETERMINA."
    },
    {
      id: "adv-sup-u4-q2",
      pregunta: "En la conversión de EEFF a moneda de presentación (NIC 21), ¿qué tasa se usa para los Ingresos y Gastos (Estado Resultados)?",
      opciones: [
        "Tasa de cierre (31-dic)",
        "Tasa histórica (fecha transacción)",
        "Tasa promedio del período",
        "Tasa de apertura (1-ene)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Ingresos y Gastos (Estado Resultados) -> Tasa PROMEDIO del período (promedio ponderado mensual/diario)."
    },
    {
      id: "adv-sup-u4-q3",
      pregunta: "¿A qué cuenta se carga la Diferencia de Conversión que surge al convertir EEFF de moneda funcional a moneda de presentación?",
      opciones: [
        "Ganancia/Pérdida del período (P&G)",
        "Otro Resultado Integral (ORI) -> Patrimonio (Reserva Conversión 31421)",
        "Goodwill",
        "Cuenta de Puente (99999)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia de Conversión -> ORI -> Patrimonio (Reserva por Conversión 31421). NO pasa por P&G."
    },
    {
      id: "adv-sup-u4-q4",
      pregunta: "En la consolidación de una subsidiaria extranjera, ¿cuándo se convierte el Goodwill a moneda de presentación del grupo?",
      opciones: [
        "Solo al final del año",
        "En fecha de adquisición (tasa fecha adquisición) y luego se convierte con las reglas normales",
        "Solo si la subsidiaria cambia de moneda funcional",
        "Nunca, el Goodwill se mantiene en moneda original"
      ],
      respuestaCorrecta: 1,
      explicacion: "Goodwill = activo intangible de la matriz. Se convierte a moneda funcional del adquirente en fecha adquisición (tasa fecha adquisición). Luego se trata como activo de la matriz y se convierte con reglas normales (cierre/promedio/histórica) si matriz tiene moneda funcional distinta."
    },
    {
      id: "adv-sup-u4-q5",
      pregunta: "Según NIC 29, ¿cuándo se considera que una economía es hiperinflacionaria?",
      opciones: [
        "Inflación anual > 10%",
        "Inflación acumulada 3 años ≈ 100%",
        "Inflación mensual > 5%",
        "Tipo de cambio se devalúa > 20% anual"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 29: Economía hiperinflacionaria = inflación acumulada 3 años ≈ 100% (o 100% en 3 años)."
    },
    {
      id: "adv-sup-u4-q6",
      pregunta: "En una economía hiperinflacionaria (NIC 29), ¿qué activos NO se reexpresan por el índice de precios?",
      opciones: [
        "Inventarios",
        "Propiedades, Planta y Equipo",
        "Activos y Pasivos MONETARIOS (Efectivo, CxC, CxP, Préstamos)",
        "Activos Intangibles"
      ],
      respuestaCorrecta: 2,
      explicacion: "Activos/Pasivos MONETARIOS (Efectivo, CxC, CxP, Préstamos, Pasivos Monetarios) NO se reexpresan (ya están en poder adquisitivo actual). Solo No Monetarios se reexpresan × factor IPC."
    },
    {
      id: "adv-sup-u4-q6",
      pregunta: "¿Qué ocurre con la Ganancia/Pérdida por Posición Neta Monetaria en hiperinflación (NIC 29)?",
      opciones: [
        "Se registra en Patrimonio directamente",
        "Se registra en P&G (Ganancia/Pérdida por posición neta monetaria)",
        "Se capitaliza en Goodwill",
        "Se ignora"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ganancia/Pérdida por posición neta monetaria = (Activos Monetarios - Pasivos Monetarios) × (1 - 1/Factor IPC) -> P&G (Gasto/Ingreso por posición neta monetaria)."
    },
    {
      id: "adv-sup-u4-q7",
      pregunta: "En la consolidación de una subsidiaria extranjera, ¿qué ocurre con la Diferencia de Conversión (ORI) acumulada al vender la subsidiaria (perder control)?",
      opciones: [
        "Se queda en Patrimonio",
        "Se RECICLA (reclasifica) de ORI a P&G",
        "Se elimina contra Goodwill",
        "Se traslada a Reservas Legales"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 21.48: Al perder control, la Reserva por Conversión (ORI) acumulada de ESA subsidiaria se RECICLA de ORI a P&G (Débito 31421 / Crédito 41211 si crédito; o inverso si débito)."
    },
    {
      id: "adv-sup-u4-q7",
      pregunta: "En la conversión de Flujo de Efectivo (NIC 7 + NIC 21), ¿qué tasa se usa para los flujos de Operación, Inversión y Financiamiento?",
      opciones: [
        "Tasa de cierre",
        "Tasa histórica",
        "Tasa promedio del período",
        "Tasa de apertura"
      ],
      respuestaCorrecta: 2,
      explicacion: "Flujos de Efectivo (Operación, Inversión, Financiamiento) -> Tasa PROMEDIO del período. Efectivo Inicial/Final -> Tasa CIERRE."
    },
    {
      id: "adv-sup-u4-q8",
      pregunta: "Al vender una subsidiaria extranjera (perder control), ¿qué ocurre con la Reserva por Conversión (ORI) acumulada de ESA subsidiaria?",
      opciones: [
        "Se mantiene en Patrimonio",
        "Se RECICLA de ORI a P&G (Débito 31421 / Crédito 41211 si crédito)",
        "Se elimina contra Goodwill",
        "Se traslada a Reservas Legales"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 21.48: Al perder control, la ORI acumulada de ESA subsidiaria se RECICLA de ORI a P&G (Débito 31421 Reserva Conversión / Crédito 41211 Ganancia Venta si crédito; inverso si débito)."
    },
    {
      id: "adv-sup-u4-q9",
      pregunta: "En la conversión de EEFF (NIC 21), ¿qué tasa se usa para el Capital Social y las Reservas (Patrimonio)?",
      opciones: [
        "Tasa de cierre",
        "Tasa promedio",
        "Tasa histórica (fecha de cada aporte/operación)",
        "Tasa promedio ponderada"
      ],
      respuestaCorrecta: 2,
      explicacion: "Patrimonio (Capital, Reservas, Resultados Acumulados) -> Tasa HISTÓRICA (fecha de cada aporte/operación)."
    },
    {
      id: "adv-sup-u4-q10",
      pregunta: "¿Qué ocurre con la Ganancia/Pérdida por Posición Neta Monetaria en hiperinflación (NIC 29)?",
      opciones: [
        "Se registra en ORI",
        "Se registra en P&G (Gasto/Ingreso por posición neta monetaria)",
        "Se capitaliza en Activos",
        "Se ignora"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ganancia/Pérdida posición neta monetaria = (Activos Monetarios - Pasivos Monetarios) × (1 - 1/Factor IPC) -> P&G (Gasto/Ingreso)."
    },
    {
      id: "adv-sup-u4-q11",
      pregunta: "En la consolidación de una subsidiaria extranjera, ¿qué ocurre con la Diferencia de Conversión del Goodwill?",
      opciones: [
        "Va a P&G",
        "Va a ORI (parte de Reserva Conversión 31421)",
        "Se elimina",
        "Se suma al Costo de la Inversión"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia de conversión del Goodwill (activo de la matriz) -> ORI (parte de Reserva Conversión 31421). No pasa por P&G."
    },
    {
      id: "adv-sup-u4-q12",
      pregunta: "Al convertir el Estado de Flujo de Efectivo de una subsidiaria extranjera (NIC 7 + NIC 21), ¿qué tasa se usa para el Efectivo Inicial y Final?",
      opciones: [
        "Tasa promedio",
        "Tasa histórica",
        "Tasa de cierre",
        "Tasa de apertura"
      ],
      respuestaCorrecta: 2,
      explicacion: "Efectivo Inicial y Final (saldos de Balance) -> Tasa CIERRE. Flujos del período -> Tasa Promedio. Diferencia conversión efectivo -> ORI."
    }
  ]
};