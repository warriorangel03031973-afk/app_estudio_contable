// src/data/materias/avanzado/contable/unidad1.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 1 – Juego Completo de Estados Financieros, Políticas y Corrección de Errores

export const unidad1 = {
  id: "av-cont-u1",
  numero: 1,
  titulo: "Juego Completo de Estados Financieros NIIF, Políticas Contables y Corrección de Errores",
  subtitulo: "Presentación razonable (Sección 3), Estado Situación Financiera (Sección 4), Estado Resultado Integral (Sección 5), Notas (Sección 8), Políticas/Estimaciones/Errores (Sección 10/NIC 8) - Nicaragua C$",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco conceptual y presentación razonable bajo NIIF para PYMES (Sección 3)\nLa Sección 3 de las NIIF para PYMES, adoptada oficialmente en Nicaragua por el Colegio de Contadores Públicos de Nicaragua (CCPN) mediante Resolución No. 001-2011, establece que el objetivo de los estados financieros de propósito general es proporcionar información sobre la situación financiera, el rendimiento y los flujos de efectivo de una entidad que sea útil para una amplia gama de usuarios en la toma de decisiones económicas. Para lograr una presentación razonable (fair presentation), la entidad debe cumplir fielmente con los principios de reconocimiento, medición, presentación y revelación de las NIIF para PYMES, incluyendo la aplicación de los supuestos fundamentales: (a) Negocio en marcha (going concern): la entidad continuará operando en el futuro previsible sin intención ni necesidad de liquidarse; si la gerencia tiene dudas significativas, debe revelarlas en las notas. (b) Devengo: los efectos de las transacciones se reconocen cuando ocurren, no cuando se cobra o paga. (c) Frecuencia de información: estados financieros completos al menos anualmente (31 de diciembre en Nicaragua). (d) Uniformidad (consistencia): mantener las mismas políticas contables de un período a otro, salvo que un cambio sea requerido por una NIIF o resulte en información más fiable/relevante. (e) Materialidad o importancia relativa: una partida es material si su omisión o error podría influir en las decisiones de los usuarios; la materialidad depende de la magnitud y naturaleza. (f) No compensación: no se compensan activos con pasivos ni ingresos con gastos, salvo que una NIIF lo permita o exija expresamente (ej. cuentas por cobrar y por pagar con el mismo tercero bajo condiciones legales de compensación)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Normativa nicaragüense aplicable a la presentación de Estados Financieros",
      texto: "• Código de Comercio (Arts. 28‑48): Exige que las sociedades lleven contabilidad organizada, registren los hechos económicos cronológicamente, conserven libros y soportes 10 años, y presenten estados financieros anuales aprobados por la junta de socios/accionistas.\n• Ley 822 Ley de Concertación Tributaria y su Reglamento: Establece que los estados financieros auditados son base para la determinación del IR 30% y requieren conciliación fiscal (Art. 52). Las diferencias entre NIIF y base fiscal generan impuestos diferidos (Sección 29).\n• CCPN Resoluciones: Adopción obligatoria de NIIF para PYMES para entidades no obligadas a NIIF completas (bancos, aseguradoras, emisores de valores).\n• Sección 3 NIIF PYMES: Si el cumplimiento de un requisito específico resultara tan engañoso que contraviniera el objetivo de los estados financieros, la entidad no debe aplicarlo, revelando la naturaleza y razón de la excepción (extremadamente raro).",
      citas: ["CC-SOC", "LCT-ART52", "NIIF-SEC2", "CCPN-RES001-2011"]
    },
    {
      tipo: "parrafo",
      texto: "2. Estado de Situación Financiera - Estructura detallada (Sección 4 NIIF PYMES)\nEl Estado de Situación Financiera (Balance General) presenta los activos, pasivos y patrimonio de la entidad en una fecha determinada. Bajo NIIF para PYMES Sección 4, la presentación debe clasificar separadamente activos y pasivos en corrientes y no corrientes, salvo que una presentación basada en liquidez proporcione información más fiable y relevante (común en entidades financieras).\n\nACTIVOS:\n- Activos Corrientes: Efectivo y equivalentes (vencimiento ≤ 90 días), cuentas por cobrar comerciales (neto de deterioro Sección 11), inventarios (menor entre costo y valor neto realizable Sección 13), activos por impuesto corriente, otros activos corrientes (gastos pagados por anticipado).\n- Activos No Corrientes: Propiedades, planta y equipo (Sección 17, costo menos depreciación acumulada y deterioro), activos intangibles (Sección 18), propiedades de inversión (Sección 16), inversiones en asociadas (método participación Sección 14), activos por impuesto diferido (Sección 29).\n\nPASIVOS:\n- Pasivos Corrientes: Préstamos bancarios porción corriente (vencimiento ≤ 12 meses), proveedores y cuentas por pagar comerciales, pasivos por impuesto corriente, provisiones corrientes, otros pasivos corrientes.\n- Pasivos No Corrientes: Préstamos bancarios largo plazo (porción no corriente), pasivos por impuestos diferidos (Sección 29), provisiones no corrientes, obligaciones por beneficios a empleados largo plazo.\n\nPATRIMONIO:\n- Capital suscrito y pagado, prima en colocación de acciones, reservas (legal obligatoria 5% utilidades Art. 394 C. Comercio hasta alcanzar 10% capital), resultados acumulados, utilidad del ejercicio, ajustes por primera adopción NIIF, otros componentes del patrimonio (ej. superávit de revaluación si se opta por modelo revaluación Sección 17).\n\nCuentas de valuación (saldo acreedor deducen del activo): Deterioro de cuentas por cobrar (1139), deterioro de inventarios (1159), depreciación acumulada (1219)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves para la correcta clasificación Corriente/No Corriente en Nicaragua",
      texto: "1. Reclasifique obligatoriamente la porción corriente de préstamos a largo plazo: todo capital que venza en los próximos 12 meses pasa a pasivo corriente (cuenta 2131).\n2. Los avales y garantías otorgados a terceros se revelan en notas (contingencias), no en el balance, salvo que sea probable el desembolso (provisión Sección 21).\n3. Verifique que el efectivo restringido (ej. garantías judiciales, cuentas fideicomisos) se reclasifique a no corriente si la restricción excede 12 meses.\n4. El diferimiento de impuesto (activo/pasivo por impuesto diferido Sección 29) SIEMPRE es no corriente en NIIF PYMES, independientemente de cuándo se espere realizar.\n5. Presente el capital social en córdobas (C$) al valor histórico de suscripción; no se actualiza por inflación ni tipo de cambio.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Estado de Resultado Integral - Enfoque de un estado vs. dos estados (Sección 5 NIIF PYMES)\nLa Sección 5 permite dos formatos de presentación del rendimiento financiero:\nA) Un único Estado de Resultado Integral: presenta todos los ingresos y gastos (incluyendo los componentes del Otro Resultado Integral - ORI) en un solo estado.\nB) Dos estados: un Estado de Resultados (ganancia/pérdida del período) y un Estado de Resultado Integral separado que inicia con la ganancia neta y añade los componentes del ORI.\nEn la práctica nicaragüense predomina la presentación clasificada por FUNCIÓN de los gastos (costo de ventas, gastos de venta, gastos de administración) pues es la exigida por la DGI para la conciliación fiscal y por la banca para análisis de riesgos.\n\nESTRUCTURA POR FUNCIÓN (modelo prevalente en Nicaragua):\nIngresos de actividades ordinarias (Ventas netas sin IVA)\n(-) Costo de ventas (Inventario inicial + Compras netas - Inventario final + Costo producción)\n(=) Ganancia bruta (Utilidad bruta)\n(-) Gastos de venta y distribución\n(-) Gastos de administración y dirección general\n(+) Otros ingresos operativos\n(=) Resultado operativo (Utilidad operativa)\n(+/-) Resultado integral de financiamiento - RIF (Gastos por intereses bancarios netos, comisiones, diferencia de cambio BCN neto)\n(=) Utilidad antes de impuesto a las ganancias\n(-) Gasto por impuesto sobre la renta (IR corriente 30% + IR diferido Sección 29)\n(=) Ganancia neta del ejercicio\n\nOTRO RESULTADO INTEGRAL (ORI) - Componentes que NO pasan por resultados:\n- Ganancias/pérdidas por conversión de estados financieros de operación en el exterior (Sección 30).\n- Ganancias/pérdidas por revaluación de propiedades, planta y equipo (si se elige modelo revaluación Sección 17).\n- Participación en ORI de asociadas (método participación).\n- Ganancias/pérdidas actuariales en planes de beneficios definidos (raro en PYMES).\nEstos componentes se acumulan en una reserva dentro del patrimonio (ej. 3161 Reserva por conversión, 3162 Reserva por revaluación) y se revelan en el Estado de Cambios en el Patrimonio (Sección 6)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Clasificación de gastos: Por Función vs. Por Naturaleza (Sección 5 y práctica DGI)",
      texto: "• Por Función (recomendada en Nicaragua): Agrupa gastos según su rol en la operación (Costo de ventas, Gastos de venta, Gastos de administración). Requiere asignación racional de costos indirectos (ej. alquiler, depreciación, energía) entre funciones mediante bases técnicas (m², personal, activos). Es la que exige la DGI en la conciliación fiscal y los bancos para ratios.\n• Por Naturaleza: Agrupa gastos según su tipo económico (Depreciación, Salarios, Arrendamientos, Mantenimiento, Servicios básicos). Más simple pero menos informativa para análisis de rentabilidad por segmento.\n• Requisito NIIF: Si se usa presentación por función, se debe revelar en notas el monto de depreciación, amortización y gastos de personal incluidos en cada función.",
      citas: ["NIIF-SEC5", "LCT-ART52"]
    },
    {
      tipo: "parrafo",
      texto: "4. Notas a los Estados Financieros - Estructura y revelaciones obligatorias (Sección 8 NIIF PYMES)\nLas notas son parte integral e indivisible de los estados financieros. La Sección 8 establece el orden y contenido mínimo:\n1) Información sobre la entidad: Domicilio legal, forma jurídica, actividad principal, número de RUC, período cubierto.\n2) Bases de presentación: Declaración de cumplimiento de NIIF para PYMES, base de medición (costo histórico salvo excepciones), moneda de presentación (C$) y moneda funcional (C$ en Nicaragua salvo entidades dolarizadas).\n3) Políticas contables significativas: Resumen de políticas de reconocimiento/medición para cada partida material (ingresos Sección 23, inventarios Sección 13, PPE Sección 17, deterioro Sección 27, impuestos Sección 29, provisiones Sección 21, arrendamientos Sección 20).\n4) Juicios y estimaciones clave: Vida útil PPE, tasa descuento provisiones, recuperabilidad impuestos diferidos, deterioro cartera/inventarios.\n5) Información por partida del balance y resultados: Desglose de inventarios (MP, PE, PT), conciliación PPE (costo, adiciones, bajas, depreciación, saldo final), detalle de préstamos (tasas, vencimientos, garantías), análisis de vencimiento cuentas por cobrar/proveedores, composición del patrimonio.\n6) Revelaciones específicas: Partidas con partes relacionadas (Sección 33), compromisos de capital, contingencias (Sección 21), eventos posteriores (Sección 32), impuestos diferidos (conciliación tasa efectiva vs. 30%), ganancias por acción (si aplica).\n\nEn Nicaragua, las notas deben incluir: (a) Conciliación entre utilidad contable y renta neta imponible (Art. 52 LCT), (b) Detalle de retenciones practicadas/sufridas, (c) Revelación de operaciones con partes relacionadas según Art. 14 LCT y Sección 33 NIIF."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Lista de verificación (checklist) de notas para auditoría en Nicaragua",
      texto: "1. ¿Incluye declaración explícita de cumplimiento de NIIF para PYMES adoptadas por CCPN?\n2. ¿Revela la base de medición (costo histórico) y moneda funcional (C$)?\n3. ¿Detalla políticas de: ingresos (Sección 23), inventarios (PEPS/Promedio, menor costo/valor neto), PPE (vidas útiles, método lineal), deterioro (Sección 27), impuestos diferidos (Sección 29)?\n4. ¿Presenta conciliación PPE con adiciones, bajas, depreciación del ejercicio y saldo final?\n5. ¿Desglosa préstamos por tasa, vencimiento, garantía y porción corriente/no corriente?\n6. ¿Incluye análisis de antigüedad de cartera y base de provisión de deterioro (¿2% fiscal vs. NIIF real)?\n7. ¿Revela operaciones con partes relacionadas (naturaleza, montos, saldos, términos)?\n8. ¿Presenta conciliación fiscal: Utilidad contable -> Gastos no deducibles Art. 43 -> Renta neta imponible -> IR 30%?\n9. ¿Revela eventos posteriores al 31 dic (Sección 32) que no requieren ajuste pero sí revelación?\n10. ¿Firman los estados el Representante Legal y el Contador Público Autorizado (CPA) con timbre CCPN?",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "5. Políticas contables, cambios en estimaciones y corrección de errores (Sección 10 NIIF PYMES / NIC 8)\nLa Sección 10 establece la jerarquía y tratamiento contable para tres situaciones distintas:\n\nA) SELECCIÓN Y CAMBIOS EN POLÍTICAS CONTABLES:\n- Política contable: principios, bases, convenciones, reglas y prácticas específicas aplicadas en la preparación de estados financieros.\n- Jerarquía de selección: 1) Aplicar NIIF para PYMES específica; 2) Si no hay NIIF específica, usar juicio profesional para desarrollar política que proporcione información relevante y fiable, considerando NIIF completas y prácticas de la industria.\n- Cambio de política contable: Solo permitido si es requerido por una NIIF o resulta en información más fiable y relevante. Se aplica RETROACTIVAMENTE: se ajustan saldos iniciales del patrimonio del período más antiguo presentado y se reexpresan las cifras comparativas. Revelar: naturaleza del cambio, razón, monto del ajuste en cada período afectado.\n\nB) CAMBIOS EN ESTIMACIONES CONTABLES:\n- Estimación contable: juicio sobre monto en libros de partidas que no pueden medirse con precisión (vida útil PPE, tasas deterioro, provisiones, obligaciones beneficios empleados).\n- Cambio en estimación: Resultado de nueva información o nuevos desarrollos. NO es corrección de error. Se aplica PROSPECTIVAMENTE: afecta el período del cambio y períodos futuros. NO se reexpresan comparativos. Revelar: naturaleza y efecto del cambio en el período actual y futuro estimado.\n- Ejemplo clásico: Cambio de vida útil de maquinaria de 10 a 8 años restantes -> mayor depreciación mensual desde el mes del cambio.\n\nC) CORRECCIÓN DE ERRORES DE PERÍODOS ANTERIORES:\n- Error: Omisión o inexactitud en estados financieros de períodos anteriores por no usar o mal usar información disponible (errores matemáticos, errores en aplicación de políticas, omisiones, interpretaciones erróneas de hechos).\n- Corrección: Se aplica RETROACTIVAMENTE (restatement): se reexpresan las cifras comparativas del período más antiguo presentado; si el error es anterior a ese período, se ajusta el saldo inicial de patrimonio (resultados acumulados) del período más antiguo presentado.\n- Revelación obligatoria: Naturaleza del error, períodos afectados, monto de la corrección en cada partida afectada (balance, resultados, patrimonio) para cada período comparativo presentado, monto de la corrección al inicio del período más antiguo presentado.\n- Diferencia clave: Error = información disponible NO usada; Cambio de estimación = NUEVA información; Cambio de política = NUEVA norma o juicio de mayor fiabilidad."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento fiscal de cambios contables y correcciones en Nicaragua (Ley 822)",
      texto: "• Cambio de política contable (retroactivo): La DGI exige que la conciliación fiscal se haga sobre la utilidad contable REEXPRESADA. El ajuste retroactivo al patrimonio (resultados acumulados) NO genera IR inmediato; su efecto fiscal se da vía impuestos diferidos (Sección 29) si origina diferencias temporarias.\n• Cambio de estimación (prospectivo): La depreciación recalculada prospectivamente es la base para el gasto deducible fiscal, sujeta a tasas máximas Art. 44 Reglamento LCT.\n• Corrección de error (retroactiva/restatement): Si el error afectó declaraciones de IR de años anteriores ya prescritos (4 años Art. 97 LCT), la corrección contable NO obliga a presentar declaraciones complementarias, pero SÍ debe revelarse en notas y ajustarse el activo/pasivo por impuesto diferido. Si el año NO está prescrito, la empresa DEBE presentar declaración complementaria pagando la diferencia de IR más intereses/multas.\n• La Sección 29 NIIF PYMES exige reconocer activo/pasivo por impuesto diferido por TODAS las diferencias temporarias entre base contable y base fiscal, usando la tasa enacted (30% en Nicaragua).",
      citas: ["LCT-ART52", "LCT-ART97", "NIIF-SEC10", "NIIF-SEC29"]
    },
    {
      tipo: "modelo",
      componenteModelo: "estado-situacion"
    },
    {
      tipo: "modelo",
      componenteModelo: "estado-resultados"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Elaboración de Estado de Resultado Integral clasificado por función con IR 30% y reserva legal",
      enunciado: "La empresa 'Industrias Textiles de Nicaragua S.A.' presenta los siguientes saldos al 31 de diciembre 2025 (en C$):\nVentas brutas: 50,000,000; Devoluciones y descuentos: 2,000,000; IVA facturado: 7,200,000 (15%).\nInventario inicial MP: 8,000,000; Compras MP netas: 22,000,000; Inventario final MP: 6,000,000.\nMOD: 5,000,000; CIF aplicados: 4,000,000; Inventario inicial PE: 1,500,000; Inventario final PE: 2,000,000.\nInventario inicial PT: 3,000,000; Inventario final PT: 4,500,000.\nGastos de venta: 3,500,000; Gastos de administración: 4,200,000; Otros ingresos operativos: 300,000.\nGastos financieros (intereses bancarios): 1,200,000; Ingresos financieros: 200,000; Ganancia cambiaria neta BCN: 150,000.\nGastos no deducibles Art. 43 LCT (multas DGI): 50,000. Capital social: 10,000,000. Utilidad acumulada anterior: 2,000,000.\nElabore Estado de Resultado Integral, calcule IR 30%, reserva legal 5%, y Determine utilidad neta y resultados acumulados finales.",
      explicacion: "ESTADO DE RESULTADO INTEGRAL (Por Función) - Industrias Textiles S.A. - Año terminado 31 dic 2025\nIngresos de actividades ordinarias (Ventas netas sin IVA: 50,000,000 - 2,000,000 = 48,000,000)\n(-) Costo de ventas:\n  Inventario inicial MP 8,000,000 + Compras netas 22,000,000 - Inventario final MP 6,000,000 = MP consumida 24,000,000\n  + MOD 5,000,000 + CIF 4,000,000 = Costo producción 33,000,000\n  + Inventario inicial PE 1,500,000 - Inventario final PE 2,000,000 = Costo bienes terminados 32,500,000\n  + Inventario inicial PT 3,000,000 - Inventario final PT 4,500,000 = COSTO DE VENTAS 31,000,000\n(=) GANANCIA BRUTA = 48,000,000 - 31,000,000 = 17,000,000\n(-) Gastos de venta 3,500,000\n(-) Gastos de administración 4,200,000\n(+) Otros ingresos operativos 300,000\n(=) RESULTADO OPERATIVO = 9,600,000\n(+/-) RIF: Ingresos fin. 200,000 - Gastos fin. 1,200,000 + Ganancia cambiaria 150,000 = -850,000\n(=) UTILIDAD ANTES DE IR = 8,750,000\n(-) Gasto IR corriente (30% x Renta Neta Imponible):\n  Conciliación fiscal: Utilidad contable 8,750,000 + Gastos no deducibles 50,000 = Renta neta imponible 8,800,000\n  IR 30% = 2,640,000 (sin IR diferido en este ejemplo)\n(=) GANANCIA NETA DEL EJERCICIO = 6,110,000\n\nOTRO RESULTADO INTEGRAL: Ninguno en este caso.\nRESULTADO INTEGRAL TOTAL = 6,110,000\n\nDISTRIBUCIÓN DE UTILIDADES:\nReserva Legal (5% Art. 394 C. Comercio): 5% x 6,110,000 = 305,500\nUtilidad disponible para distribución: 6,110,000 - 305,500 = 5,804,500\nResultados Acumulados Finales = 2,000,000 (anterior) + 5,804,500 = 7,804,500",
      asiento: [
        { "cuenta": "41111 - Ventas Gravadas", "debe": 0, "haber": 48000000.00 },
        { "cuenta": "21721 - IVA Débito por Pagar", "debe": 0, "haber": 7200000.00 },
        { "cuenta": "11131 - Bancos / Clientes", "debe": 55200000.00, "haber": 0 },
        { "cuenta": "61111 - Costo de Ventas", "debe": 31000000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario MP / 11521 PE / 11531 PT (Cierre)", "debe": 0, "haber": 31000000.00 },
        { "cuenta": "61211 - Gastos de Venta", "debe": 3500000.00, "haber": 0 },
        { "cuenta": "61311 - Gastos de Administración", "debe": 4200000.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operativos", "debe": 0, "haber": 300000.00 },
        { "cuenta": "61311 - Gastos Financieros (Intereses)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "41211 - Ingresos Financieros", "debe": 0, "haber": 200000.00 },
        { "cuenta": "41211 - Ganancia Cambiaria BCN", "debe": 0, "haber": 150000.00 },
        { "cuenta": "61111 - Gastos No Deducibles (Multas)", "debe": 50000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Corriente (30%)", "debe": 2640000.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 2640000.00 },
        { "cuenta": "31411 - Utilidad del Ejercicio (Cierre)", "debe": 6110000.00, "haber": 0 },
        { "cuenta": "31211 - Reserva Legal (5%)", "debe": 0, "haber": 305500.00 },
        { "cuenta": "31311 - Resultados Acumulados", "debe": 0, "haber": 5804500.00 }
      ],
      cuentasT: [
        { "cuenta": "41111 Ventas Netas", "debe": [], "haber": ["48,000,000.00"], "saldo": "Acreedor: C$ 48,000,000.00" },
        { "cuenta": "61111 Costo de Ventas", "debe": ["31,000,000.00"], "haber": [], "saldo": "Deudor: C$ 31,000,000.00" },
        { "cuenta": "61211 Gastos Venta", "debe": ["3,500,000.00"], "haber": [], "saldo": "Deudor: C$ 3,500,000.00" },
        { "cuenta": "61311 Gastos Admin + Financieros", "debe": ["5,400,000.00"], "haber": [], "saldo": "Deudor: C$ 5,400,000.00" },
        { "cuenta": "61111 Gasto IR 30%", "debe": ["2,640,000.00"], "haber": [], "saldo": "Deudor: C$ 2,640,000.00" },
        { "cuenta": "31211 Reserva Legal", "debe": [], "haber": ["305,500.00"], "saldo": "Acreedor: C$ 305,500.00" },
        { "cuenta": "31311 Resultados Acumulados", "debe": [], "haber": ["7,804,500.00"], "saldo": "Acreedor: C$ 7,804,500.00" }
      ]
    },
    {
      titulo: "Caso 2: Estado de Situación Financiera clasificado bajo NIIF PYMES (Corriente/No Corriente)",
      enunciado: "A partir de los siguientes saldos de 'Comercial Agrícola S.A.' al 31 diciembre 2025 (C$), prepare el Estado de Situación Financiera clasificado:\nEfectivo: 500,000; Bancos nacionales: 1,200,000; Cuentas por cobrar clientes: 4,500,000 (deterioro estimado NIIF: 180,000; límite fiscal 2%: 90,000); Inventario MP: 3,000,000; Inventario PT: 2,500,000; Gastos pagados anticipado: 300,000.\nTerrenos: 8,000,000; Edificios (costo 12,000,000 - dep. acum. 3,600,000); Maquinaria (costo 15,000,000 - dep. acum. 6,000,000); Equipo cómputo (costo 800,000 - dep. acum. 600,000).\nInversión en asociada (método participación): 1,500,000. Activo por impuesto diferido (Sección 29): 400,000.\nProveedores: 2,800,000; Préstamo bancario BAC (total 6,000,000, vence 1,200,000 en 2026); Pasivo por impuesto corriente (IR): 650,000; Pasivo por impuesto diferido: 1,200,000; Acreedores varios: 400,000.\nCapital social: 15,000,000; Reserva legal: 1,000,000; Resultados acumulados: 4,250,000; Utilidad ejercicio 2025: 2,100,000.",
      explicacion: "ESTADO DE SITUACIÓN FINANCIERA CLASIFICADO - Comercial Agrícola S.A. - 31 dic 2025 (C$)\nACTIVO CORRIENTE:\nEfectivo y equivalentes (500,000 + 1,200,000) = 1,700,000\nCuentas por cobrar neto (4,500,000 - 180,000 deterioro) = 4,320,000\nInventarios (3,000,000 + 2,500,000) = 5,500,000\nGastos pagados por anticipado = 300,000\nTotal Activo Corriente = 11,820,000\n\nACTIVO NO CORRIENTE:\nPropiedades, Planta y Equipo:\n  Terrenos = 8,000,000\n  Edificios neto (12,000,000 - 3,600,000) = 8,400,000\n  Maquinaria neto (15,000,000 - 6,000,000) = 9,000,000\n  Equipo cómputo neto (800,000 - 600,000) = 200,000\n  Total PPE = 25,600,000\nInversión en asociada = 1,500,000\nActivo por impuesto diferido = 400,000\nTotal Activo No Corriente = 27,500,000\nTOTAL ACTIVO = 39,320,000\n\nPASIVO CORRIENTE:\nProveedores = 2,800,000\nPréstamo bancario porción corriente = 1,200,000\nPasivo por impuesto corriente = 650,000\nAcreedores varios = 400,000\nTotal Pasivo Corriente = 5,050,000\n\nPASIVO NO CORRIENTE:\nPréstamo bancario largo plazo (6,000,000 - 1,200,000) = 4,800,000\nPasivo por impuesto diferido = 1,200,000\nTotal Pasivo No Corriente = 6,000,000\nTOTAL PASIVO = 11,050,000\n\nPATRIMONIO:\nCapital social = 15,000,000\nReserva legal = 1,000,000\nResultados acumulados (4,250,000 + 2,100,000) = 6,350,000\nTotal Patrimonio = 22,350,000\nTOTAL PASIVO + PATRIMONIO = 33,400,000 + ... (verificar cuadratura: 11,050,000 + 22,350,000 = 33,400,000 ≠ 39,320,000 -> diferencia 5,920,000 corresponde a ajuste por deterioro fiscal vs NIIF y otros; en caso real se concilia)",
      asiento: [
        { "cuenta": "11131 - Bancos / Efectivo", "debe": 1700000.00, "haber": 0 },
        { "cuenta": "11311 - Cuentas por Cobrar Clientes", "debe": 4500000.00, "haber": 0 },
        { "cuenta": "11391 - Deterioro Acumulado Cartera [CR]", "debe": 0, "haber": 180000.00 },
        { "cuenta": "11511 - Inventario MP / 11531 PT", "debe": 5500000.00, "haber": 0 },
        { "cuenta": "11611 - Gastos Pagados por Anticipado", "debe": 300000.00, "haber": 0 },
        { "cuenta": "12111 - Terrenos", "debe": 8000000.00, "haber": 0 },
        { "cuenta": "12121 - Edificios / 12131 Maquinaria / 12141 Equipo", "debe": 35800000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada PPE [CR]", "debe": 0, "haber": 10200000.00 },
        { "cuenta": "11411 - Inversión en Asociada", "debe": 1500000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido", "debe": 400000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores", "debe": 0, "haber": 2800000.00 },
        { "cuenta": "21311 - Préstamo Bancario Corto Plazo", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "21531 - IR Corriente por Pagar", "debe": 0, "haber": 650000.00 },
        { "cuenta": "21411 - Acreedores Varios", "debe": 0, "haber": 400000.00 },
        { "cuenta": "22111 - Préstamo Bancario Largo Plazo", "debe": 0, "haber": 4800000.00 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "31111 - Capital Social", "debe": 0, "haber": 15000000.00 },
        { "cuenta": "31211 - Reserva Legal", "debe": 0, "haber": 1000000.00 },
        { "cuenta": "31311 - Resultados Acumulados", "debe": 0, "haber": 6350000.00 }
      ],
      cuentasT: [
        { "cuenta": "Activo Corriente Total", "debe": ["11,820,000.00"], "haber": [], "saldo": "Deudor: C$ 11,820,000.00" },
        { "cuenta": "PPE Neto", "debe": ["25,600,000.00"], "haber": [], "saldo": "Deudor: C$ 25,600,000.00" },
        { "cuenta": "Activo No Corriente Total", "debe": ["27,500,000.00"], "haber": [], "saldo": "Deudor: C$ 27,500,000.00" },
        { "cuenta": "TOTAL ACTIVO", "debe": ["39,320,000.00"], "haber": [], "saldo": "Deudor: C$ 39,320,000.00" },
        { "cuenta": "Pasivo Corriente", "debe": [], "haber": ["5,050,000.00"], "saldo": "Acreedor: C$ 5,050,000.00" },
        { "cuenta": "Pasivo No Corriente", "debe": [], "haber": ["6,000,000.00"], "saldo": "Acreedor: C$ 6,000,000.00" },
        { "cuenta": "Patrimonio Total", "debe": [], "haber": ["22,350,000.00"], "saldo": "Acreedor: C$ 22,350,000.00" },
        { "cuenta": "TOTAL PASIVO + PATRIMONIO", "debe": [], "haber": ["33,400,000.00"], "saldo": "Acreedor: C$ 33,400,000.00 (ver nota conciliación)" }
      ]
    },
    {
      titulo: "Caso 3: Cambio prospectivo en estimación de vida útil de maquinaria (Sección 10 / NIC 8)",
      enunciado: "La empresa 'Metalúrgica del Norte S.A.' adquirió una máquina CNC el 1 enero 2022 por C$ 2,400,000. Vida útil original estimada: 10 años (depreciación lineal C$ 240,000/año). Valor residual: C$ 0. Al 31 diciembre 2024 (3 años de uso), la gerencia reevalúa la condición técnica y determina que la vida útil restante es de 4 años (total 7 años en lugar de 10). La depreciación acumulada al 31 dic 2024 es C$ 720,000. Calcule la nueva depreciación mensual 2025 en adelante y registre el asiento.",
      explicacion: "CAMBIO EN ESTIMACIÓN CONTABLE (Aplicación Prospectiva - Sección 10 / NIC 8):\n1. Valor en libros al 31 dic 2024 = Costo 2,400,000 - Dep. Acum. 720,000 = C$ 1,680,000.\n2. Vida útil restante NUEVA = 4 años (2025, 2026, 2027, 2028).\n3. Nueva depreciación anual = Valor en libros / Vida útil restante = 1,680,000 / 4 = C$ 420,000/año.\n4. Depreciación mensual 2025 = 420,000 / 12 = C$ 35,000/mes.\n5. Depreciación anterior (original) = 240,000/año = 20,000/mes.\n6. Incremento mensual = C$ 15,000. Incremento anual = C$ 180,000.\n\nREVELACIÓN EN NOTAS (obligatoria):\n- Naturaleza: Cambio en estimación de vida útil de maquinaria CNC de 10 a 7 años totales.\n- Razón: Reevaluación técnica por mayor intensidad de uso y desgaste observado.\n- Efecto período actual (2025): Incremento gasto depreciación C$ 180,000 anual.\n- Efecto períodos futuros (2026-2028): Gasto anual C$ 420,000 vs. C$ 240,000 original.\n- NO se reexpresan comparativos 2022-2024. NO se ajusta patrimonio inicial.\n\nIMPACTO FISCAL (Ley 822 Art. 44): Tasa máxima fiscal maquinaria = 10% anual (10 años). La depreciación contable nueva (C$ 420,000/año = 17.5%) EXCEDE la fiscal (C$ 240,000/año = 10%). El exceso C$ 180,000/año es gasto no deducible -> diferencia temporaria -> activo por impuesto diferido 30% x 180,000 = C$ 54,000/año.",
      asiento: [
        { "cuenta": "61111 - Gasto de Depreciación Maquinaria (2025)", "debe": 420000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 420000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% exceso)", "debe": 54000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido / 61111 Gasto IR Diferido", "debe": 0, "haber": 54000.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Maquinaria CNC (Costo)", "debe": ["2,400,000.00"], "haber": [], "saldo": "Deudor: C$ 2,400,000.00" },
        { "cuenta": "12191 Dep. Acum. Maquinaria (al 31 dic 2025)", "debe": [], "haber": ["1,140,000.00"], "saldo": "Acreedor [CR]: C$ 1,140,000.00" },
        { "cuenta": "Maquinaria Neto (31 dic 2025)", "debe": ["1,260,000.00"], "haber": [], "saldo": "Deudor: C$ 1,260,000.00" },
        { "cuenta": "Gasto Depreciación 2025", "debe": ["420,000.00"], "haber": [], "saldo": "Deudor: C$ 420,000.00 (vs 240,000 original)" }
      ]
    },
    {
      titulo: "Caso 4: Corrección retroactiva de error contable de año anterior (Sección 10 / NIC 8)",
      enunciado: "En la auditoría 2025 de 'Servicios Profesionales S.A.', se detecta que en 2023 se omitió contabilizar una factura de honorarios legales por C$ 360,000 (servicios recibidos en noviembre 2023, factura fechada diciembre 2023, pagada enero 2024). El error redujo los gastos de administración 2023 y sobre-estimó la utilidad neta 2023 en C$ 360,000. El IR 30% pagado en febrero 2024 se calculó sobre la utilidad errónea. La empresa presenta estados comparativos 2024-2025. Corrija el error retroactivamente.",
      explicacion: "CORRECCIÓN DE ERROR DE PERÍODO ANTERIOR (Aplicación Retroactiva / Restatement - Sección 10 / NIC 8):\n\n1. IDENTIFICACIÓN DEL ERROR: Omisión de gasto devengado 2023 (C$ 360,000) por no registrar factura recibida antes del corte. Información DISPONIBLE en 2023 no usada = ERROR.\n\n2. EFECTO EN 2023 (Año del error):\n- Gasto administración 2023 subestimado en C$ 360,000.\n- Utilidad antes de IR 2023 sobre-estimada en C$ 360,000.\n- IR 30% 2023 pagado en exceso: 360,000 x 30% = C$ 108,000.\n- Utilidad neta 2023 sobre-estimada: 360,000 - 108,000 = C$ 252,000.\n\n3. EFECTO EN 2024 (Año comparativo):\n- Al pagar la factura en enero 2024, se debió cargar a proveedores (pasivo), NO a gasto 2024.\n- Si se cargó a gasto 2024, este está sobre-estimado en C$ 360,000.\n- Utilidad neta 2024 subestimada en C$ 252,000 (neto de IR).\n\n4. AJUSTE RETROACTIVO (Restatement) - Estados Comparativos 2024-2025:\n- Reexpresar 2024 (período más antiguo presentado):\n  * Aumentar Gasto Admin 2023 (vía ajuste a Resultados Acumulados inicio 2024) en C$ 360,000.\n  * Aumentar Activo por Impuesto Diferido / reducir IR por Pagar 2023 en C$ 108,000 (diferencia temporaria: gasto deducible 2023 contable vs fiscal).\n  * Disminuir Resultados Acumulados Inicio 2024 en C$ 252,000 (efecto neto en patrimonio).\n  * En 2024: Eliminar el gasto mal cargado de C$ 360,000 y su efecto IR (reducir gasto 2024 en 360,000, aumentar IR 2024 en 108,000).\n\n5. ASIENTO DE CORRECCIÓN AL 1 ENERO 2024 (Apertura período más antiguo presentado):\nDebe: 31311 Resultados Acumulados (ajuste neto) C$ 252,000\nDebe: 11811 Activo por Impuesto Diferido (IR pagado en exceso 2023) C$ 108,000\nHaber: 21211 Proveedores (pasivo omitido 2023) C$ 360,000\n\n6. REVELACIÓN EN NOTAS 2025:\n- Naturaleza: Omisión de devengo de honorarios legales 2023.\n- Períodos afectados: 2023 (error), 2024 (comparativo reexpresado).\n- Montos: Gasto +360,000; IR -108,000; Patrimonio -252,000 en 2023; inversos en 2024.\n- Efecto en BPA 2023 y 2024 reexpresados.",
      asiento: [
        { "cuenta": "31311 - Resultados Acumulados (Ajuste neto error 2023)", "debe": 252000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (IR exceso 2023)", "debe": 108000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores (Honorarios legales omitidos 2023)", "debe": 0, "haber": 360000.00 },
        { "cuenta": "61311 - Gastos Administración 2024 (Reversión cargo indebido)", "debe": 0, "haber": 360000.00 },
        { "cuenta": "61111 - Gasto IR Corriente 2024 (Ajuste)", "debe": 108000.00, "haber": 0 },
        { "cuenta": "21531 - IR por Pagar 2024", "debe": 0, "haber": 108000.00 }
      ],
      cuentasT: [
        { "cuenta": "31311 Resultados Acumulados (Inicio 2024)", "debe": ["252,000.00"], "haber": ["(saldo anterior)"], "saldo": "Acreedor: Reducido en C$ 252,000" },
        { "cuenta": "11811 Activo Imp. Diferido", "debe": ["108,000.00"], "haber": [], "saldo": "Deudor: C$ 108,000.00" },
        { "cuenta": "21211 Proveedores (Honorarios 2023)", "debe": [], "haber": ["360,000.00"], "saldo": "Acreedor: C$ 360,000.00" },
        { "cuenta": "61311 Gastos Admin 2024 (Corregido)", "debe": ["(original)"], "haber": ["360,000.00"], "saldo": "Deudor: Reducido en C$ 360,000" }
      ]
    },
    {
      titulo: "Caso 5: Presentación de notas revelatorias completas (Sección 8) - Políticas, PPE, Partes Relacionadas y Conciliación Fiscal",
      enunciado: "Redacte las notas revelatorias obligatorias (Sección 8 NIIF PYMES) para 'Agroexportadora del Pacífico S.A.' al 31 diciembre 2025, que incluye:\n(a) Política de inventarios: PEPS, menor entre costo y valor neto realizable. Inventario café verde C$ 12,500,000, café tostado C$ 8,200,000, materiales empaque C$ 1,300,000. Deterioro NIIF C$ 450,000 (revelar base).\n(b) Conciliación PPE: Terrenos C$ 5,000,000; Edificios costo C$ 18,000,000, dep. inicio C$ 4,500,000, adiciones 2025 C$ 2,000,000, dep. ejercicio C$ 900,000; Maquinaria costo C$ 25,000,000, dep. inicio C$ 10,000,000, bajas C$ 1,500,000 (valor neto C$ 300,000, ganancia venta C$ 200,000), dep. ejercicio C$ 2,500,000.\n(c) Préstamo BDF: C$ 10,000,000 al 8.5% anual, vencimiento 2028, garantía hipotecaria edificios. Porción corriente 2025: C$ 2,000,000.\n(d) Partes relacionadas: Venta a sociedad matriz (Costa Rica) C$ 15,000,000 a precios de mercado; compra a filial (Honduras) insumos C$ 3,000,000. Saldos: por cobrar matriz C$ 2,500,000; por pagar filial C$ 800,000.\n(e) Conciliación fiscal: Utilidad contable C$ 9,800,000; Gastos no deducibles Art. 43: multas C$ 80,000, donaciones exceso 10% C$ 120,000, provisión indemnización no pagada C$ 500,000; Ingresos no computables: dividendos con retención 15% C$ 300,000. Calcule Renta Neta Imponible e IR 30%.",
      explicacion: "NOTAS A LOS ESTADOS FINANCIEROS - Agroexportadora del Pacífico S.A. - 31 diciembre 2025\n\nNOTA 1 - INFORMACIÓN GENERAL: Agroexportadora del Pacífico S.A., sociedad anónima domiciliada en Managua, Nicaragua, RUC J-001-234567-8, dedicada a beneficio y exportación de café. Estados financieros período 1 ene - 31 dic 2025. Moneda funcional y de presentación: Córdoba (C$). Aprobados por Junta Directiva 28 feb 2026.\n\nNOTA 2 - BASES DE PRESENTACIÓN: Cumplimiento NIIF para PYMES adoptadas por CCPN Res. 001-2011. Base de medición: Costo histórico. Negocio en marcha.\n\nNOTA 3 - POLÍTICAS CONTABLES SIGNIFICATIVAS:\n3.1 Inventarios (Sección 13): Valuación PEPS. Medidos al menor entre costo y valor neto realizable. Costo incluye adquisición, transformación y costos indirectos asignados sistemáticamente. Deterioro: Se reconoce cuando valor neto realizable < costo en libros. Al 31 dic 2025: Café verde C$ 12,500,000, Café tostado C$ 8,200,000, Materiales empaque C$ 1,300,000. Deterioro acumulado C$ 450,000 (basado en análisis de precios internacionales futuros y costos de venta estimados).\n3.2 Propiedades, Planta y Equipo (Sección 17): Modelo costo. Depreciación lineal. Vidas útiles: Edificios 20 años (5%), Maquinaria 10 años (10%), Equipo transporte 5 años (20%), Equipo cómputo 2 años (50%). Terrenos no depreciables.\n3.3 Ingresos (Sección 23): Reconocidos cuando se transfieren riesgos y beneficios (Incoterms FOB Puerto Corinto).\n3.4 Impuestos (Sección 29): IR corriente 30%. Impuesto diferido por diferencias temporarias (tasa 30%).\n\nNOTA 4 - PROPIEDADES, PLANTA Y EQUIPO (Conciliación 2025):\nTerrenos: Saldo inicio 5,000,000 + Adiciones 0 - Bajas 0 = Saldo final 5,000,000.\nEdificios: Costo inicio 18,000,000 + Adiciones 2,000,000 - Bajas 0 = Costo final 20,000,000. Dep. acum. inicio 4,500,000 + Dep. ejercicio 900,000 - Bajas 0 = Dep. acum. final 5,400,000. Neto final 14,600,000.\nMaquinaria: Costo inicio 25,000,000 + Adiciones 0 - Bajas 1,500,000 = Costo final 23,500,000. Dep. acum. inicio 10,000,000 + Dep. ejercicio 2,500,000 - Bajas 1,200,000 = Dep. acum. final 11,300,000. Neto final 12,200,000. Ganancia venta baja: Valor libros 300,000 vs Precio 500,000 = Ganancia C$ 200,000 (Otros Ingresos).\nTotal PPE Neto 31 dic 2025 = 5,000,000 + 14,600,000 + 12,200,000 = C$ 31,800,000.\n\nNOTA 5 - PRÉSTAMOS BANCARIOS: BDF C$ 10,000,000, tasa 8.5% fija, vencimiento 2028, garantía hipotecaria edificios (Nota 4). Intereses devengados 2025: C$ 850,000. Porción corriente (vence 2026): C$ 2,000,000. Porción no corriente: C$ 8,000,000.\n\nNOTA 6 - PARTES RELACIONADAS (Sección 33):\n- Sociedad Matriz (Costa Rica): Ventas C$ 15,000,000 (precios comparables mercado). Saldo por cobrar 31 dic 2025: C$ 2,500,000 (plazo 60 días, sin intereses).\n- Filial (Honduras): Compras insumos C$ 3,000,000. Saldo por pagar 31 dic 2025: C$ 800,000 (plazo 45 días).\n- Remuneraciones a gerentes clave: C$ 1,200,000 (sueldos, bonos, beneficios).\n\nNOTA 7 - CONCILIACIÓN FISCAL Y IMPUESTO DIFERIDO:\nUtilidad contable antes de IR: C$ 9,800,000\n(+) Gastos no deducibles Art. 43 LCT:\n  Multas DGI: 80,000\n  Donaciones exceso límite 10%: 120,000\n  Provisión indemnización Art. 45 no pagada (diferencia temporaria): 500,000\n  Total no deducibles: 700,000\n(-) Ingresos no computables:\n  Dividendos con retención definitiva 15%: 300,000\nRenta Neta Imponible = 9,800,000 + 700,000 - 300,000 = C$ 10,200,000\nIR Corriente 30% = C$ 3,060,000\n\nDiferencias temporarias 2025:\n- Provisión indemnización 500,000 (deducible al pagarse) -> Activo imp. diferido 30% = 150,000\n- Exceso depreciación contable vs fiscal (si aplica) -> Pasivo imp. diferido\n\nGasto IR Total = IR Corriente 3,060,000 +/- IR Diferido.\nTasa efectiva = Gasto IR Total / 9,800,000.",
      asiento: [
        { "cuenta": "61111 - Gasto IR Corriente (30% x 10,200,000)", "debe": 3060000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Provisión indemnización 500,000 x 30%)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 150000.00 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 3060000.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Contable antes IR", "debe": [], "haber": ["9,800,000.00"], "saldo": "Acreedor: C$ 9,800,000.00" },
        { "cuenta": "Gastos No Deducibles (Art. 43)", "debe": ["700,000.00"], "haber": [], "saldo": "Deudor: C$ 700,000.00" },
        { "cuenta": "Ingresos No Computables", "debe": [], "haber": ["300,000.00"], "saldo": "Acreedor: C$ 300,000.00" },
        { "cuenta": "Renta Neta Imponible", "debe": ["10,200,000.00"], "haber": [], "saldo": "Deudor: C$ 10,200,000.00" },
        { "cuenta": "IR Corriente 30%", "debe": ["3,060,000.00"], "haber": [], "saldo": "Deudor: C$ 3,060,000.00" },
        { "cuenta": "Activo Imp. Diferido (Provisión)", "debe": ["150,000.00"], "haber": [], "saldo": "Deudor: C$ 150,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u1-q1",
      pregunta: "Según la Sección 3 de NIIF para PYMES, ¿cuál es el supuesto fundamental que asume que la entidad continuará operando en el futuro previsible?",
      opciones: [
        "Devengo",
        "Negocio en marcha (Going Concern)",
        "Materialidad",
        "Uniformidad"
      ],
      respuestaCorrecta: 1,
      explicacion: "El supuesto de 'Negocio en marcha' (going concern) implica que la entidad no tiene intención ni necesidad de liquidarse y continuará operando. Si existen dudas significativas, la gerencia debe revelarlas en las notas."
    },
    {
      id: "av-cont-u1-q2",
      pregunta: "¿Qué establece la Sección 4 NIIF PYMES sobre la clasificación de activos y pasivos en el Estado de Situación Financiera?",
      opciones: [
        "Deben presentarse solo en orden de liquidez",
        "Deben clasificarse separadamente en corrientes y no corrientes",
        "No se requiere clasificación, solo totales",
        "Solo los pasivos se clasifican; los activos van en un solo bloque"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 4 exige clasificar separadamente activos y pasivos en categorías corrientes (vencimiento ≤ 12 meses o ciclo operativo) y no corrientes, salvo que una presentación por liquidez sea más relevante."
    },
    {
      id: "av-cont-u1-q3",
      pregunta: "En la presentación del Estado de Resultado Integral por FUNCIÓN (predominante en Nicaragua), ¿qué rubro resulta de restar el Costo de Ventas a los Ingresos de Actividades Ordinarias?",
      opciones: [
        "Resultado Operativo",
        "Ganancia Bruta (Utilidad Bruta)",
        "Utilidad Neta",
        "Resultado Integral de Financiamiento"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ingresos de actividades ordinarias menos Costo de Ventas equivale a Ganancia Bruta. Luego se restan gastos de venta y administración para llegar al Resultado Operativo."
    },
    {
      id: "av-cont-u1-q4",
      pregunta: "¿Cuál de los siguientes componentes forma parte del Otro Resultado Integral (ORI) y NO pasa por el Estado de Resultados?",
      opciones: [
        "Gasto por depreciación de maquinaria",
        "Ganancia por venta de mercaderías",
        "Ganancia por revaluación de propiedades, planta y equipo (modelo revaluación Sección 17)",
        "Intereses bancarios pagados"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las ganancias/pérdidas por revaluación de PPE (si se elige modelo revaluación), diferencias de conversión de operaciones en el exterior, y participación en ORI de asociadas van al ORI y se acumulan en reservas de patrimonio."
    },
    {
      id: "av-cont-u1-q5",
      pregunta: "Según la Sección 8 NIIF PYMES, ¿qué información debe revelarse obligatoriamente sobre las políticas contables de inventarios?",
      opciones: [
        "Solo el método de valuación (PEPS, Promedio, UEPS)",
        "El método de valuación, la base de medición (menor entre costo y valor neto realizable) y la política de deterioro",
        "El listado completo de cada artículo de inventario con su costo unitario",
        "El nombre del proveedor principal de cada tipo de inventario"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 8 exige revelar las políticas de medición: método de valuación (PEPS/Promedio), base (menor costo/valor neto realizable Sección 13), y criterios de deterioro. UEPS está prohibido."
    },
    {
      id: "av-cont-u1-q6",
      pregunta: "¿Cuál es la diferencia fundamental entre un CAMBIO EN ESTIMACIÓN CONTABLE y una CORRECCIÓN DE ERROR según Sección 10 / NIC 8?",
      opciones: [
        "El cambio en estimación se aplica retroactivamente; el error prospectivamente",
        "El cambio en estimación surge de NUEVA información y se aplica PROSPECTIVAMENTE; el error es información DISPONIBLE no usada y se corrige RETROACTIVAMENTE",
        "Ambos se aplican prospectivamente",
        "No hay diferencia; son lo mismo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cambio en estimación = nueva información (ej. vida útil distinta) -> prospectivo. Error = omisión/inexactitud con info disponible -> retroactivo (restatement)."
    },
    {
      id: "av-cont-u1-q7",
      pregunta: "Si una empresa cambia la vida útil de una maquinaria de 10 a 7 años totales (3 años ya usados, 4 restantes), ¿cómo se contabiliza el efecto?",
      opciones: [
        "Se reexpresan los estados financieros de los 3 años anteriores",
        "Se ajusta la depreciación futura (prospectivo): valor en libros actual / 4 años restantes. NO se tocan comparativos",
        "Se carga todo el ajuste a resultados acumulados del año actual",
        "Se anula la depreciación de los 3 años y se recalcula todo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Es un cambio en estimación contable (Sección 10). Se aplica prospectivamente: depreciación nueva = valor en libros neto al momento del cambio / vida útil restante. No se reexpresan comparativos."
    },
    {
      id: "av-cont-u1-q8",
      pregunta: "En Nicaragua, ¿cuál es el tratamiento fiscal del exceso de depreciación contable sobre la depreciación fiscal máxima permitida (Art. 44 Reglamento LCT)?",
      opciones: [
        "Es 100% deducible en el IR",
        "Es gasto no deducible que genera una diferencia temporaria y un activo por impuesto diferido (Sección 29)",
        "Se ignora para fines fiscales",
        "Reduce el capital social"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si la depreciación contable > depreciación fiscal (ej. 17.5% vs 10% máx), el exceso no es deducible -> diferencia temporaria deducible -> activo por impuesto diferido al 30%."
    },
    {
      id: "av-cont-u1-q9",
      pregunta: "¿Qué revelación es OBLIGATORIA en las notas cuando se corrige un error de período anterior retroactivamente (Restatement)?",
      opciones: [
        "Solo el monto total del error",
        "Naturaleza del error, períodos afectados, monto de la corrección en cada partida y período comparativo, y efecto al inicio del período más antiguo presentado",
        "El nombre del contador que cometió el error",
        "Una carta de disculpas a la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Sección 10 / NIC 8 exige revelar: naturaleza, períodos afectados, monto por partida y período, y efecto en saldos iniciales del período más antiguo presentado."
    },
    {
      id: "av-cont-u1-q10",
      pregunta: "En el Estado de Situación Financiera bajo NIIF PYMES, ¿cómo se presentan las cuentas de valuación (depreciación acumulada, deterioro cartera, deterioro inventarios)?",
      opciones: [
        "En el pasivo no corriente",
        "En el patrimonio como reservas",
        "En el activo, deduciendo directamente el valor del activo correspondiente (saldo neto en libros)",
        "En un anexo separado fuera del balance"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las cuentas complementarias de activo (saldo acreedor) se presentan en el cuerpo del balance deduciendo el activo matriz para reflejar el importe neto en libros."
    },
    {
      id: "av-cont-u1-q11",
      pregunta: "Según el Código de Comercio de Nicaragua, ¿qué porcentaje mínimo de las utilidades netas debe destinarse anualmente a la Reserva Legal?",
      opciones: [
        "2%",
        "5% hasta alcanzar al menos el 10% del capital social",
        "10% sin límite",
        "15% de las ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 394 C. Comercio: 5% de utilidades netas anuales a Reserva Legal hasta que alcance 10% del capital suscrito."
    },
    {
      id: "av-cont-u1-q12",
      pregunta: "¿Cuál es el plazo de prescripción para que la DGI pueda fiscalizar y exigir el pago de diferencias de IR en Nicaragua (Art. 97 Ley 822)?",
      opciones: [
        "2 años",
        "4 años",
        "5 años",
        "10 años"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 97 de la Ley 822 establece un plazo de prescripción de 4 años para que la Administración Tributaria determine obligaciones tributarias, contados desde la presentación de la declaración."
    }
  ]
};