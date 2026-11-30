// src/data/normativa/niifNic.js
// Compendio Integral de Normas Internacionales de Información Financiera (NIIF Plenas y NIIF para PYMES)
// Adoptadas en Nicaragua por el Colegio de Contadores Públicos de Nicaragua (CCPN)

export const niifPymesNicaragua = {
  // 1. MARCO CONCEPTUAL
  "NIIF-MC": {
    id: "NIIF-MC",
    titulo: "Marco Conceptual para la Información Financiera",
    categoria: "NIIF / Marco Conceptual",
    referencia: "Marco Conceptual IASB (Adoptado por CCPN Nicaragua) / Sección 2 NIIF PYMES",
    resumen: "Define el objetivo de la información financiera, las características cualitativas (relevancia y representación fiel) y los elementos esenciales: Activo (control de recursos), Pasivo (obligación presente), Patrimonio, Ingresos y Gastos.",
    texto: "• Activo: Recurso económico presente controlado por la entidad como resultado de sucesos pasados. Un recurso económico es un derecho que tiene el potencial de producir beneficios económicos.\n• Pasivo: Obligación presente de la entidad de transferir un recurso económico como resultado de sucesos pasados.\n• Patrimonio: Parte residual de los activos de la entidad una vez deducidos todos sus pasivos.\n• Ingresos: Incrementos en los activos o disminuciones en los pasivos que dan lugar a incrementos en el patrimonio, distintos de los aportes de los socios.\n• Gastos: Disminuciones en los activos o incrementos en los pasivos que dan lugar a disminuciones en el patrimonio, distintos de las distribuciones a los socios.",
    aplicacionNica: "Base técnica suprema de la contabilidad en Nicaragua. Fundamenta la Ecuación Contable básica (Activo = Pasivo + Capital) obligatoria ante el Registro Mercantil, la DGI y el sistema financiero nacional."
  },

  // 2. NIIF 18 (2027) / PRESENTACIÓN
  "NIIF-18-2027": {
    id: "NIIF-18-2027",
    titulo: "NIIF 18: Presentación e Información a Revelar en los Estados Financieros (Vigencia 2027)",
    categoria: "NIIF Full / Actualización 2027",
    referencia: "NIIF 18 (IASB) - Reemplaza a la NIC 1 a partir del 01/01/2027 / Sección 5 NIIF PYMES",
    resumen: "Reestructura el Estado de Resultados en 5 categorías obligatorias (Operación, Inversión, Financiación, Impuestos a las Ganancias y Operaciones Discontinuadas) e introduce 2 subtotales obligatorios.",
    texto: "1. Cinco Categorías Obligatorias: Operación (giro principal), Inversión (activos financieros independientes y asociadas), Financiación (deuda y pasivos financieros), Impuestos a las Ganancias (IR corriente y diferido) y Operaciones Discontinuadas.\n2. Dos Subtotales Obligatorios: 'Resultado de Operación' (Operating Profit) y 'Resultado antes de Financiación e Impuestos a las Ganancias'.\n3. Clasificación de Gastos de Operación: Se permite elegir entre Naturaleza o Función. Si se presenta por Función, el §78 exige OBLIGATORIAMENTE revelar en una nota única el desglose por naturaleza de las depreciaciones, amortizaciones y beneficios a empleados (nómina e INSS/INATEC).\n4. Medidas de Desempeño de la Gerencia (MPM): Regula métricas como el EBITDA, obligando a conciliarlas formalmente en notas con los subtotales oficiales.\n5. Flujo de Efectivo Indirecto: Fija el 'Resultado de Operación' como punto de partida único y obligatorio.",
    aplicacionNica: "Vigente desde enero 2027 para grupos corporativos bajo NIIF Plenas en Nicaragua. Obliga a los ERP y sistemas contables a parametrizar cuentas con doble etiqueta: centro de costo funcional y cuenta natural de gasto para armonizar con el Art. 39 de la Ley 822."
  },

  // 3. NIC 7 / SECCIÓN 7 - FLUJOS DE EFECTIVO
  "NIC-7-NIIF": {
    id: "NIC-7-NIIF",
    titulo: "NIC 7 / Sección 7: Estado de Flujos de Efectivo",
    categoria: "NIIF / Estados Financieros",
    referencia: "NIC 7 (NIIF Plenas) / Sección 7 (NIIF para las PYMES)",
    resumen: "Clasifica los cobros y pagos de efectivo durante el ejercicio en 3 actividades fundamentales: Operación, Inversión y Financiación, permitiendo el Método Directo o Indirecto.",
    texto: "• Equivalentes de Efectivo: Inversiones a muy corto plazo de gran liquidez con vencimiento no mayor a 90 días desde su adquisición, sin riesgo significativo de cambio en su valor.\n• Actividades de Operación: Flujos procedentes de las principales actividades generadoras de ingresos (cobros a clientes, pagos a proveedores, planillas e impuestos).\n• Actividades de Inversión: Adquisición y desapropiación de activos a largo plazo (PPE, intangibles).\n• Actividades de Financiación: Flujos derivados de préstamos bancarios, aportes de capital y pago de dividendos.\nMétodos para Operación: Directo (revela clases brutas de cobros y pagos) e Indirecto (inicia con el resultado operativo ajustado por partidas no monetarias y variaciones de capital de trabajo).",
    aplicacionNica: "Exigido por la SIBOIF y bancos comerciales en Nicaragua (Banpro, BAC, Lafise, BDF) para el análisis crediticio corporativo y evaluación de solvencia real."
  },

  // 4. NIC 2 / SECCIÓN 13 - INVENTARIOS
  "NIC-2-NIIF": {
    id: "NIC-2-NIIF",
    titulo: "NIC 2 / Sección 13: Inventarios (Valuación y VNR)",
    categoria: "NIIF / Activos",
    referencia: "NIC 2 (NIIF Plenas) / Sección 13 (NIIF para las PYMES)",
    resumen: "Regula el costo de adquisición y transformación de inventarios, la medición obligatoria al menor entre el Costo y el Valor Neto Realizable (VNR) y los métodos de costeo permitidos.",
    texto: "• Costo de los Inventarios: Comprende el precio de compra, aranceles de importación (DAI/ISC), transporte y almacenamiento directamente atribuibles, deducidos los descuentos comerciales.\n• Valor Neto Realizable (VNR): Precio estimado de venta en el curso ordinario del negocio menos los costos estimados para terminar su producción y llevar a cabo la venta.\n• Fórmulas de Costo Permitidas: PEPS (FIFO) o Costo Promedio Ponderado. Se prohíbe el método UEPS (LIFO).\n• Deterioro: Si Costo > VNR, la diferencia se reconoce inmediatamente como gasto de deterioro en resultados.",
    aplicacionNica: "Armoniza con el Art. 48 de la Ley 822 (LCT), que en Nicaragua únicamente autoriza PEPS y Costo Promedio Ponderado para fines fiscales. La destrucción de inventario por merma u obsolescencia requiere acta notarial o presencia de un delegado fiscal de la DGI (Art. 39 LCT)."
  },

  // 5. NIC 16 / SECCIÓN 17 - PROPIEDAD, PLANTA Y EQUIPO
  "NIC-16-NIIF": {
    id: "NIC-16-NIIF",
    titulo: "NIC 16 / Sección 17: Propiedades, Planta y Equipo (PPE)",
    categoria: "NIIF / Activos",
    referencia: "NIC 16 (NIIF Plenas) / Sección 17 (NIIF para las PYMES)",
    resumen: "Reconocimiento inicial al costo, desembolsos capitalizables vs gastos de mantenimiento, depreciación por componentes a lo largo de la vida útil económica y baja en cuentas.",
    texto: "• Reconocimiento Inicial: Se mide por su costo, que incluye el precio de adquisición, aranceles, costos de preparación del emplazamiento y costos estimados de desmantelamiento.\n• Depreciación por Componentes: Cada parte de un elemento de PPE con un costo significativo en relación con el costo total debe depreciarse de forma separada.\n• Terrenos: Tienen vida ilimitada y no se deprecian, salvo canteras o vertederos.\n• Medición Posterior: Modelo del Costo o Modelo de Revaluación con amortización sistemática del valor residual.",
    aplicacionNica: "Difiere de las tasas de depreciación fiscal del Art. 44 del Reglamento de la Ley 822 (Edificios 20 años, Maquinaria 10 años, Vehículos 5 años, Equipos de cómputo 2 años). La divergencia entre la vida útil técnica NIIF y la fiscal genera diferencias temporarias e impuesto diferido."
  },

  // 6. NIC 36 / SECCIÓN 27 - DETERIORO DEL VALOR DE ACTIVOS
  "NIC-36-NIIF": {
    id: "NIC-36-NIIF",
    titulo: "NIC 36 / Sección 27: Deterioro del Valor de los Activos",
    categoria: "NIIF / Activos",
    referencia: "NIC 36 (NIIF Plenas) / Sección 27 (NIIF para las PYMES)",
    resumen: "Procedimientos para asegurar que los activos no estén contabilizados por encima de su Importe Recuperable (el mayor entre Valor Razonable menos costos de venta y Valor en Uso).",
    texto: "• Importe Recuperable: El mayor entre el Valor Razonable menos los Costos de Venta y el Valor en Uso.\n• Valor en Uso: Valor presente de los flujos de efectivo futuros estimados que se espera obtener del activo o de una Unidad Generadora de Efectivo (UGE) mediante su explotación continuada y enajenación final.\n• Pérdida por Deterioro: Si Valor en Libros > Importe Recuperable, se reduce el activo reconociendo el gasto en resultados inmediatamente.\n• UGE: Grupo identificable de activos más pequeño que genera entradas de efectivo en gran medida independientes.",
    aplicacionNica: "Aplicable en Nicaragua al evaluar plantas industriales, beneficios de café o flotas de transporte afectadas por obsolescencia tecnológica, desastres naturales o cambios drásticos en la demanda de mercado."
  },

  // 7. NIC 38 / SECCIÓN 18 - ACTIVOS INTANGIBLES
  "NIC-38-NIIF": {
    id: "NIC-38-NIIF",
    titulo: "NIC 38 / Sección 18: Activos Intangibles",
    categoria: "NIIF / Activos",
    referencia: "NIC 38 (NIIF Plenas) / Sección 18 (NIIF para las PYMES)",
    resumen: "Reconocimiento y medición de activos no monetarios sin sustancia física: software informático, licencias, marcas, patentes y concesiones con vida útil finita o indefinida.",
    texto: "• Criterios de Reconocimiento: Identificable (separable o derivado de derechos contractuales/legales), control sobre el recurso y probabilidad de beneficios económicos futuros medibles con fiabilidad.\n• Fase de Investigación vs Desarrollo: Los gastos de investigación siempre se reconocen en resultados del periodo; los costos de desarrollo pueden capitalizarse si cumplen viabilidad técnica y comercial estricta.\n• Amortización: Los intangibles con vida útil finita se amortizan sistemáticamente; los de vida indefinida se someten anualmente a prueba de deterioro (NIC 36).",
    aplicacionNica: "En Nicaragua es común en licencias de sistemas ERP (SAP, Softland) y patentes farmacéuticas. Fiscalmente se amortizan según la duración del contrato o vida útil pactada."
  },

  // 8. NIIF 16 / SECCIÓN 20 - ARRENDAMIENTOS
  "NIIF-16-NIIF": {
    id: "NIIF-16-NIIF",
    titulo: "NIIF 16 / Sección 20: Arrendamientos (Derecho de Uso)",
    categoria: "NIIF / Pasivos y Activos",
    referencia: "NIIF 16 (NIIF Plenas) / Sección 20 (NIIF para las PYMES)",
    resumen: "Elimina la clasificación fuera de balance para el arrendatario en NIIF Plenas, obligando a reconocer un Activo por Derecho de Uso y un Pasivo por Arrendamiento medido al valor presente.",
    texto: "• Modelo Único para el Arrendatario: Se reconoce en el balance un 'Activo por Derecho de Uso' y un 'Pasivo por Arrendamiento' descontando los cánones futuros a la tasa implícita o incremental de financiamiento.\n• Excepciones: Arrendamientos a corto plazo (plazo $\\le$ 12 meses) y arrendamientos de activos de bajo valor (tablets, PCs personales), cuyos cánones van directamente al gasto lineal.\n• NIIF PYMES (Sec. 20): Mantiene la dualidad tradicional entre Arrendamiento Operativo (gasto del periodo) y Arrendamiento Financiero (activación en balance).",
    aplicacionNica: "De gran relevancia en Nicaragua para cadenas comerciales y sucursales bancarias que operan en inmuebles arrendados en Managua y cabeceras departamentales. Fiscalmente la DGI acepta la deducción del canon pagado (Art. 39 LCT)."
  },

  // 9. NIIF 15 / SECCIÓN 23 - INGRESOS ORDINARIOS
  "NIIF-15-NIIF": {
    id: "NIIF-15-NIIF",
    titulo: "NIIF 15 / Sección 23: Ingresos de Actividades Ordinarias",
    categoria: "NIIF / Resultados",
    referencia: "NIIF 15 (NIIF Plenas) / Sección 23 (NIIF para las PYMES)",
    resumen: "Modelo de los 5 pasos para el reconocimiento de ingresos basado en la transferencia del control de bienes o servicios comprometidos con clientes.",
    texto: "El modelo integral de 5 pasos:\n1. Identificar el contrato con el cliente.\n2. Identificar las obligaciones de desempeño separadas en el contrato.\n3. Determinar el precio de la transacción (considerando contraprestaciones variables y descuentos).\n4. Asignar el precio de la transacción entre las obligaciones de desempeño según sus precios de venta independientes.\n5. Reconocer el ingreso cuando (o a medida que) la entidad satisface una obligación de desempeño mediante la transferencia del control del bien o servicio.\n• Anticipos de Clientes: Constituyen pasivos contractuales hasta que se entrega la mercadería o se presta el servicio.",
    aplicacionNica: "Evita reconocer ingresos anticipados antes de la entrega formal del bien o servicio. En Nicaragua, el devengo contable NIIF 15 armoniza con el Art. 11 de la LCT para la base del PMD y del IR de actividades económicas."
  },

  // 10. NIIF 9 / SECCIÓN 11 - INSTRUMENTOS FINANCIEROS
  "NIIF-9-NIIF": {
    id: "NIIF-9-NIIF",
    titulo: "NIIF 9 / Sección 11: Instrumentos Financieros y Cartera",
    categoria: "NIIF / Activos y Pasivos",
    referencia: "NIIF 9 (NIIF Plenas) / Sección 11 y 12 (NIIF para las PYMES)",
    resumen: "Clasificación y medición de activos y pasivos financieros a Costo Amortizado o Valor Razonable, y modelo de Pérdidas Crediticias Esperadas (PCE) para cartera de clientes.",
    texto: "• Clasificación de Activos Financieros: Basada en el modelo de negocio y las características de los flujos de efectivo contractuales (Costo Amortizado, VR con cambios en ORI o VR con cambios en Resultados).\n• Cuentas por Cobrar Comerciales: Se miden inicialmente a su valor razonable y posteriormente al costo amortizado menos el deterioro acumulado.\n• Modelo de Pérdida Crediticia Esperada (PCE): Requiere reconocer provisiones prospectivas por riesgo de crédito desde el origen de la cuenta por cobrar, sin esperar a que ocurra un evento de mora.",
    aplicacionNica: "Conciliación Fiscal obligatoria en Nicaragua: Mientras NIIF 9 exige provisionar la pérdida crediticia esperada estadística, la Ley 822 (Art. 39 num. 18) limita la deducción fiscal de provisiones de cartera a un máximo del 2% del saldo de clientes al cierre anual."
  },

  // 11. NIC 8 / SECCIÓN 10 - POLÍTICAS, ESTIMACIONES Y ERRORES
  "NIC-8-NIIF": {
    id: "NIC-8-NIIF",
    titulo: "NIC 8 / Sección 10: Políticas Contables, Estimaciones y Errores",
    categoria: "NIIF / Políticas Contables",
    referencia: "NIC 8 (NIIF Plenas) / Sección 10 (NIIF para las PYMES)",
    resumen: "Criterios para seleccionar y modificar políticas contables, tratamiento de cambios en estimaciones contables y corrección retroactiva de errores de ejercicios anteriores.",
    texto: "• Cambios en Políticas Contables: Se aplican de forma RETROACTIVA, reexpresando la información comparativa de periodos anteriores como si la nueva política se hubiese aplicado siempre.\n• Cambios en Estimaciones Contables (ej. vida útil de PPE o porcentaje de deterioro): Se aplican de forma PROSPECTIVA en el periodo corriente y periodos futuros, sin tocar saldos anteriores.\n• Corrección de Errores Materiales: Se corrigen con carácter RETROACTIVO en el primer juego de estados financieros autorizados tras descubrirse, ajustando saldos de apertura de Resultados Acumulados.",
    aplicacionNica: "Los errores contables de años prescritos o cerrados fiscalmente no se registran en los resultados del año corriente; se ajustan contra 'Resultados Acumulados' (31311) con notas explicativas para la DGI y auditores externos."
  },

  // 12. NIC 37 / SECCIÓN 21 - PROVISIONES Y CONTINGENCIAS
  "NIC-37-NIIF": {
    id: "NIC-37-NIIF",
    titulo: "NIC 37 / Sección 21: Provisiones, Pasivos y Activos Contingentes",
    categoria: "NIIF / Pasivos",
    referencia: "NIC 37 (NIIF Plenas) / Sección 21 (NIIF para las PYMES)",
    resumen: "Reconocimiento de provisiones (obligación presente, salida probable de recursos y cuantía medible con fiabilidad) frente al tratamiento de pasivos y activos contingentes.",
    texto: "• Criterios para Reconocer Provisión (Pasivo en Balance):\n1. La entidad tiene una obligación presente (legal o implícita) surgida de sucesos pasados.\n2. Es PROBABLE (más probable que ocurra a que no) que deba desprenderse de recursos económicos para cancelarla.\n3. Puede hacerse una estimación fiable del importe de la obligación.\n• Pasivo Contingente: Obligación posible o presente cuya salida de fondos no es probable o cuyo monto no puede medirse con fiabilidad. NO se reconoce en balance; se revela obligatoriamente en Notas.\n• Activos Contingentes: Nunca se reconocen en balance para evitar contabilizar ingresos no realizados; se revelan si la entrada de fondos es probable.",
    aplicacionNica: "Fundamental en Nicaragua para litigios laborales ante el MITRAB o juzgados del trabajo, garantías comerciales y reclamos tributarios ante el Tribunal Administrativo Tributario y Financiero (TATF)."
  },

  // 13. NIC 10 / SECCIÓN 32 - HECHOS POSTERIORES AL CIERRE
  "NIC-10-NIIF": {
    id: "NIC-10-NIIF",
    titulo: "NIC 10 / Sección 32: Hechos Ocurridos después del Periodo sobre el que se Informa",
    categoria: "NIIF / Estados Financieros",
    referencia: "NIC 10 (NIIF Plenas) / Sección 32 (NIIF para las PYMES)",
    resumen: "Diferencia entre hechos posteriores que implican ajuste en las cifras del balance frente a hechos que solo requieren revelación en notas antes de la autorización de los estados financieros.",
    texto: "• Hechos que IMPLICAN AJUSTE: Proporcionan evidencia adicional de condiciones que YA existían al final del periodo sobre el que se informa (ej. quiebra confirmada de un cliente moroso tras el 31 de diciembre, sentencia judicial firme de un litigio existente, determinación del costo de activos comprados antes del cierre).\n• Hechos que NO IMPLICAN AJUSTE: Indican condiciones que aparecieron DESPUÉS del periodo sobre el que se informa (ej. incendio de una bodega en febrero, devaluación monetaria extraordinaria, anuncios de fusiones o litigios nuevos). No se modifican las cifras del balance; se revelan con estimación de su impacto financiero.",
    aplicacionNica: "Regula el periodo clave entre el 31 de diciembre y la fecha de autorización de balances en marzo para presentar la declaración del IR anual ante la DGI."
  },

  // 14. NIC 12 / SECCIÓN 29 - IMPUESTO A LAS GANANCIAS DIFERIDO
  "NIC-12-NIIF": {
    id: "NIC-12-NIIF",
    titulo: "NIC 12 / Sección 29: Impuesto a las Ganancias e Impuesto Diferido",
    categoria: "NIIF / Impuestos",
    referencia: "NIC 12 (NIIF Plenas) / Sección 29 (NIIF para las PYMES)",
    resumen: "Tratamiento del impuesto corriente y del impuesto diferido generado por diferencias temporarias deducibles o imponibles entre la base contable y la base fiscal de activos y pasivos.",
    texto: "• Diferencias Temporarias Deducibles: Dan lugar a importes deducibles en periodos futuros cuando el activo se recupere o el pasivo se liquide $\\rightarrow$ Generan un 'Activo por Impuesto Diferido' (AID).\n• Diferencias Temporarias Imponibles: Dan lugar a importes imponibles en periodos futuros $\\rightarrow$ Generan un 'Pasivo por Impuesto Diferido' (PID).\n• Tasa de Medición: Se miden empleando las tasas impositivas que se espera aplicar en los periodos en los que se espere realizar el activo o pagar el pasivo (30% en Nicaragua según el Art. 52 LCT).\n• Diferencias Permanentes: Multas fiscales, gastos sin factura timbrada o donaciones no autorizadas; nunca revierten y NO generan impuesto diferido.",
    aplicacionNica: "Pilar esencial de la conciliación fiscal nicaragüense: vincula la contabilidad NIIF con el cálculo de la Renta Neta Imponible del Art. 39 y 52 de la Ley 822."
  },

  // =========================================================================
  // ALIASES DE RETROCOMPATIBILIDAD (Para que ningún enlace previo falle)
  // =========================================================================
  "NIIF-SEC2": {
    id: "NIIF-SEC2",
    titulo: "Sección 2: Conceptos y Principios Fundamentales (Marco Conceptual)",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 2 / Marco Conceptual IASB",
    resumen: "Establece los objetivos de los estados financieros, las características cualitativas y las definiciones de Activo, Pasivo, Patrimonio, Ingresos y Gastos.",
    texto: "Un activo es un recurso controlado por la entidad como resultado de sucesos pasados. Un pasivo es una obligación presente. Patrimonio es la parte residual de los activos una vez deducidos todos los pasivos.",
    aplicacionNica: "Base fundamental para clasificar el balance en Nicaragua."
  },
  "NIIF-SEC4": {
    id: "NIIF-SEC4",
    titulo: "Sección 4: Estado de Situación Financiera",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 4",
    resumen: "Regula la estructura del Balance General, distinguiendo partidas corrientes y no corrientes según su ciclo normal de 12 meses.",
    texto: "Una entidad presentará activos y pasivos corrientes y no corrientes como categorías separadas.",
    aplicacionNica: "Exigido por la banca nicaragüense y la DGI al 31 de diciembre."
  },
  "NIIF-SEC5": {
    id: "NIIF-SEC5",
    titulo: "Sección 5: Estado del Resultado Integral y Estado de Resultados",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 5",
    resumen: "Detalla la presentación de ingresos, costos financieros, gastos de administración y ventas, e impuesto sobre la renta.",
    texto: "Presentación del resultado integral en un único estado o en dos estados separados.",
    aplicacionNica: "Base para determinar la Utilidad antes de Impuestos para la conciliación fiscal con la Ley 822."
  },
  "NIIF-SEC7": {
    id: "NIIF-SEC7",
    titulo: "Sección 7: Estado de Flujos de Efectivo",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 7 / NIC 7",
    resumen: "Clasifica los flujos de efectivo por actividades de operación, inversión y financiación.",
    texto: "Suministra información sobre los cambios en el efectivo y sus equivalentes durante el periodo.",
    aplicacionNica: "Exigido por la SIBOIF y bancos en Nicaragua."
  },
  "NIIF-SEC13": {
    id: "NIIF-SEC13",
    titulo: "Sección 13: Inventarios",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 13 / NIC 2",
    resumen: "Norma la medición al menor entre costo y Valor Neto Realizable (VNR) mediante PEPS o Promedio.",
    texto: "Medición de inventarios al importe menor entre el costo y el precio de venta estimado menos costos de terminación y venta.",
    aplicacionNica: "Armoniza con el Art. 48 de la Ley 822 de Nicaragua."
  },
  "NIIF-SEC17": {
    id: "NIIF-SEC17",
    titulo: "Sección 17: Propiedades, Planta y Equipo",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 17 / NIC 16",
    resumen: "Reconocimiento, medición, depreciación y vida útil de activos tangibles.",
    texto: "Activos tangibles para uso en la producción o administración durante más de un periodo.",
    aplicacionNica: "Concilia con las tablas de depreciación del Art. 44 del Reglamento de la Ley 822."
  },
  "NIIF-SEC29": {
    id: "NIIF-SEC29",
    titulo: "Sección 29: Impuesto a las Ganancias",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 29 / NIC 12",
    resumen: "Reconocimiento de impuestos corrientes y diferidos generados por diferencias temporarias.",
    texto: "Reconocimiento de activos y pasivos por impuestos diferidos por diferencias entre base contable y fiscal.",
    aplicacionNica: "Base de la conciliación fiscal del IR en Nicaragua (Ley 822)."
  },

  // =========================================================================
  // NIIF PARA LAS PYMES - SECCIONES ADICIONALES (para que ninguna cita quede sin ficha)
  // =========================================================================
  "NIIF-SEC8": {
    id: "NIIF-SEC8",
    titulo: "Sección 8: Notas a los Estados Financieros",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 8",
    resumen: "Establece el contenido y orden mínimo de las notas a los estados financieros, que son parte integral e indivisible de los mismos (información de la entidad, bases de presentación, políticas contables, juicios y estimaciones, y desglose por partida).",
    texto: "Las notas a los estados financieros deben incluir:\n1. Información sobre la entidad: domicilio legal, forma jurídica, actividad principal, número de RUC y período cubierto.\n2. Bases de presentación: declaración de cumplimiento de NIIF para las PYMES, base de medición (costo histórico salvo excepciones) y moneda de presentación y funcional.\n3. Políticas contables significativas por cada partida material.\n4. Juicios y estimaciones clave de la gerencia.\n5. Desglose de partidas del balance y del estado de resultados.\n6. Revelaciones específicas: partes relacionadas, compromisos de capital, contingencias, eventos posteriores e impuestos diferidos.",
    aplicacionNica: "Exigido por la DGI y la banca nicaragüense en los estados financieros presentados al 31 de diciembre."
  },
  "NIIF-SEC10": {
    id: "NIIF-SEC10",
    titulo: "Sección 10: Políticas Contables, Estimaciones Contables y Errores",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 10 / NIC 8",
    resumen: "Criterios para seleccionar y modificar políticas contables, tratamiento de cambios en estimaciones contables y corrección retroactiva de errores de ejercicios anteriores.",
    texto: "• Cambios en políticas contables: se aplican de forma RETROACTIVA, reexpresando la información comparativa.\n• Cambios en estimaciones contables (vida útil de PPE, tasas de deterioro): se aplican de forma PROSPECTIVA en el período corriente y futuros.\n• Corrección de errores materiales: se corrige RETROACTIVAMENTE en el primer juego de estados financieros autorizados tras descubrirse, ajustando saldos de apertura de Resultados Acumulados.",
    aplicacionNica: "Los errores de años fiscales prescritos se ajustan contra Resultados Acumulados con nota explicativa para la DGI y auditores externos."
  },
  "NIIF-SEC11": {
    id: "NIIF-SEC11",
    titulo: "Sección 11: Instrumentos Financieros Básicos",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 11",
    resumen: "Clasificación y medición de instrumentos financieros básicos (cuentas por cobrar, préstamos, cuentas por pagar) a costo amortizado o valor razonable, y reconocimiento de deterioro de cartera.",
    texto: "Los instrumentos financieros básicos se miden inicialmente a precio de transacción y posteriormente a costo amortizado usando el método del interés efectivo, salvo que sea un instrumento sin interés a menos de un año. Las cuentas por cobrar comerciales se presentan netas de deterioro estimado.",
    aplicacionNica: "Base para la conciliación fiscal de cartera: la DGI limita la deducción fiscal de provisiones de cartera a un máximo del 2% del saldo de clientes (Art. 39 num. 18 Ley 822)."
  },
  "NIIF-SEC18": {
    id: "NIIF-SEC18",
    titulo: "Sección 18: Activos Intangibles distintos de la Plusvalía",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 18 / NIC 38",
    resumen: "Reconocimiento, amortización y deterioro de activos intangibles identificables sin sustancia física: software, licencias, patentes, marcas y concesiones de vida útil finita.",
    texto: "• Criterios de reconocimiento: identificable, control sobre el recurso y probabilidad de beneficios económicos futuros medibles con fiabilidad.\n• Bajo NIIF para las PYMES, todos los intangibles tienen vida útil finita (presunción de 10 años si no se puede estimar).\n• Amortización sistemática durante la vida útil estimada; método de línea recta salvo que otro refleje mejor el consumo de beneficios.\n• Prueba de deterioro cuando existen indicios (Sección 27).",
    aplicacionNica: "En Nicaragua es común en licencias de ERP y marcas registradas ante el registro de propiedad intelectual (MIFIC)."
  },
  "NIIF-SEC20": {
    id: "NIIF-SEC20",
    titulo: "Sección 20: Arrendamientos",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 20 / NIIF 16",
    resumen: "Clasificación dual del arrendatario entre arrendamiento operativo (gasto en línea recta) y arrendamiento financiero (activo y pasivo en balance).",
    texto: "• Arrendamiento financiero: transfiere sustancialmente riesgos y ventajas de la propiedad; se reconoce activo y pasivo al menor entre valor razonable y valor presente de los cánones.\n• Arrendamiento operativo: no se reconoce activo ni pasivo; el gasto es el canon en línea recta durante el plazo.\n• Medición posterior del pasivo financiero al método de interés efectivo.",
    aplicacionNica: "Fiscalmente, la DGI trata el arrendamiento financiero como compra a plazos (interés deducible, capital no) y el operativo como gasto deducible (Art. 38 LCT)."
  },
  "NIIF-SEC21": {
    id: "NIIF-SEC21",
    titulo: "Sección 21: Provisiones, Pasivos y Activos Contingentes",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 21 / NIC 37",
    resumen: "Reconocimiento de provisiones cuando exista obligación presente, salida probable de recursos y cuantía medible con fiabilidad; revelación de contingencias en notas.",
    texto: "• Se reconoce una provisión si: (1) hay obligación presente (legal o implícita) por sucesos pasados; (2) es probable una salida de recursos; y (3) se puede estimar fiablemente el importe.\n• Los pasivos contingentes y activos contingentes no se reconocen en balance; se revelan en notas cuando es probable.",
    aplicacionNica: "Fundamental para litigios laborales ante el MITRAB y reclamos tributarios ante el TATF en Nicaragua."
  },
  "NIIF-SEC28": {
    id: "NIIF-SEC28",
    titulo: "Sección 28: Beneficios a los Empleados",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 28 / NIC 19",
    resumen: "Contabilización de beneficios a corto plazo (salarios, vacaciones, aguinaldo), a largo plazo y por terminación de la relación laboral.",
    texto: "• Beneficios a corto plazo: se reconocen como gasto cuando el trabajador presta el servicio.\n• Compensaciones por terminación: se reconocen cuando la entidad está demostradamente obligada a rescindir el contrato o ofrecer incentivo a la salida voluntaria.\n• El aguinaldo y vacaciones se provisionan mensualmente (8.33% del salario).",
    aplicacionNica: "Armoniza con el Código del Trabajo (Ley 185): vacaciones (Art. 76), aguinaldo (Art. 93-98) e indemnización por antigüedad (Art. 45)."
  },
  "NIIF-SEC33": {
    id: "NIIF-SEC33",
    titulo: "Sección 33: Partes Relacionadas",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 33",
    resumen: "Revelación de relaciones y transacciones con partes relacionadas (socios, directivos, entidades del grupo) para evitar opacidad y conflictos de interés.",
    texto: "La entidad debe revelar: (a) la naturaleza de la relación con la parte relacionada; (b) el tipo y monto de las transacciones; (c) los saldos pendientes, términos y condiciones; y (d) cualquier garantía dada o recibida. Las transacciones deben ser a precios de mercado.",
    aplicacionNica: "Exigido por la DGI en la conciliación fiscal para evitar precios de transferencia no de mercado entre partes relacionadas."
  },
  // =========================================================================
  // NIC 19 - BENEFICIOS A LOS EMPLEADOS
  // =========================================================================
  "NIC-19": {
    id: "NIC-19",
    titulo: "NIC 19: Beneficios a los Empleados",
    categoria: "NIIF / Activos y Pasivos",
    referencia: "NIC 19 (NIIF Plenas)",
    resumen: "Contabilización de beneficios a corto plazo, beneficios post-empleo, otros beneficios a largo plazo y beneficios por terminación de la relación laboral.",
    texto: "• Beneficios a corto plazo (salarios, vacaciones, aguinaldo, primas): se reconocen como gasto del período en que el trabajador presta el servicio, sin actualizar.\n• Beneficios por terminación: se reconocen cuando la entidad está obligada a rescindir o ofrece una indemnización por salida voluntaria.\n• Las vacaciones y el aguinaldo acumulados se registran como pasivo por beneficios a empleados.",
    aplicacionNica: "Base del pasivo laboral contingente que toda empresa nicaragüense debe provisionar (vacaciones y aguinaldo al 8.33% mensual)."
  },
  "NIIF-SEC9": {
    id: "NIIF-SEC9",
    titulo: "Sección 9: Estados Financieros Consolidados y Separados",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 9 / NIIF 10",
    resumen: "Define las circunstancias en que una controladora debe presentar estados financieros consolidados, el criterio de control y los procedimientos de eliminación de saldos y transacciones intragrupo.",
    texto: "• Una controladora presentará estados financieros consolidados en los que consolide sus inversiones en subsidiarias cuando ejerza control (poder para dirigir políticas financieras y de operación).\n• Procedimiento de consolidación: combinar línea por línea activos, pasivos, patrimonio, ingresos y gastos; eliminar la inversión de la controladora contra su participación en el patrimonio de cada subsidiaria; eliminar íntegramente saldos, transacciones, ingresos y gastos intragrupo; y presentar la participación no controladora (PNC) por separado en el patrimonio y resultado.",
    aplicacionNica: "Aplica a grupos empresariales nicaragüenses con matrices y subsidiarias o sucursales; la consolidación es financiera y no consolida declaraciones del IR ante la DGI (cada sociedad tributa por separado)."
  },
  "NIIF-SEC19": {
    id: "NIIF-SEC19",
    titulo: "Sección 19: Combinaciones de Negocios y Plusvalía",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 19 / NIIF 3",
    resumen: "Establece la contabilización de las combinaciones de negocios mediante el método de adquisición, la medición de activos y pasivos identificables a valor razonable y el tratamiento de la plusvalía (goodwill).",
    texto: "• Toda combinación de negocios se contabiliza aplicando el método de la adquisición: identificar al adquirente, medir el costo de la combinación y distribuirlo entre los activos adquiridos y pasivos asumidos a su valor razonable en la fecha de adquisición.\n• La plusvalía se reconoce como activo cuando el costo excede la participación en el valor razonable neto; bajo NIIF para PYMES se amortiza sistemáticamente (vida útil máxima de 10 años si no es estimable fiablemente) y se somete a pruebas de deterioro (Sección 27).\n• Si el valor razonable neto supera el costo (compra en términos muy ventajosos), el exceso se reconoce inmediatamente en resultados.",
    aplicacionNica: "Clave en fusiones y adquisiciones societarias en Nicaragua; la amortización contable de la plusvalía requiere análisis de deducibilidad frente a la Ley 822 (LCT)."
  },
  "NIIF-SEC30": {
    id: "NIIF-SEC30",
    titulo: "Sección 30: Conversión de la Moneda Extranjera",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 30 / NIC 21",
    resumen: "Regula cómo incluir las transacciones en moneda extranjera y los negocios en el extranjero en los estados financieros, y cómo convertir los estados financieros a la moneda de presentación.",
    texto: "• Transacciones en moneda extranjera: se registran inicialmente aplicando el tipo de cambio de contado en la fecha de la transacción. Al cierre, las partidas monetarias se reconvierten al tipo de cambio de cierre llevando las diferencias a resultados.\n• Conversión a moneda de presentación: activos y pasivos se convierten al tipo de cambio de cierre; ingresos y gastos al tipo de cambio de la fecha de transacción (o promedio); patrimonio a tasa histórica; y las diferencias de cambio resultantes se reconocen en Otro Resultado Integral (ORI / Patrimonio).",
    aplicacionNica: "Imprescindible en Nicaragua por la dualidad Córdoba/Dólar (C$/US$), contratos con mantenimiento de valor y conversión usando el Tipo de Cambio Oficial del Banco Central de Nicaragua (BCN)."
  },
  "NIIF-SEC34": {
    id: "NIIF-SEC34",
    titulo: "Sección 34: Activos Biológicos",
    categoria: "NIIF para PYMES",
    referencia: "NIIF para las PYMES - Sección 34 / NIC 41 (NIIF Plenas)",
    resumen: "Regula el reconocimiento y medición de activos biológicos (plantaciones, cultivos, ganado, bosques) al Valor Razonable menos costos de venta, con los cambios en el valor reconocido en resultados del período.",
    texto: "• Definición: Un activo biológico es un animal o planta viva. Un producto agrícola es el producto cosechado de los activos biológicos de la entidad.\n• Reconocimiento: La entidad reconoce un activo biológico cuando controla el activo como resultado de sucesos pasados, es probable que se obtengan beneficios económicos futuros y el costo o valor razonable puede medirse con fiabilidad.\n• Medición Inicial y Posterior: Al Valor Razonable menos Costos de Venta (VR-CV) en cada fecha de cierre. La ganancia o pérdida neta por cambios en el VR-CV se reconoce en resultados del período.\n• Costo como excepción: Solo se usa el costo si el valor razonable no puede determinarse fiablemente (poco común en la práctica agrícola comercial).\n• Productos Agrícolas: Se miden al VR-CV en el momento de la cosecha; ese valor pasa a ser el costo inicial del inventario (Sección 13 / NIC 2).\n• Subvenciones Gubernamentales: Relacionadas con activos biológicos se reconocen en resultados cuando son exigibles (condicionales) o en el momento de la concesión (incondicionales).",
    aplicacionNica: "Fundamental en Nicaragua para el sector agropecuario (café, cacao, banano, ganado bovino, forestales). Cooperativas y empresas agroexportadoras bajo NIIF PYMES deben valorar plantaciones de café/cacao y hatos ganaderos al VR-CV cada 31 de diciembre, con impacto directo en resultado. La Sección 34 armoniza con la Ley 499 (Cooperativas) para el registro de activos biológicos en el patrimonio cooperativo."
  }
};
