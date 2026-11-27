export const unidad1 = {
  id: "adv-sup-u1",
  numero: 1,
  titulo: "Agencias y Sucursales (Contabilidad Recíproca y Envío de Mercancías)",
  subtitulo: "Contabilización de operaciones entre Casa Matriz y Agencias/Sucursales, envíos a precio de costo vs. precio de venta, conciliación de cuentas recíprocas y eliminación en estados consolidados",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Concepto y Clasificación:\nUna AGENCIA es una extensión de la casa matriz sin personalidad jurídica propia, que opera en nombre y por cuenta de la matriz. Una SUCURSAL tiene cierta autonomía operativa pero tampoco personalidad jurídica independiente (en Nicaragua, ambas dependen de la matriz). La contabilidad recíproca registra las operaciones entre matriz y agencias/sucursales mediante cuentas espejo: En Matriz -> 'Inversión en Agencia X' (Activo, 11831) y 'Agencia X - Cuenta Corriente' (Activo/Pasivo, 11331/21331). En Agencia -> 'Casa Matriz - Cuenta Corriente' (Activo/Pasivo, 11331/21331) y 'Capital Asignado por Matriz' (Patrimonio, 31111)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Normativa Nicaragua: Agencias y Sucursales (Código Comercio, Ley 822)",
      contenido: "• Código de Comercio Arts. 28-48: Las agencias/sucursales deben llevar contabilidad separada pero consolidable con la matriz. Libros obligatorios (Diario, Mayor, Inventarios y Balances) por cada establecimiento.\n• Ley 822 Art. 39: Los gastos de la agencia/sucursal son deducibles para la matriz si están debidamente documentados y vinculados a renta gravada.\n• Retenciones: La agencia actúa como agente de retención de la matriz (IVA, IR) usando el RUC de la matriz.\n• IVA: Las transferencias de mercancías entre matriz y agencia NO generan IVA (son traspasos internos, no ventas). Solo la venta final al cliente genera IVA 15%."
    },
    {
      tipo: "parrafo",
      contenido: "2. Envío de Mercancías: Precio de Costo vs. Precio de Venta:\n• ENVÍO A PRECIO DE COSTO: Matriz envía mercancía a agencia al costo histórico (sin utilidad). Asiento Matriz: Débito 11331 Agencia - Cuenta Corriente / Crédito 11511 Inventario (o 51111 Costo Ventas si se trata como venta interna). Agencia: Débito 11511 Inventario / Crédito 21331 Casa Matriz. Ventaja: Simplicidad, no hay utilidad interna que eliminar.\n• ENVÍO A PRECIO DE VENTA (Precio de Transferencia): Matriz envía a precio de venta al público (incluye margen). Matriz: Débito 11331 Agencia / Crédito 41111 Ventas Internas (o 41121 Ventas a Agencias) + 21541 IVA Débito. Agencia: Débito 11511 Inventario + 11711 IVA Crédito / Crédito 21331 Casa Matriz. Problema: Genera UTILIDAD INTERNA NO REALIZADA (UIR) que debe ELIMINARSE en consolidación (ajuste: Débito 41111 Ventas Internas / Crédito 11511 Inventario Agencia por el margen no realizado en inventario final de agencia)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Método Recomendado: Precio de Costo + Ajuste de Utilidad en Consolidación",
      contenido: "La práctica profesional nicaragüense prefiere enviar a PRECIO DE COSTO para evitar UIR. Si se usa precio de venta (común en franquicias), la eliminación de UIR en consolidación es: Débito 41111 Ventas Internas (o 31111 Resultados Acumulados si es de años anteriores) / Crédito 11511 Inventario Agencia (margen no realizado en stock final). Fórmula UIR = Inventario Final Agencia × (Margen % / (1 + Margen %))."
    },
    {
      tipo: "parrafo",
      contenido: "3. Conciliación de Cuentas Recíprocas:\nAl cierre mensual/anual, los saldos de 'Casa Matriz - Cuenta Corriente' (en agencia) y 'Agencia - Cuenta Corriente' (en matriz) DEBEN SER IGUALES EN MONTO Y OPUESTOS EN NATURALEZA (uno deudor, otro acreedor). Diferencias surgen por: (a) Cheques en tránsito (matriz envió cheque, agencia no recibió), (b) Mercancías en tránsito (matriz despachó, agencia no recibió), (c) Gastos pagados por matriz por cuenta de agencia no avisados, (d) Ventas de agencia depositadas en cuenta matriz no notificadas, (e) Errores de registro. La conciliación debe hacerse mensualmente y documentarse en Acta de Conciliación firmada por contadores de ambas partes."
    },
    {
      tipo: "parrafo",
      contenido: "4. Estados Financieros Consolidados (Eliminación Recíproca):\nAl consolidar Matriz + Agencias/Sucursales (NIC 27 / NIIF PYMES Secc. 9):\n1. Eliminar inversión de matriz en agencias contra patrimonio de agencias (Capital Asignado + Resultados Acumulados Agencia).\n2. Eliminar saldos recíprocos (Cuentas Corrientes Matriz-Agencia) en su totalidad.\n3. Eliminar utilidad interna no realizada (UIR) en inventarios de agencias provenientes de envíos a precio de venta: Débito 41111 Ventas Internas (o 31111 si es de años anteriores) / Crédito 11511 Inventario Agencia (monto del margen no realizado).\n4. Eliminar ingresos/gastos recíprocos (alquileres, intereses, comisiones, servicios) entre matriz y agencias.\n5. Uniformizar políticas contables (depreciación, provisión, valoración inventarios).\n6. Presentar Estado de Situación Financiera Consolidado, Estado de Resultados Consolidado, etc., como si fuera una sola entidad económica."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Envío de Mercancías a Precio de Costo y Conciliación Recíproca",
      enunciado: "Casa Matriz (Managua) envía a Agencia León mercancía costo C$ 500,000.00 (precio costo). Agencia vende 60% en el mes a precio público C$ 900,000.00 + IVA 15%. Al cierre, conciliación: Matriz registra Cuenta Corriente Agencia C$ 500,000 (deudor). Agencia registra Cuenta Corriente Matriz C$ 480,000 (acreedor). Diferencia C$ 20,000: cheque de Agencia a Matriz C$ 20,000 en tránsito. Registre asientos en ambos y conciliación.",
      explicacion: "MATRIZ:\n1. Envío: Débito 11331 Agencia León - Cuenta Corriente 500,000 / Crédito 11511 Inventario 500,000.\n2. Cheque recibido (en tránsito): Débito 11131 Bancos 20,000 / Crédito 11331 Agencia 20,000.\nSaldo final Matriz: 500,000 - 20,000 = 480,000 (deudor).\n\nAGENCIA:\n1. Recepción: Débito 11511 Inventario 500,000 / Crédito 21331 Casa Matriz 500,000.\n2. Ventas: Débito 11311 Clientes 1,035,000 (900,000 + 135,000 IVA) / Crédito 41111 Ventas 900,000 + 21541 IVA Débito 135,000.\n   Costo venta: Débito 51111 Costo Ventas 300,000 (60% × 500,000) / Crédito 11511 Inventario 300,000.\n3. Cheque enviado (en tránsito): Débito 21331 Casa Matriz 20,000 / Crédito 11131 Bancos 20,000.\nSaldo final Agencia: 500,000 - 20,000 = 480,000 (acreedor).\n\nCONCILIACIÓN: Matriz 480,000 (deudor) = Agencia 480,000 (acreedor). CUADRA.",
      asiento: [
        { "cuenta": "11331 - Agencia León - Cuenta Corriente (Envío)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías (Salida)", "debe": 0, "haber": 500000.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia León - Cuenta Corriente (Cheque recibido)", "debe": 0, "haber": 20000.00 },
        { "cuenta": "11511 - Inventario de Mercaderías (Recepción Agencia)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (Recepción)", "debe": 0, "haber": 500000.00 },
        { "cuenta": "11311 - Clientes Nacionales (Ventas Agencia)", "debe": 1035000.00, "haber": 0 },
        { "cuenta": "41111 - Ventas Netas (Agencia)", "debe": 0, "haber": 900000.00 },
        { "cuenta": "21541 - IVA Débito Fiscal por Pagar 15%", "debe": 0, "haber": 135000.00 },
        { "cuenta": "51111 - Costo de Ventas (60% × 500,000)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías (Costo venta)", "debe": 0, "haber": 300000.00 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (Cheque enviado)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 20000.00 }
      ],
      cuentasT: [
        { "cuenta": "Matriz: 11331 Agencia (500,000 - 20,000)", "debe": ["500,000.00"], "haber": ["20,000.00"], "saldo": "Deudor: C$ 480,000.00" },
        { "cuenta": "Agencia: 21331 Matriz (500,000 - 20,000)", "debe": ["20,000.00"], "haber": ["500,000.00"], "saldo": "Acreedor: C$ 480,000.00" },
        { "cuenta": "CONCILIACIÓN", "debe": [], "haber": [], "saldo": "480,000 (Deudor Matriz) = 480,000 (Acreedor Agencia) ✓" }
      ]
    },
    {
      titulo: "Caso 2: Envío a Precio de Venta y Eliminación de Utilidad Interna No Realizada (UIR)",
      enunciado: "Matriz envía a Agencia Granada mercancía a PRECIO DE VENTA: Costo C$ 800,000, Precio venta C$ 1,200,000 (margen 50% sobre costo). Agencia vende 70% en el mes. Inventario final Agencia = 30% × 1,200,000 = C$ 360,000 (precio venta). Calcule UIR y asiento de eliminación en consolidación.",
      explicacion: "1. Margen % sobre precio venta = (1,200,000 - 800,000) / 1,200,000 = 33.33%.\n2. Inventario final Agencia (precio venta) = C$ 360,000.\n3. UIR = Inventario Final × % Margen = 360,000 × 33.33% = C$ 120,000.\n   (Verificación: Costo real inventario = 360,000 - 120,000 = 240,000. Costo original = 800,000 × 30% = 240,000. OK).\n4. Eliminación en Consolidación:\n   Débito 41111 Ventas Internas (o 31111 Resultados Acum. si años ant.) 120,000\n   Crédito 11511 Inventario Agencia 120,000\n   (Reduce inventario consolidado a costo real C$ 240,000 y elimina utilidad interna no realizada).",
      asiento: [
        { "cuenta": "11331 - Agencia Granada - Cuenta Corriente (Envío precio venta)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "41121 - Ventas a Agencias / Sucursales", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "21541 - IVA Débito Fiscal por Pagar 15%", "debe": 0, "haber": 180000.00 },
        { "cuenta": "11511 - Inventario de Mercaderías (Recepción Agencia)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "41111 - Ventas Internas (Eliminación UIR Consolidación)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías Agencia (Eliminación UIR)", "debe": 0, "haber": 120000.00 }
      ],
      cuentasT: [
        { "cuenta": "Inventario Final Agencia (Precio Venta)", "debe": [], "haber": [], "saldo": "C$ 360,000.00" },
        { "cuenta": "UIR (33.33% × 360,000)", "debe": ["120,000.00"], "haber": [], "saldo": "C$ 120,000.00 (Utilidad No Realizada)" },
        { "cuenta": "Inventario Consolidado Real (Costo)", "debe": [], "haber": [], "saldo": "C$ 240,000.00 (360,000 - 120,000)" },
        { "cuenta": "Eliminación Consolidación", "debe": ["120,000.00"], "haber": ["120,000.00"], "saldo": "C$ 0.00 (Asiento de ajuste)" }
      ]
    },
    {
      titulo: "Caso 3: Conciliación Recíproca con Diferencias Múltiples",
      enunciado: "Al 31 octubre, Matriz (Managua) y Agencia Masaya concilian. Saldos libro: Matriz 11331 Agencia = C$ 1,250,000 (Deudor). Agencia 21331 Matriz = C$ 1,180,000 (Acreedor). Diferencia C$ 70,000. Diferencias: (a) Matriz pagó seguro Agencia C$ 25,000 no avisado; (b) Agencia vendió C$ 45,000 depósito en banco Matriz no notificado; (c) Matriz cargó gasto viaje gerente Agencia C$ 15,000 no avisado; (d) Error Agencia: registró compra C$ 15,000 doble. Elabore conciliación y asientos de ajuste.",
      explicacion: "CONCILIACIÓN 31-OCT:\nSaldo Matriz (11331)                    1,250,000 (Deudor)\nSaldo Agencia (21331)                   1,180,000 (Acreedor)\nDiferencia                                70,000\n\nAJUSTES MATRIZ:\n(a) Seguro pagado por Agencia: Débito 61113 Gasto Seguro 25,000 / Crédito 11331 Agencia 25,000\n(c) Gasto viaje gerente: Débito 61111 Gasto Admin 15,000 / Crédito 11331 Agencia 15,000\nTotal ajustes Matriz: -40,000 -> Saldo ajustado = 1,210,000\n\nAJUSTES AGENCIA:\n(b) Ventas depositadas en Matriz: Débito 11131 Bancos 45,000 / Crédito 21331 Matriz 45,000\n(d) Error doble registro: Débito 21331 Matriz 15,000 / Crédito 21211 Proveedores 15,000\nTotal ajustes Agencia: -60,000 -> Saldo ajustado = 1,120,000\n\n¡NO CUADRA! Falta: Agencia registró gasto C$ 90,000 que Matriz no cargó (ej. nómina pagada por Matriz).\nAjuste faltante Matriz: Débito 61111 Gasto Nómina 90,000 / Crédito 11331 Agencia 90,000.\nSaldo FINAL: Matriz 1,120,000 = Agencia 1,120,000. CUADRA.",
      asiento: [
        { "cuenta": "61113 - Gastos de Seguros (Seguro Agencia)", "debe": 25000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia - Cuenta Corriente (Seguro)", "debe": 0, "haber": 25000.00 },
        { "cuenta": "61111 - Gastos de Administración (Viaje Gerente)", "debe": 15000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia - Cuenta Corriente (Viaje)", "debe": 0, "haber": 15000.00 },
        { "cuenta": "61111 - Gastos de Administración (Nómina Agencia pagada por Matriz)", "debe": 90000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia - Cuenta Corriente (Nómina)", "debe": 0, "haber": 90000.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 45000.00, "haber": 0 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (Depósito ventas)", "debe": 0, "haber": 45000.00 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (Error doble)", "debe": 15000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores Nacionales (Error doble)", "debe": 0, "haber": 15000.00 }
      ],
      cuentasT: [
        { "cuenta": "Matriz Inicial", "debe": [], "haber": [], "saldo": "C$ 1,250,000.00 (Deudor)" },
        { "cuenta": "Matriz Ajustes (-25k -15k -90k)", "debe": [], "haber": [], "saldo": "C$ 1,120,000.00" },
        { "cuenta": "Agencia Inicial", "debe": [], "haber": [], "saldo": "C$ 1,180,000.00 (Acreedor)" },
        { "cuenta": "Agencia Ajustes (-45k -15k)", "debe": [], "haber": [], "saldo": "C$ 1,120,000.00" },
        { "cuenta": "CONCILIACIÓN FINAL", "debe": [], "haber": [], "saldo": "C$ 1,120,000.00 = C$ 1,120,000.00 ✓" }
      ]
    },
    {
      titulo: "Caso 4: Consolidación Matriz + 2 Agencias con Eliminación Recíproca Completa",
      enunciado: "Grupo Empresarial: Matriz (Managua) + Agencia León + Agencia Estelí. Datos al 31-dic (C$):\n- Matriz: Inversión Agencia León C$ 2,000,000; Inversión Agencia Estelí C$ 1,500,000.\n- Agencia León: Capital Asignado C$ 1,800,000; Resultados Acumulados C$ 200,000; Cuenta Corriente Matriz C$ 500,000 (Acreedora).\n- Agencia Estelí: Capital Asignado C$ 1,200,000; Resultados Acumulados C$ 300,000; Cuenta Corriente Matriz C$ 300,000 (Acreedora).\n- Matriz: Cuenta Corriente Agencia León C$ 500,000 (Deudora); Cuenta Corriente Agencia Estelí C$ 300,000 (Deudora).\n- Ventas internas Matriz -> Agencias (precio costo): León C$ 800,000; Estelí C$ 600,000. No hay UIR (precio costo).\n- Dividendos declarados Agencia León C$ 100,000 (Matriz acreditó 11331 / Agencia cargó 21331).\nElabore asientos de eliminación para consolidación.",
      explicacion: "ASIENTOS DE ELIMINACIÓN CONSOLIDACIÓN:\n1. Eliminar Inversión vs. Patrimonio Agencias:\n   León: Débito 31111 Capital Asignado 1,800,000 + 31311 Resultados Acum. 200,000 / Crédito 11831 Inversión Agencia León 2,000,000.\n   Estelí: Débito 31111 Capital Asignado 1,200,000 + 31311 Resultados Acum. 300,000 / Crédito 11831 Inversión Agencia Estelí 1,500,000.\n2. Eliminar Saldos Recíprocos (Cuentas Corrientes):\n   León: Débito 21331 Matriz (en Agencia) 500,000 / Crédito 11331 Agencia (en Matriz) 500,000.\n   Estelí: Débito 21331 Matriz 300,000 / Crédito 11331 Agencia 300,000.\n3. Eliminar Dividendos Internos:\n   Débito 41211 Ingresos por Dividendos (Matriz) 100,000 / Crédito 31311 Resultados Acum. (León) 100,000.\n4. Eliminar Ventas Internas (si hubiera UIR, pero precio costo -> no hay).\n5. Uniformar políticas: Verificar depreciación, provisión, inventarios iguales en todas.",
      asiento: [
        { "cuenta": "31111 - Capital Social (Capital Asignado León)", "debe": 1800000.00, "haber": 0 },
        { "cuenta": "31311 - Resultados Acumulados (León)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Agencia León", "debe": 0, "haber": 2000000.00 },
        { "cuenta": "31111 - Capital Social (Capital Asignado Estelí)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "31311 - Resultados Acumulados (Estelí)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Agencia Estelí", "debe": 0, "haber": 1500000.00 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (León)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia León - Cuenta Corriente", "debe": 0, "haber": 500000.00 },
        { "cuenta": "21331 - Casa Matriz - Cuenta Corriente (Estelí)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "11331 - Agencia Estelí - Cuenta Corriente", "debe": 0, "haber": 300000.00 },
        { "cuenta": "41211 - Ingresos por Dividendos (Matriz)", "debe": 100000.00, "haber": 0 },
        { "cuenta": "31311 - Resultados Acumulados (León - Dividendos)", "debe": 0, "haber": 100000.00 }
      ],
      cuentasT: [
        { "cuenta": "Eliminación Inversión vs Patrimonio", "debe": ["3,500,000.00"], "haber": ["3,500,000.00"], "saldo": "0.00" },
        { "cuenta": "Eliminación Saldos Recíprocos", "debe": ["800,000.00"], "haber": ["800,000.00"], "saldo": "0.00" },
        { "cuenta": "Eliminación Dividendos Internos", "debe": ["100,000.00"], "haber": ["100,000.00"], "saldo": "0.00" },
        { "cuenta": "TOTAL ELIMINACIONES", "debe": ["4,300,000.00"], "haber": ["4,300,000.00"], "saldo": "0.00" }
      ]
    },
    {
      titulo: "Caso 5: Franquicia con Envío a Precio de Venta y Regalías",
      enunciado: "Franquiciadora 'Café Nicaragüense' (Matriz) otorga franquicia a 'Café del Norte' (Agencia) en Estelí. Envío café verde a precio de venta: Costo Matriz C$ 400,000, Precio franquicia C$ 600,000 (margen 50%). Agencia vende 80%. Regalía mensual 6% sobre ventas netas Agencia. Ventas mes Agencia: C$ 500,000 + IVA. Calcule UIR, regalía y asientos en ambos. Consolidación: elimine UIR y regalía interna.",
      explicacion: "1. Envío: Costo 400,000 -> Precio franquicia 600,000. Margen = 33.33%.\n   Inventario final Agencia = 20% × 600,000 = 120,000 (precio venta).\n   UIR = 120,000 × (200,000/600,000) = C$ 40,000.\n2. Regalía: 6% × 500,000 = C$ 30,000 + IVA 15% = C$ 34,500.\n3. Asientos Matriz:\n   Envío: Débito 11331 Agencia 600,000 / Crédito 41121 Ventas Franquicia 600,000 + 21541 IVA 90,000.\n   Regalía: Débito 11331 Agencia 34,500 / Crédito 41211 Ingresos Regalías 30,000 + 21541 IVA 4,500.\n4. Asientos Agencia:\n   Recepción: Débito 11511 Inventario 600,000 + 11711 IVA Crédito 90,000 / Crédito 21331 Matriz 690,000.\n   Regalía: Débito 61111 Gasto Regalías 30,000 + 11711 IVA Crédito 4,500 / Crédito 21331 Matriz 34,500.\n5. Consolidación: Eliminar UIR 40,000 (Débito 41111 / Crédito 11511). Eliminar Regalía interna (Débito 41211 Ingresos Regalías / Crédito 61111 Gasto Regalías 30,000 + IVA).",
      asiento: [
        { "cuenta": "11331 - Agencia - Cuenta Corriente (Envío precio venta)", "debe": 600000.00, "haber": 0 },
        { "cuenta": "41121 - Ventas a Franquiciados", "debe": 0, "haber": 600000.00 },
        { "cuenta": "21541 - IVA Débito Fiscal por Pagar 15%", "debe": 0, "haber": 90000.00 },
        { "cuenta": "11331 - Agencia - Cuenta Corriente (Regalía + IVA)", "debe": 34500.00, "haber": 0 },
        { "cuenta": "41211 - Ingresos por Regalías", "debe": 0, "haber": 30000.00 },
        { "cuenta": "21541 - IVA Débito Fiscal por Pagar 15%", "debe": 0, "haber": 4500.00 },
        { "cuenta": "41111 - Ventas Internas (Eliminación UIR Consolidación)", "debe": 40000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías (Eliminación UIR)", "debe": 0, "haber": 40000.00 },
        { "cuenta": "41211 - Ingresos por Regalías (Eliminación Consolidación)", "debe": 30000.00, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administración (Regalía Agencia)", "debe": 0, "haber": 30000.00 }
      ],
      cuentasT: [
        { "cuenta": "UIR (Inventario Final 120,000 × 33.33%)", "debe": [], "haber": [], "saldo": "C$ 40,000.00" },
        { "cuenta": "Regalía Mes (6% × 500,000)", "debe": [], "haber": [], "saldo": "C$ 30,000.00 + IVA 4,500" },
        { "cuenta": "Eliminación UIR Consolidación", "debe": ["40,000.00"], "haber": ["40,000.00"], "saldo": "0.00" },
        { "cuenta": "Eliminación Regalía Interna", "debe": ["30,000.00"], "haber": ["30,000.00"], "saldo": "0.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "adv-sup-u1-q1",
      pregunta: "¿Cuál es la diferencia contable principal entre una Agencia y una Sucursal en Nicaragua?",
      opciones: [
        "La Sucursal tiene personalidad jurídica propia; la Agencia no",
        "Ambas carecen de personalidad jurídica propia; la diferencia es operativa (autonomía)",
        "La Agencia paga IVA propio; la Sucursal usa el RUC de la Matriz",
        "No hay diferencia, son sinónimos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ni Agencia ni Sucursal tienen personalidad jurídica propia en Nicaragua (dependen de la Matriz). La Sucursal tiene mayor autonomía operativa y contable, pero legalmente ambas dependen de la Matriz."
    },
    {
      id: "adv-sup-u1-q2",
      pregunta: "Al enviar mercancías de Matriz a Agencia a PRECIO DE COSTO, ¿qué asiento registra la Matriz?",
      opciones: [
        "Débito 11331 Agencia / Crédito 41111 Ventas",
        "Débito 11331 Agencia / Crédito 11511 Inventario (o 51111)",
        "Débito 41111 Ventas / Crédito 11331 Agencia",
        "Débito 11511 Inventario / Crédito 11331 Agencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Envío a precio de costo: Matriz Débito 11331 Agencia (Cuenta Corriente) / Crédito 11511 Inventario (o 51111 Costo Ventas si se trata como venta interna). No hay ingreso ni utilidad."
    },
    {
      id: "adv-sup-u1-q3",
      pregunta: "Al enviar mercancías a PRECIO DE VENTA, ¿qué problema contable se genera y cómo se resuelve en consolidación?",
      opciones: [
        "No hay problema; se consolida normal",
        "Se genera Utilidad Interna No Realizada (UIR) que debe ELIMINARSE en consolidación",
        "Se duplica el IVA",
        "La Agencia no puede vender"
      ],
      respuestaCorrecta: 1,
      explicacion: "Precio de venta incluye margen -> UIR en inventario final de Agencia. Consolidación: Eliminar UIR (Débito 41111 Ventas Internas / Crédito 11511 Inventario Agencia por margen no realizado en stock final)."
    },
    {
      id: "adv-sup-u1-q4",
      pregunta: "En la conciliación recíproca Matriz-Agencia, los saldos de las cuentas corrientes deben ser:",
      opciones: [
        "Iguales en monto y misma naturaleza (ambos deudores)",
        "Iguales en monto y opuestos en naturaleza (uno deudor, otro acreedor)",
        "Distintos siempre",
        "Solo concilian al final del año"
      ],
      respuestaCorrecta: 1,
      explicacion: "Saldos recíprocos: Matriz (Deudor) = Agencia (Acreedor) en monto igual. Diferencias = tránsitos, avisos pendientes, errores."
    },
    {
      id: "adv-sup-u1-q5",
      pregunta: "En la consolidación Matriz + Agencias, ¿qué eliminaciones son OBLIGATORIAS?",
      opciones: [
        "Solo la inversión vs. patrimonio",
        "1) Inversión vs. Patrimonio agencias, 2) Saldos recíprocos, 3) UIR en inventarios, 4) Ingresos/gastos recíprocos, 5) Dividendos internos",
        "Solo saldos recíprocos",
        "Ninguna, se suman los estados financieros"
      ],
      respuestaCorrecta: 1,
      explicacion: "Consolidación requiere: 1) Eliminar inversión matriz vs. patrimonio agencias, 2) Saldos recíprocos, 3) UIR (si precio venta), 4) Ingresos/gastos recíprocos, 5) Dividendos internos, 6) Uniformar políticas."
    },
    {
      id: "adv-sup-u1-q6",
      pregunta: "Si Matriz envía mercancía a Agencia a precio de venta C$ 1,000,000 (costo C$ 700,000) y Agencia tiene inventario final 20% del envío, ¿cuál es la UIR a eliminar en consolidación?",
      opciones: [
        "C$ 60,000",
        "C$ 30,000",
        "C$ 600,000",
        "C$ 200,000"
      ],
      respuestaCorrecta: 1,
      explicacion: "Margen = 30% (300,000/1,000,000). Inventario final = 200,000 (precio venta). UIR = 200,000 × 30% = C$ 60,000."
    },
    {
      id: "adv-sup-u1-q7",
      pregunta: "¿Qué ocurre con el IVA en los envíos internos Matriz -> Agencia?",
      opciones: [
        "Se genera IVA 15% normal",
        "NO se genera IVA (traspaso interno, no venta); solo la venta final al cliente genera IVA",
        "Se genera IVA solo si es a precio de venta",
        "El IVA lo paga la Agencia al recibir"
      ],
      respuestaCorrecta: 1,
      explicacion: "Traspasos internos Matriz-Agencia NO son ventas gravadas. NO generan IVA. Solo la venta final al cliente externo genera IVA 15% (Ley 822)."
    },
    {
      id: "adv-sup-u1-q8",
      pregunta: "En la conciliación recíproca, una diferencia de C$ 50,000 donde la Matriz registró un gasto de la Agencia que esta no avisó: ¿qué asiento corrige en la Matriz?",
      opciones: [
        "Débito 11331 Agencia / Crédito 61111 Gasto",
        "Débito 61111 Gasto / Crédito 11331 Agencia",
        "Débito 11331 Agencia / Crédito 11131 Bancos",
        "No se corrige hasta que la Agencia avise"
      ],
      respuestaCorrecta: 1,
      explicacion: "Matriz pagó gasto de Agencia: Débito 61111 Gasto correspondiente / Crédito 11331 Agencia (reduce cuenta corriente). Agencia luego registrará: Débito 61111 Gasto / Crédito 21331 Matriz."
    },
    {
      id: "adv-sup-u1-q8",
      pregunta: "En la consolidación, ¿cómo se elimina la Utilidad Interna No Realizada (UIR) en inventarios de Agencia?",
      opciones: [
        "Débito 11511 Inventario / Crédito 41111 Ventas",
        "Débito 41111 Ventas Internas / Crédito 11511 Inventario Agencia",
        "Débito 31111 Capital / Crédito 11511 Inventario",
        "No se elimina, es utilidad real"
      ],
      respuestaCorrecta: 1,
      explicacion: "Eliminación UIR: Débito 41111 Ventas Internas (o 31111 Resultados Acum. si años ant.) / Crédito 11511 Inventario Agencia (monto del margen no realizado en stock final)."
    },
    {
      id: "adv-sup-u1-q9",
      pregunta: "¿Qué cuenta se elimina al consolidar la inversión de la Matriz en la Agencia contra el patrimonio de la Agencia?",
      opciones: [
        "11331 Agencia Cuenta Corriente",
        "11831 Inversión en Agencia (en Matriz) contra 31111 Capital Asignado + 31311 Resultados Acum. (en Agencia)",
        "21331 Matriz Cuenta Corriente",
        "41111 Ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Eliminación inversión: Débito 31111 Capital Asignado + 31311 Resultados Acum. (Agencia) / Crédito 11831 Inversión en Agencia (Matriz)."
    },
    {
      id: "adv-sup-u1-q9",
      pregunta: "Las ventas internas entre Matriz y Agencia (precio costo) ¿se eliminan en consolidación?",
      opciones: [
        "Sí, siempre",
        "NO, si son a precio de costo no hay UIR; solo se eliminan saldos recíprocos",
        "Solo si hay UIR",
        "Solo las de precio venta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si envío es a PRECIO DE COSTO: No hay UIR. No se eliminan las ventas internas (son reales para el grupo). Solo se eliminan saldos recíprocos. Si hay UIR (precio venta), se elimina UIR."
    },
    {
      id: "adv-sup-u1-q10",
      pregunta: "¿Cómo se tratan los dividendos declarados por una Agencia a la Matriz en consolidación?",
      opciones: [
        "Se suman a ingresos de la Matriz",
        "Se eliminan: Débito 41211 Ingresos Dividendos (Matriz) / Crédito 31311 Resultados Acum. (Agencia)",
        "Se dejan como están",
        "Se eliminan solo si son en efectivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Dividendos internos: Eliminación total. Débito 41211 Ingresos por Dividendos (Matriz) / Crédito 31311 Resultados Acumulados (Agencia). No son ingreso para el grupo."
    },
    {
      id: "adv-sup-u1-q10",
      pregunta: "¿Qué normativa exige que Agencias y Sucursales lleven contabilidad separada pero consolidable?",
      opciones: [
        "Solo Ley 822",
        "Código de Comercio Arts. 28-48 y Ley 822",
        "Solo NIIF PYMES",
        "Solo Reglamento DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "Código Comercio Arts. 28-48: libros obligatorios por establecimiento. Ley 822: deducibilidad gastos agencia. NIIF PYMES Secc. 9: consolidación."
    },
    {
      id: "adv-sup-u1-q11",
      pregunta: "En una franquicia con envío a precio de venta y regalías, ¿qué eliminaciones se hacen en consolidación?",
      opciones: [
        "Solo UIR",
        "UIR en inventarios + Regalías internas (ingreso Matriz = gasto Agencia)",
        "Solo regalías",
        "Nada, son partes independientes"
      ],
      respuestaCorrecta: 1,
      explicacion: "Consolidación franquicia: 1) Eliminar UIR en inventarios (margen no realizado). 2) Eliminar regalías internas: Débito 41211 Ingresos Regalías (Matriz) / Crédito 61111 Gasto Regalías (Agencia). 3) Eliminar saldos recíprocos."
    },
    {
      id: "adv-sup-u1-q12",
      pregunta: "Si la Agencia tiene un saldo deudor en su cuenta corriente con la Matriz (raro), ¿qué indica?",
      opciones: [
        "La Agencia le debe a la Matriz más de lo que la Matriz le debe",
        "Error contable, los saldos siempre deben ser opuestos",
        "La Matriz le debe a la Agencia",
        "Es normal en franquicias"
      ],
      respuestaCorrecta: 0,
      explicacion: "Saldos recíprocos: Normalmente Matriz Deudor / Agencia Acreedor. Si Agencia es Deudora, significa que la Agencia ha enviado más (ventas, cobros, cheques) de lo que ha recibido de la Matriz."
    }
  ]
};