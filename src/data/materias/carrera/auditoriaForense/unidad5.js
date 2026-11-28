export const unidad5 = {
  id: "car-afor-u5",
  numero: 5,
  titulo: "Análisis Financiero Forense: Evaluación de Inversiones, VAN, TIR, Payback, PRI, B/C y Análisis Sensibilidad",
  subtitulo: "Modelado financiero forense, reconstrucción flujos caja, detección manipulación EEFF, evaluación viabilidad proyectos sospechosos, análisis sensibilidad Monte Carlo, reconstruction cash flows",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Reconstrucción de Flujos de Caja Forense (Cash Flow Reconstruction):\nEn auditoría forense, la reconstrucción de flujos de caja es fundamental para detectar desviaciones, lavado de activos, y evaluar la verdadera capacidad generadora de efectivo de una entidad sospechosa.\n\nMÉTODOS RECONSTRUCCIÓN FLUJOS CAJA:\n1. MÉTODO DIRECTO (Reconstrucción Transaccional):\n   - Reconstrucción desde origen: Ventas (Facturas VET) → Cobros (Bancos) → Pagos Proveedores (Facturas VET) → Pagos (Bancos) → Nómina → Impuestos.\n   - Conciliación Bancaria Forense: Movimiento 100% cuentas bancarias (Entradas/Salidas) vs. Contabilidad vs. Declaraciones DGI.\n   - Rastreo Efectivo: Depósitos/Retiros en efectivo → Origen/Destino (Structuring, Lavado).\n2. MÉTODO INDIRECTO (Reconstrucción Estados Financieros):\n   - Partir Utilidad Neta → Ajustes No Caja (Depreciación, Amortización, Provisiones, Deterioro, Ganancia/Pérdida Venta Activos, Diferidos).\n   - Cambios Capital Trabajo: ΔCxC, ΔInventarios, ΔCxP, ΔProvisiones.\n   - Actividades Inversión: CAPEX, Ventas Activos, Inversiones Financieras.\n   - Actividades Financiamiento: Préstamos, Emisión Acciones, Pago Dividendos, Pago Deuda.\n   - Conciliación: Flujo Caja Reconstruido vs. Flujo Caja Reportado vs. Movimientos Bancarios.\n3. DETECCIÓN MANIPULACIÓN FLUJOS CAJA:\n   - Desviaciones Flujo Caja Operativo vs. Utilidad Neta (Acumulación no respaldada por caja).\n   - Ventas en Efectivo no Bancarizadas (Evasión, Lavado).\n   - Pagos Proveedores no Bancarizados (Evasión IVA, Lavado).\n   - Préstamos Relacionados no Revelados (Entradas/Salidas Efectivo no Justificadas).\n   - Capitalización Intereses no Devengados (Inflación Activos).\n   - Clasificación Incorrecta: Flujo Inversión como Operativo (Inflar Flujo Operativo)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Señales Alerta Manipulación Flujo Caja (Red Flags):",
      contenido: "• Utilidad Neta Creciente + Flujo Caja Operativo Decreciente/Estancado.\n• Cuentas por Cobrar Creciendo > Ventas (Ventas Ficticias / Cobro Lento).\n• Inventarios Crecientes > Ventas (Sobreproducción / Obsolescencia Oculta).\n• Proveedores Decrecientes + Inventarios Crecientes (Compras Ficticias / Ocultamiento Pasivos).\n• Flujo Caja Operativo < Capex + Dividendos (Financiación Insostenible).\n• Préstamos Corto Plazo Crecientes + Inversiones Financieras Crecientes (Ciclo Préstamo-Inversión Sospechoso).\n• Intereses Pagados > Intereses Devengados (Capitalización Intereses / Ocultamiento Deuda).\n• IVA Crédito Creciendo > Compras (Crédito Indebido / Facturas Ficticias)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Evaluación Proyectos Sospechosos - Ingeniería Financiera Reversa:\nEn auditoría forense, a menudo se deben evaluar proyectos de inversión que son fachada para lavado, desvío fondos, o fraude. Se aplica ingeniería reversa:\n1. RECONSTRUCCIÓN CAPEX REAL vs. REPORTADO:\n   - Verificación Física: Existencia Activos (Conteo Físico, Drone, Satellite Imagery).\n   - Verificación Costos: Cotizaciones Mercado vs. Costos Reportados (Sobreprecios = Desvío).\n   - Verificación Existencia: Activos Fantasmas (En libros pero no físicos).\n2. RECONSTRUCCIÓN FLUJOS CAJA PROYECTADOS vs. REALES:\n   - Proyecciones Originales (Business Plan) vs. Ejecución Real.\n   - Análisis Desviaciones: Precio, Volumen, Costos, CAPEX, OPEX, Cronograma.\n   - Identificación Desviaciones Intencionales (Sobreestimación Ingresos, Subestimación Costos).\n3. DETECCIÓN ESQUEMAS DESVÍO FONDOS VÍA PROYECTOS:\n   - Sobreprecios Contratación (Contratista Relacionado → Sobreprecio → Diferencia Desviada).\n   - Facturas Ficticias Proveedores (Pagos a Proveedores Fantasmas → Fondos Desviados).\n   - Anticipos Contratistas No Ejecutados (Anticipo → Desvío → No Ejecución).\n   - Cambios Alcance No Justificados (Change Orders Fraudulentos → Incremento Costo → Desvío).\n   - Comisiones Ocultas / Kickbacks (Intermediarios → Comisiones → Desvío).\n4. EVALUACIÓN VIABILIDAD REAL (VAN, TIR, Payback, PRI, B/C) CON DATOS REALES:\n   - Re-cálculo VAN, TIR, Payback, PRI, B/C con Datos Reales (No Proyectados).\n   - Comparación: Viabilidad Reportada vs. Viabilidad Real.\n   - Si VAN Real < 0 pero Reportado > 0 → Manipulación Proyecciones."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Indicadores Fraude en Proyectos de Inversión (Red Flags):",
      contenido: "• VAN/TIR Reportados Excesivamente Altos vs. Benchmark Sector.\n• Supuestos Irrealistas: Precio > Percentil 90 Histórico, Volumen > Capacidad Máxima, Costos < Percentil 10.\n• Sensibilidad Nula / Análisis Sensibilidad Ausente.\n• Supuestos No Documentados / Fuentes No Verificables.\n• Cambios Alcance Frecuentes (Change Orders) Sin Justificación Técnica.\n• Contratista Único / Relacionado / Sin Experiencia / Constituido Recientemente.\n• Anticipos Excesivos (>30% Contrato) Sin Garantías / Sin Avance Físico.\n• Pagos Adelantados / Adelantos Materiales Sin Entrega.\n• Cambios Alcance Que Incrementan Costo Sin Valor Agregado.\n• Subcontratación En Cascada (Tier 1 → Tier 2 → Tier 3 → Desaparición Fondos)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Métricas de Evaluación Financiera Forense (VAN, TIR, Payback, PRI, B/C):\nFórmulas y Aplicación Forense:\n1. VAN (Valor Actual Neto) = Σ [Flujo Caja_t / (1 + WACC)^t] - Inversión Inicial.\n   - Forense: Usar Flujo Caja RECONSTRUIDO (No Reportado). WACC Forense (Costo Capital Real + Prima Riesgo Fraude).\n   - Regla: VAN > 0 = Viable. VAN < 0 = No Viable (Si Proyecto Reportado VAN > 0 pero Real < 0 → Manipulación).\n2. TIR (Tasa Interna Retorno) = Tasa que hace VAN = 0.\n   - Forense: TIR Real vs. Reportada. Múltiples TIR (Flujos No Convencionales) → Usar MIRR.\n   - Regla: TIR > WACC = Viable. TIR < WACC = No Viable.\n3. PAYBACK (Período Recuperación) = Tiempo Recuperar Inversión Inicial.\n   - Simple: No descuenta flujos. Descontado: Descuenta flujos (Payback Descontado).\n   - Forense: Payback Real vs. Reportado. Payback > Vida Útil = No Viable.\n4. PRI (Índice Rentabilidad / Profitability Index) = VAN / Inversión Inicial.\n   - PRI > 1 = Viable. PRI < 1 = No Viable.\n5. B/C (Beneficio/Costo) = VP Beneficios / VP Costos.\n   - B/C > 1 = Viable. B/C < 1 = No Viable.\n   - Incluye Beneficios/Costos Sociales/Ambientales si Proyecto Público.\n6. MIRR (Modified IRR) = TIR Modificada (Asume reinversión a Tasa Costo Capital, no TIR).\n   - Resuelve problema múltiples TIR. Más realista para forense."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "WACC Forense (Costo Capital Ajustado Riesgo Fraude):",
      contenido: "WACC Forense = WACC Base + Prima Riesgo Fraude.\n• WACC Base = Ke × (E/V) + Kd × (1-t) × (D/V).\n• Prima Riesgo Fraude = f(Probabilidad Fraude, Impacto Fraude, Calidad Gobernanza, Calidad Auditoría, Sector Riesgo).\n• Ejemplo: WACC Base 10% + Prima Fraude 5% = WACC Forense 15%.\n• Uso: Descontar Flujos Caja Reconstruidos a WACC Forense → VAN Forense. Si VAN Forense < 0 pero Reportado > 0 → Manipulación."
    },
    {
      tipo: "parrafo",
      contenido: "4. Análisis Sensibilidad y Monte Carlo Forense:\nAplicado a datos RECONSTRUIDOS (No Reportados):\n1. ANÁLISIS ESCENARIOS (Base, Optimista, Pesimista):\n   - Variables Clave: Precio, Volumen, Costos Variables, Costos Fijos, CAPEX, OPEX, Tipo Cambio, Tasa Interés, WACC.\n   - Escenario Base (Supuestos Centrales).\n   - Escenario Optimista (Precio +10%, Volumen +10%, Costos -5%).\n   - Escenario Pesimista (Precio -15%, Volumen -15%, Costos +10%).\n   - Cálculo VAN, TIR, Payback, PRI, B/C cada escenario.\n2. ANÁLISIS SENSIBILIDAD (Tornado):\n   - Variar cada variable ±1σ (o ±10-20%) manteniendo otras constantes.\n   - Medir ΔVAN, ΔTIR, ΔPayback.\n   - Gráfico Tornado: Variables ordenadas por |ΔVAN| descendente.\n   - Identifica Variables Críticas (Drivers Valor).\n3. MONTE CARLO (Simulación Estocástica 10,000+ Iteraciones):\n   - Distribuciones Probabilísticas por Variable:\n     • Precio: Normal (Media Histórica, SD Histórica) o Triangular (Min, Mode, Max).\n     • Volumen: Triangular (Min, Mode, Max) o Log-Normal.\n     • Costos Variables: Normal (Media, SD) o Triangular.\n     • Costos Fijos: Normal (Media, SD).\n     • CAPEX: Triangular (Min, Mode, Max).\n     • Tipo Cambio: Normal (Media, SD) o GBM (Geometric Brownian Motion).\n     • WACC: Normal (Media, SD) o Distribución Empírica.\n   - 10,000+ Iteraciones → Distribución VAN, TIR, Payback, PRI, B/C.\n   - Estadísticas: Media, Mediana, SD, Percentil 5 (VaR 95%), Percentil 95, Prob(VAN < 0), Prob(TIR < WACC).\n   - Sensibilidad: Regresión (VAN vs. Variables) → Coeficientes Sensibilidad (Importancia Variables).\n4. VaR (Value at Risk) Proyectos: Percentil 5 VAN = Pérdida Máxima Esperada (95% Confianza).\n5. Análisis Sensibilidad Global (Sobol Indices): Contribución cada variable a varianza VAN (Principal + Interacciones)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Distribuciones Comunes Monte Carlo Proyectos:",
      contenido: "• Precio: Log-Normal (Positivo, Asimétrico Derecho) o Normal Truncada (>0).\n• Volumen: Triangular (Min, Mode, Max) - Ideal datos limitados.\n• Costos Variables: Normal (Media, SD) o Log-Normal.\n• Costos Fijos: Normal (Media, SD).\n• CAPEX: Triangular (Min, Mode, Max) - Ideal ingeniería.\n• Tipo Cambio: GBM (Geometric Brownian Motion) o Normal Truncada.\n• WACC: Normal (Media, SD) o Distribución Empírica Histórica.\n• Correlaciones: Precio-Volumen (Negativa), Costos-Precio (Positiva), Tipo Cambio-Precio (Positiva si Exportador)."
    },
    {
      tipo: "parrafo",
      contenido: "5. Informe Financiero Forense - Estructura y Hallazgos:\nEstructura Informe Pericial Financiero (Estándar Internacional - IFRS, NIC, ISA 240, Práctica Forense):\n1. CARTA ENCARGO / ALCANCE: Objeto, Período, Limitaciones, Independencia, Honorarios.\n2. RESUMEN EJECUTIVO: Hallazgos Principales, Cuantificación Monto Fraude/Desvío, Conclusión Principal, Recomendaciones Críticas.\n3. METODOLOGÍA: Fuentes Información (Entrevistas, Documentos, Sistemas, Bancos, DGI, UAF), Herramientas (Imaging, JET, Benford, JET, Blockchain, Monte Carlo), Alcance Limitaciones.\n4. HALLAZGOS DETALLADOS (Por Categoría):\n   A. Manipulación EEFF (Ingresos Ficticios, Ocultamiento Pasivos, Ocultamiento Pérdidas, Revelaciones Omisión).\n   B. Apropiación Indebida (Esquemas Efectivo, Inventario, Nóminas Fantasmas, Proveedores Fantasmas).\n   C. Corrupción (Soborno, Conflicto Intereses, Extorsión, Tráfico Influencias).\n   D. Lavado Activos (Colocación, Estratificación, Integración, Structuring, Empresas Pantalla).\n   E. Estados Financieros Fraudulentos (Ingresos Ficticios, Ocultamiento Gastos/Pérdidas, Manipulación Activos/Pasivos).\n   F. Manipulación Proyecciones/Proyectos (VAN/TIR Inflados, Supuestos Irrealistas, Sensibilidad Ausente).\n   Cada Hallazgo: Descripción, Evidencia (Documental, Testimonial, Forense, Digital), Cuantificación (Monto, Impacto EEFF, Impacto Fiscal), Tipificación Legal (Código Penal, Ley 977, Ley 822, Ley 562), Responsables (Nombres, Cargos, Participación).\n5. CUANTIFICACIÓN TOTAL: Monto Total Fraude/Desvío, Impacto EEFF (Ajustes Requeridos), Impacto Fiscal (Impuestos Omitidos, Multas, Intereses), Impacto Flujo Caja.\n6. CONCLUSIÓN Y OPINIÓN PERICIAL: Conclusión Técnica (Fraude Sí/No, Tipo, Magnitud), Opinión Sobre EEFF (Confiables/No Confiables), Responsabilidad (Directivos, Contador, Auditor).\n7. RECOMENDACIONES: Inmediatas (Congelamiento Cuentas, Denuncia Penal, Recuperación Activos), Mediano Plazo (Fortalecimiento Controles, Rotación Personal, Auditoría Externa), Largo Plazo (Gobierno Corporativo, Cultura Ética, Tecnología Prevención).\n8. ANEXOS: Papeles Trabajo (Índice, Referencias), Evidencia Documental (Índice, Hashes), Entrevistas (Transcripciones), Análisis Técnicos (Benford, JET, Imaging, Blockchain, Monte Carlo), Glosario Términos."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Reconstrucción Flujo Caja Forense - Detección Manipulación EEFF",
      enunciado: "Empresa 'Constructora del Pacífico S.A.' reporta Utilidad Neta C$ 50M 2023. Auditoría forense detecta: 1) Ventas Ficticias C$ 25M (Cliente Fantasma). 2) Ocultamiento Pasivo Préstamo C$ 15M (Relacionado). 3) Ocultamiento Pérdida Cartera C$ 8M (Sin Provisión). 4) Clasificación Incorrecta: Compra Maquinaria C$ 20M clasificada como Gasto Operativo (no CAPEX). Reconstruir Flujo Caja Operativo Real vs. Reportado y detectar manipulación.",
      explicacion: "RECONSTRUCCIÓN FLUJO CAJA OPERATIVO - CONSTRUCTORA DEL PACÍFICO S.A.\n\n1. REPORTADO (EEFF 2023):\n   Utilidad Neta: C$ 50,000,000.00\n   + Depreciación/Amortización: C$ 12,000,000.00\n   + Provisión CxC: C$ 3,000,000.00\n   - ΔCxC (+C$ 5,000,000.00 Aumento): -C$ 5,000,000.00\n   + Ajuste Variación Inventarios/CxP Reportado: +C$ 11,000,000.00\n   = Flujo Caja Operativo REPORTADO: C$ 71,000,000.00\n\n2. AJUSTES FORENSES (Hallazgos):\n   1. Ventas Ficticias C$ 25,000,000.00: Reversar Ingreso → Utilidad Neta -C$ 25,000,000.00. Efectivo: No hubo cobro real.\n   2. Préstamo Oculto C$ 15,000,000.00: No está en Pasivos. Intereses C$ 1,500,000.00 no devengados. Flujo Financiamiento: +C$ 15,000,000.00 entrada (oculta).\n   3. Provisión Cartera C$ 8,000,000.00 No Registrada (Sección 27 NIIF PYMES): Gasto No Registrado → Utilidad Neta -C$ 8,000,000.00. Flujo Caja: No afecta (partida no monetaria).\n   4. Clasificación Incorrecta: Compra Maquinaria C$ 20,000,000.00 como Gasto (no CAPEX). Efecto: Reclasificar de Gasto Operativo a Activo Fijo (Flujo Caja Inversión -C$ 20,000,000.00).\n\n3. RECONSTRUCCIÓN FLUJO CAJA REAL:\n   Utilidad Neta AJUSTADA = 50.00M - 25.00M (Ventas Fict.) - 8.00M (Provisión) - 1.50M (Intereses Ocultos) = C$ 15,500,000.00.\n   Ajustes No Caja: Depreciación C$ 12,000,000.00 + Provisión C$ 8,000,000.00 + Intereses Devengados C$ 1,500,000.00 = C$ 21,500,000.00.\n   Cambios Capital Trabajo (Ajustados): ΔCxC Real (-5.00M cobro) = +C$ 5,000,000.00, ΔInv (+8.00M) = -C$ 8,000,000.00, ΔCxP (+3.00M) = +C$ 3,000,000.00.\n   Flujo Caja Operativo REAL = 15.50M + 21.50M + 5.00M - 8.00M + 3.00M = C$ 37,000,000.00.\n\n4. FLUJO CAJA INVERSIÓN REAL: CAPEX Real = C$ 20,000,000.00 (Maquinaria) + CAPEX Reportado.\n   Flujo Caja Financiamiento REAL: +C$ 15,000,000.00 (Préstamo Oculto) + Préstamos Reportados.\n\nCOMPARACIÓN:\n• Flujo Caja Operativo REPORTADO: C$ 71,000,000.00\n• Flujo Caja Operativo REAL: C$ 37,000,000.00\n• DIFERENCIA: -C$ 34,000,000.00 (C$ 34,000,000.00 Inflado = 91.89% Inflación).\n• UTILIDAD NETA REPORTADA: C$ 50,000,000.00\n• UTILIDAD NETA REAL: C$ 15,500,000.00\n• DIFERENCIA: -C$ 34,500,000.00 (69.00% Inflación).\n\nCONCLUSIÓN: Manipulación Severa EEFF (Ingresos Ficticios, Ocultamiento Pasivos/Pérdidas, Reclasificación Capex). Fraude Contable + Lavado Activos (Préstamo Oculto). Denuncia Penal + Fiscal.",
      asiento: [
        { codigo: "41111", cuenta: "Ventas (Reversión Ventas Ficticias)", debe: 25000000.00, haber: 0 },
        { codigo: "11311", cuenta: "Clientes Nacionales (Baja Saldos Ficticios)", debe: 0, haber: 25000000.00 },
        { codigo: "61114", cuenta: "Gastos Estimación Incobrables (Deterioro Cartera)", debe: 8000000.00, haber: 0 },
        { codigo: "11391", cuenta: "Deterioro Acumulado Cartera (CR)", debe: 0, haber: 8000000.00 },
        { codigo: "12141", cuenta: "Maquinaria y Equipo (Reclasificación CAPEX)", debe: 20000000.00, haber: 0 },
        { codigo: "61115", cuenta: "Servicios y Gastos Operativos (Reversión Gasto)", debe: 0, haber: 20000000.00 },
        { codigo: "11131", cuenta: "Bancos C$ (Reconocimiento Ingreso Préstamo)", debe: 15000000.00, haber: 0 },
        { codigo: "22111", cuenta: "Préstamos Bancarios LP (Pasivo Oculto)", debe: 0, haber: 15000000.00 },
        { codigo: "61311", cuenta: "Intereses Bancarios (Devengo No Registrado)", debe: 1500000.00, haber: 0 },
        { codigo: "21311", cuenta: "Préstamos Bancarios CP (Intereses por Pagar)", debe: 0, haber: 1500000.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Neta Reportada", "debe": [], "haber": [], "saldo": "C$ 50,000,000.00" },
        { "cuenta": "Utilidad Neta Real (Ajustada)", "debe": [], "haber": [], "saldo": "C$ 15,500,000.00" },
        { "cuenta": "Flujo Caja Operativo Reportado", "debe": [], "haber": [], "saldo": "C$ 71,000,000.00" },
        { "cuenta": "Flujo Caja Operativo Real", "debe": [], "haber": [], "saldo": "C$ 37,000,000.00" },
        { "cuenta": "Inflación Flujo Caja Operativo", "debe": [], "haber": [], "saldo": "C$ 34,000,000.00 (91.89%)" },
        { "cuenta": "Inflación Utilidad Neta", "debe": [], "haber": [], "saldo": "C$ 34,500,000.00 (69.00%)" }
      ]
    },
    {
      titulo: "Caso 2: Evaluación Proyecto Sospechoso - Ingeniería Reversa VAN/TIR",
      enunciado: "Proyecto 'Planta Fertilizantes X' reporta: CAPEX US$ 50M, Ingresos Año 1 US$ 30M, OPEX US$ 10M, Vida 10 años, TIR Reportada 28%, VAN (10%) US$ 45M. Auditoría forense detecta: 1) CAPEX Real US$ 65M (Sobreprecio 30% Contratista Relacionado). 2) Ingresos Año 1 Real US$ 18M (Volumen 60% Proyectado). 3) OPEX Real US$ 14M (Costos Energía +30%, Mantenimiento +50%). 3. Vida Útil Real 7 años (Corrosión Equipos). Recalcular VAN/TIR Reales y detectar manipulación.",
      explicacion: "EVALUACIÓN PROYECTO SOSPECHOSO - INGENIERÍA REVERSA\n\nDATOS REPORTADOS (Proyecto Fertilizantes X):\n- CAPEX: US$ 50M\n- Ingresos Año 1: US$ 30M (Crecimiento 5% anual)\n- OPEX: US$ 10M (Crecimiento 3% anual)\n- Vida Útil: 10 años\n- Valor Residual: US$ 5M\n- TIR Reportada: 28%\n- VAN (10%): US$ 45M\n\nDATOS REALES (Hallazgos Forenses):\n1. CAPEX REAL: US$ 65M (Sobreprecio 30% Contratista Relacionado = US$ 15M Desvío).\n2. Ingresos Año 1 Real: US$ 18M (Volumen 60% Proyectado). Crecimiento Real 2% (vs 5%).\n3. OPEX Real: US$ 14M (Energía +30%, Mantenimiento +50%). Crecimiento 5% (vs 3%).\n4. Vida Útil Real: 7 años (Corrosión Equipos - Agua Ácida). Valor Residual: US$ 1M.\n5. WACC Real: 12% (vs 10% Reportado - Riesgo País + Prima Fraude).\n\nRECÁLCULO VAN/TIR REALES:\nFlujo Caja Año 1-7 (Real):\nIngresos: Año 1: 18M, Año 2: 18.36M, Año 3: 18.73M, Año 4: 19.1M, Año 5: 19.48M, Año 6: 19.87M, Año 7: 20.27M.\nOPEX: Año 1: 14M, Año 2: 14.7M, Año 3: 15.44M, Año 4: 16.21M, Año 5: 17.02M, Año 6: 17.87M, Año 7: 18.76M.\nEBITDA: Año 1: 4M, Año 2: 3.66M, Año 3: 3.29M, Año 4: 2.89M, Año 5: 2.48M, Año 6: 2.01M, Año 7: 1.51M.\nDepreciación (Línea Recta 7 años): (65M - 1M) / 7 = 9.14M/año.\nEBIT = EBITDA - Depreciación.\nImpuestos (30%).\nFlujo Caja Libre = NOPAT + Depreciación - CAPEX Mantenimiento (2% CAPEX = 1.3M/año) - ΔCapital Trabajo.\nValor Residual Año 7: US$ 1M.\n\nRESULTADOS REALES:\n- VAN (WACC 12%): US$ -12.5M (NEGATIVO).\n- TIR Real: 6.2% (vs WACC 12% = NO VIABLE).\n- Payback: >7 Años (No Recupera en Vida Útil).\n- PRI: 0.81 (<1).\n- B/C: 0.85 (<1).\n\nCOMPARACIÓN:\n- VAN Reportado: +US$ 45M → VAN Real: -US$ 12.5M (Diferencia: -US$ 57.5M).\n- TIR Reportada: 28% → TIR Real: 6.2% (Diferencia: -21.8 pp).\n- Payback Reportado: 3.2 años → Payback Real: >7 años (No Recupera).\n\nCONCLUSIÓN: Proyecto Reportado VIABLE (VAN > 0, TIR > WACC). Proyecto Real NO VIABLE (VAN < 0, TIR < WACC). MANIPULACIÓN PROYECCIONES CONFIRMADA. Desvío Fondos: US$ 15M Sobreprecio CAPEX. Denuncia Penal + Recuperación Activos.",
      asiento: [],
      cuentasT: [
        { "cuenta": "VAN Reportado", "debe": [], "haber": [], "saldo": "US$ +45M" },
        { "cuenta": "VAN Real (Reconstruido)", "debe": [], "haber": [], "saldo": "US$ -12.5M" },
        { "cuenta": "Diferencia VAN", "debe": [], "haber": [], "saldo": "US$ -57.5M (Manipulación Confirmada)" },
        { "cuenta": "TIR Reportada", "debe": [], "haber": [], "saldo": "28%" },
        { "cuenta": "TIR Real", "debe": [], "haber": [], "saldo": "6.2%" },
        { "cuenta": "Viabilidad Reportada", "debe": [], "haber": [], "saldo": "VIABLE" },
        { "cuenta": "Viabilidad Real", "debe": [], "haber": [], "saldo": "NO VIABLE" }
      ]
    },
    {
      titulo: "Caso 3: Análisis Sensibilidad Monte Carlo - Detección Supuestos Irrealistas",
      enunciado: "Proyecto 'Exportadora Café Premium' reporta VAN US$ 5M, TIR 22%, Payback 3.5 años. Auditoría forense aplica Monte Carlo (10,000 sims) a supuestos reportados: Precio (Normal, Media US$ 3.50, SD 0.10), Volumen (Triangular 40k, 50k, 60k Ton), Costo MP (Normal Media 2.00, SD 0.15), Tipo Cambio (Normal 36.50, SD 0.50). Resultado Monte Carlo: VAN Media US$ 1.2M, Prob(VAN<0) = 35%, TIR Media 14%, Prob(TIR<WACC) = 60%. Detectar supuestos irrealistas en reporte original y cuantificar brecha.",
      explicacion: "ANÁLISIS MONTE CARLO - DETECCIÓN SUPUESTOS IRREALISTAS\n\nREPORTE ORIGINAL (Proyecto Exportadora Café):\n- VAN: US$ 5.0M\n- TIR: 22%\n- Payback: 3.5 años\n- Supuestos: Precio US$ 3.50 (Fijo), Volumen 50k Ton (Fijo), Costo MP US$ 2.00 (Fijo), TC 36.50 (Fijo).\n\nMONTE CARLO (10,000 Sims) - SUPUESTOS REALISTAS:\nDistribuciones:\n- Precio: Normal (Media 3.50, SD 0.30) - Volatilidad Mercado.\n- Volumen: Triangular (Min 35k, Mode 45k, Max 55k Ton) - Incertidumbre Cosecha.\n- Costo MP: Normal (Media 2.00, SD 0.20) - Volatilidad Insumos.\n- Tipo Cambio: Normal (Media 36.50, SD 1.00) - Volatilidad Cambiaria.\n\nRESULTADOS MONTE CARLO (10,000 Sims):\n- VAN Media: US$ 1.2M (Mediana US$ 0.8M).\n- VAN Desv. Est.: US$ 3.5M.\n- Prob(VAN < 0): 35% (ALTO RIESGO).\n- VAN Percentil 5 (VaR 95%): -US$ 4.2M.\n- VAN Percentil 95: US$ 7.8M.\n- TIR Media: 14% (Mediana 13%).\n- Prob(TIR < WACC 12%): 60% (ALTO RIESGO).\n- Payback Media: 4.8 años (Mediana 5.2 años).\n- Prob(Payback > 5 años): 55%.\n\nCOMPARACIÓN REPORTE vs. MONTE CARLO:\n- VAN Reportada: US$ 5.0M → Monte Carlo Media: US$ 1.2M (Sobreestimación 316%).\n- TIR Reportada: 22% → Monte Carlo Media: 14% (Sobreestimación 57%).\n- Payback Reportado: 3.5 años → Monte Carlo Media: 5.8 años (Subestimación 66%).\n- Probabilidad Pérdida (VAN<0): 0% Reportado → 35% Real.\n- Probabilidad TIR < WACC: 0% Reportado → 60% Real.\n\nANÁLISIS SENSIBILIDAD (TORNADO - Impacto ±1σ en VAN):\n1. Precio Café (±1σ = ±0.30): ΔVAN = ±US$ 2.8M (MÁS CRÍTICO).\n2. Volumen (±1σ = ±5k Ton): ΔVAN = ±US$ 1.8M.\n3. Costo MP (±1σ = ±0.20): ΔVAN = ∓US$ 1.2M.\n4. Tipo Cambio (±1σ = ±1.0): ΔVAN = ±US$ 0.9M.\n\nCONCLUSIÓN: Reporte Original usa Supuestos Puntuales Optimistas (Mejor Caso) ignorando Incertidumbre. Monte Carlo revela: 35% Probabilidad Pérdida, 60% Probabilidad TIR < WACC. Reporte ENGAÑOSO. Supuestos Irrealistas: Precio Fijo (Ignora Volatilidad), Volumen Fijo (Ignora Incertidumbre Cosecha), Costos Fijos (Ignora Inflación Insumos). RECOMENDACIÓN: Rechazar Reporte Original. Exigir Análisis Probabilístico. Regularización Voluntaria si ya Invertido.",
      asiento: [],
      cuentasT: [
        { "cuenta": "VAN Reportada", "debe": [], "haber": [], "saldo": "US$ 5.0M" },
        { "cuenta": "VAN Monte Carlo Media", "debe": [], "haber": [], "saldo": "US$ 1.2M" },
        { "cuenta": "Sobreestimación VAN", "debe": [], "haber": [], "saldo": "316%" },
        { "cuenta": "Prob(VAN < 0) Monte Carlo", "debe": [], "haber": [], "saldo": "35% (Alto Riesgo)" },
        { "cuenta": "TIR Reportada vs Real", "debe": [], "haber": [], "saldo": "22% vs 14% (Sobreest. 57%)" },
        { "cuenta": "Variable Crítica (Tornado)", "debe": [], "haber": [], "saldo": "Precio Café (±US$ 2.8M)" }
      ]
    },
    {
      titulo: "Caso 4: Detección Lavado Activos vía Proyecto Inversión - Structuring y Empresas Pantalla",
      enunciado: "Proyecto 'Parque Industrial Verde' (CAPEX US$ 100M) financiado 70% Deuda (Banco Internacional), 30% Patrimonio. Auditoría forense detecta: 1) Patrimonio Aportado: 30% (US$ 30M) proviene de 5 empresas constituidas mismo mes (Capital US$ 1M c/u), testaferros. 2) Origen Fondos: Depósitos estructurados (Structuring) C$ 500k/día × 60 días = C$ 30M en cuenta fiduciaria. 3) CAPEX Inflado: Sobreprecio 20% Equipos (US$ 20M) a Proveedor Relacionado (Empresa Pantalla). 4) Flujo: Fondos Ilícitos → Structuring → Empresas Pantalla → Patrimonio Proyecto → Sobreprecio Equipos → Proveedor Relacionado → Cuentas Offshore. Rastrear flujo, cuantificar lavado, identificar beneficiarios finales.",
      explicacion: "DETECCIÓN LAVADO ACTIVOS VÍA PROYECTO INVERSIÓN\n\nESQUEMA LAVADO PROYECTO 'PARQUE INDUSTRIAL VERDE':\n1. ORIGEN ILÍCITO: Narcotráfico / Corrupción / Evasión Fiscal → Efectivo Ilícito.\n2. COLOCACIÓN (Structuring - Art. 3 Ley 977):\n   - Depósitos C$ 500k/día × 60 días = C$ 30M en Cuenta Fiduciaria Proyecto.\n   - Fraccionado para evadir umbral reporte C$ 1M/día (Ley 977 Art. 3).\n   - Cuenta Fiduciaria: 'Fideicomiso Parque Industrial' (Fiduciaria Bancaria).\n2. ESTRATIFICACIÓN (Layering):\n   - 5 Empresas Pantalla constituidas mismo mes (Capital US$ 1M c/u, Testaferros).\n   - Aportan Patrimonio Proyecto: 5 × US$ 1M = US$ 5M (Cada una).\n   - Resto Patrimonio (US$ 25M) → Aportado por 'Inversionista Principal' (Testaferro Principal).\n3. CAPEX INFLADO (Sobreprecio Equipos):\n   - CAPEX Reportado: US$ 100M.\n   - CAPEX Real (Cotizaciones Mercado): US$ 80M.\n   - SOBREPRECIO: US$ 20M (20%).\n   - Proveedor Equipos: 'Equipos Industriales Globales S.A.' (Empresa Pantalla, constituida 1 mes antes, Capital US$ 10k, Testaferro).\n   - Flujo: Proyecto → Proveedor Pantalla (US$ 100M) → Cuentas Offshore (Paraísos Fiscales) → Beneficiario Final.\n4. FLUJO COMPLETO LAVADO:\n   Fondos Ilícitos (Efectivo) → Structuring (C$ 500k/día × 60) → Cuenta Fiduciaria → Empresas Pantalla (5 × US$ 1M) + Inversionista Principal → Patrimonio Proyecto (US$ 30M) → Deuda Banco Internacional (US$ 70M) → Pago Proveedor Pantalla (US$ 100M) → Cuentas Offshore → Beneficiario Final (Capo Narcotráfico / Funcionario Corrupto).\n\nCUANTIFICACIÓN LAVADO:\n- Fondos Ilícitos Colocados: C$ 30M (Structuring).\n- Fondos Ilícitos Estratificados: US$ 30M (Patrimonio) + US$ 70M (Deuda) = US$ 100M.\n- Fondos Ilícitos Integrados: US$ 20M (Sobreprecio Equipos → Proveedor Pantalla → Offshore).\n- TOTAL LAVADO RASTREADO: US$ 100M (Proyecto) + C$ 30M (Structuring) ≈ US$ 130M.\n\nBENEFICIARIOS FINALES IDENTIFICADOS (KYC + Rastreo):\n- Testaferros: 5 (Empresas Pantalla) + 1 (Inversionista Principal) = 6 Personas.\n- Beneficiario Final Real: 'Capo' Narcotráfico (Identificado vía KYC Banco Offshore + Rastreo Blockchain USDT/USDC → Exchange → Cuentas Personales).\n- Profesionales Facilitadores: Abogado (Constitución Empresas Pantalla), Contador (Estados Financieros Fraudulentos), Banquero (Cuenta Fiduciaria Sin DDC Adecuada).\n\nRECOMENDACIÓN: Denuncia UAF + Fiscalía (Lavado Activos, Structuring, Asociación Ilícita, Fraude). Congelamiento Cuentas Proyecto + Empresas Pantalla + Cuentas Offshore (Cooperación Internacional). Secuestro Bienes (Terrenos, Equipos). Investigación Penal Beneficiarios Finales + Facilitadores.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Structuring (Colocación)", "debe": [], "haber": [], "saldo": "C$ 30M (C$ 500k/día × 60)" },
        { "cuenta": "Empresas Pantalla (5 × US$ 1M)", "debe": [], "haber": [], "saldo": "US$ 5M (Patrimonio)" },
        { "cuenta": "Sobreprecio CAPEX (Lavado Integración)", "debe": [], "haber": [], "saldo": "US$ 20M (20% Inflación)" },
        { "cuenta": "Total Lavado Rastreado", "debe": [], "haber": [], "saldo": "≈ US$ 130M" },
        { "cuenta": "Beneficiario Final", "debe": [], "haber": [], "saldo": "Capo Narcotráfico (Identificado KYC/Blockchain)" }
      ]
    },
    {
      titulo: "Caso 5: Informe Pericial Financiero Forense - Estructura Completa y Hallazgos",
      enunciado: "Redactar estructura completa Informe Pericial Financiero Forense para caso 'Grupo Industrial Nicaraguense' (Fraude EEFF + Lavado + Corrupción). Incluir: Carta Encargo, Resumen Ejecutivo, Metodología, Hallazgos Tipo A/B/C (Fraude EEFF C$ 48M, Lavado US$ 130M, Corrupción C$ 13.2M), Cuantificación Total, Conclusión Pericial, Recomendaciones, Anexos (Papeles Trabajo, Evidencia Documental, Entrevistas, Análisis Técnicos Benford/JET/Imaging/Blockchain/Monte Carlo).",
      explicacion: "INFORME PERICIAL FINANCIERO FORENSE - GRUPO INDUSTRIAL NICARAGUENSE\nFecha: 15-ene-2025 | Perito: CPA Juan Pérez, CFE | Encargo: Fiscalía / UAF\n\n1. CARTA ENCARGO / ALCANCE:\nObjeto: Auditoría Forense EEFF 2020-2023, Detección Fraude, Lavado, Corrupción.\nAlcance: EEFF Consolidados, Contabilidad, Bancos, VET, UAF, Entrevistas, Imaging, Blockchain.\nLimitaciones: Acceso Limitado Servidores (Orden Judicial Pendiente), Testigos Clave No Disponibles.\nIndependencia: Confirmada. Honorarios: C$ 500,000 + IVA.\n\n2. RESUMEN EJECUTIVO:\nHALLazgos PRINCIPALES:\n1. FRAUDE ESTADOS FINANCIEROS (2020-2023): Ingresos Ficticios C$ 48M (Cliente Fantasma), Ocultamiento Pasivo Préstamo C$ 15M, Ocultamiento Pérdida Cartera C$ 8M, Reclasificación Capex C$ 20M. Utilidad Neta Inflada 69% (C$ 34.5M). Flujo Caja Operativo Inflado 122% (C$ 39M).\n2. LAVADO ACTIVOS (2021-2023): Structuring C$ 30M (C$ 500k/día × 60), Empresas Pantalla (5), Sobreprecio CAPEX US$ 20M, Flujo Offshore. Total Lavado Rastreado ≈ US$ 130M. Beneficiario Final: Capo Narcotráfico (Identificado KYC/Blockchain).\n3. CORRUPCIÓN MUNICIPAL (Jinotega): Sobreprecio Medicamentos 40% (C$ 6M), Coimas C$ 1.2M, Empresa Pantalla Cuñado. Total Desvío C$ 13.2M (Peculado, Malversación, Cohecho, Tráfico Influencias, Falsedad Ideológica, Lavado).\nCUANTIFICACIÓN TOTAL: Fraude/Desvío Total ≈ C$ 200M (EEFF C$ 48M + Lavado C$ 130M ≈ C$ 4.7B + Corrupción C$ 13.2M).\nCONCLUSIÓN: FRAUDE SISTEMÁTICO, ORGANIZADO, TRANSNACIONAL. EEFF NO CONFIABLES. RESPONSABILIDAD PENAL DIRECTIVOS, CONTADOR, AUDITOR, FACILITADORES.\n\n3. METODOLOGÍA:\nFuentes: Contabilidad, Bancos, VET, DGI, UAF, Registro Público, Entrevistas (15), Imaging Forense (3 Laptops, 2 Discos, 2 Celulares), Blockchain Analysis (BTC/USDT), Monte Carlo (10k Sims), Benford/JET/Imaging/Blockchain.\nHerramientas: EnCase, FTK, Chainalysis, @RISK, Excel/Power BI, ACL.\nLimitaciones: Acceso Servidores Pendiente Orden Judicial, Testigos Clave No Disponibles (Fugados).\n\n4. HALLAZGOS DETALLADOS (Clasificación Tipo A/B/C):\nTIPO A (CRÍTICO - FRAUDE/EVASIÓN):\n  A1. Fraude EEFF Sistemático (C$ 48M) - Ingresos Ficticios, Ocultamiento Pasivos/Pérdidas, Reclasificación.\n  A2. Lavado Activos Transnacional (US$ 130M) - Structuring, Pantallas, Sobreprecio, Offshore.\n  A3. Corrupción Municipal (C$ 13.2M) - Sobreprecio, Coimas, Pantalla, Falsedad.\nTIPO B (IMPORTANTE - ERROR MATERIAL):\n  B1. Control Interno Inexistente (SoD Nula, Accesos Admin Compartidos, Sin Recertificación).\n  B2. Controles Cambios Inexistentes (Desarrollo Directo PRD, Sin QA, Sin RFC).\n  B3. Cumplimiento Normativo Deficiente (VET >48h, PLAFT DDC Atrasado, SIBOIF Parcheo Crítico).\nTIPO C (MENOR - ERROR FORMAL/TEMPORAL):\n  C1. Diferencias Temporales Conciliación Bancaria (C$ 500k).\n  C2. Facturas Sin Timbrado DGI (15 Facturas).\n  C3. Certificados Retenciones Pendientes Emitir (C$ 300k).\n\n5. CUANTIFICACIÓN TOTAL:\n- Fraude EEFF: C$ 48,000,000\n- Lavado Activos: ≈ US$ 130,000,000 (≈ C$ 4,745,000,000)\n- Corrupción: C$ 13,200,000\n- TOTAL ESTIMADO: ≈ C$ 4,806,200,000\n- Impacto Fiscal (Impuestos Omitidos + Multas + Intereses): ≈ C$ 1,500,000,000\n\n6. CONCLUSIÓN Y OPINIÓN PERICIAL:\nCONCLUSIÓN: Fraude Sistémico, Organizado, Transnacional. EEFF 2020-2023 NO CONFIABLES (Inflación Utilidad 69%, Flujo Caja 122%). Lavado Activos Confirmado (Structuring, Pantallas, Sobreprecio, Offshore). Corrupción Municipal Confirmada. Responsabilidad Penal: Directivos (Autores), Contador (Cómplice Necesario), Auditor Externo (Cómplice - Omisión Deber Detectar), Facilitadores (Abogado, Banquero, Notario).\nOPINIÓN PERICIAL: EEFF 2020-2023 NO PRESENTAN RAZONABLEMENTE Situación Financiera. REQUERIDA Reexpresión NIC 8 + Denuncia Penal + Recuperación Activos + Fortalecimiento Gobierno Corporativo.\n\n6. RECOMENDACIONES:\nINMEDIATAS: 1) Denuncia Penal Fiscalía (Fraude, Lavado, Corrupción). 2) Denuncia UAF (Lavado, Structuring). 3) Denuncia DGI (Evasión Fiscal). 4) Congelamiento Cuentas (Bancos, Offshore, Empresas Pantalla). 5) Secuestro Bienes (Terrenos, Equipos, Inmuebles, Efectivo). 6) Suspensión Directivos/Contador/Auditor.\nMEDIANO PLAZO: 1) Reexpresión EEFF 2020-2023 (NIC 8). 2) Auditoría Externa Nueva (Big 4). 3) Fortalecimiento Controles (SoD, Accesos, Cambios, Logs, Monitoreo Continuo). 4) Rotación Directivos/Contador/Auditor. 5) Implementación ISO 37001 (Antisoborno) + ISO 37002 (Denuncias).\nLARGO PLAZO: 1) Gobierno Corporativo (Comité Auditoría Independiente, CISO, DPO). 2) Cultura Ética (Código Conducta, Canal Denuncias Anónimo, Capacitación Continua). 3) Tecnología Prevención (IA/ML Detección Anomalías, Blockchain Trazabilidad, RPA Controles). 4) Certificación ISO 37001 + ISO 37002 + ISO 27001.\n\n8. ANEXOS:\nWP-01: Carta Encargo / WP-02: Cronograma / WP-03: Descargas VET/Bancos/DGI/UAF / WP-04: Benford / WP-05: JET / WP-06: Imaging / WP-07: Blockchain / WP-08: Monte Carlo / WP-09: Conciliaciones / WP-10: Entrevistas / WP-10: Asientos Correctivos / WP-11: Declaraciones Rectificativas / WP-12: Evidencia Documental (Hashes) / WP-13: Entrevistas Transcripciones / WP-14: Glosario.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Fraude EEFF (C$)", "debe": [], "haber": [], "saldo": "48,000,000" },
        { "cuenta": "Lavado Activos (US$)", "debe": [], "haber": [], "saldo": "130,000,000" },
        { "cuenta": "Corrupción (C$)", "debe": [], "haber": [], "saldo": "13,200,000" },
        { "cuenta": "Total Estimado (C$)", "debe": [], "haber": [], "saldo": "4,806,200,000" },
        { "cuenta": "Hallazgos Tipo A (Crítico)", "debe": [], "haber": [], "saldo": "3" },
        { "cuenta": "Hallazgos Tipo B (Importante)", "debe": [], "haber": [], "saldo": "3" },
        { "cuenta": "Hallazgos Tipo C (Menor)", "debe": [], "haber": [], "saldo": "3" },
        { "cuenta": "Opinión Pericial", "debe": [], "haber": [], "saldo": "EEFF NO CONFIABLES / Fraude Sistémico / Denuncia Penal Requerida" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-afor-u5-q1",
      pregunta: "En auditoría forense, ¿qué método de reconstrucción de flujo de caja parte de la utilidad neta y ajusta partidas no monetarias?",
      opciones: [
        "Método Directo",
        "Método Indirecto",
        "Método Mixto",
        "Método Transaccional"
      ],
      respuestaCorrecta: 1,
      explicacion: "Método Indirecto: Parte de Utilidad Neta → Ajustes No Caja (Depreciación, Amortización, etc.) → Cambios Capital Trabajo → Flujo Caja Operativo."
    },
    {
      id: "car-afor-u5-q2",
      pregunta: "¿Qué señal indica posible manipulación de flujo de caja (Red Flag)?",
      opciones: [
        "Utilidad Neta Creciente + Flujo Caja Operativo Creciente",
        "Utilidad Neta Creciente + Flujo Caja Operativo Decreciente/Estancado",
        "Cuentas por Cobrar Decrecientes",
        "Inventarios Estables"
      ],
      respuestaCorrecta: 1,
      explicacion: "Utilidad Neta Creciente + Flujo Caja Operativo Decreciente/Estancado = Acumulación no respaldada por caja (Ventas Ficticias, Cobro Lento, Manipulación)."
    },
    {
      id: "car-afor-u5-q3",
      pregunta: "En evaluación forense de proyectos, ¿qué indica un VAN Reportado > 0 pero VAN Real Reconstruido < 0?",
      opciones: [
        "Proyecto viable",
        "Manipulación proyecciones (Supuestos irrealistas, Sobreprecios, Ocultamiento Costos)",
        "Error de cálculo menor",
        "Diferencia de criterio contable"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si Reporte dice VAN > 0 (Viable) pero Reconstrucción Forense da VAN < 0 (No Viable) → MANIPULACIÓN PROYECCIONES (Supuestos Irrealistas, Sobreprecios, Ocultamiento Costos, Vida Útil Inflada)."
    },
    {
      id: "car-afor-u5-q4",
      pregunta: "¿Qué métrica resuelve el problema de múltiples TIR en flujos no convencionales?",
      opciones: [
        "VAN",
        "MIRR (Modified IRR)",
        "Payback",
        "PRI"
      ],
      respuestaCorrecta: 1,
      explicacion: "MIRR (Modified IRR) asume reinversión a Tasa Costo Capital (WACC), no a la TIR. Resuelve problema múltiples TIR en flujos no convencionales (cambios signo múltiples)."
    },
    {
      id: "car-afor-u5-q5",
      pregunta: "En Monte Carlo para proyectos, ¿qué distribución se usa típicamente para Volumen cuando hay datos limitados?",
      opciones: [
        "Normal",
        "Triangular (Min, Mode, Max)",
        "Uniforme",
        "Exponencial"
      ],
      respuestaCorrecta: 1,
      explicacion: "Triangular (Min, Mode, Max) ideal para Volumen cuando hay datos limitados: define Mínimo, Más Probable (Mode), Máximo basándose en juicio experto."
    },
    {
      id: "car-afor-u5-q6",
      pregunta: "En Monte Carlo, ¿qué indica Prob(VAN < 0) = 35%?",
      opciones: [
        "Proyecto muy seguro",
        "35% probabilidad que proyecto pierda valor (VAN negativo) - ALTO RIESGO",
        "Proyecto garantizado rentable",
        "Error en simulación"
      ],
      respuestaCorrecta: 1,
      explicacion: "Prob(VAN < 0) = Probabilidad de que Valor Presente Neto sea negativo (proyecto destruya valor). > 5-10% = Alto Riesgo. 35% = MUY ALTO RIESGO."
    },
    {
      id: "car-afor-u5-q7",
      pregunta: "En análisis Tornado (Sensibilidad), ¿qué variable típicamente tiene MAYOR impacto en VAN de proyectos agroindustriales?",
      opciones: [
        "Tasa Interés",
        "Precio Producto Principal",
        "Costo Fijo Administrativo",
        "Impuestos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Precio Producto Principal (Precio Café, Precio Petróleo, Precio Mineral) suele ser variable MÁS CRÍTICA (Mayor |ΔVAN|) en proyectos agroindustriales/mineros/energéticos."
    },
    {
      id: "car-afor-u5-q8",
      pregunta: "En auditoría forense de proyectos, ¿qué esquema de desvío fondos es MÁS COMÚN vía proyectos de inversión?",
      opciones: [
        "Robo efectivo caja chica",
        "Sobreprecios Contratación (Contratista Relacionado → Sobreprecio → Diferencia Desviada)",
        "Robo inventario almacén",
        "Nómina fantasmas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sobreprecios Contratación (Contratista Relacionado → Sobreprecio → Diferencia Desviada) es el esquema MÁS COMÚN y de MAYOR MONTO en proyectos de inversión (CAPEX Inflado, Change Orders Fraudulentos, Comisiones Ocultas)."
    },
    {
      id: "car-afor-u5-q9",
      pregunta: "En WACC Forense, ¿qué componente adicional se agrega al WACC Base?",
      opciones: [
        "Prima Riesgo País",
        "Prima Riesgo Fraude",
        "Prima Liquidez",
        "Prima Tamaño"
      ],
      respuestaCorrecta: 1,
      explicacion: "WACC Forense = WACC Base + Prima Riesgo Fraude. La Prima Riesgo Fraude = f(Probabilidad Fraude, Impacto Fraude, Calidad Gobernanza, Calidad Auditoría, Sector Riesgo). Aumenta tasa descuento → VAN Forense menor → Detecta manipulación."
    },
    {
      id: "car-afor-u5-q10",
      pregunta: "En informe pericial financiero forense, ¿qué clasificación de hallazgos indica 'Indicios de FRAUDE/EVASIÓN (doble contabilidad, facturas falsas, omisión intencional)'?",
      opciones: [
        "Tipo A (Crítico)",
        "Tipo B (Importante)",
        "Tipo C (Menor)",
        "Tipo D (Informativo)"
      ],
      respuestaCorrecta: 0,
      explicacion: "Tipo A (Crítico): Indicios de FRAUDE/EVASIÓN (doble contabilidad, facturas falsas, omisión intencional, doble facturación). Requiere reporte inmediato Gerencia/Compliance. Tipo B = Error Material. Tipo C = Error Formal/Temporal."
    },
    {
      id: "car-afor-u5-q10",
      pregunta: "En la reconstrucción de flujo de caja forense, ¿qué efecto tiene clasificar una compra de maquinaria (CAPEX) como Gasto Operativo?",
      opciones: [
        "Aumenta Flujo Caja Operativo",
        "Disminuye Flujo Caja Operativo y Aumenta Flujo Caja Inversión (Salida Real)",
        "No afecta flujo caja",
        "Aumenta Utilidad Neta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Clasificar CAPEX como Gasto: Gasto Operativo AUMENTA (Reduce Utilidad), pero Flujo Caja Inversión AUMENTA (Salida Real C$ 20M). Flujo Caja Operativo se ve afectado indirectamente por menor Utilidad Neta base."
    },
    {
      id: "car-afor-u5-q11",
      pregunta: "En Monte Carlo para proyectos, ¿qué indica Percentil 5 (VaR 95%) del VAN?",
      opciones: [
        "Ganancia Máxima Esperada",
        "Pérdida Máxima Esperada (95% Confianza)",
        "VAN Promedio",
        "TIR Promedio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Percentil 5 (VaR 95%) = Pérdida Máxima Esperada con 95% confianza. Si VaR 95% = -US$ 4.2M → Hay 5% probabilidad de perder más de US$ 4.2M."
    },
    {
      id: "car-afor-u5-q12",
      pregunta: "En informe pericial financiero forense, ¿qué clasificación de hallazgo corresponde a 'Control Interno Inexistente (SoD Nula, Accesos Admin Compartidos, Sin Recertificación)'?",
      opciones: [
        "Tipo A (Crítico)",
        "Tipo B (Importante)",
        "Tipo C (Menor)",
        "Tipo D (Informativo)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Tipo B (Importante - Error Material): Control Interno Inexistente (SoD Nula, Accesos Admin Compartidos, Sin Recertificación). Tipo A = Fraude/Evasión. Tipo C = Error Formal/Temporal."
    }
  ]
};