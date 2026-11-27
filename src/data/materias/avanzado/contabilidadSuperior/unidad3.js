export const unidad3 = {
  id: "adv-sup-u3",
  numero: 3,
  titulo: "Estados Financieros Consolidados: Matriz y Subsidiarias (Eliminación de Saldos Intercompañía)",
  subtitulo: "Procedimiento completo de consolidación: hoja de trabajo, eliminaciones recíprocas (inversión-patrimonio, saldos, transacciones, UIR, dividendos), uniformidad de políticas y presentación NIIF",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Concepto y Obligatoriedad de la Consolidación (NIC 27 / NIIF PYMES Secc. 9):\nEstados Financieros Consolidados presentan la información financiera de un GRUPO (Matriz + Subsidiarias) como si fuera una sola entidad económica. Obligatorio cuando la Matriz tiene CONTROL (poder sobre decisiones relevantes, exposición a rendimientos variables, capacidad de afectar rendimientos). Excepciones NIIF PYMES: Matriz es subsidiaria de otra entidad que consolida, y accionistas no objecionan; o es entidad de inversión que mide subsidiarias a valor justo.\n\nProcedimiento estándar:\n1. Preparar EEFF individuales (Matriz + cada Subsidiaria) con fecha de corte idéntica y políticas uniformes.\n2. Hoja de Trabajo de Consolidación (columnas: Matriz, Subsidiarias, Eliminaciones, Consolidado).\n3. Eliminaciones Recíprocas (órden lógico).\n4. Calcular Intereses No Controladores (INC) y Goodwill.\n5. Presentar EEFF Consolidados (Situación Financiera, Resultados Integral, Cambios Patrimonio, Flujos Efectivo)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Requisitos Formales Nicaragua (Código Comercio, Ley 822, CNV)",
      contenido: "• Código Comercio Arts. 620-650: Consolidación obligatoria para grupos económicos. EEFF consolidados deben presentarse en Asamblea General Ordinaria junto con EEFF individuales.\n• Ley 822 Art. 39: Gastos de consolidación (honorarios auditores, peritos) son deducibles para la Matriz.\n• CNV (Comisión Nacional de Valores): Entidades supervisadas (bancos, aseguradoras, emisoras valores) deben presentar EEFF consolidados auditados anualmente a CNV y SIBOIF/SUASEG.\n• Plazo: EEFF consolidados auditados deben presentarse máximo 120 días post-cierre (30 abril año siguiente)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Hoja de Trabajo de Consolidación (Estructura Columnas):\nColumnas estándar (de izquierda a derecha):\n1. Matriz (EEFF individuales sin ajustes consolidación).\n2. Subsidiaria 1 (EEFF individuales).\n3. Subsidiaria 2... etc.\n4. Eliminaciones Recíprocas (Asientos de ajuste con referencias: E1, E2, E3...).\n5. Total Consolidado (Suma Matriz + Subs - Eliminaciones).\n6. Intereses No Controladores (INC) - columna separada para asignación patrimonio/resultado.\n7. Total Grupo (Consolidado + INC = Total Grupo).\n\nCada asiento de eliminación tiene doble entrada (Débito/Crédito) y se referencia (E1, E2...). Debe cuadrar: Σ Débitos Eliminaciones = Σ Créditos Eliminaciones."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Orden Lógico de Eliminaciones (Clave para no perderse)",
      contenido: "1. E1: Eliminar Inversión Matriz vs. Patrimonio Subsidiarias (Capital + Resultados Acum. = Goodwill / Diferencia).\n2. E2: Eliminar Saldos Recíprocos (Cuentas Corrientes, Préstamos, Cuentas por Cobrar/Pagar intercompañía).\n3. E3: Eliminar Transacciones Intercompañía (Ventas/Compras, Servicios, Intereses, Alquileres, Regalías).\n4. E4: Eliminar Utilidad Interna No Realizada (UIR) en Inventarios (y Activos Fijos si hay ventas intercompañía).\n5. E5: Eliminar Dividendos Internos (Ingreso Matriz vs. Patrimonio Subsidiaria).\n6. E6: Ajustes por Uniformidad de Políticas (Depreciación, Provisión, Valoración).\n7. E7: Calcular INC y Goodwill (si no hecho en E1).\n8. E8: Impuesto Diferido por eliminaciones (UIR, depreciación diferida, etc.)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Eliminaciones Detalladas con Asientos Tipo:\n• E1 - INVERSIÓN vs PATRIMONIO: Débito Capital Asignado + Resultados Acum. Subsidiaria / Crédito Inversión Matriz. Diferencia = Goodwill (Débito) o Compra Ventajosa (Crédito 41211).\n• E2 - SALDOS RECÍPROCOS: Cuentas Corrientes, Préstamos, CxC/CxP. Débito Pasivo Subsidiaria (21331) / Crédito Activo Matriz (11331) - deben ser iguales y opuestos.\n• E3 - TRANSACCIONES INTERCOMPAÑÍA:\n   - Ventas/Compras: Débito 41111 Ventas Matriz / Crédito 51111 Costo Ventas Subsidiaria (o 61111 Gasto Subsidiaria si servicios).\n   - Intereses: Débito 61311 Gasto Interés Subsidiaria / Crédito 41211 Ingreso Interés Matriz.\n   - Alquileres/Regalías: Débito Gasto Subsidiaria / Crédito Ingreso Matriz.\n   - IVA: Eliminar IVA Débito/Crédito intercompañía (no es IVA real para el grupo).\n• E4 - UIR INVENTARIOS: Débito 41111 Ventas Internas / Crédito 11511 Inventario Subsidiaria (margen no realizado en stock final). Si venta Activos Fijos: Débito 41111 / Crédito 12191 Dep. Acum. (diferencia VNC vs Precio).\n• E5 - DIVIDENDOS INTERNOS: Débito 41211 Ingresos Dividendos Matriz / Crédito 31311 Resultados Acum. Subsidiaria.\n• E6 - UNIFORMIDAD: Ajustar depreciación, provisión, valoración inventarios a políticas grupo.\n• E8 - IMPUESTO DIFERIDO: UIR genera diferencia temporal deducible -> Activo Imp. Dif. (30%). Depreciación diferida -> Pasivo/Activo Imp. Dif."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Claves para Consolidación Sin Errores",
      contenido: "1. FECHA DE CORTE IDÉNTICA: Todas las entidades al mismo día (ajustar si subsidiaria cierra distinto día).\n2. POLÍTICAS UNIFORMES: Antes de consolidar, unificar depreciación (método, vida útil), provisión (método, %), valoración inventarios (PEPS/Promedio).\n3. MONEDA FUNCIONAL IGUAL: Si subsidiaria en moneda distinta -> convertir a moneda presentación (NIC 21) ANTES de consolidar.\n4. ELIMINACIÓN 100%: Aunque Matriz no tenga 100%, eliminaciones son AL 100% de la transacción (luego INC absorbe su parte).\n5. IMPUESTO DIFERIDO EN ELIMINACIONES: UIR -> Activo Imp. Dif. (30% × UIR). Depreciación diferida -> Pasivo/Activo Imp. Dif.\n6. INC Y GOODWILL: Calcular tras eliminaciones. Patrimonio INC = % INC × Patrimonio Neto Subsidiaria Consolidado. Resultado INC = % INC × Resultado Neto Subsidiaria Consolidado."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Hoja de Trabajo Consolidación Básica (Matriz 100% Subsidiaria)",
      enunciado: "Datos 31-dic-202X (C$ millones):\nMATRIZ: Activo Total 100; Patrimonio 60 (Capital 40 + Res. Acum. 20); Ingresos 80; Gastos 60; Utilidad Neta 20; Inversión Subsidiaria 30.\nSUBSIDIARIA (100%): Activo Total 40; Patrimonio 15 (Capital Asignado 10 + Res. Acum. 5); Ingresos 30; Gastos 25; Utilidad Neta 5.\nInversión Matriz en Subsidiaria = 30. Patrimonio Subsidiaria = 15. Goodwill implícito = 30 - 15 = 15.\nVentas Matriz a Subsidiaria: 10 (costo 7). Subsidiaria vendió 60% a terceros. Inventario final Subsidiaria = 4 (incluye UIR).\nDividendos declarados Subsidiaria = 2 (Matriz acreditó).\nElabore Hoja de Trabajo completa con eliminaciones E1-E5.",
      explicacion: "HOJA DE TRABAJO CONSOLIDACIÓN 31-DIC-202X (C$ millones)\n\nELIMINACIONES:\nE1 - INVERSIÓN vs PATRIMONIO:\nDébito Capital Asignado Subs. 10 + Resultados Acum. 5 = 15 / Crédito Inversión Matriz 30.\nGoodwill = 30 - 15 = 15 (Débito 12321 Goodwill 15 / Crédito Inversión 15).\n\nE2 - SALDOS RECÍPROCOS: (Supongamos Cuenta Corriente Matriz-Subs. = 5).\nDébito 21331 Subs. 5 / Crédito 11331 Matriz 5.\n\nE3 - VENTAS INTERCOMPAÑÍA:\nMatriz vendió a Subs. 10 (costo 7). Subs. vendió 60% (6) a terceros. Inventario final Subs. = 4.\nEliminar Venta Interna: Débito 41111 Ventas Matriz 10 / Crédito 51111 Costo Ventas Subs. 10.\nEliminar Costo Venta Interna: Débito 51111 Costo Ventas Matriz 7 / Crédito 11511 Inventario Subs. 7.\n\nE4 - UIR INVENTARIOS:\nInventario final Subs. = 4 (precio transferencia). Costo real = 4 × (7/10) = 2.8. UIR = 4 - 2.8 = 1.2.\nEliminación UIR: Débito 41111 Ventas Internas 1.2 / Crédito 11511 Inventario Subs. 1.2.\nImpuesto Diferido UIR: Activo Imp. Dif. = 1.2 × 30% = 0.36 (Débito 11811 / Crédito 61111).\n\nE5 - DIVIDENDOS INTERNOS:\nDividendos Subs. 2. Matriz acreditó Ingreso Dividendos 2.\nEliminar: Débito 41211 Ingresos Dividendos Matriz 2 / Crédito 31311 Resultados Acum. Subs. 2.\n\nRESULTADOS CONSOLIDADOS:\nIngresos: 80 (Matriz) + 30 (Subs.) - 10 (Venta interna) = 100.\nGastos: 60 + 25 - 10 (Costo venta interna) - 1.2 (UIR) = 73.8.\nUtilidad Neta Consolidada = 26.2. Goodwill = 15.",
      asiento: [
        { "cuenta": "E1: 31111 Capital Asignado (Subs.)", "debe": 10000000.00, "haber": 0 },
        { "cuenta": "E1: 31311 Resultados Acumulados (Subs.)", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "E1: 11831 Inversión en Subsidiaria (Matriz)", "debe": 0, "haber": 15000000.00 },
        { "cuenta": "E1: 12321 Goodwill", "debe": 15000000.00, "haber": 0 },
        { "cuenta": "E2: 21331 Pasivo Subsidiaria (Cuenta Corriente)", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "E2: 11331 Activo Matriz (Cuenta Corriente)", "debe": 0, "haber": 5000000.00 },
        { "cuenta": "E3: 41111 Ventas Matriz (Eliminación)", "debe": 10000000.00, "haber": 0 },
        { "cuenta": "E3: 51111 Costo Ventas Subsidiaria (Eliminación)", "debe": 0, "haber": 10000000.00 },
        { "cuenta": "E3: 51111 Costo Ventas Matriz (Eliminación)", "debe": 7000000.00, "haber": 0 },
        { "cuenta": "E3: 11511 Inventario Subsidiaria (Eliminación Costo)", "debe": 0, "haber": 7000000.00 },
        { "cuenta": "E4: 41111 Ventas Internas (UIR)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "E4: 11511 Inventario Subsidiaria (UIR)", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "E4: 11811 Activo Imp. Dif. (UIR 30%)", "debe": 360000.00, "haber": 0 },
        { "cuenta": "E4: 61111 Gasto IR Diferido", "debe": 0, "haber": 360000.00 },
        { "cuenta": "E5: 41211 Ingresos Dividendos Matriz", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "E5: 31311 Resultados Acumulados Subsidiaria", "debe": 0, "haber": 2000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Goodwill Consolidado", "debe": [], "haber": [], "saldo": "C$ 15,000,000.00" },
        { "cuenta": "UIR Eliminada", "debe": [], "haber": [], "saldo": "C$ 1,200,000.00" },
        { "cuenta": "Activo Imp. Diferido UIR", "debe": ["360,000.00"], "haber": [], "saldo": "Deudor: C$ 360,000.00" },
        { "cuenta": "Ingresos Consolidados", "debe": [], "haber": [], "saldo": "C$ 100,000,000.00" },
        { "cuenta": "Utilidad Neta Consolidada", "debe": [], "haber": [], "saldo": "C$ 26,200,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Consolidación con Participación No Controladora (80% - INC 20%)",
      enunciado: "Matriz tiene 80% Subsidiaria. Datos 31-dic (C$ millones):\nMATRIZ: Activo 100; Patrimonio 60; Inversión Subs. 40 (80%). Ingresos 80; Gastos 60; Utilidad 20.\nSUBSIDIARIA (100%): Activo 50; Patrimonio 20 (Capital 15 + Res. Acum. 5); Ingresos 40; Gastos 30; Utilidad Neta 10.\nInversión Matriz = 40 (80% de 50). Patrimonio Subsidiaria = 20. Goodwill = 40 - (20 × 80%) = 40 - 16 = 24.\nINC = 20% Subsidiaria. Ventas Matriz a Subs. 8 (costo 5). Subs. vendió 50% a terceros. Inv. final Subs. 3 (con UIR). Dividendos Subs. 2.\nElabore consolidación con columna INC y Patrimonio INC en Balance Consolidado.",
      explicacion: "CONSOLIDACIÓN 80/20:\nE1: Goodwill = Inversión 40 - (Patrimonio Subs. 20 × 80%) = 40 - 16 = 24.\n   Débito Capital Asignado 20 + Res. Acum. 5 = 25 / Crédito Inversión 40.\n   Goodwill = 40 - 25 = 15? No: Inversión 40 - (Patrimonio 20 × 80% = 16) = 24. Correcto.\n   Asiento E1: Débito Capital 20 + Res. Acum. 5 = 25 / Crédito Inversión 40. Goodwill = 24 (Débito 12321 / Crédito Inversión).\n\nINC (20%):\nPatrimonio INC = 20% × Patrimonio Neto Subsidiaria Consolidada.\n   Patrimonio Subs. Consolidado = Patrimonio Libros 20 - Dividendos 2 + Utilidad 10 - Ajustes = 28 (aprox).\n   Patrimonio INC = 20% × 28 = 5.6.\nResultado INC = 20% × Utilidad Neta Subs. Consolidada.\n   Utilidad Subs. Consolidada = Utilidad 10 - Ajustes (UIR, etc.) = 9.2 (aprox).\n   Resultado INC = 20% × 9.2 = 1.84.\n\nBALANCE CONSOLIDADO:\nPatrimonio: Capital Matriz + Res. Acum. Matriz + Patrimonio INC (línea separada).\nRESULTADOS: Utilidad Neta Consolidada = Utilidad Matriz + Utilidad Subs. Consolidada. Resultado INC = línea separada.\n\nE3 Ventas Internas 8 (costo 5). Subs. vendió 50% (4). Inv. final 3.\nE4 UIR: Inv. final 3 × (3/8 margen) = 1.125 UIR.\nE5 Dividendos 2: Eliminar Ingreso Matriz vs. Patrimonio Subs.",
      asiento: [
        { "cuenta": "E1: 31111 Capital Asignado (Subs.)", "debe": 20000000.00, "haber": 0 },
        { "cuenta": "E1: 31311 Resultados Acumulados (Subs.)", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "E1: 11831 Inversión en Subsidiaria (Matriz)", "debe": 0, "haber": 40000000.00 },
        { "cuenta": "E1: 12321 Goodwill", "debe": 24000000.00, "haber": 0 },
        { "cuenta": "31411 - Intereses No Controladores (Patrimonio INC)", "debe": 0, "haber": 5600000.00 },
        { "cuenta": "E3: 41111 Ventas Matriz (Eliminación)", "debe": 8000000.00, "haber": 0 },
        { "cuenta": "E3: 51111 Costo Ventas Subsidiaria", "debe": 0, "haber": 8000000.00 },
        { "cuenta": "E4: 41111 Ventas Internas (UIR)", "debe": 1500000.00, "haber": 0 },
        { "cuenta": "E4: 11511 Inventario Subsidiaria (UIR)", "debe": 0, "haber": 1500000.00 }
      ],
      cuentasT: [
        { "cuenta": "Goodwill Consolidado", "debe": [], "haber": [], "saldo": "C$ 24,000,000.00" },
        { "cuenta": "Patrimonio INC (20%)", "debe": [], "haber": [], "saldo": "C$ 5,600,000.00 (Línea separada Patrimonio)" },
        { "cuenta": "Resultado INC (20% Utilidad Subs.)", "debe": [], "haber": [], "saldo": "C$ 1,840,000.00 (Línea separada Resultados)" },
        { "cuenta": "UIR Eliminada", "debe": [], "haber": [], "saldo": "C$ 1,500,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Consolidación Multinivel (Matriz -> Subsidiaria A -> Subsidiaria B)",
      enunciado: "Grupo: Matriz (100% Subsidiaria A) -> Subsidiaria A (100% Subsidiaria B). Datos 31-dic:\nMATRIZ: Activo 100; Inversión Subsidiaria A 50.\nSUBSIDIARIA A: Activo 60; Inversión Subsidiaria B 30; Patrimonio 30.\nSUBSIDIARIA B: Activo 20; Patrimonio 15.\nInversión A en B = 30. Patrimonio B = 15. Goodwill A->B = 30 - 15 = 15.\nInversión Matriz en A = 50. Patrimonio A (incluye inversión en B a costo 30) = 30. Goodwill Matriz->A = 50 - 30 = 20.\nVentas A a B: 10 (costo 7). B vendió 60% a terceros. Inv. final B = 3 (con UIR).\nElabore consolidación multinivel (enfoque 'bottom-up': primero consolida A+B, luego Matriz + A consolidada).",
      explicacion: "CONSOLIDACIÓN MULTINIVEL (BOTTOM-UP):\n\nPASO 1: Consolidar A + B (A es matriz de B).\n   A (Matriz) 100% B.\n   Inversión A en B = 30. Patrimonio B = 15. Goodwill A->B = 15.\n   Eliminar Inversión A en B 30 vs. Patrimonio B 15 -> Goodwill 15.\n   Ventas A->B: 10 (costo 7). UIR en inv. final B.\n   Resultado: Estados Consolidados A+B (A Consolidada).\n   Patrimonio A Consolidada = Patrimonio A 30 + Utilidad B - Dividendos B + Goodwill 15.\n\nPASO 2: Consolidar Matriz + A Consolidada.\n   Matriz 100% A Consolidada.\n   Inversión Matriz en A = 50. Patrimonio A Consolidada = (Patrimonio A 30 - Inversión B 30 + Patrimonio B 15 + Goodwill A->B 15) = 30.\n   Goodwill Matriz->A = Inversión 50 - Patrimonio A Consolidada 30 = 20.\n   Goodwill TOTAL Consolidado = Goodwill Matriz->A (20) + Goodwill A->B (15) = 35.\n\nELIMINACIONES NIVEL 2:\n- Eliminar Inversión Matriz en A (50) vs. Patrimonio A Consolidada (30) -> Goodwill 20.\n- Eliminar saldos recíprocos Matriz-A.\n- Ventas Matriz -> A (si hay).\n- Dividendos A -> Matriz.\n\nGoodwill TOTAL Consolidado = 20 (Matriz->A) + 15 (A->B) = 35.\nPatrimonio Consolidado Final = Patrimonio Matriz + Resultados Acum. Matriz + Goodwill Total 35 + Ajustes.",
      asiento: [
        { "cuenta": "E1 (A->B): 31111 Capital Asignado B + 31311 Res. Acum. B", "debe": 15000000.00, "haber": 0 },
        { "cuenta": "E1 (A->B): 11831 Inversión A en B", "debe": 0, "haber": 30000000.00 },
        { "cuenta": "Goodwill A->B", "debe": 15000000.00, "haber": 0 },
        { "cuenta": "E1 (Matriz->A Consol.): 31111 Capital Asignado A Consol. + 31311 Res. Acum. A Consol.", "debe": 30000000.00, "haber": 0 },
        { "cuenta": "E1 (Matriz->A): 11831 Inversión Matriz en A", "debe": 0, "haber": 50000000.00 },
        { "cuenta": "Goodwill Matriz->A", "debe": 20000000.00, "haber": 0 },
        { "cuenta": "Goodwill Total Consolidado (20 + 15)", "debe": 35000000.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "Goodwill A->B (Nivel 1)", "debe": [], "haber": [], "saldo": "C$ 15,000,000.00" },
        { "cuenta": "Goodwill Matriz->A (Nivel 2)", "debe": [], "haber": [], "saldo": "C$ 20,000,000.00" },
        { "cuenta": "Goodwill TOTAL Consolidado", "debe": [], "haber": [], "saldo": "C$ 35,000,000.00" },
        { "cuenta": "Enfoque Bottom-Up", "debe": [], "haber": [], "saldo": "Primero consolida nivel inferior, luego sube" }
      ]
    },
    {
      titulo: "Caso 4: Conversión de Moneda Extranjera Previa a Consolidación (NIC 21)",
      enunciado: "Matriz (Nicaragua, moneda funcional C$) tiene Subsidiaria 100% en Costa Rica (moneda funcional USD). Subsidiaria reporta 31-dic (USD): Activo Total 2,000,000 USD; Patrimonio 1,200,000 USD; Ingresos 3,000,000 USD; Utilidad Neta 200,000 USD. Tasas cambio BCN: Promedio año 36.50 C$/USD; Cierre 31-dic 37.00 C$/USD; Histórica (capital) 35.00 C$/USD. Convierta EEFF Subsidiaria a C$ (moneda presentación) y consolide con Matriz (Activo 100M C$, Patrimonio 60M C$).",
      explicacion: "CONVERSIÓN NIC 21 (Moneda Funcional USD -> Moneda Presentación C$):\n1. Activos y Pasivos (Balance): Tasa CIERRE 31-dic (37.00).\n2. Patrimonio (Capital, Reservas): Tasa HISTÓRICA (fecha aporte). Supongamos 35.00.\n3. Resultados (Ingresos, Gastos, Utilidad): Tasa PROMEDIO año (36.50).\n4. Diferencia de Conversión -> ORI (Otro Resultado Integral) -> Patrimonio (Reserva Conversión).\n\nCÁLCULOS (USD -> C$):\nActivos/Pasivos: × 37.00. Activo Total = 2,000,000 × 37 = 74,000,000 C$.\nPatrimonio (Capital/Reservas): × 35.00 (histórica). Patrimonio = 1,200,000 × 35 = 42,000,000 C$.\nResultados: × 36.50 (promedio). Ingresos = 3,000,000 × 36.50 = 109,500,000 C$. Utilidad = 200,000 × 36.50 = 7,300,000 C$.\nDiferencia Conversión = Patrimonio convertido cierre (74M - Pasivos) - Patrimonio histórico = ORI.\n\nCONSOLIDACIÓN:\nMatriz (C$) + Subsidiaria Convertida (C$) -> Eliminaciones normales (ya misma moneda).\nGoodwill: Si Inversión Matriz en Subs. = 40M C$ (histórica), Patrimonio Subs. Convertido = 42M C$. Goodwill = Inversión - Patrimonio = -2M (revisar).",
      asiento: [
        { "cuenta": "Activos Subsidiaria (USD × 37.00)", "debe": 74000000.00, "haber": 0 },
        { "cuenta": "Pasivos Subsidiaria (USD × 37.00)", "debe": 0, "haber": 40000000.00 },
        { "cuenta": "Patrimonio (Capital/Reservas × 35.00 Histórica)", "debe": 0, "haber": 42000000.00 },
        { "cuenta": "Ingresos (USD × 36.50 Promedio)", "debe": 109500000.00, "haber": 0 },
        { "cuenta": "Gastos (USD × 36.50 Promedio)", "debe": 72000000.00, "haber": 0 },
        { "cuenta": "Utilidad Neta (USD × 36.50)", "debe": 7300000.00, "haber": 0 },
        { "cuenta": "31421 - Reserva por Conversión de Moneda (ORI)", "debe": 0, "haber": 3000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Activo Total Convertido (2M USD × 37)", "debe": [], "haber": [], "saldo": "C$ 74,000,000.00" },
        { "cuenta": "Patrimonio Convertido (1.2M USD × 35 Hist.)", "debe": [], "haber": [], "saldo": "C$ 42,000,000.00" },
        { "cuenta": "Utilidad Neta Convertida (200k USD × 36.50)", "debe": [], "haber": [], "saldo": "C$ 7,300,000.00" },
        { "cuenta": "Diferencia Conversión (ORI)", "debe": [], "haber": [], "saldo": "C$ 3,000,000.00 (Patrimonio 31421)" }
      ]
    },
    {
      titulo: "Caso 5: Consolidación con Políticas No Uniformes y Ajustes de Uniformidad",
      enunciado: "Matriz (Política: Depreciación Línea Recta, Provisiones Antigüedad 1%/3%/10%/25%/50%, Inventarios PEPS). Subsidiaria 100% (Política: Depreciación Suma Dígitos, Provisiones 0.5%/2%/5%/15%/40%, Inventarios Promedio Ponderado). Datos 31-dic:\nMatriz: Dep. Acum. 500,000; Provisión CxC 100,000; Inv. Final PEPS 500,000.\nSubsidiaria: Dep. Acum. 350,000 (Suma Dígitos); Provisión CxC 60,000 (antigüedad laxa); Inv. Final Prom. Pond. 300,000.\nUniformar a políticas Matriz: Recalcular Dep. Subs. Línea Recta = 450,000; Provisión CxC matriz = 120,000; Inv. PEPS = 320,000. Calcule ajustes de uniformidad E6 y efecto en Goodwill/Resultados.",
      explicacion: "AJUSTES DE UNIFORMIDAD E6 (Antes de eliminaciones E1-E5):\n1. DEPRECIACIÓN: Subs. usa Suma Dígitos (350k). Matriz usa Línea Recta (450k).\n   Ajuste: Débito 61112 Gasto Depreciación 100,000 / Crédito 12191 Dep. Acum. Subs. 100,000.\n   (Aumenta gasto, reduce Utilidad Subs., reduce Patrimonio Subs., aumenta Goodwill en E1).\n\n2. PROVISIÓN CxC: Subs. 60k (laxa). Matriz 120k (estricta).\n   Ajuste: Débito 61114 Gasto Provisión 60,000 / Crédito 11319 Provisión CxC Subs. 60,000.\n\n3. INVENTARIOS: Subs. Promedio Ponderado 300k. Matriz PEPS 320k.\n   Ajuste: Débito 11511 Inventario Subs. 20,000 / Crédito 51111 Costo Ventas 20,000 (o 61111).\n   (PEPS suele dar inventario mayor en inflación).\n\nEFECTO EN CONSOLIDACIÓN (E1):\nPatrimonio Subs. ajustado = Patrimonio original - 100k (dep.) - 60k (prov.) + 20k (inv.) = -140k.\nGoodwill en E1 = Inversión Matriz - Patrimonio Subs. Ajustado.\nSi Goodwill original era 100, ahora = Original + 140k (patrimonio menor -> goodwill mayor).\n\nImpuesto Diferido: Diferencias temporales por ajustes -> Activo/Pasivo Imp. Dif. (30%).",
      asiento: [
        { "cuenta": "E6-1: 61112 Gasto Depreciación (Ajuste Línea Recta)", "debe": 100000.00, "haber": 0 },
        { "cuenta": "E6-1: 12191 Depreciación Acumulada Subsidiaria", "debe": 0, "haber": 100000.00 },
        { "cuenta": "E6-2: 61114 Gasto Provisión CxC (Ajuste)", "debe": 60000.00, "haber": 0 },
        { "cuenta": "E6-2: 11319 Provisión CxC Subsidiaria", "debe": 0, "haber": 60000.00 },
        { "cuenta": "E6-3: 11511 Inventario Subsidiaria (Ajuste PEPS)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "E6-3: 51111 Costo de Ventas (Ajuste Inv.)", "debe": 0, "haber": 20000.00 },
        { "cuenta": "Efecto Goodwill: 12321 Goodwill (Incremento por Patrimonio menor)", "debe": 140000.00, "haber": 0 },
        { "cuenta": "31311 Resultados Acumulados Subsidiaria (Reducción)", "debe": 140000.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "Ajuste Depreciación (Suma Dígitos -> Línea Recta)", "debe": ["100,000.00"], "haber": [], "saldo": "Gasto +100,000" },
        { "cuenta": "Ajuste Provisión CxC (Laxa -> Estricta)", "debe": ["60,000.00"], "haber": [], "saldo": "Gasto +60,000" },
        { "cuenta": "Ajuste Inventario (Promedio -> PEPS)", "debe": ["20,000.00"], "haber": [], "saldo": "Activo +20,000" },
        { "cuenta": "Impacto Goodwill (Patrimonio -140k)", "debe": [], "haber": [], "saldo": "Goodwill +140,000" },
        { "cuenta": "Utilidad Subsidiaria Ajustada", "debe": [], "haber": [], "saldo": "-140,000 (menor)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "adv-sup-u3-q1",
      pregunta: "¿Cuál es el orden lógico correcto de las eliminaciones en la hoja de trabajo de consolidación?",
      opciones: [
        "E1: Saldos recíprocos, E2: Inversión vs Patrimonio, E3: UIR, E4: Transacciones, E5: Dividendos",
        "E1: Inversión vs Patrimonio, E2: Saldos recíprocos, E3: Transacciones, E4: UIR, E5: Dividendos",
        "E1: Dividendos, E2: UIR, E3: Transacciones, E4: Saldos recíprocos, E5: Inversión vs Patrimonio",
        "No hay orden fijo, se pueden hacer en cualquier orden"
      ],
      respuestaCorrecta: 1,
      explicacion: "Orden lógico: E1 Inversión vs Patrimonio (genera Goodwill), E2 Saldos recíprocos, E3 Transacciones intercompañía, E4 UIR, E5 Dividendos internos. Luego ajustes uniformidad e impuesto diferido."
    },
    {
      id: "adv-sup-u3-q2",
      pregunta: "En la consolidación, ¿qué porcentaje de las transacciones intercompañía se elimina aunque la Matriz tenga solo 80% de la Subsidiaria?",
      opciones: [
        "80%",
        "20%",
        "100%",
        "0% (no se eliminan)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las eliminaciones son AL 100% de la transacción intercompañía, independientemente del % de participación. La parte del INC se absorbe vía la asignación de Patrimonio/Resultado INC."
    },
    {
      id: "adv-sup-u3-q3",
      pregunta: "¿Qué asiento elimina la Utilidad Interna No Realizada (UIR) en inventarios de la Subsidiaria?",
      opciones: [
        "Débito 11511 Inventario / Crédito 41111 Ventas",
        "Débito 41111 Ventas Internas / Crédito 11511 Inventario Subsidiaria",
        "Débito 51111 Costo Ventas / Crédito 11511 Inventario",
        "Débito 11511 Inventario / Crédito 41111 Ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Eliminación UIR: Débito 41111 Ventas Internas (o 31111 Resultados Acum.) / Crédito 11511 Inventario Subsidiaria (margen no realizado en stock final)."
    },
    {
      id: "adv-sup-u3-q4",
      pregunta: "En consolidación con INC (ej. 80/20), ¿cómo se presenta el Patrimonio de los Intereses No Controladores en el Balance General Consolidado?",
      opciones: [
        "Sumado al Capital de la Matriz",
        "Como una línea SEPARADA dentro del Patrimonio Consolidado",
        "Como Pasivo No Corriente",
        "No se presenta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Patrimonio INC = línea separada dentro del Patrimonio Consolidado (entre Patrimonio Matriz y Total Patrimonio)."
    },
    {
      id: "adv-sup-u3-q5",
      pregunta: "En consolidación multinivel (Matriz -> Subsidiaria A -> Subsidiaria B), ¿qué enfoque se recomienda?",
      opciones: [
        "Top-down (empezar por Matriz)",
        "Bottom-up (primero consolidar nivel inferior A+B, luego Matriz + A consolidada)",
        "Consolidar todas a la vez en una sola hoja",
        "No se puede consolidar multinivel"
      ],
      respuestaCorrecta: 1,
      explicacion: "Enfoque Bottom-Up: Primero consolida el nivel más bajo (A+B), obtiene Estados Consolidados de A, luego consolida Matriz + A Consolidada. Evita errores de doble conteo."
    },
    {
      id: "adv-sup-u3-q6",
      pregunta: "Según NIC 21, al convertir EEFF de una subsidiaria de moneda funcional USD a moneda de presentación C$, ¿qué tasa se usa para los Ingresos y Gastos?",
      opciones: [
        "Tasa de cierre (31-dic)",
        "Tasa histórica (fecha transacción)",
        "Tasa promedio del período",
        "Tasa de apertura (1-ene)"
      ],
      respuestaCorrecta: 2,
      explicacion: "NIC 21: Ingresos y Gastos (Estado Resultados) -> Tasa PROMEDIO del período. Activos/Pasivos -> Tasa CIERRE. Patrimonio (Capital/Reservas) -> Tasa HISTÓRICA. Diferencia -> ORI."
    },
    {
      id: "adv-sup-u3-q6",
      pregunta: "En la consolidación, las políticas contables de la Matriz y Subsidiarias deben ser:",
      opciones: [
        "Diferentes según cada país",
        "Uniformes (ajustadas antes de consolidar vía E6)",
        "Las que cada una elija",
        "Solo uniformes en depreciación"
      ],
      respuestaCorrecta: 1,
      explicacion: "Políticas contables DEBEN ser uniformes en el grupo. Si difieren, se ajustan ANTES de consolidar mediante asientos E6 (Ajustes de Uniformidad) en la Hoja de Trabajo."
    },
    {
      id: "adv-sup-u3-q7",
      pregunta: "En la consolidación, la Utilidad Interna No Realizada (UIR) en inventarios genera una diferencia temporal que origina:",
      opciones: [
        "Pasivo por Impuesto Diferido",
        "Activo por Impuesto Diferido (UIR × 30%)",
        "No genera impuesto diferido",
        "Gasto IR Corriente inmediato"
      ],
      respuestaCorrecta: 1,
      explicacion: "UIR: Eliminación contable reduce inventario/ganancia, pero fiscalmente no se deduce hasta venderse -> Diferencia temporal DEDUCIBLE futura -> ACTIVO por Impuesto Diferido = UIR × 30%."
    },
    {
      id: "adv-sup-u3-q7",
      pregunta: "En consolidación con INC (80/20), el Resultado de los Intereses No Controladores se presenta en el Estado de Resultados Consolidado como:",
      opciones: [
        "Parte de la Utilidad Neta de la Matriz",
        "Una LÍNEA SEPARADA después de la Utilidad Neta Consolidada",
        "Reducción de los Gastos de la Matriz",
        "No se presenta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Resultado INC = línea separada en Estado Resultados Consolidado (después de Utilidad Neta Consolidada, antes de Utilidad Neta Total Grupo). Patrimonio INC = línea separada en Patrimonio Consolidado."
    },
    {
      id: "adv-sup-u3-q8",
      pregunta: "En la conversión de moneda (NIC 21), la diferencia de conversión que surge al convertir el Patrimonio al tipo de cierre vs. histórico se registra en:",
      opciones: [
        "Resultados del período",
        "Otro Resultado Integral (ORI) -> Patrimonio (Reserva Conversión)",
        "Goodwill",
        "Cuenta de Puente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia de conversión (tipo cierre vs. histórico/promedio) -> ORI -> Patrimonio (Reserva por Conversión de Moneda 31421). No pasa por P&G."
    },
    {
      id: "adv-sup-u3-q9",
      pregunta: "En la consolidación, los dividendos declarados por la Subsidiaria a la Matriz se eliminan mediante:",
      opciones: [
        "Débito 11311 Clientes / Crédito 41211 Ingresos Dividendos",
        "Débito 41211 Ingresos Dividendos Matriz / Crédito 31311 Resultados Acumulados Subsidiaria",
        "Débito 11331 Cuenta Corriente / Crédito 41211 Ingresos",
        "No se eliminan, son ingreso real"
      ],
      respuestaCorrecta: 1,
      explicacion: "Dividendos internos: Débito 41211 Ingresos Dividendos Matriz / Crédito 31311 Resultados Acumulados Subsidiaria. No son ingreso para el grupo."
    },
    {
      id: "adv-sup-u3-q10",
      pregunta: "Si la Subsidiaria tiene políticas contables diferentes (ej. depreciación Suma Dígitos vs. Línea Recta Matriz), ¿qué se hace ANTES de consolidar?",
      opciones: [
        "Se consolida tal cual",
        "Se ajustan las políticas de la Subsidiaria a las de la Matriz mediante asientos E6 (Uniformidad)",
        "Se promedian las políticas",
        "Se usa la política de la Subsidiaria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Políticas deben ser uniformes. Se ajustan vía asientos E6 (Uniformidad) en Hoja de Trabajo ANTES de eliminaciones E1-E5. Ej: Recalcular dep. Subsidiaria a Línea Recta, ajustar provisión, inventarios."
    },
    {
      id: "adv-sup-u3-q10",
      pregunta: "En la consolidación, el Impuesto Diferido generado por la eliminación de UIR (30% × UIR) se registra como:",
      opciones: [
        "Pasivo por Impuesto Diferido",
        "Activo por Impuesto Diferido (Débito 11811 / Crédito 61111 Gasto IR Diferido Ingreso)",
        "Gasto IR Corriente",
        "No se registra"
      ],
      respuestaCorrecta: 1,
      explicacion: "UIR: Eliminación contable reduce inventario/ganancia, pero fiscalmente no se deduce hasta venderse -> Diferencia temporal DEDUCIBLE futura -> ACTIVO Imp. Diferido = UIR × 30%."
    },
    {
      id: "adv-sup-u3-q11",
      pregunta: "En la consolidación, ¿cómo se calcula el Patrimonio de los Intereses No Controladores (INC) en el Balance Consolidado?",
      opciones: [
        "INC % × Patrimonio Neto Subsidiaria (Libros)",
        "INC % × Patrimonio Neto Subsidiaria CONSOLIDADA (tras eliminaciones)",
        "INC % × Activo Total Subsidiaria",
        "INC % × Capital Social Subsidiaria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Patrimonio INC = % INC × Patrimonio Neto Subsidiaria CONSOLIDADA (tras todas las eliminaciones E1-E8). Resultado INC = % INC × Utilidad Neta Subsidiaria Consolidada."
    },
    {
      id: "adv-sup-u3-q12",
      pregunta: "En la consolidación, la diferencia de conversión de moneda (NIC 21) de una subsidiaria extranjera se registra en:",
      opciones: [
        "Utilidad Neta del período",
        "Otro Resultado Integral (ORI) -> Patrimonio (Reserva Conversión 31421)",
        "Goodwill",
        "Cuenta de Puente (99999)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia de conversión (tipo cierre vs. histórico/promedio) -> ORI -> Patrimonio (Reserva por Conversión 31421). No pasa por P&G."
    }
  ]
};