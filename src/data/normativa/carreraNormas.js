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
  }
};
