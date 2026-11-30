// src/data/materias/carrera/auditoria/unidad5.js
// Nivel Carrera - Tipos de Auditoría, Papeles de Trabajo (NIA 230) y Dictámenes de Opinión (NIA 700 / 705)

export const unidad5 = {
  id: "carr-aud-u5",
  numero: 5,
  titulo: "Tipos de Auditoría, Papeles de Trabajo (NIA 230) y Dictámenes de Opinión (NIA 700 / 705)",
  subtitulo: "Clasificación de auditorías, legajos permanente y corriente, índices y marcas estándar (NIA 230), matriz de materialidad/generalización y modelos de dictamen (NIA 700, 705 y 706)",
  tiempoLectura: "55 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "SECCIÓN A: CLASIFICACIÓN DE LAS AUDITORÍAS (CONCEPTO, CUÁNDO SE USA Y PRODUCTO FINAL)\n\nEn la práctica profesional del Contador Público Autorizado (CPA) en Nicaragua, el alcance, las normas aplicables y el producto entregable varían según el tipo de encargo:\n\n1. Auditoría Financiera (NIA):\n• Concepto: Examen independiente de los estados financieros históricos preparados conforme a NIIF (Plenas o para PYMES), con el fin de expresar una opinión sobre si presentan razonablemente, en todos los aspectos materiales, la situación financiera y los resultados.\n• Cuándo se usa: Al cierre anual de empresas comerciales, industriales, bancos (SIBOIF) o entidades que requieren crédito bancario, licitaciones o rendición de cuentas a socios.\n• Producto final: Dictamen / Informe del Auditor Independiente (NIA 700/705) acompañado de los estados financieros auditados y Carta a la Gerencia.\n\n2. Auditoría Operativa / Administrativa:\n• Concepto: Evaluación sistemática de los procesos internos, estructura organizacional y controles operativos bajo el enfoque de las 3E: Eficiencia, Eficacia y Economía.\n• Cuándo se usa: Cuando la administración detecta cuellos de botella, desperdicio de recursos, baja productividad o fallas en la cadena de suministros y ventas.\n• Producto final: Informe de Hallazgos Operativos y Recomendaciones de Mejora.\n\n3. Auditoría Especial (Cumplimiento, Ingresos y Egresos, Forense):\n• Concepto: Revisión focalizada en un rubro específico, contrato, proyecto de inversión, liquidación de caja/ingresos o investigación de indicios de fraude y lavado de activos.\n• Cuándo se usa: Ante denuncias internas, disputas entre socios, exigencias de donantes/bancos (ej. liquidación de fondos de proyecto) o requerimientos judiciales/UAF.\n• Producto final: Informe Especial con Hallazgos Específicos, cuantificación del perjuicio y determinación de presuntas responsabilidades.\n\n4. Auditoría Fiscal / Tributaria:\n• Concepto: Verificación preventiva o de defensa sobre el cumplimiento de obligaciones formales y materiales ante la Dirección General de Ingresos (DGI - Ley 822 y Código Tributario Ley 562) y Alcaldías (IMI).\n• Cuándo se usa: Previo al cierre fiscal anual, antes de una fiscalización de la DGI o para atender actas de reparo y recursos administrativos.\n• Producto final: Informe de Contingencias y Cumplimiento Tributario (riesgos de multas, recargos y gastos no deducibles).\n\n5. Auditoría Gubernamental (NAGUN / CGR):\n• Concepto: Examen objetivo de la captación, administración y ejecución de recursos públicos en instituciones del Estado, municipalidades y entes autónomos bajo las Normas de Auditoría Gubernamental de Nicaragua (NAGUN) y Ley 681.\n• Cuándo se usa: Por mandato constitucional/legal de la Contraloría General de la República (CGR) o Unidades de Auditoría Interna (UAI) del sector público.\n• Producto final: Informe de Auditoría Gubernamental y, de haber hallazgos, Determinación de Responsabilidades (Administrativa, Civil o Presunción Penal)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Diferencia clave en Nicaragua: Auditoría Financiera vs. Fiscal y Gubernamental",
      contenido: "La Auditoría Financiera (NIA) opina sobre la razonabilidad de los estados financieros bajo NIIF; la Auditoría Fiscal verifica la base imponible y retenciones ante la DGI (Ley 822 / Ley 562); y la Auditoría Gubernamental (NAGUN/CGR) fiscaliza la legalidad presupuestaria (Ley 550) y el uso de fondos públicos."
    },
    {
      tipo: "parrafo",
      contenido: "SECCIÓN B: PAPELES DE TRABAJO, ÍNDICES Y MARCAS DE AUDITORÍA (NIA 230)\n\nDe acuerdo con la NIA 230 (Documentación de Auditoría), los papeles de trabajo constituyen el registro oportuno y suficiente de los procedimientos ejecutados, la evidencia obtenida y las conclusiones alcanzadas por el auditor.\n\n1. Archivo / Legajo Permanente vs. Archivo / Legajo Corriente:\n• Legajo Permanente: Contiene documentación de interés continuo válida para varios ejercicios: escritura de constitución y reformas, estatutos, RUC/NIT, organigrama, manuales contables y de control interno, contratos de arrendamiento/préstamos a largo plazo y actas de junta directiva.\n• Legajo Corriente: Reúne las cédulas y evidencia del ejercicio auditado en curso: memorando de planeación, matriz de riesgos, balanza de comprobación, confirmaciones bancarias/clientes, cédulas sumarias, analíticas y hojas de ajustes.\n\n2. Jerarquía de Cédulas de Auditoría:\n• Hoja de Trabajo / Balanza de Comprobación: Resume todas las cuentas de activo, pasivo, patrimonio, ingresos y gastos, mostrando saldos según libros, ajustes/reclasificaciones y saldos auditados.\n• Cédulas Sumarias: Desglosan un rubro principal del balance o estado de resultados (ej. Cédula A de Efectivo y Equivalentes, integrando Caja General, Caja Chica y Bancos).\n• Cédulas Analíticas y Sub-analíticas: Detallan partidas específicas de una sumaria (ej. A-2 Conciliación Bancaria BAC C$, B-1 Antigüedad de Saldos de Clientes).\n• Cédulas de Ajustes y Reclasificaciones: Concentran los asientos propuestos por el auditor para corregir errores contables (ajustes) o mejorar la presentación sin alterar la utilidad (reclasificaciones)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Tabla de Índices Estándar de Auditoría (Sistema Alfanumérico):\n• A   → Efectivo y Equivalentes (Caja General, Caja Chica, Bancos C$ y US$)\n• B   → Cuentas y Documentos por Cobrar (Clientes Nacionales, Deterioro de Cartera)\n• C   → Inventarios (Mercaderías, Materia Prima, Producto Terminado, VNR)\n• D   → Gastos Pagados por Anticipado y Otros Activos Corrientes (Seguros, Crédito Fiscal IVA)\n• U   → Propiedad, Planta y Equipo (Terrenos, Edificios, Maquinaria, Depreciación Acumulada)\n• AA  → Proveedores y Cuentas por Pagar a Corto Plazo (Proveedores, Retenciones por Enterar)\n• BB  → Préstamos y Obligaciones Bancarias (Corto y Largo Plazo)\n• CC  → Patrimonio (Capital Social, Reserva Legal, Utilidades Acumuladas)\n• PG  → Estado de Resultados (Ingresos por Ventas, Costo de Ventas, Gastos Operativos e IR)\n\n4. Tabla de Marcas de Auditoría Estándar (Ticks):\n• Σ   → Suma vertical y horizontal verificada sin error aritmético.\n• ✓   → Cotejado contra documento fuente original (factura timbrada DGI, póliza DUCA-D, contrato).\n• ©   → Saldo confirmado directamente con tercero mediante circularización (banco, cliente, abogado).\n• R   → Cálculo matemático recalculado independientemente por el auditor (depreciación, intereses, IR).\n• Ø   → Inspección física realizada (arqueo de caja, conteo físico de inventario o activo fijo).\n• P/A → Partida con diferencia propuesta para asiento de ajuste o reclasificación."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Regla de Oro de la NIA 230 (Auditor Experimentado)",
      contenido: "Todo papel de trabajo debe incluir encabezado (entidad, período, nombre de cédula), índice en esquina superior derecha, iniciales y fecha de quien preparó y revisó, fuente de los datos, marcas explicadas al pie y conclusión explícita."
    },
    {
      tipo: "parrafo",
      contenido: "SECCIÓN C: TIPOS DE OPINIÓN E INFORMES DE AUDITORÍA (NIA 700, 705 Y 706)\n\nEl auditor determina el tipo de opinión evaluando dos dimensiones críticas: (1) si existe una incorrección material o una imposibilidad de obtener evidencia (limitación al alcance), y (2) si su efecto es Material pero No Generalizado, o Material y Generalizado (pervasivo) sobre el conjunto de los estados financieros.\n\nMATRIZ DE DECISIÓN DE OPINIÓN (NIA 700 / 705):\n1. Opinión No Modificada (Limpia o Favorable — NIA 700):\n   • Criterio: Los estados financieros están libres de incorrecciones materiales y se obtuvo evidencia suficiente y adecuada.\n   • Efecto: Los EEFF presentan razonablemente, en todos los aspectos materiales, la situación financiera bajo NIIF.\n\n2. Opinión con Salvedades (Modificada — NIA 705):\n   • Criterio: (a) Incorrecciones individuales o agregadas que son MATERIALES pero NO GENERALIZADAS (afectan una o pocas cuentas específicas sin invalidar todo el balance); o (b) Imposibilidad de obtener evidencia suficiente y adecuada cuyo posible efecto es MATERIAL pero NO GENERALIZADO.\n   • Frase clave: 'Excepto por los efectos (o posibles efectos) del asunto descrito en la sección Fundamento de la opinión con salvedades...'\n\n3. Opinión Desfavorable / Adversa (Modificada — NIA 705):\n   • Criterio: Incorrecciones que son MATERIALES Y GENERALIZADAS (distorsionan múltiples rubros o elementos esenciales de los estados financieros, volviéndolos engañosos en su conjunto).\n   • Frase clave: 'Debido a la significatividad del asunto descrito... los estados financieros adjuntos NO presentan razonablemente...'\n\n4. Denegación / Abstención de Opinión (Modificada — NIA 705):\n   • Criterio: Imposibilidad de obtener evidencia suficiente y adecuada (limitación severa al alcance) cuyos posibles efectos son MATERIALES Y GENERALIZADOS, impidiendo al auditor formarse una opinión.\n   • Frase clave: 'Debido a la significatividad de los asuntos descritos... NO expresamos una opinión sobre los estados financieros adjuntos.'\n\n5. Párrafo de Énfasis y Párrafo de Otras Cuestiones (NIA 706):\n   • Párrafo de Énfasis: NO modifica la opinión. Llama la atención del usuario sobre una cuestión ya revelada adecuadamente en las notas a los EEFF que es fundamental para su comprensión (ej. litigio fiscal importante o incertidumbre significativa sobre negocio en marcha).\n   • Párrafo de Otras Cuestiones: NO modifica la opinión. Comunica un asunto distinto a los revelados en los EEFF que es relevante para entender la auditoría o el informe (ej. auditoría previa realizada por otro auditor)."
    },
    {
      tipo: "callout",
      estilo: "advertencia",
      titulo: "Prohibición de Sustituir Opinión Modificada por Párrafo de Énfasis",
      contenido: "Bajo la NIA 706, un Párrafo de Énfasis nunca sustituye a una opinión con salvedades, desfavorable o abstención cuando la NIA 705 exige modificar la opinión. Si el asunto no está revelado o contiene error material, debe modificarse la opinión."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Modelo de Dictamen Limpio (NIA 700) + Cédula Sumaria de Efectivo (Índice A)",
      enunciado: "Empresa Comercial Pinolera, S.A. presenta sus estados financieros al 31 de diciembre de 2024 conforme a NIIF para las PYMES. En la revisión del rubro Efectivo (Índice A), la Cédula Sumaria muestra: Caja General C$ 45,000.00 (arqueada sin diferencia), Banco BAC C$ 1,250,000.00 (conciliación con una comisión bancaria no registrada de C$ 3,500.00, inmaterial frente a la materialidad de C$ 250,000.00, ajustada por la administración) y Banco LAFISE US$ 10,000.00 al TC oficial BCN C$ 36.6243 = C$ 366,243.00. Redactar las cláusulas esenciales del Dictamen Limpio (NIA 700), la Cédula Sumaria Índice A y el ajuste menor de comisión bancaria.",
      explicacion: "1. CÉDULA SUMARIA DE EFECTIVO Y EQUIVALENTES (ÍNDICE A — AL 31/12/2024):\n• A-1 Caja General: Saldo Libros C$ 45,000.00 | Ajustes C$ 0.00 | Saldo Auditado C$ 45,000.00 [Ø, ✓]\n• A-2 Banco BAC C$: Saldo Libros C$ 1,253,500.00 | Ajuste P/A (-C$ 3,500.00) | Saldo Auditado C$ 1,250,000.00 [©, R, P/A]\n• A-3 Banco LAFISE US$ (US$ 10,000.00 × 36.6243): Saldo Libros C$ 366,243.00 | Ajustes C$ 0.00 | Saldo Auditado C$ 366,243.00 [©, R]\n• TOTAL ÍNDICE A: Libros C$ 1,664,743.00 | Ajuste -C$ 3,500.00 | Auditado C$ 1,661,243.00 [Σ]\n(Marcas: Ø = Arqueo físico; © = Confirmación bancaria recibida; R = Recálculo de tipo de cambio BCN; Σ = Suma verificada; P/A = Pase a ajuste).\n\n2. MODELO DE DICTAMEN LIMPIO — INFORME DEL AUDITOR INDEPENDIENTE (NIA 700):\n• OPINIÓN:\n\"Hemos auditado los estados financieros de Empresa Comercial Pinolera, S.A. (la Sociedad), que comprenden el estado de situación financiera al 31 de diciembre de 2024, el estado del resultado integral, el estado de cambios en el patrimonio y el estado de flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, así como las notas explicativas de los estados financieros que incluyen un resumen de las políticas contables significativas.\nEn nuestra opinión, los estados financieros adjuntos presentan razonablemente, en todos los aspectos materiales, la situación financiera de Empresa Comercial Pinolera, S.A. al 31 de diciembre de 2024, así como sus resultados y flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, de conformidad con las Normas Internacionales de Información Financiera para las Pequeñas y Medianas Entidades (NIIF para las PYMES).\"\n\n• FUNDAMENTO DE LA OPINIÓN:\n\"Hemos llevado a cabo nuestra auditoría de conformidad con las Normas Internacionales de Auditoría (NIA). Nuestras responsabilidades de acuerdo con dichas normas se describen más adelante en la sección Responsabilidades del auditor en relación con la auditoría de los estados financieros de nuestro informe. Somos independientes de la Sociedad de conformidad con el Código de Ética para Profesionales de la Contabilidad del IESBA y el Código de Ética del Colegio de Contadores Públicos de Nicaragua (CCPN), y hemos cumplido las demás responsabilidades de ética. Consideramos que la evidencia de auditoría que hemos obtenido proporciona una base suficiente y adecuada para nuestra opinión.\"",
      asiento: [
        { codigo: "61211", cuenta: "61211 - Gastos y Comisiones Bancarias (Nota de Débito Conciliación A-2)", debe: 3500.00, haber: 0 },
        { codigo: "11131", cuenta: "11131 - Bancos C$ (Banco BAC — Ajuste Cédula A-2)", debe: 0, haber: 3500.00 }
      ],
      cuentasT: [
        { cuenta: "A-1 Caja General (11111) [Ø]", debe: ["45,000.00"], haber: [], saldo: "C$ 45,000.00" },
        { cuenta: "A-2 Banco BAC C$ (11131) [©, P/A]", debe: ["1,253,500.00"], haber: ["3,500.00"], saldo: "C$ 1,250,000.00" },
        { cuenta: "A-3 Banco LAFISE US$ (11132) [©, R]", debe: ["366,243.00"], haber: [], saldo: "C$ 366,243.00" },
        { cuenta: "Total Rubro Efectivo (Índice A) [Σ]", debe: [], haber: [], saldo: "C$ 1,661,243.00 (Auditado)" }
      ]
    },
    {
      titulo: "Caso 2: Modelo de Opinión con Salvedades (NIA 705) — Deterioro de Cartera No Registrado",
      enunciado: "En la auditoría al 31 de diciembre de 2024 de Distribuidora Masaya, S.A. (Índice B — Cuentas por Cobrar), el auditor identifica mediante circularización [©] y análisis de antigüedad [B-1] clientes en mora superior a 360 días y en proceso de quiebra por C$ 850,000.00 sin provisión de deterioro. La materialidad de planeación es C$ 300,000.00 y el total de activos es C$ 18,500,000.00. La gerencia rechaza registrar el ajuste. Redactar las secciones de Opinión con Salvedades y Fundamento de la Opinión con Salvedades (NIA 705) y el asiento de ajuste propuesto (52151 contra 11291).",
      explicacion: "1. EVALUACIÓN TÉCNICA (MATERIALIDAD VS. GENERALIZACIÓN):\nEl monto de C$ 850,000.00 supera la materialidad (C$ 300,000.00), por lo que es MATERIAL. Sin embargo, afecta exclusivamente a Cuentas por Cobrar, Gastos Operativos y Utilidad Neta (4.59% del activo total), sin distorsionar la totalidad de los estados financieros: es NO GENERALIZADO. Conforme a la NIA 705, procede una OPINIÓN CON SALVEDADES.\n\n2. MODELO DE DICTAMEN — OPINIÓN CON SALVEDADES (NIA 705):\n• OPINIÓN CON SALVEDADES:\n\"Hemos auditado los estados financieros de Distribuidora Masaya, S.A., que comprenden el estado de situación financiera al 31 de diciembre de 2024, el estado del resultado integral, el estado de cambios en el patrimonio y el estado de flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, así como sus notas explicativas.\nEn nuestra opinión, excepto por los efectos del asunto descrito en la sección Fundamento de la opinión con salvedades de nuestro informe, los estados financieros adjuntos presentan razonablemente, en todos los aspectos materiales, la situación financiera de Distribuidora Masaya, S.A. al 31 de diciembre de 2024, así como sus resultados y flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, de conformidad con las NIIF para las PYMES.\"\n\n• FUNDAMENTO DE LA OPINIÓN CON SALVEDADES:\n\"Según se revela en la Nota 7 y conforme a nuestra revisión de la cartera de clientes (Cédula B-1), la Sociedad mantiene saldos por cobrar con mora superior a 360 días y evidencia objetiva de deterioro por C$ 850,000.00 respecto de los cuales la administración no ha reconocido la pérdida por deterioro requerida por la Sección 11 de las NIIF para las PYMES. De haberse registrado dicho deterioro, el rubro de Cuentas por Cobrar disminuiría en C$ 850,000.00, los gastos operativos aumentarían en C$ 850,000.00 y la utilidad neta del ejercicio disminuiría en C$ 850,000.00 (antes de considerar cualquier efecto fiscal).\nHemos llevado a cabo nuestra auditoría de conformidad con las NIA y consideramos que la evidencia de auditoría que hemos obtenido proporciona una base suficiente y adecuada para nuestra opinión con salvedades.\"",
      asiento: [
        { codigo: "52151", cuenta: "52151 - Gasto por Deterioro de Cartera (Cuentas Incobrables)", debe: 850000.00, haber: 0 },
        { codigo: "11291", cuenta: "11291 - Estimación para Cuentas Incobrables (Deterioro de Cartera) [CR]", debe: 0, haber: 850000.00 }
      ],
      cuentasT: [
        { cuenta: "52151 Gasto Deterioro Cartera", debe: ["850,000.00"], haber: [], saldo: "C$ 850,000.00 (Deudor)" },
        { cuenta: "11291 Estimación Incobrables [CR]", debe: [], haber: ["850,000.00"], saldo: "C$ 850,000.00 (Acreedor)" },
        { cuenta: "Materialidad vs. Hallazgo", debe: [], haber: [], saldo: "C$ 850,000.00 > C$ 300,000.00 (No generalizado)" }
      ]
    },
    {
      titulo: "Caso 3: Modelo de Opinión Desfavorable / Adversa (NIA 705) — Omisión de Consolidación e Inaplicación de NIIF",
      enunciado: "Grupo Industrial Norteño, S.A. posee el 90% de las acciones de dos subsidiarias operativas (Inversiones C$ 24,000,000.00) que generan el 65% de los ingresos del grupo, pero la administración decidió no consolidar los estados financieros (incumpliendo Sección 9 NIIF PYMES). Adicionalmente, registró propiedades por C$ 15,000,000.00 sin depreciación acumulada y omitió pasivos laborales por C$ 4,200,000.00. Los efectos en conjunto representan más del 70% del activo y del patrimonio. Redactar las secciones de Opinión Desfavorable y Fundamento de la Opinión Desfavorable (NIA 705).",
      explicacion: "1. EVALUACIÓN TÉCNICA (MATERIAL Y GENERALIZADO):\nLa omisión de consolidación de subsidiarias operativas clave, sumada a la falta de depreciación de activos fijos y omisión de pasivos laborales, afecta simultáneamente activos, pasivos, patrimonio, ingresos y gastos en una proporción masiva (>70% del balance). La distorsión es MATERIAL Y GENERALIZADA (pervasiva), por lo que procede una OPINIÓN DESFAVORABLE (ADVERSA) bajo NIA 705.\n\n2. MODELO DE DICTAMEN — OPINIÓN DESFAVORABLE (NIA 705):\n• OPINIÓN DESFAVORABLE:\n\"Hemos auditado los estados financieros de Grupo Industrial Norteño, S.A., que comprenden el estado de situación financiera al 31 de diciembre de 2024, el estado del resultado integral, el estado de cambios en el patrimonio y el estado de flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, así como las notas explicativas.\nEn nuestra opinión, debido a la significatividad de los asuntos descritos en la sección Fundamento de la opinión desfavorable de nuestro informe, los estados financieros adjuntos NO presentan razonablemente la situación financiera de Grupo Industrial Norteño, S.A. al 31 de diciembre de 2024, ni sus resultados y flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, de conformidad con las NIIF para las PYMES.\"\n\n• FUNDAMENTO DE LA OPINIÓN DESFAVORABLE:\n\"1) La Sociedad mantiene inversiones en dos subsidiarias en las que posee el 90% del capital y ejerce control por C$ 24,000,000.00, registradas únicamente al costo sin preparar estados financieros consolidados conforme lo exige la Sección 9 de las NIIF para las PYMES. 2) No se ha registrado la depreciación acumulada de maquinaria y edificios por C$ 15,000,000.00 desde su adquisición (Sección 17), sobrevaluando el activo no corriente y el resultado. 3) Se omitió la provisión de prestaciones sociales acumuladas (aguinaldo, vacaciones e indemnización Art. 45 CT) por C$ 4,200,000.00 (Sección 28). Estos incumplimientos tienen un efecto material y generalizado sobre el conjunto de los estados financieros.\"",
      asiento: [
        { codigo: "61114", cuenta: "61114 - Depreciación del Ejercicio (Omisión Sección 17 NIIF PYMES)", debe: 1500000.00, haber: 0 },
        { codigo: "12191", cuenta: "12191 - Depreciación Acumulada de PPE [CR]", debe: 0, haber: 1500000.00 },
        { codigo: "61112", cuenta: "61112 - Prestaciones Sociales (Omisión Sección 28 / Art. 45 CT)", debe: 4200000.00, haber: 0 },
        { codigo: "21211", cuenta: "21211 - Provisiones Laborales por Pagar (Aguinaldo/Vacaciones/Indemnización)", debe: 0, haber: 4200000.00 }
      ],
      cuentasT: [
        { cuenta: "Inversiones No Consolidadas (Secc. 9)", debe: ["24,000,000.00"], haber: [], saldo: "C$ 24,000,000.00 (Omisión Consolidación)" },
        { cuenta: "Depreciación Omitida Anual (Secc. 17)", debe: ["1,500,000.00"], haber: [], saldo: "C$ 1,500,000.00 (Ajuste Propuesto)" },
        { cuenta: "Pasivo Laboral Omitido (Secc. 28)", debe: [], haber: ["4,200,000.00"], saldo: "C$ 4,200,000.00 (Subvaluación Pasivo)" }
      ]
    },
    {
      titulo: "Caso 4: Modelo de Denegación / Abstención de Opinión (NIA 705) — Pérdida de Registros y Limitación en Inventarios",
      enunciado: "Comercializadora del Atlántico, S.A. sufrió un siniestro informático sin respaldos externos que destruyó los registros auxiliares de compras, ventas y costos de enero a octubre de 2024. Además, el auditor fue contratado después del cierre del 31 de diciembre y no pudo presenciar el conteo físico de inventarios (Índice C), los cuales representan C$ 18,750,000.00 (75% del activo total de C$ 25,000,000.00), ni aplicar procedimientos alternativos fiables. Redactar las secciones de Denegación de Opinión y Fundamento de la Denegación de Opinión (NIA 705).",
      explicacion: "1. EVALUACIÓN TÉCNICA (LIMITACIÓN AL ALCANCE MATERIAL Y GENERALIZADA):\nNo existe una incorrección cuantificada conocida, sino una imposibilidad total de obtener evidencia suficiente y adecuada sobre el 75% de los activos (inventarios) y sobre la integridad de ingresos y costos de 10 meses del ejercicio. El posible efecto es MATERIAL Y GENERALIZADO, por lo que bajo NIA 705 corresponde una DENEGACIÓN (ABSTENCIÓN) DE OPINIÓN.\n\n2. MODELO DE DICTAMEN — DENEGACIÓN DE OPINIÓN (NIA 705):\n• DENEGACIÓN DE OPINIÓN:\n\"Fuimos nombrados para auditar los estados financieros de Comercializadora del Atlántico, S.A., que comprenden el estado de situación financiera al 31 de diciembre de 2024, el estado del resultado integral, el estado de cambios en el patrimonio y el estado de flujos de efectivo correspondientes al ejercicio terminado en dicha fecha, así como las notas explicativas.\nNo expresamos una opinión sobre los estados financieros adjuntos de Comercializadora del Atlántico, S.A. Debido a la significatividad de los asuntos descritos en la sección Fundamento de la denegación de opinión de nuestro informe, no hemos podido obtener evidencia de auditoría que proporcione una base suficiente y adecuada para expresar una opinión de auditoría sobre estos estados financieros.\"\n\n• FUNDAMENTO DE LA DENEGACIÓN DE OPINIÓN:\n\"1) Fomos contratados con posterioridad al 31 de diciembre de 2024, por lo que no presenciamos el recuento físico de inventarios al cierre del ejercicio por C$ 18,750,000.00 (que representan el 75% del total de activos) y, debido a la falta de registros de kárdex confiables, no pudimos satisfacernos de las cantidades ni valuación mediante procedimientos alternativos. 2) La Sociedad sufrió una pérdida de su sistema contable sin copias de respaldo verificables correspondientes a los períodos de enero a octubre de 2024, impidiendo validar la ocurrencia, integridad y exactitud de las ventas, compras y costo de ventas. En consecuencia, no nos fue posible determinar si hubieran sido necesarios ajustes sobre el estado de situación financiera, resultados y flujos de efectivo.\"",
      asiento: [],
      cuentasT: [
        { cuenta: "Inventarios Sin Evidencia (Índice C)", debe: [], haber: [], saldo: "C$ 18,750,000.00 (75% Activo Total)" },
        { cuenta: "Activo Total Reportado", debe: [], haber: [], saldo: "C$ 25,000,000.00" },
        { cuenta: "Alcance Sin Respaldo Documental", debe: [], haber: [], saldo: "10 meses (Enero–Octubre 2024)" },
        { cuenta: "Conclusión NIA 705", debe: [], haber: [], saldo: "Abstención / Denegación de Opinión" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-aud-u5-q1",
      pregunta: "¿Cuál es el producto final característico de una Auditoría Operativa / Administrativa enfocada en las 3E (Eficiencia, Eficacia y Economía)?",
      opciones: [
        "Dictamen sobre si los estados financieros cumplen con NIIF",
        "Informe de Hallazgos Operativos y Recomendaciones de Mejora",
        "Acta de reparo fiscal emitida por la DGI",
        "Certificación de solvencia municipal de la Alcaldía"
      ],
      respuestaCorrecta: 1,
      explicacion: "La auditoría operativa evalúa procesos internos y gestión bajo las 3E, entregando un Informe de Hallazgos Operativos y Recomendaciones de Mejora, no un dictamen financiero NIA 700."
    },
    {
      id: "carr-aud-u5-q2",
      pregunta: "Según la NIA 230, ¿qué documentos deben archivarse en el Legajo Permanente y NO en el Legajo Corriente?",
      opciones: [
        "La conciliación bancaria del mes de diciembre del año auditado",
        "Las confirmaciones recibidas de clientes al cierre del ejercicio",
        "La escritura de constitución, estatutos, manuales de control y contratos a largo plazo",
        "La cédula de ajustes y reclasificaciones del ejercicio en curso"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Legajo Permanente conserva documentación de utilidad continua para múltiples ejercicios (escritura constitutiva, estatutos, contratos LP, manuales), mientras que el Legajo Corriente guarda la evidencia del período actual."
    },
    {
      id: "carr-aud-u5-q3",
      pregunta: "En el sistema estándar de índices de papeles de trabajo, ¿a qué rubros corresponden los índices 'A', 'B' y 'U' respectivamente?",
      opciones: [
        "Efectivo y Equivalentes, Cuentas por Cobrar, y Propiedad, Planta y Equipo",
        "Activos Intangibles, Bancos, y Utilidades Acumuladas",
        "Proveedores, Préstamos Bancarios, y Patrimonio",
        "Inventarios, Pagos Anticipados, y Estado de Resultados"
      ],
      respuestaCorrecta: 0,
      explicacion: "En la indexación estándar de auditoría: A = Efectivo y Equivalentes, B = Cuentas por Cobrar, C = Inventarios, D = Pagos Anticipados y U = Propiedad, Planta y Equipo."
    },
    {
      id: "carr-aud-u5-q4",
      pregunta: "¿Qué significa la marca de auditoría estándar '©' en una cédula sumaria o analítica de Efectivo (Índice A) o Clientes (Índice B)?",
      opciones: [
        "Suma vertical y horizontal verificada sin errores",
        "Saldo confirmado directamente con tercero mediante circularización",
        "Cálculo matemático recalculado por el auditor",
        "Inspección física de inventario realizada"
      ],
      respuestaCorrecta: 1,
      explicacion: "La marca '©' indica confirmación externa directa mediante circularización (bancos, clientes, proveedores o asesores legales bajo NIA 505)."
    },
    {
      id: "carr-aud-u5-q5",
      pregunta: "Si una empresa omite registrar un deterioro de cartera incobrable por C$ 850,000.00 (superior a la materialidad, pero circunscrito a un solo rubro sin invalidar el conjunto de los EEFF), ¿qué opinión debe emitir el auditor?",
      opciones: [
        "Opinión Limpia con Párrafo de Énfasis",
        "Opinión con Salvedades (NIA 705)",
        "Opinión Desfavorable / Adversa (NIA 705)",
        "Denegación de Opinión (NIA 705)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando existe una incorrección material pero NO generalizada (afecta partidas específicas sin distorsionar el conjunto de los EEFF), la NIA 705 exige emitir una Opinión con Salvedades ('Excepto por...')."
    },
    {
      id: "carr-aud-u5-q6",
      pregunta: "¿Cuándo corresponde emitir una Opinión Desfavorable (Adversa) según la NIA 705?",
      opciones: [
        "Cuando el auditor no pudo presenciar inventarios físicos por falta de tiempo",
        "Cuando existen incorrecciones obtenidas con evidencia suficiente que son materiales Y generalizadas en los EEFF",
        "Cuando se desea resaltar un litigio ya revelado correctamente en las notas",
        "Cuando la diferencia encontrada es inferior a la materialidad de desempeño"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Opinión Desfavorable (Adversa) se emite cuando el auditor, habiendo obtenido evidencia suficiente y adecuada, concluye que las incorrecciones son materiales y generalizadas (pervasivas), como omitir consolidar subsidiarias clave."
    },
    {
      id: "carr-aud-u5-q7",
      pregunta: "Si el auditor sufre una pérdida total de registros contables del cliente y no puede presenciar inventarios físicos que representan el 75% del activo total ni aplicar pruebas alternativas, ¿qué opinión procede?",
      opciones: [
        "Opinión con Salvedades por limitación parcial",
        "Opinión Desfavorable por fraude comprobado",
        "Denegación (Abstención) de Opinión por limitación material y generalizada",
        "Opinión Limpia con Párrafo de Otras Cuestiones"
      ],
      respuestaCorrecta: 2,
      explicacion: "Ante la imposibilidad de obtener evidencia suficiente y adecuada con posibles efectos materiales y generalizados (75% de activos sin verificar y registros perdidos), la NIA 705 exige Denegación (Abstención) de Opinión."
    },
    {
      id: "carr-aud-u5-q8",
      pregunta: "¿Cuál es la regla correcta sobre el Párrafo de Énfasis (NIA 706) en el informe del auditor?",
      opciones: [
        "Modifica la opinión convirtiéndola automáticamente en opinión con salvedades",
        "Se usa para corregir errores contables que la administración no quiso ajustar",
        "No modifica la opinión y resalta un asunto fundamental ya revelado adecuadamente en las notas a los EEFF",
        "Se incluye únicamente en auditorías gubernamentales de la CGR"
      ],
      respuestaCorrecta: 2,
      explicacion: "Bajo la NIA 706, el Párrafo de Énfasis no modifica la opinión y llama la atención sobre un asunto adecuadamente presentado o revelado en los EEFF; jamás sustituye a una opinión modificada."
    }
  ]
};
