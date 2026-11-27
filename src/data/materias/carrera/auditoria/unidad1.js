export const unidad1 = {
  id: "carr-aud-u1",
  numero: 1,
  titulo: "Control Interno (Marco COSO) y Evaluación de Riesgos (NIA 315)",
  subtitulo: "Los 5 componentes y 17 principios del marco COSO, matriz de riesgos de auditoría (IR x CR x DR), materialidad NIA 320 y pruebas de control",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco Integrado de Control Interno COSO: Objetivos y Estructura.\nEl Marco Integrado de Control Interno (Internal Control - Integrated Framework) del Committee of Sponsoring Organizations of the Treadway Commission (COSO) es el referente mundial para diseñar, implementar y evaluar sistemas de control interno en entidades de cualquier tamaño o sector. COSO establece tres categorías de objetivos que el control interno debe atender simultáneamente: (a) Objetivos operacionales, enfocados en la eficacia y eficiencia de las operaciones y en la salvaguardia de los activos; (b) Objetivos de información financiera, orientados a la fiabilidad de la información financiera interna y externa, la preparación de estados financieros conforme al marco contable aplicable (NIIF para PYMES o NIIF plenas) y el cumplimiento de obligaciones tributarias ante la DGI; y (c) Objetivos de cumplimiento, que garantizan el respeto a leyes y regulaciones vigentes, como el Código de Comercio, la Ley de Concertación Tributaria y la normativa laboral."
    },
    {
      tipo: "parrafo",
      texto: "2. Los Cinco Componentes Interrelacionados y los 17 Principios del Marco COSO.\nCOSO organiza el control interno en cinco componentes interrelacionados que deben operar de forma integrada: (1) Ambiente de Control, base del sistema que refleja la conciencia de control de la entidad e incluye integridad y valores éticos, competencia, filosofía y estilo de dirección, estructura organizacional, delegación de autoridad y responsabilidad, y prácticas de recursos humanos; sus cinco principios son compromiso con la integridad y valores éticos, independencia del consejo o de quienes ejercen el gobierno corporativo, estructura organizacional y delegación de autoridad, compromiso con la competencia, y rendición de cuentas. (2) Evaluación de Riesgos, proceso dinámico de identificación y análisis de riesgos relevantes para el logro de los objetivos; sus principios cubren objetivos claros, identificación y análisis de riesgos, evaluación de riesgos de fraude e identificación de cambios significativos. (3) Actividades de Control, políticas y procedimientos para que las directivas de la dirección se ejecuten, incluyendo aprobaciones, autorizaciones, verificaciones, conciliaciones, revisiones de desempeño, seguridad sobre activos y segregación de funciones; sus principios cubren selección y desarrollo de actividades de control, controles sobre tecnología y políticas de divulgación interna. (4) Información y Comunicación, que captura y comunica información pertinente de forma oportuna para que las personas cumplan sus responsabilidades; sus principios abarcan uso de información relevante, comunicación interna y comunicación externa. (5) Actividades de Supervisión o Monitoreo, evaluaciones continuas o separadas que verifican la presencia y funcionamiento de los componentes con el tiempo; sus principios son realización de evaluaciones continuas y separadas, y evaluación y comunicación de deficiencias. En total, el marco establece 17 principios que deben estar presentes y funcionando para considerar que el control interno es efectivo."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Fundamento Normativo del Marco COSO",
      texto: "El marco COSO fue emitido originalmente en 1992 y actualizado en 2013 (Internal Control - Integrated Framework). Su adopción es voluntaria pero es requerida de facto por reguladores, auditores externos y entidades bancarias al evaluar el control interno sobre la información financiera. En Nicaragua, los auditores externos lo utilizan como criterio para emitir opiniones sobre estados financieros y para reportar deficiencias en control interno a la dirección y al consejo de administración.",
      citas: ["COSO-2013", "NIA-265"]
    },
    {
      tipo: "parrafo",
      texto: "3. Modelo de Riesgo de Auditoría según NIA 200 y NIA 315.\nLa NIA 200 (Objetivos generales del auditor independiente y la realización de la auditoría de acuerdo con las Normas Internacionales de Auditoría) establece que el objetivo del auditor es obtener seguridad razonable sobre si los estados financieros, en su conjunto, están libres de incorrecciones significativas, ya sea debidas a fraude o error, y emitir un informe de auditoría. La NIA 315 (Identificación y evaluación de los riesgos de incorrección significativa) exige al auditor identificar y evaluar los riesgos de incorrección significativa a nivel de estados financieros y a nivel de aserciones, mediante la comprensión de la entidad y su entorno, incluido el control interno. El modelo de riesgo de auditoría expresa que el Riesgo de Auditoría (RA) equivale al producto del Riesgo Inherente (RI) por el Riesgo de Control (RC) por el Riesgo de Detección (RD): RA = RI x RC x RD. El Riesgo Inherente es la susceptibilidad de una aserción a una incorrección significativa antes de considerar cualquier control relacionado; el Riesgo de Control es la probabilidad de que una incorrección no sea prevista, detectada o corregida a tiempo por el control interno de la entidad; y el Riesgo de Detección es la probabilidad de que los procedimientos realizados por el auditor no detecten una incorrección significativa existente."
    },
    {
      tipo: "parrafo",
      texto: "4. Relación Inversa entre Riesgo Combinado y Riesgo de Detección; Respuesta del Auditor según NIA 330.\nEl riesgo combinado o riesgo de incorrección (RI x RC) es el riesgo de que exista una incorrección significativa antes de los procedimientos del auditor. Existe una relación inversa entre el riesgo combinado y el Riesgo de Detección aceptable: a mayor riesgo combinado, menor debe ser el Riesgo de Detección aceptable para mantener el Riesgo de Auditoría general en un nivel bajo, lo que obliga al auditor a diseñar más y mejores pruebas de auditoría; a menor riesgo combinado, el auditor puede aceptar un mayor Riesgo de Detección y reducir el alcance de los procedimientos. La NIA 330 (Respuesta del auditor ante los riesgos evaluados) requiere diseñar e implementar respuestas generales a los riesgos evaluados, como enfatizar el escepticismo profesional, asignar personal con competencia adecuada y proporcionar supervisión, y respuestas adicionales mediante pruebas de control y pruebas sustantivas, incluidas pruebas de detalles y procedimientos analíticos, cuya naturaleza, momento y alcance dependen directamente del nivel de riesgo evaluado."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Ejemplo Numérico del Modelo de Riesgo de Auditoría",
      texto: "Si el evaluador considera RI alto (0.60) y RC alto (0.60), el riesgo combinado es 0.36. Para mantener el RA global en 0.05 (5 por ciento), el Riesgo de Detección aceptable debe ser 0.05 / 0.36 = 0.139 (aproximadamente 14 por ciento), lo que obliga al auditor a diseñar pruebas de auditoría extensivas, con muestras grandes y pruebas sustantivas de detalle. En cambio, si RI y RC son bajos (0.40 x 0.40 = 0.16), el Riesgo de Detección aceptable puede ser 0.05 / 0.16 = 0.3125 (31.25 por ciento), permitiendo procedimientos de detección menos extensos.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "5. Importancia Relativa o Materialidad según NIA 320.\nLa NIA 320 (Materialidad en la planificación y ejecución de la auditoría) establece que el auditor debe determinar la materialidad para los estados financieros en su conjunto al planificar la auditoría. La materialidad es el importe o importe(s) por encima del cual se considera razonable que incorrecciones individuales, incluidas omisiones, puedan influir en las decisiones económicas de los usuarios de los estados financieros. Su determinación requiere juicio profesional y depende de las circunstancias de la entidad. De forma ilustrativa y universitaria, la materialidad global o general se suele estimar como un porcentaje de una cifra base de referencia: por ejemplo, el 5 por ciento del resultado antes de impuestos (utilidad antes de impuestos), o el 1 por ciento de los ingresos totales o de los activos totales, según la naturaleza de la entidad y lo que resulte más relevante para los usuarios. Una vez fijada la materialidad global, el auditor determina la materialidad de ejecución (performance materiality), que es un importe inferior a la materialidad global para reducir el riesgo de que el total de incorrecciones no detectadas exceda la materialidad global; comúnmente se establece entre el 50 por ciento y el 75 por ciento de la materialidad global. Finalmente, se define el umbral de incorrecciones claramente insignificantes, normalmente entre el 3 por ciento y el 5 por ciento de la materialidad global, por debajo del cual las incorrecciones se acumulan sin necesidad de comunicación inmediata a la dirección, salvo que indiquen fraude o afecten aspectos cualitativos."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Cálculo Ilustrativo de Materialidad (NIA 320)",
      texto: "Para una empresa con utilidad antes de impuestos de C$ 1,000,000.00, la materialidad global estimada al 5 por ciento es de C$ 50,000.00. La materialidad de ejecución al 60 por ciento de la global sería de C$ 30,000.00, y el umbral de incorrecciones claramente insignificantes al 4 por ciento de la global sería de C$ 2,000.00. Si la base de referencia fueran ingresos anuales de C$ 10,000,000.00, la materialidad global al 1 por ciento sería de C$ 100,000.00.",
      citas: ["NIA-320", "NIA-450"]
    },
    {
      tipo: "parrafo",
      texto: "6. Segregación de Funciones y Controles Clave en los Ciclos de Ingresos, Compras y Pagos, Nómina e Inventarios.\nLa segregación de funciones es un control preventivo fundamental que consiste en separar, entre diferentes personas, las funciones de autorización de transacciones, registro contable, custodia de activos y reconciliación periódica, de modo que ninguna persona pueda iniciar, aprobar, registrar y custodiar una misma operación, reduciendo el riesgo de error o fraude. En el ciclo de Ingresos, los controles clave incluyen: aprobación de crédito al cliente antes de ventas al crédito, facturación numerada y controlada, conciliación de facturas con guías de despacho y recibos de bienes, y revisión independiente de cobros y depósitos bancarios. En el ciclo de Compras y Pagos: separación entre quien solicita compras, quien autoriza las órdenes de compra, quien recibe y verifica mercaderías, quien registra la factura contablemente y quien firma o autoriza el pago; conciliaciones bancarias mensuales realizadas por persona ajena a la caja; y revisión de pagos duplicados en el libro mayor. En el ciclo de Nómina: separación entre quien autoriza contrataciones y aumentos salariales, quien prepara la planilla, quien distribuye pagos y quien concilia los aportes al INSS e INATEC; revisión periódica de empleados fantasmas comparando la planilla con registros de asistencia y contratos. En el ciclo de Inventarios: acceso restringido al almacén y al kardex, separación entre quien registra entradas y salidas de inventario y quien tiene acceso físico a los bienes, y conteos físicos periódicos, cíclicos o de fin de ejercicio, comparados con los registros contables para detectar mermas o desviaciones."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Matriz Práctica de Segregación de Funciones",
      texto: "Función: Autorización -> Cargo: Jefatura de área; Registro contable -> Cargo: Contador sin acceso a activos; Custodia de activos -> Cargo: Cajero o almacén; Reconciliación -> Cargo: Auditor interno o contador externo. Regla de oro: la misma persona nunca debe combinar autorización, registro y custodia en un mismo ciclo transaccional.",
      citas: []
    }
  ],
  ejemplos: [
    {
      titulo: "Evaluación de Deficiencias de Control Interno bajo los 5 Componentes COSO en una Empresa Comercial",
      enunciado: "Comercial del Pacífico S.A. es una empresa comercial de Managua que compra y vende mercaderías al por mayor. En la planificación de la auditoría externa 2025 se identificaron las siguientes debilidades: (1) No existe código de ética ni política escrita de competencia del personal contable; (2) No se identifican ni documentan riesgos de fraude ni se analizan cambios significativos del entorno; (3) Una misma persona autoriza la orden de compra, registra la factura contablemente y recibe la mercadería física en el almacén; (4) No se realizan conciliaciones bancarias mensuales ni se entregan reportes de cuentas por cobrar vencidas a la gerencia; (5) No se efectúan revisiones periódicas ni existe un área de auditoría interna que supervise el funcionamiento de los controles.",
      explicacion: "Clasificación de deficiencias según los 5 componentes interrelacionados del marco COSO:\n• Ambiente de Control: Deficiencia significativa. La ausencia de código de ética y políticas de competencia debilita el tono en la cúspide y la cultura de control de la entidad.\n• Evaluación de Riesgos: Deficiencia significativa. Sin identificación y análisis de riesgos de fraude, el auditor no puede focalizar los procedimientos en las áreas de mayor exposición.\n• Actividades de Control: Deficiencia material. La falta de segregación de funciones en el ciclo de compras permite que una sola persona inicie, apruebe, registre y reciba una misma operación, facilitando compras ficticias o malversación de activos.\n• Información y Comunicación: Deficiencia significativa. La ausencia de conciliaciones bancarias y de reportes de vencidos impide a la gerencia obtener información oportuna para la toma de decisiones.\n• Actividades de Supervisión/Monitoreo: Deficiencia material. Sin revisiones periódicas ni auditoría interna, las deficiencias no se detectan, comunican ni corrigen.\nConclusión: Se priorizan para acción inmediata la segregación de funciones (actividades de control) y la implementación de supervisión periódica (monitoreo), y se emite Carta a la Gerencia con las recomendaciones correctivas.",
      asiento: []
    },
    {
      titulo: "Determinación de Materialidad Global, Materialidad de Ejecución y Umbral Mínimo según NIA 320",
      enunciado: "Para la auditoría de estados financieros 2025 de Distribuidora del Norte S.A., la gerencia proporciona las siguientes cifras preliminares en córdobas: Ingresos Totales de Operación C$ 80,000,000.00; Activos Totales C$ 50,000,000.00; Utilidad antes de Impuestos C$ 5,000,000.00. El socio de auditoría decide utilizar como base de referencia el 5% de la Utilidad antes de Impuestos para fijar la Materialidad Global, el 65% de ésta para la Materialidad de Ejecución y el 4% de la Materialidad Global como umbral de incorrecciones claramente insignificantes. Calcula los tres parámetros.",
      explicacion: "1. Materialidad Global (planeación) = C$ 5,000,000.00 × 5% = C$ 250,000.00. Cualquier incorrección individual o agregada superior a este importe puede influir en las decisiones económicas de los usuarios.\n2. Materialidad de Ejecución (performance materiality) = C$ 250,000.00 × 65% = C$ 162,500.00. Se utiliza para reducir a un nivel adecuadamente bajo el riesgo de que el total de incorrecciones no detectadas supere la materialidad global, y para dimensionar el muestreo sustantivo por cuenta.\n3. Umbral de Incorrecciones Claramente Insignificantes = C$ 250,000.00 × 4% = C$ 10,000.00. Las diferencias individuales inferiores a este importe se acumulan en la cédula de ajustes sin comunicación inmediata a la gerencia, salvo que indiquen fraude o afecten aspectos cualitativos.\nSi se hubiera utilizado como base los Ingresos Totales al 1%, la materialidad global habría sido C$ 800,000.00, lo que demuestra que la elección de la base y del porcentaje requiere juicio profesional y depende de la naturaleza de la entidad y de lo más relevante para los usuarios.",
      asiento: []
    },
    {
      titulo: "Matriz de Evaluación de Riesgo Inherente y Riesgo de Control para Definir el Alcance de Pruebas Sustantivas",
      enunciado: "El auditor evalúa la aserción Existencia de Cuentas por Cobrar de Comercial del Pacífico S.A. para el ejercicio 2025. Se consideran los siguientes factores: el sector comercial tiene alta rotación de cartera y clientes con historial de mora (Riesgo Inherente elevado); la entidad no realiza conciliaciones de cartera ni revisa periódicamente los saldos vencidos, y el mismo cobrador registra los cobros y custodia los recibos (Riesgo de Control elevado). Determina el nivel de riesgo combinado, el Riesgo de Detección aceptable para mantener el Riesgo de Auditoría en 5% y el alcance resultante de las pruebas sustantivas.",
      explicacion: "1. Riesgo Inherente (RI): Alto, valorado en 0.60, por la naturaleza del sector comercial, la alta rotación de cartera y la exposición a clientes con mora.\n2. Riesgo de Control (RC): Alto, valorado en 0.60, por la ausencia de conciliaciones de cartera, la falta de revisión de vencidos y la falta de segregación entre cobro, registro y custodia de recibos.\n3. Riesgo Combinado (RI x RC) = 0.60 × 0.60 = 0.36.\n4. Para mantener el Riesgo de Auditoría (RA) global en 0.05 (5%), el Riesgo de Detección (RD) aceptable = 0.05 / 0.36 = 0.139 (aproximadamente 14%).\n5. Alcance de pruebas sustantivas: RD bajo obliga al auditor a diseñar pruebas sustantivas de detalle extensivas, con muestras grandes, confirmaciones directas a clientes (circularización), recálculos de saldos, revisión de cobros posteriores al cierre y pruebas analíticas exhaustivas. Se extiende el período de examen y se aumenta la muestra de cuentas por cobrar de alto saldo y alto riesgo.\nMatriz resumida: RI Alto (0.60) | RC Alto (0.60) | Riesgo Combinado 0.36 | RD Aceptable ~14% | Pruebas Sustantivas: Extensivas y de detalle.",
      asiento: []
    },
    {
      titulo: "Diseño de Pruebas de Recorrido y Pruebas de Controles en el Ciclo de Compras/Pagos",
      enunciado: "En la auditoría de Comercial del Pacífico S.A., el equipo de trabajo debe probar los controles internos del ciclo de Compras y Pagos antes de decidir la extensión de las pruebas sustantivas. Se requiere diseñar: (a) una prueba de recorrido (walkthrough) que siga una transacción desde la solicitud hasta el pago; y (b) pruebas de controles que verifiquen la operación efectiva de los controles clave durante el ejercicio.",
      explicacion: "a) Prueba de Recorrido (Walkthrough): El auditor selecciona una transacción real de compra de mercadería y la sigue de extremo a extremo:\n1. Solicitud de compra emitida por el área de bodega y aprobada por el jefe de compras.\n2. Emisión de Orden de Compra numerada y enviada al proveedor.\n3. Recepción de mercadería con guía de despacho y verificación contra la orden de compra (reporte de recepción).\n4. Recepción de factura del proveedor y cotejo tripartito: Orden de Compra vs. Guía de Despacho vs. Factura.\n5. Registro contable de la factura en Libro de Compras y cuenta Proveedores.\n6. Autorización de pago por el gerente financiero y emisión de cheque o transferencia desde Bancos.\n7. Conciliación bancaria mensual realizada por persona independiente de la caja.\nEl auditor documenta quién realiza cada paso, qué documentos se generan y dónde se aplican los controles, confirmando que la transacción fluye según el diseño del sistema.\nb) Pruebas de Controles: Se seleccionan muestras de órdenes de compra, facturas y pagos del ejercicio para verificar que los controles operaron efectivamente:\n• Verificar que cada orden de compra cuente con aprobación previa del jefe de compras.\n• Comprobar que cada factura registrada tenga soporte del cotejo tripartito completo.\n• Revisar que los pagos estén autorizados por el gerente financiero y que existan cheques o transferencias numeradas sin huecos.\n• Confirmar que no haya pagos duplicados ni pagos a proveedores inexistentes.\nResultado: Si los controles operaron efectivamente, el auditor puede reducir el alcance de las pruebas sustantivas; si fallaron, debe ampliarlas.",
      asiento: []
    },
    {
      titulo: "Redacción de Carta de Recomendaciones de Control Interno a la Gerencia",
      enunciado: "Al concluir la auditoría externa 2025 de Comercial del Pacífico S.A., el socio de auditoría debe redactar la Carta de Recomendaciones de Control Interno dirigida a la Gerencia. Se identificaron los siguientes hallazgos: (1) Falta de segregación de funciones en el ciclo de compras (misma persona autoriza, registra y recibe); (2) Ausencia de conciliaciones bancarias mensuales; (3) No existe conciliación ni revisión de cuentas por cobrar vencidas; (4) No hay códigos de acceso restringido al almacén ni conteos físicos cíclicos de inventarios. Redacta la carta siguiendo la estructura de hallazgo (condición, criterio, causa, efecto) y proponiendo recomendaciones concretas y priorizadas.",
      explicacion: "Estructura de la Carta de Recomendaciones de Control Interno a la Gerencia:\nEncabezamiento: Fecha, destinatario (Gerencia General de Comercial del Pacífico S.A.), remitente (Socio de Auditoría Externa), referencia y objeto.\nIntroducción: Se informa que las deficiencias se identificaron en el marco de la auditoría de estados financieros 2025 y que el control interno es responsabilidad de la gerencia, no del auditor externo.\nCuerpo - Hallazgos (cada uno con condición, criterio, causa, efecto y recomendación):\n1. Falta de Segregación de Funciones (Compras):\n   Condición: Una misma persona autoriza la orden de compra, registra la factura y recibe la mercadería.\n   Criterio: Marco COSO, componente Actividades de Control; principio de segregación de funciones.\n   Causa: Reducción de personal administrativo y falta de diseño de matriz de responsabilidades.\n   Efecto: Riesgo de compras ficticias, sobreprecios y malversación de activos.\n   Recomendación: Separar las funciones entre quien solicita, quien autoriza, quien registra y quien recibe; implementar aprobaciones duales.\n2. Ausencia de Conciliaciones Bancarias:\n   Condición: No se realizan conciliaciones bancarias mensuales.\n   Criterio: NIA 315 y NIA 500; control de reconciliación periódica de efectivo.\n   Causa: Sobrecarga del área contable y falta de procedimiento escrito.\n   Efecto: Posibles errores u omisiones no detectados en los saldos de bancos.\n   Recomendación: Asignar la conciliación bancaria mensual a persona independiente de la caja y revisarla el gerente financiero.\n3. Cuentas por Cobrar Vencidas sin Revisión:\n   Condición: No existe conciliación de cartera ni reporte de vencidos a la gerencia.\n   Criterio: Componente Información y Comunicación de COSO.\n   Causa: Falta de políticas de cobranza y de reporte de gestión.\n   Efecto: Aumento del riesgo de incobrabilidad y deterioro de la cartera.\n   Recomendación: Implementar reporte mensual de vencidos y gestión de cobranza con provisiones por deterioro.\n4. Control Físico de Inventarios:\n   Condición: No hay acceso restringido al almacén ni conteos físicos cíclicos.\n   Criterio: Componente Actividades de Control (custodia de activos).\n   Causa: Falta de políticas de seguridad física y de inventario permanente.\n   Efecto: Riesgo de sustracción, mermas no detectadas y diferencia entre kardex y existencia física.\n   Recomendación: Restringir acceso al almacén, realizar conteos cíclicos y conciliar kardex contra existencia física.\nCierre: Priorización de recomendaciones (alta, media, baja), plazos de implementación y responsables; compromiso de seguimiento en la próxima auditoría. Firma del socio de auditoría.",
      asiento: []
    }
  ],
  evaluacion: [
    {
      id: "carr-aud-u1-q1",
      pregunta: "¿Cuál de las siguientes opciones NO es uno de los 5 componentes interrelacionados del Marco Integrado de Control Interno COSO?",
      opciones: [
        "Ambiente de Control",
        "Evaluación de Riesgos",
        "Liquidación de Impuestos Indirectos",
        "Información y Comunicación"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los 5 componentes de COSO son: Ambiente de Control, Evaluación de Riesgos, Actividades de Control, Información y Comunicación, y Actividades de Supervisión/Monitoreo. La liquidación de impuestos indirectos no es un componente del marco."
    },
    {
      id: "carr-aud-u1-q2",
      pregunta: "Según COSO, ¿cuál es el objetivo de la categoría Objetivos de Información Financiera?",
      opciones: [
        "Garantizar la venta de todos los productos en inventario",
        "Asegurar la fiabilidad de la información financiera interna y externa y el cumplimiento de obligaciones tributarias ante la DGI",
        "Establecer el precio de venta de los activos fijos",
        "Calcular la prima de antigüedad de los empleados"
      ],
      respuestaCorrecta: 1,
      explicacion: "El objetivo de información financiera busca que los estados financieros se preparen conforme al marco contable aplicable y que se cumplan las obligaciones fiscales ante la DGI."
    },
    {
      id: "carr-aud-u1-q3",
      pregunta: "¿Cuál es la fórmula del Modelo de Riesgo de Auditoría según las NIA 200 y NIA 315?",
      opciones: [
        "RA = RI + RC + RD",
        "RA = RI x RC x RD",
        "RA = RI / (RC x RD)",
        "RA = RI - RC + RD"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Riesgo de Auditoría equivale al producto del Riesgo Inherente, el Riesgo de Control y el Riesgo de Detección: RA = RI x RC x RD."
    },
    {
      id: "carr-aud-u1-q4",
      pregunta: "¿Qué relación existe entre el riesgo combinado (RI x RC) y el Riesgo de Detección aceptable?",
      opciones: [
        "Relación directa: a mayor riesgo combinado, mayor RD aceptable",
        "Relación inversa: a mayor riesgo combinado, menor RD aceptable",
        "No hay relación entre ambas variables",
        "El RD aceptable es independiente del riesgo combinado"
      ],
      respuestaCorrecta: 1,
      explicacion: "A mayor riesgo de incorrección antes de los procedimientos del auditor, menor debe ser el riesgo de detección aceptable para mantener el riesgo de auditoría global en un nivel bajo."
    },
    {
      id: "carr-aud-u1-q5",
      pregunta: "¿Cuál de los siguientes es un ejemplo de respuesta del auditor ante riesgos evaluados según la NIA 330?",
      opciones: [
        "Aprobar las compras de la entidad auditada",
        "Enfatizar el escepticismo profesional y asignar personal con competencia adecuada",
        "Registrar los asientos contables del cliente",
        "Cobrar los honorarios de auditoría por adelantado"
      ],
      respuestaCorrecta: 1,
      explicacion: "La NIA 330 exige respuestas generales como enfatizar el escepticismo profesional, asignar personal competente y proporcionar supervisión, más respuestas adicionales mediante pruebas de control y pruebas sustantivas."
    },
    {
      id: "carr-aud-u1-q6",
      pregunta: "Según la NIA 320, ¿qué es la Materialidad Global?",
      opciones: [
        "El sueldo total de los auditores del encargo",
        "El importe por encima del cual incorrecciones individuales o agregadas pueden influir en las decisiones económicas de los usuarios de los estados financieros",
        "El valor de mercado de las acciones de la empresa",
        "El impuesto sobre la renta pagado al cierre del ejercicio"
      ],
      respuestaCorrecta: 1,
      explicacion: "La materialidad global es el umbral que el auditor fija en la planificación para determinar qué incorrecciones son significativas para los estados financieros en su conjunto."
    },
    {
      id: "carr-aud-u1-q7",
      pregunta: "¿Qué porcentaje de la Materialidad Global se utiliza comúnmente para fijar la Materialidad de Ejecución (performance materiality)?",
      opciones: [
        "Entre el 10% y el 20%",
        "Entre el 50% y el 75%",
        "Entre el 90% y el 100%",
        "Siempre el 100%"
      ],
      respuestaCorrecta: 1,
      explicacion: "La materialidad de ejecución es un importe inferior a la materialidad global, comúnmente entre el 50% y el 75% de ésta, para reducir el riesgo de que el total de incorrecciones no detectadas supere la materialidad global."
    },
    {
      id: "carr-aud-u1-q8",
      pregunta: "¿Cuál es el umbral típico de incorrecciones claramente insignificantes según la NIA 320?",
      opciones: [
        "Entre el 3% y el 5% de la materialidad global",
        "Entre el 80% y el 100% de la materialidad global",
        "Siempre el 0%",
        "El 150% de la materialidad de ejecución"
      ],
      respuestaCorrecta: 0,
      explicacion: "El umbral de incorrecciones claramente insignificantes suele estar entre el 3% y el 5% de la materialidad global; por debajo de éste se acumulan sin comunicación inmediata a la gerencia, salvo indicios de fraude."
    },
    {
      id: "carr-aud-u1-q9",
      pregunta: "En el ciclo de Compras y Pagos, ¿qué función debe separarse de las demás para aplicar adecuadamente la segregación de funciones?",
      opciones: [
        "Todas las funciones deben recaer en una sola persona para mayor agilidad",
        "Autorización, registro contable, custodia de activos y reconciliación deben estar en manos de personas distintas",
        "Solo el gerente general debe autorizar y pagar todas las compras",
        "El contador debe custodiar físicamente el inventario de mercaderías"
      ],
      respuestaCorrecta: 1,
      explicacion: "La segregación de funciones evita que una sola persona inicie, apruebe, registre y reciba una misma operación, reduciendo el riesgo de fraude y error en compras y pagos."
    },
    {
      id: "carr-aud-u1-q10",
      pregunta: "¿En qué consiste una prueba de recorrido (walkthrough) en el ciclo de Compras/Pagos?",
      opciones: [
        "Recorrer físicamente el almacén contando inventarios",
        "Seguir una transacción real de compra desde la solicitud hasta el pago, documentando quién hace cada paso y qué controles se aplican",
        "Recorrer las oficinas de los proveedores para cobrar facturas",
        "Recorrer la ruta de entrega de mercadería con el transportista"
      ],
      respuestaCorrecta: 1,
      explicacion: "La prueba de recorrido confirma que una transacción fluye según el diseño del sistema de control interno, identificando los puntos donde se aplican controles clave (aprobación, recepción, cotejo tripartito, autorización de pago, conciliación bancaria)."
    },
    {
      id: "carr-aud-u1-q11",
      pregunta: "¿Cuáles son los 4 elementos obligatorios que debe incluir cada hallazgo en una Carta de Recomendaciones de Control Interno?",
      opciones: [
        "Debe, Haber, Saldo y Liquidación",
        "Condición, Criterio, Causa y Efecto",
        "Ingreso, Costo, Gasto y Utilidad",
        "Planeación, Ejecución, Conclusión y Cobro"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cada hallazgo de control interno se estructura con: Condición (lo que es), Criterio (lo que debe ser según norma o política), Causa (por qué ocurrió) y Efecto (el impacto o riesgo generado)."
    },
    {
      id: "carr-aud-u1-q12",
      pregunta: "¿Quién tiene la responsabilidad primordial del diseño, implementación y mantenimiento del sistema de control interno de una entidad?",
      opciones: [
        "El auditor externo independiente",
        "La Dirección General de Ingresos (DGI)",
        "La Administración (Gerencia) y los encargados del gobierno corporativo",
        "El Banco Central de Nicaragua"
      ],
      respuestaCorrecta: 2,
      explicacion: "El control interno es responsabilidad intrínseca de la gerencia de la entidad; el auditor externo únicamente lo evalúa para planificar el alcance de sus pruebas de auditoría."
    }
  ]
};
