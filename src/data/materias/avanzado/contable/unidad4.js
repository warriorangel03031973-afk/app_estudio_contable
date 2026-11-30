// src/data/materias/avanzado/contable/unidad4.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 4 – Activos Intangibles y Arrendamientos
// Sección 18 y 20 NIIF para PYMES, NIIF 16, Ley 822 Ley de Concertación Tributaria, Córdobas C$

export const unidad4 = {
  id: "av-cont-u4",
  numero: 4,
  titulo: "Activos Intangibles y Arrendamientos",
  subtitulo: "Activos Intangibles distintos de Plusvalía (Sección 18 NIIF PYMES / NIC 38) y Arrendamientos (Sección 20 NIIF PYMES vs NIIF 16) - Nicaragua C$",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Activos Intangibles distintos de la Plusvalía - Definición y Tres Criterios Esenciales (Sección 18 NIIF PYMES / NIC 38)\nLa Sección 18 de las NIIF para PYMES establece la contabilización de los activos intangibles distintos de la plusvalía (goodwill). Un activo intangible es un activo no monetario identificable, sin sustancia física, que la entidad mantiene para uso en la producción o suministro de bienes o servicios, para arrendamiento a terceros o para fines administrativos. Para que una partida califique como activo intangible y se reconozca en el Estado de Situación Financiera, DEBEN cumplirse simultáneamente TRES CRITERIOS ESENCIALES:\n\n(a) IDENTIFICABILIDAD: El activo es identificable si: (i) es separable, es decir, capaz de ser separado o dividido de la entidad y vendido, transferido, licenciado, arrendado o intercambiado, ya sea individualmente o junto con un activo, pasivo o contrato relacionado; O (ii) surge de derechos contractuales u otros derechos legales, independientemente de si esos derechos son transferibles o separables de la entidad o de otros derechos y obligaciones.\n\n(b) CONTROL: La entidad controla el activo si tiene la capacidad de obtener los beneficios económicos futuros que fluyen del recurso subyacente y puede restringir el acceso de otros a esos beneficios. El control usualmente emana de derechos legales (licencias, patentes, marcas registradas, franquicias, derechos de autor, software adquirido).\n\n(c) BENEFICIOS ECONÓMICOS FUTUROS: Se espera que el activo genere ingresos (ventas, regalías, arrendamientos), reduzca costos (eficiencia operativa por software ERP, automatización), o proporcione ventajas competitivas (marca, patente, know-how protegido) durante más de un ejercicio contable.\n\nEJEMPLOS VÁLIDOS DE ACTIVOS INTANGIBLES RECONOCIBLES (Sección 18 NIIF PYMES):\n• Licencias de software ERP, CRM, contable, de nómina adquiridas de terceros (costo de licencia + costos directamente atribuibles de implementación/parametrización que cumplen criterios de capitalización).\n• Patentes, modelos de utilidad, diseños industriales adquiridos o desarrollados externamente con derechos legales registrados.\n• Marcas comerciales, nombres comerciales, logotipos adquiridos (derechos de uso exclusivo registrados).\n• Franquicias y licencias de operación (derecho a operar bajo marca y sistema probado).\n• Derechos de autor, know-how, secretos comerciales adquiridos con protección legal.\n• Concesiones mineras, derechos de explotación, licencias de telecomunicaciones, permisos ambientales transferibles.\n• Listas de clientes, relaciones contractuales con clientes adquiridas en combinaciones de negocios.\n\nPARTIDAS PROHIBIDAS DE ACTIVAR (Sección 18.12 NIIF PYMES / NIC 38.54-57) - SE RECONOCEN COMO GASTO CUANDO SE INCURREN:\n• Plusvalía generada internamente (goodwill interno): No se reconoce como activo intangible.\n• Gastos de constitución, organización y puesta en marcha de la entidad (estatutos, registros mercantiles, honorarios notariales de constitución).\n• Gastos de capacitación y adiestramiento del personal (entrenamiento para operar software, maquinaria, procesos).\n• Gastos de publicidad, promoción y lanzamiento de nuevos productos o marcas (campañas de marketing, ferias, muestras gratis).\n• Gastos de investigación interna (fase de investigación - ver punto 2).\n• Gastos de desarrollo interno bajo NIIF para PYMES (ver punto 2 - diferencia clave con NIC 38 plenas).\n• Gastos de reubicación o reorganización de la entidad.\n• Marcas, catálogos, listas de clientes generados internamente (no comprados)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Normativa nicaragüense aplicable a Activos Intangibles (Ley 822, DGI, CCPN)",
      texto: "• Ley 822 Ley de Concertación Tributaria Art. 44 Reglamento: Establece tasas máximas de amortización fiscal para intangibles. Software y licencias: 20% anual (5 años). Patentes, marcas, franquicias: 10% anual (10 años). Concesiones: según plazo contractual o 10% el mayor.\n• Art. 43 LCT: Gastos no deducibles incluyen plusvalía interna, gastos de constitución, publicidad excesiva, capacitación no vinculada a producción. El exceso de amortización contable sobre fiscal genera diferencia temporaria → Activo/Pasivo Impuesto Diferido Sección 29 (30% IR).\n• CCPN Resoluciones: Adopción obligatoria Sección 18 NIIF PYMES. NIC 38 plenas solo para entidades obligadas a NIIF completas (bancos, aseguradoras, emisores valores).\n• Registro de Propiedad Intelectual (MIFIC/DPI): Patentes, marcas, derechos de autor deben registrarse para oponibilidad frente a terceros y prueba de control legal.",
      citas: ["LCT-ART43", "LCT-ART44", "LCT-ART52", "NIIF-SEC18", "NIC-38-NIIF", "CCPN-RES001-2011"]
    },
    {
      tipo: "parrafo",
      texto: "2. Fase de Investigación vs. Fase de Desarrollo: Tratamiento bajo NIIF para PYMES vs. NIIF Plenas (NIC 38)\nEste es un punto CRÍTICO de divergencia entre NIIF para PYMES (Sección 18) y NIIF Plenas (NIC 38).\n\nBAJO NIIF PARA PYMES (Sección 18.14-18.16): TODOS los desembolsos de investigación y desarrollo INTERNOS se reconocen COMO GASTO EN RESULTADOS cuando se incurren. NO existe la opción de capitalizar la fase de desarrollo. La Sección 18 establece explícitamente que no se aplican los criterios de capitalización de la fase de desarrollo de la NIC 38. Razón: Simplificación para PYMES, dificultad de medir fiablemente el valor recuperable de proyectos internos, y alineación con base fiscal (Art. 43 LCT: gastos de I+D internos no deducibles o con límites).\n\nDIFERENCIA CLAVE CON NIC 38 (NIIF PLENAS):\n• FASE DE INVESTIGACIÓN (NIC 38.54): Búsqueda original y planificada de nuevo conocimiento. Ejemplos: actividades para obtener nuevo conocimiento científico/técnico, búsqueda de alternativas, formulación/prueba de hipótesis. SIEMPRE GASTO en ambas normas.\n• FASE DE DESARROLLO (NIC 38.57): Aplicación de hallazgos de investigación a un plan/diseño para producción de materiales, dispositivos, procesos, sistemas nuevos/mejorados sustancialmente ANTES de producción/comercialización. NIC 38 PERMITE CAPITALIZAR si cumple 6 CRITERIOS RIGUROSOS:\n  1) Factibilidad técnica de completar el intangible para uso/venta.\n  2) Intención de completar y usar/vender.\n  3) Capacidad de usar/vender el intangible.\n  4) Demostración de cómo generará beneficios económicos futuros (mercado o utilidad interna).\n  5) Disponibilidad de recursos técnicos/financieros para completar y usar/vender.\n  6) Capacidad de medir fiablemente el gasto atribuible al intangible durante desarrollo.\n  SI CUMPLE LOS 6 -> Se capitaliza costo desarrollo (materiales, mano de obra directa, costos indirectos asignables). SI NO CUMPLE -> Gasto.\n\nBAJO NIIF PARA PYMES (Sección 18): DA IGUAL si cumple o no los 6 criterios. TODO gasto de desarrollo interno = GASTO DEL EJERCICIO. Solo se capitalizan intangibles ADQUIRIDOS DE TERCEROS (licencias, patentes compradas, franquicias, software externo).",
      citas: ["NIIF-SEC18", "NIC-38-NIIF"]
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Implicaciones prácticas en Nicaragua: Contable vs. Fiscal para I+D",
      texto: "1. CONTABLE (NIIF PYMES Sección 18): Todo I+D interno = Gasto 61111/61311. No hay activo intangible por desarrollo interno.\n2. FISCAL (Ley 822 Art. 43): Gastos de investigación y desarrollo internos NO SON DEDUCIBLES para IR (son gastos no deducibles), salvo que califiquen bajo incentivos específicos (Ley 344 Fomento Inversiones, turismo, zona franca).\n3. CONCILIACIÓN FISCAL: Gasto I+D contable = Gasto I+D fiscal (ambos no deducibles o ambos deducibles según incentivos) -> NO hay diferencia temporaria típica.\n4. EXCEPCIÓN: Si la empresa ADQUIERE un intangible en desarrollo de terceros (paga por patente en proceso, know-how), ese costo SÍ se capitaliza (Sección 18) y su amortización fiscal sigue Art. 44 (10% o 20% según tipo).\n5. SOFTWARE ERP: Licencia comprada = Capitalizable (costo licencia + implementación/parametrización directamente atribuible). Capacitación usuarios = Gasto. Mantenimiento anual = Gasto. Desarrollos internos a medida sobre ERP = Gasto (NIIF PYMES).",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Amortización y Vida Útil de Activos Intangibles (Sección 18 NIIF PYMES)\nTodos los activos intangibles bajo NIIF para PYMES se consideran de VIDA ÚTIL FINITA. No existe la categoría de vida útil indefinida que sí tiene NIC 38 plenas. La Sección 18.20 establece:\n\n• Si la vida útil puede estimarse con fiabilidad: Se amortiza sistemáticamente durante esa vida útil estimada.\n• Si NO puede estimarse con fiabilidad: Se PRESUME una vida útil de 10 AÑOS (presunción rebatible si hay evidencia de vida distinta).\n• MÉTODO DE AMORTIZACIÓN: El método debe reflejar el patrón en que la entidad espera consumir los beneficios económicos futuros del activo. Si no puede determinarse fiablemente, se usa el MÉTODO DE LÍNEA RECTA (constante cada período).\n• VALOR RESIDUAL: Se presume CERO para activos intangibles, salvo que: (a) exista compromiso de terceros para comprar el activo al final de su vida útil; O (b) exista mercado activo para el intangible que permita estimar valor residual. En práctica nicaragüense: Valor residual = C$ 0 para casi todos los intangibles.\n• REVISIÓN PERIÓDICA: Al menos anualmente se revisan: vida útil restante, método de amortización, valor residual. Cambios = Cambio en estimación contable (Sección 10) -> PROSPECTIVO.\n• DETERIORO (Sección 27): Los intangibles se someten a prueba de deterioro cuando hay indicios. Valor en libros > Importe recuperable -> Pérdida por deterioro en resultados.\n\nEJEMPLO VIDAS ÚTILES COMUNES EN NICARAGUA:\n• Software ERP, licencias informáticas: 3-5 años (obsolescencia tecnológica rápida).\n• Patentes: Menor entre vida legal (20 años desde solicitud) y vida económica estimada.\n• Marcas, franquicias: Plazo contractual de licencia/franquicia (típico 5-10 años renovables).\n• Concesiones, permisos: Plazo legal de la concesión.\n• Know-how, secretos comerciales: Vida útil económica estimada (3-7 años típicos)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Conciliación Fiscal Amortización Intangibles: Contable vs. Fiscal (Art. 44 Reglamento LCT)",
      texto: "PASOS CONCILIACIÓN ANUAL:\n1. Amortización CONTABLE: Costo capitalizable / Vida útil gerencial (método elegido, ej. línea recta).\n2. Amortización FISCAL: Tasas máximas Art. 44 Reglamento LCT (línea recta obligatoria):\n   - Software, programas de cómputo, licencias informáticas: 20% anual (5 años).\n   - Patentes, marcas, franquicias, know-how, derechos de autor: 10% anual (10 años).\n   - Concesiones, licencias, permisos: Según plazo contractual o 10% el mayor.\n3. Compare: Si Amort. Contable ≤ Amort. Fiscal -> 100% deducible. Si Amort. Contable > Amort. Fiscal -> Exceso = Gasto NO Deducible Art. 43 -> Diferencia temporaria deducible -> Activo por Impuesto Diferido 30%.\n4. Revele en notas: Política amortización por clase, vidas útiles, método, conciliación.\n\nEJEMPLO: Licencia ERP C$ 1,200,000. Contable: 4 años línea recta = C$ 300,000/año. Fiscal: 20% (5 años) = C$ 240,000/año. Contable > Fiscal -> Exceso C$ 60,000/año no deducible -> Activo Imp. Diferido C$ 18,000/año (30%).",
      citas: ["LCT-ART44", "LCT-ART52", "NIIF-SEC18", "NIIF-SEC29"]
    },
    {
      tipo: "parrafo",
      texto: "4. Arrendamientos: Sección 20 NIIF PYMES vs. NIIF 16 - Clasificación y Reconocimiento\nLa contabilización de arrendamientos presenta una DIFERENCIA FUNDAMENTAL entre NIIF para PYMES (Sección 20) y NIIF Plenas (NIIF 16).\n\nBAJO NIIF PARA PYMES (Sección 20) - ENFOQUE DE CLASIFICACIÓN DUAL:\nEl arrendatario clasifica cada arrendamiento en UNO DE DOS TIPOS según la transferencia sustancial de RIESGOS Y VENTAJAS INHERENTES A LA PROPIEDAD del activo subyacente:\n\nA) ARRENDAMIENTO FINANCIERO (Finance Lease): Transfiere sustancialmente TODOS los riesgos y ventajas inherentes a la propiedad. Indicadores típicos:\n• La propiedad se transfiere al arrendatario al final del plazo.\n• Opción de compra a precio ganga (bargain purchase option) que hace razonablemente seguro su ejercicio.\n• Plazo del arrendamiento cubre la mayor parte de la vida útil económica del activo (ej. ≥ 75%).\n• Valor presente de los pagos mínimos ≥ 90% del valor razonable del activo al inicio.\n• El activo es de naturaleza especializada que solo el arrendatario puede usar sin modificaciones mayores.\n\nRECONOCIMIENTO INICIAL (Arrendatario - Arrendamiento Financiero):\n• Activo por derecho de uso (o activo arrendado) = MENOR entre: (i) Valor razonable del activo al inicio; (ii) Valor presente de los pagos mínimos del arrendamiento (descontados a la tasa de interés implícita en el arrendamiento, o si no es determinable, a la tasa de endeudamiento incremental del arrendatario).\n• Pasivo por arrendamiento financiero = Mismo monto que el activo reconocido.\n• Medición posterior: Activo se deprecia (Sección 17) durante MENOR entre vida útil del activo y plazo del arrendamiento (si no hay transferencia de propiedad segura). Pasivo se amortiza con TASA DE INTERÉS EFECTIVA (interés = saldo pasivo inicial x tasa efectiva; capital = cuota - interés).\n\nB) ARRENDAMIENTO OPERATIVO (Operating Lease): NO transfiere sustancialmente los riesgos y ventajas. CUALQUIER arrendamiento que no califique como financiero.\n\nRECONOCIMIENTO (Arrendatario - Arrendamiento Operativo):\n• NO se reconoce activo ni pasivo en balance (off-balance sheet).\n• Gasto por arrendamiento = Cuotas de arrendamiento reconocidas en RESULTADOS en LÍNEA RECTA a lo largo del plazo del arrendamiento (salvo que otro método sistemático sea más representativo).\n• Pagos anticipados = Activo (Gastos pagados por anticipado). Pagos diferidos = Pasivo (Ingresos diferidos / Pasivo por arrendamiento operativo).\n\nARRENDADOR (Sección 20): Mantiene clasificación dual similar. Arrendamiento financiero: Reconoce activo financiero (crédito neto) = Valor presente pagos mínimos + valor residual no garantizado. Arrendamiento operativo: Mantiene activo en PPE, reconoce ingreso por arrendamiento en línea recta.\n\nBAJO NIIF 16 (NIIF PLENAS) - ENFOQUE DE DERECHO DE USO (Right-of-Use Model):\n• ELIMINA la clasificación dual para el arrendatario. TODOS los arrendamientos (con excepciones: corto plazo ≤ 12 meses, activos de bajo valor) se reconocen en balance.\n• Arrendatario reconoce: Activo por Derecho de Uso (RoU Asset) + Pasivo por Arrendamiento (Lease Liability).\n• Activo RoU = Valor presente pagos de arrendamiento + pagos anticipados + costos directos iniciales - incentivos recibidos.\n• Pasivo = Valor presente pagos de arrendamiento no pagados al inicio (descontados a tasa implícita o incremental).\n• Medición posterior: Activo RoU se deprecia (línea recta típica) durante MENOR entre vida útil activo y plazo arrendamiento. Pasivo se amortiza con interés efectivo.\n• Gasto en resultados = Depreciación activo RoU + Interés pasivo arrendamiento (frente a gasto único línea recta en operativo Sección 20).\n• Revelaciones extensivas: Plazos, opciones, tasas, flujos efectivo, vencimientos pasivo.\n\nIMPACTO EN NICARAGUA: Entidades bajo NIIF PYMES (mayoría PYMES) usan Sección 20 (clasificación dual). Entidades bajo NIIF Plenas (bancos, aseguradoras, emisores valores, grupos grandes) usan NIIF 16 (modelo derecho de uso). La DGI en conciliación fiscal Art. 52 exige conciliar gasto contable vs. deducción fiscal (arrendamientos financieros: capital no deducible, interés deducible; operativos: cuota deducible sujeta a límites Art. 43)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento fiscal de Arrendamientos en Nicaragua (Ley 822, DGI)",
      texto: "• ARRENDAMIENTO FINANCIERO (Sección 20): Para la DGI, es equivalente a compra a plazos. La parte de CAPITAL de la cuota NO ES DEDUCIBLE (es amortización de principal). La parte de INTERÉS SÍ ES DEDUCIBLE (gasto financiero) sujeta a límites de deducibilidad (Art. 43 LCT: intereses netos deducibles hasta 30% EBITDA o límites thin-cap si partes relacionadas). El activo se deprecia fiscalmente según Art. 44 (tasas máximas por clase).\n• ARRENDAMIENTO OPERATIVO (Sección 20): La cuota completa SÍ ES DEDUCIBLE como gasto de arrendamiento (Art. 38 LCT), salvo límites por pagos a partes relacionadas (precios de transferencia) o excesos no razonables.\n• IVA 15%: Aplica a TODAS las cuotas de arrendamiento (financiero u operativo) de bienes muebles/inmuebles en Nicaragua. El arrendador emite factura con IVA. El arrendatario acredita IVA crédito fiscal si es sujeto de crédito (11711).\n• RETENCIONES: Arrendamiento inmuebles a personas naturales no comerciantes -> Retención 1% Art. 51 LCT. Arrendamiento a no residentes -> Retención 15-25% según convenio.\n• NIIF 16 vs Sección 20: Bajo NIIF 16, el gasto se divide (depreciación RoU + interés). Fiscalmente, la DGI puede requerir separar componente financiero (interés deducible) vs. componente operativo (cuota deducible). Revele política en notas.",
      citas: ["LCT-ART38", "LCT-ART43", "LCT-ART44", "LCT-ART51", "LCT-ART52", "NIIF-SEC20", "NIIF-16-NIIF"]
    },
    {
      tipo: "modelo",
      componenteModelo: "intangibles-reconocimiento"
    },
    {
      tipo: "modelo",
      componenteModelo: "intangibles-amortizacion"
    },
    {
      tipo: "modelo",
      componenteModelo: "arrendamiento-financiero"
    },
    {
      tipo: "modelo",
      componenteModelo: "arrendamiento-operativo"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Adquisición de licencia de software contable ERP (precio, instalación/parametrización capitalizable vs. capacitación al personal llevada a gasto) y su amortización anual",
      enunciado: "La empresa 'Comercializadora del Sur S.A.' adquiere el 1 marzo 2025 una licencia perpetua de software ERP contable-financiero. Costos incurridos (C$):\n• Precio licencia perpetua (derecho de uso ilimitado en tiempo, 50 usuarios concurrentes): C$ 1,800,000\n• Servicios de implementación: Instalación servidor, configuración módulos (contabilidad, inventarios, facturación, nómina), migración datos históricos 3 años, parametrización planes de cuenta NIIF PYMES, pruebas integrales: C$ 650,000\n• Capacitación usuarios clave (contadores, jefes área, gerentes) - 80 horas presenciales: C$ 120,000\n• Capacitación usuarios finales (50 empleados) - 40 horas virtuales: C$ 60,000\n• Gastos de viaje y viáticos equipo implementador (proveedor externo): C$ 45,000\n• IVA 15% sobre todo lo anterior (empresa sujeta de crédito fiscal): C$ 401,250\n• Soporte técnico y actualizaciones Año 1 (renovación anual obligatoria): C$ 180,000 (pagado por adelantado)\nLa gerencia estima vida útil del ERP: 5 años (obsolescencia tecnológica). Valor residual: C$ 0. Amortización línea recta. Determine: (a) Costo capitalizable del intangible; (b) Partidas a gasto inmediato; (c) Amortización mensual 2025 (10 meses mar-dic); (d) Asientos de registro inicial y amortización mensual; (e) Conciliación fiscal Art. 44 (Software 20% anual).",
      explicacion: "ANÁLISIS CAPITALIZACIÓN (Sección 18 NIIF PYMES):\n\n(a) COSTO CAPITALIZABLE - Intangible 'Licencia ERP' (Cuenta 11911 Software/Licencias):\n1. Precio licencia perpetua: C$ 1,800,000 (derecho legal identificable, control, beneficios futuros).\n2. Implementación/parametrización directamente atribuible: C$ 650,000 (configuración, migración, pruebas indispensables para poner en operación).\n3. Gastos viaje/viáticos equipo implementador: C$ 45,000 (directamente atribuibles a la implementación).\nSUBTOTAL CAPITALIZABLE = C$ 2,495,000\n\n(b) PARTIDAS A GASTO INMEDIATO (Resultados 2025):\n4. Capacitación usuarios clave: C$ 120,000 -> 61311 Gastos Administración (Capacitación).\n5. Capacitación usuarios finales: C$ 60,000 -> 61311 Gastos Administración (Capacitación).\n   Sección 18.12: Gastos de capacitación para operar el activo = GASTO.\n6. Soporte técnico y actualizaciones Año 1: C$ 180,000 -> 11611 Gastos Pagados por Anticipado (servicio futuro), luego 61311 Gasto Admin mensual C$ 15,000. NO capitalizable (servicio distinto de la licencia).\n7. IVA 15% ACREDITABLE (C$ 401,250) -> 11711 IVA Crédito Fiscal. NO forma parte del costo.\n\n(c) AMORTIZACIÓN MENSUAL 2025:\nCosto capitalizable C$ 2,495,000 / Vida útil 5 años (60 meses) = C$ 41,583.33/mes.\n2025: Marzo a Diciembre = 10 meses x C$ 41,583.33 = C$ 415,833.33.\n\n(d) ASIENTOS:\n\n(e) CONCILIACIÓN FISCAL 2025 (Art. 44 Software 20% = 5 años):\nAmort. Contable 2025 (10 meses) = C$ 415,833. Amort. Fiscal 2025 = 20% x 2,495,000 x (10/12) = C$ 415,833. COINCIDEN -> 100% deducible. Sin diferencia temporaria.",
      asiento: [
        { "cuenta": "11911 - Software y Licencias (ERP) - COSTO CAPITALIZABLE", "debe": 2495000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (15% Acreditable)", "debe": 401250.00, "haber": 0 },
        { "cuenta": "61311 - Gastos Administración (Capacitación Usuarios Clave)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "61311 - Gastos Administración (Capacitación Usuarios Finales)", "debe": 60000.00, "haber": 0 },
        { "cuenta": "11611 - Gastos Pagados por Anticipado (Soporte Año 1)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores (Desembolso Total)", "debe": 0, "haber": 3256250.00 },
        { "cuenta": "--- AMORTIZACIÓN MENSUAL (Marzo-Diciembre 2025) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61111 - Gasto Amortización Software ERP", "debe": 41583.33, "haber": 0 },
        { "cuenta": "11991 - Amortización Acumulada Software [CR]", "debe": 0, "haber": 41583.33 }
      ],
      cuentasT: [
        { "cuenta": "11911 Software ERP (Costo)", "debe": ["2,495,000.00"], "haber": [], "saldo": "Deudor: C$ 2,495,000.00" },
        { "cuenta": "11711 IVA Crédito Fiscal", "debe": ["401,250.00"], "haber": [], "saldo": "Deudor: C$ 401,250.00" },
        { "cuenta": "61311 Gasto Capacitación Total", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "11611 Gastos Anticipados Soporte", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "11991 Amort. Acum. Software (31 dic 2025)", "debe": [], "haber": ["415,833.33"], "saldo": "Acreedor [CR]: C$ 415,833.33" },
        { "cuenta": "11911 Software Neto (31 dic 2025)", "debe": ["2,079,166.67"], "haber": [], "saldo": "Deudor: C$ 2,079,166.67" },
        { "cuenta": "61111 Gasto Amortización 2025", "debe": ["415,833.33"], "haber": [], "saldo": "Deudor: C$ 415,833.33" },
        { "cuenta": "--- CONCILIACIÓN FISCAL 2025 ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Amort. Contable = Amort. Fiscal = C$ 415,833", "debe": [], "haber": [], "saldo": "Diferencia temporaria = C$ 0" }
      ]
    },
    {
      titulo: "Caso 2: Tratamiento contable de desembolsos en fase de investigación y desarrollo de un nuevo producto bajo NIIF para PYMES",
      enunciado: "La empresa 'Laboratorios Farmacéuticos Nicaragüenses S.A.' incurs en los siguientes desembolsos durante 2025 para desarrollar un nuevo medicamento genérico (C$):\n\nFASE DE INVESTIGACIÓN (Enero-Junio 2025):\n• Búsqueda bibliográfica y estado del arte: C$ 85,000\n• Síntesis y prueba de 15 moléculas candidatas en laboratorio: C$ 420,000\n• Estudios preclínicos in vitro (toxicidad, estabilidad): C$ 280,000\n• Honorarios consultores científicos externos: C$ 150,000\n• Materiales y reactivos de laboratorio consumidos: C$ 180,000\n• Personal investigador (salarios + prestaciones INSS/INATEC): C$ 350,000\n\nFASE DE DESARROLLO (Julio-Diciembre 2025):\n• Escalamiento a planta piloto y validación proceso productivo: C$ 650,000\n• Estudios de bioequivalencia y biodisponibilidad (requisito regulatorio MINSA): C$ 900,000\n• Preparación expediente registro sanitario (dossier técnico): C$ 120,000\n• Ingeniería de empaque y etiquetado (normativa NM): C$ 85,000\n• Lotes de validación (3 lotes consecutivos GMP): C$ 400,000\n• Personal desarrollo (salarios + prestaciones): C$ 280,000\n• Maquinaria especializada adquirida EXCLUSIVAMENTE para este producto (vida útil 8 años, uso 100% producto): C$ 1,200,000\n\nBajo NIIF para PYMES (Sección 18), determine el tratamiento contable de CADA partida. Compare con el tratamiento bajo NIC 38 (NIIF Plenas) para la fase de desarrollo. Registre los asientos 2025.",
      explicacion: "TRATAMIENTO BAJO NIIF PARA PYMES (Sección 18) - REGLA GENERAL: TODOS los desembolsos de I+D INTERNOS = GASTO DEL EJERCICIO CUANDO SE INCURREN. No se capitaliza fase de desarrollo.\n\nASIENTOS 2025 (NIIF PYMES):\n\nGASTOS DE INVESTIGACION (Reconocidos en resultados enero-junio 2025):\n61111 Costo Producción / 61311 Gasto Admin I+D:\n- Búsqueda bibliográfica: C$ 85,000\n- Síntesis/prueba moléculas: C$ 420,000\n- Estudios preclínicos: C$ 280,000\n- Consultores científicos: C$ 150,000\n- Materiales/reactivos: C$ 180,000\n- Personal investigador: C$ 350,000\nTOTAL FASE INVESTIGACIÓN = C$ 1,465,000 -> GASTO 2025\n\nGASTOS DE DESARROLLO (Reconocidos en resultados julio-diciembre 2025):\n- Escalamiento planta piloto: C$ 650,000\n- Estudios bioequivalencia: C$ 900,000\n- Expediente registro sanitario: C$ 120,000\n- Ingeniería empaque: C$ 85,000\n- Lotes validación: C$ 400,000\n- Personal desarrollo: C$ 280,000\nTOTAL FASE DESARROLLO = C$ 2,435,000 -> GASTO 2025\n\nEXCEPCIÓN - MAQUINARIA ESPECIALIZADA (PPE, NO INTANGIBLE):\nLa maquinaria de C$ 1,200,000 SÍ se capitaliza como PPE (Sección 17) porque: (a) Es activo tangible identificable; (b) Control legal (factura, propiedad); (c) Beneficios futuros > 1 año. Se deprecia 8 años línea recta (VR 5%). Dep. 2025 (6 meses jul-dic) = (1,200,000 x 95% / 8) / 2 = C$ 71,250.\n\nTOTAL GASTO I+D RESULTADOS 2025 (NIIF PYMES) = C$ 1,465,000 + C$ 2,435,000 = C$ 3,900,000.\n\nCOMPARACIÓN NIC 38 (NIIF PLENAS) - FASE DESARROLLO:\nBajo NIC 38, la fase de desarrollo SÍ PODRÍA CAPITALIZARSE si cumple los 6 criterios:\n1) Factibilidad técnica: SÍ (lotes validación GMP exitosos).\n2) Intención completar/usar: SÍ (registro sanitario en trámite).\n3) Capacidad usar/vender: SÍ (planta validada).\n4) Beneficios futuros probables: SÍ (mercado genéricos Nicaragua/Centroamérica).\n5) Recursos disponibles: SÍ (financiamiento asegurado).\n6) Medición fiable gasto: SÍ (contabilidad de costos por proyecto).\nSI CUMPLE 6 -> Capitalizar C$ 2,435,000 como Intangible 'Desarrollo Medicamento', amortizar vida útil (ej. 10 años patente).\nBAJO NIIF PYMES: DA IGUAL -> GASTO TOTAL C$ 3,900,000.\n\nIMPACTO FISCAL (Ley 822 Art. 43): Gastos I+D internos NO DEDUCIBLES para IR (salvo incentivos Ley 344). Gasto contable = Gasto fiscal (no deducible) -> Sin diferencia temporaria típica. La maquinaria SÍ deprecia fiscal Art. 44 (Maquinaria 10% = 10 años).",
      asiento: [
        { "cuenta": "61111 - Gasto Investigación (Ene-Jun 2025)", "debe": 1465000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto Desarrollo (Jul-Dic 2025)", "debe": 2435000.00, "haber": 0 },
        { "cuenta": "12131 - Maquinaria Especializada Producto Nuevo (PPE)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores / 22111 Préstamos (Desembolsos I+D + Maquinaria)", "debe": 0, "haber": 5100000.00 },
        { "cuenta": "--- DEPRECIACIÓN MAQUINARIA (Jul-Dic 2025, 6 meses) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación Maquinaria Especializada", "debe": 71250.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 71250.00 }
      ],
      cuentasT: [
        { "cuenta": "61111 Gasto Investigación 2025", "debe": ["1,465,000.00"], "haber": [], "saldo": "Deudor: C$ 1,465,000.00" },
        { "cuenta": "61111 Gasto Desarrollo 2025", "debe": ["2,435,000.00"], "haber": [], "saldo": "Deudor: C$ 2,435,000.00" },
        { "cuenta": "TOTAL GASTO I+D RESULTADOS 2025", "debe": ["3,900,000.00"], "haber": [], "saldo": "Deudor: C$ 3,900,000.00 (NIIF PYMES)" },
        { "cuenta": "12131 Maquinaria Especializada (Costo)", "debe": ["1,200,000.00"], "haber": [], "saldo": "Deudor: C$ 1,200,000.00 (PPE, Sección 17)" },
        { "cuenta": "12191 Dep. Acum. Maquinaria (6m 2025)", "debe": [], "haber": ["71,250.00"], "saldo": "Acreedor [CR]: C$ 71,250.00" },
        { "cuenta": "Maquinaria Neto (31 dic 2025)", "debe": ["1,128,750.00"], "haber": [], "saldo": "Deudor: C$ 1,128,750.00" },
        { "cuenta": "--- COMPARACIÓN NIC 38 (NIIF PLENAS) ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Intangible Desarrollo (si califica 6 criterios)", "debe": ["2,435,000.00"], "haber": [], "saldo": "Deudor: C$ 2,435,000.00 (Capitalizable NIC 38)" },
        { "cuenta": "Gasto Investigación (siempre)", "debe": ["1,465,000.00"], "haber": [], "saldo": "Deudor: C$ 1,465,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Reconocimiento inicial de un Arrendamiento Financiero de maquinaria industrial (cálculo de valor presente de cánones anuales y registro de activo y obligación financiera)",
      enunciado: "La empresa 'Metalúrgica del Istmo S.A.' celebra el 1 enero 2025 un contrato de arrendamiento de una prensa hidráulica industrial con 'Leasing Industrial de Nicaragua S.A.'. Condiciones:\n• Valor razonable de la prensa al 1 ene 2025: C$ 4,500,000\n• Plazo del arrendamiento: 5 años (vida útil económica prensa: 8 años)\n• Cañones anuales pagaderos al FINAL de cada año (31 dic): C$ 1,150,000\n• Valor residual garantizado por el arrendatario: C$ 300,000 (pagadero al final del año 5 junto con último canon)\n• Tasa de interés implícita en el arrendamiento (conocida por arrendatario): 10% anual\n• No hay pagos anticipados, ni costos directos iniciales, ni incentivos recibidos.\n• Opción de compra al final: Precio ganga C$ 50,000 (hace razonablemente seguro ejercicio -> Arrendamiento Financiero).\n• IVA 15% aplica a cada canon (factura separada). Empresa sujeta de crédito fiscal.\n\nCalcule: (a) Valor presente de los pagos mínimos del arrendamiento (canones + valor residual garantizado) al 10%; (b) Compare con valor razonable; (c) Monto inicial de reconocimiento del activo y pasivo (menor de los dos); (d) Tabla de amortización del pasivo (método interés efectivo 10%); (e) Asientos de reconocimiento inicial 1 ene 2025 y primer pago 31 dic 2025 (separando capital, interés, IVA).",
      explicacion: "CÁLCULOS PREVIOS:\n\n(a) VALOR PRESENTE DE PAGOS MÍNIMOS (Tasa implícita 10%):\nPagos mínimos = 5 cánones C$ 1,150,000 + Valor residual garantizado C$ 300,000 (año 5).\nVP = 1,150,000 x [1 - (1.10)^-5] / 0.10 + 300,000 / (1.10)^5\nVP Anualidad 5 años 10% = 1,150,000 x 3.79079 = C$ 4,359,408\nVP Valor Residual = 300,000 / 1.61051 = C$ 186,276\nVP TOTAL PAGOS MÍNIMOS = 4,359,408 + 186,276 = C$ 4,545,684\n\n(b) COMPARACIÓN:\nValor Razonable = C$ 4,500,000\nVP Pagos Mínimos = C$ 4,545,684\nMENOR = C$ 4,500,000 (Valor Razonable)\n\n(c) RECONOCIMIENTO INICIAL 1 ENE 2025 (Sección 20 NIIF PYMES):\nActivo por Arrendamiento Financiero (o Derecho de Uso) = C$ 4,500,000\nPasivo por Arrendamiento Financiero = C$ 4,500,000\n\n(d) TABLA AMORTIZACIÓN PASIVO (Interés Efectivo 10% sobre saldo inicial):\nAño 1: Saldo Inicial 4,500,000 | Interés 10% = 450,000 | Canon 1,150,000 | Capital = 700,000 | Saldo Final 3,800,000\nAño 2: Saldo Inicial 3,800,000 | Interés 10% = 380,000 | Canon 1,150,000 | Capital = 770,000 | Saldo Final 3,030,000\nAño 3: Saldo Inicial 3,030,000 | Interés 10% = 303,000 | Canon 1,150,000 | Capital = 847,000 | Saldo Final 2,183,000\nAño 4: Saldo Inicial 2,183,000 | Interés 10% = 218,300 | Canon 1,150,000 | Capital = 931,700 | Saldo Final 1,251,300\nAño 5: Saldo Inicial 1,251,300 | Interés 10% = 125,130 | Canon 1,150,000 + VR 300,000 = 1,450,000 | Capital = 1,324,870 | Saldo Final ~0 (redondeo)\n\n(e) DEPRECIACIÓN ACTIVO: Vida útil 8 años > Plazo 5 años. Sin transferencia propiedad segura (opción ganga sí, pero se deprecia en plazo 5 años por prudencia). Dep. Anual = 4,500,000 / 5 = C$ 900,000. Dep. Mensual = C$ 75,000.\n\nIVA 15%: Cada canon C$ 1,150,000 + IVA C$ 172,500 = Pago total C$ 1,322,500. IVA acreditable 11711.",
      asiento: [
        { "cuenta": "12151 - Activo por Arrendamiento Financiero (Prensa Hidráulica)", "debe": 4500000.00, "haber": 0 },
        { "cuenta": "22151 - Pasivo por Arrendamiento Financiero", "debe": 0, "haber": 4500000.00 },
        { "cuenta": "--- PRIMER PAGO 31 DIC 2025 ---", "debe": 0, "haber": 0 },
        { "cuenta": "22151 - Pasivo Arrendamiento Financiero (Capital Año 1)", "debe": 700000.00, "haber": 0 },
        { "cuenta": "61311 - Gasto por Intereses Arrendamiento Financiero", "debe": 450000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (15% x 1,150,000)", "debe": 172500.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago total: 1,150,000 + 172,500)", "debe": 0, "haber": 1322500.00 },
        { "cuenta": "--- DEPRECIACIÓN MENSUAL 2025 (Ene-Dic) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación Activo Arrendado", "debe": 900000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Activo Arrendado [CR]", "debe": 0, "haber": 900000.00 }
      ],
      cuentasT: [
        { "cuenta": "12151 Activo Arrendamiento Financiero", "debe": ["4,500,000.00"], "haber": [], "saldo": "Deudor: C$ 4,500,000.00" },
        { "cuenta": "22151 Pasivo Arrendamiento Financiero (Inicial)", "debe": [], "haber": ["4,500,000.00"], "saldo": "Acreedor: C$ 4,500,000.00" },
        { "cuenta": "22151 Pasivo Arrendamiento (31 dic 2025)", "debe": ["700,000.00"], "haber": [], "saldo": "Acreedor: C$ 3,800,000.00" },
        { "cuenta": "61311 Gasto Intereses Arrendamiento 2025", "debe": ["450,000.00"], "haber": [], "saldo": "Deudor: C$ 450,000.00 (Deducible fiscal Art. 43 límites)" },
        { "cuenta": "12191 Dep. Acum. Activo Arrendado (2025)", "debe": [], "haber": ["900,000.00"], "saldo": "Acreedor [CR]: C$ 900,000.00" },
        { "cuenta": "Activo Arrendado Neto (31 dic 2025)", "debe": ["3,600,000.00"], "haber": [], "saldo": "Deudor: C$ 3,600,000.00" },
        { "cuenta": "11711 IVA Crédito Fiscal (2025)", "debe": ["172,500.00"], "haber": [], "saldo": "Deudor: C$ 172,500.00" }
      ]
    },
    {
      titulo: "Caso 4: Tabla de amortización y registro contable del primer pago anual de un Arrendamiento Financiero (separando abono a capital, gasto por intereses y depreciación del equipo)",
      enunciado: "Continuación del Caso 3. Al 31 diciembre 2025 (fin del Año 1), la empresa 'Metalúrgica del Istmo S.A.' debe registrar el primer pago anual del arrendamiento financiero de la prensa hidráulica. Datos recordatorios:\n• Activo reconocido 1 ene 2025: C$ 4,500,000 (menor entre VR C$ 4,500,000 y VP pagos C$ 4,545,684)\n• Pasivo reconocido 1 ene 2025: C$ 4,500,000\n• Canon anual: C$ 1,150,000 + Valor residual garantizado C$ 300,000 (solo año 5)\n• Tasa interés efectiva: 10% anual\n• Depreciación activo: Línea recta 5 años (plazo arrendamiento) = C$ 900,000/año\n• IVA 15% sobre canon: C$ 172,500 (acreditable)\n\nElabore: (a) Tabla de amortización completa 5 años; (b) Asiento detallado 31 dic 2025 separando: Abono a capital (reducción pasivo), Gasto por intereses (resultado), IVA crédito fiscal; (c) Asiento depreciación 2025; (d) Presentación en Estado Situación Financiera 31 dic 2025 (Corriente/No Corriente); (e) Conciliación fiscal: Interés deducible vs. Capital no deducible vs. Depreciación fiscal Art. 44 (Maquinaria 10%).",
      explicacion: "(a) TABLA AMORTIZACIÓN COMPLETA PASIVO ARRENDAMIENTO FINANCIERO (Interés Efectivo 10%):\n\n| Año | Saldo Inicial | Interés 10% | Canon + VR | Abono Capital | Saldo Final |\n|-----|---------------|-------------|------------|---------------|-------------|\n| 1   | 4,500,000     | 450,000     | 1,150,000  | 700,000       | 3,800,000   |\n| 2   | 3,800,000     | 380,000     | 1,150,000  | 770,000       | 3,030,000   |\n| 3   | 3,030,000     | 303,000     | 1,150,000  | 847,000       | 2,183,000   |\n| 4   | 2,183,000     | 218,300     | 1,150,000  | 931,700       | 1,251,300   |\n| 5   | 1,251,300     | 125,130     | 1,450,000* | 1,324,870     | ~0          |\n* Año 5 incluye canon C$ 1,150,000 + Valor Residual Garantizado C$ 300,000 = C$ 1,450,000\n\nTotales: Interés total 5 años = C$ 1,476,430 | Capital total = C$ 4,500,000 | Pagos totales = C$ 5,976,430\n\n(b) ASIENTO 31 DIC 2025 (PRIMER PAGO):\nDebe: 22151 Pasivo Arrendamiento Financiero (Capital Año 1) C$ 700,000\nDebe: 61311 Gasto por Intereses Arrendamiento Financiero C$ 450,000\nDebe: 11711 IVA Crédito Fiscal (15% x 1,150,000) C$ 172,500\nHaber: 11131 Bancos (Pago total canon + IVA) C$ 1,322,500\n\n(c) ASIENTO DEPRECIACIÓN 2025 (Acumulado 12 meses):\nDebe: 61111 Gasto Depreciación Activo Arrendado C$ 900,000\nHaber: 12191 Depreciación Acumulada Activo Arrendado [CR] C$ 900,000\n\n(d) PRESENTACIÓN ESTADO SITUACIÓN FINANCIERA 31 DIC 2025:\nPASIVO CORRIENTE: Porción capital año 2 = C$ 770,000 (cuenta 21351 Pasivo Arrendamiento Financiero CP)\nPASIVO NO CORRIENTE: Saldo restante = 3,800,000 - 770,000 = C$ 3,030,000 (cuenta 22151 Pasivo Arrendamiento Financiero LP)\nACTIVO NO CORRIENTE: Activo Arrendado Neto = Costo 4,500,000 - Dep. Acum. 900,000 = C$ 3,600,000 (cuenta 12151)\n\n(e) CONCILIACIÓN FISCAL 2025 (Ley 822):\n- Interés contable C$ 450,000 -> Gasto financiero DEDUCIBLE (sujeto límites Art. 43: intereses netos ≤ 30% EBITDA).\n- Capital C$ 700,000 -> NO DEDUCIBLE (amortización principal).\n- Depreciación contable C$ 900,000 (5 años = 20% anual).\n- Depreciación fiscal Art. 44 Maquinaria industrial = 10% anual (10 años) = C$ 450,000.\n- Contable (C$ 900,000) > Fiscal (C$ 450,000) -> Exceso C$ 450,000 NO DEDUCIBLE Art. 43.\n- Diferencia temporaria DEDUCIBLE = C$ 450,000 -> Activo por Impuesto Diferido 30% = C$ 135,000.",
      asiento: [
        { "cuenta": "22151 - Pasivo Arrendamiento Financiero LP (Reducción capital Año 1)", "debe": 700000.00, "haber": 0 },
        { "cuenta": "61311 - Gasto por Intereses Arrendamiento Financiero", "debe": 450000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal", "debe": 172500.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Canon 1,150,000 + IVA 172,500)", "debe": 0, "haber": 1322500.00 },
        { "cuenta": "61111 - Gasto Depreciación Activo Arrendado 2025", "debe": 900000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Activo Arrendado [CR]", "debe": 0, "haber": 900000.00 },
        { "cuenta": "--- RECLASIFICACIÓN PASIVO CORRIENTE/NO CORRIENTE 31 DIC 2025 ---", "debe": 0, "haber": 0 },
        { "cuenta": "22151 - Pasivo Arrendamiento Financiero LP", "debe": 770000.00, "haber": 0 },
        { "cuenta": "21351 - Pasivo Arrendamiento Financiero CP (Porción Año 2)", "debe": 0, "haber": 770000.00 },
        { "cuenta": "--- IMPUESTO DIFERIDO 2025 (Exceso Dep. Contable vs Fiscal) ---", "debe": 0, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% x 450,000)", "debe": 135000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso) / 21811 Pasivo Imp. Diferido", "debe": 0, "haber": 135000.00 }
      ],
      cuentasT: [
        { "cuenta": "22151 Pasivo Arrendamiento LP (31 dic 2025)", "debe": ["770,000.00"], "haber": ["4,500,000.00"], "saldo": "Acreedor: C$ 3,030,000.00 (No Corriente)" },
        { "cuenta": "21351 Pasivo Arrendamiento CP (31 dic 2025)", "debe": [], "haber": ["770,000.00"], "saldo": "Acreedor: C$ 770,000.00 (Corriente)" },
        { "cuenta": "PASIVO ARRENDAMIENTO TOTAL", "debe": [], "haber": ["3,800,000.00"], "saldo": "Acreedor: C$ 3,800,000.00" },
        { "cuenta": "12151 Activo Arrendado (Costo)", "debe": ["4,500,000.00"], "haber": [], "saldo": "Deudor: C$ 4,500,000.00" },
        { "cuenta": "12191 Dep. Acum. Activo Arrendado", "debe": [], "haber": ["900,000.00"], "saldo": "Acreedor [CR]: C$ 900,000.00" },
        { "cuenta": "ACTIVO ARRENDADO NETO", "debe": ["3,600,000.00"], "haber": [], "saldo": "Deudor: C$ 3,600,000.00 (No Corriente)" },
        { "cuenta": "61311 Gasto Intereses 2025", "debe": ["450,000.00"], "haber": [], "saldo": "Deudor: C$ 450,000.00 (Deducible fiscal)" },
        { "cuenta": "61111 Gasto Depreciación 2025", "debe": ["900,000.00"], "haber": [], "saldo": "Deudor: C$ 900,000.00" },
        { "cuenta": "--- CONCILIACIÓN FISCAL 2025 ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Interés Ded. C$ 450k | Capital No Ded. C$ 700k", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Dep. Contable C$ 900k (20%) > Dep. Fiscal C$ 450k (10%)", "debe": [], "haber": [], "saldo": "Exceso C$ 450k No Ded. -> Activo Imp. Diferido C$ 135k" }
      ]
    },
    {
      titulo: "Caso 5: Registro contable de un Arrendamiento Operativo de local comercial en Managua con pago anticipado, IVA 15% y retenciones de ley",
      enunciado: "La empresa 'Servicios Profesionales Unidos S.A.' celebra el 1 enero 2025 un contrato de arrendamiento OPERATIVO de un local comercial en Managua (zona Metrocentro) con 'Inmobiliaria Capital S.A.'. Condiciones:\n• Plazo: 3 años (1 ene 2025 - 31 dic 2027)\n• Canon mensual: C$ 120,000 + IVA 15% = C$ 138,000 mensual\n• Pago anticipado: 3 meses de canon (enero, febrero, marzo 2025) = C$ 360,000 + IVA C$ 54,000 = C$ 414,000 (pagado 1 ene 2025)\n• Depósito en garantía (reembolsable al final): C$ 240,000 (2 meses canon, sin IVA) pagado 1 ene 2025\n• Inmobiliaria emite factura mensual con IVA. Arrendatario sujeta de crédito fiscal.\n• RETENCIONES APLICABLES (Ley 822):\n  - Arrendador es SOCIEDAD ANÓNIMA: NO hay retención 1% Art. 51 (solo personas naturales no comerciantes).\n  - Arrendador es RESIDENTE: NO hay retención 15-25% no residentes.\n  - IVA: El arrendatario acredita IVA crédito fiscal 15% (11711).\n• Gasto arrendamiento se reconoce en LÍNEA RECTA a lo largo del plazo (Sección 20 NIIF PYMES).\n\nElabore: (a) Asientos 1 ene 2025 (pago anticipado 3 meses, depósito garantía, IVA); (b) Gasto mensual arrendamiento línea recta; (c) Asientos mensuales ene-mar 2025 (consumo anticipado, IVA, pago canones abr-dic); (d) Presentación en Estado Situación Financiera 31 mar 2025 y 31 dic 2025; (e) Revelación en notas (Sección 8) compromisos futuros.",
      explicacion: "ANÁLISIS: Arrendamiento OPERATIVO (no transfiere riesgos/ventajas propiedad; plazo 3 años < vida útil inmueble; no hay opción compra ganga). Sección 20 NIIF PYMES.\n\nTOTAL CANONES 3 AÑOS: 36 meses x C$ 120,000 = C$ 4,320,000 (base sin IVA).\nGASTO MENSUAL LÍNEA RECTA: C$ 4,320,000 / 36 = C$ 120,000/mes (constante).\nIVA MENSUAL: C$ 120,000 x 15% = C$ 18,000/mes -> IVA Crédito Fiscal.\n\n(a) ASIENTOS 1 ENE 2025:\n1. Pago anticipado 3 meses (Ene-Mar):\n   Debe: 11611 Gastos Pagados por Anticipado (Arrendamiento) C$ 360,000\n   Debe: 11711 IVA Crédito Fiscal (3 x 18,000) C$ 54,000\n   Haber: 11131 Bancos C$ 414,000\n2. Depósito garantía (reembolsable):\n   Debe: 11431 Depósitos en Garantía (Activo No Corriente) C$ 240,000\n   Haber: 11131 Bancos C$ 240,000\n\n(b) GASTO MENSUAL: C$ 120,000 (línea recta). IVA C$ 18,000/mes.\n\n(c) ASIENTOS MENSUALES:\nENE-MAR 2025 (Consumo anticipado - NO hay pago banco, solo reclassificación):\n   Debe: 61211 Gasto Arrendamiento Local (Operación) C$ 120,000\n   Debe: 11711 IVA Crédito Fiscal C$ 18,000\n   Haber: 11611 Gastos Pagados por Anticipado C$ 120,000\n   Haber: 11711 IVA Crédito Fiscal (ya registrado ene) -> NO, IVA ya registrado en ene.\n   CORRECCIÓN: IVA se registró TODO en ene (C$ 54,000). En ene-mar solo se consume gasto:\n   Debe: 61211 Gasto Arrendamiento C$ 120,000\n   Haber: 11611 Gastos Anticipados C$ 120,000\n   (IVA ya en 11711 desde ene).\nABR-DIC 2025 (Pago mensual + gasto + IVA):\n   Debe: 61211 Gasto Arrendamiento C$ 120,000\n   Debe: 11711 IVA Crédito Fiscal C$ 18,000\n   Haber: 11131 Bancos C$ 138,000\n\n(d) PRESENTACIÓN 31 MAR 2025:\nACTIVO CORRIENTE: Gastos Pagados por Anticipado = C$ 0 (consumidos 3 meses).\nACTIVO NO CORRIENTE: Depósitos en Garantía = C$ 240,000.\n\nPRESENTACIÓN 31 DIC 2025:\nACTIVO CORRIENTE: Gastos Pagados por Anticipado = C$ 0.\nACTIVO NO CORRIENTE: Depósitos en Garantía = C$ 240,000.\nPASIVO: Ninguno por arrendamiento operativo (off-balance).\nGASTO ACUMULADO 2025: 12 meses x C$ 120,000 = C$ 1,440,000 (61211).\nIVA ACREDITADO 2025: 12 meses x C$ 18,000 = C$ 216,000 (11711).\n\n(e) REVELACIÓN NOTAS (Sección 8) COMPROMISOS FUTUROS:\n\"Compromisos por arrendamientos operativos no cancelables al 31 dic 2025:\n- Vencen en 1 año (2026): C$ 1,440,000\n- Vencen entre 1 y 5 años (2027): C$ 1,440,000\n- Vencen en más de 5 años: C$ 0\nTotal compromisos futuros: C$ 2,880,000 (base sin IVA).\"",
      asiento: [
        { "cuenta": "11611 - Gastos Pagados por Anticipado (Arrendamiento 3 meses)", "debe": 360000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (3 meses x 18,000)", "debe": 54000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Pago anticipado 360,000 + IVA 54,000)", "debe": 0, "haber": 414000.00 },
        { "cuenta": "11431 - Depósitos en Garantía (No Corriente)", "debe": 240000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Depósito garantía)", "debe": 0, "haber": 240000.00 },
        { "cuenta": "--- CONSUMO MENSUAL ENERO 2025 (y Feb, Mar) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61211 - Gasto Arrendamiento Local (Operación)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "11611 - Gastos Pagados por Anticipado", "debe": 0, "haber": 120000.00 },
        { "cuenta": "--- PAGO MENSUAL ABRIL 2025 (y May-Dic) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61211 - Gasto Arrendamiento Local", "debe": 120000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal", "debe": 18000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos (Canon 120,000 + IVA 18,000)", "debe": 0, "haber": 138000.00 }
      ],
      cuentasT: [
        { "cuenta": "11611 Gastos Anticipados Arrendamiento (1 ene)", "debe": ["360,000.00"], "haber": [], "saldo": "Deudor: C$ 360,000.00" },
        { "cuenta": "11611 Gastos Anticipados (31 mar 2025)", "debe": ["360,000.00"], "haber": ["360,000.00"], "saldo": "C$ 0.00 (Consumido)" },
        { "cuenta": "11711 IVA Crédito Fiscal (1 ene: 3 meses)", "debe": ["54,000.00"], "haber": [], "saldo": "Deudor: C$ 54,000.00" },
        { "cuenta": "11711 IVA Crédito Fiscal (abr-dic: 9 meses)", "debe": ["162,000.00"], "haber": [], "saldo": "Deudor: C$ 216,000.00 (Total 2025)" },
        { "cuenta": "11431 Depósitos Garantía (31 dic 2025)", "debe": ["240,000.00"], "haber": [], "saldo": "Deudor: C$ 240,000.00 (No Corriente)" },
        { "cuenta": "61211 Gasto Arrendamiento 2025 (12 meses)", "debe": ["1,440,000.00"], "haber": [], "saldo": "Deudor: C$ 1,440,000.00" },
        { "cuenta": "--- REVELACIÓN NOTAS 31 DIC 2025 ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Compromisos 2026: C$ 1,440,000 | 2027: C$ 1,440,000", "debe": [], "haber": [], "saldo": "Total: C$ 2,880,000 (Base sin IVA)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u4-q1",
      pregunta: "Según la Sección 18 NIIF PYMES, ¿cuáles son los TRES criterios esenciales que DEBEN cumplirse simultáneamente para reconocer un activo intangible?",
      opciones: [
        "Identificabilidad, Control, Beneficios económicos futuros",
        "Tangibilidad, Valor de mercado, Vida útil > 1 año",
        "Registro legal, Pago completo, Factura a nombre de la empresa",
        "Separabilidad, Rentabilidad inmediata, Bajo riesgo"
      ],
      respuestaCorrecta: 0,
      explicacion: "Sección 18.11 NIIF PYMES: Un activo intangible se reconoce si y solo si: (a) es identificable (separable o derechos contractuales/legales); (b) la entidad lo controla (capacidad de obtener beneficios y restringir acceso a otros); (c) se esperan beneficios económicos futuros (ingresos, reducción costos, ventajas competitivas). Los tres son obligatorios y simultáneos."
    },
    {
      id: "av-cont-u4-q2",
      pregunta: "¿Cuál de las siguientes partidas está PROHIBIDA de activar como intangible bajo Sección 18 NIIF PYMES y NIC 38, y debe reconocerse como gasto cuando se incurre?",
      opciones: [
        "Licencia de software ERP adquirida de terceros",
        "Patente comprada a otra empresa",
        "Plusvalía generada internamente (goodwill interno)",
        "Marca comercial adquirida en combinación de negocios"
      ],
      respuestaCorrecta: 2,
      explicacion: "Sección 18.12 / NIC 38.54: La plusvalía generada internamente NO se reconoce como activo intangible. Tampoco: gastos de constitución, capacitación, publicidad, marcas/listas clientes generadas internamente, I+D interno (bajo NIIF PYMES todo I+D interno = gasto). Solo se capitalizan intangibles ADQUIRIDOS de terceros."
    },
    {
      id: "av-cont-u4-q3",
      pregunta: "Bajo NIIF para PYMES (Sección 18), ¿cuál es el tratamiento contable de los desembolsos de la FASE DE DESARROLLO de un proyecto de I+D interno?",
      opciones: [
        "Se capitalizan si cumplen 6 criterios (factibilidad, intención, capacidad, mercado, recursos, medición fiable)",
        "Se capitalizan solo si hay patente registrada",
        "TODOS se reconocen COMO GASTO EN RESULTADOS cuando se incurren (no hay opción de capitalizar)",
        "Se capitalizan el 50% y el 50% a gasto"
      ],
      respuestaCorrecta: 2,
      explicacion: "DIFERENCIA CLAVE: NIIF PYMES Sección 18.14-16 establece que TODOS los desembolsos de I+D internos (investigación Y desarrollo) se reconocen como gasto. NO aplica la opción de capitalizar fase de desarrollo de NIC 38 (NIIF Plenas) con sus 6 criterios. Es simplificación para PYMES."
    },
    {
      id: "av-cont-u4-q4",
      pregunta: "Según Sección 18 NIIF PYMES, ¿cuál es la vida útil PRESUMIDA para un activo intangible cuando NO puede estimarse con fiabilidad?",
      opciones: [
        "5 años",
        "10 años",
        "15 años",
        "20 años"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 18.20: Todos los intangibles bajo NIIF PYMES tienen vida útil finita. Si no puede estimarse con fiabilidad, se PRESUME una vida útil de 10 AÑOS (presunción rebatible). NIC 38 plenas permite vida útil indefinida; NIIF PYMES NO."
    },
    {
      id: "av-cont-u4-q5",
      pregunta: "En la adquisición de una licencia de software ERP, ¿cuáles costos son CAPITALIZABLES como parte del intangible (Sección 18) y cuáles van a GASTO inmediato?",
      opciones: [
        "Licencia + Implementación/parametrización = Capitalizable; Capacitación usuarios + Soporte anual = Gasto",
        "Todo es capitalizable (licencia, implementación, capacitación, soporte)",
        "Solo la licencia es capitalizable; implementación, capacitación, soporte = Gasto",
        "Nada es capitalizable; todo es gasto del ejercicio"
      ],
      respuestaCorrecta: 0,
      explicacion: "Sección 18: Capitalizable = Precio licencia (derecho legal) + Costos directamente atribuibles para poner en operación (implementación, configuración, migración datos, pruebas, viajes equipo técnico). GASTO = Capacitación personal (Sección 18.12), soporte/mantenimiento anual (servicio distinto), IVA acreditable (11711)."
    },
    {
      id: "av-cont-u4-q6",
      pregunta: "¿Cómo se clasifica un arrendamiento como FINANCIERO bajo Sección 20 NIIF PYMES?",
      opciones: [
        "Si el plazo es mayor a 1 año",
        "Si transfiere SUSTANCIALMENTE los riesgos y ventajas inherentes a la propiedad del activo",
        "Si el arrendador es una entidad financiera",
        "Si incluye opción de compra al final"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 20.6: La clasificación depende de la transferencia sustancial de RIESGOS Y VENTAJAS inherentes a la propiedad. Indicadores: transferencia propiedad al final, opción compra ganga, plazo ≥ 75% vida útil, VP pagos ≥ 90% valor razonable, activo especializado. No basta con opción de compra (debe ser ganga) ni con plazo > 1 año."
    },
    {
      id: "av-cont-u4-q7",
      pregunta: "En el reconocimiento inicial de un Arrendamiento FINANCIERO (Arrendatario - Sección 20 NIIF PYMES), ¿a qué monto se reconocen el activo y el pasivo?",
      opciones: [
        "Al valor razonable del activo exclusivamente",
        "Al valor presente de los pagos mínimos exclusivamente",
        "Al MENOR entre el valor razonable del activo y el valor presente de los pagos mínimos del arrendamiento",
        "Al MAYOR entre el valor razonable y el valor presente de los pagos"
      ],
      respuestaCorrecta: 2,
      explicacion: "Sección 20.10: Activo por arrendamiento financiero = Pasivo por arrendamiento financiero = MENOR (Valor razonable del activo al inicio ; Valor presente de los pagos mínimos del arrendamiento descontados a la tasa implícita o incremental)."
    },
    {
      id: "av-cont-u4-q8",
      pregunta: "¿Cómo se mide posteriormente el PASIVO por arrendamiento financiero bajo Sección 20 NIIF PYMES?",
      opciones: [
        "En línea recta reduciendo el saldo en partes iguales cada período",
        "Con el MÉTODO DE INTERÉS EFECTIVO: Interés = Saldo inicial x Tasa efectiva; Capital = Cuota - Interés",
        "Al valor razonable en cada cierre",
        "Al costo histórico menos pagos realizados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 20.11: El pasivo por arrendamiento financiero se amortiza usando el MÉTODO DE INTERÉS EFECTIVO. El gasto por intereses de cada período = Saldo pasivo inicial x Tasa de interés efectiva. El abono a capital = Cuota pagada - Interés. Esto genera gasto por intereses decreciente en el tiempo."
    },
    {
      id: "av-cont-u4-q9",
      pregunta: "En un Arrendamiento OPERATIVO (Arrendatario - Sección 20 NIIF PYMES), ¿cómo se reconoce el gasto por arrendamiento?",
      opciones: [
        "Se reconoce activo y pasivo en balance y se deprecia/amortiza",
        "NO se reconoce activo ni pasivo; el gasto es la cuota en LÍNEA RECTA a lo largo del plazo",
        "Solo se reconoce el IVA como crédito fiscal",
        "Se reconoce como gasto solo cuando se paga (base caja)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 20.14: Arrendamiento operativo -> NO se reconoce activo ni pasivo (off-balance sheet). Gasto por arrendamiento = Cuotas reconocidas en RESULTADOS en LÍNEA RECTA durante el plazo (salvo que otro método sistemático sea más representativo). Pagos anticipados = Activo (Gastos anticipados)."
    },
    {
      id: "av-cont-u4-q10",
      pregunta: "¿Cuál es la DIFERENCIA FUNDAMENTAL entre NIIF 16 (NIIF Plenas) y Sección 20 NIIF PYMES en la contabilización de arrendamientos por el ARRENDATARIO?",
      opciones: [
        "NIIF 16 usa línea recta; Sección 20 usa interés efectivo",
        "NIIF 16 ELIMINA la clasificación dual (financiero/operativo) y exige modelo Derecho de Uso (RoU) para TODOS los arrendamientos; Sección 20 MANTIENE clasificación dual",
        "NIIF 16 no requiere revelaciones; Sección 20 sí",
        "NIIF 16 solo aplica a inmuebles; Sección 20 a muebles e inmuebles"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIIF 16: Modelo ÚNICO Derecho de Uso (RoU). Arrendatario SIEMPRE reconoce Activo RoU + Pasivo Arrendamiento (excepciones: corto plazo ≤12 meses, bajo valor). Gasto = Depreciación RoU + Interés pasivo. Sección 20 NIIF PYMES: CLASIFICACIÓN DUAL. Financiero -> Activo+Pasivo (interés efectivo). Operativo -> Off-balance, gasto línea recta. Diferencia fundamental."
    },
    {
      id: "av-cont-u4-q11",
      pregunta: "En Nicaragua, para un Arrendamiento FINANCIERO de maquinaria industrial, ¿cuál es el tratamiento fiscal de la parte de CAPITAL y la parte de INTERÉS de la cuota anual (Ley 822)?",
      opciones: [
        "Ambas partes son 100% deducibles",
        "Capital NO deducible (amortización principal); Interés SÍ deducible (sujeto límites Art. 43: intereses netos ≤ 30% EBITDA)",
        "Capital deducible; Interés no deducible",
        "Ninguna es deducible"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ley 822: Arrendamiento financiero = compra a plazos fiscalmente. Capital = amortización principal -> NO DEDUCIBLE. Interés = gasto financiero -> DEDUCIBLE sujeto a límites Art. 43 (thin-cap, 30% EBITDA si partes relacionadas). El activo se deprecia fiscal Art. 44 (Maquinaria 10%)."
    },
    {
      id: "av-cont-u4-q12",
      pregunta: "Una empresa adquiere una patente por C$ 500,000 (vida legal 20 años, vida económica estimada 8 años). Bajo NIIF PYMES Sección 18, ¿cuál es la amortización ANUAL contable y fiscal (Art. 44 LCT: Patentes 10% anual)?",
      opciones: [
        "Contable: C$ 62,500 (8 años); Fiscal: C$ 50,000 (10% = 10 años). Contable > Fiscal -> Exceso C$ 12,500 no deducible -> Activo Imp. Diferido C$ 3,750",
        "Contable: C$ 50,000; Fiscal: C$ 62,500. Fiscal > Contable -> Pasivo Imp. Diferido",
        "Ambas C$ 50,000. Sin diferencias",
        "Contable: C$ 25,000 (20 años); Fiscal: C$ 50,000"
      ],
      respuestaCorrecta: 0,
      explicacion: "Contable: Vida útil = menor (legal 20, económica 8) = 8 años. Amort. = 500,000/8 = C$ 62,500/año. Fiscal Art. 44: Patentes 10% anual (10 años) = C$ 50,000/año. Contable > Fiscal -> Exceso C$ 12,500 gasto no deducible Art. 43 -> Diferencia temporaria deducible -> Activo Imp. Diferido 30% x 12,500 = C$ 3,750."
    }
  ]
};