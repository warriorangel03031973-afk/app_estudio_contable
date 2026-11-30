// src/data/normativa/carreraNormas.js
// Normativa Especializada de Carrera: Banca, Seguros, Sociedades, NIIF Avanzadas y Auditoría

export const carreraNormas = {
  "SIBOIF-MUC": {
    id: "SIBOIF-MUC",
    titulo: "Ley 561 y Manual Único de Cuentas (MUC) SIBOIF",
    categoria: "Regulación Bancaria y Financiera",
    referencia: "Superintendencia de Bancos y de Otras Instituciones Financieras (SIBOIF) / Ley 561",
    resumen: "Catálogo contable de uso obligatorio para bancos e instituciones financieras en Nicaragua. Regula la contabilización de captaciones del público, colocaciones crediticias, encaje legal requerido ante el Banco Central de Nicaragua (BCN) y operaciones contingentes.",
    texto: "Los bancos y sociedades financieras autorizadas por la SIBOIF llevarán su contabilidad rigurosamente apegada a la codificación decimal del Manual Único de Cuentas (MUC). El Encaje Legal es la reserva líquida obligatoria que los bancos deben mantener depositada en el BCN en moneda nacional y extranjera sobre sus depósitos exigibles.",
    aplicacionNica: "Base técnica para la elaboración de los estados financieros presentados periódicamente a la SIBOIF y al BCN, sujeta a supervisión de solvencia y adecuación de capital de Basilea."
  },
  "SIBOIF-CART": {
    id: "SIBOIF-CART",
    titulo: "Norma sobre Gestión de Riesgo Crediticio (SIBOIF)",
    categoria: "Regulación Bancaria y Financiera",
    referencia: "Resolución del Consejo Directivo SIBOIF CD-SIBOIF-524-1-MAR12-2008 y reformas",
    resumen: "Metodología obligatoria para la evaluación y clasificación de la cartera de créditos en 5 categorías de riesgo (A: Riesgo Normal, B: Riesgo Potencial, C: Deficiente, D: Dudoso Recaudo, E: Pérdida Irrecuperable) y constitución de provisiones genéricas y específicas.",
    texto: "Las instituciones financieras evaluarán la capacidad de pago del deudor, historial crediticio y garantías otorgadas, clasificando los créditos comerciales y de consumo en:\n• Categoría A (Riesgo Normal): Provisión del 1.0%.\n• Categoría B (Riesgo Potencial): Provisión del 5.0%.\n• Categoría C (Deficiente): Provisión del 20.0%.\n• Categoría D (Dudoso Recaudo): Provisión del 50.0%.\n• Categoría E (Pérdida): Provisión del 100.0%.",
    aplicacionNica: "Garantiza la solidez del sistema financiero nacional frente a créditos morosos y determina el gasto mensual por provisiones de cartera en los bancos nicaragüenses."
  },
  "SIBOIF-SEG": {
    id: "SIBOIF-SEG",
    titulo: "Ley General de Seguros (Ley 733) y Reservas Técnicas",
    categoria: "Regulación de Seguros y Reaseguros",
    referencia: "Ley No. 733 / Superintendencia de Bancos y Otras Instituciones Financieras",
    resumen: "Marco legal para la operación de compañías aseguradoras en Nicaragua (Iniser, Mapfre, Seguros América, Lafise). Regula la emisión de pólizas de vida, daños y salud, y la constitución obligatoria de Reservas Técnicas de Riesgos en Curso y Siniestros Pendientes.",
    texto: "Las entidades aseguradoras están obligadas a constituir y mantener reservas técnicas que garanticen el cumplimiento de sus compromisos con los asegurados: Reservas de Riesgos en Curso (para cubrir siniestros futuros de pólizas vigentes), Reservas de Siniestros Pendientes de Liquidación y Contratos de Reaseguro Cedido para dispersión de riesgo.",
    aplicacionNica: "Supervisada por la Intendencia de Seguros de la SIBOIF para evitar insolvencias aseguradoras en catástrofes naturales y accidentes."
  },
  "CC-SOC": {
    id: "CC-SOC",
    titulo: "Régimen de Sociedades Mercantiles (Código de Comercio)",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo, Título III)",
    resumen: "Norma los actos corporativos de las Sociedades Anónimas (S.A.): escritura pública de constitución, aportes en dinero y especie, emisión de acciones, formación obligatoria de la Reserva Legal (5% hasta el 10% del capital), fusiones y liquidación judicial/extrajudicial.",
    texto: "Las sociedades anónimas se constituyen ante Notario Público con al menos dos socios fundadores. Es mandatorio segregar anualmente el 5% de las utilidades líquidas netas para el fondo de reserva legal hasta alcanzar el 10% del capital social suscrito. En la liquidación, se cancela primero a los acreedores laborales, fiscales y bancarios antes de devolver el haber social a los accionistas.",
    aplicacionNica: "Norma rectora del Registro Mercantil y de la asamblea general de accionistas en todas las corporaciones nicaragüenses."
  },
  "NIIF-IMP-DIF": {
    id: "NIIF-IMP-DIF",
    titulo: "Impuesto a las Ganancias Diferido (NIIF PYMES Sec. 29 / NIC 12)",
    categoria: "Normas Internacionales de Información Financiera",
    referencia: "NIIF para las PYMES (Sección 29) / NIC 12 (NIIF Plenas)",
    resumen: "Reconocimiento contable de los efectos fiscales futuros (Activos por Impuesto Diferido o Pasivos por Impuesto Diferido) originados por diferencias temporarias entre la base contable de un activo/pasivo y su base fiscal según la Ley 822.",
    texto: "Se reconocerá un activo por impuestos diferidos para todas las diferencias temporarias deducibles en la medida en que resulte probable que la entidad disponga de ganancias fiscales futuras. Se reconocerá un pasivo por impuestos diferidos para todas las diferencias temporarias imponibles que tributarán en ejercicios venideros.",
    aplicacionNica: "Fundamental en Nicaragua para conciliar el exceso de depreciación fiscal sobre contable, provisiones de cartera mayores al 2% y provisiones del Art. 45 CT no deducibles en el año corriente."
  },
  "ETICA-CCPN": {
    id: "ETICA-CCPN",
    titulo: "Código de Ética Profesional del Contador Público (IFAC / CCPN)",
    categoria: "Ética Profesional y Deontología",
    referencia: "Colegio de Contadores Públicos de Nicaragua / International Federation of Accountants",
    resumen: "Establece los 5 principios fundamentales de la conducta profesional: Integridad, Objetividad, Competencia y Diligencia Profesionales, Confidencialidad y Comportamiento Profesional.",
    texto: "El Contador Público colegiado tiene el deber moral y legal de actuar con total independencia de criterio y escepticismo profesional. Queda prohibida la aceptación de encargos con conflicto de intereses, subordinación del juicio técnico o divulgación no autorizada de información confidencial de clientes o empleadores.",
    aplicacionNica: "De acatamiento obligatorio para todos los Contadores Públicos Autorizados (CPA) con fianza y sello activo ante el CCPN en el ejercicio independiente o bajo relación de dependencia."
  },
  "NIA-DICTAMEN": {
    id: "NIA-DICTAMEN",
    titulo: "Normas Internacionales de Auditoría y Dictamen (NIA 700 / 705)",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Marco técnico para emitir dictámenes sobre estados financieros. Regula la determinación de la Materialidad (NIA 320), la Evidencia Suficiente y Adecuada (NIA 500) y los tipos de opinión: Favorable/Limpia (NIA 700), Con Salvedades, Desfavorable/Adversa o Denegación/Abstención de Opinión (NIA 705).",
    texto: "El auditor expresará una opinión modificada en el dictamen cuando: a) concluya que los estados financieros contienen incorrecciones materiales; o b) no pueda obtener evidencia suficiente y adecuada para concluir que están libres de incorrección material. Las modificaciones se gradúan en 'Con Salvedades' (material pero no generalizada), 'Desfavorable' (material y generalizada) o 'Abstención' (imposibilidad generalizada de auditar).",
    aplicacionNica: "Exigido por la SIBOIF, la DGI y la Bolsa de Valores de Nicaragua en los informes de auditoría externa anuales."
  },
  "NAGUN-CGR": {
    id: "NAGUN-CGR",
    titulo: "Normas de Auditoría Gubernamental de Nicaragua (NAGUN)",
    categoria: "Auditoría Gubernamental y Control Estatal",
    referencia: "Contraloría General de la República (CGR) de Nicaragua",
    resumen: "Conjunto de normas técnicas expedidas por el Consejo Superior de la CGR para la ejecución de auditorías financieras, de cumplimiento y operacionales sobre el uso y destino de los fondos públicos del Estado, municipalidades y entes descentralizados.",
    texto: "Las NAGUN rigen el desempeño de los auditores de la CGR y de las Unidades de Auditoría Interna (UAI) en los ministerios y alcaldías. Evalúan la legalidad, economía, eficiencia y eficacia en el manejo de los fondos del erario público y la formulación de pliegos de glosas y presunciones de responsabilidad civil o penal.",
    aplicacionNica: "Marco vinculante para la fiscalización del Presupuesto General de la República y de las transferencias municipales."
  },
  "NIIF-18-2027": {
    id: "NIIF-18-2027",
    titulo: "NIIF 18: Presentación e Información a Revelar en los Estados Financieros (Vigencia 2027)",
    categoria: "NIIF Full / Actualización 2027",
    referencia: "NIIF 18 (Reemplaza a NIC 1 desde 01/01/2027)",
    resumen: "Reestructura el Estado de Resultados en 5 categorías obligatorias (Operación, Inversión, Financiación, Impuestos a las Ganancias y Operaciones Discontinuadas) e introduce 2 subtotales obligatorios.",
    texto: "La NIIF 18 emitida por el IASB entra en vigor obligatoria el 1 de enero de 2027, reemplazando a la histórica NIC 1. Sus pilares fundamentales son:\n1. Cinco categorías obligatorias en el Estado de Resultados: Operación, Inversión, Financiación, Impuestos a las Ganancias y Operaciones Discontinuadas.\n2. Dos subtotales obligatorios estandarizados: 'Resultado de Operación' (Subtotal 1) y 'Resultado antes de Financiación e Impuestos a las Ganancias' (Subtotal 2).\n3. Clasificación de Gastos de Operación por Naturaleza o por Función: La entidad puede optar por clasificar según Naturaleza o según Función en la carátula principal. Sin embargo, si presenta por Función (Costo de Ventas, Gastos de Administración, Gastos de Ventas), la norma exige OBLIGATORIAMENTE revelar en una nota única el desglose por Naturaleza de los gastos de depreciación, amortización, beneficios a empleados (nómina, INSS, INATEC) y deterioro de valor.\n4. Medidas de Desempeño de la Gerencia (MPM): Regula métricas no NIIF (como EBITDA o Resultado Operativo Ajustado), requiriendo conciliación obligatoria con subtotales NIIF en notas a los estados financieros.\n5. Estado de Flujos de Efectivo: Fija el 'Resultado de Operación' como punto de partida único y uniforme para el método indirecto de flujos operativos.",
    aplicacionNica: "Relevancia directa para grupos corporativos en Nicaragua bajo NIIF Plenas y entidades en proceso de convergencia. Obliga a los ERP contables a registrar las transacciones con doble imputación (centro de costos funcional y cuenta contable por naturaleza) y simplifica la conciliación fiscal con la Ley 822 (LCT)."
  },

  // =========================================================================
  // CÓDIGO DE COMERCIO DE NICARAGUA - ARTÍCULOS Y FIGURAS SOCIETARIAS
  // =========================================================================
  "CC-ART28": {
    id: "CC-ART28",
    titulo: "Art. 28 C. Comercio: Comerciantes y Obligación de Llevar Contabilidad",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo)",
    resumen: "Define quién tiene calidad de comerciante y establece la obligación de los comerciantes de llevar una contabilidad organizada, registrar los hechos económicos cronológicamente y conservar los libros y soportes.",
    texto: "Todo comerciante está obligado a llevar su contabilidad de acuerdo con los usos y costumbres del comercio y las disposiciones del Código de Comercio, registrando diariamente los hechos económicos en libros debidamente autorizados, y conservando la documentación soporte por diez (10) años.",
    aplicacionNica: "Base del registro mercantil y de la exigencia de la DGI de llevar contabilidad al día para efectos del IR y el IVA."
  },
  "CC-ART45": {
    id: "CC-ART45",
    titulo: "Art. 45 C. Comercio: Libros de Comercio Obligatorios",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo, Título III)",
    resumen: "Enumera los libros de comercio que todo comerciante debe llevar: libro de inventarios y balances, libro diario y libro mayor, y demás libros que el uso del comercio requiera.",
    texto: "Son libros de comercio obligatorios: el libro de inventarios y balances, el libro diario y el libro mayor. Los libros deben estar legalizados ante la autoridad competente y las entradas deben hacerse de manera cronológica y sin espacios en blanco ni empastes.",
    aplicacionNica: "La DGI y los auditores externos exigen la presentación de estos libros legalizados en revisiones fiscales y auditorías de estados financieros."
  },
  "CC-ART249": {
    id: "CC-ART249",
    titulo: "Art. 249 C. Comercio: Actos y Operaciones de Comercio",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo)",
    resumen: "Define los actos y operaciones que se consideran de comercio, determinando quiénes tienen calidad de comerciantes y qué negocios se rigen por el Código de Comercio.",
    texto: "Se consideran actos de comercio, entre otros: la compraventa de bienes muebles para revender, los contratos de transporte, las operaciones bancarias, los seguros, los contratos de comisión y agencia, y toda operación intermediación financiera o mercantil realizada de manera habitual.",
    aplicacionNica: "Determina si una persona o entidad está sujeta a las normas mercantiles y al registro mercantil nicaragüense."
  },
  "CC-ART28-48": {
    id: "CC-ART28-48",
    titulo: "Arts. 28 a 48 C. Comercio: Sociiedades Mercantiles y Contabilidad",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo, Título III)",
    resumen: "Régimen de las sociedades mercantiles: constitución, aportes, administración, libros contables obligatorios, presentación de estados financieros anuales y conservación de soportes por diez años.",
    texto: "Los arts. 28-48 del Código de Comercio regulan la constitución de sociedades (S.A., S.R.L.), los aportes de capital, la obligación de presentar estados financieros anuales aprobados por la asamblea, y el deber de conservar libros y facturas por diez (10) años a disposición de la autoridad.",
    aplicacionNica: "Obligatorio para toda sociedad inscrita en el Registro Mercantil de Nicaragua; base para la legalización de libros contables ante la DGI."
  },
  "CC-ART394": {
    id: "CC-ART394",
    titulo: "Art. 394 C. Comercio: Reserva Legal Obligatoria (5% hasta el 10% del Capital)",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo, Título III)",
    resumen: "Obliga a las sociedades anónimas a segregar anualmente al menos el 5% de las utilidades líquidas netas para el fondo de reserva legal hasta alcanzar el 10% del capital social suscrito.",
    texto: "Las sociedades anónimas destinarán anualmente al fondo de reserva legal el cinco por ciento (5%) de las utilidades líquidas netas del ejercicio, hasta que dicho fondo alcance por lo menos la décima parte (10%) del capital social suscrito. Esta reserva no es repartible entre los socios.",
    aplicacionNica: "Impulsa el fortalecimiento del patrimonio de las S.A. nicaragüenses y es requisito en la aprobación de estados financieros y dividendos."
  },
  "CC-DISOLUCION-LIQUIDACION": {
    id: "CC-DISOLUCION-LIQUIDACION",
    titulo: "Disolución y Liquidación de Sociedades Mercantiles (Código de Comercio)",
    categoria: "Derecho Societario y Mercantil",
    referencia: "Código de Comercio de Nicaragua (Libro Segundo, Título de Disolución y Liquidación)",
    resumen: "Regula las causas de disolución de las sociedades mercantiles (expiración de plazo, decisión de socios, quiebra, etc.) y el orden de prelación en el pago de pasivos durante la liquidación.",
    texto: "Al disolverse una sociedad, se procede a su liquidación: se cancelan primero los créditos laborales y prestaciones de los trabajadores, luego las deudas fiscales con la DGI (IVA, ISR, retenciones) y aportes al INSS, y finalmente los creditorios ordinarios. Solo el remanente se distribuye a los socios en proporción a sus participaciones.",
    aplicacionNica: "Distribuir el remanente a los socios antes de pagar pasivos laborales, fiscales y ordinarios expone a los socios y liquidadores a responsabilidad personal y sanciones de la DGI."
  },

  // =========================================================================
  // NORMAS INTERNACIONALES DE AUDITORÍA (NIA) Y COSO
  // =========================================================================
  "NIA-265": {
    id: "NIA-265",
    titulo: "NIA 265: Comunicar al Gobernado y a Aquellos Encargados del Gobierno de la Entidad Deficiencias en el Control Interno Identificadas durante una Auditoría",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Obliga al auditor a comunicar a quienes se encargan del gobierno de la entidad las deficiencias en el control interno identificadas durante la auditoría que consideren importantes.",
    texto: "El auditor determinará si las deficiencias en el control interno identificadas durante la auditoría son importantes y, en tal caso, las comunicará por escrito a quienes se encargan del gobierno de la entidad y a la administración, a más tardar en la fecha del informe del auditor.",
    aplicacionNica: "Exigido en las auditorías externas anuales de entidades supervisadas por la SIBOIF y en los informes presentados a la DGI y la Bolsa de Valores de Nicaragua."
  },
  "NIA-320": {
    id: "NIA-320",
    titulo: "NIA 320: Materialidad en la Planificación y Ejecución de una Auditoría",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Establece que el auditor determina la materialidad para el estado financiero en su conjunto y el nivel de materialidad o niveles para clases específicas de transacciones, saldos o revelaciones.",
    texto: "La materialidad es el importe o los importes superiores a los cuales se considera que incorrecciones individuales o en conjunto son razonablemente capaces de influir en las decisiones económicas de los usuarios. El auditor revisa la materialidad a medida que avanza la auditoría.",
    aplicacionNica: "Base para el alcance y los procedimientos de auditoría externa de estados financieros en Nicaragua."
  },
  "NIA-450": {
    id: "NIA-450",
    titulo: "NIA 450: Evaluación de las Incorrecciones Identificadas durante una Auditoría",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Guía al auditor en la evaluación de las incorrecciones identificadas durante la auditoría, incluyendo el efecto sobre el informe del auditor y la comunicación con el gobernado.",
    texto: "El auditor acumulará las incorrecciones identificadas durante la auditoría (salvo las que sean claramente triviales) y evaluará si el efecto, individual o en conjunto, es material para los estados financieros, comunicando al gobernado las incorrecciones no corregidas.",
    aplicacionNica: "Determina si el auditor emite una opinión limpia o modificada en el dictamen de estados financieros nicaragüenses."
  },
  "NIA-230": {
    id: "NIA-230",
    titulo: "NIA 230: Documentación de Auditoría",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Establece los requisitos para la preparación y conservación de la documentación de auditoría (papeles de trabajo) que proporcione evidencia suficiente y adecuada de que la auditoría se realizó conforme a las NIA y a los requerimientos legales y reglamentarios aplicables.",
    texto: "La NIA 230 exige que el auditor prepare la documentación de forma oportuna y la organice en dos legajos: (1) Legajo Permanente: información de interés continuo (estatutos, organigramas, contratos relevantes, análisis de control interno estructural, políticas contables significativas). (2) Legajo Corriente: documentación específica del período auditado (programa de auditoría, cédulas sumarias y analíticas, resultados de procedimientos, confirmaciones externas, cartas de representación, índices y marcas de auditoría). La documentación debe permitir a un auditor competente, sin experiencia previa del encargo, comprender la naturaleza, oportunidad, extensión y resultados de los procedimientos, la evidencia obtenida y las conclusiones alcanzadas.",
    aplicacionNica: "Obligatorio para todas las auditorías externas en Nicaragua (SIBOIF, DGI, BVN, CCPN). El legajo permanente se actualiza anualmente; el legajo corriente se archiva por 5 años mínimo. Las marcas de auditoría (ticks) en cédulas y papeles de trabajo son evidencia de la ejecución de procedimientos."
  },
  "NIA-700": {
    id: "NIA-700",
    titulo: "NIA 700: Formación de la Opinión e Informe sobre los Estados Financieros",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Establece los elementos del informe de auditoría y la formación de la opinión cuando el auditor concluye que los estados financieros se prepararon, en todos los aspectos materiales, de acuerdo con el marco de información financiera aplicable.",
    texto: "El informe de auditoría bajo NIA 700 debe contener: (1) Título; (2) Adressee; (3) Párrafo de opinión (expresión de la opinión: limpia/favorable); (4) Base de la opinión (referencia a NIA, escepticismo profesional, juicio profesional); (5) Hechos clave de la auditoría (Key Audit Matters - KAM) para entidades de interés público; (6) Responsabilidades de la gerencia y del gobierno de la entidad; (7) Responsabilidades del auditor; (8) Otros aspectos (cumplimiento de deberes legales); (9) Firma del auditor; (10) Fecha y lugar. Opinión Limpia (Sin Salvedades): los EEFF presentan razonablemente, en todos los aspectos materiales, la situación financiera conforme al marco aplicable.",
    aplicacionNica: "Modelo obligatorio para dictámenes de auditoría externa en Nicaragua. Los CPA deben emitir informes con todos los elementos NIA 700. Las KAM son obligatorias para bancos, aseguradoras, emisores de valores y entidades de interés público supervisadas por SIBOIF."
  },
  "NIA-705": {
    id: "NIA-705",
    titulo: "NIA 705: Opiniones Modificadas en el Informe del Auditor Independiente",
    categoria: "Auditoría Financiera y Aseguramiento",
    referencia: "International Auditing and Assurance Standards Board (IAASB) / CCPN",
    resumen: "Regula los tres tipos de opinión modificada cuando el auditor no puede expresar una opinión limpia: Opinión con Salvedades (Qualified), Opinión Desfavorable (Adverse) y Denegación/Abstención de Opinión (Disclaimer).",
    texto: "La NIA 705 establece la gradación de opiniones modificadas según la materialidad y la pervasividad (generalización) de los efectos:\n1. OPINIÓN CON SALVEDADES (Qualified): La incorrección es MATERIAL pero NO PERVASIVA (no afecta la totalidad de los EEFF). Se expresa: 'Excepto por los efectos del asunto descrito en la sección Base de la Opinión con Salvedades...'.\n2. OPINIÓN DESFAVORABLE (Adverse): La incorrección es MATERIAL Y PERVASIVA (afecta la totalidad de los EEFF). Se expresa: 'En nuestra opinión, debido a la significancia del asunto descrito en la Base de la Opinión Desfavorable, los EEFF NO presentan razonablemente...'.\n3. DENEGACIÓN / ABSTENCIÓN DE OPINIÓN (Disclaimer): El auditor NO PUEDE obtener evidencia suficiente y adecuada (imposibilidad generalizada), y los efectos podrían ser materiales y pervasivos. Se expresa: 'No expresamos opinión sobre los EEFF...'.\nLa NIA 705 exige que la Base de la Opinión Modificada describa la naturaleza y los efectos (o posibles efectos) cuantificados de la incorrección o de la limitación al alcance.",
    aplicacionNica: "En Nicaragua, la SIBOIF, la DGI y la BVN exigen dictámenes NIA 700/705. Una opinión desfavorable o denegación puede desencadenar intervenciones regulatorias, suspensión de cotización en BVN o procedimientos de fiscalización DGI. El CPA debe evaluar cuidadosamente materialidad vs. pervasividad."
  },
  "COSO-2013": {
    id: "COSO-2013",
    titulo: "Marco de Control Interno COSO (2013) - Integrado",
    categoria: "Auditoría y Control Interno",
    referencia: "Committee of Sponsoring Organizations (COSO) / CCPN",
    resumen: "Marco reconocido internacionalmente para el diseño, implementación y evaluación del control interno, con cinco componentes: entorno de control, evaluación de riesgos, actividades de control, información y comunicación, y monitoreo.",
    texto: "El marco COSO 2013 establece que el control interno es un proceso efectuado por el consejo de dirección, la gerencia y el personal para proporcionar aseguramiento razonable sobre el logro de objetivos en materia de efectividad y eficiencia de operaciones, reporte financiero confiable y cumplimiento de leyes y regulaciones.",
    aplicacionNica: "Referencia para las Unidades de Auditoría Interna (UAI) de entidades públicas y privadas en Nicaragua y para la evaluación de controles en auditorías externas."
  },
  "CCPN-RES001-2011": {
    id: "CCPN-RES001-2011",
    titulo: "Resolución CCPN No. 001-2011 - Adopción de NIIF para las PYMES en Nicaragua",
    categoria: "Auditoría y Ética Profesional",
    referencia: "Colegio de Contadores Públicos de Nicaragua (CCPN) / Resolución No. 001-2011",
    resumen: "Resolución mediante la cual el Colegio de Contadores Públicos de Nicaragua adopta las Normas Internacionales de Información Financiera para las PYMES (NIIF PYMES) como marco contable obligatorio para entidades no obligadas a aplicar NIIF Plenas (bancos, aseguradoras, emisores de valores).",
    texto: "La Resolución No. 001-2011 del CCPN establece que las NIIF para las PYMES son de aplicación obligatoria en Nicaragua para las entidades que no estén obligadas a aplicar las NIIF Plenas completas. Establece las fechas de entrada en vigencia, las exenciones y los requisitos de presentación de estados financieros ante el Registro Mercantil y la DGI.",
    aplicacionNica: "Base legal para que las PYMES nicaragüenses presenten estados financieros bajo NIIF para las PYMES, aprobados por un Contador Público Autorizado con sello y fianza CCPN vigentes."
  },

  // =========================================================================
  // REGULACIÓN BANCARIA Y FINANCIERA (SIBOIF / BCN)
  // =========================================================================
  "SIBOIF-NORMAS-PRUDENCIALES": {
    id: "SIBOIF-NORMAS-PRUDENCIALES",
    titulo: "Normas Prudenciales de la SIBOIF (Encaje Legal, Cartera, Provisiones y Fondos Propios)",
    categoria: "Regulación Bancaria y Financiera",
    referencia: "Superintendencia de Bancos y Otras Instituciones Financieras (SIBOIF) / Ley 561",
    resumen: "Conjunto de normas emitidas por la SIBOIF que regulan el encaje legal, la clasificación y provisión de la cartera de créditos, los límites de exposición por deudor, los fondos propios mínimos y el gobierno corporativo de las entidades financieras.",
    texto: "Las Normas Prudenciales de la SIBOIF obligan a los bancos, financieras y otras entidades supervisadas a: mantener encaje legal ante el BCN, clasificar la cartera de créditos en categorías de riesgo (A a E) con provisiones mínimas, respetar límites de concentración de riesgo por deudor y grupo económico, y mantener fondos propios mínimos según su nivel de riesgo.",
    aplicacionNica: "El incumplimiento acree sanciones administrativas, multas, intervención o revocación de la licencia para operar en el Sistema Financiero Nacional de Nicaragua."
  },
  "BCN-TC": {
    id: "BCN-TC",
    titulo: "Tipo de Cambio de Referencia del Banco Central de Nicaragua (BCN)",
    categoria: "Regulación Bancaria y Financiera",
    referencia: "Banco Central de Nicaragua (BCN) - Tipo de Cambio de Referencia",
    resumen: "Tipo de cambio de referencia diario publicado por el BCN para la conversión de obligaciones y derechos en moneda extranjera a córdobas (C$) y viceversa, usado para la valoración de posiciones monetarias en dólares.",
    texto: "El BCN fija el tipo de cambio de referencia del córdoba frente al dólar estadounidense y otras monedas. Las entidades financieras y las empresas lo usan para valorar activos y pasivos monetarios en moneda extranjera al cierre de cada día, reconociendo la ganancia o pérdida cambiaria en resultados.",
    aplicacionNica: "Base del diferencial cambiario diario que afecta el estado de resultados y los requerimientos de encaje y liquidez en moneda extranjera de las entidades del sistema financiero."
  },

  // =========================================================================
  // LEY GENERAL DE SEGUROS (LEY 733) - RESERVAS TÉCNICAS Y REASEGURO
  // =========================================================================
  "LEY-733-RESERVAS": {
    id: "LEY-733-RESERVAS",
    titulo: "Ley No. 733 - Ley General de Seguros: Reservas Técnicas",
    categoria: "Regulación de Seguros y Reaseguros",
    referencia: "Ley No. 733 / Superintendencia de Bancos y Otras Instituciones Financieras",
    resumen: "Obliga a las compañías aseguradoras a constituir y mantener reservas técnicas (Riesgos en Curso y Siniestros Pendientes de Liquidación) que garanticen el cumplimiento de sus compromisos con los asegurados.",
    texto: "Las entidades aseguradoras deben constituir reservas técnicas suficientes: Reservas de Riesgos en Curso (para cubrir siniestros futuros de pólizas vigentes), Reservas de Siniestros Pendientes de Liquidación y reservas por contratos de reaseguro cedido, sujetas a supervisión de la Intendencia de Seguros de la SIBOIF.",
    aplicacionNica: "Supervisado por la SIBOIF para evitar insolvencias aseguradoras ante catástrofes naturales, accidentes y siniestros masivos en Nicaragua."
  },
  "LEY-733-REASEGURO": {
    id: "LEY-733-REASEGURO",
    titulo: "Ley No. 733 - Ley General de Seguros: Reaseguro y Dispersión de Riesgo",
    categoria: "Regulación de Seguros y Reaseguros",
    referencia: "Ley No. 733 / Superintendencia de Bancos y Otras Instituciones Financieras",
    resumen: "Regula la contratación de reaseguro por las aseguradoras nicaragüenses para dispersar el riesgo y proteger su solvencia ante siniestros de gran magnitud.",
    texto: "Las compañías aseguradoras pueden contratar reaseguro (cedido) para transferir parte del riesgo asumido a reaseguradoras, debiendo mantener reservas por contratos de reaseguro cedido y cumplir con los límites y requisitos de solvencia establecidos por la SIBOIF.",
    aplicacionNica: "Clave para aseguradoras que operan en Nicaragua ante riesgos de huracanes, terremotos y siniestros de gran magnitud que exceden su capacidad de retención."
  },

  // =========================================================================
  // LEY 499 — LEY GENERAL DE COOPERATIVAS DE NICARAGUA
  // =========================================================================
  "LEY-499": {
    id: "LEY-499",
    titulo: "Ley No. 499 - Ley General de Cooperativas de Nicaragua",
    categoria: "Derecho Cooperativo y Economía Social",
    referencia: "Ley No. 499 / La Gaceta No. 221, 18 noviembre 2006 / MEFCCA - CONACOOP",
    resumen: "Marco legal para la constitución, organización, funcionamiento y supervisión de las cooperativas en Nicaragua (ahorro y crédito, agropecuarias, consumo, servicios, vivienda, etc.). Establece los principios cooperativos (adhesión voluntaria, gestión democrática, participación económica, autonomía, educación, cooperación, interés comunitario) y el régimen patrimonial basado en Certificados de Aportación (capital variable reembolsable), Certificados de Inversión (aportaciones voluntarias con retorno) y Reservas Irrepartibles obligatorias (Reserva Legal, Fondo de Educación Cooperativa, Fondo de Previsión Social). Regula la distribución de excedentes: parte a reservas irrepartibles y remanente como retorno cooperativo proporcional a las operaciones con la cooperativa, no al capital.",
    texto: "Art. 3: Definición y principios cooperativos (adhesión voluntaria y abierta, control democrático, participación económica, autonomía, educación, cooperación, comunidad).\nArt. 14-16: Constitución e inscripción ante CONACOOP para obtener personería jurídica; capital social variable mediante Certificados de Aportación.\nArt. 27-29: Patrimonio cooperativo: Certificados de Aportación (reembolsables al retiro), Certificados de Inversión (voluntarios, no dan derecho a voto), Reservas Irrepartibles (Legal 10% excedentes hasta 50% capital, Educación 5%, Previsión Social 5%). En disolución, reservas van a fines cooperativos afines.\nArt. 35-37: Distribución de excedentes: reservas obligatorias primero, luego retorno cooperativo según operaciones (compras, ventas, ahorros, créditos) no según capital.\nArt. 42-44: Régimen fiscal especial: exenciones en operaciones con asociados; agentes retenedores ante DGI por pagos a terceros no asociados (retención IR, IVA débito fiscal).\nArt. 50-55: Supervisión e intervención CONACOOP/MEFCCA; sanciones por incumplimiento.",
    aplicacionNica: "Base contable para cooperativas nicaragüenses: plan de cuentas específico (Certificados de Aportación 31111, Reservas Irrepartibles 312xx, Retorno Cooperativo 21811), asientos de constitución, distribución de excedentes, y tratamiento fiscal diferenciado asociados vs. terceros. Supervisión CONACOOP exige estados financieros auditados por CPA."
  },
  "LEY-499-EXCEDENTES": {
    id: "LEY-499-EXCEDENTES",
    titulo: "Ley 499 - Distribución de Excedentes y Reservas Irrepartibles",
    categoria: "Derecho Cooperativo y Economía Social",
    referencia: "Ley No. 499, Arts. 27-29, 35-37 / Reglamento de la Ley 499",
    resumen: "Detalla la destinación obligatoria de excedentes netos: Reserva Legal (mínimo 10% hasta alcanzar 50% del capital social), Fondo de Educación Cooperativa (5%), Fondo de Previsión Social (5%). El remanente (máximo 80%) se distribuye como retorno cooperativo proporcional a las operaciones de cada asociado con la cooperativa. Las reservas son irrepartibles e indivisibles; en disolución se destinan a otras cooperativas o fines cooperativos.",
    texto: "La distribución de excedentes es el acto que diferencia a la cooperativa de la sociedad mercantil. No hay dividendos por capital. El retorno premia el uso de los servicios cooperativos. Ejemplo: excedentes C$ 500,000 → Reserva Legal C$ 50,000 (10%), Educación C$ 25,000 (5%), Previsión C$ 25,000 (5%), Retorno asociados C$ 400,000 (80%).",
    aplicacionNica: "Asiento contable: DR Excedentes Netos (62011), CR Reserva Legal (31211), CR Fondo Educación (31221), CR Fondo Previsión (31231), CR Retorno Cooperativo por Pagar (21811). Retorno se paga en efectivo o abona a cuentas de ahorro/certificados de inversión."
  },
  "CONACOOP-REGLAMENTO": {
    id: "CONACOOP-REGLAMENTO",
    titulo: "Reglamento de la Ley 499 y Normas CONACOOP para Cooperativas",
    categoria: "Derecho Cooperativo y Economía Social",
    referencia: "Decreto Presidencial / Resoluciones CONACOOP / MEFCCA",
    resumen: "Desarrolla la Ley 499 en aspectos operativos: requisitos de constitución, estructura orgánica (Asamblea, Junta Directiva, Comité de Vigilancia, Gerencia), normas contables y de información financiera para cooperativas, límites de operaciones con asociados vs. terceros, capital mínimo por tipo de cooperativa, y procedimientos de inspección e intervención.",
    texto: "CONACOOP emite normas técnicas de contabilidad para cooperativas (plan de cuentas uniforme), exige estados financieros comparativos auditados anualmente, y regula los índices de solvencia y liquidez para cooperativas de ahorro y crédito (similar a Basel simplificado).",
    aplicacionNica: "Las cooperativas de ahorro y crédito deben mantener índice de solvencia patrimonial ≥ 10% (activos ponderados por riesgo) y liquidez ≥ 15% (activos líquidos / pasivos exigibles). Auditoría externa obligatoria por CPA con fianza CCPN."
  },

  // =========================================================================
  // LEY 917 — LEY DE ZONAS FRANCAS INDUSTRIALES DE EXPORTACIÓN
  // =========================================================================
  "LEY-917": {
    id: "LEY-917",
    titulo: "Ley No. 917 - Ley de Zonas Francas Industriales de Exportación",
    categoria: "Régimen Aduanero y Fiscal Especial",
    referencia: "Ley No. 917 / La Gaceta No. 123, 30 junio 2016 / CNZF - MHCP - DGI - DGA",
    resumen: "Régimen especial para empresas calificadas como Usuarios de Zonas Francas (industriales, de servicios, logísticos, tecnológicos) que exporten el 100% de su producción (o mínimo 80% para servicios). Otorga exenciones tributarias y aduaneras: IR 0% (exento) por 10-15 años prorrogables, IVA 0% en importaciones y compras locales de bienes/insumos, DAI 0% (Derecho Arancelario a la Importación), exención de impuestos municipales (IMI, patentes). Obliga a actuar como agente retenedor por pagos a terceros no acogidos al régimen. Regula la nacionalización de bienes (pago de tributos omitidos + intereses) si se venden en territorio nacional.",
    texto: "Art. 5: Calificación de Usuarios por el Consejo Nacional de Zonas Francas (CNZF): Industriales, Servicios, Logísticos, Tecnológicos, Comerciales.\nArt. 12-15: Beneficios fiscales: IR 0% (exento) primer período 10 años + 5 años prórroga; IVA 0% en importaciones (materias primas, maquinaria, equipo, repuestos) y compras locales a proveedores nacionales; DAI 0%; exención IMI y patentes municipales.\nArt. 18-20: Obligaciones: 100% exportación (industriales) / 80% (servicios); llevar contabilidad separada; reportes mensuales al CNZF; actuar como agente retenedor (retención IR 1-20% y IVA débito fiscal) por pagos a proveedores/terceros NO acogidos al régimen.\nArt. 25-28: Nacionalización: venta en territorio nacional requiere autorización CNZF y pago de IR, IVA, DAI omitidos + intereses moratorios. Pérdida de beneficios por incumplimiento.\nArt. 30-33: Régimen sancionador: multas, suspensión, revocación de calificación por CNZF.",
    aplicacionNica: "Contabilidad: cuentas separadas para operaciones Zona Franca vs. Nacional. IVA 0% en importaciones (DUCA-D con régimen ZF) no genera crédito fiscal (es exento, no gravado 0%). IR exento: no se presenta declaración anual IR mientras goce exención; sí se presentan retenciones practicadas a terceros. Nacionalización: DR Costo Activo / Gasto, CR Bancos (pago tributos + intereses), CR IVA Crédito Fiscal (si aplica tras nacionalización)."
  },
  "LEY-917-NACIONALIZACION": {
    id: "LEY-917-NACIONALIZACION",
    titulo: "Ley 917 - Nacionalización de Bienes en Zonas Francas",
    categoria: "Régimen Aduanero y Fiscal Especial",
    referencia: "Ley No. 917, Arts. 25-28 / CNZF - DGA - DGI",
    resumen: "Procedimiento para vender bienes (productos terminados, materia prima, maquinaria) en el territorio nacional: solicitud al CNZF, determinación de tributos omitidos (IR, IVA, DAI) calculados sobre el valor en aduana o valor de mercado, más intereses moratorios desde la fecha de ingreso a ZF. Una vez pagados, la mercancía queda nacionalizada y pierde el régimen ZF.",
    texto: "Nacionalización = Pago de: (1) IR omitido (30% sobre renta presunta o real), (2) IVA 15% sobre valor CIF + DAI, (3) DAI según partida arancelaria, (4) Intereses moratorios BCN desde fecha ingreso. Contabilidad: DR 12311/61111 Activo/Gasto, CR 11131 Bancos (pago total), CR 21541 IVA Débito Fiscal (si genera crédito posterior), CR 21911 Tributos por Pagar (IR/DAI).",
    aplicacionNica: "Común en empresas ZF que venden desperdicios, mermas, o reubican maquinaria al mercado local. Requiere planificación fiscal: el costo de nacionalización puede superar el margen de venta local."
  },

  // =========================================================================
  // LEY 550 — LEY DE ADMINISTRACIÓN FINANCIERA Y DEL RÉGIMEN PRESUPUESTARIO (MHCP)
  // =========================================================================
  "LEY-550": {
    id: "LEY-550",
    titulo: "Ley No. 550 - Ley de Administración Financiera y del Régimen Presupuestario",
    categoria: "Contabilidad Gubernamental y Finanzas Públicas",
    referencia: "Ley No. 550 / La Gaceta No. 215, 14 noviembre 2005 / MHCP - CGR - BCN",
    resumen: "Ley marco de las finanzas públicas de Nicaragua. Regula el Presupuesto General de la República (PGR), su formulación, aprobación (Asamblea Nacional), ejecución, control y evaluación. Establece los cuatro momentos del gasto público: (1) COMPROMISO: reserva presupuestaria al iniciar trámite contractual; (2) DEVENGADO: reconocimiento de la obligación de pago al recibir el bien/servicio; (3) ORDENAMIENTO: autorización de pago por la autoridad competente; (4) PAGADO: egreso de efectivo del Tesoro (BCN). Regula las Normas de Contabilidad Gubernamental (NCG) basadas en NICSP (Normas Internacionales de Contabilidad del Sector Público), el Plan de Cuentas Único del Sector Público, y la rendición de cuentas (Cuenta General de la República).",
    texto: "Art. 1-3: Principios: unidad, universalidad, anualidad, especificidad, equilibrio, transparencia, responsabilidad.\nArt. 15-20: Ciclo presupuestario: formulación (ene-jun), aprobación (jul-dic), ejecución (ene-dic), evaluación (ene-mar año siguiente).\nArt. 30-35: Momentos del gasto: Compromiso (reserva), Devengado (obligación), Ordenamiento (autorización), Pagado (efectivo). Cada momento tiene asiento contable distinto en la contabilidad gubernamental (cuentas de orden y reales).\nArt. 40-45: Contabilidad Gubernamental: Plan de Cuentas Único, NCG basadas en NICSP, libro diario, mayor, balance de comprobación, estados financieros del sector público.\nArt. 50-55: Tesorería General: Cuenta Única del Tesoro (CUT) en BCN, flujo de caja único, prohibido cuentas bancarias paralelas sin autorización.\nArt. 60-65: Endeudamiento público: autorización Asamblea Nacional, límites de endeudamiento, registro de deuda pública.\nArt. 70-75: Control interno, auditoría interna (UAI), rendición de cuentas a CGR, Cuenta General de la República.",
    aplicacionNica: "Contabilidad pública: Asientos por momentos: Compromiso (DR 511 Compromisos, CR 311 Disponibilidad Presupuestaria); Devengado (DR 611 Gasto Devengado, CR 211 Proveedores/Cuentas por Pagar); Ordenamiento (DR 211 Proveedores, CR 411 Órdenes de Pago); Pagado (DR 411 Órdenes de Pago, CR 111 Caja/BCN). NCG exigen reconocimiento por devengo, no por caja. Auditoría CGR bajo NAGUN."
  },
  "LEY-550-MOMENTOS-GASTO": {
    id: "LEY-550-MOMENTOS-GASTO",
    titulo: "Ley 550 - Momentos del Gasto Público y Asientos Contables Gubernamentales",
    categoria: "Contabilidad Gubernamental y Finanzas Públicas",
    referencia: "Ley No. 550, Arts. 30-35 / Normas de Contabilidad Gubernamental (NCG) / MHCP",
    resumen: "Detalle técnico de los 4 momentos con cuentas del Plan de Cuentas Único del Sector Público:\n1. COMPROMISO: Reserva de crédito presupuestario. Cuentas de orden: DR 5111 Compromisos por Contraer, CR 3111 Disponibilidad Presupuestaria.\n2. DEVENGADO: Recepción conforme del bien/servicio. Cuentas reales: DR 6111 Gastos Devengados (por naturaleza/función), CR 2111 Proveedores y Cuentas por Pagar.\n3. ORDENAMIENTO: Autorización de pago (Orden de Pago). DR 2111 Proveedores, CR 4111 Órdenes de Pago Emitidas.\n4. PAGADO: Egreso en BCN (Cuenta Única del Tesoro). DR 4111 Órdenes de Pago, CR 1111 Caja y Bancos (BCN).\nDiferencia con contabilidad privada: uso de cuentas de orden (compromiso, disponibilidad) y reconocimiento estricto por devengo.",
    texto: "Ejemplo compra medicamentos MINSA C$ 10M: Compromiso (DR 5111/CR 3111), Devengado recepción (DR 6111/CR 2111), Ordenamiento (DR 2111/CR 4111), Pagado BCN (DR 4111/CR 1111). Cada momento genera respaldo: orden de compra, acta de recepción, orden de pago, comprobante de egreso BCN.",
    aplicacionNica: "Obligatorio para todas las entidades del sector público (ministerios, alcaldías, entes descentralizados, empresas públicas). Base de la fiscalización CGR y de la Cuenta General de la República. Auditado bajo NAGUN."
  },
  "NCG-NICSP": {
    id: "NCG-NICSP",
    titulo: "Normas de Contabilidad Gubernamental (NCG) basadas en NICSP",
    categoria: "Contabilidad Gubernamental y Finanzas Públicas",
    referencia: "MHCP - Resoluciones Ministeriales / NICSP (IPSASB) / CGR",
    resumen: "Las NCG de Nicaragua adaptan las Normas Internacionales de Contabilidad del Sector Público (NICSP) emitidas por el IPSASB. Principales normas aplicadas: NICSP 1 (Presentación de Estados Financieros), NICSP 2 (Flujo de Efectivo), NICSP 3 (Políticas Contables, Cambios de Estimaciones y Errores), NICSP 9 (Ingresos de Operaciones de Intercambio), NICSP 11 (Obra en Curso), NICSP 17 (Bienes de Patrimonio Cultural), NICSP 21 (Deterioro de Activos No Generadores de Efectivo), NICSP 23 (Ingresos de Operaciones sin Intercambio - impuestos, transferencias), NICSP 31 (Instrumentos Financieros). Estados financieros obligatorios: Situación Financiera, Rendimiento Financiero, Cambios en Patrimonio Neto, Flujo de Efectivo, Comparación Presupuesto vs. Ejecutado, Notas.",
    texto: "Diferencias clave NICSP vs NIIF: (1) Patrimonio Neto vs Patrimonio (no hay 'capital social'); (2) Ingresos no intercambiados (impuestos, transferencias) NICSP 23; (3) Comparación Presupuesto vs Ejecutado obligatoria; (4) Activos de servicio público (infraestructura, patrimonio cultural) NICSP 17; (5) No hay impuesto diferido (entidades públicas no pagan IR).",
    aplicacionNica: "MHCP emite instructivos anuales de cierre contable y formato de estados financieros para la Cuenta General de la República. Auditores internos (UAI) y externos (CGR) verifican cumplimiento NCG/NICSP."
  },

  // =========================================================================
  // LEY 587 — LEY DE MERCADO DE CAPITALES DE NICARAGUA
  // =========================================================================
  "LEY-587-ART3": {
    id: "LEY-587-ART3",
    titulo: "Ley 587 Art. 3 - Definiciones: Valor, Oferta Pública, Emisor, Intermediario, Depositario Central",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Art. 3 / La Gaceta No. 221, 18 noviembre 2006 / SIBOIF - BVN - CENIVAL",
    resumen: "Define los conceptos fundamentales del mercado de valores nicaragüense: Valor (título valor, certificado, instrumento que representa derechos); Oferta Pública (invitación al público a suscribir/adquirir valores); Emisor (persona jurídica que emite valores); Intermediario (Puesto de Bolsa autorizado); Depositario Central (CENIVAL); Mercado Primario (colocación inicial) y Mercado Secundario (negociación BVN); Inversionista Calificado vs. Público en General.",
    texto: "Valor: título valor nominativo o al portador, en forma física o electrónica (cuenta-valor), que incorpora derechos de crédito, propiedad o participación. Oferta Pública: toda invitación dirigida a público indeterminado o determinable para suscribir/adquirir valores. Emisor: sociedades anónimas, cooperativas, fideicomisos, Estado (BCN, MHCP), entidades descentralizadas. Intermediario: Puesto de Bolsa (casa de bolsa) autorizado por SIBOIF. Depositario Central: CENIVAL, única entidad autorizada para llevar registro de tenencias.",
    aplicacionNica: "Base para determinar qué operaciones requieren registro SIBOIF (oferta pública) vs. colocación privada (exenta de registro). Define el perímetro de supervisión de la Intendencia de Valores."
  },
  "LEY-587-ART14": {
    id: "LEY-587-ART14",
    titulo: "Ley 587 Art. 14-16 - Registro de Valores de Oferta Pública ante la SIBOIF",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Arts. 14-16 / SIBOIF - Intendencia de Valores",
    resumen: "Procedimiento y requisitos para registrar valores de oferta pública: (1) Solicitud del emisor con prospecto de colocación; (2) Estados financieros auditados últimos 3 años (CPA con fianza CCPN); (3) Calificación de riesgo (opcional pero práctica de mercado); (4) Dictamen legal de cumplimiento; (5) Pago de derechos de registro. La SIBOIF tiene 30 días para resolver. El registro habilita la colocación en el mercado primario y la negociación en la BVN (mercado secundario).",
    texto: "Prospecto debe contener: descripción del emisor, destino de los fondos, factores de riesgo, derechos del tenedor, información financiera, calendario de pagos, cláusulas de aceleración, garantías (si las hay). Valores exentos de registro: colocaciones privadas a ≤ 35 inversionistas calificados, valores del Estado (BCN, MHCP), valores de organismos internacionales.",
    aplicacionNica: "Emisores nicaragüenses (ej. Grupo Pellas, Lafise, Banpro, ALBA, cooperativas grandes) registran papel comercial y bonos corporativos. Costos: derecho de registro SIBOIF ~0.05% nominal, calificación de riesgo (Fitch, PCR) ~C$ 150,000-300,000, estructuración legal."
  },
  "LEY-587-ART20": {
    id: "LEY-587-ART20",
    titulo: "Ley 587 Art. 20-22 - Información Continua y Hechos Relevantes del Emisor",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Arts. 20-22 / SIBOIF - BVN",
    resumen: "Deberes de información continua del emisor registrado: (1) Estados financieros auditados anuales (90 días post-cierre) e intermedios trimestrales (45 días); (2) Hechos relevantes (cambios en control, fusión, incumplimiento, modificación de estatutos, dividendos, cambio de auditores) en 24 horas; (3) Información a tenedores de valores (asambleas, pagos, reportes). Incumplimiento: multas, suspensión de cotización, revocación de registro. La BVN difunde la información en su sistema electrónico.",
    texto: "Hechos relevantes típicos: adquisición/venta activos >10% activo total, cambio de gerente general, incumplimiento de pago de capital/intereses, reestructuración de deuda, emisión de nuevos valores, cambio de calificación de riesgo. El emisor designa un Representante Bursátil ante la BVN/SIBOIF.",
    aplicacionNica: "Costo de cumplimiento anual: auditoría externa CPA (C$ 200,000-500,000), representación bursátil, publicación BVN. Sanciones por omisión: multas hasta 5% del valor de la emisión, suspensión de negociación."
  },
  "LEY-587-ART27": {
    id: "LEY-587-ART27",
    titulo: "Ley 587 Art. 27-30 - Régimen de Puestos de Bolsa (Casas de Bolsa)",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Arts. 27-30 / SIBOIF",
    resumen: "Requisitos para operar como Puesto de Bolsa: (1) Sociedad anónima constituida en Nicaragua; (2) Patrimonio neto mínimo C$ 10 millones (ajustable por SIBOIF); (3) Fondo de garantía en CENIVAL/BCN; (4) Segregación estricta de valores y efectivo de clientes (cuentas omnibus separadas); (5) Personal certificado (agentes de bolsa); (6) Sistemas de control de riesgos, lavado de activos (Ley 977/PLAFT), continuidad operativa. Funciones: recepción/transmisión/ejecución de órdenes, asesoría, colocación, custodia (a través de CENIVAL).",
    texto: "Puestos de Bolsa activos en Nicaragua: Puesto de Bolsa Lafise, Puesto de Bolsa BAC, Puesto de Bolsa Banpro, Puesto de Bolsa FICOHSA, Puesto de Bolsa ProCredit, entre otros. Supervisión continua SIBOIF: reportes mensuales de operaciones, capital, liquidez, segregación.",
    aplicacionNica: "Inversionistas (personas naturales/jurídicas) abren cuenta en un Puesto de Bolsa para operar en BVN. El puesto cobra comisión de corretaje (0.10%-0.50% monto operado) y custodias valores en CENIVAL."
  },
  "LEY-587-ART35": {
    id: "LEY-587-ART35",
    titulo: "Ley 587 Art. 35-38 - Funciones de la Bolsa de Valores de Nicaragua (BVN)",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Arts. 35-38 / BVN - SIBOIF",
    resumen: "BVN como mercado secundario autorizado: (1) Aprueba su reglamento interno (horarios, mecanismos de subasta, tipos de órdenes, circuitos de precios); (2) Listado y exclusión de valores (requisitos de dispersión, free float, información); (3) Sistema Electrónico de Negociación (SEN) para subasta continua; (4) Formación de precios de referencia (curva de rendimientos C$/US$); (5) Suspensión temporal de negociación por hechos relevantes o volatilidad extrema; (6) Difusión de información de mercado (precios, volúmenes, índices).",
    texto: "BVN opera subasta continua con apertura 9:00 am - cierre 1:00 pm (hora Nicaragua). Tipos de órdenes: límite, mercado, stop. Índices: INVANIC (índice general), INVANIC-CORP (corporativos), INVANIC-GOB (gubernamentales). Curva de rendimientos soberana (BCN/MHCP) y corporativa de referencia para tasas de descuento en VAN/WACC.",
    aplicacionNica: "Referencia de tasas para valoración de instrumentos financieros (NIIF 9 / Sección 11). Empresas usan curva BVN para determinar tasa efectiva de sus emisiones y para valorar inversiones en cartera."
  },
  "LEY-587-ART40": {
    id: "LEY-587-ART40",
    titulo: "Ley 587 Art. 40-43 - CENIVAL: Depositario Central de Valores",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Arts. 40-43 / CENIVAL - SIBOIF - BVN",
    resumen: "CENIVAL como depositario central único (DCV): (1) Lleva el registro de tenencias en cuenta-valor (dematerialización total); (2) Procesa liquidación Entrega contra Pago (DvP) T+1 o T+0 según instrumento; (3) Administra eventos corporativos: pago de cupones, amortizaciones, ejercicios de opciones, divisiones, conversiones; (4) Servicios de prenda/garantía sobre valores; (5) Información a emisores (lista de tenedores para asambleas, pagos). Garantiza inmaterialidad, fungibilidad y trazabilidad de los valores.",
    texto: "Ciclo DvP en CENIVAL: (1) Orden de compra/venta ejecutada en BVN → (2) Instrucción de liquidación a CENIVAL → (3) Bloqueo valores vendedor / bloqueo efectivo comprador → (4) Simultaneidad: transferencia valores ↔ transferencia efectivo (BCN/Cuenta Única) → (5) Desbloqueo y confirmación. Elimina riesgo de liquidación (Herstatt).",
    aplicacionNica: "Contabilidad de liquidación: Día D (operación BVN), Día D+1 (liquidación CENIVAL/BCN). Emisores pagan cupones/amortizaciones a CENIVAL → CENIVAL distribuye a tenedores según registro. Costos: custodia anual ~0.02% valor custodiado, liquidación por operación ~C$ 50-100."
  },
  "LEY-587-ART58": {
    id: "LEY-587-ART58",
    titulo: "Ley 587 Art. 58 - Exenciones Fiscales para Valores Registrados",
    categoria: "Mercado de Valores y Bursátil",
    referencia: "Ley No. 587, Art. 58 / Ley 822 Art. 87 / DGI - SIBOIF",
    resumen: "Exención de impuestos municipales y nacionales para la emisión, colocación, negociación, transferencia y liquidación de valores registrados en la SIBOIF. Incluye: exención de timbre fiscal, impuesto de registro, IVA en comisiones de bolsa/estructuración, impuesto municipal (IMI) sobre operaciones bursátiles. EXCEPCIÓN: la retención definitiva del IR sobre Rentas de Capital (15%, Art. 87 Ley 822) SÍ se aplica a los rendimientos (intereses, descuentos, ganancias en reportos, dividendos) percibidos por personas jurídicas domiciliadas.",
    texto: "Art. 58 Ley 587: 'Están exentos de todo impuesto municipal y nacional los actos, contratos y operaciones relativos a la emisión, colocación, negociación, transferencia y liquidación de valores registrados...' La retención IR 15% (Art. 87 LCT) es el único tributo que grava el rendimiento financiero del tenedor. El emisor deduce gasto financiero bruto (Art. 39 LCT).",
    aplicacionNica: "Reduce costos de emisión: no hay IVA 15% en comisión estructuración/bolsa, no hay timbre en escrituras de emisión. Pero el inversor recibe rendimiento neto de retención 15% definitivo. Clave para cálculo de TIR neta post-impuesto en decisiones de inversión."
  }
};
