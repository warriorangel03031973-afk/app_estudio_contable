export const unidad5 = {
  id: "bas-interm-u5",
  numero: 5,
  titulo: "Pasivos Corrientes, Provisiones y Contingencias (Sección 21 NIIF PYMES)",
  subtitulo: "Clasificación pasivos (corrientes/no corrientes), provisión vs. contingencia, reconocimiento, medición, revelación y tratamiento fiscal en Nicaragua (Ley 822, C$)",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Clasificación de Pasivos: Corrientes vs. No Corrientes (NIIF PYMES Secc. 4 / NIC 1):\nUn pasivo es CORRIENTE si: (a) se espera liquidar en el curso normal del ciclo operativo (ej. proveedores, nómina, impuestos), (b) se mantiene principalmente para negociar, (c) vence dentro de 12 meses tras el cierre, o (d) no tiene derecho incondicional a diferir su liquidación más de 12 meses. Todo lo demás es NO CORRIENTE (pasivos a largo plazo: préstamos bancarios LP, bonos, pasivos por arrendamiento LP, pasivo impuesto diferido).\n\nReclasificación obligatoria: Al cierre, la porción de préstamos LP que vence en los próximos 12 meses se reclasifica de 22111 (Pasivo LP) a 21311 (Pasivo CP - Porción Corriente). Esto NO cambia el total de pasivos, solo su presentación."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Pasivos Típicos Corrientes en Nicaragua (Código Comercio, Ley 822, LCT)",
      contenido: "• Proveedores (21211): Facturas por pagar, 30-60-90 días.\n• Porción Corriente Préstamos (21311): Capital + intereses vencidos < 12 meses.\n• Nómina por Pagar (21411): Sueldos, horas extras, comisiones devengadas no pagadas.\n• Retenciones por Pagar (215xx): INSS Lab 7%, IR Laboral progresivo, INSS Pat 22.5%, INATEC 2%.\n• Prestaciones por Pagar (21431 Vacaciones, 21432 Aguinaldo, 21433 Indemniz. Art. 45): Provisión 8.33% c/u sobre salario base.\n• IVA Débito por Pagar (21541): IVA facturado - IVA Crédito.\n• IR Anual por Pagar (21531): 30% Utilidad Antes Impuestos - Pagos a Cuenta (PMD, Retenciones).\n• Impuestos Municipales (IMI 1%, Matrícula, Basura ALMA).\n• Dividendos por Pagar (21711): Declarados, no pagados.\n• Documentos por Pagar CP (21321): Pagarés, letras de cambio < 1 año."
    },
    {
      tipo: "parrafo",
      contenido: "2. Provisión vs. Contingencia (NIIF PYMES Secc. 21 / NIC 37):\n• PROVISIÓN (Pasivo reconocido): Existe obligación PRESENTE (legal o implícita) por un evento PASADO; es PROBABLE (>50%) que requiera salida de recursos; y se puede ESTIMAR FIABLEMENTE el monto. Se RECONOCE en Balance (Débito Gasto / Crédito Provisión 219xx). Ej: Garantías productos, litigios probables, reestructuración anunciada, obligaciones medioambientales.\n• CONTINGENCIA (Solo revelación en Notas): Obligación posible (no probable) o monto no estimable fiablemente. NO se reconoce en Balance; se REVELA en Notas (naturaleza, estimación rango, incertidumbres). Ej: Demanda judicial incierta, garantía aval terceros, investigación fiscal en curso sin acto definitivo.\n• ACTIVO CONTINGENTE: Posible ingreso futuro (ej. demanda a favor probable). NO se reconoce; se revela si entrada de recursos es probable."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Umbral de Probabilidad y Medición (NIC 37 / Secc. 21)",
      contenido: "• PROBABLE (>50%): Provisiones. Se mide al MEJOR ESTIMADO (valor esperado = Σ monto × probabilidad). Si rango continuo -> punto medio. Descuento a valor presente si efecto tiempo es material (plazo > 1 año, tasa libre de riesgo).\n• POSIBLE (5-50%): Contingencia -> Solo revelación en Notas.\n• REMOTO (<5%): Ni provisión ni revelación (salvo garantías).\n• Reembolsos esperados (seguros, terceros): Se reconocen COMO ACTIVO SEPARADO (no neteo) solo si VIRTUALMENTE CIERTOS (>95%)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Tipos Comunes de Provisiones en Nicaragua:\n• GARANTÍAS (21911): % histórico de reparaciones/devoluciones sobre ventas del período. Ej: 2% ventas. Debe 61116 Gasto Garantías / Haber 21911 Provisión Garantías. Al atender reclamo: Debe 21911 / Haber 11511/11131.\n• LITIGIOS (21921): Demandas laborales (Art. 45 CT), civiles, fiscales. Si abogado dice 'probable pérdida' y estima monto -> Provisión. Si 'posible' -> Solo revelación.\n• REESTRUCTURACIÓN (21931): Plan formal anunciado (cierre planta, despidos masivos). Obligación surge al anunciar. Incluye indemnizaciones Art. 45 CT, preaviso, costos cierre.\n• ONEROSOS CONTRATOS (21941): Costos inevitables > beneficios esperados (ej. alquiler bodega sin uso). Provisión = exceso costos.\n• MEDIOAMBIENTALES (21951): Limpieza, sanciones Ley 217 (Ley General del Medio Ambiente)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Revelación de Contingencias en Notas (Requisito Mínimo)",
      contenido: "Para cada contingencia material (probable o posible con impacto significativo), las Notas deben incluir:\n1. Naturaleza de la contingencia.\n2. Estimación del efecto financiero (rango si no hay monto único).\n3. Incertidumbres principales.\n4. Posibilidad de reembolso (seguro, tercero).\n5. Si no se puede estimar -> declarar explícitamente 'no puede estimarse fiablemente'.\nOmisión de contingencias materiales = Calificación de auditoría 'Con Salvedades' o 'Desfavorable' (NIA 705)."
    },
    {
      tipo: "parrafo",
      contenido: "4. Tratamiento Fiscal de Provisiones y Contingencias (Ley 822 Art. 39, 43):\n• Provisiones contables (estimaciones): GENERALMENTE NO DEDUCIBLES para IR (Art. 43 LCT: 'No son deducibles las provisiones para gastos futuros'). Solo lo es el GASTO REAL cuando se materializa (pago real de garantía, pago sentencia, pago indemnización).\n• Excepciones: Provisiones técnicas de seguros (Ley 733), provisiones técnicas de bancos (SIBOIF), provisiones para prestaciones laborales (vacaciones, aguinaldo, indemnización) SÍ son deducibles si se contabilizan mensualmente (8.33% c/u) y se pagan conforme a ley.\n• Contingencias: No deducibles hasta que se materialicen (pago real).\n• Impuesto Diferido: Provisiones no deducibles -> Diferencia temporal DEDUCIBLE futura -> ACTIVO Impuesto Diferido (base provisión × 30%). Al materializarse, se revierte."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Provisión por Garantías de Productos (Basada en % Ventas)",
      enunciado: "Distribuidora de Electrodomésticos S.A. vende C$ 50,000,000 en el año. Experiencia histórica: 1.5% de ventas genera reclamos de garantía (reparaciones, repuestos, mano de obra). Al 31 diciembre, provisión actual C$ 200,000. Calcule provisión requerida, ajuste y registre. Durante enero siguiente, atiende reclamos por C$ 85,000 (repuestos C$ 50,000 + mano de obra C$ 35,000).",
      explicacion: "1. Provisión requerida = Ventas Año × % Histórico = 50,000,000 × 1.5% = C$ 750,000.\n2. Provisión actual = C$ 200,000.\n3. AJUSTE (Aumento) = 750,000 - 200,000 = C$ 550,000.\n   Asiento: Debe 61116 Gasto por Garantías de Productos 550,000 / Haber 21911 Provisión por Garantías 550,000.\n3. Enero (materialización): Reclamos C$ 85,000.\n   Asiento: Debe 21911 Provisión por Garantías 85,000 / Haber 11511 Inventario de Mercaderías (Repuestos) 50,000 + Haber 11131 Bancos Cuentas Corrientes MN (Mano obra) 35,000.\n4. Saldo provisión 31-ene = 750,000 - 85,000 = C$ 665,000.",
      asiento: [
        { "cuenta": "61116 - Gasto por Garantías de Productos", "debe": 550000.00, "haber": 0 },
        { "cuenta": "21911 - Provisión por Garantías de Productos", "debe": 0, "haber": 550000.00 },
        { "cuenta": "21911 - Provisión por Garantías de Productos (Atención reclamos)", "debe": 85000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías (Repuestos)", "debe": 0, "haber": 50000.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 35000.00 }
      ],
      cuentasT: [
        { "cuenta": "Provisión Requerida (1.5% × 50M)", "debe": [], "haber": [], "saldo": "C$ 750,000.00" },
        { "cuenta": "Ajuste Provisión (550,000)", "debe": ["550,000.00"], "haber": [], "saldo": "Gasto 61116: C$ 550,000.00" },
        { "cuenta": "21911 Provisión Saldo 31-dic", "debe": [], "haber": [], "saldo": "Acreedor: C$ 750,000.00" },
        { "cuenta": "Reclamos Enero (Materialización)", "debe": ["85,000.00"], "haber": [], "saldo": "Reducción provisión: C$ 85,000.00" },
        { "cuenta": "21911 Provisión Saldo 31-ene", "debe": [], "haber": [], "saldo": "Acreedor: C$ 665,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Provisión por Litigio Laboral Probable (Art. 45 CT)",
      enunciado: "Un exempleado demanda a la empresa por despido injustificado. Abogado interno califica: 'Probable pérdida (>70%)'. Indemnización Art. 45 CT estimada: 5 años antigüedad × 1 mes/salario = 5 meses × C$ 25,000 = C$ 125,000 + preaviso C$ 25,000 + vacaciones pendientes C$ 15,000 = C$ 165,000. Costos legales estimados C$ 20,000. Total estimado C$ 185,000. No hay provisión previa. Registre provisión. Seis meses después, sentencia: paga C$ 180,000 (5,000 menos).",
      explicacion: "1. Probable (>50%) + estimable fiablemente = PROVISIÓN (NIC 37).\n2. Mejor estimado = Indemnización 165,000 + Legales 20,000 = C$ 185,000.\n   Asiento: Debe 61117 Gasto por Litigios Laborales y Civiles / Haber 21921 Provisión por Litigios 185,000.\n   (Deducible IR? Provisión NO deducible Art. 43 LCT. Solo deducible al PAGAR real).\n   Impuesto Diferido: Prov. 185,000 × 30% = C$ 55,500 Activo por Impuesto Diferido.\n3. Sentencia (6 meses después): Paga C$ 180,000 (5,000 menos).\n   Asiento: Debe 21921 Provisión por Litigios 180,000 / Haber 11131 Bancos Cuentas Corrientes MN 180,000.\n   Diferencia 5,000 (provisión excedente): Debe 21921 Provisión por Litigios 5,000 / Haber 41211 Ganancia por Diferencial Cambiario (Ingreso por excedente de provisión) 5,000.\n   Reversión Imp. Diferido: Activo Imp. Dif. se reduce por 185,000 × 30% = 55,500 al materializarse el gasto.",
      asiento: [
        { "cuenta": "61117 - Gasto por Litigios Laborales y Civiles", "debe": 185000.00, "haber": 0 },
        { "cuenta": "21921 - Provisión por Litigios", "debe": 0, "haber": 185000.00 },
        { "cuenta": "12811 - Activo por Impuesto sobre la Renta Diferido (185,000 × 30%)", "debe": 55500.00, "haber": 0 },
        { "cuenta": "61120 - Gasto por Impuesto sobre la Renta Diferido (Ingreso)", "debe": 0, "haber": 55500.00 },
        { "cuenta": "21921 - Provisión por Litigios (Pago sentencia)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 180000.00 },
        { "cuenta": "21921 - Provisión por Litigios (Excedente 5,000)", "debe": 5000.00, "haber": 0 },
        { "cuenta": "41211 - Ganancia por Diferencial Cambiario BCN y Rendimientos (Excedente provisión)", "debe": 0, "haber": 5000.00 }
      ],
      cuentasT: [
        { "cuenta": "21921 Provisión Litigio Inicial", "debe": [], "haber": [], "saldo": "Acreedor: C$ 185,000.00" },
        { "cuenta": "12811 Activo por Impuesto Diferido (30%)", "debe": ["55,500.00"], "haber": [], "saldo": "Deudor: C$ 55,500.00" },
        { "cuenta": "Pago Sentencia (180,000)", "debe": ["180,000.00"], "haber": [], "saldo": "Reducción provisión" },
        { "cuenta": "Excedente Provisión (5,000)", "debe": [], "haber": [], "saldo": "Ingreso 41211: C$ 5,000.00" },
        { "cuenta": "21921 Provisión Final", "debe": [], "haber": [], "saldo": "Acreedor: C$ 0.00" }
      ]
    },
    {
      titulo: "Caso 3: Contingencia - Demanda Civil Posible (Solo Revelación)",
      enunciado: "Un proveedor demanda a la empresa por C$ 2,000,000 por incumplimiento de contrato de suministro. Abogado califica: 'Posible pérdida (30-40%), monto incierto'. No hay provisión. Al cierre, ¿qué se registra y qué se revela en Notas?",
      explicacion: "1. Calificación: POSIBLE (30-40% < 50%) + monto incierto = CONTINGENCIA (NIC 37). NO hay provisión. NO se registra en Balance.\n2. REVELACIÓN EN NOTAS (obligatoria):\n   - Naturaleza: Demanda civil por incumplimiento contrato suministro.\n   - Monto reclamado: C$ 2,000,000.\n   - Probabilidad: Posible (30-40% según abogado).\n   - Estimación rango: C$ 600,000 - C$ 800,000 (si pierde).\n   - Incertidumbre: Prueba documental en disputa; testigos por declarar.\n   - Reembolso: Póliza seguro responsabilidad civil cubre hasta C$ 1,000,000 (virtualmente cierto si pierde).\n3. NO asiento contable. Solo revelación en Notas a EEFF.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Contingencia (No reconocido en Balance)", "debe": [], "haber": [], "saldo": "Solo revelación en Notas" },
        { "cuenta": "Revelación Notas: Naturaleza, Monto, Probabilidad, Rango, Seguro", "debe": [], "haber": [], "saldo": "Obligatorio en Notas EEFF" }
      ]
    },
    {
      titulo: "Caso 4: Provisión por Reestructuración (Cierre Planta y Despidos Art. 45)",
      enunciado: "La junta directiva aprueba y ANUNCIA públicamente (15-ene) el cierre de la planta textil en Chinandega (efectivo 1-mar). Afecta 80 empleados. Costos estimados: Indemnizaciones Art. 45 CT (promedio 4 años × 1 mes = 4 meses/salario promedio C$ 18,000 = C$ 72,000 c/u) = C$ 5,760,000; Preaviso 1 mes = C$ 1,440,000; Vacaciones/aguinaldo pendientes = C$ 1,200,000; Costos legales/notariales = C$ 300,000. Total estimado C$ 8,700,000. Registre provisión al 31-ene (fecha anuncio).",
      explicacion: "1. Obligación surge al ANUNCIAR plan formal detallado (NIC 37.72). Fecha obligación = 15-ene.\n2. Mejor estimado = C$ 8,700,000.\n3. Asiento 31-ene: Debe 61118 Gasto por Reestructuración / Haber 21931 Provisión por Reestructuración 8,700,000.\n   (NO deducible IR hasta pagar real -> Activo Imp. Dif. 8,700,000 × 30% = 2,610,000).\n4. Ejecución mar-abr: Pagos a empleados.\n   Asiento pagos: Debe 21931 Provisión por Reestructuración / Haber 11131 Bancos Cuentas Corrientes MN.\n5. Si al final sobra/provision excedente -> Ingreso 41211.",
      asiento: [
        { "cuenta": "61118 - Gasto por Reestructuración", "debe": 8700000.00, "haber": 0 },
        { "cuenta": "21931 - Provisión por Reestructuración", "debe": 0, "haber": 8700000.00 },
        { "cuenta": "12811 - Activo por Impuesto sobre la Renta Diferido (8,700,000 × 30%)", "debe": 2610000.00, "haber": 0 },
        { "cuenta": "61120 - Gasto por Impuesto sobre la Renta Diferido (Ingreso)", "debe": 0, "haber": 2610000.00 }
      ],
      cuentasT: [
        { "cuenta": "21931 Provisión Reestructuración (31-ene)", "debe": [], "haber": [], "saldo": "Acreedor: C$ 8,700,000.00" },
        { "cuenta": "12811 Activo por Impuesto Diferido (30%)", "debe": ["2,610,000.00"], "haber": [], "saldo": "Deudor: C$ 2,610,000.00" },
        { "cuenta": "Ejecución Mar-Abr (Pagos)", "debe": [], "haber": [], "saldo": "Debe 21931 / Haber 11131 Bancos Cuentas Corrientes MN" }
      ]
    },
    {
      titulo: "Caso 5: Conciliación Fiscal de Provisiones No Deducibles (Activo Impuesto Diferido)",
      enunciado: "Al 31 diciembre, la empresa tiene provisiones contables no deducibles (Art. 43 LCT): Garantías C$ 750,000; Litigios C$ 185,000; Reestructuración C$ 8,700,000; Contrato Oneroso C$ 300,000. Total provisiones no deducibles = C$ 9,935,000. Calcule Activo por Impuesto Diferido (30%) y registre. Al año siguiente, se materializan pagos: Garantías C$ 150,000; Litigios C$ 180,000; Reestructuración C$ 5,000,000. Calcule reversión Imp. Diferido.",
      explicacion: "1. CIERRE AÑO X:\n   Base Deducible Futura = Total Prov. No Deducibles = C$ 9,935,000.\n   Activo por Impuesto Diferido = 9,935,000 × 30% = C$ 2,980,500.\n   Asiento: Debe 12811 Activo por Impuesto sobre la Renta Diferido / Haber 61120 Gasto por Impuesto sobre la Renta Diferido (Ingreso) 2,980,500.\n\n2. AÑO X+1 (Materialización pagos):\n   Pagos deducibles reales = 150,000 + 180,000 + 5,000,000 = C$ 5,330,000.\n   Base consumida = 5,330,000.\n   Reversión Activo Imp. Dif. = 5,330,000 × 30% = C$ 1,599,000.\n   Asiento: Debe 61120 Gasto por Impuesto sobre la Renta Diferido (Gasto) 1,599,000 / Haber 12811 Activo por Impuesto sobre la Renta Diferido 1,599,000.\n   Saldo Activo Imp. Dif. 31-dic X+1 = 2,980,500 - 1,599,000 = C$ 1,381,500 (pendiente provisiones restantes).",
      asiento: [
        { "cuenta": "12811 - Activo por Impuesto sobre la Renta Diferido (Cierre Año X)", "debe": 2980500.00, "haber": 0 },
        { "cuenta": "61120 - Gasto por Impuesto sobre la Renta Diferido (Ingreso)", "debe": 0, "haber": 2980500.00 },
        { "cuenta": "61120 - Gasto por Impuesto sobre la Renta Diferido (Gasto Año X+1)", "debe": 1599000.00, "haber": 0 },
        { "cuenta": "12811 - Activo por Impuesto sobre la Renta Diferido (Reversión)", "debe": 0, "haber": 1599000.00 }
      ],
      cuentasT: [
        { "cuenta": "Base Provisiones No Deducibles Año X", "debe": [], "haber": [], "saldo": "C$ 9,935,000.00" },
        { "cuenta": "12811 Activo por Impuesto Diferido Año X (30%)", "debe": ["2,980,500.00"], "haber": [], "saldo": "Deudor: C$ 2,980,500.00" },
        { "cuenta": "Pagos Materializados Año X+1 (Deducibles)", "debe": ["5,330,000.00"], "haber": [], "saldo": "Base consumida" },
        { "cuenta": "Reversión Imp. Diferido (30%)", "debe": [], "haber": [], "saldo": "C$ 1,599,000.00" },
        { "cuenta": "12811 Saldo Activo Imp. Dif. 31-dic X+1", "debe": [], "haber": [], "saldo": "Deudor: C$ 1,381,500.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-interm-u5-q1",
      pregunta: "¿Cuál es el criterio principal para clasificar un pasivo como CORRIENTE según NIIF PYMES Sección 4?",
      opciones: [
        "Que sea un préstamo bancario",
        "Que venza dentro de 12 meses después del cierre o sea parte del ciclo operativo normal",
        "Que tenga garantía hipotecaria",
        "Que sea en moneda extranjera"
      ],
      respuestaCorrecta: 1,
      explicacion: "Pasivo corriente: se liquida en ciclo operativo normal, o vence < 12 meses post-cierre, o no hay derecho a diferir > 12 meses."
    },
    {
      id: "bas-interm-u5-q2",
      pregunta: "Según NIC 37 / NIIF PYMES Sección 21, ¿cuáles son los TRES requisitos para reconocer una PROVISIÓN?",
      opciones: [
        "Obligación futura, posible, monto exacto",
        "Obligación presente por evento pasado, probable salida de recursos, monto estimable fiablemente",
        "Obligación posible, monto estimado, revelación en notas",
        "Demanda judicial, abogado dice que pierde, monto reclamado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Provisión requiere: 1) Obligación PRESENTE (legal/constructiva) por evento PASADO, 2) PROBABLE (>50%) salida de recursos, 3) Monto ESTIMABLE FIABLEMENTE."
    },
    {
      id: "bas-interm-u5-q3",
      pregunta: "Una demanda judicial donde el abogado dice 'posible pérdida (30%)' y monto incierto, ¿cómo se clasifica?",
      opciones: [
        "Provisión (se registra en Balance)",
        "Contingencia (solo revelación en Notas)",
        "Activo contingente",
        "No se registra ni revela"
      ],
      respuestaCorrecta: 1,
      explicacion: "Probable >50% = Provisión. Posible (5-50%) = Contingencia (solo revelación en Notas). Remoto <5% = nada."
    },
    {
      id: "bas-interm-u5-q4",
      pregunta: "¿Cuál es el umbral de probabilidad para 'PROBABLE' según NIC 37?",
      opciones: [
        "> 95%",
        "> 50%",
        "> 10%",
        "> 5%"
      ],
      respuestaCorrecta: 1,
      explicacion: "Probable = más probable que no (>50%). Posible = 5-50%. Remoto = <5%."
    },
    {
      id: "bas-interm-u5-q5",
      pregunta: "Según Ley 822 Art. 43, ¿las provisiones contables (estimaciones) son deducibles para IR?",
      opciones: [
        "Sí, siempre",
        "No, GENERALMENTE NO son deducibles; solo lo es el gasto real al materializarse",
        "Solo las de garantías",
        "Solo si las autoriza la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 43 LCT: 'No son deducibles las provisiones para gastos futuros'. Solo deducible el gasto REAL al pagarse (pago garantía, sentencia, indemnización)."
    },
    {
      id: "bas-interm-u5-q6",
      pregunta: "Una provisión no deducible para IR genera ¿qué efecto en Impuesto Diferido?",
      opciones: [
        "Pasivo por Impuesto Diferido",
        "Activo por Impuesto Diferido (diferencia temporal deducible futura)",
        "No genera efecto",
        "Gasto IR Corriente mayor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Provisión contable (gasto) > Deducción fiscal (0) -> Gasto contable mayor -> Utilidad contable menor -> Diferencia temporal DEDUCIBLE futura -> ACTIVO por Impuesto Diferido (base × 30%)."
    },
    {
      id: "bas-interm-u5-q7",
      pregunta: "¿Qué se requiere para reconocer un REEMBOLSO esperado (ej. seguro) como ACTIVO separado?",
     explicacion: "NIC 37.53: El reembolso se reconoce como activo separado SOLO si es VIRTUALMENTE CIERTO (>95%). No se hace neteo con la provisión.",
      opciones: [
        "Probable (>50%)",
        "Posible (30%)",
        "Virtualmente cierto (>95%)",
        "Remoto (<5%)"
      ],
      respuestaCorrecta: 2,
      explicacion: "NIC 37.53: El reembolso se reconoce como activo separado SOLO si es VIRTUALMENTE CIERTO (>95%). No se hace neteo con la provisión."
    },
    {
      id: "bas-interm-u5-q8",
      pregunta: "Al anunciar un plan formal de reestructuración (cierre planta, despidos), ¿cuándo surge la obligación de provisión?",
      opciones: [
        "Al pagar las indemnizaciones",
        "Al anunciar el plan detallado públicamente",
        "Al firmar los finiquitos",
        "Al finalizar el año fiscal"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 37.72: La obligación por reestructuración surge cuando se ANUNCIA un plan formal y detallado a los afectados (expectativa válida)."
    },
    {
      id: "bas-interm-u5-q9",
      pregunta: "¿Qué se revela en Notas para una CONTINGENCIA material (no provisión)?",
      opciones: [
        "Solo el monto reclamado",
        "Naturaleza, estimación rango, incertidumbres, posible reembolso, y si no se puede estimar declararlo",
        "Solo la probabilidad",
        "Nada, es secreto profesional"
      ],
      respuestaCorrecta: 1,
      explicacion: "Notas contingencia: 1) Naturaleza, 2) Estimación rango, 3) Incertidumbres, 4) Reembolso posible, 5) Si no estimable -> declararlo explícitamente."
    },
    {
      id: "bas-interm-u5-q10",
      pregunta: "Si una provisión por litigio de C$ 500,000 se materializa en pago de C$ 480,000, ¿qué ocurre con la diferencia de C$ 20,000?",
      opciones: [
        "Queda en provisión para próximo año",
        "Se reconoce como Ingreso (41211) por excedente de provisión",
        "Se carga a Gasto Administrativo",
        "Se ignora"
      ],
      respuestaCorrecta: 1,
      explicacion: "Excedente de provisión (provisión > pago real) = Ingreso 41211. Déficit (pago > provisión) = Gasto adicional 61117."
    },
    {
      id: "bas-interm-u5-q11",
      pregunta: "¿Qué provisión SÍ es deducible para IR en Nicaragua si se contabiliza mensualmente?",
      opciones: [
        "Garantías productos",
        "Litigios civiles",
        "Prestaciones laborales (vacaciones, aguinaldo, indemnización 8.33% c/u)",
        "Reestructuración"
      ],
      respuestaCorrecta: 2,
      explicacion: "Provisiones para prestaciones laborales (vacaciones 8.33%, aguinaldo 8.33%, indemnización Art. 45 8.33%) SÍ son deducibles si se contabilizan mensualmente y pagan conforme a ley."
    },
    {
      id: "bas-interm-u5-q12",
      pregunta: "Una provisión no deducible de C$ 1,000,000 genera Activo Impuesto Diferido de ¿cuánto (tasa 30%)?",
      opciones: [
        "C$ 30,000",
        "C$ 300,000",
        "C$ 1,000,000",
        "C$ 3,000,000"
      ],
      respuestaCorrecta: 1,
      explicacion: "Activo Imp. Diferido = Base deducible futura (provisión no deducible) × Tasa IR 30% = 1,000,000 × 30% = C$ 300,000."
    }
  ]
};