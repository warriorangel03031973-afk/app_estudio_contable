export const unidad2 = {
  id: "adv-sup-u2",
  numero: 2,
  titulo: "Combinaciones de Negocios y Plusvalía (Goodwill - Sección 19 NIIF PYMES)",
  subtitulo: "Método de la adquisición, identificación y valoración de activos/ pasivos identificables, cálculo de goodwill, prueba de deterioro y revelaciones requeridas",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Definición y Alcance (NIIF PYMES Secc. 19 / NIC 3):\nUna COMBINACIÓN DE NEGOCIOS es la unión de entidades o negocios separados en una sola entidad que reporta. El MÉTODO DE LA ADQUISICIÓN (antes 'compra') es el único permitido:\n1. Identificar al ADQUIRENTE (quien obtiene control).\n2. Determinar FECHA DE ADQUISICIÓN (fecha transferencia control).\n3. RECONOCER Y MEDIR: Activos identificables adquiridos, pasivos asumidos, intereses no controladores (INC) al VALOR JUSTO en fecha de adquisición.\n4. RECONOCER Y MEDIR GOODWILL (Plusvalía): Goodwill = Consideración Transferida + Valor Justo INC (si hay) + Valor Justo Participación Previa (si es adquisición escalonada) - Neto Valor Justo Activos Identificables - Pasivos Asumidos.\n5. CONTABILIZAR: Goodwill como activo intangible vida indefinida (no amortizable, test deterioro anual)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Normativa Nicaragua: Combinaciones de Negocios (Código Comercio, Ley 822, NIIF PYMES)",
      contenido: "• Código Comercio Arts. 28-48, 394, 620-650: Fusiones, escisiones, transformaciones requieren escritura pública, inscripción Registro Público Mercantil, publicación en La Gaceta, aprobación asamblea 2/3.\n• Ley 822 Art. 39: Costos de adquisición (honorarios legales, notariales, registro) NO son deducibles; se capitalizan en el costo de la inversión (aumentan goodwill).\n• Ley 822 Art. 44: Goodwill NO amortizable fiscalmente. Solo se deduce al vender/bajar la participación.\n• NIIF PYMES Secc. 19: Simplificaciones vs. NIC 3 completa (ej. no requiere valor justo de pasivos contingentes si no fiable, revela en notas)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Valor Justo de Activos Identificables y Pasivos Asumidos:\nDeben reconocerse SEPARADAMENTE del goodwill si cumplen criterio de identificabilidad (contractual/legal o separable). Ejemplos Nicaragua:\n• Activos tangibles: Terrenos, edificios, maquinaria, vehículos -> Valor justo (avaluó perito).\n• Intangibles: Marcas, patentes, licencias, listas clientes, relaciones contractuales, software -> Valor justo (método ingreso, costo, mercado).\n• Inventarios: Valor neto realizable (precio venta - costos venta).\n• Cuentas por cobrar: Valor presente flujos esperados (considerar incobrabilidad).\n• Pasivos: Valor presente flujos de salida (préstamos, proveedores, obligaciones laborales, contingencias probables).\n• Pasivos contingentes: Solo si valor justo fiable; si no, revelar en notas.\n• Impuesto diferido: Reconocer activo/pasivo imp. diferido por diferencias temporales surgidas en la combinación."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Cálculo de Goodwill: Fórmula Maestra",
      contenido: "Goodwill = Consideración Transferida (efectivo, acciones, pasivos asumidos) + Valor Justo Intereses No Controladores (INC) + Valor Justo Participación Previa (adquisición escalonada) - (Valor Justo Activos Identificables - Pasivos Asumidos).\nSi resultado NEGATIVO (Compra Ventajosa / Bargain Purchase): Revisar mediciones; si persiste -> INGRESO INMEDIATO en P&G (41211)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Intereses No Controladores (INC / NCI):\nParticipación en patrimonio de subsidiaria NO atribuible a la matriz. Dos opciones de medición (elección por combinación):\n• Valor Justo (Full Goodwill): INC se mide a VJ en fecha adquisición -> Goodwill incluye parte INC. Más común en Nicaragua para subsidiarias con accionistas minoritarios relevantes.\n• Parte Proporcional de Netos Identificables: INC = % INC × Netos Identificables VJ -> Goodwill solo de la matriz.\nEn consolidación: Patrimonio INC se presenta aparte en Balance Consolidado (línea separada en Patrimonio). Resultado INC se presenta en Estado Resultados Consolidado (línea separada)."
    },
    {
      tipo: "parrafo",
      contenido: "4. Test de Deterioro del Goodwill (NIC 36 / NIIF PYMES Secc. 27):\nGoodwill = Vida INDEFINIDA -> NO se amortiza. Test deterioro ANUAL OBLIGATORIO (aunque no haya indicios).\nProceso:\n1. Asignar Goodwill a UNIDADES GENERADORAS DE EFECTIVO (UGE) que se benefician de la sinergia.\n2. Calcular VALOR RECUPERABLE DE CADA UGE = Max(Valor Justo - Costos Venta, Valor en Uso = VP flujos futuros).\n3. Comparar: Valor Neto Contable UGE (incluye Goodwill asignado) vs. Valor Recuperable UGE.\n4. Si VNC UGE > Valor Recuperable UGE -> DETERIORO.\n   Orden reducción: 1) Goodwill asignado a UGE (hasta agotar), 2) Otros activos UGE pro-rata.\n5. REVERSIÓN: Goodwill NUNCA se revierte (NIC 36.124). Otros activos sí si cambian condiciones.\nRevelaciones: Goodwill total, asignación por UGE, supuestos clave (tasa descuento, crecimiento), sensibilidad."
    },
    {
      tipo: "parrafo",
      contenido: "5. Adquisición Escalonada (Step Acquisition):\nCuando se obtiene control en etapas (ej. 30% -> 51% -> 80%). En fecha de obtención de control:\n1. Revaluar participación previa al VALOR JUSTO -> Ganancia/Pérdida en P&G (41211/61111).\n2. Calcular Goodwill como si fuera adquisición única en fecha control (incluye VJ participación previa).\n3. Goodwill total = Goodwill etapa final (incluye revaluación previa).\nSi se pierde control (venta parcial): Revaluar participación retenida a VJ -> Ganancia/Pérdida en P&G. Goodwill residual se asigna a participación retenida."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Adquisición 100% Subsidiaria - Cálculo Goodwill y Asientos Iniciales",
      enunciado: "Industrial Nicaraguense S.A. (Matriz) adquiere 100% de 'Maderas del Caribe S.A.' (Subsidiaria) por C$ 25,000,000 efectivo. Fecha adquisición: 1-ene-202X. Valor Justo netos identificables Maderas del Caribe:\nActivos VJ: Terrenos C$ 8,000,000; Edificios C$ 12,000,000; Maquinaria C$ 6,000,000; Inventarios C$ 3,000,000; CxC C$ 2,000,000; Efectivo C$ 500,000. Total Activos VJ = C$ 31,500,000.\nPasivos VJ: Proveedores C$ 3,000,000; Préstamos Bancarios C$ 4,000,000; Obligaciones Laborales C$ 500,000; Imp. Diferido Pasivo C$ 1,000,000. Total Pasivos VJ = C$ 8,500,000.\nNeto Identificable VJ = 31,500,000 - 8,500,000 = C$ 23,000,000.\nCalcule Goodwill, asientos de adquisición en Matriz y asientos de apertura en Subsidiaria (reexpresión a VJ).",
      explicacion: "1. Goodwill = Consideración Transferida - Neto Identificable VJ = 25,000,000.00 - 23,000,000.00 = C$ 2,000,000.00.\n2. ASIENTO MATRIZ (1-ene-202X): Débito 11831 Inversión en Subsidiaria 25,000,000.00 / Crédito 11131 Bancos 25,000,000.00.\n3. RECONOCIMIENTO VALOR JUSTO SUBSIDIARIA (31,500,000.00 Activos VJ = 8,500,000.00 Pasivos VJ + 23,000,000.00 Patrimonio Neto VJ).\n4. CONSOLIDACIÓN 1-ene: Débito 31111 Patrimonio Neto VJ 23,000,000.00 + Débito 12321 Goodwill 2,000,000.00 / Crédito 11831 Inversión en Subsidiaria 25,000,000.00.",
      asiento: [
        { "cuenta": "11831 - Inversión en Subsidiaria Maderas del Caribe", "debe": 25000000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 25000000.00 },
        { "cuenta": "12111 - Terrenos (VJ)", "debe": 8000000.00, "haber": 0 },
        { "cuenta": "12121 - Edificios (VJ)", "debe": 12000000.00, "haber": 0 },
        { "cuenta": "12141 - Maquinaria (VJ)", "debe": 6000000.00, "haber": 0 },
        { "cuenta": "11511 - Inventarios (VJ)", "debe": 3000000.00, "haber": 0 },
        { "cuenta": "11311 - Cuentas por Cobrar (VJ)", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "11131 - Efectivo y Equivalentes (VJ)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores (VJ)", "debe": 0, "haber": 3000000.00 },
        { "cuenta": "22111 - Préstamos Bancarios LP (VJ)", "debe": 0, "haber": 4000000.00 },
        { "cuenta": "21411 - Obligaciones Laborales (VJ)", "debe": 0, "haber": 500000.00 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido (VJ)", "debe": 0, "haber": 1000000.00 },
        { "cuenta": "31111 - Patrimonio Neto Identificable a Valor Justo (Subs.)", "debe": 0, "haber": 23000000.00 },
        { "cuenta": "31111 - Patrimonio Neto Identificable (Eliminación Consolidación)", "debe": 23000000.00, "haber": 0 },
        { "cuenta": "12321 - Goodwill (Plusvalía Comprada)", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Subsidiaria (Eliminación Consolidación)", "debe": 0, "haber": 25000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Consideración Transferida", "debe": [], "haber": [], "saldo": "C$ 25,000,000.00" },
        { "cuenta": "Neto Identificable VJ (Activos 31.5M - Pasivos 8.5M)", "debe": [], "haber": [], "saldo": "C$ 23,000,000.00" },
        { "cuenta": "GOODWILL (Plusvalía)", "debe": [], "haber": [], "saldo": "C$ 2,000,000.00" },
        { "cuenta": "Activos VJ Totales", "debe": ["31,500,000.00"], "haber": [], "saldo": "C$ 31,500,000.00" },
        { "cuenta": "Pasivos VJ Totales", "debe": [], "haber": ["8,500,000.00"], "saldo": "C$ 8,500,000.00" },
        { "cuenta": "Neto Identificable VJ", "debe": [], "haber": [], "saldo": "C$ 23,000,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Adquisición con Intereses No Controladores (INC) - Medición Valor Justo (Full Goodwill)",
      enunciado: "Matriz adquiere 80% de Subsidiaria por C$ 40,000,000. Neto Identificable VJ Subsidiaria = C$ 40,000,000. INC = 20%. Matriz elige medir INC a VALOR JUSTO (Full Goodwill). Valor Justo INC (20%) = C$ 10,000,000 (basado en transacciones recientes de acciones). Calcule Goodwill total (Full Goodwill) y asientos. En consolidación, presente Patrimonio INC.",
      explicacion: "1. Full Goodwill (INC a VJ):\n   Goodwill Total = Consideración (40M) + VJ INC (10M) - Netos Identificables VJ (40M) = C$ 10,000,000.\n   Goodwill Matriz (80%) = 8,000,000; Goodwill INC (20%) = 2,000,000 (implícito en Goodwill total).\n2. Asiento Matriz: Débito 11831 Inversión 40M / Crédito 11131 Bancos 40M.\n3. Consolidación:\n   - Eliminar Inversión 40M vs. Patrimonio Subsidiaria (Capital + Resultados).\n   - Reconocer Goodwill Total 10M en Activo Consolidado.\n   - Patrimonio INC en Balance Consolidado: 20% × Patrimonio Neto Subsidiaria (incluye su parte de Goodwill).\n   - Resultado INC en Estado Resultados Consolidado: 20% × Resultado Neto Subsidiaria.\n4. Patrimonio Consolidado: Capital Matriz + Resultados Acum. Matriz + Patrimonio INC (línea separada).",
      asiento: [
        { "cuenta": "11831 - Inversión en Subsidiaria (80%)", "debe": 40000000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 40000000.00 },
        { "cuenta": "31111 - Capital Social y Patrimonio Neto (Eliminación 100% Subs.)", "debe": 40000000.00, "haber": 0 },
        { "cuenta": "12321 - Goodwill (Consolidación - Full Goodwill)", "debe": 10000000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Subsidiaria (Eliminación 80%)", "debe": 0, "haber": 40000000.00 },
        { "cuenta": "31411 - Intereses No Controladores (Patrimonio INC 20% a VJ)", "debe": 0, "haber": 10000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Consideración Transferida (80%)", "debe": [], "haber": [], "saldo": "C$ 40,000,000.00" },
        { "cuenta": "Neto Identificable VJ (100%)", "debe": [], "haber": [], "saldo": "C$ 40,000,000.00" },
        { "cuenta": "VJ INC (20%)", "debe": [], "haber": [], "saldo": "C$ 10,000,000.00" },
        { "cuenta": "GOODWILL TOTAL (Full Goodwill)", "debe": [], "haber": [], "saldo": "C$ 10,000,000.00" },
        { "cuenta": "Patrimonio INC (Full Goodwill 20%)", "debe": [], "haber": ["10,000,000.00"], "saldo": "Acreedor: C$ 10,000,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Compra Ventajosa (Bargain Purchase) - Goodwill Negativo",
      enunciado: "Matriz adquiere 100% de empresa en dificultades por C$ 5,000,000. Neto Identificable VJ (tras exhaustiva valoración pericial) = C$ 6,500,000. Consideración C$ 5M < Netos Identificables C$ 6.5M. Diferencia = C$ 1,500,000 (Goodwill Negativo). Verifique mediciones y registre ingreso inmediato.",
      explicacion: "1. Goodwill = 5,000,000 - 6,500,000 = -1,500,000 (NEGATIVO = Compra Ventajosa).\n2. NIC 3.36 / Secc. 19: Antes de reconocer ingreso, REVISAR exhaustivamente:\n   - ¿Están todos los activos/pasivos identificados y medidos a VJ?\n   - ¿Hay pasivos contingentes no reconocidos?\n   - ¿La valoración de activos (terrenos, maquinaria) es correcta?\n   - ¿Hay activos intangibles no reconocidos (marcas, listas clientes)?\n3. Si tras revisión persiste Goodwill Negativo -> INGRESO INMEDIATO en P&G.\n   Asiento: Débito 11831 Inversión 5,000,000 / Crédito 11131 Bancos 5,000,000.\n   Reexpresión Subsidiaria a VJ.\n   Ingreso Compra Ventajosa: Débito 31311 Resultados Acum. (o 41211) 1,500,000 / Crédito 11831 Inversión (o 41211) 1,500,000.\n   Revelar en Notas: Naturaleza, monto, razones (vendedor urgente, sin licitación, etc.).",
      asiento: [
        { "cuenta": "11831 - Inversión en Subsidiaria", "debe": 5000000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 5000000.00 },
        { "cuenta": "41211 - Ingreso por Compra Ventajosa (Bargain Purchase)", "debe": 0, "haber": 1500000.00 },
        { "cuenta": "11831 - Inversión en Subsidiaria (Ajuste Goodwill Negativo)", "debe": 1500000.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "Consideración Transferida", "debe": [], "haber": [], "saldo": "C$ 5,000,000.00" },
        { "cuenta": "Neto Identificable VJ", "debe": [], "haber": [], "saldo": "C$ 6,500,000.00" },
        { "cuenta": "Goodwill Negativo (Bargain Purchase)", "debe": [], "haber": [], "saldo": "C$ 1,500,000.00 (Ingreso 41211)" },
        { "cuenta": "Verificación Exhaustiva Requerida", "debe": [], "haber": [], "saldo": "Obligatoria antes de reconocer ingreso" }
      ]
    },
    {
      titulo: "Caso 4: Adquisición Escalonada (Step Acquisition) - De 30% a 60% Control",
      enunciado: "Matriz tenía 30% de Subsidiaria (Inversión C$ 12,000,000, método participación). VJ actual 30% = C$ 15,000,000. Adquiere 30% adicional por C$ 15,000,000 efectivo, alcanzando 60% (CONTROL). Fecha control: 1-jul. Netos Identificables VJ 100% = C$ 45,000,000. Calcule Goodwill, ganancia revaluación participación previa, y asientos.",
      explicacion: "1. REVALUACIÓN PARTICIPACIÓN PREVIA (30%):\n   VJ actual 30% = C$ 15,000,000. Costo libros = C$ 12,000,000.\n   GANANCIA REVALUACIÓN = 15M - 12M = C$ 3,000,000.\n   Asiento: Débito 11831 Inversión 3,000,000 / Crédito 41211 Ganancia Revaluación 3,000,000.\n   (Se reconoce en P&G del período).\n2. GOODWILL EN FECHA CONTROL (60%):\n   Consideración Total = Valor Previa (VJ 15M) + Nueva Consideración (15M) = C$ 30,000,000 (por 60%).\n   Netos Identificables VJ 60% = 45M × 60% = C$ 27,000,000.\n   Goodwill = 30M - 27M = C$ 3,000,000.\n3. ASIENTOS 1-JUL:\n   a) Revaluación: Débito 11831 Inversión 3,000,000 / Crédito 41211 Ganancia Revaluación 3,000,000.\n   b) Nueva adquisición: Débito 11831 Inversión 15,000,000 / Crédito 11131 Bancos 15,000,000.\n   c) Consolidación: Eliminar Inversión 30M (15M+15M) vs. Patrimonio 60% (27M) + Goodwill 3M.\n   Goodwill Total reconocido = 3,000,000 (incluye sinergia total).",
      asiento: [
        { "cuenta": "11831 - Inversión en Subsidiaria (Revaluación 30%)", "debe": 3000000.00, "haber": 0 },
        { "cuenta": "41211 - Ganancia por Revaluación Participación Previa", "debe": 0, "haber": 3000000.00 },
        { "cuenta": "11831 - Inversión en Subsidiaria (Nueva adquisición 30%)", "debe": 15000000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 15000000.00 },
        { "cuenta": "31111 - Patrimonio Neto Identificable Subsidiaria (60% de 45M)", "debe": 27000000.00, "haber": 0 },
        { "cuenta": "12321 - Goodwill (Consolidación)", "debe": 3000000.00, "haber": 0 },
        { "cuenta": "11831 - Inversión en Subsidiaria (Eliminación 60% = 15M + 15M)", "debe": 0, "haber": 30000000.00 }
      ],
      cuentasT: [
        { "cuenta": "VJ Participación Previa (30%)", "debe": [], "haber": [], "saldo": "C$ 15,000,000.00" },
        { "cuenta": "Ganancia Revaluación Previa", "debe": [], "haber": [], "saldo": "C$ 3,000,000.00 (Ingreso 41211)" },
        { "cuenta": "Nueva Consideración (30% adicional)", "debe": [], "haber": [], "saldo": "C$ 15,000,000.00" },
        { "cuenta": "GOODWILL TOTAL (Etapa Control 60%)", "debe": [], "haber": [], "saldo": "C$ 3,000,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Test de Deterioro Goodwill Anual - Asignación a UGE y Cálculo",
      enunciado: "Goodwill total en libros C$ 10,000,000 (de adquisiciones previas). Dos UGE: UGE-A (Planta Industrial) Goodwill asignado C$ 6,000,000; UGE-B (Red Comercial) Goodwill asignado C$ 4,000,000. Datos test deterioro 31-dic:\nUGE-A: VNC (incl. Goodwill 6M) = C$ 25,000,000. Valor Recuperable = Max(VJ-Venta C$ 28M, VU=VP Flujos C$ 26M) = C$ 28,000,000.\nUGE-B: VNC (incl. Goodwill 4M) = C$ 18,000,000. Valor Recuperable = Max(VJ-Venta C$ 15M, VU=VP Flujos C$ 16M) = C$ 16,000,000.\nRealice test deterioro, calcule deterioro por UGE y asientos.",
      explicacion: "TEST DETERIORO GOODWILL (NIC 36):\nUGE-A: VNC 25M vs. VR 28M -> VNC < VR -> NO HAY DETERIORO. (Goodwill 6M a salvo).\nUGE-B: VNC 18M vs. VR 16M -> VNC (18M) > VR (16M) -> HAY DETERIORO = 2M.\nOrden reducción UGE-B: 1) Goodwill asignado UGE-B (4M) -> reducir 2M (quedan 2M). 2) Otros activos UGE-B pro-rata (no necesario, goodwill cubre).\nASIENTO DETERIORO:\nDébito 61115 Pérdida por Deterioro Goodwill 2,000,000 / Crédito 12321 Goodwill (o 12399 Prov. Deterioro Goodwill) 2,000,000.\nGoodwill final: UGE-A 6M + UGE-B 2M = 8M (antes 10M). Pérdida 2M en P&G.\nREVELACIONES NOTAS: Goodwill por UGE, supuestos (tasa descuento 12%, crecimiento 3%), sensibilidad (si tasa +1% -> deterioro adicional). Goodwill NUNCA se revierte.",
      asiento: [
        { "cuenta": "61115 - Pérdida por Deterioro de Goodwill (UGE-B)", "debe": 2000000.00, "haber": 0 },
        { "cuenta": "12321 - Goodwill (Reducción UGE-B)", "debe": 0, "haber": 2000000.00 }
      ],
      cuentasT: [
        { "cuenta": "UGE-A: VNC 25M vs VR 28M", "debe": [], "haber": [], "saldo": "SIN DETERIORO (Goodwill 6M intacto)" },
        { "cuenta": "UGE-B: VNC 18M vs VR 16M", "debe": [], "haber": [], "saldo": "DETERIORO C$ 2,000,000.00" },
        { "cuenta": "Deterioro Goodwill UGE-B", "debe": ["2,000,000.00"], "haber": [], "saldo": "Gasto 61115: C$ 2,000,000.00" },
        { "cuenta": "Goodwill Final (6M + 2M)", "debe": [], "haber": [], "saldo": "C$ 8,000,000.00 (antes 10M)" },
        { "cuenta": "REVERSIÓN", "debe": [], "haber": [], "saldo": "NUNCA (Goodwill NUNCA se revierte, NIC 36.124)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "adv-sup-u2-q1",
      pregunta: "¿Cuál es el único método permitido para contabilizar una combinación de negocios según NIIF PYMES Sección 19?",
      opciones: [
        "Método de la fusión",
        "Método de la adquisición (Purchase Method)",
        "Método de agrupación de intereses (Pooling)",
        "Método de participación"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Método de la Adquisición (antes llamado 'compra') es el único permitido. Se prohíbe el método de agrupación de intereses (pooling of interests)."
    },
    {
      id: "adv-sup-u2-q2",
      pregunta: "En la fórmula del Goodwill, ¿qué se resta de la Consideración Transferida + VJ INC + VJ Participación Previa?",
      opciones: [
        "Solo Activos Identificables VJ",
        "Neto Valor Justo Activos Identificables - Pasivos Asumidos",
        "Solo Pasivos Asumidos VJ",
        "Patrimonio Contable de la Adquirida"
      ],
      respuestaCorrecta: 1,
      explicacion: "Goodwill = Consideración + VJ INC + VJ Participación Previa - (VJ Activos Identificables - Pasivos Asumidos) = Consideración + VJ INC + VJ Participación Previa - Netos Identificables VJ."
    },
    {
      id: "adv-sup-u2-q3",
      pregunta: "¿Qué ocurre si el cálculo del Goodwill da NEGATIVO (Consideración < Netos Identificables VJ)?",
      opciones: [
        "Se registra como activo negativo",
        "Se ignora",
        "Tras revisar mediciones, se reconoce INGRESO INMEDIATO por Compra Ventajosa (Bargain Purchase)",
        "Se registra como provisión"
      ],
      respuestaCorrecta: 2,
      explicacion: "Goodwill negativo = Compra Ventajosa (Bargain Purchase). Tras revisar exhaustivamente las mediciones, se reconoce INGRESO INMEDIATO en P&G (41211)."
    },
    {
      id: "adv-sup-u2-q4",
      pregunta: "¿Cuáles son las DOS opciones de medición para los Intereses No Controladores (INC) en una combinación de negocios?",
      opciones: [
        "Valor Justo o Valor Contable",
        "Valor Justo (Full Goodwill) o Parte Proporcional de Netos Identificables VJ",
        "Valor de Mercado o Valor de Uso",
        "Costo Histórico o Valor Justo"
      ],
      respuestaCorrecta: 1,
      explicacion: "INC: 1) Valor Justo (Full Goodwill) -> Goodwill incluye parte INC. 2) Parte Proporcional de Netos Identificables VJ -> Goodwill solo de la matriz. Elección por combinación."
    },
    {
      id: "adv-sup-u2-q5",
      pregunta: "En el test de deterioro del Goodwill (NIC 36), ¿a qué nivel se asigna el Goodwill para el test?",
      opciones: [
        "Nivel de entidad legal",
        "Nivel de segmento de reporte",
        "Nivel de Unidades Generadoras de Efectivo (UGE) que se benefician de la sinergia",
        "Nivel de activo individual"
      ],
      respuestaCorrecta: 2,
      explicacion: "Goodwill se asigna a UGE (Unidades Generadoras de Efectivo) que se espera se beneficien de las sinergias de la combinación. El test se hace a nivel UGE."
    },
    {
      id: "adv-sup-u2-q6",
      pregunta: "En el test de deterioro de una UGE, si VNC UGE > Valor Recuperable UGE, ¿cuál es el ORDEN de reducción?",
      opciones: [
        "Primero otros activos pro-rata, luego Goodwill",
        "Primero Goodwill asignado a esa UGE (hasta agotar), luego otros activos pro-rata",
        "Solo se reduce Goodwill",
        "Solo se reducen otros activos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Orden NIC 36: 1) Reducir Goodwill asignado a esa UGE (hasta agotar). 2) Reducir otros activos de la UGE pro-rata según su VNC."
    },
    {
      id: "adv-sup-u2-q7",
      pregunta: "¿Puede revertirse una pérdida por deterioro de Goodwill reconocida en períodos anteriores?",
      opciones: [
        "Sí, si el Valor Recuperable sube",
        "No, NUNCA se revierte el deterioro de Goodwill (NIC 36.124)",
        "Solo si la UGE vuelve a ser rentable",
        "Solo con autorización de la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 36.124: La pérdida por deterioro de Goodwill NUNCA se revierte, aunque las condiciones cambien. Otros activos sí pueden revertirse."
    },
    {
      id: "adv-sup-u2-q8",
      pregunta: "En una adquisición escalonada (Step Acquisition), al obtener control, ¿qué ocurre con la participación previa?",
      opciones: [
        "Se mantiene a costo histórico",
        "Se revalúa a Valor Justo en fecha de control -> Ganancia/Pérdida en P&G",
        "Se elimina",
        "Se traslada a Patrimonio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Step Acquisition: En fecha de obtención de control, revaluar participación previa a VJ -> Ganancia/Pérdida en P&G (41211/61111). Goodwill se calcula como si fuera adquisición única en fecha control."
    },
    {
      id: "adv-sup-u2-q9",
      pregunta: "¿Qué revelaciones son obligatorias en Notas para el Goodwill?",
      opciones: [
        "Solo el monto total",
        "Monto total, asignación por UGE, supuestos clave (tasa descuento, crecimiento), análisis de sensibilidad",
        "Solo la asignación por UGE",
        "No hay revelaciones obligatorias"
      ],
      respuestaCorrecta: 1,
      explicacion: "Revelaciones Goodwill: 1) Monto total, 2) Asignación por UGE, 3) Supuestos clave (tasa descuento, crecimiento perpetuo), 4) Análisis de sensibilidad (impacto cambio tasa/crecimiento)."
    },
    {
      id: "adv-sup-u2-q10",
      pregunta: "En una combinación de negocios, los costos de adquisición (honorarios legales, notariales, registro) ¿cómo se tratan?",
      opciones: [
        "Gasto del período (61111)",
        "Se capitalizan en el costo de la inversión (aumentan Goodwill)",
        "Se activan como intangible separado",
        "Se cargan a Patrimonio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Costos de adquisición (legales, notariales, registro, asesoría) NO son gasto; se CAPITALIZAN en el costo de la inversión, aumentando la Consideración Transferida y por tanto el Goodwill (Ley 822 Art. 39)."
    },
    {
      id: "adv-sup-u2-q11",
      pregunta: "¿Cómo se presenta el Patrimonio de los Intereses No Controladores (INC) en el Balance General Consolidado?",
      opciones: [
        "Dentro del Patrimonio de la Matriz",
        "Como una línea SEPARADA dentro del Patrimonio Consolidado",
        "Como Pasivo No Corriente",
        "No se presenta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Patrimonio INC se presenta como una LÍNEA SEPARADA dentro del Patrimonio Consolidado (entre Patrimonio Matriz y Total Patrimonio). Resultado INC también línea separada en Estado Resultados Consolidado."
    },
    {
      id: "adv-sup-u2-q12",
      pregunta: "En una combinación de negocios, ¿cómo se trata el Impuesto Diferido surgido por diferencias temporales?",
      opciones: [
        "Se ignora",
        "Se reconoce Activo/Pasivo Impuesto Diferido por las diferencias temporales surgidas",
        "Solo se registra si es activo",
        "Se carga a Goodwill directamente"
      ],
      respuestaCorrecta: 1,
      explicacion: "En la combinación, se reconocen Activo/Pasivo Impuesto Diferido (NIC 12 / Secc. 29) por las diferencias temporales entre VJ y base fiscal de activos/pasivos adquiridos. Afectan el Goodwill."
    }
  ]
};