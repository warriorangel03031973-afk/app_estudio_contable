// src/data/materias/avanzado/contable/unidad5.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 5 – Provisiones, Pasivos Contingentes y Beneficios a Empleados
// Sección 21 y 28 NIIF para PYMES / NIC 37 y NIC 19, Código del Trabajo de Nicaragua Art. 45, Ley 822, Córdobas C$

export const unidad5 = {
  id: "av-cont-u5",
  numero: 5,
  titulo: "Provisiones, Pasivos Contingentes y Beneficios a Empleados",
  subtitulo: "Provisiones vs. Otros Pasivos (Sección 21 NIIF PYMES / NIC 37), Contingencias, Indemnización por Antigüedad Art. 45 CT Nicaragua, Contratos Onerosos - Nicaragua C$",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Provisiones vs. Otros Pasivos: Definición y Diferencias Fundamentales (Sección 21 NIIF PYMES / NIC 37)\nLa Sección 21 de las NIIF para PYMES, convergente con la NIC 37, define una PROVISIÓN como un pasivo en el que existe INCERTIDUMBRE acerca de su CUANTÍA o su VENCIMIENTO (o ambos). Esta incertidumbre es la característica distintiva que separa a las provisiones de otros pasivos.\n\nCLASIFICACIÓN DE PASIVOS SEGÚN GRADO DE INCERTIDUMBRE:\n- CUENTAS POR PAGAR COMERCIALES (Proveedores): Pasivo con CERTEZA en cuantía (monto facturado) y vencimiento (plazo contractual 30/60/90 días). Se reconocen al valor nominal (amortizado si plazo > 1 año sin intereses). NO son provisiones.\n- PASIVOS ACUMULADOS (Accrued Liabilities): Pasivos por bienes/servicios RECIBIDOS pero aún no facturados (ej. consumo electricidad, agua, telefonía del mes en curso; intereses devengados no pagados; comisiones por liquidar). Existe CERTEZRA RAZONABLE en la cuantía (se estima con facturas históricas o lecturas de medidores) y vencimiento (próximo pago). NO son provisiones bajo Sección 21; se rigen por Sección 11 (Instrumentos Financieros) o Sección 23 (Ingresos).\n- PROVISIONES (Sección 21): Pasivos donde la INCERTIDUMBRE es SUSTANCIAL: no se sabe con exactitud CUÁNTO se pagará (rango amplio de posibles resultados) NI CUÁNDO se pagará (depende de evento futuro incierto: sentencia judicial, reclamación cliente, inspección fiscal). Ejemplos: garantías productos vendidos, litigios judiciales/fiscales en curso, contratos onerosos, reestructuraciones, indemnización por antigüedad (hasta que se produce el hecho generador).\n\nRECONOCIMIENTO: Una provisión SOLO se reconoce en el Balance General (Estado de Situación Financiera) si se cumplen LOS 3 REQUISITOS OBLIGATORIOS (ver punto 2). Si no se cumplen los 3, NO hay provisión: si es obligación posible -> revelación en notas; si es remota -> nada."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Distinción legal en Nicaragua: Provisiones contables vs. Deducibilidad fiscal (Ley 822)",
      texto: "• Sección 21 NIIF PYMES / NIC 37: Requiere reconocimiento contable cuando: (1) Obligación presente (legal/constructiva) por suceso pasado; (2) Probable salida recursos (>50%); (3) Estimación fiable.\n• Ley 822 Art. 43 LCT: Gastos NO deducibles incluyen \"provisiones de todo tipo\" (salvo excepciones expresas). La DGI NO permite deducir el GASTO por dotación a provisión en el período contable.\n• DEDUCIBILIDAD FISCAL: El gasto SOLO es deducible para IR 30% cuando se PRODUCE EL HECHO GENERADOR y se PAGA o se INCURRE EN EL GASTO REAL (pago de indemnización, pago de sentencia, reparación en garantía, etc.).\n• CONSECUENCIA: Diferencia temporaria DEDUCIBLE (gasto contable ahora > gasto fiscal después) -> ACTIVO POR IMPUESTO DIFERIDO (Sección 29) al 30% sobre el monto de la provisión constituida.\n• REVERSIÓN: Al pagarse el gasto real, se revierte la provisión contable y se anula el activo por impuesto diferido correspondiente.",
      citas: ["NIIF-SEC21", "NIC-37-NIIF", "LCT-ART43", "LCT-ART52", "NIIF-SEC29"]
    },
    {
      tipo: "parrafo",
      texto: "2. Los 3 Requisitos Obligatorios para Reconocer una Provisión (Sección 21 NIIF PYMES / NIC 37)\nPara que una provisión DEBA reconocerse en el Balance General, DEBEN cumplirse SIMULTÁNEAMENTE los tres criterios siguientes. La ausencia de CUALQUIERA de ellos impide el reconocimiento (solo revelación en notas si es posible, o nada si es remota).\n\nREQUISITO 1: OBLIGACIÓN PRESENTE (Legal o Constructiva/Implícita) como resultado de un SUCESO PASADO.\n- Obligación LEGAL: Derivada de contrato, ley, reglamento, sentencia judicial firme (ej. contrato de garantía, ley laboral Art. 45 CT, condena judicial).\n- Obligación CONSTRUCTIVA (Implícita): No hay obligación legal formal, pero la entidad ha creado una EXPECTATIVA VÁLIDA en terceros de que asumirá la responsabilidad, mediante práctica pasada publicada, políticas públicas o declaraciones específicas, de modo que no tiene alternativa realista de evitar el desembolso (ej. empresa que siempre repara productos fuera de garantía por reputación; anuncio público de plan de reestructuración detallado).\n- SUCESO PASADO (Evento obligante): El hecho que genera la obligación YA OCURRIÓ antes de la fecha de corte. Ejemplos: venta del producto (garantía), accidente laboral (indemnización), firma del contrato oneroso, anuncio formal de reestructuración. NO se provisionan pérdidas operativas FUTURAS (eventos futuros).\n\nREQUISITO 2: PROBABILIDAD DE SALIDA DE RECURSOS (Más probable que no, es decir, PROBABILIDAD > 50%).\n- Se evalúa al cierre del período de informe considerando toda la evidencia disponible (dictámenes legales, peritajes, historial de reclamaciones, jurisprudencia, estado del proceso judicial/fiscal).\n- \"Más probable que no\" significa probabilidad estricta > 50%. Si es exactamente 50% o menos -> NO se reconoce provisión; si > 50% -> SÍ se reconoce.\n- Para poblaciones de obligaciones (ej. miles de productos con garantía), se usa VALOR ESPERADO (suma de probabilidad x monto por cada resultado posible). Para obligación única (ej. un litigio), se usa el DESENLACE MÁS PROBABLE (monto único más probable).\n\nREQUISITO 3: ESTIMACIÓN FIABLE DEL IMPORTE.\n- La entidad debe poder calcular una estimación razonable del monto. Si no es posible estimar fiablemente (rango extremadamente amplio sin base objetiva), NO se reconoce provisión; se revela en notas como contingencia.\n- MEDICIÓN: El importe reconocido es la MEJOR ESTIMACIÓN del gasto necesario para liquidar la obligación al cierre.\n  * Valor Esperado (poblaciones): Σ (Probabilidad_i x Monto_i).\n  * Desenlace Más Probable (obligación única): Monto único con mayor probabilidad.\n- DESCUENTO A VALOR PRESENTE: Cuando el efecto del valor del dinero en el tiempo es SIGNIFICATIVO (plazo > 1 año y monto material), la provisión se mide al VALOR PRESENTE de los desembolsos esperados, usando una TASA PRE-IMPUESTOS que refleje el valor del dinero en el tiempo y los riesgos específicos de la obligación (tasa de bonos soberanos Nicaragua o WACC entidad). El aumento de la provisión por el paso del tiempo (interés implícito) se reconoce como GASTO FINANCIERO en resultados."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves prácticas para medir provisiones en Nicaragua (C$)",
      texto: "1. TASA DE DESCUENTO: Use la tasa de rendimiento de Letras del Tesoro BCN (ej. 1 año ~ 6-8%, 5 años ~ 7-9%) o el WACC pre-impuestos de la entidad. Documente la tasa en papeles de trabajo.\n2. VALOR ESPERADO vs. DESENLACE MÁS PROBABLE: Garantías masivas -> Valor Esperado. Litigio único -> Desenlace Más Probable (monto que el abogado estime más probable).\n3. INFLACIÓN: Si los desembolsos futuros se estiman en C$ nominales, la tasa de descuento DEBE ser NOMINAL (incluir inflación esperada). Si se estiman en C$ reales (poder adquisitivo constante), use tasa REAL.\n4. REVISIÓN PERIÓDICA: Al menos cada cierre, reevalúe los 3 requisitos y el monto. Cambios = Cambio en estimación contable (Sección 10) -> PROSPECTIVO. Si la obligación deja de ser probable -> revierta provisión a resultados.\n5. REVELACIÓN EN NOTAS (Sección 8): Para cada clase de provisión: importe inicial, dotaciones del período, usos (pagos), reversiones, importe final, naturaleza/razón, incertidumbres principales, reembolsos esperados (activo separado).",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Pasivos Contingentes y Activos Contingentes: Tratamiento según Probabilidad\nLa Sección 21 / NIC 37 establece un tratamiento diferenciado según la probabilidad de salida/entrada de recursos:\n\nPASIVO CONTINGENTE: Obligación posible (no probable, ≤ 50%) derivada de sucesos pasados, cuya existencia se confirmará solo por ocurrencia/no ocurrencia de eventos futuros inciertos no totalmente bajo control de la entidad; O obligación presente que no se reconoce porque no es probable salida de recursos O no puede estimarse fiablemente.\n\nTRATAMIENTO SEGÚN PROBABILIDAD:\n- REMOTA (probabilidad muy baja, prácticamente nula): NO se hace nada. NO se reconoce en balance. NO se revela en notas (salvo que sea material por naturaleza, ej. demanda millonaria sin fundamento).\n- POSIBLE (probabilidad > remota pero ≤ 50%, es decir, no es \"más probable que no\"): NO se reconoce provisión en balance. SÍ se REVELA EN NOTAS a los estados financieros (Sección 8): naturaleza del pasivo contingente, estimación de su efecto financiero (rango si es posible), indicación de incertidumbres, posibilidad de reembolso.\n- PROBABLE (probabilidad > 50%, \"más probable que no\"): SI se reconoce PROVISIÓN en el Balance General (pasivo), midiendo la mejor estimación (valor esperado o desenlace más probable, descontado si efecto financiero significativo).\n\nACTIVO CONTINGENTE: Activo posible derivado de sucesos pasados, cuya existencia se confirmará solo por eventos futuros inciertos.\n- NUNCA se reconoce en el balance hasta que la entrada de beneficios sea PRÁCTICAMENTE CIERTA (probabilidad ~ 100%, ej. sentencia firme a favor ya ejecutoriada y cobro inminente).\n- Si es PROBABLE entrada de beneficios (> 50%): se REVELA EN NOTAS (naturaleza, estimación efecto financiero).\n- Si es POSIBLE o REMOTA: NO se revela (salvo que sea virtualmente cierta).\n- REGLA DE ORO: Conservadurismo asimétrico -> Pasivos: se reconocen antes (umbral > 50%). Activos: solo cuando virtualmente ciertos. \"No cuente ganancias antes de tenerlas; cuente pérdidas cuando sean probables\"."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Revelación obligatoria en Notas para Contingencias (Sección 8 NIIF PYMES) - Práctica Nicaragua",
      texto: "PARA PASIVOS CONTINGENTES (Probables NO reconocidos -> Posibles):\n• Naturaleza del litigio/contingencia (laboral, fiscal, civil, comercial).\n• Estimación del rango de posible pérdida (ej. C$ 500,000 - C$ 2,000,000) o declaración de que no puede estimarse fiablemente.\n• Indicación de las incertidumbres principales (etapa procesal, pruebas pendientes, jurisprudencia).\n• Posibilidad de reembolso por parte de terceros (seguro, indemnización contractual) -> revelar activo por reembolso separado si es virtualmente cierto.\n\nPARA ACTIVOS CONTINGENTES (Probables):\n• Naturaleza del activo contingente.\n• Estimación del efecto financiero si es posible medirlo.\n\nEJEMPLO REVELACIÓN NICARAGUA: \"Al 31 diciembre 2025, la entidad enfrenta una demanda laboral por despido indirecto interpuesta por ex-empleado que reclama indemnización por antigüedad y daños por C$ 1,200,000. El asesor legal externo califica la contingencia como POSIBLE (probabilidad 30-40%) basada en jurisprudencia mixta sobre la causal alegada. No se ha constituido provisión. La estimación de posible desembolso, de prosperar la demanda, oscila entre C$ 600,000 y C$ 1,200,000. No existen reembolsos esperados.\"",
      citas: ["NIIF-SEC21", "NIIF-SEC8", "NIC-37-NIIF"]
    },
    {
      tipo: "parrafo",
      texto: "4. Casos Especiales de Provisiones: Garantías, Litigios, Contratos Onerosos y Reestructuraciones\n\nA) GARANTÍAS SOBRE PRODUCTOS VENDIDOS (Garantías legales y contractuales):\n- Al vender un producto con garantía, la entidad tiene una obligación constructiva/legal de reparar/reemplazar si falla. SUCESO PASADO = VENTA.\n- Se reconoce provisión al momento de la venta (Requisito 1: obligación presente por venta; Requisito 2: probable que algunos fallen > 50% en población; Requisito 3: estimable con histórico).\n- MEDICIÓN: VALOR ESPERADO = Σ (Probabilidad tipo defecto_i x Costo reparación_i) x Unidades vendidas.\n- EJEMPLO: 10,000 unidades vendidas. Histórico: 2% defectos menores (C$ 500 c/u), 0.5% defectos mayores (C$ 5,000 c/u). Provisión = 10,000 x [(0.02 x 500) + (0.005 x 5,000)] = 10,000 x [10 + 25] = C$ 350,000.\n- Contabilización: Debe 61111 Gasto Garantías / Haber 22211 Provisión Garantías. Al atender reclamo: Debe 22211 Provisión / Haber 11131 Bancos / 11511 Inventario repuestos.\n\nB) LITIGIOS JUDICIALES/FISCALES EN CURSO:\n- Evaluación caso por caso con asesor legal. Si PROBABLE (>50%) -> Provisión por desenlace más probable. Si POSIBLE (≤50%) -> Revelación en notas. Si REMOTA -> Nada.\n- LITIGIOS FISCALES (DGI): Si la entidad considera probable que DGI confirme ajuste en fiscalización -> Provisión por monto más probable (impuesto + intereses + multas). Deducibilidad fiscal: La provisión contable NO es deducible (Art. 43 LCT). Solo deducible al pagar la liquidación definitiva.\n\nC) CONTRATOS ONEROSOS (Sección 21.13 / NIC 37.66):\n- Contrato en el que los COSTOS INEVITABLES de cumplir las obligaciones EXCEDEN los BENEFICIOS ECONÓMICOS que se espera recibir.\n- Costos inevitables = MENOR entre: (a) Costos de cumplir el contrato; (b) Indemnización/penalidad por incumplimiento.\n- EJEMPLO: Contrato arrendamiento local 3 años restantes, canon mensual C$ 200,000. Subarriendo máximo posible C$ 120,000/mes. Pérdida mensual C$ 80,000. Costos inevitables 36 meses x C$ 80,000 = C$ 2,880,000. Provisión = C$ 2,880,000 (descontado a VP si significativo).\n- CONTABILIZACIÓN: Debe 61111 Gasto Contrato Oneroso / Haber 22211 Provisión Contrato Oneroso. Gasto se presenta en Resultados (Costo de ventas o Gastos Admin según naturaleza).\n\nD) REESTRUCTURACIONES (Sección 21.14 / NIC 37.70):\n- Programa planeado y controlado por la gerencia que cambia significativamente el alcance del negocio o la forma de operar (cierre planta, despido masivo, venta línea negocio).\n- PROHIBICIÓN ABSOLUTA: NO se puede provisionar PÉRDIDAS OPERATIVAS FUTURAS (ej. pérdidas esperadas de seguir operando la planta que se va a cerrar). Solo costos DIRECTOS de la reestructuración: indemnizaciones despido (Art. 45 CT), penalidades cancelación contratos, costos cierre instalaciones, honorarios legales/asesores.\n- REQUISITO ADICIONAL: Plan de reestructuración DETALLADO, FORMAL, ANUNCIADO PÚBLICAMENTE a afectados antes de fecha de corte -> Obligación constructiva."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Errores frecuentes en provisiones Nicaragua - Qué NO hacer",
      texto: "1. Provisionar \"pérdidas operativas futuras\" o \"año malo esperado\" -> PROHIBIDO (NIC 37.63, Sección 21). Solo obligaciones presentes por sucesos pasados.\n2. Provisionar contingencias POSIBLES (≤50%) en balance -> ERROR. Solo revelación en notas.\n3. No descontar provisiones a largo plazo (>1 año) cuando el efecto financiero es significativo -> ERROR. Use VP con tasa pre-impuestos.\n4. Confundir provisión con pasivo acumulado: Electricidad mes en curso por facturar = Pasivo acumulado (Sección 11), NO provisión. Garantía productos vendidos = Provisión (Sección 21).\n5. No revertir provisión cuando la obligación deja de existir o disminuye -> Cambio en estimación (prospectivo). Reversión = Ingreso en resultados.\n6. Olvidar activo por impuesto diferido 30% sobre provisiones no deducibles fiscalmente (Art. 43 LCT) -> Diferencia temporaria deducible.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "5. Beneficios a los Empleados en Nicaragua: Sección 28 NIIF PYMES y Código del Trabajo\nLa Sección 28 de NIIF para PYMES (convergente con NIC 19) regula la contabilización de beneficios a empleados. En Nicaragua, el marco legal es el CÓDIGO DEL TRABAJO (Ley No. 290 y reformas) y la LEY 822 (Ley de Concertación Tributaria) para efectos fiscales.\n\nA) BENEFICIOS A CORTO PLAZO (Se liquidan dentro de los 12 meses post cierre):\n- SALARIOS Y SALARIOS PENDIENTES: Devengados no pagados al cierre.\n- VACACIONES (Art. 44 CT): 15 días hábiles por cada año de servicio continuo (factor mensual: 15/360 = 1/24 = 4.1667% del salario mensual). Se devengan mensualmente. Al 31 dic, provisión = días pendientes x salario diario.\n- DÉCIMO TERCER MES / AGUINALDO (Art. 93 CT): Un salario mensual adicional al año, pagable en dos partes (mitad primera quincena diciembre, mitad primera quincena junio). Factor mensual de devengo = 1/12 = 8.3333% del salario mensual bruto. Se devenga mes a mes.\n- BONOS Y COMISIONES: Si son obligatorios por contrato/convención colectiva/práctica constructiva, se devengan al cierre.\n- APORTES INSS/INATEC: Patronal INSS 22.5% (19.5% seguridad social + 3% salud laboral), INATEC 2%. Sobre salario bruto + vacaciones + aguinaldo + bonos. Se devengan simultáneamente al salario.\n- CONTABILIZACIÓN: Debe 61311 Gastos Personal (o 61111 Costo Producción si personal directo) / Haber 21411 Acreedores por Nómina / 21511 INSS Patronal / 21521 INATEC.\n\nB) BENEFICIOS POST-EMPLEO / TERMINACIÓN - INDEMNIZACIÓN POR ANTIGÜEDAD (Art. 45 Código del Trabajo de Nicaragua):\n- Es un BENEFICIO DEFINIDO (Defined Benefit) por terminación de la relación laboral (despido sin causa justa, renuncia por causa imputable al patrono, fallecimiento, jubilación forzosa). NO aplica si renuncia voluntaria sin causa patronal ni despido con causa justa probada.\n- CÁLCULO SEGÚN ART. 45 CT:\n  * PRIMEROS 3 AÑOS DE SERVICIO: 1 MES DE SALARIO por cada año trabajado (factor: 1/12 = 8.3333% mensual).\n  * A PARTIR DEL CUARTO AÑO: 20 DÍAS DE SALARIO por cada año adicional (factor: 20/360 = 1/18 = 5.5556% mensual).\n  * TOPE MÁXIMO: 5 MESES DE SALARIO (equivalente a 3 años x 1 mes + 3 años x 20 días = 3 + 1.666 = 4.666 meses; la ley fija tope 5 meses).\n  * SALARIO BASE: Promedio de los últimos 6 meses (o último salario si más favorable al trabajador). Incluye parte proporcional de aguinaldo y comisiones habituales.\n  * FRACCIÓN DE AÑO: Se paga PROPORCIONALMENTE por meses completos de servicio (Art. 45 CT: \"por cada año o fracción superior a seis meses\" - práctica judicial: meses completos / 12).\n\nEJEMPLO CÁLCULO: Trabajador 4 años 6 meses, salario base C$ 20,000/mes.\n- Años 1-3: 3 años x 1 mes = 3 meses salario = C$ 60,000.\n- Año 4 (completo): 20 días = 0.6667 mes = C$ 13,333.\n- Fracción 6 meses (año 5): 6/12 x 20 días = 10 días = 0.3333 mes = C$ 6,667.\n- TOTAL INDEMNIZACIÓN = C$ 80,000 (no excede tope 5 meses = C$ 100,000).\n\nC) DEVENGO CONTABLE BAJO NIIF (Sección 28) vs. DEDUCIBILIDAD FISCAL (Ley 822):\n- CONTABLE (NIIF PYMES Sección 28 / NIC 19): La obligación por indemnización se devenga MENSUALMENTE mientras el trabajador presta servicios (costo de servicio actual). Se reconoce PROVISIÓN (pasivo) por el valor presente de la obligación estimada (método de crédito unitario proyectado simplificado para PYMES: costo servicio actual + costo interés). Gasto en resultados = Costo servicio actual + Interés sobre pasivo. Revaluaciones actuariales (ganancias/pérdidas por cambios supuestos) -> ORI (Sección 28.15) o Resultados (política contable).\n- FISCAL (Ley 822 Art. 43): La provisión contable NO ES DEDUCIBLE. El gasto SOLO es deducible cuando SE PAGA LA INDEMNIZACIÓN REAL (hecho generador: terminación contrato). Diferencia temporaria DEDUCIBLE -> ACTIVO POR IMPUESTO DIFERIDO 30% sobre la provisión contable constituida.\n- AL PAGAR: Se revierte provisión contable, se anula activo impuesto diferido, se registra salida de efectivo y gasto fiscal deducible."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Cálculo Indemnización Art. 45 CT Nicaragua - Tabla de factores y tope",
      texto: "FACTORES MENSUALES DE DEVENGO (para provisión contable mensual):\n• Años 1-3: 1 mes / 12 meses = 8.3333% del salario base mensual.\n• Año 4 en adelante: 20 días / 12 meses = 1.6667 días/mes = 5.5556% del salario base mensual.\n\nTABLA ACUMULADA (Salario base C$ 10,000/mes ejemplo):\n| Años servicio | Cálculo | Meses salario | Monto acumulado |\n|---------------|---------|---------------|-----------------|\n| 1             | 1 x 1   | 1.0000        | C$ 10,000       |\n| 2             | 2 x 1   | 2.0000        | C$ 20,000       |\n| 3             | 3 x 1   | 3.0000        | C$ 30,000       |\n| 4             | 3 + 20d | 3.6667        | C$ 36,667       |\n| 5             | 3 + 40d | 4.3333        | C$ 43,333       |\n| 6             | 3 + 60d | 5.0000        | C$ 50,000 (TOPE)|\n| 7+            | TOPE    | 5.0000        | C$ 50,000 (TOPE)|\n\nSALARIO BASE: Promedio últimos 6 meses (Art. 45 CT). Incluye parte proporcional aguinaldo y comisiones habituales.\nTOPE MÁXIMO: 5 meses de salario base (Art. 45 CT: \"hasta un máximo de cinco meses de salario\").\nREVELACIÓN EN NOTAS (Sección 28.15): Política contable (método crédito unitario proyectado simplificado), supuestos actuariales (tasa descuento, rotación, incremento salarial), monto pasivo neto, gasto reconocido en resultados, sensibilidad.",
      citas: ["CT-ART45", "CT-ART44", "CT-ART93", "NIIF-SEC28", "NIC-19", "LCT-ART43", "LCT-ART52"]
    },
    {
      tipo: "modelo",
      componenteModelo: "provisiones-reconocimiento"
    },
    {
      tipo: "modelo",
      componenteModelo: "provisiones-garantias"
    },
    {
      tipo: "modelo",
      componenteModelo: "provisiones-litigios"
    },
    {
      tipo: "modelo",
      componenteModelo: "beneficios-empleados-indemnizacion"
    },
    {
      tipo: "modelo",
      componenteModelo: "contratos-onerosos"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Estimación y registro de provisión por garantías de ventas usando el método del valor esperado (probabilidades de defectos menores y mayores)",
      enunciado: "La empresa 'Electrodomésticos del Istmo S.A.' vende 5,000 licuadoras industriales durante 2025 a C$ 3,500 c/u (ventas netas C$ 17,500,000). Cada licuadora incluye garantía legal de 1 año (Art. 23 Ley 822 / Código de Comercio). La experiencia histórica de la empresa y del sector muestra:\n- Defectos MENORES (cambio pieza, ajuste): Probabilidad 3% por unidad. Costo promedio reparación: C$ 120.\n- Defectos MAYORES (cambio motor, placa control): Probabilidad 0.8% por unidad. Costo promedio reparación: C$ 850.\n- Defectos CRÍTICOS (reemplazo total unidad): Probabilidad 0.2% por unidad. Costo reemplazo: C$ 2,800 (costo fábrica).\nAl 31 diciembre 2025, no se han presentado reclamos todavía. La empresa debe estimar y registrar la provisión por garantías al cierre. Calcule el valor esperado, registre el asiento de provisión y el asiento cuando en enero 2026 se atiende un reclamo menor (C$ 115 repuestos + C$ 50 mano de obra).",
      explicacion: "CÁLCULO VALOR ESPERADO POR UNIDAD (Sección 21 NIIF PYMES / NIC 37):\nCosto esperado unidad = Σ (Probabilidad_i x Costo_i)\n= (0.03 x C$ 120) + (0.008 x C$ 850) + (0.002 x C$ 2,800)\n= C$ 3.60 + C$ 6.80 + C$ 5.60\n= C$ 16.00 por unidad vendida\n\nPROVISIÓN TOTAL AL 31 DIC 2025:\n5,000 unidades x C$ 16.00 = C$ 80,000\n\nDado que los reclamos se esperan durante el año 2026 (plazo ≤ 1 año), NO se descuenta a valor presente (efecto financiero no significativo).\n\nASIENTO PROVISIÓN 31 DIC 2025:\nDebe: 61111 - Gasto por Garantías (Costo de Ventas) C$ 80,000\nHaber: 22211 - Provisión por Garantías (Pasivo Corriente) C$ 80,000\n\nASIENTO ATENCIÓN RECLAMO MENOR ENERO 2026:\nDebe: 22211 - Provisión por Garantías C$ 165\nHaber: 11511 - Inventario Repuestos (C$ 115)\nHaber: 11131 - Bancos / 21411 Acreedores Mano de Obra (C$ 50)\n\nEFECTO FISCAL (Ley 822 Art. 43): La provisión C$ 80,000 NO es deducible en IR 2025. Genera Activo por Impuesto Diferido = 30% x C$ 80,000 = C$ 24,000. Al atender reclamos en 2026, el gasto real SÍ es deducible y se revierte el activo diferido.",
      asiento: [
        { "cuenta": "61111 - Gasto por Garantías (Costo de Ventas)", "debe": 80000.00, "haber": 0 },
        { "cuenta": "22211 - Provisión por Garantías (Pasivo Corriente)", "debe": 0, "haber": 80000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% x 80,000)", "debe": 24000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 24000.00 },
        { "cuenta": "--- ATENCIÓN RECLAMO ENERO 2026 ---", "debe": 0, "haber": 0 },
        { "cuenta": "22211 - Provisión por Garantías (Reversión parcial)", "debe": 165.00, "haber": 0 },
        { "cuenta": "11511 - Inventario Repuestos", "debe": 0, "haber": 115.00 },
        { "cuenta": "11131 - Bancos / 21411 Acreedores Mano de Obra", "debe": 0, "haber": 50.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Reversión 30% x 165)", "debe": 0, "haber": 49.50 },
        { "cuenta": "61111 - Gasto IR Diferido (Gasto)", "debe": 49.50, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "61111 Gasto Garantías 2025", "debe": ["80,000.00"], "haber": [], "saldo": "Deudor: C$ 80,000.00" },
        { "cuenta": "22211 Provisión Garantías (31 dic 2025)", "debe": [], "haber": ["80,000.00"], "saldo": "Acreedor: C$ 80,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (31 dic 2025)", "debe": ["24,000.00"], "haber": [], "saldo": "Deudor: C$ 24,000.00" },
        { "cuenta": "22211 Provisión Garantías (Ene 2026 tras reclamo)", "debe": ["165.00"], "haber": [], "saldo": "Acreedor: C$ 79,835.00" },
        { "cuenta": "11511 Inventario Repuestos", "debe": [], "haber": ["115.00"], "saldo": "Acreedor [CR]: C$ 115.00" },
        { "cuenta": "11811 Activo Imp. Diferido (Ene 2026)", "debe": [], "haber": ["49.50"], "saldo": "Deudor: C$ 23,950.50" }
      ]
    },
    {
      titulo: "Caso 2: Evaluación y registro contable de un litigio laboral o fiscal probable vs. un litigio posible (revelación en notas)",
      enunciado: "Al 31 diciembre 2025, 'Agroindustrial San Juan S.A.' enfrenta dos contingencias:\n\nLITIGIO A - LABORAL: Ex-empleado demanda por despido indirecto reclamando indemnización por antigüedad (Art. 45 CT) + daños morales por C$ 1,500,000. El abogado laboral externo emite dictamen: \"Probabilidad de perder el juicio estimada en 65-70%. Si pierde, la condena más probable sería indemnización Art. 45 calculada en C$ 800,000 (8 años servicio, tope 5 meses) + C$ 200,000 daños = C$ 1,000,000. Probabilidad de acuerdo transaccional por C$ 600,000: 20%.\"\n\nLITIGIO B - FISCAL (DGI): Fiscalización 2022-2023. DGI notifica reparo por C$ 2,400,000 (IR 30% + intereses + multa 10%) argumentando gastos no deducibles (provisiones, donaciones, gastos representación). La empresa presentó recurso de reconsideración. Asesor fiscal: \"Probabilidad de que DGI confirme reparo total: 35%. Probabilidad de reducción a C$ 800,000 por negociación: 40%. Probabilidad de anulación total: 25%.\"\n\nDetermine para cada litigio: (a) Clasificación contable (Provisión vs. Revelación en Notas); (b) Monto a reconocer/revelar; (c) Asientos contables 31 dic 2025; (d) Redacción de revelación en notas (Sección 8).",
      explicacion: "ANÁLISIS LITIGIO A (LABORAL):\n- Probabilidad estimada 65-70% > 50% -> PROBABLE (más probable que no).\n- Requisitos Sección 21 cumplidos: (1) Obligación presente legal (demanda interpuesta) por suceso pasado (despido); (2) Probable salida recursos (>50%); (3) Estimación fiable (dictamen abogado: desenlace más probable C$ 1,000,000).\n- MEDICIÓN: Obligación única -> DESENLACE MÁS PROBABLE = C$ 1,000,000 (indemnización C$ 800,000 + daños C$ 200,000). No se usa valor esperado porque es un solo litigio.\n- CLASIFICACIÓN: PROVISIÓN en Balance (Pasivo Corriente si se espera pago < 12 meses, No Corriente si > 12 meses). Asumimos Corriente.\n- ASIENTO: Debe 61311 Gasto Litigios Laborales / Haber 22211 Provisión Litigios C$ 1,000,000.\n- IMPUESTO DIFERIDO: Activo 30% x 1,000,000 = C$ 300,000 (provisión no deducible Art. 43 LCT).\n\nANÁLISIS LITIGIO B (FISCAL):\n- Probabilidad confirmación total 35% + negociación 40% = 75% de ALGÚN desembolso, PERO el monto es incierto y la probabilidad de CADA monto específico no supera 50% individualmente. La práctica NIC 37: Si el rango es amplio y no hay un desenlace único > 50%, se evalúa si hay obligación probable. Aquí: 35% (C$ 2.4M) + 40% (C$ 0.8M) = 75% probable ALGÚN pago. El monto más probable individual es C$ 800,000 (40%).\n- CONSERVADURISMO: Muchos contables NICARAGUA tratan reparos DGI en reconsideración como POSIBLES (no probables) mientras no haya resolución definitiva, REVELANDO en notas. Si la empresa considera PROBABLE un pago de al menos C$ 800,000 -> Provisión C$ 800,000.\n- DECISIÓN EJEMPLO: Trataremos como POSIBLE (revelación en notas) por prudencia y práctica local, ya que está en fase administrativa (reconsideración), no judicial firme.\n- REVELACIÓN NOTAS: Naturaleza, etapa (reconsideración), rango estimado C$ 0 - C$ 2,400,000, probabilidad 35% confirmación total.\n\nASIENTOS 31 DIC 2025:\nSolo Litigio A -> Provisión. Litigio B -> Solo revelación notas.",
      asiento: [
        { "cuenta": "61311 - Gasto por Litigios Laborales (Resultado)", "debe": 1000000.00, "haber": 0 },
        { "cuenta": "22211 - Provisión por Litigios Laborales (Pasivo Corriente)", "debe": 0, "haber": 1000000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% x 1,000,000)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 300000.00 },
        { "cuenta": "--- LITIGIO B: SOLO REVELACIÓN EN NOTAS (Sin asiento) ---", "debe": 0, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "61311 Gasto Litigio Laboral 2025", "debe": ["1,000,000.00"], "haber": [], "saldo": "Deudor: C$ 1,000,000.00" },
        { "cuenta": "22211 Provisión Litigio Laboral (31 dic 2025)", "debe": [], "haber": ["1,000,000.00"], "saldo": "Acreedor: C$ 1,000,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (Litigio A)", "debe": ["300,000.00"], "haber": [], "saldo": "Deudor: C$ 300,000.00" },
        { "cuenta": "--- REVELACIÓN NOTAS LITIGIO B (Fiscal) ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Naturaleza: Reparo DGI 2022-2023 por C$ 2,400,000", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Etapa: Recurso de Reconsideración pendiente resolución", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Rango estimado: C$ 0 - C$ 2,400,000", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Probabilidad confirmación total: 35% | Negociación C$ 800k: 40% | Anulación: 25%", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Clasificación: Pasivo Contingente POSIBLE (No provisión)", "debe": [], "haber": [], "saldo": "" }
      ]
    },
    {
      titulo: "Caso 3: Cálculo y provisión mensual/anual de la Indemnización por Antigüedad (Art. 45 Código del Trabajo de Nicaragua) para un trabajador con 4 años y 6 meses de servicio (aplicando la regla de 1 mes por los primeros 3 años y 20 días por el cuarto año y fracción proporcional)",
      enunciado: "La empresa 'Constructora del Pacífico S.A.' tiene un trabajador de planta (ingeniero de obra) con las siguientes características al 31 diciembre 2025:\n- Fecha ingreso: 1 julio 2021 (4 años 6 meses de servicio al 31 dic 2025).\n- Salario base mensual promedio últimos 6 meses (jul-dic 2025): C$ 35,000 (incluye parte proporcional aguinaldo y comisiones habituales).\n- La empresa aplica política de devengo mensual de la indemnización por antigüedad bajo NIIF PYMES Sección 28 (método crédito unitario proyectado simplificado: costo servicio actual = factor mensual x salario base).\n- Tasa de descuento para valor presente (bonos soberanos Nicaragua 5 años): 8% anual.\n- Rotación histórica personal técnico: 5% anual.\n- Incremento salarial esperado: 4% anual.\n\nCalcule: (a) Indemnización total proyectada al 31 dic 2025 según Art. 45 CT (tope 5 meses); (b) Costo de servicio actual mensual 2025 (factor aplicable año 4-5); (c) Provisión contable (pasivo) al 31 dic 2025 (valor presente de obligación); (d) Gasto 2025 en resultados (costo servicio + interés); (e) Asientos mensuales y anuales; (f) Activo por impuesto diferido 30% (provisión no deducible Art. 43 LCT).",
      explicacion: "(a) INDEMNIZACIÓN TOTAL PROYECTADA SEGÚN ART. 45 CT (Tope 5 meses):\n- Años 1-3 (jul 2021 - jun 2024): 3 años x 1 mes = 3.0000 meses salario.\n- Año 4 (jul 2024 - jun 2025): 1 año x 20 días = 20/30 = 0.6667 meses salario.\n- Fracción Año 5 (jul 2025 - dic 2025): 6 meses / 12 x 20 días = 10 días = 10/30 = 0.3333 meses salario.\n- TOTAL MESES SALARIO = 3.0000 + 0.6667 + 0.3333 = 4.0000 meses.\n- NO EXCEDE TOPE 5 MESES.\n- INDEMNIZACIÓN PROYECTADA = 4.0000 x C$ 35,000 = C$ 140,000.\n\n(b) COSTO DE SERVICIO ACTUAL MENSUAL 2025 (Año 4-5, factor 20 días/año = 1.6667 días/mes):\n- Factor mensual = 20 días / 360 días = 1/18 = 5.5556% del salario base.\n- Costo servicio actual mensual = 5.5556% x C$ 35,000 = C$ 1,944.44/mes.\n- Costo servicio actual anual 2025 = C$ 1,944.44 x 12 = C$ 23,333.33.\n\n(c) PROVISIÓN CONTABLE AL 31 DIC 2025 (Valor Presente Obligación - simplificado PYMES):\n- Obligación acumulada al 31 dic 2024 (3.5 años servicio = 3 años + 0.5 año año 4):\n  3 años x 1 mes + 0.5 año x 20 días = 3.0000 + 0.3333 = 3.3333 meses.\n  VP al 31 dic 2024 ≈ C$ 116,667 (simplificado: monto nominal por ser corto plazo).\n- Costo servicio actual 2025 = C$ 23,333.\n- Costo interés 2025 (8% x C$ 116,667) = C$ 9,333.\n- PASIVO AL 31 DIC 2025 = 116,667 + 23,333 + 9,333 = C$ 149,333 (≈ C$ 140,000 nominal + interés).\n  Redondeo práctico: C$ 140,000 (nominal) + C$ 9,333 (interés) = C$ 149,333.\n\n(d) GASTO 2025 EN RESULTADOS = Costo servicio actual C$ 23,333 + Costo interés C$ 9,333 = C$ 32,666.\n\n(e) ASIENTOS:\nMENSUAL (Ej. diciembre 2025): Debe 61311 Gasto Personal Indemniz. C$ 1,944.44 / Haber 22211 Provisión Indemn. C$ 1,944.44.\nANUAL INTERÉS: Debe 61311 Gasto Financiero Indemniz. C$ 9,333 / Haber 22211 Provisión Indemniz. C$ 9,333.\nIMPUESTO DIFERIDO: Debe 11811 Activo Imp. Diferido C$ 44,800 (30% x 149,333) / Haber 61111 Gasto IR Diferido C$ 44,800.\n\n(f) AL TERMINAR CONTRATO (ej. despido 2026): Se revierte provisión, se anula activo diferido, se paga C$ 140,000 (deducible fiscal Art. 43 LCT).",
      asiento: [
        { "cuenta": "61311 - Gasto Personal: Costo Servicio Actual Indemniz. (Dic 2025)", "debe": 1944.44, "haber": 0 },
        { "cuenta": "22211 - Provisión Indemnización por Antigüedad (Pasivo No Corriente)", "debe": 0, "haber": 1944.44 },
        { "cuenta": "61311 - Gasto Financiero: Interés sobre Provisión Indemniz. 2025", "debe": 9333.33, "haber": 0 },
        { "cuenta": "22211 - Provisión Indemnización por Antigüedad", "debe": 0, "haber": 9333.33 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% x 149,333)", "debe": 44800.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 44800.00 },
        { "cuenta": "--- AL PAGAR INDEMNIZACIÓN 2026 (Ej. despido) ---", "debe": 0, "haber": 0 },
        { "cuenta": "22211 - Provisión Indemnización (Reversión total)", "debe": 149333.33, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Reversión al pago)", "debe": 44800.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Reversión)", "debe": 0, "haber": 44800.00 },
        { "cuenta": "11131 - Bancos (Pago indemnización C$ 140,000)", "debe": 0, "haber": 140000.00 },
        { "cuenta": "61311 - Gasto Financiero / 61111 Gasto IR Diferido (Ajuste diferencia)", "debe": 0, "haber": 9333.33 }
      ],
      cuentasT: [
        { "cuenta": "22211 Provisión Indemnización (31 dic 2024)", "debe": [], "haber": ["116,667.00"], "saldo": "Acreedor: C$ 116,667.00" },
        { "cuenta": "61311 Costo Servicio Actual 2025", "debe": ["23,333.33"], "haber": [], "saldo": "Deudor: C$ 23,333.33" },
        { "cuenta": "61311 Costo Interés 2025", "debe": ["9,333.33"], "haber": [], "saldo": "Deudor: C$ 9,333.33" },
        { "cuenta": "22211 Provisión Indemnización (31 dic 2025)", "debe": [], "haber": ["149,333.66"], "saldo": "Acreedor: C$ 149,333.66" },
        { "cuenta": "11811 Activo Imp. Diferido (31 dic 2025)", "debe": ["44,800.10"], "haber": [], "saldo": "Deudor: C$ 44,800.10" },
        { "cuenta": "--- AL PAGO 2026 ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "22211 Provisión (Reversión)", "debe": ["149,333.66"], "haber": [], "saldo": "C$ 0.00" },
        { "cuenta": "11811 Activo Imp. Diferido (Reversión)", "debe": [], "haber": ["44,800.10"], "saldo": "C$ 0.00" },
        { "cuenta": "11131 Bancos (Pago C$ 140,000)", "debe": [], "haber": ["140,000.00"], "saldo": "Salida efectivo" }
      ]
    },
    {
      titulo: "Caso 4: Uso y reversión de una provisión constituida al resolverse el litigio por un monto menor al estimado",
      enunciado: "Continuación del Caso 2 (Litigio A). Al 31 diciembre 2025, 'Agroindustrial San Juan S.A.' constituyó provisión de C$ 1,000,000 por litigio laboral probable (desenlace más probable C$ 1,000,000). Activo por impuesto diferido asociado: C$ 300,000 (30%).\n\nEn marzo 2026, se celebra audiencia de conciliación y las partes acuerdan un acuerdo transaccional definitivo: la empresa paga C$ 650,000 al ex-empleado a cambio de renuncia total a cualquier reclamo adicional. El acuerdo es homologado por el juez laboral. El pago se realiza el 15 marzo 2026.\n\nDetermine: (a) Reversión de la provisión excedente (C$ 1,000,000 - C$ 650,000 = C$ 350,000) como INGRESO en resultados 2026; (b) Anulación proporcional del activo por impuesto diferido; (c) Asientos contables marzo 2026; (d) Efecto en conciliación fiscal 2026 (gasto deducible real C$ 650,000 vs. provisión no deducible 2025).",
      explicacion: "ANÁLISIS DE REVERSIÓN (Sección 21 / NIC 37 - Cambio en estimación contable):\n- La provisión original C$ 1,000,000 reflejaba la mejor estimación al 31 dic 2025.\n- El acuerdo transaccional de C$ 650,000 es NUEVA INFORMACIÓN (hecho posterior al cierre que confirma el monto real).\n- Diferencia = C$ 350,000 (provisión excesiva).\n- TRATAMIENTO: La reversión del exceso se reconoce como INGRESO en el período en que se produce el cambio (2026), en la misma partida donde se reconoció el gasto original (61311 Gasto Litigios Laborales) o en Otros Ingresos (41211). Práctica recomendada: MISMA CUENTA (61311) para compensar y mostrar neto.\n- IMPUESTO DIFERIDO: El activo por impuesto diferido C$ 300,000 se anula PROPORCIONALMENTE a la reversión: 300,000 x (350,000 / 1,000,000) = C$ 105,000. La porción restante C$ 195,000 corresponde al pago real C$ 650,000.\n- FISCAL 2026: El pago C$ 650,000 SÍ ES DEDUCIBLE (hecho generador: pago efectivo por terminación contrato). La provisión 2025 NO fue deducible. En conciliación fiscal 2026: Gasto contable neto 2026 = -C$ 350,000 (ingreso por reversión) + C$ 650,000 (pago real contabilizado contra provisión) = C$ 300,000 gasto neto? No: El asiento de pago en 2026 es contra provisión (no gasto). El gasto 2026 es solo la reversión del exceso (INGRESO C$ 350,000). El pago C$ 650,000 reduce la provisión. Para fines fiscales 2026: Deducción = C$ 650,000 (pago real). La reversión contable C$ 350,000 es ingreso no computable (ya se pagó IR diferido 2025 via activo diferido).",
      asiento: [
        { "cuenta": "22211 - Provisión Litigios Laborales (Reversión exceso C$ 350,000)", "debe": 350000.00, "haber": 0 },
        { "cuenta": "61311 - Gasto Litigios Laborales (Ingreso por reversión / Reducción gasto)", "debe": 0, "haber": 350000.00 },
        { "cuenta": "22211 - Provisión Litigios Laborales (Pago real C$ 650,000)", "debe": 650000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago acuerdo transaccional)", "debe": 0, "haber": 650000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Anulación proporcional 350k/1M x 300k)", "debe": 0, "haber": 105000.00 },
        { "cuenta": "61111 - Gasto IR Diferido (Gasto por anulación activo diferido)", "debe": 105000.00, "haber": 0 },
        { "cuenta": "--- CONCILIACIÓN FISCAL 2026 ---", "debe": 0, "haber": 0 },
        { "cuenta": "Gasto contable 2026 (Reversión neta): Ingreso C$ 350,000 (no computable)", "debe": 0, "haber": 0 },
        { "cuenta": "Deducción fiscal 2026: Pago real C$ 650,000 (Art. 43 LCT - hecho generador pago)", "debe": 0, "haber": 0 },
        { "cuenta": "Activo Imp. Diferido remanente 31 dic 2026: C$ 195,000 (30% x 650,000) -> Se anula al deducir fiscalmente", "debe": 0, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "22211 Provisión Litigio (31 dic 2025)", "debe": [], "haber": ["1,000,000.00"], "saldo": "Acreedor: C$ 1,000,000.00" },
        { "cuenta": "22211 Provisión Litigio (Mar 2026 tras reversión y pago)", "debe": ["1,000,000.00"], "haber": [], "saldo": "C$ 0.00 (Totalmente aplicada)" },
        { "cuenta": "61311 Gasto Litigio 2026 (Neto)", "debe": [], "haber": ["350,000.00"], "saldo": "Acreedor: Ingreso C$ 350,000 (Reversión exceso)" },
        { "cuenta": "11131 Bancos (Pago Mar 2026)", "debe": [], "haber": ["650,000.00"], "saldo": "Salida: C$ 650,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (31 dic 2025)", "debe": ["300,000.00"], "haber": [], "saldo": "Deudor: C$ 300,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (Mar 2026)", "debe": ["105,000.00"], "haber": ["105,000.00"], "saldo": "Deudor: C$ 195,000.00 (Remanente)" },
        { "cuenta": "61111 Gasto IR Diferido 2026", "debe": ["105,000.00"], "haber": [], "saldo": "Deudor: C$ 105,000.00 (Anulación parcial activo diferido)" }
      ]
    },
    {
      titulo: "Caso 5: Reconocimiento de un contrato oneroso de arrendamiento o suministro",
      enunciado: "La empresa 'Textiles del Norte S.A.' firmó el 1 enero 2023 un contrato de arrendamiento OPERATIVO de una nave industrial en Managua por 5 años (ene 2023 - dic 2027). Canon mensual fijo: C$ 180,000 + IVA 15%. Pago anticipado 3 meses al inicio (ya consumidos).\n\nAl 31 diciembre 2025 (quedan 2 años: 2026-2027), la empresa ha sufrido una caída estructural de pedidos y decide CESAR OPERACIONES en esa nave. El contrato NO tiene cláusula de terminación anticipada sin penalidad. La penalidad por incumplimiento total (2 años restantes) equivale a 12 meses de canon = C$ 2,160,000.\n\nLa gerencia evalúa dos alternativas:\nA) SUBARRIENDO: Mejor oferta subarriendo = C$ 90,000/mes (50% del canon). Costos gestión subarriendo = C$ 50,000 (comisión corredor + legales).\nB) INCUMPLIMIENTO + PENALIDAD: Pagar penalidad C$ 2,160,000 y devolver llaves.\n\nDetermine: (a) Costos inevitables de cada alternativa; (b) Si el contrato es ONEROSO (costos inevitables > beneficios económicos); (c) Monto de la provisión por contrato oneroso al 31 dic 2025 (valor presente si significativo); (d) Asiento de reconocimiento; (e) Revelación en notas; (f) Gasto 2026-2027 vs. provisión.",
      explicacion: "ANÁLISIS CONTRATO ONEROSO (Sección 21.13 NIIF PYMES / NIC 37.66):\nUn contrato es oneroso cuando los COSTOS INEVITABLES de cumplirlo > BENEFICIOS ECONÓMICOS esperados.\nCostos inevitables = MENOR entre: (a) Costos de cumplir; (b) Penalidad por incumplimiento.\n\nALTERNATIVA A - SUBARRIENDO (Cumplir contrato mitigando pérdida):\n- Canon a pagar 24 meses (2026-2027): 24 x C$ 180,000 = C$ 4,320,000.\n- Ingresos subarriendo 24 meses: 24 x C$ 90,000 = C$ 2,160,000.\n- Costos gestión subarriendo: C$ 50,000.\n- COSTO NETO CUMPLIR (A) = 4,320,000 - 2,160,000 + 50,000 = C$ 2,210,000.\n\nALTERNATIVA B - INCUMPLIMIENTO (Penalidad):\n- Penalidad contrato: C$ 2,160,000.\n- COSTO INCUMPLIR (B) = C$ 2,160,000.\n\nCOSTOS INEVITABLES = MENOR (A = C$ 2,210,000 ; B = C$ 2,160,000) = C$ 2,160,000 (Incumplimiento + penalidad).\n\nBENEFICIOS ECONÓMICOS ESPERADOS = C$ 0 (la empresa cesa operaciones, no usa la nave, no genera ingresos directos del contrato).\n\nCONCLUSIÓN: Costos inevitables C$ 2,160,000 > Beneficios C$ 0 -> CONTRATO ONEROSO.\nPROVISIÓN = Costos inevitables = C$ 2,160,000.\n\nDESCUENTO A VALOR PRESENTE (Plazo 2 años, monto material, tasa 8%):\nVP = 2,160,000 / (1.08)^1.5 (promedio 1.5 años) ≈ C$ 1,920,000.\nPráctica simplificada PYMES: Si efecto no muy significativo, usar nominal C$ 2,160,000. Usaremos VP C$ 1,920,000.\n\nASIENTO 31 DIC 2025:\nDebe: 61111 Gasto Contrato Oneroso (Costo de Ventas / Admin) C$ 1,920,000\nHaber: 22211 Provisión Contrato Oneroso C$ 1,920,000\nActivo Imp. Diferido 30% x 1,920,000 = C$ 576,000.\n\n2026: Pago penalidad C$ 2,160,000 (o canon neto si subarrienda). Reversión provisión. Gasto financiero por paso tiempo (interés implícito) = 1,920,000 x 8% = C$ 153,600/año.",
      asiento: [
        { "cuenta": "61111 - Gasto por Contrato Oneroso (Resultado)", "debe": 1920000.00, "haber": 0 },
        { "cuenta": "22211 - Provisión por Contrato Oneroso (Pasivo No Corriente)", "debe": 0, "haber": 1920000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% x 1,920,000)", "debe": 576000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 576000.00 },
        { "cuenta": "--- 2026: GASTO FINANCIERO POR PASO DEL TIEMPO (Interés implícito 8%) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61311 - Gasto Financiero Provisión Contrato Oneroso", "debe": 153600.00, "haber": 0 },
        { "cuenta": "22211 - Provisión Contrato Oneroso (Aumento por interés)", "debe": 0, "haber": 153600.00 },
        { "cuenta": "--- 2026: PAGO PENALIDAD / CANON NETO (Ej. pago penalidad) ---", "debe": 0, "haber": 0 },
        { "cuenta": "22211 - Provisión Contrato Oneroso (Reversión total)", "debe": 2073600.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago penalidad C$ 2,160,000)", "debe": 0, "haber": 2160000.00 },
        { "cuenta": "11811 - Activo Imp. Diferido (Reversión total)", "debe": 0, "haber": 576000.00 },
        { "cuenta": "61111 - Gasto IR Diferido (Gasto)", "debe": 576000.00, "haber": 0 },
        { "cuenta": "61311 - Gasto Financiero (Ajuste diferencia 2,160,000 - 2,073,600)", "debe": 86400.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "61111 Gasto Contrato Oneroso 2025", "debe": ["1,920,000.00"], "haber": [], "saldo": "Deudor: C$ 1,920,000.00" },
        { "cuenta": "22211 Provisión Contrato Oneroso (31 dic 2025)", "debe": [], "haber": ["1,920,000.00"], "saldo": "Acreedor: C$ 1,920,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (31 dic 2025)", "debe": ["576,000.00"], "haber": [], "saldo": "Deudor: C$ 576,000.00" },
        { "cuenta": "22211 Provisión (31 dic 2026 tras interés)", "debe": [], "haber": ["2,073,600.00"], "saldo": "Acreedor: C$ 2,073,600.00" },
        { "cuenta": "61311 Gasto Financiero Interés 2026", "debe": ["153,600.00"], "haber": [], "saldo": "Deudor: C$ 153,600.00" },
        { "cuenta": "22211 Provisión (Tras pago penalidad 2026)", "debe": ["2,073,600.00"], "haber": [], "saldo": "C$ 0.00 (Aplicada + diferencia gasto financiero)" },
        { "cuenta": "11131 Bancos (Pago penalidad)", "debe": [], "haber": ["2,160,000.00"], "saldo": "Salida: C$ 2,160,000.00" },
        { "cuenta": "11811 Activo Imp. Diferido (Reversión)", "debe": [], "haber": ["576,000.00"], "saldo": "C$ 0.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u5-q1",
      pregunta: "Según la Sección 21 NIIF PYMES / NIC 37, ¿cuál es la característica DEFINITORIA de una PROVISIÓN que la diferencia de cuentas por pagar comerciales y pasivos acumulados?",
      opciones: [
        "Es un pasivo con vencimiento mayor a 1 año",
        "Existe INCERTIDUMBRE acerca de su CUANTÍA o VENCIMIENTO (o ambos)",
        "Solo surge de obligaciones legales formales (contratos, leyes)",
        "Se mide siempre al valor presente descontado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.3 / NIC 37.10: Una provisión es un pasivo en el que existe INCERTIDUMBRE acerca de su cuantía o vencimiento. Cuentas por pagar y pasivos acumulados tienen certeza razonable en monto y fecha."
    },
    {
      id: "av-cont-u5-q2",
      pregunta: "¿Cuáles son los TRES requisitos OBLIGATORIOS y SIMULTÁNEOS para reconocer una provisión en el Balance General según Sección 21 / NIC 37?",
      opciones: [
        "Obligación legal, Probabilidad > 50%, Estimación fiable",
        "Obligación presente (legal/constructiva) por suceso pasado, Probable salida recursos (>50%), Estimación fiable del importe",
        "Suceso pasado, Probabilidad > 80%, Valor presente calculado",
        "Contrato firmado, Abogado confirma, Monto exacto conocido"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.14 / NIC 37.14: Los 3 criterios son: (1) Obligación presente (legal o constructiva) como resultado de un suceso pasado; (2) Probable (más probable que no, >50%) que la entidad deba desembolsar recursos; (3) Se pueda hacer una estimación fiable del importe. Los tres DEBEN cumplirse."
    },
    {
      id: "av-cont-u5-q3",
      pregunta: "En Nicaragua, bajo Ley 822 Art. 43, ¿cuál es el tratamiento fiscal de la DOTACIÓN contable a una provisión (gasto contable del período)?",
      opciones: [
        "100% deducible en el IR del período",
        "NO ES DEDUCIBLE (gasto no deducible Art. 43 LCT). Solo deducible cuando se produce el HECHO GENERADOR y se PAGA el gasto real",
        "Deducible al 50%",
        "Se deduce al año siguiente automáticamente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ley 822 Art. 43: Las provisiones de todo tipo son gastos NO deducibles. La deducción fiscal ocurre SOLO cuando se paga/incurre el gasto real (pago indemnización, sentencia judicial, reparación garantía). La provisión contable genera diferencia temporaria deducible -> Activo por Impuesto Diferido 30% (Sección 29)."
    },
    {
      id: "av-cont-u5-q4",
      pregunta: "Para una población de obligaciones similares (ej. 10,000 productos vendidos con garantía), ¿qué método de medición exige la Sección 21 / NIC 37?",
      opciones: [
        "Desenlace más probable (monto único)",
        "Valor esperado (suma de probabilidad x monto por cada resultado posible)",
        "Monto máximo posible",
        "Promedio simple de costos históricos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.19 / NIC 37.39: Para una población de obligaciones, se usa el VALOR ESPERADO = Σ (Probabilidad_i x Monto_i). Para una obligación única (ej. un litigio), se usa el DESENLACE MÁS PROBABLE."
    },
    {
      id: "av-cont-u5-q5",
      pregunta: "Un litigio fiscal con la DGI está en fase de recurso de reconsideración. El asesor fiscal estima 35% probabilidad de confirmación total (C$ 2.4M), 40% negociación (C$ 0.8M), 25% anulación. Según Sección 21 / NIC 37, ¿cómo se contabiliza?",
      opciones: [
        "Provisión C$ 2.4M (monto máximo)",
        "Provisión C$ 0.8M (monto más probable individual)",
        "NO hay provisión; se REVELA EN NOTAS como pasivo contingente POSIBLE (probabilidad de cada monto específico ≤ 50%)",
        "Provisión C$ 1.2M (valor esperado ponderado)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Práctica NIC 37 en Nicaragua: Reparos DGI en fase administrativa (reconsideración) suelen tratarse como POSIBLES, no probables, porque no hay resolución definitiva. Aunque la probabilidad agregada de algún pago sea >50%, ningún desenlace individual supera 50%. Se revela en notas: naturaleza, etapa, rango estimado, probabilidades."
    },
    {
      id: "av-cont-u5-q6",
      pregunta: "¿Cuál es el tratamiento contable de un ACTIVO CONTINGENTE según Sección 21 / NIC 37?",
      opciones: [
        "Se reconoce en balance cuando es probable (>50%)",
        "NUNCA se reconoce hasta que la entrada de beneficios sea PRÁCTICAMENTE CIERTA (~100%). Si es probable, solo se revela en notas",
        "Se reconoce al valor esperado",
        "Se reconoce como ingreso diferido"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.31 / NIC 37.31-33: Conservadurismo asimétrico. Activo contingente: NUNCA se reconoce hasta virtualmente cierto. Si probable (>50%): solo revelación en notas. Si posible/remota: nada."
    },
    {
      id: "av-cont-u5-q7",
      pregunta: "Según el Art. 45 del Código del Trabajo de Nicaragua, ¿cómo se calcula la Indemnización por Antigüedad para un trabajador con 4 años y 6 meses de servicio?",
      opciones: [
        "4.5 meses de salario (1 mes por cada año)",
        "3 meses (años 1-3) + 20 días (año 4) + 10 días (fracción 6 meses año 5) = 4 meses salario equivalente",
        "5 meses de salario (tope máximo automático)",
        "4 años x 1 mes + 0.5 años x 1 mes = 4.5 meses"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 45 CT: Primeros 3 años = 1 mes por año (3 meses). Año 4 en adelante = 20 días por año (0.6667 mes). Fracción 6 meses = 10 días (0.3333 mes). Total = 3 + 0.6667 + 0.3333 = 4.0000 meses salario. Tope máximo = 5 meses."
    },
    {
      id: "av-cont-u5-q8",
      pregunta: "Bajo NIIF PYMES Sección 28 / NIC 19, ¿cómo se contabiliza el DEVENGO de la indemnización por antigüedad mientras el trabajador presta servicios?",
      opciones: [
        "Solo cuando se despide al trabajador",
        "Mensualmente: Costo servicio actual (factor mensual x salario base) + Costo interés (tasa descuento x pasivo inicio). Se reconoce PROVISIÓN (pasivo) y GASTO en resultados",
        "Una sola vez al final de cada año por el total acumulado",
        "Como gasto solo si el trabajador tiene > 10 años"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 28 / NIC 19: Beneficio definido por terminación. Se devenga mensualmente: Costo servicio actual (factor Art. 45: 8.3333% años 1-3, 5.5556% año 4+) + Costo interés (tasa descuento x obligación inicio). Pasivo = Valor presente obligación. Gasto = Costo servicio + Interés. Revaluaciones actuariales -> ORI o Resultados."
    },
    {
      id: "av-cont-u5-q9",
      pregunta: "Una empresa constituye provisión de C$ 500,000 por litigio probable al 31 dic 2025. En marzo 2026 se acuerda transacción por C$ 300,000. ¿Cómo se contabiliza la diferencia de C$ 200,000 en 2026?",
      opciones: [
        "Como gasto extraordinario",
        "Como INGRESO en resultados 2026 (reversión de provisión exceso), en la misma cuenta del gasto original",
        "Como ajuste a resultados acumulados (retroactivo)",
        "No se registra; la provisión se mantiene"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21 / NIC 37: Cambio en estimación contable (nueva información). La reversión del exceso (C$ 200,000) se reconoce como INGRESO en el período del cambio (2026), preferiblemente en la misma cuenta donde se reconoció el gasto original (ej. 61311 Gasto Litigios) para mostrar el efecto neto."
    },
    {
      id: "av-cont-u5-q10",
      pregunta: "¿Cuándo un contrato de arrendamiento operativo se considera ONEROSO según Sección 21.13 / NIC 37.66?",
      opciones: [
        "Cuando el canon mensual aumenta por inflación",
        "Cuando los COSTOS INEVITABLES de cumplirlo (MENOR entre costos cumplir vs. penalidad incumplimiento) EXCEDEN los BENEFICIOS ECONÓMICOS esperados",
        "Cuando la empresa decide no usar el inmueble",
        "Cuando el arrendador sube el canon unilateralmente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.13 / NIC 37.66: Contrato oneroso = Costos inevitables > Beneficios económicos. Costos inevitables = MENOR (Costos cumplir contrato ; Penalidad/indemnización por incumplimiento). Si la empresa cesa operaciones y no obtiene beneficios del inmueble, pero debe pagar canon o penalidad, hay contrato oneroso."
    },
    {
      id: "av-cont-u5-q11",
      pregunta: "En un contrato oneroso, la provisión se mide al VALOR PRESENTE de los costos inevitables cuando:",
      opciones: [
        "Siempre, por mandato legal",
        "Cuando el efecto del valor del dinero en el tiempo es SIGNIFICATIVO (plazo > 1 año y monto material), usando tasa PRE-IMPUESTOS",
        "Solo si el contrato es en dólares",
        "Nunca; siempre al valor nominal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 21.20 / NIC 37.45: Cuando el efecto financiero es significativo (plazo prolongado, monto material), la provisión se mide al VP de los desembolsos esperados, descontados a una tasa PRE-IMPUESTOS que refleje el valor del dinero en el tiempo y riesgos específicos. El aumento por paso del tiempo = gasto financiero."
    },
    {
      id: "av-cont-u5-q12",
      pregunta: "¿Qué revelación es OBLIGATORIA en Notas (Sección 8) para cada clase de provisión al cierre del ejercicio?",
      opciones: [
        "Solo el monto final",
        "Importe inicial, dotaciones del período, usos (pagos), reversiones, importe final, naturaleza/razón, incertidumbres principales, reembolsos esperados (activo separado)",
        "El nombre del abogado que emitió dictamen",
        "La cuenta contable usada"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 8 NIIF PYMES / NIC 37.84-85: Revelación obligatoria por clase de provisión: saldo inicial, dotaciones, usos, reversiones no usadas, saldo final, naturaleza de la obligación, incertidumbres principales (plazo, monto), reembolsos esperados (reconocer activo separado si virtualmente ciertos)."
    }
  ]
};