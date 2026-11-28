export const unidad5 = {
  id: "car-dt-u5",
  numero: 5,
  titulo: "Auditoría Tributaria Preventiva: Cruces VET (IVA vs. Ingresos IR vs. Retenciones)",
  subtitulo: "Metodología de auditoría preventiva, cruces automatizados VET (Facturación vs. Declaraciones), detección de inconsistencias, papeles de trabajo, hallazgos tipo y regularización voluntaria antes de fiscalización DGI",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Concepto y Objetivos de la Auditoría Tributaria Preventiva:\nLa auditoría tributaria preventiva es un examen sistemático y voluntario que realiza el contribuyente (o su asesor) ANTES de una fiscalización DGI, para identificar, cuantificar y corregir inconsistencias, errores u omisiones en el cumplimiento de obligaciones tributarias. Objetivos:\n1. EVITAR fiscalización DGI (reducción riesgo selección por riesgo).\n2. EVITAR multas, intereses, sanciones (regularización voluntaria Art. 73 Ley 562: reduce multa 50% si paga antes de pliego cargos).\n3. OPTIMIZAR carga tributaria (detección créditos fiscales no aprovechados, deducciones omitidas).\n4. FORTALECER controles internos tributarios (conciliaciones automáticas, alertas tempranas).\n5. CUMPLIR deberes formales (Ley 562 Art. 30-45) y sustanciales (Ley 822)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Regularización Voluntaria (Ley 562 Art. 73 - Beneficio Multa):",
      contenido: "Si contribuyente REGULARIZA VOLUNTARIAMENTE (paga impuesto + interés) ANTES de notificación Pliego de Cargos:\n• MULTA SE REDUCE 50% (Art. 73 Ley 562).\n• Si paga ANTES de requerimiento escrito -> Multa 25%.\n• Si paga ANTES de inicio fiscalización -> Multa 10%.\n• INTERÉS MORATORIO SIEMPRE se paga (1.5% mensual).\n• NO aplica si ya hay Pliego de Cargos notificado (entonces multa 50-200%)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Cruces Automatizados VET (Facturación Electrónica vs. Declaraciones):\nEl sistema VET (Venta Electrónica de Tiquetes) de DGI permite cruces masivos en tiempo real. Principales cruces preventivos:\n\nA. CRUCE VENTAS: Facturas Emitidas (VET) vs. Declaración IVA (Ventas Netas) vs. Declaración IR (Ingresos Gravados).\n   - Detección: Omisión ingresos (Facturas > Declaradas), Diferencia IVA/IR, Facturas anuladas no declaradas, Exportaciones tasa 0 no declaradas.\n   - Umbral Alerta: Diferencia > 5% (configurable).\n\nB. CRUCE COMPRAS/CRÉDITO IVA: Facturas Recibidas (VET Proveedores) vs. IVA Crédito Declarado vs. Registro Compras.\n   - Detección: Crédito IVA indebido (facturas canceladas, proveedores inexistentes, gastos no deducibles), Facturas no registradas en Registro Compras, IVA Crédito no declarado.\n\nC. CRUCE RETENCIONES: Retenciones Sufridas (VET Cliente nos retuvo) vs. Retenciones Declaradas (Formulario Retenciones) vs. Certificados Retención Emitidos.\n   - Detección: Retenciones sufridas no declaradas (cliente retuvo pero no declaramos), Retenciones declaradas sin certificado, Retenciones en exceso no creditadas.\n\nD. CRUCE IMPORTACIONES: DUCA-D (Importaciones) vs. IVA Crédito (Importaciones) vs. Registro Compras (Importaciones).\n   - Detección: IVA Importaciones no creditado, DAI/ISC no declarados, Valor CIF vs. Valor Declarado.\n\nE. CRUCE RETENCIONES PRACTICADAS: Retenciones Practicadas (A terceros) vs. Retenciones Declaradas vs. Certificados Emitidos.\n   - Detección: Retenciones practicadas no declaradas, Certificados no emitidos, Retenciones en exceso/defecto."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Umbrales de Alerta Comunes (Configuración DGI / Mejores Prácticas):",
      contenido: "• Ventas VET vs. Declaradas: Diferencia > 5% (Monto Absoluto > C$ 100,000).\n• IVA Crédito vs. Declarado: Diferencia > 3% (Monto > C$ 50,000).\n• Retenciones Sufridas vs. Declaradas: Diferencia > 2% (Monto > C$ 20,000).\n• Retenciones Practicadas vs. Declaradas: Diferencia > 1% (Monto > C$ 10,000).\n• Importaciones DUCA vs. IVA Crédito: Diferencia > 1% (Monto > C$ 50,000).\n• Coherencia IR/IVA: Utilidad IR vs. IVA Neto (Ratio esperado sector).\n• Coherencia Retenciones IR/IVA: Retenciones vs. Base Imponible Declarada."
    },
    {
      tipo: "parrafo",
      contenido: "3. Metodología de Auditoría Preventiva (Pasos Prácticos):\n1. PLANIFICACIÓN: Alcance (períodos, tributos), Equipo (Contador, Auditor, Sistemas), Herramientas (Excel/Power BI/ACL, VET API, DGI Consultas), Cronograma.\n2. OBTENCIÓN DATOS: Descarga masiva VET (Facturas Emitidas/Recibidas, Anuladas, Notas Crédito/Débito), Descarga Declaraciones DGI (IVA Mensual, IR Anual, Retenciones Mensuales, PMD, Pago a Cuenta), Contabilidad (Mayor, Diario, Registro Compras/Ventas, Mayor Auxiliar CxC/CxP), Bancos (Estados Cuenta, Conciliaciones).\n3. CONCILIACIONES AUTOMATIZADAS (Excel/Power BI/ACL):\n   a) VENTAS: VET Emitidas vs. IVA Declarado vs. IR Ingresos vs. Contabilidad (Cuenta 41111).\n   b) COMPRAS/IVA CRÉDITO: VET Recibidas vs. IVA Crédito Declarado vs. Registro Compras vs. Contabilidad (Cuenta 11711).\n   c) RETENCIONES SUFRIDAS: VET Retenciones vs. Retenciones Declaradas vs. Certificados vs. Contabilidad (Cta 11731).\n   d) RETENCIONES PRACTICADAS: Retenciones Emitidas vs. Declaradas vs. Certificados Emitidos.\n   e) IMPORTACIONES: DUCA-D vs. IVA Crédito Import vs. Registro Compras.\n   e) COHERENCIA IR/IVA: Utilidad Neta IR vs. IVA Neto (Ratio Sector).\n4. ANÁLISIS DIFERENCIAS: Clasificación (Error contable, Omisión intencional, Diferencia temporal, Error VET, Exención/Tasa 0). Cuantificación (Impuesto, Multa, Interés).\n5. CLASIFICACIÓN HALLAZGOS: Tipo A (Crítico - Fraude/Evasión), Tipo B (Importante - Error Material), Tipo C (Menor - Error Formal/Temporal).\n6. INFORME PREVENTIVO: Resumen Ejecutivo, Hallazgos Detallados (Cuantificación, Fundamento Legal, Riesgo), Recomendaciones (Asientos Correctivos, Regularización Voluntaria, Mejora Controles).\n7. REGULARIZACIÓN VOLUNTARIA: Asientos correctivos, Pagos (Impuesto + Interés), Presentación Declaraciones Rectificativas (IVA, IR, Retenciones), Pago Voluntario (Beneficio Art. 73: Multa -50%).\n8. MEJORA CONTROLES: Conciliaciones Mensuales Automatizadas, Alertas Tempranas (Umbrales), Capacitación Personal, Checklist Cierre Mensual."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Papeles de Trabajo Auditoría Preventiva (Estructura Mínima):",
      contenido: "WP-PREV-01: Carta Encargo / Alcance.\nWP-PREV-02: Cronograma / Equipo.\nWP-PREV-03: Descargas VET / Declaraciones / Contabilidad (Origen Datos).\nWP-PREV-04: Conciliación Ventas (VET vs IVA vs IR vs Contab.) - Hallazgos.\nWP-PREV-05: Conciliación Compras/IVA Crédito - Hallazgos.\nWP-PREV-06: Conciliación Retenciones Sufridas - Hallazgos.\nWP-PREV-07: Conciliación Retenciones Practicadas - Hallazgos.\nWP-PREV-08: Conciliación Importaciones - Hallazgos.\nWP-PREV-09: Coherencia IR/IVA - Hallazgos.\nWP-PREV-10: Resumen Hallazgos (Clasificación A/B/C, Cuantificación, Riesgo).\nWP-PREV-11: Asientos Correctivos Propuestos.\nWP-PREV-12: Declaraciones Rectificativas Propuestas.\nWP-PREV-13: Cálculo Regularización Voluntaria (Impuesto + Interés - 50% Multa).\nWP-PREV-14: Plan Mejora Controles (Conciliaciones Mensuales, Alertas, Capacitación).\nWP-PREV-15: Carta Gerencia / Compromiso Regularización."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Conciliación Automatizada Ventas - VET vs. IVA vs. IR vs. Contabilidad",
      enunciado: "Datos 2023 'Exportadora Café S.A.' (C$):\nFacturas Emitidas VET (Total Año): 125,000,000.\nVentas Netas Declaradas IVA (Suma 12 meses): 118,000,000.\nIngresos Gravados Declarados IR Anual: 120,000,000.\nCuenta 41111 Ventas Contabilidad (Mayor): 122,500,000.\nFacturas Anuladas VET (Año): 3,000,000.\nNotas Crédito Emitidas VET: 1,500,000.\nExportaciones Tasa 0% (VET): 5,000,000.\nRealice conciliación automatizada, identifique diferencias, clasifique hallazgos y proponga asientos correctivos.",
      explicacion: "CONCILIACIÓN VENTAS 2023:\n1. VET EMITIDAS BRUTAS: 125,000,000\n   - Anuladas: (3,000,000)\n   - Notas Crédito: (1,500,000)\n   - Exportaciones Tasa 0%: (5,000,000) [No gravadas IVA/IR]\n   = VET NETAS GRAVADAS = 115,500,000\n\n2. DECLARACIONES:\n   IVA Ventas Netas Declaradas: 118,000,000\n   IR Ingresos Gravados Declarados: 120,000,000\n\n3. CONTABILIDAD (Cta 41111): 122,500,000\n\nHALLAZGOS:\n1. VET Netas (115.5M) vs. IVA Declarado (118M) = DIFERENCIA +2.5M (IVA DECLARÓ MÁS).\n   Posible: Facturas tasa 0% declaradas como gravadas, o error nota crédito.\n   Riesgo: IVA Débito pagado en exceso (recuperable) O IVA Crédito indebido si compras.\n\n2. VET Netas (115.5M) vs. IR Declarado (120M) = DIFERENCIA +4.5M (IR DECLARÓ MÁS).\n   Posible: Ingresos no gravados IVA (exportaciones, exentas) declarados en IR.\n   Riesgo: IR pagado en exceso (recuperable).\n\n3. VET Netas (115.5M) vs. Contabilidad (122.5M) = DIFERENCIA +7M (CONTABILIDAD MAYOR).\n   Posible: Contabilidad incluye exportaciones tasa 0% (5M) + notas crédito no anuladas en VET (1.5M) + diferencia temporal (0.5M).\n\nCLASIFICACIÓN HALLAZGOS:\nA. Tipo B (Importante): Diferencia IVA 2.5M -> Cuantificación IVA 15% × 2.5M = 375k. Regularizar Declaración IVA (Rectificativa).\nB. Tipo B (Importante): Diferencia IR 4.5M -> IR 30% × 4.5M = 1.35M. Regularizar Declaración IR (Rectificativa).\nC. Tipo C (Menor): Diferencia Contabilidad 7M -> Conciliar (Exportaciones 5M + NC 1.5M + Temp 0.5M). Ajuste contable si corresponde.\n\nASIENTOS CORRECTIVOS PROPUESTOS:\n1. Rectificativa IVA: Débito 21541 IVA Débito 375k / Crédito 11711 IVA Crédito 375k (si pagó en exceso) O Débito 11711 / Crédito 21541 (si declaró menos).\n2. Rectificativa IR: Débito 21531 IR Anual 1.35M / Crédito 11131 Bancos (pago) O Débito 11711 / Crédito 21531 (si pagó en exceso).",
      asiento: [
        { "cuenta": "21541 - IVA Débito por Pagar (Rectificativa IVA)", "debe": 0, "haber": 375000.00 },
        { "cuenta": "11711 - IVA Crédito Fiscal (Rectificativa IVA)", "debe": 375000.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar (Rectificativa IR)", "debe": 0, "haber": 1350000.00 },
        { "cuenta": "11711 - IVA Crédito Fiscal (Rectificativa IR)", "debe": 1350000.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "VET Netas Gravadas", "debe": [], "haber": [], "saldo": "C$ 115,500,000.00" },
        { "cuenta": "IVA Declarado", "debe": [], "haber": [], "saldo": "C$ 118,000,000.00" },
        { "cuenta": "IR Declarado", "debe": [], "haber": [], "saldo": "C$ 120,000,000.00" },
        { "cuenta": "Contabilidad (41111)", "debe": [], "haber": [], "saldo": "C$ 122,500,000.00" },
        { "cuenta": "Diferencia IVA (Declarado - VET)", "debe": [], "haber": [], "saldo": "C$ +2,500,000.00 (IVA declaró más)" },
        { "cuenta": "Diferencia IR (Declarado - VET)", "debe": [], "haber": [], "saldo": "C$ +4,500,000.00 (IR declaró más)" },
        { "cuenta": "Diferencia Contabilidad", "debe": [], "haber": [], "saldo": "C$ +7,000,000.00 (Contab. mayor)" },
        { "cuenta": "Hallazgo Tipo B (IVA)", "debe": [], "haber": [], "saldo": "IVA 375,000 en juego" },
        { "cuenta": "Hallazgo Tipo B (IR)", "debe": [], "haber": [], "saldo": "IR 1,350,000 en juego" }
      ]
    },
    {
      titulo: "Caso 2: Cruce Compras/IVA Crédito - Detección Crédito Indebido",
      enunciado: "Datos 2023 'Industrial Nicaraguense S.A.' (C$):\nFacturas Recibidas VET (Proveedores): 85,000,000.\nIVA Crédito Declarado (Suma 12 meses): 12,800,000.\nRegistro Compras Contabilidad (Cta 11511 + 61111): 82,000,000.\nFacturas Canceladas VET (Año): 2,500,000 (IVA 375,000).\nFacturas Proveedores Inexistentes (DGI): 1,200,000 (IVA 180,000).\nGastos No Deducibles (Reuniones, Representación): 3,000,000 (IVA 450,000).\nRealice cruce, identifique IVA Crédito indebido y proponga rectificativa.",
      explicacion: "CRUCE COMPRAS / IVA CRÉDITO 2023:\n1. VET RECIBIDAS BRUTAS: 85,000,000\n   - Canceladas: (2,500,000) -> IVA 375,000\n   = VET NETAS = 82,500,000\n\n2. IVA CRÉDITO DECLARADO: 12,800,000 (15% sobre base declarada).\n   Base Imponible Declarada = 12,800,000 / 15% = 85,333,333.\n\n3. REGISTRO COMPRAS CONTABILIDAD: 82,000,000\n\nHALLAZGOS IVA CRÉDITO INDEBIDO:\n1. Facturas Canceladas (2.5M): IVA 375,000 creditado indebidamente (ya no procede crédito).\n2. Proveedores Inexistentes (1.2M): IVA 180,000 creditado indebidamente (proveedor fantasma).\n3. Gastos No Deducibles (3M): IVA 450,000 creditado indebidamente (gastos no generan IVA crédito Art. 33 LCT).\n\nTOTAL IVA CRÉDITO INDEBIDO = 375,000 + 180,000 + 450,000 = C$ 1,005,000.\nBase Imponible Indeabida = 1,005,000 / 15% = 6,700,000.\n\nEFECTO FISCAL:\n• IVA Débito por Pagar (Rectificativa) = C$ 1,005,000.\n• Multa Material (50-200% × 1,005,000) = 502,500 a 2,010,000.\n• Interés Moratorio (1.5% mensual).\n• Regularización Voluntaria (Art. 73): Multa -50% si paga antes de pliego cargos.\n\nASIENTO RECTIFICATIVA IVA:\nDébito 21541 IVA Débito por Pagar 1,005,000\nCrédito 11711 IVA Crédito Fiscal 1,005,000",
      asiento: [
        { "cuenta": "21541 - IVA Débito por Pagar (Rectificativa IVA Crédito Indebido)", "debe": 1005000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (Reversión Crédito Indebido)", "debe": 0, "haber": 1005000.00 }
      ],
      cuentasT: [
        { "cuenta": "VET Recibidas Netas", "debe": [], "haber": [], "saldo": "C$ 82,500,000.00" },
        { "cuenta": "Base IVA Crédito Declarada", "debe": [], "haber": [], "saldo": "C$ 85,333,333.00" },
        { "cuenta": "Registro Compras Contab.", "debe": [], "haber": [], "saldo": "C$ 82,000,000.00" },
        { "cuenta": "IVA Crédito Indebido Total", "debe": [], "haber": [], "saldo": "C$ 1,005,000.00" },
        { "cuenta": "  - Facturas Canceladas", "debe": [], "haber": [], "saldo": "C$ 375,000.00" },
        { "cuenta": "  - Proveedores Inexistentes", "debe": [], "haber": [], "saldo": "C$ 180,000.00" },
        { "cuenta": "  - Gastos No Deducibles", "debe": [], "haber": [], "saldo": "C$ 450,000.00" },
        { "cuenta": "Multa Material (50-200%)", "debe": [], "haber": [], "saldo": "C$ 502,500 - 2,010,000" }
      ]
    },
    {
      titulo: "Caso 3: Cruce Retenciones - Sufridas vs. Declaradas vs. Certificados",
      enunciado: "Datos 2023 'Servicios Profesionales S.A.' (C$):\nRetenciones IVA Sufridas (VET Clientes): 4,500,000 (Certificados Emitidos: 4,400,000).\nRetenciones IVA Declaradas (Formulario Mensual): 4,200,000.\nRetenciones IR Sufridas (VET Clientes): 1,800,000 (Certificados: 1,750,000).\nRetenciones IR Declaradas (Formulario Mensual): 1,600,000.\nRetenciones PRACTICADAS (A Terceros): IVA 3,200,000 (Certificados Emitidos: 3,100,000), IR 1,200,000 (Certificados: 1,150,000).\nRetenciones Practicadas Declaradas: IVA 3,000,000, IR 1,100,000.\nRealice cruces completos, identifique diferencias y proponga regularización.",
      explicacion: "CRUCE RETENCIONES 2023:\n\n1. RETENCIONES SUFRIDAS (Nos Retuvieron):\n   IVA: VET 4,500,000 vs. Certificados 4,400,000 vs. Declaradas 4,200,000.\n   Diferencias:\n   - VET vs. Certificados: 100,000 (Clientes retuvieron pero no emitieron certificado).\n   - VET vs. Declaradas: 300,000 (No declaramos retenciones sufridas -> Perdida crédito fiscal).\n   - Certificados vs. Declaradas: 200,000 (Tenemos certificado pero no declaramos).\n   IR: VET 1,800,000 vs. Certificados 1,750,000 vs. Declaradas 1,600,000.\n   Diferencias:\n   - VET vs. Certificados: 50,000.\n   - VET vs. Declaradas: 200,000.\n   - Certificados vs. Declaradas: 150,000.\n\n2. RETENCIONES PRACTICADAS (A Terceros):\n   IVA: Practicadas 3,200,000 vs. Certificados Emitidos 3,100,000 vs. Declaradas 3,000,000.\n   Diferencias:\n   - Practicadas vs. Certificados: 100,000 (Retuvimos pero no emitimos certificado -> Infracción formal).\n   - Practicadas vs. Declaradas: 200,000 (No declaramos retenciones practicadas -> Multa material).\n   - Certificados vs. Declaradas: 100,000.\n   IR: Practicadas 1,200,000 vs. Certificados 1,150,000 vs. Declaradas 1,100,000.\n   Diferencias:\n   - Practicadas vs. Certificados: 50,000.\n   - Practicadas vs. Declaradas: 100,000.\n   - Certificados vs. Declaradas: 50,000.\n\nTOTAL DIFERENCIAS NO DECLARADAS:\nSufridas IVA: 300,000 (Pérdida crédito fiscal).\nSufridas IR: 200,000 (Pérdida crédito fiscal).\nPracticadas IVA: 200,000 (Multa material por no declarar retenciones practicadas).\nPracticadas IR: 100,000 (Multa material).\n\nREGULARIZACIÓN:\n1. Presentar Declaraciones Rectificativas Retenciones (IVA/IR) mensuales afectadas.\n2. Pagar retenciones no declaradas + Interés Moratorio (1.5% mes).\n3. Emitir Certificados Pendientes (Sufridas 100k IVA + 50k IR; Practicadas 100k IVA + 50k IR).\n4. Beneficio Art. 73: Multa -50% si regulariza antes de pliego cargos.",
      asiento: [
        { "cuenta": "11711 - IVA Crédito Fiscal (Rectificativa Ret. Sufridas IVA)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "11731 - Retenciones de IR que nos Efectuaron (Rectificativa Ret. Sufridas IR)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "21541 - IVA Débito por Pagar (Compensación Ret. Sufridas IVA)", "debe": 0, "haber": 300000.00 },
        { "cuenta": "21531 - IR Anual por Pagar (Compensación Ret. Sufridas IR)", "debe": 0, "haber": 200000.00 },
        { "cuenta": "21541 - IVA Retenido a Terceros por Pagar (Entero Rectificativa)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "21521 - Retención IR a Terceros por Pagar (Entero Rectificativa)", "debe": 100000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 300000.00 }
      ],
      cuentasT: [
        { "cuenta": "Ret. Sufridas IVA No Declaradas", "debe": [], "haber": [], "saldo": "C$ 300,000.00 (Pérdida Crédito)" },
        { "cuenta": "Ret. Sufridas IR No Declaradas", "debe": [], "haber": [], "saldo": "C$ 200,000.00 (Pérdida Crédito)" },
        { "cuenta": "Ret. Practicadas IVA No Declaradas", "debe": [], "haber": [], "saldo": "C$ 200,000.00 (Multa Material)" },
        { "cuenta": "Ret. Practicadas IR No Declaradas", "debe": [], "haber": [], "saldo": "C$ 100,000.00 (Multa Material)" },
        { "cuenta": "Certificados Pendientes Emitir", "debe": [], "haber": [], "saldo": "IVA 200k + IR 100k = 300k" }
      ]
    },
    {
      titulo: "Caso 4: Informe de Auditoría Preventiva - Estructura y Hallazgos Tipo A/B/C",
      enunciado: "Basado en los Casos 1-3, elabore la estructura del Informe de Auditoría Preventiva para 'Grupo Industrial Nicaraguense' (C$), incluyendo: Resumen Ejecutivo, Resumen Hallazgos por Tipo (A/B/C), Cuantificación Total Riesgo, Asientos Correctivos Consolidados, Plan Regularización Voluntaria (Cronograma, Beneficio Art. 73), y Plan Mejora Controles (Conciliaciones Mensuales, Alertas Tempranas, Capacitación).",
      explicacion: "INFORME AUDITORÍA PREVENTIVA - GRUPO INDUSTRIAL NICARAGUENSE\nPeríodo: 2023 | Fecha: 15-ene-2024 | Equipo: CPA Juan Pérez, Auditor María López\n\nRESUMEN EJECUTIVO:\nSe realizó auditoría preventiva tributaria 2023 (Ene-Dic) mediante cruces automatizados VET vs. Declaraciones vs. Contabilidad. Objetivo: Identificar inconsistencias, cuantificar riesgo fiscal, proponer regularización voluntaria (Art. 73 Ley 562: Multa -50%) y mejorar controles.\n\nRESUMEN HALLAZGOS:\nTIPO A (CRÍTICO - FRAUDE/EVASIÓN): 0 hallazgos.\nTIPO B (IMPORTANTE - ERROR MATERIAL): 4 hallazgos:\n  B1. IVA Crédito Indebido (Casos 2): C$ 1,005,000 (Facturas canceladas, proveedores inexistentes, gastos no deducibles). Riesgo: Multa 502k-2M + Interés.\n  B2. IVA Débito Diferencia Ventas (Caso 1): C$ 375,000 (IVA declarado > VET).\n  B3. Retenciones No Declaradas (Caso 3): IVA 300k + IR 200k (Sufridas) + IVA 200k + IR 100k (Practicadas).\n  B4. Diferencia IR vs VET: C$ 1,350,000 IR (Declarado > VET).\nTIPO C (MENOR - ERROR FORMAL/TEMPORAL): 3 hallazgos:\n  C1. Diferencia Contabilidad vs VET Ventas: 7M (Exportaciones 5M + NC 1.5M + Temp 0.5M).\n  C2. Certificados Retenciones Pendientes Emitir: IVA 200k + IR 100k.\n  C3. Diferencia Contabilidad vs VET Compras: 500k (Diferencia temporal).\n\nCUANTIFICACIÓN TOTAL RIESGO FISCAL:\nImpuesto Pendiente Regularizar: IVA 1,050,000 + IR 1,550,000 = C$ 2,600,000.\nMulta Material Estimada (50% base): C$ 1,300,000 (Rango 650k - 2.6M).\nInterés Moratorio Estimado (6 meses × 1.5%): C$ 234,000.\nTOTAL RIESGO FISCAL (Sin Regularizar): C$ 4,134,000 aprox.\nCON REGULARIZACIÓN VOLUNTARIA (Art. 73 - Multa -50%):\nMulta Reducida: ~C$ 650,000. Total a Pagar ~ C$ 3,184,000. AHORRO: ~C$ 950,000.\n\nASIENTOS CORRECTIVOS CONSOLIDADOS: (Ver Casos 1-3 detail).\nPLAN REGULARIZACIÓN VOLUNTARIA (Cronograma 30 días):\nSemana 1: Asientos Correctivos + Cálculo Interés Moratorio (6 meses × 1.5%).\nSemana 2: Declaraciones Rectificativas IVA (12 meses) + IR Anual Rectificativa.\nSemana 3: Declaraciones Rectificativas Retenciones (12 meses IVA/IR).\nSemana 4: Pago Voluntario (Impuesto + Interés - 50% Multa Art. 73) + Certificados Pendientes.\n\nPLAN MEJORA CONTROLES (Implementación 60 días):\n1. CONCILIACIONES MENSUALES AUTOMATIZADAS (Power BI/Excel): VET vs IVA vs IR vs Contab. (Día 5 c/mes).\n2. ALERTAS TEMPRANAS (Umbrales): Ventas >5%, IVA Crédito >3%, Retenciones >2%, Importaciones >1%.\n3. CHECKLIST CIERRE MENSUAL: Checklist 20 puntos (VET descargado, IVA conciliado, Retenciones certificadas, Rectificativas presentadas).\n4. CAPACITACIÓN: Taller 4h 'Cruces VET y Regularización Voluntaria' (Contabilidad + Gerencia).\n5. AUTOMATIZACIÓN: Macro Excel / Power BI para descarga VET API y conciliación automática (Día 1 c/mes).\n6. MONITOREO: KPI Mensual: Diferencia Ventas <1%, IVA Crédito <0.5%, Retenciones 0% diferencia.\n\nCARTA COMPROMISO GERENCIA: Firmada por Gerente General y Contador, compromete implementación plan 60 días y reporte mensual a Directorio.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Hallazgos Tipo A (Crítico)", "debe": [], "haber": [], "saldo": "0" },
        { "cuenta": "Hallazgos Tipo B (Importante)", "debe": [], "haber": [], "saldo": "4 (Riesgo Fiscal C$ 2.6M)" },
        { "cuenta": "Hallazgos Tipo C (Menor)", "debe": [], "haber": [], "saldo": "3 (Errores Formales/Temporales)" },
        { "cuenta": "Riesgo Fiscal Total (Sin Regularizar)", "debe": [], "haber": [], "saldo": "C$ ~4,134,000" },
        { "cuenta": "Con Regularización Voluntaria (Art. 73)", "debe": [], "haber": [], "saldo": "Ahorro ~C$ 950,000 (Multa -50%)" },
        { "cuenta": "Plan Controles (60 días)", "debe": [], "haber": [], "saldo": "Conciliaciones Auto, Alertas, Checklist, Capacitación, KPIs" }
      ]
    },
    {
      titulo: "Caso 5: Regularización Voluntaria - Cálculo Beneficio Art. 73 y Cronograma Pago",
      enunciado: "Basado en el Caso 4, la empresa decide regularizar voluntariamente ANTES de cualquier notificación DGI. Calcule: Total a Pagar (Impuesto + Interés Moratorio 6 meses - 50% Multa), Cronograma Pago (3 cuotas mensuales), Asientos de Pago, y Declaraciones Rectificativas a Presentar. Interés Moratorio 1.5% mensual × 6 meses.",
      explicacion: "REGULARIZACIÓN VOLUNTARIA ART. 73 LEY 562 (ANTES NOTIFICACIÓN PLIEGO CARGOS):\nBENEFICIO: MULTA REDUCIDA 50%.\n\nBASES (De Caso 4):\nImpuesto Pendiente: IVA 1,050,000 + IR 1,550,000 = C$ 2,600,000.\nMulta Material Base (50%): C$ 1,300,000.\nInterés Moratorio (6 meses × 1.5% sobre 2,600,000): 2,600,000 × 1.5% × 6 = C$ 234,000.\n\nCÁLCULO CON BENEFICIO ART. 73 (Regularización ANTES Pliego Cargos -> Multa -50%):\nMulta Reducida = 1,300,000 × 50% = C$ 650,000.\nInterés Moratorio (SIEMPRE se paga completo): C$ 234,000.\n\nTOTAL A PAGAR (Regularización Voluntaria):\nImpuesto: 2,600,000\nMulta Reducida (50%): 650,000\nInterés Moratorio (6m × 1.5%): 234,000\nTOTAL = C$ 3,484,000.\n\nAHORRO vs. Sin Regularizar (Multa 100% = 1,300,000): AHORRO = 650,000.\n\nCRONOGRAMA PAGO (3 CUOTAS MENSUALES):\nCuota 1 (Mes 1): 1,161,333.33 (Impuesto 866,667 + Multa 216,667 + Interés 78,000).\nCuota 2 (Mes 2): 1,161,333.33.\nCuota 3 (Mes 3): 1,161,333.34.\nTotal = 3,484,000.\n\nDECLARACIONES RECTIFICATIVAS A PRESENTAR:\n1. IVA Mensual Rectificativa (12 meses 2023) - Formulario VET.\n2. IR Anual Rectificativa 2023 - Formulario IR.\n3. Retenciones IVA/IR Mensuales Rectificativas (12 meses) - Formulario Retenciones.\n\nASIENTOS DE PAGO (Cuota 1 - Mes 1):\nDébito 21541 IVA Débito 350,000 + 21531 IR Anual 516,667 + 61111 Multa 216,667 + 61311 Interés 78,000 = 1,161,334\nCrédito 11131 Bancos 1,161,334",
      asiento: [
        { "cuenta": "21541 - IVA Débito por Pagar (Pago Cuota 1)", "debe": 350000.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar (Pago Cuota 1)", "debe": 516667.00, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administración (Multa 50% Reducida Cuota 1)", "debe": 216667.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Bancarios y Pérdida Cambiaria (Interés Moratorio)", "debe": 78000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 1161334.00 }
      ],
      cuentasT: [
        { "cuenta": "Impuesto Base (IVA + IR)", "debe": [], "haber": [], "saldo": "C$ 2,600,000.00" },
        { "cuenta": "Multa Base (50% × 2.6M)", "debe": [], "haber": [], "saldo": "C$ 1,300,000.00" },
        { "cuenta": "Multa Reducida Art. 73 (50%)", "debe": [], "haber": [], "saldo": "C$ 650,000.00" },
        { "cuenta": "Interés Moratorio (6m × 1.5%)", "debe": [], "haber": [], "saldo": "C$ 234,000.00" },
        { "cuenta": "TOTAL A PAGAR (Voluntaria)", "debe": [], "haber": [], "saldo": "C$ 3,484,000.00" },
        { "cuenta": "AHORRO vs. Sin Regularizar", "debe": [], "haber": [], "saldo": "C$ 650,000.00 (Multa -50%)" },
        { "cuenta": "Cuota Mensual (3 Cuotas)", "debe": [], "haber": [], "saldo": "C$ 1,161,333.33" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-dt-u5-q1",
      pregunta: "¿Cuál es el objetivo PRINCIPAL de la Auditoría Tributaria Preventiva?",
      opciones: [
        "Sustituir la fiscalización DGI",
        "Identificar, cuantificar y corregir inconsistencias ANTES de fiscalización DGI",
        "Evitar pagar impuestos",
        "Sustituir al contador público"
      ],
      respuestaCorrecta: 1,
      explicacion: "Objetivo principal: Identificar, cuantificar y corregir inconsistencias, errores u omisiones ANTES de una fiscalización DGI, para evitar multas, intereses y optimizar carga tributaria."
    },
    {
      id: "car-dt-u5-q2",
      pregunta: "Según Ley 562 Art. 73, si el contribuyente regulariza voluntariamente ANTES de notificación de Pliego de Cargos, ¿qué beneficio obtiene en la multa?",
      opciones: [
        "Multa reducida 25%",
        "Multa reducida 50%",
        "Multa reducida 75%",
        "Exención total de multa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 73 Ley 562: Regularización voluntaria ANTES de Pliego de Cargos -> Multa REDUCIDA 50%. Antes de requerimiento escrito -> 25%. Antes de inicio fiscalización -> 10%. Interés moratorio SIEMPRE se paga."
    },
    {
      id: "car-dt-u5-q3",
      pregunta: "En el cruce VET: Facturas Emitidas vs. Declaración IVA, si Facturas VET > Ventas Declaradas, ¿qué indica?",
      opciones: [
        "Todo correcto",
        "Posible OMISIÓN DE INGRESOS (Facturas no declaradas)",
        "Error en VET",
        "IVA pagado en exceso"
      ],
      respuestaCorrecta: 1,
      explicacion: "Facturas VET > Ventas Declaradas = POSIBLE OMISIÓN DE INGRESOS (facturas emitidas no declaradas en IVA/IR). Diferencia = Base imponible omitida × 15% IVA + 30% IR (margen)."
    },
    {
      id: "car-dt-u5-q4",
      pregunta: "En el cruce Compras/IVA Crédito, ¿qué indica que Facturas VET Canceladas hayan sido creditadas?",
      opciones: [
        "IVA Crédito correcto",
        "IVA CRÉDITO INDEBIDO (factura cancelada no genera crédito)",
        "Error en VET",
        "No tiene efecto"
      ],
      respuestaCorrecta: 1,
      explicacion: "Facturas CANCELADAS (anuladas) NO generan derecho a crédito fiscal. Si se creditaron -> IVA CRÉDITO INDEBIDO (Material). Debe reversarse con rectificativa."
    },
    {
      id: "car-dt-u5-q5",
      pregunta: "En el cruce Retenciones Sufridas (VET vs. Declaradas), si VET > Declaradas, ¿qué indica?",
      opciones: [
        "Retenciones en exceso",
        "RETENCIONES SUFRIDAS NO DECLARADAS -> Pérdida crédito fiscal",
        "Error en VET",
        "Retenciones en exceso declaradas"
      ],
      respuestaCorrecta: 1,
      explicacion: "VET Retenciones > Declaradas = RETENCIONES SUFRIDAS NO DECLARADAS. El contribuyente perdió derecho a crédito fiscal por no declarar retenciones que le hicieron sus clientes."
    },
    {
      id: "car-dt-u5-q5",
      pregunta: "Según Ley 562 Art. 73, ¿qué beneficio obtiene el contribuyente que regulariza ANTES de notificación de Pliego de Cargos?",
      opciones: [
        "Exención de interés",
        "Multa reducida 50%",
        "Exención de multa",
        "Plazo extra para pagar"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 73 Ley 562: Regularización ANTES de Pliego de Cargos -> Multa REDUCIDA 50%. Interés moratorio SIEMPRE se paga completo."
    },
    {
      id: "car-dt-u5-q6",
      pregunta: "En el cruce Retenciones Practicadas, si Retenciones Practicadas > Declaradas, ¿qué indica?",
      opciones: [
        "Retenciones en exceso",
        "RETENCIONES PRACTICADAS NO DECLARADAS -> Multa Material por no declarar retenciones a terceros",
        "Error en VET",
        "Retenciones en exceso declaradas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Retenciones Practicadas > Declaradas = RETENCIONES PRACTICADAS NO DECLARADAS. El contribuyente retuvo a terceros pero no declaró/enteró -> Infracción MATERIAL (multa 50-200% + interés)."
    },
    {
      id: "car-dt-u5-q6",
      pregunta: "¿Qué beneficio otorga la Regularización Voluntaria Art. 73 Ley 562 si se hace ANTES de Pliego de Cargos?",
      opciones: [
        "Exención total de multa",
        "Multa reducida 50%",
        "Exención de interés",
        "Plazo de gracia 60 días"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 73: Regularización voluntaria ANTES de Pliego de Cargos -> Multa REDUCIDA 50%. Interés moratorio SIEMPRE se paga."
    },
    {
      id: "car-dt-u5-q6",
      pregunta: "En el cruce Importaciones (DUCA-D vs IVA Crédito), si DUCA-D > IVA Crédito Declarado, ¿qué indica?",
      opciones: [
        "IVA Crédito en exceso",
        "IVA CRÉDITO IMPORTACIONES NO DECLARADO -> Pérdida crédito fiscal",
        "Error en DUCA",
        "No hay diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "DUCA-D > IVA Crédito Declarado = IVA CRÉDITO DE IMPORTACIONES NO DECLARADO. El contribuyente pagó IVA en aduana pero no lo creditó en declaración IVA -> Pérdida crédito fiscal recuperable."
    },
    {
      id: "car-dt-u5-q7",
      pregunta: "Según Art. 73 Ley 562, si el contribuyente regulariza ANTES de Requerimiento Escrito (pero después de inicio fiscalización), ¿qué beneficio obtiene?",
      opciones: [
        "Multa reducida 10%",
        "Multa reducida 25%",
        "Multa reducida 50%",
        "Exención multa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 73: Antes de inicio fiscalización -> 10%. Antes de requerimiento escrito -> 25%. Antes de pliego cargos -> 50%. Interés moratorio siempre se paga."
    },
    {
      id: "car-dt-u5-q8",
      pregunta: "En el cruce Retenciones Practicadas vs. Declaradas, si Practicadas > Declaradas, ¿qué indica?",
      opciones: [
        "Retenciones en exceso declaradas",
        "RETENCIONES PRACTICADAS NO DECLARADAS -> Multa Material por no enterar retenciones a terceros",
        "Error en VET",
        "Retenciones en exceso practicadas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Retenciones Practicadas > Declaradas = RETENCIONES PRACTICADAS NO DECLARADAS. El contribuyente retuvo a terceros pero no declaró/enteró -> Infracción MATERIAL (multa 50-200% + interés)."
    },
    {
      id: "car-dt-u5-q8",
      pregunta: "¿Qué beneficio otorga la Regularización Voluntaria Art. 73 si se hace ANTES de inicio de fiscalización?",
      opciones: [
        "Multa reducida 10%",
        "Multa reducida 25%",
        "Multa reducida 50%",
        "Exención multa"
      ],
      respuestaCorrecta: 0,
      explicacion: "Art. 73: Antes de INICIO FISCALIZACIÓN -> Multa 10%. Antes de REQUERIMIENTO ESCRITO -> 25%. Antes de PLIEGO CARGOS -> 50%. Interés moratorio SIEMPRE se paga."
    },
    {
      id: "car-dt-u5-q9",
      pregunta: "En el cruce Importaciones (DUCA-D vs IVA Crédito), si DUCA-D > IVA Crédito Declarado, ¿qué indica?",
      opciones: [
        "IVA Crédito en exceso",
        "IVA CRÉDITO IMPORTACIONES NO DECLARADO -> Pérdida crédito fiscal",
        "Error en DUCA",
        "No hay diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "DUCA-D > IVA Crédito Declarado = IVA CRÉDITO DE IMPORTACIONES NO DECLARADO. El contribuyente pagó IVA en aduana pero no lo creditó en declaración IVA -> Pérdida crédito fiscal recuperable."
    },
    {
      id: "car-dt-u5-q9",
      pregunta: "¿Qué documentos son base para el cruce VET vs. Declaraciones en Auditoría Preventiva?",
      opciones: [
        "Solo facturas físicas",
        "XML VET autorizados DGI + Declaraciones Juradas (IVA, IR, Retenciones) + Contabilidad",
        "Solo declaraciones juradas",
        "Solo contabilidad"
      ],
      respuestaCorrecta: 1,
      explicacion: "Base cruces: 1) XML VET autorizados DGI (Facturas Emitidas/Recibidas, Anuladas, NC/ND), 2) Declaraciones Juradas DGI (IVA Mensual, IR Anual, Retenciones, PMD), 3) Contabilidad (Mayor, Diario, Registro Compras/Ventas)."
    },
    {
      id: "car-dt-u5-q10",
      pregunta: "En el cruce Retenciones Sufridas, si Certificados Emitidos > Declarados, ¿qué indica?",
      opciones: [
        "Certificados en exceso",
        "CERTIFICADOS RECIBIDOS PERO NO DECLARADOS -> Pérdida crédito fiscal",
        "Error en certificados",
        "No hay diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Certificados > Declarados = CERTIFICADOS RECIBIDOS PERO NO DECLARADOS. El contribuyente tiene certificado de retención pero no lo declaró -> Pérdida crédito fiscal recuperable."
    },
    {
      id: "car-dt-u5-q10",
      pregunta: "¿Qué beneficio otorga Art. 73 Ley 562 si regulariza ANTES de Requerimiento Escrito?",
      opciones: [
        "Multa reducida 10%",
        "Multa reducida 25%",
        "Multa reducida 50%",
        "Exención multa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 73: Antes de INICIO FISCALIZACIÓN -> 10%. Antes de REQUERIMIENTO ESCRITO -> 25%. Antes de PLIEGO CARGOS -> 50%."
    },
    {
      id: "car-dt-u5-q11",
      pregunta: "¿Qué hallazgo se clasifica como TIPO A (Crítico) en Auditoría Preventiva?",
      opciones: [
        "Diferencia temporal contable",
        "Error formal en factura",
        "Indicios de FRAUDE/EVASIÓN (doble contabilidad, facturas falsas, omisión intencional)",
        "Diferencia menor en IVA Crédito"
      ],
      respuestaCorrecta: 2,
      explicacion: "Tipo A (Crítico): Indicios de FRAUDE/EVASIÓN (doble contabilidad, facturas falsas, omisión intencional, doble facturación). Requiere reporte inmediato a Gerencia/Compliance. Tipo B = Error Material. Tipo C = Error Formal/Temporal."
    },
    {
      id: "car-dt-u5-q12",
      pregunta: "¿Qué beneficio otorga Art. 73 si regulariza ANTES de inicio de fiscalización?",
      opciones: [
        "Multa reducida 10%",
        "Multa reducida 25%",
        "Multa reducida 50%",
        "Exención multa"
      ],
      respuestaCorrecta: 0,
      explicacion: "Art. 73: Antes de INICIO FISCALIZACIÓN -> 10%. Antes de REQUERIMIENTO ESCRITO -> 25%. Antes de PLIEGO CARGOS -> 50%."
    }
  ]
};