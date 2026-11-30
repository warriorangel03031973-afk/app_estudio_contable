// src/data/materias/avanzado/contable/unidad3.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 3 – Propiedades, Planta y Equipo: Reconocimiento, Depreciación por Componentes, Revaluación, Deterioro y Baja

export const unidad3 = {
  id: "av-cont-u3",
  numero: 3,
  titulo: "Propiedades, Planta y Equipo: Reconocimiento, Medición, Deterioro y Baja",
  subtitulo: "Sección 17 y 27 NIIF para PYMES / NIC 16 y NIC 36, Ley 822 y Reglamento Art. 44, Depreciación por Componentes, Modelo Costo vs Revaluación - Nicaragua C$",
  tiempoLectura: "55 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Reconocimiento y Medición Inicial de Propiedades, Planta y Equipo (Sección 17 NIIF para PYMES)\nLa Sección 17 de las NIIF para PYMES establece los criterios para el reconocimiento y medición inicial de los elementos de propiedades, planta y equipo (PPE). Un elemento de PPE se reconocerá como activo si, y solo si: (a) es probable que los beneficios económicos futuros asociados al elemento fluyan hacia la entidad; y (b) el costo del elemento puede medirse con fiabilidad. Este umbral de reconocimiento se aplica a los costos incurridos inicialmente para adquirir o construir un elemento de PPE, así como a los costos incurridos posteriormente para agregar, reemplazar o dar servicio a un elemento.\n\nEl costo inicial de un elemento de PPE comprende: (i) su precio de adquisición, incluidos los aranceles de importación y los impuestos no recuperables de la compra (ej. DAI - Derecho Arancelario a la Importación, IVA no acreditables), después de deducir los descuentos y rebajas comerciales; (ii) cualquier costo directamente atribuible a llevar el activo a la ubicación y condiciones necesarias para que sea capaz de operar de la manera prevista por la gerencia (fletes, seguros en tránsito, costos de instalación y montaje, honorarios profesionales de ingenieros/arquitectos directamente relacionados); y (iii) la estimación inicial de los costos de desmantelamiento, retiro del elemento y rehabilitación del sitio en que se encuentra ubicado, obligación que la entidad incurre ya sea al adquirir el elemento o como consecuencia de haberlo utilizado durante un período determinado para fines distintos a la producción de inventarios.\n\nSe EXCLUYEN del costo inicial y se reconocen como gasto del período en que se incurren: (a) costos de apertura de instalaciones (inauguración, publicidad inicial); (b) costos de capacitación del personal para operar el activo; (c) costos de administración y gastos generales; (d) costos iniciales de operación (pérdidas durante la fase de pruebas, antes de alcanzar la capacidad normal); (e) intereses y costos de financiamiento (en NIIF para PYMES NO se capitalizan costos de endeudamiento, a diferencia de NIC 23 completa)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Componentes del costo inicial capitalizable vs. no capitalizable (Sección 17 NIIF PYMES - Nicaragua)",
      texto: "CAPITALIZABLES (Forman parte del costo del activo en C$):\n• Precio FOB/CIF de la maquinaria/equipo\n• Fletes internacionales y nacionales, seguros en tránsito\n• DAI / Aranceles de importación NO recuperables\n• IVA de importación NO acreditable (cuando la empresa no es sujeto de crédito fiscal o es IVA no recuperable por normativa)\n• Gastos de aduana, manipuleo en puertos, almacenamiento temporal necesario\n• Instalación, montaje, calibración, pruebas técnicas indispensables (excluyendo insumos de prueba consumidos)\n• Honorarios de ingenieros/arquitectos directamente atribuibles al proyecto\n• Estimación inicial de costos de desmantelamiento/rehabilitación del sitio (obligación legal o constructiva)\n\nNO CAPITALIZABLES (Gasto del ejercicio en Resultados):\n• Costos de apertura, inauguración, publicidad de lanzamiento\n• Capacitación del personal para operar el nuevo activo\n• Gastos de administración general, gerencia, contabilidad, RRHH\n• Intereses y comisiones bancarias por financiamiento de la adquisición (NIIF PYMES no capitaliza costos de endeudamiento)\n• Pérdidas operativas durante fase de pruebas/puesta en marcha antes de capacidad normal\n• IVA acreditable (15% en Nicaragua): se registra en 11711 IVA Crédito Fiscal, NO en el costo del activo",
      citas: ["NIIF-SEC17", "NIC-16-NIIF", "LCT-ART44", "LCT-ART52"]
    },
    {
      tipo: "parrafo",
      texto: "2. Depreciación por Componentes y Métodos Financieros vs. Fiscales en Nicaragua\nLa Sección 17 exige que cada parte de un elemento de PPE con un costo que sea significativo en relación con el costo total del elemento se deprecie por separado (depreciación por componentes). Una entidad asigna el costo del elemento a sus partes significativas (componentes) y deprecia cada componente por separado durante su vida útil estimada. Por ejemplo, un edificio industrial puede requerir depreciación separada para: (a) estructura principal (cimientos, muros, techo, vida útil 20-40 años); (b) sistema de climatización central/HVAC (vida útil 10-15 años); (c) instalaciones eléctricas y de iluminación especializada (vida útil 15-20 años); (d) acabados interiores (vida útil 7-10 años).\n\nEl importe depreciable es el costo del activo (o su valor revaluado) menos su valor residual. El valor residual es el importe estimado que la entidad obtendría actualmente por la enajenación del activo, deducidos los costos estimados de enajenación, si el activo ya tuviera la edad y la condición esperadas al final de su vida útil. La depreciación se inicia cuando el activo está disponible para su uso (en la ubicación y condiciones necesarias para operar según la intención de la gerencia).\n\nMÉTODOS FINANCIEROS (NIIF 17 - Criterio gerencial según patrón de consumo de beneficios):\n• Línea Recta: Importe depreciable / Vida útil en años. Constante cada período. Adecuado cuando el consumo de beneficios es uniforme.\n• Unidades de Producción: (Importe depreciable / Producción total estimada) x Unidades producidas en el período. Vincula depreciación al uso real.\n• Saldos Decrecientes (Doble Saldo Decreciente): Tasa fija (ej. 2/x años) sobre valor en libros neto al inicio del período. Mayor gasto al inicio, menor al final. Adecuado para activos que pierden eficiencia rápido.\n\nMÉTODO FISCAL OBLIGATORIO EN NICARAGUA (Art. 44 Reglamento Ley 822 - LCT): La DGI establece TASAS MÁXIMAS ANUALES DEDUCIBLES en línea recta. Si la depreciación contable excede la fiscal, el exceso es gasto no deducible (diferencia temporaria -> activo por impuesto diferido Sección 29). Tasas máximas Art. 44:\n• Edificios Industriales: 10% anual (10 años)\n• Edificios Comerciales: 5% anual (20 años)\n• Edificios Residenciales: 3.33% anual (30 años)\n• Vehículos de Reparto/Trabajo (camiones, volquetas, tractocamiones): 20% anual (5 años)\n• Otros Vehículos (automóviles, pick-ups, motocicletas): 12.5% anual (8 años)\n• Maquinaria y Equipo Industrial: 10% a 20% anual (5-10 años según tipo)\n• Mobiliario y Equipo de Oficina: 20% anual (5 años)\n• Equipos de Computación y Software: 50% anual (2 años)"
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Conciliación Fiscal Depreciación: Contable vs. Fiscal (Ley 822 Art. 44 y 52)",
      texto: "PASOS PARA LA CONCILIACIÓN FISCAL ANUAL:\n1. Calcule depreciación CONTABLE por componente según política NIIF (vida útil gerencial, método elegido).\n2. Calcule depreciación FISCAL aplicando tasas máximas Art. 44 Reglamento LCT por categoría de activo (línea recta obligatoria).\n3. Compare: Si Dep. Contable ≤ Dep. Fiscal → 100% deducible. Si Dep. Contable > Dep. Fiscal → Exceso = Gasto NO Deducible Art. 43 LCT.\n4. El exceso no deducible genera DIFERENCIA TEMPORARIA DEDUCIBLE → Reconozca Activo por Impuesto Diferido (Sección 29) al 30% (tasa IR Nicaragua).\n5. Revele en notas: política de depreciación contable por clase de activo, vidas útiles, métodos; conciliación gasto depreciación contable vs. deducción fiscal.\n\nEJEMPLO: Maquinaria industrial C$ 5,000,000. Contable: 10 años línea recta = C$ 500,000/año. Fiscal Art. 44: 10% = C$ 500,000/año → Coinciden, 100% deducible.\nEJEMPLO 2: Edificio comercial C$ 20,000,000. Contable: 40 años = C$ 500,000/año. Fiscal: 5% (20 años) = C$ 1,000,000/año → Fiscal > Contable → Deducción fiscal mayor, no hay problema (diferencia temporaria gravable -> pasivo impuesto diferido).\nEJEMPLO 3: Equipo cómputo C$ 100,000. Contable: 4 años (25%) = C$ 25,000/año. Fiscal: 50% (2 años) = C$ 50,000/año → Fiscal > Contable.\nEJEMPLO 4: Vehículo reparto C$ 1,500,000. Contable: 8 años (12.5%) = C$ 187,500/año. Fiscal: 20% (5 años) = C$ 300,000/año → Fiscal > Contable.\nEJEMPLO 5: Estructura edificio 30 años vs. HVAC 12 años. Contable separa componentes. Fiscal Art. 44 trata el edificio como UNO (5% o 10% según uso). La separación contable genera diferencias temporarias por componente.",
      citas: ["LCT-ART44", "LCT-ART52", "NIIF-SEC17", "NIIF-SEC29"]
    },
    {
      tipo: "parrafo",
      texto: "3. Medición Posterior: Modelo del Costo vs. Modelo de Revaluación (Sección 17 NIIF PYMES)\nDespués del reconocimiento inicial, la entidad elegirá como política contable, para cada clase de PPE, ya sea el Modelo del Costo o el Modelo de Revaluación, y la aplicará a todos los activos de esa clase. La política debe ser consistente y revelada en las notas.\n\nMODELO DEL COSTO: El activo se lleva a su costo menos depreciación acumulada y pérdidas por deterioro acumuladas. Es el modelo predominante en Nicaragua por simplicidad y alineación con base fiscal.\n\nMODELO DE REVALUACIÓN: El activo cuyo valor razonable puede medirse con fiabilidad se lleva a un importe revaluado, que es su valor razonable en la fecha de la revaluación menos depreciación acumulada subsiguiente y pérdidas por deterioro acumuladas subsiguientes. Las revaluaciones deben hacerse con suficiente regularidad para asegurar que el importe en libros no difiera materialmente del valor razonable al cierre del período.\n\nTRATAMIENTO DEL SUPERÁVIT POR REVALUACIÓN:\n• El aumento del importe en libros derivado de la revaluación se reconoce en OTRO RESULTADO INTEGRAL (ORI) y se acumula en el patrimonio bajo la rúbrica \"Superávit por Revaluación\" (cuenta 3161), NETO de impuesto diferido (Sección 29).\n• Sin embargo, el aumento se reconoce EN RESULTADOS (ganancia) en la medida en que revierta una pérdida por revaluación del mismo activo previamente reconocida en resultados.\n• La depreciación del importe revaluado se reconoce en resultados. Una práctica común (y permitida) es transferir anualmente del Superávit por Revaluación a Resultados Acumulados (utilidades retenidas) el importe de la depreciación adicional atribuible a la revaluación (diferencia entre depreciación sobre valor revaluado y depreciación sobre costo histórico). Esta transferencia NO pasa por resultados, es movimiento dentro del patrimonio.\n• Al dar de baja el activo revaluado (venta, retiro), el saldo remanente del Superávit por Revaluación correspondiente a ese activo se transfiere DIRECTAMENTE a Resultados Acumulados (no por resultados)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Decisión Modelo Costo vs. Revaluación en Nicaragua - Factores críticos",
      texto: "1. COSTO DE IMPLEMENTACIÓN: Revaluación requiere avalúos periciales certificados por valuadores inscritos (CCPN/INGENIEROS) cada 1-3 años. Costo significativo para PYMES.\n2. IMPUESTO DIFERIDO: Revaluación genera diferencia temporaria GRAVABLE (base contable > base fiscal) → Pasivo por impuesto diferido 30% sobre superávit. Reduce patrimonio neto efectivo.\n3. BASE FISCAL: La DGI (Ley 822) NO reconoce revaluaciones contables para fines de depreciación fiscal. La depreciación fiscal SIEMPRE se calcula sobre COSTO HISTÓRICO Art. 44. La revaluación solo afecta contable.\n4. BANCA Y ACREEDORES: Los bancos nicaragüenses prefieren modelo costo (valores objetivos, verificables). Revaluación puede verse como \"inflar\" garantías.\n5. RECOMENDACIÓN: Para PYMES en Nicaragua, MODELO COSTO es estándar. Revaluación solo para: (a) Terrenos en zonas de alta plusvalía donde el valor razonable difiere materialmente del costo; (b) Entidades que buscan listar en bolsa o atraer inversión extranjera que exija NIIF completas.\n6. Si opta por Revaluación: Documente política en notas, frecuencia de avalúos, valuador independiente, método valor razonable (mercado, ingreso, costo), tratamiento ORI y transferencias a resultados acumulados.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "4. Deterioro del Valor de los Activos (Sección 27 NIIF para PYMES / NIC 36)\nLa Sección 27 establece que una entidad debe evaluar al final de cada período de informe si existe algún indicio de que un activo pueda haberse deteriorado. Si existe tal indicio, la entidad debe estimar el importe recuperable del activo.\n\nINDICIOS EXTERNOS DE DETERIORO:\n• Disminución significativa del valor de mercado del activo (más de lo esperado por el paso del tiempo/uso normal).\n• Cambios adversos significativos en el entorno tecnológico, de mercado, económico o legal (ej. nueva normativa ambiental que obsoleta equipo).\n• Aumento de tasas de interés de mercado que afecta la tasa de descuento para cálculo de valor en uso.\n• Valor en libros de activos netos de la entidad > capitalización de mercado.\n\nINDICIOS INTERNOS DE DETERIORO:\n• Evidencia de obsolescencia o daño físico significativo no contemplado en depreciación.\n• Cambios significativos en la forma/extensión en que se usa el activo (ej. planta ociosa, reducción de turnos, cambio de proceso productivo).\n• Rendimiento económico del activo peor que el esperado (costos operativos mayores, ingresos menores).\n\nIMPORTE RECUPERABLE = MAYOR ENTRE:\n(a) VALOR RAZONABLE MENOS COSTOS DE VENTA: Precio que se obtendría en transacción entre partes interesadas e informadas, menos costos de disposición (comisiones, gastos legales, costos de retiro).\n(b) VALOR EN USO: Valor actual de los flujos de efectivo FUTUROS que se espera derivar del uso continuo del activo y de su enajenación final al final de su vida útil, descontados a una tasa PRE-IMPUESTOS que refleje las evaluaciones de mercado del valor del dinero en el tiempo y los riesgos específicos del activo.\n\nSI Valor en Libros (Costo - Dep. Acum. - Deterioro Acum.) > Importe Recuperable → PÉRDIDA POR DETERIORO = Diferencia. Se reconoce EN RESULTADOS (gasto). Se acredita cuenta correctora \"Deterioro Acumulado PPE\" (12192) o se carga directo al activo.\n\nREVERSIÓN DE PÉRDIDA POR DETERIORO (Sección 27 / NIC 36):\n• La pérdida por deterioro reconocida en ejercicios anteriores SE PUEDE REVERTIR si ha habido un cambio en las estimaciones usadas para determinar el importe recuperable desde la última pérdida reconocida.\n• El importe en libros incrementado por la reversión NO DEBE EXCEDER el importe en libros que se habría determinado (neto de depreciación) si no se hubiera reconocido la pérdida en ejercicios anteriores.\n• La reversión se reconoce EN RESULTADOS (ingreso) inmediatamente.\n• EXCEPCIÓN: No se revierte deterioro de GOODWILL (no aplica a PPE típico)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Cálculo del Valor en Uso - Metodología práctica para PYMES nicaragüenses (Sección 27 / NIC 36)",
      texto: "PASOS PARA ESTIMAR VALOR EN USO:\n1. IDENTIFIQUE LA UNIDAD GENERADORA DE EFECTIVO (UGE): El grupo más pequeño de activos que genera flujos de efectivo entrantes independientes. Para PPE individual, suele ser el activo mismo o la línea de producción.\n2. PROYECTE FLUJOS DE EFECTIVO FUTUROS: Basado en presupuestos/planes aprobados por gerencia (máx 5 años). Incluya: ingresos por ventas, costos variables, costos fijos atribuibles, mantenimiento mayor, capital de trabajo. EXCLUYA: flujos de financiamiento (intereses), pago de impuestos.\n3. VALOR TERMINAL: Estime flujos después del período explícito (perpetuidad con crecimiento nulo o tasa industria).\n4. TASA DE DESCUENTO PRE-IMPUESTOS: WACC pre-impuestos de la entidad ajustado por riesgo específico del activo. En Nicaragua: Costo de capital promedio ponderado en C$ considerando riesgo país, inflación, tasa libre de riesgo (letras tesoro BCN) + prima riesgo.\n5. DESCONTE: VAN = Σ Flujo_t / (1 + k)^t + Valor Terminal / (1 + k)^n.\n6. COMPARE: Valor en Libros vs. Mayor(Valor Razonable - Costos Venta, Valor en Uso).\n\nEJEMPLO NUMÉRICO: Equipo industrial. Valor en libros C$ 3,500,000. Valor Razonable neto C$ 2,800,000. Valor en Uso: Flujos 5 años C$ 800,000/año, k=14%, valor terminal C$ 500,000. VAN = 800k*(1-1.14^-5)/0.14 + 500k/1.14^5 = 2,751,000 + 260,000 = C$ 3,011,000. Importe Recuperable = Max(2,800,000; 3,011,000) = C$ 3,011,000. Pérdida deterioro = 3,500,000 - 3,011,000 = C$ 489,000.",
      citas: ["NIC-36-NIIF"]
    },
    {
      tipo: "parrafo",
      texto: "5. Baja en Cuentas (Venta, Permuta o Retiro) - Sección 17 NIIF PYMES\nEl importe en libros de un elemento de PPE se dará de baja: (a) al enajenarlo; o (b) cuando no se esperen beneficios económicos futuros de su uso o enajenación. La ganancia o pérdida derivada de la baja del activo se determina comparando el producto neto de la enajenación (precio de venta menos costos de venta) con el valor en libros del activo, y se reconoce en resultados (Sección 5) en el período de la baja.\n\nPROCEDIMIENTO CONTABLE PARA BAJA:\n1. Determine VALOR EN LIBROS NETO = Costo Histórico - Depreciación Acumulada - Deterioro Acumulado.\n2. Determine PRODUCTO NETO DE VENTA = Precio de venta acordado - Costos directos de venta (comisiones, flete salida, gastos legales, notariales).\n3. GANANCIA O PÉRDIDA = Producto Neto de Venta - Valor en Libros Neto.\n   • Si Positivo → GANANCIA en Venta de Activos (41211 Otros Ingresos).\n   • Si Negativo → PÉRDIDA en Venta de Activos (61311 Gastos Financieros / 61111 Otros Gastos).\n4. ASIENTO DE BAJA:\n   Debe: Bancos / Cuentas por Cobrar (Producto neto)\n   Debe: Depreciación Acumulada (Cancelación total)\n   Debe: Deterioro Acumulado (Cancelación total, si existe)\n   Debe: Pérdida en Venta de Activo (Si hay pérdida)\n   Haber: Costo del Activo (Cancelación total del costo histórico)\n   Haber: Ganancia en Venta de Activo (Si hay ganancia)\n\nPERMUTA (Intercambio de activos no monetario): Si la permuta tiene sustancia comercial (cambio en flujos de efectivo esperados), el activo recibido se mide a VALOR RAZONABLE del activo entregado (o del recibido si es más evidente). La ganancia/pérdida se reconoce en su totalidad. Si NO tiene sustancia comercial, el activo recibido se mide al valor en libros del activo entregado (no se reconoce ganancia).\n\nRETIRO SIN VENTA (Obsolescencia, destrucción, abandono): Producto neto = C$ 0. La pérdida = Valor en libros neto. Se reconoce como gasto (Pérdida por retiro de activos)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves operativas para la baja de PPE en auditoría nicaragüense",
      texto: "1. AUTORIZACIÓN FORMAL: Toda baja debe tener acta de junta directiva/gerencia autorizando la enajenación/retiro, con avalúo de valor razonable si es venta a parte relacionada.\n2. PARTES RELACIONADAS (Sección 33): Ventas a socios, directivos, empresas del grupo -> revelar naturaleza, términos, montos. Precio debe ser de mercado (valor razonable).\n3. IMPUESTOS EN VENTA DE ACTIVOS FIJOS (Ley 822):\n   • IVA 15%: La venta de activos fijos USADOS por el sujeto pasivo NO está gravada con IVA (Art. 7 LCT - enajenación ocasional de bienes de uso), salvo vehículos (sí gravados).\n   • IR 30%: La ganancia en venta de activo fijo SÍ se incluye en renta neta imponible. La pérdida SÍ es deducible.\n   • Retención 1% (Art. 51 LCT): Aplica a compras de bienes muebles usados a personas naturales no comerciantes.\n4. DOCUMENTACIÓN MÍNIMA: Factura de venta, acta de entrega-recepción, avalúo pericial (si > C$ 500,000 o parte relacionada), comprobante de pago, cancelación registral (vehículos/inmuebles).\n5. CONCILIACIÓN PPE: La nota de conciliación PPE (Sección 8) debe mostrar: Costo inicio, Adiciones, Bajas (costo y dep. acum.), Depreciación ejercicio, Deterioro, Costo final, Dep. acum. final, Valor neto final.",
      citas: ["LCT-ART7", "LCT-ART51", "NIIF-SEC17", "NIIF-SEC33"]
    },
    {
      tipo: "modelo",
      componenteModelo: "ppe-reconocimiento"
    },
    {
      tipo: "modelo",
      componenteModelo: "ppe-depreciacion-componentes"
    },
    {
      tipo: "modelo",
      componenteModelo: "ppe-deterioro"
    },
    {
      tipo: "modelo",
      componenteModelo: "ppe-baja"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Capitalización de costo inicial de maquinaria importada (precio FOB, flete, seguro, DAI/aranceles no recuperables, IVA acreditable 15%, instalación y prueba) separando partidas no capitalizables",
      enunciado: "La empresa 'Industrial Mecánica del Norte S.A.' importa una máquina CNC desde Alemania. Los costos incurridos (en C$) son:\n• Precio FOB fábrica Alemania: € 45,000 (T.C. BCN C$ 40.50 = C$ 1,822,500)\n• Flete marítimo y seguro internacional: US$ 3,200 (T.C. C$ 36.60 = C$ 117,120)\n• DAI / Arancel de importación (5% sobre CIF): C$ 96,981 (NO recuperable)\n• IVA Importación 15% sobre (CIF + DAI): C$ 305,490 (ACREDITABLE - la empresa es sujeto de crédito fiscal)\n• Gastos de aduana, manipuleo puerto Corinto: C$ 18,500\n• Flete interno puerto Corinto - Planta Managua: C$ 12,300\n• Instalación, montaje, calibración, pruebas técnicas (ingenieros especializados): C$ 85,000\n• Insumos consumidos durante pruebas (material, lubricantes, energía): C$ 7,200\n• Capacitación operarios (curso 40 hrs proveedor): C$ 25,000\n• Gastos de inauguración y publicidad lanzamiento nueva línea: C$ 15,000\n• Intereses préstamo bancario para financiar importación (devengados durante instalación 45 días): C$ 42,000\nDetermine el COSTO INICIAL CAPITALIZABLE del activo (cuenta 12131 Maquinaria) y las partidas que se registran como GASTO DEL EJERCICIO. Registre los asientos.",
      explicacion: "ANÁLISIS DE CAPITALIZACIÓN (Sección 17 NIIF PYMES):\n\nCAPITALIZABLES (Forman parte del costo del activo 12131):\n1. Precio FOB convertido: C$ 1,822,500\n2. Flete y seguro internacional: C$ 117,120\n3. DAI / Arancel 5% (no recuperable): C$ 96,981\n4. Gastos aduana/manipuleo: C$ 18,500\n5. Flete interno a planta: C$ 12,300\n6. Instalación, montaje, calibración, pruebas técnicas: C$ 85,000\n   SUBTOTAL CAPITALIZABLE = C$ 2,152,401\n\nNO CAPITALIZABLES (Gasto del ejercicio en Resultados):\n7. IVA Importación 15% ACREDITABLE: C$ 305,490 → 11711 IVA Crédito Fiscal\n8. Insumos consumidos en pruebas: C$ 7,200 → 61111 Costo Producción / 61311 Gasto Admin\n9. Capacitación operarios: C$ 25,000 → 61311 Gastos Administración (Capacitación)\n10. Gastos inauguración/publicidad: C$ 15,000 → 61211 Gastos Venta (Publicidad)\n11. Intereses préstamo (NIIF PYMES NO capitaliza costos endeudamiento): C$ 42,000 → 61311 Gastos Financieros\n   SUBTOTAL GASTOS = C$ 394,690\n\nTOTAL DESEMBOLSO EFECTIVO = C$ 2,152,401 + C$ 394,690 = C$ 2,547,091\n\nASIENTO DE REGISTRO INICIAL (Fecha llegada/puesta en marcha):",
      asiento: [
        { "cuenta": "12131 - Maquinaria y Equipo (CNC) - COSTO CAPITALIZABLE", "debe": 2152401.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (15% Importación Acreditable)", "debe": 305490.00, "haber": 0 },
        { "cuenta": "61311 - Gastos Administración (Capacitación)", "debe": 25000.00, "haber": 0 },
        { "cuenta": "61211 - Gastos Venta (Inauguración/Publicidad)", "debe": 15000.00, "haber": 0 },
        { "cuenta": "61111 - Costo Producción / 61311 Gastos Admin (Insumos pruebas)", "debe": 7200.00, "haber": 0 },
        { "cuenta": "61311 - Gastos Financieros (Intereses préstamo)", "debe": 42000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores / 22111 Préstamos (Desembolso total)", "debe": 0, "haber": 2547091.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Maquinaria CNC (Costo)", "debe": ["2,152,401.00"], "haber": [], "saldo": "Deudor: C$ 2,152,401.00" },
        { "cuenta": "11711 IVA Crédito Fiscal", "debe": ["305,490.00"], "haber": [], "saldo": "Deudor: C$ 305,490.00" },
        { "cuenta": "61311 Gastos Admin (Capacitación)", "debe": ["25,000.00"], "haber": [], "saldo": "Deudor: C$ 25,000.00" },
        { "cuenta": "61211 Gastos Venta (Inauguración)", "debe": ["15,000.00"], "haber": [], "saldo": "Deudor: C$ 15,000.00" },
        { "cuenta": "61111/61311 Insumos Pruebas", "debe": ["7,200.00"], "haber": [], "saldo": "Deudor: C$ 7,200.00" },
        { "cuenta": "61311 Gastos Financieros (Intereses)", "debe": ["42,000.00"], "haber": [], "saldo": "Deudor: C$ 42,000.00" },
        { "cuenta": "11131/21211/22111 Proveedores/Bancos", "debe": [], "haber": ["2,547,091.00"], "saldo": "Acreedor: C$ 2,547,091.00" }
      ]
    },
    {
      titulo: "Caso 2: Depreciación por componentes de un edificio industrial (estructura principal vs. sistema de climatización central con vidas útiles distintas)",
      enunciado: "La empresa 'Textiles del Pacífico S.A.' construye una nave industrial en Managua. Costos totales incurridos (C$):\n• Estructura principal (cimientos, muros de concreto, techo metálico, pisos industriales): C$ 18,000,000\n• Sistema de climatización central (HVAC) para control temperatura/humedad producción textil: C$ 3,500,000\n• Instalaciones eléctricas especializadas (tableros, cableado, iluminación LED zona producción): C$ 1,500,000\n• Acabados interiores (oficinas admin, baños, comedor, pisos cerámicos): C$ 1,000,000\n• Terreno (segregado mediante avalúo catastral): C$ 4,000,000 (NO depreciable)\nLa gerencia estima vidas útiles: Estructura 30 años, HVAC 12 años, Eléctricas 20 años, Acabados 10 años. Valor residual estimado: 5% del costo por componente. Calcule la depreciación ANUAL por componente (método línea recta) y compare con depreciación FISCAL Art. 44 Reglamento LCT (Edificio Industrial 10% anual sobre total). Registre asiento mensual.",
      explicacion: "DEPRECIACIÓN CONTABLE POR COMPONENTES (Sección 17 NIIF PYMES):\n\n1. ESTRUCTURA PRINCIPAL: Costo C$ 18,000,000 - Valor Residual 5% (C$ 900,000) = Importe Depreciable C$ 17,100,000. Vida útil 30 años. Dep. Anual = 17,100,000 / 30 = C$ 570,000.\n2. SISTEMA HVAC: Costo C$ 3,500,000 - VR 5% (C$ 175,000) = Importe Dep. C$ 3,325,000. Vida útil 12 años. Dep. Anual = 3,325,000 / 12 = C$ 277,083.33.\n3. INSTALACIONES ELÉCTRICAS: Costo C$ 1,500,000 - VR 5% (C$ 75,000) = Importe Dep. C$ 1,425,000. Vida útil 20 años. Dep. Anual = 1,425,000 / 20 = C$ 71,250.\n4. ACABADOS INTERIORES: Costo C$ 1,000,000 - VR 5% (C$ 50,000) = Importe Dep. C$ 950,000. Vida útil 10 años. Dep. Anual = 950,000 / 10 = C$ 95,000.\n5. TERRENO: C$ 4,000,000 - NO DEPRECIABLE.\n\nTOTAL DEPRECIACIÓN CONTABLE ANUAL = 570,000 + 277,083.33 + 71,250 + 95,000 = C$ 1,013,333.33\nDEPRECIACIÓN MENSUAL CONTABLE = 1,013,333.33 / 12 = C$ 84,444.44\n\nDEPRECIACIÓN FISCAL (Art. 44 Reglamento LCT - Edificio Industrial 10% anual):\nCosto total edificio (excluye terreno) = 18,000,000 + 3,500,000 + 1,500,000 + 1,000,000 = C$ 24,000,000.\nDep. Fiscal Anual = 10% x 24,000,000 = C$ 2,400,000. Dep. Fiscal Mensual = C$ 200,000.\n\nCONCILIACIÓN FISCAL: Dep. Fiscal (C$ 2,400,000) > Dep. Contable (C$ 1,013,333). Diferencia = C$ 1,386,667 DEDUCIBLE EXTRA fiscal. Genera DIFERENCIA TEMPORARIA GRAVABLE → Pasivo por Impuesto Diferido 30% x 1,386,667 = C$ 416,000 al cierre año 1.\n\nASIENTO MENSUAL DE DEPRECIACIÓN CONTABLE (Componente por componente):",
      asiento: [
        { "cuenta": "61111 - Gasto Depreciación Estructura Principal", "debe": 47500.00, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación HVAC", "debe": 23090.28, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación Eléctricas", "debe": 5937.50, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación Acabados", "debe": 7916.67, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Edificio [CR] (Estructura)", "debe": 0, "haber": 47500.00 },
        { "cuenta": "12191 - Depreciación Acumulada Edificio [CR] (HVAC)", "debe": 0, "haber": 23090.28 },
        { "cuenta": "12191 - Depreciación Acumulada Edificio [CR] (Eléctricas)", "debe": 0, "haber": 5937.50 },
        { "cuenta": "12191 - Depreciación Acumulada Edificio [CR] (Acabados)", "debe": 0, "haber": 7916.67 }
      ],
      cuentasT: [
        { "cuenta": "12121 Edificio - Estructura (Costo)", "debe": ["18,000,000.00"], "haber": [], "saldo": "Deudor: C$ 18,000,000.00" },
        { "cuenta": "12121 Edificio - HVAC (Costo)", "debe": ["3,500,000.00"], "haber": [], "saldo": "Deudor: C$ 3,500,000.00" },
        { "cuenta": "12121 Edificio - Eléctricas (Costo)", "debe": ["1,500,000.00"], "haber": [], "saldo": "Deudor: C$ 1,500,000.00" },
        { "cuenta": "12121 Edificio - Acabados (Costo)", "debe": ["1,000,000.00"], "haber": [], "saldo": "Deudor: C$ 1,000,000.00" },
        { "cuenta": "12111 Terreno", "debe": ["4,000,000.00"], "haber": [], "saldo": "Deudor: C$ 4,000,000.00" },
        { "cuenta": "12191 Dep. Acum. Estructura (Año 1)", "debe": [], "haber": ["570,000.00"], "saldo": "Acreedor [CR]: C$ 570,000.00" },
        { "cuenta": "12191 Dep. Acum. HVAC (Año 1)", "debe": [], "haber": ["277,083.33"], "saldo": "Acreedor [CR]: C$ 277,083.33" },
        { "cuenta": "12191 Dep. Acum. Eléctricas (Año 1)", "debe": [], "haber": ["71,250.00"], "saldo": "Acreedor [CR]: C$ 71,250.00" },
        { "cuenta": "12191 Dep. Acum. Acabados (Año 1)", "debe": [], "haber": ["95,000.00"], "saldo": "Acreedor [CR]: C$ 95,000.00" },
        { "cuenta": "61111 Gasto Depreciación Total (Año 1)", "debe": ["1,013,333.33"], "haber": [], "saldo": "Deudor: C$ 1,013,333.33" },
        { "cuenta": "21811 Pasivo Imp. Diferido (Año 1)", "debe": [], "haber": ["416,000.01"], "saldo": "Acreedor: C$ 416,000.01 (Dif. temporaria gravable)" }
      ]
    },
    {
      titulo: "Caso 3: Cálculo y registro de deterioro del valor de un equipo industrial (comparando Valor en Libros vs. Valor Razonable neto y Valor en Uso)",
      enunciado: "Al 31 de diciembre 2025, 'Metalúrgica Centroamericana S.A.' evalúa un equipo de laminación en frío. Datos:\n• Costo histórico: C$ 8,500,000\n• Depreciación acumulada al 31 dic 2025: C$ 4,200,000\n• Deterioro acumulado previo: C$ 0\n• Valor en libros neto: C$ 4,300,000\n• INDICIOS DE DETERIORO: (a) Nueva normativa ambiental requiere filtros costosos no previstos; (b) Caída 30% pedidos sector automotriz (cliente principal); (c) Equipo operando al 45% capacidad.\n• VALOR RAZONABLE: Avalúo pericial independiente = C$ 3,200,000. Costos de venta estimados (comisión corredor 3%, flete, legal) = C$ 160,000. Valor Razonable NETO = C$ 3,040,000.\n• VALOR EN USO: Flujos efectivo futuros esperados (5 años restantes): Año 1: C$ 600,000; Año 2: C$ 550,000; Año 3: C$ 500,000; Año 4: C$ 450,000; Año 5: C$ 400,000. Valor terminal (chatarra): C$ 150,000. Tasa descuento pre-impuestos (WACC ajustado riesgo): 14%.\nDetermine el Importe Recuperable, la pérdida por deterioro (si procede) y registre el asiento.",
      explicacion: "DETERMINACIÓN DEL IMPORTE RECUPERABLE (Sección 27 / NIC 36):\n\n1. VALOR RAZONABLE MENOS COSTOS DE VENTA:\n   Valor Razonable (avalúo) = C$ 3,200,000\n   (-) Costos de venta = C$ 160,000\n   = VALOR RAZONABLE NETO = C$ 3,040,000\n\n2. VALOR EN USO (VAN flujos futuros descontados al 14%):\n   Año 1: 600,000 / 1.14^1 = 526,316\n   Año 2: 550,000 / 1.14^2 = 422,825\n   Año 3: 500,000 / 1.14^3 = 337,656\n   Año 4: 450,000 / 1.14^4 = 264,124\n   Año 5: 400,000 / 1.14^5 = 207,552\n   Valor Terminal: 150,000 / 1.14^5 = 77,832\n   VALOR EN USO = 526,316 + 422,825 + 337,656 + 264,124 + 207,552 + 77,832 = C$ 1,836,305\n\n3. IMPORTE RECUPERABLE = MAYOR (Valor Razonable Neto C$ 3,040,000 ; Valor en Uso C$ 1,836,305) = C$ 3,040,000\n\n4. COMPARACIÓN:\n   Valor en Libros Neto = C$ 4,300,000\n   Importe Recuperable = C$ 3,040,000\n   PÉRDIDA POR DETERIORO = 4,300,000 - 3,040,000 = C$ 1,260,000\n\n5. REVELACIÓN EN NOTAS: Naturaleza del activo, indicios (normativa ambiental, caída demanda), método valor razonable (avalúo independiente), tasa descuento 14%, monto pérdida C$ 1,260,000 reconocido en resultados.\n\nASIENTO DE RECONOCIMIENTO DE PÉRDIDA POR DETERIORO (31 dic 2025):",
      asiento: [
        { "cuenta": "61111 - Pérdida por Deterioro de PPE (Resultado)", "debe": 1260000.00, "haber": 0 },
        { "cuenta": "12192 - Deterioro Acumulado PPE [CR] (Cuenta correctora)", "debe": 0, "haber": 1260000.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Equipo Laminación (Costo)", "debe": ["8,500,000.00"], "haber": [], "saldo": "Deudor: C$ 8,500,000.00" },
        { "cuenta": "12191 Dep. Acum. Equipo (al 31 dic 2025)", "debe": [], "haber": ["4,200,000.00"], "saldo": "Acreedor [CR]: C$ 4,200,000.00" },
        { "cuenta": "12192 Deterioro Acum. Equipo (Nuevo)", "debe": [], "haber": ["1,260,000.00"], "saldo": "Acreedor [CR]: C$ 1,260,000.00" },
        { "cuenta": "EQUIPO NETO EN LIBROS (31 dic 2025)", "debe": ["3,040,000.00"], "haber": [], "saldo": "Deudor: C$ 3,040,000.00 (Igual a Importe Recuperable)" },
        { "cuenta": "61111 Pérdida por Deterioro 2025", "debe": ["1,260,000.00"], "haber": [], "saldo": "Deudor: C$ 1,260,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Revaluación de terreno y edificio bajo el Modelo de Revaluación (registrando el superávit en ORI)",
      enunciado: "La empresa 'Agroindustrial Las Segovias S.A.' decide cambiar su política contable para la clase 'Terrenos y Edificios' del Modelo del Costo al Modelo de Revaluación (Sección 17 NIIF PYMES) a partir del 1 enero 2025. Al 31 diciembre 2024 (fecha de transición), los saldos son:\n• TERRENO: Costo histórico C$ 3,000,000. Valor razonable (avalúo catastral/comercial) C$ 12,000,000.\n• EDIFICIO INDUSTRIAL: Costo histórico C$ 15,000,000. Depreciación acumulada C$ 6,000,000. Valor neto en libros C$ 9,000,000. Valor razonable (avalúo pericial) C$ 18,000,000. Vida útil restante estimada 15 años. Valor residual 5%.\nLa tasa de impuesto diferido es 30% (IR Nicaragua). Registre: (a) Ajuste inicial de revaluación al 1 ene 2025 (superávit bruto, impuesto diferido, ORI neto); (b) Depreciación 2025 sobre valor revaluado; (c) Transferencia anual opcional de depreciación adicional revaluada a Resultados Acumulados.",
      explicacion: "REVALUACIÓN INICIAL AL 1 ENERO 2025 (Fecha de transición a Modelo Revaluación):\n\nA) TERRENO (No depreciable):\n   Valor Razonable C$ 12,000,000 - Costo C$ 3,000,000 = SUPERÁVIT BRUTO C$ 9,000,000\n   Impuesto Diferido Pasivo (30% x 9,000,000) = C$ 2,700,000\n   SUPERÁVIT NETO EN ORI (Patrimonio) = C$ 6,300,000\n\nB) EDIFICIO INDUSTRIAL:\n   Valor Razonable C$ 18,000,000 - Valor Neto Libros C$ 9,000,000 = SUPERÁVIT BRUTO C$ 9,000,000\n   Impuesto Diferido Pasivo (30% x 9,000,000) = C$ 2,700,000\n   SUPERÁVIT NETO EN ORI = C$ 6,300,000\n   NUEVO COSTO REVALUADO EDIFICIO = C$ 18,000,000\n   DEP. ACUM. REINICIADA A CERO (se elimina dep. acum. anterior contra costo)\n\nTOTAL SUPERÁVIT BRUTO = C$ 18,000,000\nTOTAL IMPUESTO DIFERIDO PASIVO = C$ 5,400,000\nTOTAL SUPERÁVIT NETO ORI (3161) = C$ 12,600,000\n\nASIENTO DE REVALUACIÓN INICIAL (1 ene 2025):",
      asiento: [
        { "cuenta": "12111 - Terrenos (Aumento a valor razonable)", "debe": 9000000.00, "haber": 0 },
        { "cuenta": "12121 - Edificios (Aumento a valor razonable: 18,000,000 - 15,000,000 costo)", "debe": 3000000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Edificios [CR] (Eliminación)", "debe": 6000000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido (30% x 18,000,000)", "debe": 0, "haber": 5400000.00 },
        { "cuenta": "31611 - Superávit por Revaluación (ORI - Patrimonio) NETO", "debe": 0, "haber": 12600000.00 }
      ],
      cuentasT: [
        { "cuenta": "12111 Terrenos", "debe": ["12,000,000.00"], "haber": [], "saldo": "Deudor: C$ 12,000,000.00 (Valor Razonable)" },
        { "cuenta": "12121 Edificios (Costo Revaluado)", "debe": ["18,000,000.00"], "haber": [], "saldo": "Deudor: C$ 18,000,000.00 (Valor Razonable)" },
        { "cuenta": "12191 Dep. Acum. Edificios", "debe": ["6,000,000.00"], "haber": ["6,000,000.00"], "saldo": "C$ 0.00 (Reiniciada)" },
        { "cuenta": "21811 Pasivo Imp. Diferido", "debe": [], "haber": ["5,400,000.00"], "saldo": "Acreedor: C$ 5,400,000.00" },
        { "cuenta": "31611 Superávit Revaluación (ORI)", "debe": [], "haber": ["12,600,000.00"], "saldo": "Acreedor: C$ 12,600,000.00" },
        { "cuenta": "--- DEPRECIACIÓN 2025 SOBRE VALOR REVALUADO ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Edificio Revaluado C$ 18,000,000 - VR 5% (900,000) = Importe Dep. 17,100,000 / 15 años", "debe": [], "haber": [], "saldo": "Dep. Anual = C$ 1,140,000 (vs. C$ 600,000 costo histórico)" },
        { "cuenta": "61111 Gasto Depreciación 2025 (Edificio)", "debe": ["1,140,000.00"], "haber": [], "saldo": "Deudor: C$ 1,140,000.00" },
        { "cuenta": "12191 Dep. Acum. Edificio (2025)", "debe": [], "haber": ["1,140,000.00"], "saldo": "Acreedor [CR]: C$ 1,140,000.00" },
        { "cuenta": "--- TRANSFERENCIA ANUAL OPCIONAL (31 dic 2025) ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Dep. Adicional por Revaluación = 1,140,000 - 600,000 = C$ 540,000", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "31611 Superávit Revaluación (ORI)", "debe": ["540,000.00"], "haber": 0, "saldo": "Acreedor: Reducido a C$ 12,060,000" },
        { "cuenta": "31311 Resultados Acumulados", "debe": 0, "haber": ["540,000.00"], "saldo": "Acreedor: Incrementado en C$ 540,000 (Movimiento dentro Patrimonio)" }
      ]
    },
    {
      titulo: "Caso 5: Venta de vehículo de reparto antes de terminar su vida útil (cálculo de depreciación acumulada hasta la fecha de venta, baja del activo y determinación de ganancia o pérdida de capital)",
      enunciado: "La empresa 'Distribuidora Norteña S.A.' vende el 30 junio 2025 un camión de reparto (clasificación fiscal: Vehículo de Reparto/Trabajo Art. 44 LCT 20% anual). Datos:\n• Fecha adquisición: 1 enero 2022\n• Costo histórico: C$ 2,400,000\n• Vida útil contable estimada: 8 años (12.5% línea recta). Valor residual 5%.\n• Depreciación acumulada al 31 dic 2024: C$ 570,000 (3 años completos: 2022, 2023, 2024).\n• Precio de venta acordado: C$ 1,500,000\n• Costos de venta (comisión vendedor 2%, trámites traspaso propiedad, limpieza): C$ 35,000\n• Fecha venta: 30 junio 2025 (6 meses del año 2025).\nCalcule: (a) Depreciación enero-junio 2025; (b) Valor en libros neto al 30 jun 2025; (c) Producto neto de venta; (d) Ganancia o pérdida en venta; (e) Asiento completo de baja. Compare depreciación contable vs fiscal Art. 44 (20% anual).",
      explicacion: "CÁLCULOS PREVIOS:\n\n(a) DEPRECIACIÓN CONTABLE 2025 (6 meses ene-jun):\n   Importe depreciable = Costo 2,400,000 - VR 5% (120,000) = C$ 2,280,000\n   Dep. Anual = 2,280,000 / 8 = C$ 285,000\n   Dep. Mensual = 285,000 / 12 = C$ 23,750\n   Dep. Ene-Jun 2025 (6 meses) = 23,750 x 6 = C$ 142,500\n\n(b) VALOR EN LIBROS NETO 30 JUN 2025:\n   Costo histórico = C$ 2,400,000\n   (-) Dep. Acum. 31 dic 2024 = C$ 570,000\n   (-) Dep. Ene-Jun 2025 = C$ 142,500\n   = Dep. Acum. Total al 30 jun 2025 = C$ 712,500\n   VALOR EN LIBROS NETO = 2,400,000 - 712,500 = C$ 1,687,500\n\n(c) PRODUCTO NETO DE VENTA:\n   Precio venta = C$ 1,500,000\n   (-) Costos venta = C$ 35,000\n   = PRODUCTO NETO = C$ 1,465,000\n\n(d) GANANCIA/PÉRDIDA EN VENTA:\n   Producto Neto C$ 1,465,000 - Valor Libros Neto C$ 1,687,500 = PÉRDIDA C$ 222,500\n\n(e) COMPARACIÓN FISCAL Art. 44 (Vehículo Reparto 20% anual = 5 años):\n   Dep. Fiscal Anual = 20% x 2,400,000 = C$ 480,000\n   Dep. Fiscal Acum. 3.5 años (2022-2024 + 6m 2025) = 480,000 x 3.5 = C$ 1,680,000\n   Valor Libros Fiscal 30 jun 2025 = 2,400,000 - 1,680,000 = C$ 720,000\n   Ganancia/Pérdida Fiscal = 1,465,000 - 720,000 = GANANCIA FISCAL C$ 745,000 (tributa IR 30%)\n   Diferencia: Contable Pierde C$ 222,500 vs Fiscal Gana C$ 745,000 → Diferencia temporaria.\n\nASIENTO DE BAJA Y VENTA (30 junio 2025):",
      asiento: [
        { "cuenta": "11131 - Bancos (Producto neto venta)", "debe": 1465000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Vehículos [CR] (Cancelación total)", "debe": 712500.00, "haber": 0 },
        { "cuenta": "61311 - Pérdida en Venta de Activo Fijo (Resultado)", "debe": 222500.00, "haber": 0 },
        { "cuenta": "12141 - Equipo de Transporte y Vehículos (Baja costo histórico)", "debe": 0, "haber": 2400000.00 },
        { "cuenta": "--- DEPRECIACIÓN ENE-JUN 2025 (Asiento previo 30 jun) ---", "debe": 0, "haber": 0 },
        { "cuenta": "61111 - Gasto Depreciación Vehículo (Ene-Jun 2025)", "debe": 142500.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Vehículos [CR]", "debe": 0, "haber": 142500.00 }
      ],
      cuentasT: [
        { "cuenta": "12141 Camión Reparto (Costo)", "debe": ["2,400,000.00"], "haber": ["2,400,000.00"], "saldo": "C$ 0.00 (Dado de baja)" },
        { "cuenta": "12191 Dep. Acum. Camión (al 30 jun 2025)", "debe": ["712,500.00"], "haber": ["712,500.00"], "saldo": "C$ 0.00 (Cancelada)" },
        { "cuenta": "11131 Bancos (Cobro venta)", "debe": ["1,465,000.00"], "haber": [], "saldo": "Deudor: C$ 1,465,000.00" },
        { "cuenta": "61311 Pérdida Venta Activo", "debe": ["222,500.00"], "haber": [], "saldo": "Deudor: C$ 222,500.00 (Gasto en Resultados)" },
        { "cuenta": "61111 Gasto Depreciación 2025 (6 meses)", "debe": ["142,500.00"], "haber": [], "saldo": "Deudor: C$ 142,500.00" },
        { "cuenta": "--- CONCILIACIÓN FISCAL 2025 ---", "debe": [], "haber": [], "saldo": "" },
        { "cuenta": "Pérdida Contable C$ 222,500 vs Ganancia Fiscal C$ 745,000", "debe": [], "haber": [], "saldo": "Dif. Temporaria Deductible = 967,500 x 30% = Activo Imp. Diferido C$ 290,250" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u3-q1",
      pregunta: "Según la Sección 17 de NIIF para PYMES, ¿cuáles son los DOS criterios que deben cumplirse simultáneamente para reconocer un elemento de Propiedades, Planta y Equipo como activo?",
      opciones: [
        "Que sea tangible y que tenga vida útil mayor a un año",
        "Que sea probable la entrada de beneficios económicos futuros Y que su costo pueda medirse con fiabilidad",
        "Que tenga valor residual positivo y que se use en producción",
        "Que esté completamente pagado y que tenga factura a nombre de la empresa"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 17.7 NIIF PYMES: Un elemento de PPE se reconoce como activo si y solo si: (a) es probable que los beneficios económicos futuros asociados al elemento fluyan a la entidad; y (b) el costo del elemento puede medirse con fiabilidad. Ambos criterios son obligatorios y simultáneos."
    },
    {
      id: "av-cont-u3-q2",
      pregunta: "¿Cuál de los siguientes costos NO forma parte del costo inicial capitalizable de un equipo importado según Sección 17 NIIF PYMES?",
      opciones: [
        "Flete internacional y seguro en tránsito",
        "DAI / Aranceles de importación no recuperables",
        "IVA de importación acreditable (15% en Nicaragua)",
        "Instalación, montaje y calibración técnica indispensable"
      ],
      respuestaCorrecta: 2,
      explicacion: "El IVA acreditable (crédito fiscal) NO forma parte del costo del activo; se registra en la cuenta 11711 IVA Crédito Fiscal. Los aranceles no recuperables, fletes, seguros, instalación SÍ se capitalizan. NIIF PYMES 17.16-17.18."
    },
    {
      id: "av-cont-u3-q3",
      pregunta: "La Sección 17 exige depreciación por componentes cuando:",
      opciones: [
        "El activo tiene más de 3 años de vida útil",
        "Una parte del activo tiene un costo significativo en relación al total Y una vida útil distinta",
        "La empresa tiene más de 50 empleados",
        "El activo se importa del extranjero"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIIF PYMES 17.23: Cada parte de un elemento de PPE con un costo que sea significativo en relación con el costo total del elemento se depreciará por separado. Ejemplo clásico: Edificio (estructura 30 años) vs. HVAC (12 años) vs. Acabados (10 años)."
    },
    {
      id: "av-cont-u3-q4",
      pregunta: "Según el Art. 44 del Reglamento de la Ley 822 (Ley de Concertación Tributaria) en Nicaragua, ¿cuál es la tasa máxima anual de depreciación fiscal para VEHÍCULOS DE REPARTO/TRABAJO (camiones, volquetas, tractocamiones)?",
      opciones: [
        "10% anual (10 años)",
        "12.5% anual (8 años)",
        "20% anual (5 años)",
        "50% anual (2 años)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Art. 44 Reglamento LCT: Vehículos de reparto/trabajo (camiones, volquetas, tractocamiones, maquinaria móvil) = 20% anual (vida útil 5 años). Otros vehículos (autos, pick-ups, motos) = 12.5% (8 años). Equipos cómputo = 50% (2 años). Edificios industriales = 10% (10 años)."
    },
    {
      id: "av-cont-u3-q5",
      pregunta: "En el Modelo de Revaluación (Sección 17 NIIF PYMES), ¿dónde se reconoce inicialmente el superávit por revaluación (aumento del valor razonable sobre el valor en libros)?",
      opciones: [
        "En el Estado de Resultados como ingreso del ejercicio",
        "En el Otro Resultado Integral (ORI) y se acumula en Patrimonio (Superávit por Revaluación), neto de impuesto diferido",
        "Directamente en Resultados Acumulados (Utilidades Retenidas)",
        "En una cuenta de reserva legal obligatoria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 17.31: El aumento del importe en libros derivado de la revaluación se reconocerá en el Otro Resultado Integral y se acumulará en el patrimonio bajo la rúbrica 'Superávit por Revaluación', neto de impuesto diferido. Solo se reconoce en resultados si revierte una pérdida por revaluación previa del mismo activo."
    },
    {
      id: "av-cont-u3-q6",
      pregunta: "¿Qué sucede con el superávit por revaluación remanente en patrimonio cuando se da de baja (vende) un activo revaluado?",
      opciones: [
        "Permanece en la cuenta de Superávit por Revaluación indefinidamente",
        "Se transfiere DIRECTAMENTE a Resultados Acumulados (Utilidades Retenidas), NO por resultados",
        "Se reconoce como ganancia en el Estado de Resultados del ejercicio de la venta",
        "Se destina a Reserva Legal obligatoria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 17.35: Al dar de baja el activo revaluado, el saldo del superávit por revaluación correspondiente a ese activo se transfiere directamente a resultados acumulados (utilidades retenidas). No pasa por el estado de resultados."
    },
    {
      id: "av-cont-u3-q7",
      pregunta: "Según la Sección 27 NIIF PYMES / NIC 36, el Importe Recuperable de un activo se define como:",
      opciones: [
        "El valor razonable del activo en el mercado actual",
        "El mayor entre el Valor Razonable menos costos de venta y el Valor en Uso",
        "El valor en libros neto de depreciación acumulada",
        "El costo de reposición del activo nuevo equivalente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 27.19 / NIC 36: Importe Recuperable = Mayor (Valor Razonable - Costos de Venta ; Valor en Uso). El Valor en Uso es el VAN de flujos futuros descontados a tasa pre-impuestos. Si Valor en Libros > Importe Recuperable → Pérdida por deterioro."
    },
    {
      id: "av-cont-u3-q8",
      pregunta: "¿Cuál de los siguientes es un INDICIO EXTERNO de deterioro de activos según Sección 27?",
      opciones: [
        "Daño físico evidente en la maquinaria",
        "Cambio en la forma de uso del activo (planta ociosa)",
        "Disminución significativa del valor de mercado del activo más allá del paso del tiempo normal",
        "Rendimiento económico peor que el presupuesto interno"
      ],
      respuestaCorrecta: 2,
      explicacion: "Indicios EXTERNOS (Sección 27.12): (a) Disminución valor mercado > esperada; (b) Cambios adversos tecnología/mercado/leyes; (c) Aumento tasas interés afecta descuento; (d) Valor libros netos > capitalización bursátil. Los otros son indicios INTERNOS (27.13)."
    },
    {
      id: "av-cont-u3-q9",
      pregunta: "Una entidad reconoció una pérdida por deterioro de C$ 500,000 en 2023. En 2025, las condiciones cambiaron y el importe recuperable aumentó. Según Sección 27 / NIC 36, ¿puede revertirse la pérdida por deterioro?",
      opciones: [
        "No, las pérdidas por deterioro de PPE NUNCA se revierten",
        "Sí, si ha habido un cambio en las estimaciones usadas para determinar el importe recuperable, PERO el valor en libros incrementado no debe exceder el que se habría tenido sin la pérdida previa (neto de depreciación)",
        "Solo si el activo se vende",
        "Solo con autorización de la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "Sección 27.33 / NIC 36: La pérdida por deterioro de PPE SÍ es reversible (a diferencia de goodwill). La reversión se reconoce en resultados. Límite: el importe en libros tras la reversión no puede exceder el importe en libros que se habría determinado (neto de depreciación) si no se hubiera reconocido la pérdida original."
    },
    {
      id: "av-cont-u3-q10",
      pregunta: "Al vender un vehículo de reparto con costo C$ 1,800,000, depreciación acumulada C$ 1,200,000 y deterioro acumulado C$ 150,000, por un precio neto de venta de C$ 400,000, ¿cuál es la ganancia o pérdida en la venta?",
      opciones: [
        "Ganancia de C$ 50,000",
        "Pérdida de C$ 50,000",
        "Pérdida de C$ 150,000",
        "Ganancia de C$ 150,000"
      ],
      respuestaCorrecta: 1,
      explicacion: "Valor en libros neto = Costo 1,800,000 - Dep. Acum. 1,200,000 - Deterioro Acum. 150,000 = C$ 450,000. Producto neto venta = C$ 400,000. Pérdida = 400,000 - 450,000 = -C$ 50,000 (Pérdida)."
    },
    {
      id: "av-cont-u3-q11",
      pregunta: "En Nicaragua, si la depreciación CONTABLE calculada por una empresa (ej. 25% anual por método saldos decrecientes) EXCEDE la depreciación FISCAL máxima permitida por Art. 44 Reglamento LCT (ej. 20% anual línea recta para vehículo reparto), ¿cuál es el tratamiento contable y fiscal?",
      opciones: [
        "El exceso es 100% deducible en IR",
        "El exceso es gasto no deducible (Art. 43 LCT), genera diferencia temporaria deducible → Activo por Impuesto Diferido 30% (Sección 29)",
        "Se debe cambiar la política contable para igualar a la fiscal",
        "Se ignora la diferencia, no afecta impuestos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ley 822 Art. 43 y 52, Sección 29 NIIF PYMES: La depreciación contable > depreciación fiscal = exceso no deducible. Diferencia temporaria DEDUCIBLE futura → Activo por Impuesto Diferido = 30% x exceso. Ejemplo: Dep. Contable C$ 500k vs Fiscal C$ 400k → Exceso C$ 100k no deducible → Activo Imp. Diferido C$ 30k."
    },
    {
      id: "av-cont-u3-q12",
      pregunta: "¿Cuál es el tratamiento del IVA (15%) en la importación de maquinaria para una empresa sujeta de crédito fiscal en Nicaragua, al capitalizar el costo inicial bajo NIIF PYMES Sección 17?",
      opciones: [
        "Se capitaliza como parte del costo del activo",
        "Se registra como gasto del ejercicio en Resultados",
        "Se registra en IVA Crédito Fiscal (11711) y NO forma parte del costo del activo",
        "Se paga a Hacienda y se olvida"
      ],
      respuestaCorrecta: 2,
      explicacion: "El IVA acreditable (crédito fiscal) es un activo financiero (derecho a compensar contra IVA débito), NO un costo del activo. Se registra en 11711 IVA Crédito Fiscal. Solo el IVA NO acreditable (cuando la empresa no tiene derecho a crédito) se capitaliza. Sección 17.16.c NIIF PYMES: 'impuestos no recuperables de la compra'."
    }
  ]
};