export const unidad3 = {
  id: "bas-interm-u3",
  numero: 3,
  titulo: "Propiedad, Planta y Equipo: Métodos de Depreciación (Línea Recta, Unidades Producidas, Suma de Dígitos) y Bajas",
  subtitulo: "Reconocimiento inicial, costo depreciable, métodos de depreciación contable vs. fiscal (Ley 822), deterioro (NIC 36), bajas y venta de activos en Nicaragua (C$)",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Reconocimiento Inicial y Costo de los Activos (NIIF PYMES Secc. 17 / NIC 16):\nUn elemento de PPE se reconoce como activo si: (a) es probable que genere beneficios económicos futuros, y (b) su costo puede medirse fiablemente. El costo incluye: precio de compra (neto de descuentos/rebajas), impuestos no recuperables (IVA no acreditable), costos de transporte, seguro en tránsito, montaje, instalación, pruebas de funcionamiento, y costos de préstamos directamente atribuibles (si califica bajo NIC 23). En Nicaragua, el IVA 15% acreditable (Ley 822) NO forma parte del costo; se registra en 11711 IVA Crédito Fiscal. El IVA no acreditable (ej. vehículos no usados 100% en actividad gravada) SÍ forma parte del costo."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Depreciación Fiscal Obligatoria (Ley 822 Art. 44 y Reglamento): Tasas Máximas Anuales",
      contenido: "La Ley 822 exige depreciación en LÍNEA RECTA con tasas máximas anuales:\n• Edificios e instalaciones: 5% (vida útil 20 años)\n• Maquinaria, equipo industrial y de producción: 10% (10 años)\n• Equipo de transporte (vehículos): 20% (5 años)\n• Mobiliario y equipo de oficina: 20% (5 años)\n• Equipo de cómputo, software y sistemas: 50% (2 años)\n• Herramientas y moldes: 25% (4 años)\n• Otros activos: según vida útil estimada, mínimo 5%.\nLa depreciación fiscal es OBLIGATORIA para IR aunque la contable use otro método. Diferencia = Impuesto Diferido (NIC 12 / NIIF PYMES Secc. 29)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Métodos de Depreciación Contable (NIC 16):\n• Línea Recta (Straight-line): Costo depreciable / Vida útil (en períodos). Carga constante cada período. Requerido por Ley 822 para fines fiscales.\n• Unidades Producidas (Units of Production): (Costo depreciable / Producción total estimada) × Unidades producidas en el período. Ideal para maquinaria cuya desgaste depende de uso, no de tiempo. Ej: Prensa hidráulica 1,000,000 unidades vida útil; mes produjo 50,000 -> depreciación proporcional.\n• Suma de Dígitos de los Años (Sum-of-Years'-Digits): Método acelerado. Factor = (Vida útil remanente / Suma dígitos 1..n). Carga mayor al inicio. Ej: Vida 5 años -> Suma dígitos = 15. Año 1: 5/15; Año 2: 4/15; Año 3: 3/15; Año 4: 2/15; Año 5: 1/15.\n• Saldo Decreciente (Declining Balance): % fijo sobre valor neto contable (no sobre costo). Ej: Doble saldo decreciente = 2 × (1/Vida útil). No aceptado por Ley 822 para fines fiscales (solo línea recta)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Conciliación Contable vs. Fiscal: Impuesto Diferido (NIC 12 / NIIF PYMES Secc. 29)",
      contenido: "Cuando la depreciación contable ≠ depreciación fiscal (ej. contable: unidades producidas; fiscal: línea recta tasas máx), surge una DIFERENCIA TEMPORAL.\n• Depreciación contable > fiscal -> Gasto contable mayor -> Utilidad contable menor -> Diferencia temporal DEDUCIBLE futura -> ACTIVO por Impuesto Diferido.\n• Depreciación contable < fiscal -> Gasto contable menor -> Utilidad contable mayor -> Diferencia temporal GRAVABLE futura -> PASIVO por Impuesto Diferido.\nSe registra: Débito/Crédito 11811 Activo Imp. Diferido o 21811 Pasivo Imp. Diferido / Crédito/Débito 61111 Gasto IR Diferido. Tasa = 30% (Ley 822)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Deterioro de Activos (NIC 36 / NIIF PYMES Secc. 27):\nAl cierre de cada período, evaluar si hay indicios de deterioro: caída valor mercado, obsolescencia tecnológica, daño físico, cambio uso, rendimiento inferior al esperado. Si indicios -> test de deterioro: Valor Recuperable = Mayor entre (Valor Justo - Costos Venta) y Valor en Uso (VP flujos futuros). Si Valor Recuperable < Valor Neto Contable (Costo - Dep. Acum.) -> PÉRDIDA POR DETERIORO = Diferencia. Asiento: Débito 61115 Pérdida por Deterioro / Crédito 12191 Depreciación Acumulada (o cuenta contra-activo 12199). Reversión permitida solo si cambian las condiciones (no para buena voluntad)."
    },
    {
      tipo: "parrafo",
      contenido: "4. Bajas, Venta y Permuta de Activos:\n• BAJA POR VENTA: Retirar costo y depreciación acumulada. Diferencia = Precio Venta - Valor Neto Contable. Si + -> Ganancia (41211); si - -> Pérdida (61115). IVA 15% si venta gravada (Ley 822).\n• BAJA POR DESECHO/SINIESTRO: Retirar costo y dep. acum. Diferencia = Valor Seguro (si hay) - VNC. Si no hay seguro -> Pérdida total = VNC.\n• PERMUTA (Intercambio): Valorar al valor justo del activo recibido (o entregado si más fiable). Diferencia = Valor Justo Recibido - VNC Entregado. Ganancia/Pérdida en P&G.\n• RECLASIFICACIÓN A MANTENIDOS PARA VENTA (NIC 5 / NIIF PYMES Secc. 17): Si se decide vender y la venta es altamente probable en < 1 año, reclasificar a Activos No Corrientes Mantenidos para Venta (11821). No depreciar desde reclasificación. Medir al menor entre VNC y Valor Justo - Costos Venta."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Depreciación Línea Recta Contable vs. Fiscal (Diferencia Temporal)",
      enunciado: "Compras maquinaria industrial C$ 1,000,000.00 + IVA 15% C$ 150,000.00 = C$ 1,150,000.00. Vida útil contable estimada 8 años, valor residual C$ 50,000.00. Depreciación contable: Línea recta (1,000,000 - 50,000) / 8 = C$ 118,750/año. Depreciación fiscal (Ley 822): Línea recta 10% sobre C$ 1,000,000 = C$ 100,000/año (base costo sin IVA, tasa máx 10%). Calcule depreciación año 1, diferencia temporal y asiento de impuesto diferido (30%).",
      explicacion: "1. Dep. Contable Año 1 = C$ 118,750.00\n2. Dep. Fiscal Año 1 = C$ 100,000.00\n3. Diferencia temporal = 118,750 - 100,000 = C$ 18,750 (Dep. Contable > Fiscal -> Gasto contable mayor -> Diferencia DEDUCIBLE futura -> ACTIVO Imp. Diferido).\n4. Impuesto Diferido Activo = 18,750 × 30% = C$ 5,625.00.\n5. Asientos:\n   Depreciación contable: Debe 61112 Depreciación / Haber 12191 Dep. Acum. C$ 118,750.\n   Impuesto Diferido: Debe 11811 Activo Imp. Diferido C$ 5,625 / Haber 61111 Gasto IR Diferido C$ 5,625 (ingreso diferido reduce gasto IR total).",
      asiento: [
        { "cuenta": "61112 - Gasto de Depreciación", "debe": 118750.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 118750.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido", "debe": 5625.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 5625.00 }
      ],
      cuentasT: [
        { "cuenta": "Depreciación Contable", "debe": ["118,750.00"], "haber": [], "saldo": "Gasto P&G: C$ 118,750.00" },
        { "cuenta": "Depreciación Fiscal", "debe": [], "haber": [], "saldo": "Base IR: C$ 100,000.00" },
        { "cuenta": "Diferencia Temporal (Deducible)", "debe": [], "haber": [], "saldo": "C$ 18,750.00" },
        { "cuenta": "Activo Imp. Diferido (30%)", "debe": ["5,625.00"], "haber": [], "saldo": "Deudor: C$ 5,625.00" },
        { "cuenta": "Gasto IR Diferido (Ingreso)", "debe": [], "haber": ["5,625.00"], "saldo": "Acreedor: C$ 5,625.00" }
      ]
    },
    {
      titulo: "Caso 2: Depreciación Unidades Producidas - Maquinaria de Producción",
      enunciado: "Una empacadora compra una máquina llenadora por C$ 2,400,000.00 (IVA acreditable separado). Vida útil estimada: 1,200,000 unidades de producción. Valor residual C$ 200,000.00. Mes 1: produjo 85,000 unidades. Mes 2: 92,000 unidades. Mes 3: 78,000 unidades. Calcule depreciación por mes y registre.",
      explicacion: "1. Costo depreciable = 2,400,000 - 200,000 = C$ 2,200,000.00.\n2. Tasa por unidad = 2,200,000 / 1,200,000 = C$ 1.83333/unidad.\nMes 1: 85,000 × 1.83333 = C$ 155,833.33\nMes 2: 92,000 × 1.83333 = C$ 168,666.67\nMes 3: 78,000 × 1.83333 = C$ 143,000.00\nTotal trimestre = C$ 467,500.00\nVentaja: refleja desgaste real por uso. Si máquina para 1 mes, dep. = 0.",
      asiento: [
        { "cuenta": "61112 - Gasto de Depreciación (Mes 1)", "debe": 155833.33, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 155833.33 },
        { "cuenta": "61112 - Gasto de Depreciación (Mes 2)", "debe": 168666.67, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 168666.67 },
        { "cuenta": "61112 - Gasto de Depreciación (Mes 3)", "debe": 143000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 143000.00 }
      ],
      cuentasT: [
        { "cuenta": "Depreciación Mes 1 (85k unid.)", "debe": ["155,833.33"], "haber": [], "saldo": "Gasto: C$ 155,833.33" },
        { "cuenta": "Depreciación Mes 2 (92k unid.)", "debe": ["168,666.67"], "haber": [], "saldo": "Gasto: C$ 168,666.67" },
        { "cuenta": "Depreciación Mes 3 (78k unid.)", "debe": ["143,000.00"], "haber": [], "saldo": "Gasto: C$ 143,000.00" },
        { "cuenta": "Dep. Acumulada Trimestre", "debe": ["467,500.00"], "haber": [], "saldo": "Acreedor [CR]: C$ 467,500.00" }
      ]
    },
    {
      titulo: "Caso 3: Depreciación Suma de Dígitos de los Años - Vehículo de Reparto",
      enunciado: "Compra camión de reparto C$ 800,000.00. Vida útil 5 años. Valor residual C$ 50,000.00. Método contable: Suma de Dígitos de los Años. Año fiscal: Línea Recta 20% (Ley 822, vehículos). Calcule depreciación contable años 1-3, diferencia temporal año 1 e impuesto diferido (30%).",
      explicacion: "1. Costo depreciable = 800,000 - 50,000 = C$ 750,000.\n2. Suma dígitos 1..5 = 15.\nAño 1: Factor 5/15 = 0.3333 -> Dep. = 750,000 × 5/15 = C$ 250,000.00\nAño 2: Factor 4/15 = 0.2667 -> Dep. = 750,000 × 4/15 = C$ 200,000.00\nAño 3: Factor 3/15 = 0.2000 -> Dep. = 750,000 × 3/15 = C$ 150,000.00\n3. Dep. Fiscal (Línea Recta 20% sobre 800,000) = C$ 160,000/año.\n4. Año 1: Dep. Contable 250,000 > Fiscal 160,000. Dif. temporal = 90,000 (deducible futura). Activo Imp. Dif. = 90,000 × 30% = C$ 27,000.\n5. Año 2: Dep. Contable 200,000 > Fiscal 160,000. Dif. = 40,000. Acum. Activo Imp. Dif. = (90,000+40,000) × 30% = C$ 39,000.",
      asiento: [
        { "cuenta": "61112 - Gasto de Depreciación (Año 1)", "debe": 250000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Vehículos [CR]", "debe": 0, "haber": 250000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Año 1)", "debe": 27000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 27000.00 }
      ],
      cuentasT: [
        { "cuenta": "Dep. Contable Año 1 (5/15)", "debe": ["250,000.00"], "haber": [], "saldo": "Gasto: C$ 250,000.00" },
        { "cuenta": "Dep. Fiscal Año 1 (20%)", "debe": [], "haber": [], "saldo": "Base IR: C$ 160,000.00" },
        { "cuenta": "Diferencia Temporal Año 1", "debe": [], "haber": [], "saldo": "C$ 90,000.00 (Deducible futura)" },
        { "cuenta": "Activo Imp. Diferido Año 1 (30%)", "debe": ["27,000.00"], "haber": [], "saldo": "Deudor: C$ 27,000.00" },
        { "cuenta": "Dep. Contable Año 2 (4/15)", "debe": ["200,000.00"], "haber": [], "saldo": "Gasto: C$ 200,000.00" },
        { "cuenta": "Diferencia Temporal Acum. Año 2", "debe": [], "haber": [], "saldo": "C$ 130,000.00 (Activo Imp. Dif. 39,000)" }
      ]
    },
    {
      titulo: "Caso 4: Pérdida por Deterioro (NIC 36) - Maquinaria Obsoleta",
      enunciado: "Una máquina de coser industrial (costo C$ 600,000, dep. acum. C$ 350,000, VNC = C$ 250,000) sufre obsolescencia tecnológica: nuevo modelo reduce tiempo ciclo 40%. Valor justo actual (venta) C$ 120,000; costos venta C$ 10,000. Valor en uso (VP flujos futuros 3 años, 12%) = C$ 145,000. Calcule pérdida por deterioro y registre.",
      explicacion: "1. VNC antes test = C$ 250,000.\n2. Valor Recuperable = Max(Valor Justo - Costos Venta, Valor en Uso).\n   Valor Justo Neto = 120,000 - 10,000 = C$ 110,000.\n   Valor en Uso = C$ 145,000.\n   Valor Recuperable = Max(110,000, 145,000) = C$ 145,000.\n2. Pérdida por Deterioro = VNC - Valor Recuperable = 250,000 - 145,000 = C$ 105,000.\n3. Asiento: Debe 61115 Pérdida por Deterioro / Haber 12191 Dep. Acum. (o 12199 Prov. Deterioro) C$ 105,000.\n4. Nuevo VNC = 145,000. Depreciación futura sobre nuevo VNC.\n5. Reversión: Si en futuro Valor Recuperable sube > VNC, se revierte (máx. al VNC que tendría sin deterioro).",
      asiento: [
        { "cuenta": "61115 - Pérdida por Deterioro de Activos", "debe": 105000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 105000.00 }
      ],
      cuentasT: [
        { "cuenta": "VNC Antes Test", "debe": [], "haber": [], "saldo": "C$ 250,000.00" },
        { "cuenta": "Valor Recuperable (Max VJ Neto, VU)", "debe": [], "haber": [], "saldo": "C$ 145,000.00" },
        { "cuenta": "Pérdida por Deterioro", "debe": ["105,000.00"], "haber": [], "saldo": "Gasto: C$ 105,000.00" },
        { "cuenta": "Nuevo VNC", "debe": [], "haber": [], "saldo": "C$ 145,000.00" },
        { "cuenta": "Dep. Acum. Nueva (350k + 105k)", "debe": [], "haber": [], "saldo": "Acreedor [CR]: C$ 455,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Venta de Activo con Ganancia y Reclasificación a Mantenidos para Venta",
      enunciado: "Venta de vehículo de reparto: Costo C$ 800,000, Dep. Acum. C$ 520,000 (VNC = C$ 280,000). Precio venta acordado C$ 350,000 + IVA 15% C$ 52,500 = C$ 402,500. El cliente paga C$ 150,000 de contado y firma pagaré C$ 252,500 a 12 meses 10% anual. Registre venta, ganancia, IVA y pagaré. Además, 3 meses antes, la empresa reclasificó este vehículo a 'Mantenidos para Venta' (11821) al VNC C$ 280,000 y dejó de depreciar.",
      explicacion: "1. Reclasificación (3 meses antes): Debe 11821 Activos Mantenidos para Venta 280,000 / Haber 12141 Vehículos 800,000 + Haber 12191 Dep. Acum. 520,000. No depreciar desde reclasificación.\n2. Venta:\n   Valor Neto Contable (VNC) = C$ 280,000.\n   Precio Venta Neto IVA = C$ 350,000.\n   GANANCIA = 350,000 - 280,000 = C$ 70,000.\n   IVA 15% = 350,000 × 15% = C$ 52,500 (21541).\n   Total cobrar = 402,500.\n   Cobro contado: C$ 150,000.\n   Pagaré: C$ 252,500 (incluye IVA). Valor presente pagaré (descontar 10%): VP ≈ C$ 229,545.\n3. Asientos:\n   Baja activo: Debe 12191 Dep. Acum. 520,000 + Debe 11821 Act. Mantenidos Venta 280,000 / Haber 12141 Vehículos 800,000.\n   Ganancia: Debe 11821 / Haber 41211 Ganancia Venta Activos 70,000.\n   IVA: Debe 21541 IVA Débito 52,500 / Haber 11311 Clientes 402,500.\n   Cobro: Debe 11131 Bancos 150,000 + 11311 Clientes (Pagaré VP) 229,545 / Haber 11311 Clientes 402,500 (o separar).\n   Interés pagaré: Devengar mensualmente 10% sobre VP.",
      asiento: [
        { "cuenta": "11821 - Activos Mantenidos para Venta (Reclasificación)", "debe": 280000.00, "haber": 0 },
        { "cuenta": "12141 - Equipo de Transporte y Vehículos de Reparto", "debe": 0, "haber": 800000.00 },
        { "cuenta": "12191 - Depreciación Acumulada Vehículos [CR]", "debe": 520000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales (Venta: Precio + IVA)", "debe": 402500.00, "haber": 0 },
        { "cuenta": "11821 - Activos Mantenidos para Venta (Baja)", "debe": 0, "haber": 280000.00 },
        { "cuenta": "41211 - Ganancia por Venta de Activos", "debe": 0, "haber": 70000.00 },
        { "cuenta": "21541 - IVA Débito Fiscal por Pagar 15%", "debe": 0, "haber": 52500.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales (Pagaré Valor Presente)", "debe": 229545.00, "haber": 0 },
        { "cuenta": "21911 - Ingresos Financieros Diferidos / Descuento Pagaré (10%)", "debe": 22955.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales (Cancelación Saldo Total Venta)", "debe": 0, "haber": 402500.00 }
      ],
      cuentasT: [
        { "cuenta": "VNC Activo Vendido", "debe": [], "haber": [], "saldo": "C$ 280,000.00" },
        { "cuenta": "Precio Venta Neto IVA", "debe": [], "haber": [], "saldo": "C$ 350,000.00" },
        { "cuenta": "GANANCIA EN VENTA", "debe": [], "haber": [], "saldo": "C$ 70,000.00 (Ingreso 41211)" },
        { "cuenta": "IVA Débito 15%", "debe": [], "haber": ["52,500.00"], "saldo": "Acreedor: C$ 52,500.00" },
        { "cuenta": "Cobro Contado", "debe": ["150,000.00"], "haber": [], "saldo": "Deudor: C$ 150,000.00" },
        { "cuenta": "Pagaré VP (12 meses, 10%)", "debe": ["229,545.00"], "haber": [], "saldo": "Deudor: C$ 229,545.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-interm-u3-q1",
      pregunta: "¿Qué impuesto NO forma parte del costo de un activo fijo en Nicaragua?",
      opciones: [
        "IVA no acreditable",
        "IVA acreditable (15%)",
        "Impuesto de timbre",
        "Derechos de aduana (DAI)"
      ],
      respuestaCorrecta: 1,
      explicacion: "El IVA 15% acreditable (Ley 822) se registra en 11711 IVA Crédito Fiscal y NO forma parte del costo del activo."
    },
    {
      id: "bas-interm-u3-q2",
      pregunta: "Según Ley 822 Art. 44, ¿cuál es la tasa máxima anual de depreciación fiscal para maquinaria industrial?",
      opciones: ["5%", "10%", "20%", "50%"],
      respuestaCorrecta: 1,
      explicacion: "Maquinaria, equipo industrial y de producción: 10% anual (vida útil 10 años) según Reglamento Ley 822 Art. 44."
    },
    {
      id: "bas-interm-u3-q3",
      pregunta: "¿Qué método de depreciación es OBLIGATORIO para fines fiscales (IR) en Nicaragua según Ley 822?",
      opciones: [
        "Unidades Producidas",
        "Suma de Dígitos de los Años",
        "Línea Recta con tasas máximas del Reglamento",
        "Doble Saldo Decreciente"
      ],
      respuestaCorrecta: 2,
      explicacion: "Ley 822 Art. 44 exige depreciación en Línea Recta con las tasas máximas anuales del Reglamento."
    },
    {
      id: "bas-interm-u3-q4",
      pregunta: "Si la depreciación contable (Unidades Producidas) es mayor que la fiscal (Línea Recta 10%), ¿qué se genera?",
      opciones: [
        "Pasivo por Impuesto Diferido",
        "Activo por Impuesto Diferido",
        "No hay efecto",
        "Gasto IR Corriente mayor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Dep. Contable > Fiscal -> Gasto contable mayor -> Utilidad contable menor -> Diferencia temporal DEDUCIBLE futura -> ACTIVO por Impuesto Diferido."
    },
    {
      id: "bas-interm-u3-q5",
      pregunta: "En el método de Suma de Dígitos de los Años para un activo de 5 años de vida útil, ¿cuál es el factor del Año 3?",
      opciones: ["5/15", "4/15", "3/15", "2/15"],
      respuestaCorrecta: 2,
      explicacion: "Suma dígitos 1+2+3+4+5 = 15. Año 1: 5/15, Año 2: 4/15, Año 3: 3/15, Año 4: 2/15, Año 5: 1/15."
    },
    {
      id: "bas-interm-u3-q6",
      pregunta: "¿Cuál es el método de depreciación ideal para maquinaria cuyo desgaste depende de la producción y no del tiempo?",
      opciones: ["Línea Recta", "Unidades Producidas", "Suma de Dígitos", "Doble Saldo Decreciente"],
      respuestaCorrecta: 1,
      explicacion: "Unidades Producidas asigna depreciación proporcional a las unidades fabricadas, reflejando el desgaste real por uso."
    },
    {
      id: "bas-interm-u3-q6",
      pregunta: "Según NIC 36, ¿cuándo se debe realizar un test de deterioro de un activo?",
      opciones: [
        "Solo al final del año fiscal",
        "Cuando hay indicios de deterioro (caída valor mercado, obsolescencia, daño, rendimiento inferior)",
        "Cada 5 años obligatoriamente",
        "Solo si el activo tiene más de 10 años"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 36: Evaluar al cierre de cada período si hay INDICIOS de deterioro: caída valor mercado, obsolescencia, daño físico, cambio uso, rendimiento inferior."
    },
    {
      id: "bas-interm-u3-q7",
      pregunta: "En el test de deterioro (NIC 36), el Valor Recuperable es el MAYOR entre:",
      opciones: [
        "Valor Justo y Valor en Uso",
        "Valor Justo - Costos Venta y Valor en Uso",
        "Costo Histórico y Valor Neto Contable",
        "Valor de Mercado y Valor Residual"
      ],
      respuestaCorrecta: 1,
      explicacion: "Valor Recuperable = Max(Valor Justo - Costos de Venta, Valor en Uso = VP flujos futuros)."
    },
    {
      id: "bas-interm-u3-q8",
      pregunta: "Si el Valor Recuperable de un activo es MENOR que su Valor Neto Contable, ¿qué se registra?",
      opciones: [
        "Ganancia por revaluación",
        "Pérdida por Deterioro (61115) contra Dep. Acum. (12191)",
        "Activo por Impuesto Diferido",
        "Ingreso por recuperación"
      ],
      respuestaCorrecta: 1,
      explicacion: "Pérdida por Deterioro = VNC - Valor Recuperable. Asiento: Debe 61115 Pérdida por Deterioro / Haber 12191 Dep. Acum. (o 12199 Prov. Deterioro)."
    },
    {
      id: "bas-interm-u3-q9",
      pregunta: "Al vender un activo fijo con ganancia, ¿qué cuentas se mueven?",
      opciones: [
        "Debe 12191 Dep. Acum. + Debe 11131 Bancos / Haber 12141 Activo + Haber 41211 Ganancia",
        "Debe 12141 Activo / Haber 12191 Dep. Acum. + Haber 41211 Ganancia",
        "Debe 11131 Bancos / Haber 12141 Activo + Haber 41211 Ganancia",
        "Debe 41211 Ganancia / Haber 12141 Activo"
      ],
      respuestaCorrecta: 0,
      explicacion: "Venta con ganancia: Retirar activo y dep. acum., reconocer efectivo/cliente, reconocer ganancia. Debe 12191 + 11131/11311 / Haber 12141 + 41211. IVA 15% aparte (21541)."
    },
    {
      id: "bas-interm-u3-q10",
      pregunta: "¿Qué ocurre con la depreciación cuando un activo se reclasifica a 'Mantenidos para Venta' (NIC 5)?",
      opciones: [
        "Continúa depreciándose normalmente",
        "Se ACELERA la depreciación al doble",
        "NO se deprecia desde la fecha de reclasificación",
        "Se deprecia solo al 50%"
      ],
      respuestaCorrecta: 2,
      explicacion: "NIC 5 / NIIF PYMES Secc. 17: Desde la reclasificación a Mantenidos para Venta, NO se deprecia. Se mide al menor entre VNC y Valor Justo - Costos Venta."
    },
    {
      id: "bas-interm-u3-q11",
      pregunta: "En una permuta de activos (intercambio), ¿cómo se valora el activo recibido?",
      opciones: [
        "Al valor contable del activo entregado",
        "Al valor justo del activo recibido (o del entregado si es más fiable)",
        "Al costo histórico del activo recibido",
        "Al valor residual del activo entregado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Permuta: Valorar al valor justo del activo recibido; si no fiable, usar valor justo del entregado. Diferencia = VJ Recibido - VNC Entregado = Ganancia/Pérdida."
    },
    {
      id: "bas-interm-u3-q12",
      pregunta: "Si se da de baja un activo por siniestro total (incendio) sin seguro, ¿qué se registra?",
      opciones: [
        "Ganancia por siniestro",
        "Pérdida total = Valor Neto Contable (Debe 61115 / Haber 12191 + 12141)",
        "Activo por Impuesto Diferido",
        "Ingreso por indemnización"
      ],
      respuestaCorrecta: 1,
      explicacion: "Siniestro sin seguro: Retirar costo y dep. acum. Diferencia = VNC - 0 = Pérdida total. Debe 61115 Pérdida / Haber 12191 + 12141."
    }
  ]
};