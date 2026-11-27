// src/data/materias/carrera/finanzas/unidad1.js
// Nivel Carrera - Unidad 1: Análisis Financiero Integral y Gestión del Capital de Trabajo

export const unidad1 = {
  id: "carr-fin-u1",
  numero: 1,
  titulo: "Análisis Financiero Integral y Gestión del Capital de Trabajo",
  subtitulo: "Análisis vertical y horizontal, razones financieras, sistema DuPont, ciclo de conversión de efectivo y administración de liquidez",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "Introducción al Análisis Financiero Integral (Nicaragua, C$)\nEl análisis financiero integral interpreta los estados financieros —Estado de Situación Financiera y Estado de Resultados— para emitir juicios sobre liquidez, solvencia, eficiencia operativa y rentabilidad, y así apoyar decisiones de inversión, crédito, precios y gestión de tesorería. En Nicaragua, la información se presenta en Córdobas (C$) y, conforme a las NIIF para PYMES adoptadas por el Colegio de Contadores Públicos de Nicaragua (CCPN), los estados deben ser comparativos entre ejercicios, lo que hace posible el diagnóstico temporal. Una unidad financiera universitaria debe dominar tanto las metodologías de diagnóstico (análisis vertical y horizontal) como el sistema de razones financieras, la identidad DuPont y la administración del capital de trabajo y del ciclo de conversión de efectivo (CCE)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Normativo para el Análisis Financiero en Nicaragua",
      texto: "• NIIF para PYMES (CCPN): marco técnico obligatorio para entidades sin cotización bursátil; exige estados financieros comparativos que habiliten el análisis horizontal y el reconocimiento bajo el principio de devengo.\n• Ley No. 822 (Ley de Concertación Tributaria) y Reglamento: la contabilidad debe reflejar fielmente las operaciones gravadas con IVA (15 por ciento) y la base imponible del Impuesto sobre la Renta (30 por ciento), garantizando la consistencia de las cifras usadas en razones financieras y en la declaración anual ante la DGI.\n• Código de Comercio (Arts. 28 al 48): obliga a llevar libros oficiales (Diario, Mayor, Inventarios y Balances) conservados mínimo 10 años, soporte indispensable para auditorías y análisis financiero.\nCitas: [\"NIIF-SEC2\", \"LCT-ART107\", \"CC-ART28\"]",
      citas: ["NIIF-SEC2", "LCT-ART107", "CC-ART28"]
    },
    {
      tipo: "parrafo",
      texto: "1. Metodologías de Diagnóstico Financiero: Análisis Vertical y Análisis Horizontal\nEl diagnóstico financiero se apoya en dos metodologías complementarias que operan sobre los mismos estados financieros pero con objetivos distintos.\nA) Análisis Vertical (Porcentajes Integrales o Estructurales): consiste en expresar cada partida de un estado financiero como porcentaje de una partida base del mismo ejercicio, revelando la composición y estructura independiente del tamaño de la empresa. En el Estado de Situación Financiera la base es el ACTIVO TOTAL (100 por ciento); por ejemplo, si Bancos = C$ 120,000 y Activo Total = C$ 600,000, el peso de Bancos es del 20 por ciento. En el Estado de Resultados la base son las VENTAS NETAS (100 por ciento); si Costo de Ventas = C$ 480,000 y Ventas Netas = C$ 1,200,000, el costo de ventas representa el 40 por ciento y el margen bruto el 60 por ciento. Utilidad: detecta concentraciones de riesgo (inventario excesivo sobre el activo total) y permite comparar estructuras entre empresas de distinto tamaño o contra promedios sectoriales.\nB) Análisis Horizontal (Variaciones Interanuales): mide la evolución de cada partida entre dos o más ejercicios calculando la variación absoluta y la relativa. Variación Absoluta = Valor Año Actual - Valor Año Anterior. Variación Relativa = (Variación Absoluta / Valor Año Anterior) x 100. Ejemplo en Córdobas: Cuentas por Cobrar de C$ 200,000 en 2024 a C$ 260,000 en 2025 dan una variación absoluta de C$ 60,000 y una relativa del 30 por ciento. Si las ventas crecieron solo el 10 por ciento, el crecimiento desproporcionado de la cartera alerta sobre deterioro de la calidad crediticia o problemas de cobro. Un análisis riguroso combina ambos: el vertical revela la estructura del ejercicio y el horizontal revela tendencias y anomalías en el tiempo."
    },
    {
      tipo: "parrafo",
      texto: "2. Razones Financieras — Familia de Liquidez\nMiden la capacidad de la empresa para cumplir sus obligaciones a corto plazo (menor o igual a 12 meses) sin comprometer su operación, expresadas en Córdobas (C$).\nA) Razón Circulante = Activo Corriente / Pasivo Corriente. Indica cuántos córdobas de activo corriente existen por cada córdoba de pasivo corriente. Umbral de referencia: entre 1.5 y 2.0 se considera saludable; por debajo de 1.0 señala riesgo de insolvencia inminente.\nB) Prueba Ácida o Razón Rápida = (Activo Corriente - Inventarios) / Pasivo Corriente. Excluye los inventarios por ser el activo corriente menos líquido, midiendo la capacidad de pago inmediata. Umbral de referencia: idealmente igual o superior a 1.0; valores muy bajos evidencian dependencia de la venta de inventario para atender deudas.\nC) Capital de Trabajo Neto = Activo Corriente - Pasivo Corriente. Mide el colchón de liquidez operativo disponible en Córdobas. Un valor positivo indica que los activos líquidos de corto plazo cubren las obligaciones vencidas en menos de un año; un valor negativo indica dependencia de financiamiento externo o de largo plazo para el ciclo operativo.\nEjemplo numérico: Activo Corriente = C$ 500,000 (Caja C$ 50,000, Bancos C$ 100,000, Clientes C$ 150,000, Inventarios C$ 200,000); Pasivo Corriente = C$ 300,000 (Proveedores C$ 180,000, IVA débito fiscal C$ 60,000, retenciones C$ 60,000). Razón Circulante = C$ 500,000 / C$ 300,000 = 1.67. Prueba Ácida = (C$ 500,000 - C$ 200,000) / C$ 300,000 = 1.00. Capital de Trabajo Neto = C$ 500,000 - C$ 300,000 = C$ 200,000. Interpretación: liquidez circulante adecuada, prueba ácida justo en el umbral mínimo y un colchón operativo de C$ 200,000."
    },
    {
      tipo: "parrafo",
      texto: "3. Razones Financieras — Familia de Actividad o Eficiencia\nMiden qué tan eficientemente la empresa utiliza sus activos para generar ventas, expresadas en Córdobas (C$) y calculadas con promedios cuando las cifras provienen de estados de distintas fechas.\nA) Rotación de Inventarios = Costo de Ventas / Inventario Promedio. Días de Inventario (EPI) = 365 / Rotación de Inventarios. Ejemplo: Costo de Ventas C$ 480,000; Inventario Promedio C$ 120,000. Rotación = 4.0 veces al año; EPI = 365 / 4.0 = 91.25 días en bodega.\nB) Rotación de Cuentas por Cobrar = Ventas Netas a Crédito / Cuentas por Cobrar Promedio. Período Promedio de Cobro (PPC) = 365 / Rotación de Cuentas por Cobrar. Ejemplo: Ventas a Crédito C$ 900,000; Cartera Promedio C$ 100,000. Rotación = 9.0 veces; PPC = 365 / 9.0 = 40.5 días para cobrar.\nC) Rotación de Cuentas por Pagar = Compras a Crédito / Cuentas por Pagar Promedio. Período Promedio de Pago (PPP) = 365 / Rotación de Cuentas por Pagar. Mide cuánto tarda la empresa en pagar a sus proveedores; un PPP alto libera efectivo pero puede dañar relaciones comerciales si excede los plazos acordados.\nD) Rotación de Activos Totales = Ventas Netas / Activo Promedio Total. Mide cuántos córdobas de ventas genera cada córdoba de activo. Ejemplo: Ventas Netas C$ 1,200,000; Activo Promedio C$ 1,000,000. Rotación = 1.20.\nUtilidad: rotaciones bajas evidencian activos ociosos o cobranza lenta; rotaciones muy altas pueden indicar subcapitalización o falta de inventario para atender la demanda."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Umbrales de Interpretación y Señales de Alerta",
      texto: "• Umbrales de referencia en la práctica nicaragüense: Razón Circulante 1.5 a 2.0, Prueba Ácida igual o superior a 1.0, Días de Inventario según el giro (comercio 30-60 días, industria 60-120 días), PPC preferiblemente menor a los plazos de venta concedidos, y Cobertura de Intereses igual o superior a 3.0 veces.\n• Señales de alerta: Razón Circulante creciente con cartera vencida (inventario invendible), CCE superior a 90 días (crisis de tesorería latente), y apalancamiento financiero que eleva el punto muerto financiero del negocio.\n• Recomendación: nunca interprete una razón aislada; analícela en serie histórica (análisis horizontal) y contra el promedio del sector (análisis vertical).",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "4. Razones Financieras — Familia de Endeudamiento y Cobertura\nEvalúan el grado de apalancamiento financiero y la capacidad de la empresa para atender sus obligaciones de deuda, expresadas en Córdobas (C$).\nA) Razón de Deuda Total = Pasivo Total / Activo Total. Indica qué porcentaje de los activos fue financiado con recursos de terceros. Umbral de referencia: por debajo del 50 por ciento es posición conservadora; por encima del 60-70 por ciento implica riesgo financiero elevado y menor capacidad de endeudamiento adicional.\nB) Deuda a Patrimonio = Pasivo Total / Patrimonio. Relaciona fondos ajenos con fondos propios. Ejemplo: Pasivo Total C$ 400,000; Patrimonio C$ 600,000. Deuda a Patrimonio = 0.67, es decir, por cada C$ 1.00 de fondos propios existe C$ 0.67 de deuda.\nC) Cobertura de Intereses = UAII / Gastos Financieros. La UAII (Utilidad Antes de Intereses e Impuestos) mide cuántas veces la utilidad operativa cubre los gastos financieros (intereses de préstamos bancarios, pagarés y arrendamientos financieros). Umbral de referencia: igual o superior a 3.0 veces es seguro; entre 1.5 y 2.0 es alerta; por debajo de 1.0 la operación no genera suficiente utilidad para pagar sus intereses.\nEjemplo numérico: Pasivo Total C$ 400,000; Activo Total C$ 1,000,000; Patrimonio C$ 600,000 → Razón de Deuda Total = 40 por ciento; Deuda a Patrimonio = 0.67. UAII = C$ 150,000; Gastos Financieros = C$ 30,000 → Cobertura de Intereses = 5.0 veces.\nInterpretación: la empresa mantiene apalancamiento moderado y cubre holgadamente sus cargas financieras, lo que fortalece su capacidad para negociar nuevas líneas de crédito en el sistema financiero nicaragüense supervisado por la SIBOIF."
    },
    {
      tipo: "parrafo",
      texto: "5. Razones Financieras — Familia de Rentabilidad\nMiden la capacidad de la empresa para generar utilidades sobre ventas, activos y patrimonio, expresadas en Córdobas (C$) y porcentajes.\nA) Margen Bruto = (Ventas Netas - Costo de Ventas) / Ventas Netas. Ejemplo: Ventas Netas C$ 1,200,000; Costo de Ventas C$ 480,000 → Margen Bruto = (C$ 1,200,000 - C$ 480,000) / C$ 1,200,000 = 60 por ciento.\nB) Margen Operativo = Utilidad Operativa / Ventas Netas. Mide la rentabilidad de la operación tras gastos de administración y venta, antes de intereses e impuestos.\nC) Margen Neto = Utilidad Neta / Ventas Netas. Ejemplo: Utilidad Neta C$ 120,000; Ventas Netas C$ 1,200,000 → Margen Neto = 10 por ciento.\nD) ROA (Retorno sobre Activos) = Utilidad Neta / Activo Promedio Total. Ejemplo: Utilidad Neta C$ 120,000; Activo Promedio C$ 1,000,000 → ROA = 12 por ciento.\nE) ROE (Retorno sobre Patrimonio) = Utilidad Neta / Patrimonio Promedio. Ejemplo: Utilidad Neta C$ 120,000; Patrimonio Promedio C$ 600,000 → ROE = 20 por ciento.\nUtilidad: un ROE alto con margen neto bajo puede ocultar apalancamiento excesivo; por eso el análisis de rentabilidad debe ir acompañado del análisis de endeudamiento y del sistema DuPont."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Apalancamiento, Cobertura de Intereses y Cumplimiento Normativo",
      texto: "• SIBOIF regula el endeudamiento y la exposición de riesgo del sistema financiero nicaragüense; las líneas de crédito de corto plazo para capital de trabajo requieren estados financieros actualizados y razonabilidad en las coberturas de deuda.\n• Ley No. 822: los intereses pagados son gasto deducible del Impuesto sobre la Renta si están debidamente documentados y vinculados a la generación de ingresos gravados; los intereses de deuda no productiva pueden ser cuestionados por la DGI.\n• Código de Comercio y Ley de Sociedades Mercantiles: el patrimonio debe mantenerse suficiente para responder frente a terceros; los dividendos no pueden distribuirse si existe capital social no integrado o pérdidas que menoscaben el patrimonio.\nCitas: [\"SIBOIF-NORMS\", \"LCT-ART45\", \"CC-ART45\"]",
      citas: ["SIBOIF-NORMAS-PRUDENCIALES", "LCT-ART45", "CC-ART45"]
    },
    {
      tipo: "parrafo",
      texto: "6. Sistema DuPont (Descomposición del Retorno sobre Patrimonio)\nEl sistema DuPont descompone el ROE en tres componentes que revelan de dónde proviene la rentabilidad: el margen de operación, la eficiencia en el uso de los activos y el apalancamiento financiero.\nROE = Margen Neto x Rotación de Activos Totales x Multiplicador de Apalancamiento Financiero.\nDonde:\n• Margen Neto = Utilidad Neta / Ventas Netas (rentabilidad por cada córdoba de venta).\n• Rotación de Activos Totales = Ventas Netas / Activo Promedio Total (eficiencia del activo para generar ventas).\n• Multiplicador de Apalancamiento Financiero = Activo Promedio Total / Patrimonio Promedio (grado de financiamiento con deuda sobre fondos propios).\nDesarrollo algebraico: (Utilidad Neta / Ventas Netas) x (Ventas Netas / Activo Total) x (Activo Total / Patrimonio) = Utilidad Neta / Patrimonio = ROE. Las ventas y el activo total se cancelan, dejando la definición directa del ROE.\nEjemplo numérico en Córdobas: Utilidad Neta = C$ 120,000; Ventas Netas = C$ 1,200,000 → Margen Neto = 10 por ciento. Activo Promedio Total = C$ 1,000,000 → Rotación de Activos = 1.20. Patrimonio Promedio = C$ 600,000 → Multiplicador de Apalancamiento = C$ 1,000,000 / C$ 600,000 = 1.67.\nROE = 10 por ciento x 1.20 x 1.67 = 20 por ciento. Comprobación directa: C$ 120,000 / C$ 600,000 = 20 por ciento.\nInterpretación gerencial: si el ROE cae, DuPont permite identificar si la causa es menor margen neto (problema de precios o costos), menor rotación de activos (activos ociosos, exceso de inventario o cartera morosa), o menor apalancamiento (reducción de deuda). La versión extendida de cinco factores agrega la carga tributaria (Utilidad Neta / Utilidad Antes de Impuestos) y la carga financiera (Utilidad Antes de Impuestos / UAII) para aislar el efecto de impuestos y gastos financieros."
    },
    {
      tipo: "parrafo",
      texto: "7. Administración del Capital de Trabajo y Ciclo de Conversión de Efectivo (CCE)\nEl capital de trabajo neto (Activo Corriente - Pasivo Corriente) es el colchón operativo que permite sostener el ciclo de compras, producción, venta y cobro sin interrupciones. La administración óptima busca mantener el capital de trabajo suficiente sin inmovilizar excedentes ociosos.\nEl Ciclo de Conversión de Efectivo (CCE) mide los días que transcurre desde que la empresa desembolsa dinero para adquirir inventario hasta que recupera el efectivo por la venta:\nCCE = EPI + PPC - PPP, donde:\n• EPI (Días de Inventario) = 365 / Rotación de Inventarios: días que el dinero permanece inmovilizado en inventario antes de venderse.\n• PPC (Período Promedio de Cobro) = 365 / Rotación de Cuentas por Cobrar: días que transcurre desde la venta al crédito hasta el efectivo en caja.\n• PPP (Período Promedio de Pago) = 365 / Rotación de Cuentas por Pagar: días que la empresa tarda en pagar a sus proveedores, funcionando como financiamiento espontáneo.\nEjemplo numérico: EPI = 60 días, PPC = 45 días, PPP = 30 días. CCE = 60 + 45 - 30 = 75 días.\nInterpretación: la empresa tarda 75 días en recuperar el efectivo invertido en el ciclo operativo, menos los 30 días de financiamiento de proveedores. Un CCE alto obliga a financiar la diferencia con deuda de corto plazo o fondos propios, aumentando el costo financiero y el riesgo de quiebra técnica.\nEstrategias para reducir el CCE:\n1) Reducir EPI: inventario por demanda, sistema kardex, niveles mínimos y máximos de existencias, liquidación de inventario obsoleto con descuentos.\n2) Reducir PPC: cobranza activa, descuentos por pronto pago (por ejemplo, 2 por ciento si se paga a 10 días), facturación inmediata, seguimiento de cartera vencida y uso de factoring cuando sea necesario.\n3) Aumentar PPP sin dañar proveedores: negociar plazos de pago más largos (net 60 o net 90), pagos escalonados y acuerdos de consignación.\nPolíticas de crédito comercial: definir condiciones de crédito (net 30, 2/10 net 30), analizar el riesgo crediticio de cada cliente antes de otorgar cartera, asignar cupos de crédito por cliente, aplicar descuentos por pronto pago para incentivar el cobro anticipado y ejecutar cobranza preventiva antes del vencimiento.\nManejo óptimo de tesorería: preparar presupuesto de flujo de efectivo a 13 semanas, mantener un saldo precautorio de caja en Córdobas para imprevistos, invertir excedentes temporales en instrumentos del sistema financiero regulado por la SIBOIF, realizar conciliación bancaria diaria y proyectar flujos de efectivo para cubrir obligaciones fiscales (IVA, retenciones DGI, aportes INSS) y servicio de deuda."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "CCE, Políticas de Crédito y Manejo de Tesorería",
      texto: "• CCE óptimo: cuanto menor, mejor, sin sacrificar el nivel de servicio al cliente ni las relaciones con proveedores. En el comercio nicaragüense, un CCE entre 45 y 75 días es habitual según el giro; por encima de 90 días requiere un plan de choque de tesorería.\n• Regla de oro: nunca financie activos fijos con capital de trabajo a corto plazo; use deuda de largo plazo para inmovilizados y líneas de crédito rotativas solo para vacíos temporales de caja.\n• Monitoreo semanal: EPI, PPC y PPP deben revisarse cada semana con el kardex, el libro de cartera y el libro de proveedores para detectar desviaciones antes de que afecten la liquidez.",
      citas: []
    }
  ],
  ejemplos: [
    {
      id: "carr-fin-u1-ej1",
      titulo: "Razón Circulante, Prueba Ácida y Capital de Trabajo Neto para aprobar línea de crédito bancario",
      enunciado: "Distribuidora Las Brisas S.A. (Managua, Nicaragua) solicita una línea de crédito bancario de corto plazo para financiar su capital de trabajo. Presenta los siguientes datos al cierre del ejercicio en Córdobas (C$):\nActivo Corriente: Caja C$ 200,000; Bancos C$ 400,000; Clientes por Cobrar C$ 800,000; Inventarios C$ 600,000; Gastos Pagados por Anticipado C$ 50,000.\nPasivo Corriente: Proveedores C$ 900,000; IVA Débito Fiscal por Pagar C$ 120,000; Préstamo Bancario Corto Plazo C$ 300,000.\nCalcule la Razón Circulante, la Prueba Ácida y el Capital de Trabajo Neto. Determine si el banco debería aprobar la línea de crédito.",
      explicacion: "CUADRO FINANCIERO — ACTIVO CORRIENTE (C$):\nCaja General                                    200,000.00\nBancos Nacionales                               400,000.00\nClientes Nacionales (Cartera)                   800,000.00\nInventario de Mercaderías                       600,000.00\nGastos Pagados por Anticipado                    50,000.00\n-----------------------------------------------\nTotal Activo Corriente                        2,050,000.00\n\nCUADRO FINANCIERO — PASIVO CORRIENTE (C$):\nProveedores Nacionales                          900,000.00\nIVA Débito Fiscal por Pagar                     120,000.00\nPréstamos Bancarios Corto Plazo                 300,000.00\n-----------------------------------------------\nTotal Pasivo Corriente                        1,320,000.00\n\nCÁLCULOS:\n1. Razón Circulante = Activo Corriente / Pasivo Corriente = 2,050,000 / 1,320,000 = 1.55 veces.\n2. Prueba Ácida = (Activo Corriente - Inventarios - Gastos Pagados Anticipado) / Pasivo Corriente\n   = (2,050,000 - 600,000 - 50,000) / 1,320,000 = 1,400,000 / 1,320,000 = 1.06 veces.\n3. Capital de Trabajo Neto = Activo Corriente - Pasivo Corriente = 2,050,000 - 1,320,000 = C$ 730,000.00.\n\nINTERPRETACIÓN: La Razón Circulante de 1.55 se ubica dentro del rango saludable (1.5 a 2.0). La Prueba Ácida de 1.06 supera el umbral mínimo de 1.0, indicando que la empresa puede cubrir sus obligaciones inmediatas sin depender de la venta de inventarios. El Capital de Trabajo Neto es positivo por C$ 730,000.00, lo que brinda un colchón operativo sólido.\nDECISIÓN: El banco debería APROBAR la línea de crédito solicitada, pues la empresa presenta liquidez adecuada, cobertura inmediata suficiente y un CTN positivo que protege la operación. Se recomienda establecer un covenant de mantener Razón Circulante mínima de 1.40 y Prueba Ácida mínima de 1.00 durante la vigencia del crédito.",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Línea de Crédito Aprobada)", debe: 500000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Línea Revolvente)", debe: 0, haber: 500000.00 },
        { cuenta: "11131 - Bancos Nacionales (Saldo Disponible Línea)", debe: 0, haber: 0 }
      ],
      cuentasT: [
        { cuenta: "11131 Bancos Nacionales (Línea de Crédito)", debe: ["500,000.00"], haber: [], saldo: "Deudor: C$ 500,000.00" },
        { cuenta: "21311 Préstamos Bancarios CP (Línea Revolvente)", debe: [], haber: ["500,000.00"], saldo: "Acreedor: C$ 500,000.00" }
      ]
    },
    {
      id: "carr-fin-u1-ej2",
      titulo: "Análisis completo de rotación de cartera, inventarios y proveedores",
      enunciado: "Comercializadora El Paraíso S.A. (Nicaragua) presenta los siguientes datos anuales en Córdobas (C$):\n• Ventas a Crédito Netas: C$ 15,600,000\n• Costo de Ventas: C$ 10,400,000\n• Compras a Crédito Netas: C$ 9,600,000\n• Cuentas por Cobrar Promedio: C$ 1,950,000\n• Inventario Promedio: C$ 1,300,000\n• Proveedores Promedio: C$ 1,200,000\nCalcule las rotaciones y días promedio de cartera, inventarios y proveedores, y elabore el cuadro de actividad.",
      explicacion: "CUADRO DE ACTIVIDAD O EFICIENCIA (C$ y días):\nIndicador                              Fórmula                                      Resultado\nRotación de Cuentas por Cobrar         Ventas a Crédito / Cartera Promedio          15,600,000 / 1,950,000 = 8.0 veces\nPeríodo Promedio de Cobro (PPC)        365 / Rotación Cartera                       365 / 8.0 = 45.6 días\nRotación de Inventarios                Costo de Ventas / Inventario Promedio        10,400,000 / 1,300,000 = 8.0 veces\nDías de Inventario (EPI)               365 / Rotación Inventarios                   365 / 8.0 = 45.6 días\nRotación de Cuentas por Pagar          Compras a Crédito / Proveedores Promedio     9,600,000 / 1,200,000 = 8.0 veces\nPeríodo Promedio de Pago (PPP)         365 / Rotación Proveedores                   365 / 8.0 = 45.6 días\nRotación de Activos Totales            Ventas Netas / Activo Promedio Total         (requiere activo total) = N/D\n\nINTERPRETACIÓN: La empresa gira su cartera, inventarios y proveedores exactamente 8.0 veces al año, con 45.6 días en cada eslabón del ciclo. El PPC (45.6 días) equivale al PPP (45.6 días), por lo que no hay holgura de tesorería generada por el diferencial de plazos con proveedores. El capital de trabajo queda totalmente inmovilizado durante 45.6 días en cada rotación.\nRECOMENDACIÓN: Para liberar tesorería, la empresa debería negociar PPP superior a 45.6 días (p. ej. net 60) o reducir el PPC mediante descuentos por pronto pago y cobranza preventiva, acortando el CCE y disminuyendo la necesidad de financiamiento bancario.",
      asiento: [
        { cuenta: "11311 - Clientes Nacionales (Cartera Promedio)", debe: 1950000.00, haber: 0 },
        { cuenta: "11511 - Inventario de Mercaderías (Bodega Central)", debe: 1300000.00, haber: 0 },
        { cuenta: "21211 - Proveedores Nacionales (Crédito Proveedores)", debe: 0, haber: 1200000.00 }
      ],
      cuentasT: [
        { cuenta: "11311 Clientes Nacionales (Cartera Promedio)", debe: ["1,950,000.00"], haber: [], saldo: "Deudor: C$ 1,950,000.00" },
        { cuenta: "11511 Inventario de Mercaderías (Bodega)", debe: ["1,300,000.00"], haber: [], saldo: "Deudor: C$ 1,300,000.00" },
        { cuenta: "21211 Proveedores Nacionales (Crédito)", debe: [], haber: ["1,200,000.00"], saldo: "Acreedor: C$ 1,200,000.00" }
      ]
    },
    {
      id: "carr-fin-u1-ej3",
      titulo: "Cálculo del Ciclo de Conversión de Efectivo - CCE y ahorro financiero al reducir 10 días de inventario",
      enunciado: "Importadora del Pacífico S.A. (Nicaragua) opera con los siguientes datos anuales en Córdobas (C$):\n• EPI (Días de Inventario): 60 días\n• PPC (Período Promedio de Cobro): 45 días\n• PPP (Período Promedio de Pago): 30 días\n• Ventas Netas Anuales: C$ 36,500,000 (venta diaria promedio = C$ 100,000)\n• Tasa de financiamiento bancario: 18 por ciento anual\nCalcule el CCE actual, el capital de trabajo inmovilizado, el nuevo CCE tras reducir 10 días de inventario y el ahorro financiero anual en Córdobas.",
      explicacion: "CUADRO DEL CICLO DE CONVERSIÓN DE EFECTIVO (días y C$):\nConcepto                                Valor Actual        Valor Optimizado\nEPI — Días de Inventario                   60 días             50 días\nPPC — Período Promedio de Cobro            45 días             45 días\nPPP — Período Promedio de Pago             30 días             30 días\n----------------------------------------   -----------       --------------\nCCE = EPI + PPC - PPP                      75 días             65 días\n\nCÁLCULOS:\n1. CCE actual = 60 + 45 - 30 = 75 días.\n2. Venta diaria promedio = C$ 36,500,000 / 365 = C$ 100,000.00.\n3. Capital de trabajo inmovilizado actual = 75 días x C$ 100,000 = C$ 7,500,000.00.\n4. Nuevo CCE tras reducir 10 días de inventario = 50 + 45 - 30 = 65 días.\n5. Capital de trabajo inmovilizado optimizado = 65 días x C$ 100,000 = C$ 6,500,000.00.\n6. Reducción de inmovilización = C$ 7,500,000 - C$ 6,500,000 = C$ 1,000,000.00.\n7. Ahorro financiero anual = C$ 1,000,000 x 18 por ciento = C$ 180,000.00.\n\nINTERPRETACIÓN: Al reducir el EPI de 60 a 50 días (gestión de inventario por demanda, sistema kardex y liquidación de stock obsoleto), la empresa libera C$ 1,000,000.00 de capital de trabajo y ahorra C$ 180,000.00 anuales en costos financieros al 18 por ciento. Esta estrategia mejora la liquidez sin afectar el nivel de ventas.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías (Reducción 10 días)", debe: 0, haber: 1000000.00 },
        { cuenta: "11131 - Bancos Nacionales (Liberación de Tesorería)", debe: 1000000.00, haber: 0 },
        { cuenta: "62111 - Gastos Financieros (Ahorro por menor endeudamiento)", debe: 0, haber: 0 }
      ],
      cuentasT: [
        { cuenta: "11511 Inventario de Mercaderías (Reducción)", debe: [], haber: ["1,000,000.00"], saldo: "Abono por reducción: C$ 1,000,000.00" },
        { cuenta: "11131 Bancos Nacionales (Tesorería Liberada)", debe: ["1,000,000.00"], haber: [], saldo: "Deudor: C$ 1,000,000.00" }
      ]
    },
    {
      id: "carr-fin-u1-ej4",
      titulo: "Descomposición del ROE mediante el Sistema DuPont comparando dos empresas nicaragüenses",
      enunciado: "Se comparan dos empresas nicaragüenses con los siguientes datos anuales en Córdobas (C$):\nEmpresa A — Supermercados La Colonia: Ventas Netas C$ 45,000,000; Utilidad Neta C$ 2,250,000; Activo Promedio Total C$ 15,000,000; Patrimonio Promedio C$ 7,500,000.\nEmpresa B — Ferretería El Martillo: Ventas Netas C$ 18,000,000; Utilidad Neta C$ 2,700,000; Activo Promedio Total C$ 9,000,000; Patrimonio Promedio C$ 4,500,000.\nAplique el Sistema DuPont a ambas empresas y compare su ROE.",
      explicacion: "CUADRO DUPONT — DESCOMPOSICIÓN DEL ROE (C$ y porcentajes):\nComponente                          Empresa A (Supermercados)   Empresa B (Ferretería)\n--------------------------------    -----------------------     ------------------\nUtilidad Neta                       2,250,000.00              2,700,000.00\nVentas Netas                       45,000,000.00             18,000,000.00\nActivo Promedio Total              15,000,000.00             9,000,000.00\nPatrimonio Promedio                 7,500,000.00             4,500,000.00\nMargen Neto = UN / Ventas              5.0%                     15.0%\nRotación de Activos = Ventas / Activo   3.0 veces               2.0 veces\nMultiplicador = Activo / Patrimonio    2.0                      2.0\n--------------------------------    -----------------------     ------------------\nROE = Margen x Rotación x Mult.        30.0%                    60.0%\n\nCÁLCULOS EMPRESA A:\n• Margen Neto = 2,250,000 / 45,000,000 = 5.0 por ciento\n• Rotación de Activos = 45,000,000 / 15,000,000 = 3.0 veces\n• Multiplicador = 15,000,000 / 7,500,000 = 2.0\n• ROE = 5.0% x 3.0 x 2.0 = 30.0 por ciento (comprobación directa: 2,250,000 / 7,500,000 = 30.0%)\n\nCÁLCULOS EMPRESA B:\n• Margen Neto = 2,700,000 / 18,000,000 = 15.0 por ciento\n• Rotación de Activos = 18,000,000 / 9,000,000 = 2.0 veces\n• Multiplicador = 9,000,000 / 4,500,000 = 2.0\n• ROE = 15.0% x 2.0 x 2.0 = 60.0 por ciento (comprobación directa: 2,700,000 / 4,500,000 = 60.0%)\n\nINTERPRETACIÓN: Ambas empresas tienen el mismo multiplicador de capital (2.0), por lo que el diferencial de ROE no proviene del apalancamiento. La Empresa B duplica el ROE de la Empresa A (60% vs 30%) gracias a un margen neto tres veces superior (15% vs 5%), no por mayor rotación de activos. La Empresa A compite por volumen (rotación 3.0x) con márgenes ajustados (modelo retail); la Empresa B compite por margen (15.0%) con menor rotación (2.0x) y mayor valor agregado por venta.",
      asiento: [
        { cuenta: "41111 - Ventas Netas (Empresa A - Supermercados La Colonia)", debe: 0, haber: 45000000.00 },
        { cuenta: "41111 - Ventas Netas (Empresa B - Ferretería El Martillo)", debe: 0, haber: 18000000.00 },
        { cuenta: "51111 - Utilidad Neta (Empresa A)", debe: 0, haber: 2250000.00 },
        { cuenta: "51111 - Utilidad Neta (Empresa B)", debe: 0, haber: 2700000.00 },
        { cuenta: "12111 - Activo Promedio Total (Empresa A)", debe: 15000000.00, haber: 0 },
        { cuenta: "12111 - Activo Promedio Total (Empresa B)", debe: 9000000.00, haber: 0 },
        { cuenta: "31111 - Patrimonio Promedio (Empresa A)", debe: 0, haber: 7500000.00 },
        { cuenta: "31111 - Patrimonio Promedio (Empresa B)", debe: 0, haber: 4500000.00 }
      ],
      cuentasT: [
        { cuenta: "41111 Ventas Netas (Empresa A)", debe: [], haber: ["45,000,000.00"], saldo: "Acreedor: C$ 45,000,000.00" },
        { cuenta: "41111 Ventas Netas (Empresa B)", debe: [], haber: ["18,000,000.00"], saldo: "Acreedor: C$ 18,000,000.00" },
        { cuenta: "51111 Utilidad Neta (Empresa A)", debe: [], haber: ["2,250,000.00"], saldo: "Acreedor: C$ 2,250,000.00" },
        { cuenta: "51111 Utilidad Neta (Empresa B)", debe: [], haber: ["2,700,000.00"], saldo: "Acreedor: C$ 2,700,000.00" }
      ]
    },
    {
      id: "carr-fin-u1-ej5",
      titulo: "Evaluación de descuento por pronto pago ofrecido a clientes vs. costo de financiamiento bancario",
      enunciado: "Distribuidora del Oeste S.A. (Nicaragua) emite una factura a un cliente por C$ 200,000.00 con condiciones comerciales 2/10, neto 30 (2 por ciento de descuento si paga a los 10 días, plazo total 30 días). La empresa puede financiarse en el sistema bancario al 18 por ciento de interés anual. Determine si conviene ofrecer el descuento por pronto pago y calcule el ahorro neto en Córdobas.",
      explicacion: "CUADRO DE COMPARACIÓN — DESCUENTO POR PRONTO PAGO vs. FINANCIAMIENTO BANCARIO (C$):\nConcepto                                      Monto\n----------------------------------------  -----------\nMonto de la factura                          200,000.00\nDescuento por pronto pago (2 por ciento)       4,000.00\nMonto recibido si paga a 10 días              196,000.00\nPlazo de financiamiento (30 - 10)               20 días\nCosto financiero anual                         18.0 por ciento\nCosto financiero 20 días                        192.88\n----------------------------------------  -----------\nAHORRO NETO ANUALIZADO (por operación)       3,807.12\n\nCÁLCULOS:\n1. Descuento ofrecido = C$ 200,000 x 2 por ciento = C$ 4,000.00.\n2. Efectivo recibido al día 10 = C$ 200,000 - C$ 4,000 = C$ 196,000.00.\n3. Si la empresa necesita esos fondos antes del día 30, los financia por 20 días al 18 por ciento anual.\n4. Costo financiero 20 días = C$ 196,000 x 18 por ciento x (20 / 365) = C$ 192.88.\n5. Ahorro neto por operación = C$ 4,000.00 - C$ 192.88 = C$ 3,807.12.\n6. Tasa efectiva anual de renuncia al descuento (si no se cobra) = [2 / 98] x [365 / (30 - 10)] = 37.24 por ciento anual.\n\nINTERPRETACIÓN: Ofrecer el descuento del 2 por ciento por pago a 10 días le cuesta a la empresa C$ 4,000.00, pero si financia el anticipo al 18 por ciento anual el costo real de esos 20 días es solo C$ 192.88. El ahorro neto es C$ 3,807.12 por operación. Además, la tasa efectiva de renunciar al descuento (37.24 por ciento anual) duplica el costo bancario (18 por ciento), por lo que es altamente conveniente tanto ofrecer el descuento a clientes como financiar el anticipo con el banco si se requiere liquidez inmediata.\nDECISIÓN: Implementar la política de descuento por pronto pago (2/10, neto 30) y mantener una línea de crédito rotativa para cubrir el anticipo de caja cuando los clientes se acojan al descuento.",
      asiento: [
        { cuenta: "11311 - Clientes Nacionales (Factura emitida)", debe: 200000.00, haber: 0 },
        { cuenta: "41111 - Ventas Netas (Ingreso por venta)", debe: 0, haber: 200000.00 },
        { cuenta: "11131 - Bancos Nacionales (Cobro con descuento 2 por ciento)", debe: 196000.00, haber: 0 },
        { cuenta: "11311 - Clientes Nacionales (Cancelación factura)", debe: 0, haber: 200000.00 },
        { cuenta: "62111 - Gastos Financieros (Descuento otorgado por pronto pago)", debe: 4000.00, haber: 0 },
        { cuenta: "41211 - Ingresos Financieros (Recuperación descuento)", debe: 0, haber: 3807.12 }
      ],
      cuentasT: [
        { cuenta: "11311 Clientes Nacionales (Factura)", debe: ["200,000.00"], haber: ["200,000.00"], saldo: "Saldada: C$ 0.00" },
        { cuenta: "11131 Bancos Nacionales (Cobro anticipado)", debe: ["196,000.00"], haber: [], saldo: "Deudor: C$ 196,000.00" },
        { cuenta: "62111 Gastos Financieros (Descuento 2 por ciento)", debe: ["4,000.00"], haber: [], saldo: "Deudor: C$ 4,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "cfu1-q1",
      pregunta: "¿Cuál es la base de comparación utilizada en el análisis vertical del Estado de Situación Financiera?",
      opciones: [
        "Ventas Netas del período",
        "Activo Total de la misma fecha",
        "Patrimonio Promedio del ejercicio",
        "Costo de Ventas del año anterior"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el análisis vertical del Estado de Situación Financiera, cada partida (activo, pasivo, patrimonio) se expresa como porcentaje del Activo Total de esa misma fecha, permitiendo comparar la estructura independientemente del tamaño de la empresa."
    },
    {
      id: "cfu1-q2",
      pregunta: "¿Cuál es la fórmula del porcentaje de variación en el análisis horizontal?",
      opciones: [
        "(Valor actual + Valor base) / Valor base x 100",
        "(Valor actual - Valor base) / Valor base x 100",
        "Valor actual / Valor base x 100",
        "(Valor base - Valor actual) / Valor actual x 100"
      ],
      respuestaCorrecta: 1,
      explicacion: "La variación relativa (porcentual) se calcula como (valor período actual - valor período base) / valor período base x 100, lo que muestra el crecimiento o decrecimiento porcentual entre dos períodos."
    },
    {
      id: "cfu1-q3",
      pregunta: "¿Qué indica una Prueba Ácida inferior a 1.0?",
      opciones: [
        "La empresa tiene exceso de inventarios líquidos",
        "La empresa no puede cubrir sus obligaciones inmediatas sin vender inventarios",
        "La empresa tiene un Capital de Trabajo Neto muy alto",
        "La empresa no tiene pasivo corriente"
      ],
      respuestaCorrecta: 1,
      explicacion: "Una Prueba Ácida menor a 1.0 significa que los activos líquidos (sin inventarios) no son suficientes para cubrir el pasivo corriente, lo que indica dependencia de la venta de inventarios para atender deudas inmediatas."
    },
    {
      id: "cfu1-q4",
      pregunta: "¿Cuál de las siguientes razones mide cuántos días permanece el inventario en bodega antes de ser vendido?",
      opciones: [
        "Rotación de Cuentas por Cobrar",
        "Días de Inventario (EPI)",
        "Período Promedio de Pago",
        "Rotación de Activos Totales"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los Días de Inventario (Edad Promedio del Inventario) se calculan como 365 / Rotación de Inventarios y miden los días promedio que el inventario permanece almacenado antes de convertirse en venta."
    },
    {
      id: "cfu1-q5",
      pregunta: "Si el Período Promedio de Cobro es de 60 días y el Período Promedio de Pago es de 45 días, ¿qué implica para el ciclo de caja?",
      opciones: [
        "La empresa genera un excedente de tesorería de 15 días",
        "La empresa necesita financiamiento externo para cubrir 15 días de brecha de tesorería",
        "La empresa no tiene necesidad de capital de trabajo",
        "El Ciclo de Conversión de Efectivo es negativo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando el PPC (60 días) es mayor que el PPP (45 días), la empresa cobra más tarde de lo que paga, generando una brecha de 15 días que debe financiar con capital propio o líneas de crédito bancario."
    },
    {
      id: "cfu1-q6",
      pregunta: "¿Cuál es la fórmula del Ciclo de Conversión de Efectivo (CCE)?",
      opciones: [
        "CCE = EPI - PPC + PPP",
        "CCE = EPI + PPC - PPP",
        "CCE = PPP - EPI - PPC",
        "CCE = Ventas / Cuentas por Cobrar"
      ],
      respuestaCorrecta: 1,
      explicacion: "El CCE suma los días de permanencia del inventario (EPI) más los días de cobro a clientes (PPC), y resta los días de crédito otorgados por proveedores (PPP)."
    },
    {
      id: "cfu1-q7",
      pregunta: "¿Cuál es la interpretación de un Índice de Endeudamiento (Pasivo Total / Activo Total) del 65 por ciento?",
      opciones: [
        "La empresa está totalmente autofinanciada con capital propio",
        "El 65 por ciento de los activos está financiado con recursos de terceros, indicando apalancamiento elevado",
        "La empresa no tiene capacidad de endeudamiento adicional",
        "El patrimonio supera al pasivo en un 65 por ciento"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un índice de endeudamiento del 65 por ciento significa que el 65 por ciento de los activos fue financiado con deuda y solo el 35 por ciento con recursos propios, lo que representa un nivel de apalancamiento elevado y mayor riesgo financiero."
    },
    {
      id: "cfu1-q8",
      pregunta: "¿Qué indica una Cobertura de Intereses (UAII / Gastos Financieros) inferior a 3?",
      opciones: [
        "La empresa tiene exceso de liquidez inmediata",
        "La utilidad operativa cubre holgadamente los gastos financieros",
        "Existe riesgo de dificultad para atender los compromisos financieros ante caídas en la operatividad",
        "La empresa no tiene deuda bancaria"
      ],
      respuestaCorrecta: 2,
      explicacion: "Una cobertura de intereses inferior a 3 indica que la utilidad operativa no cubre con suficiente holgura los gastos financieros, lo que genera vulnerabilidad ante disminuciones en los ingresos o aumentos en las tasas de interés."
    },
    {
      id: "cfu1-q9",
      pregunta: "En el Sistema DuPont, ¿qué representa el Multiplicador de Apalancamiento Financiero?",
      opciones: [
        "Ventas Netas / Utilidad Neta",
        "Activo Total / Patrimonio",
        "Utilidad Neta / Ventas Netas",
        "Ventas Netas / Activo Total"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Multiplicador de Apalancamiento Financiero = Activo Total / Patrimonio y mide el grado de apalancamiento financiero, indicando cuántos córdobas de activos existen por cada córdoba de capital propio."
    },
    {
      id: "cfu1-q10",
      pregunta: "¿Cómo se calcula el ROE según la descomposición DuPont?",
      opciones: [
        "Margen Neto × Rotación de Activos × Multiplicador de Apalancamiento Financiero",
        "Utilidad Neta × Activo Total × Patrimonio",
        "Margen Bruto × Rotación de Inventarios × Cobertura de Intereses",
        "ROA × Índice de Endeudamiento × Días de Inventario"
      ],
      respuestaCorrecta: 0,
      explicacion: "El Sistema DuPont descompone el ROE como: ROE = Margen Neto × Rotación de Activos × Multiplicador de Apalancamiento Financiero, donde cada factor representa rentabilidad sobre ventas, eficiencia de uso de activos y apalancamiento financiero respectivamente."
    },
    {
      id: "cfu1-q11",
      pregunta: "¿Qué indica un Margen Neto del 12 por ciento en el Estado de Resultados?",
      opciones: [
        "Por cada C$ 1.00 de ventas, la empresa retiene C$ 0.12 de utilidad neta",
        "La empresa tiene C$ 0.12 de activos por cada C$ 1.00 de pasivo",
        "La utilidad operativa cubre 12 veces los gastos financieros",
        "El 12 por ciento del activo está financiado con capital propio"
      ],
      respuestaCorrecta: 0,
      explicacion: "El Margen Neto = Utilidad Neta / Ventas Netas. Un 12 por ciento significa que por cada C$ 1.00 facturado en ventas, la empresa retiene C$ 0.12 como ganancia neta después de todos los costos, gastos e impuestos."
    },
    {
      id: "cfu1-q12",
      pregunta: "Si el ROE de una empresa es del 25 por ciento pero su Margen Neto es solo del 4 por ciento y su Rotación de Activos es de 1.25, ¿cuál es su Multiplicador de Apalancamiento Financiero?",
      opciones: [
        "2.0",
        "5.0",
        "1.25",
        "25.0"
      ],
      respuestaCorrecta: 1,
      explicacion: "ROE = Margen Neto × Rotación de Activos × Multiplicador → 25 por ciento = 4 por ciento × 1.25 × Multiplicador → Multiplicador = 25 por ciento / (4 por ciento × 1.25) = 25 por ciento / 5 por ciento = 5.0. Un multiplicador de 5.0 indica alto apalancamiento financiero como principal impulsor del ROE."
    }
  ]
};
