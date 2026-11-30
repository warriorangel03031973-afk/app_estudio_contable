// src/data/materias/avanzado/contable/unidad1.js
// Nivel Avanzado - Contabilidad Financiera NIIF PYMES: Unidad 1 â€“ Juego Completo de Estados Financieros, PolÃ­ticas y CorrecciÃ³n de Errores

export const unidad1 = {
  id: "av-cont-u1",
  numero: 1,
  titulo: "Juego Completo de Estados Financieros NIIF, PolÃ­ticas Contables y CorrecciÃ³n de Errores",
  subtitulo: "PresentaciÃ³n razonable (SecciÃ³n 3), Estado SituaciÃ³n Financiera (SecciÃ³n 4), Estado Resultado Integral (SecciÃ³n 5), Notas (SecciÃ³n 8), PolÃ­ticas/Estimaciones/Errores (SecciÃ³n 10/NIC 8) - Nicaragua C$",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Marco conceptual y presentaciÃ³n razonable bajo NIIF para PYMES (SecciÃ³n 3)\nLa SecciÃ³n 3 de las NIIF para PYMES, adoptada oficialmente en Nicaragua por el Colegio de Contadores PÃºblicos de Nicaragua (CCPN) mediante ResoluciÃ³n No. 001-2011, establece que el objetivo de los estados financieros de propÃ³sito general es proporcionar informaciÃ³n sobre la situaciÃ³n financiera, el rendimiento y los flujos de efectivo de una entidad que sea Ãºtil para una amplia gama de usuarios en la toma de decisiones econÃ³micas. Para lograr una presentaciÃ³n razonable (fair presentation), la entidad debe cumplir fielmente con los principios de reconocimiento, mediciÃ³n, presentaciÃ³n y revelaciÃ³n de las NIIF para PYMES, incluyendo la aplicaciÃ³n de los supuestos fundamentales: (a) Negocio en marcha (going concern): la entidad continuarÃ¡ operando en el futuro previsible sin intenciÃ³n ni necesidad de liquidarse; si la gerencia tiene dudas significativas, debe revelarlas en las notas. (b) Devengo: los efectos de las transacciones se reconocen cuando ocurren, no cuando se cobra o paga. (c) Frecuencia de informaciÃ³n: estados financieros completos al menos anualmente (31 de diciembre en Nicaragua). (d) Uniformidad (consistencia): mantener las mismas polÃ­ticas contables de un perÃ­odo a otro, salvo que un cambio sea requerido por una NIIF o resulte en informaciÃ³n mÃ¡s fiable/relevante. (e) Materialidad o importancia relativa: una partida es material si su omisiÃ³n o error podrÃ­a influir en las decisiones de los usuarios; la materialidad depende de la magnitud y naturaleza. (f) No compensaciÃ³n: no se compensan activos con pasivos ni ingresos con gastos, salvo que una NIIF lo permita o exija expresamente (ej. cuentas por cobrar y por pagar con el mismo tercero bajo condiciones legales de compensaciÃ³n)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Normativa nicaragÃ¼ense aplicable a la presentaciÃ³n de Estados Financieros",
      texto: "â€¢ CÃ³digo de Comercio (Arts. 28â€‘48): Exige que las sociedades lleven contabilidad organizada, registren los hechos econÃ³micos cronolÃ³gicamente, conserven libros y soportes 10 aÃ±os, y presenten estados financieros anuales aprobados por la junta de socios/accionistas.\nâ€¢ Leyâ€¯822 Ley de ConcertaciÃ³n Tributaria y su Reglamento: Establece que los estados financieros auditados son base para la determinaciÃ³n del IR 30% y requieren conciliaciÃ³n fiscal (Art. 52). Las diferencias entre NIIF y base fiscal generan impuestos diferidos (SecciÃ³n 29).\nâ€¢ CCPN Resoluciones: AdopciÃ³n obligatoria de NIIF para PYMES para entidades no obligadas a NIIF completas (bancos, aseguradoras, emisores de valores).\nâ€¢ SecciÃ³n 3 NIIF PYMES: Si el cumplimiento de un requisito especÃ­fico resultara tan engaÃ±oso que contraviniera el objetivo de los estados financieros, la entidad no debe aplicarlo, revelando la naturaleza y razÃ³n de la excepciÃ³n (extremadamente raro).",
      citas: ["CC-SOC", "LCT-ART52", "NIIF-SEC2", "CCPN-RES001-2011"]
    },
    {
      tipo: "parrafo",
      texto: "2. Estado de SituaciÃ³n Financiera - Estructura detallada (SecciÃ³n 4 NIIF PYMES)\nEl Estado de SituaciÃ³n Financiera (Balance General) presenta los activos, pasivos y patrimonio de la entidad en una fecha determinada. Bajo NIIF para PYMES SecciÃ³n 4, la presentaciÃ³n debe clasificar separadamente activos y pasivos en corrientes y no corrientes, salvo que una presentaciÃ³n basada en liquidez proporcione informaciÃ³n mÃ¡s fiable y relevante (comÃºn en entidades financieras).\n\nACTIVOS:\n- Activos Corrientes: Efectivo y equivalentes (vencimiento â‰¤ 90 dÃ­as), cuentas por cobrar comerciales (neto de deterioro SecciÃ³n 11), inventarios (menor entre costo y valor neto realizable SecciÃ³n 13), activos por impuesto corriente, otros activos corrientes (gastos pagados por anticipado).\n- Activos No Corrientes: Propiedades, planta y equipo (SecciÃ³n 17, costo menos depreciaciÃ³n acumulada y deterioro), activos intangibles (SecciÃ³n 18), propiedades de inversiÃ³n (SecciÃ³n 16), inversiones en asociadas (mÃ©todo participaciÃ³n SecciÃ³n 14), activos por impuesto diferido (SecciÃ³n 29).\n\nPASIVOS:\n- Pasivos Corrientes: PrÃ©stamos bancarios porciÃ³n corriente (vencimiento â‰¤ 12 meses), proveedores y cuentas por pagar comerciales, pasivos por impuesto corriente, provisiones corrientes, otros pasivos corrientes.\n- Pasivos No Corrientes: PrÃ©stamos bancarios largo plazo (porciÃ³n no corriente), pasivos por impuestos diferidos (SecciÃ³n 29), provisiones no corrientes, obligaciones por beneficios a empleados largo plazo.\n\nPATRIMONIO:\n- Capital suscrito y pagado, prima en colocaciÃ³n de acciones, reservas (legal obligatoria 5% utilidades Art. 394 C. Comercio hasta alcanzar 10% capital), resultados acumulados, utilidad del ejercicio, ajustes por primera adopciÃ³n NIIF, otros componentes del patrimonio (ej. superÃ¡vit de revaluaciÃ³n si se opta por modelo revaluaciÃ³n SecciÃ³n 17).\n\nCuentas de valuaciÃ³n (saldo acreedor deducen del activo): Deterioro de cuentas por cobrar (1139), deterioro de inventarios (1159), depreciaciÃ³n acumulada (1219)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Claves para la correcta clasificaciÃ³n Corriente/No Corriente en Nicaragua",
      texto: "1. Reclasifique obligatoriamente la porciÃ³n corriente de prÃ©stamos a largo plazo: todo capital que venza en los prÃ³ximos 12 meses pasa a pasivo corriente (cuenta 2131).\n2. Los avales y garantÃ­as otorgados a terceros se revelan en notas (contingencias), no en el balance, salvo que sea probable el desembolso (provisiÃ³n SecciÃ³n 21).\n3. Verifique que el efectivo restringido (ej. garantÃ­as judiciales, cuentas fideicomisos) se reclasifique a no corriente si la restricciÃ³n excede 12 meses.\n4. El diferimiento de impuesto (activo/pasivo por impuesto diferido SecciÃ³n 29) SIEMPRE es no corriente en NIIF PYMES, independientemente de cuÃ¡ndo se espere realizar.\n5. Presente el capital social en cÃ³rdobas (C$) al valor histÃ³rico de suscripciÃ³n; no se actualiza por inflaciÃ³n ni tipo de cambio.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "3. Estado de Resultado Integral - Enfoque de un estado vs. dos estados (SecciÃ³n 5 NIIF PYMES)\nLa SecciÃ³n 5 permite dos formatos de presentaciÃ³n del rendimiento financiero:\nA) Un Ãºnico Estado de Resultado Integral: presenta todos los ingresos y gastos (incluyendo los componentes del Otro Resultado Integral - ORI) en un solo estado.\nB) Dos estados: un Estado de Resultados (ganancia/pÃ©rdida del perÃ­odo) y un Estado de Resultado Integral separado que inicia con la ganancia neta y aÃ±ade los componentes del ORI.\nEn la prÃ¡ctica nicaragÃ¼ense predomina la presentaciÃ³n clasificada por FUNCIÃ“N de los gastos (costo de ventas, gastos de venta, gastos de administraciÃ³n) pues es la exigida por la DGI para la conciliaciÃ³n fiscal y por la banca para anÃ¡lisis de riesgos.\n\nESTRUCTURA POR FUNCIÃ“N (modelo prevalente en Nicaragua):\nIngresos de actividades ordinarias (Ventas netas sin IVA)\n(-) Costo de ventas (Inventario inicial + Compras netas - Inventario final + Costo producciÃ³n)\n(=) Ganancia bruta (Utilidad bruta)\n(-) Gastos de venta y distribuciÃ³n\n(-) Gastos de administraciÃ³n y direcciÃ³n general\n(+) Otros ingresos operativos\n(=) Resultado operativo (Utilidad operativa)\n(+/-) Resultado integral de financiamiento - RIF (Gastos por intereses bancarios netos, comisiones, diferencia de cambio BCN neto)\n(=) Utilidad antes de impuesto a las ganancias\n(-) Gasto por impuesto sobre la renta (IR corriente 30% + IR diferido SecciÃ³n 29)\n(=) Ganancia neta del ejercicio\n\nOTRO RESULTADO INTEGRAL (ORI) - Componentes que NO pasan por resultados:\n- Ganancias/pÃ©rdidas por conversiÃ³n de estados financieros de operaciÃ³n en el exterior (SecciÃ³n 30).\n- Ganancias/pÃ©rdidas por revaluaciÃ³n de propiedades, planta y equipo (si se elige modelo revaluaciÃ³n SecciÃ³n 17).\n- ParticipaciÃ³n en ORI de asociadas (mÃ©todo participaciÃ³n).\n- Ganancias/pÃ©rdidas actuariales en planes de beneficios definidos (raro en PYMES).\nEstos componentes se acumulan en una reserva dentro del patrimonio (ej. 3161 Reserva por conversiÃ³n, 3162 Reserva por revaluaciÃ³n) y se revelan en el Estado de Cambios en el Patrimonio (SecciÃ³n 6)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "ClasificaciÃ³n de gastos: Por FunciÃ³n vs. Por Naturaleza (SecciÃ³n 5 y prÃ¡ctica DGI)",
      texto: "â€¢ Por FunciÃ³n (recomendada en Nicaragua): Agrupa gastos segÃºn su rol en la operaciÃ³n (Costo de ventas, Gastos de venta, Gastos de administraciÃ³n). Requiere asignaciÃ³n racional de costos indirectos (ej. alquiler, depreciaciÃ³n, energÃ­a) entre funciones mediante bases tÃ©cnicas (mÂ², personal, activos). Es la que exige la DGI en la conciliaciÃ³n fiscal y los bancos para ratios.\nâ€¢ Por Naturaleza: Agrupa gastos segÃºn su tipo econÃ³mico (DepreciaciÃ³n, Salarios, Arrendamientos, Mantenimiento, Servicios bÃ¡sicos). MÃ¡s simple pero menos informativa para anÃ¡lisis de rentabilidad por segmento.\nâ€¢ Requisito NIIF: Si se usa presentaciÃ³n por funciÃ³n, se debe revelar en notas el monto de depreciaciÃ³n, amortizaciÃ³n y gastos de personal incluidos en cada funciÃ³n.",
      citas: ["NIIF-SEC5", "LCT-ART52"]
    },
    {
      tipo: "parrafo",
      texto: "4. Notas a los Estados Financieros - Estructura y revelaciones obligatorias (SecciÃ³n 8 NIIF PYMES)\nLas notas son parte integral e indivisible de los estados financieros. La SecciÃ³n 8 establece el orden y contenido mÃ­nimo:\n1) InformaciÃ³n sobre la entidad: Domicilio legal, forma jurÃ­dica, actividad principal, nÃºmero de RUC, perÃ­odo cubierto.\n2) Bases de presentaciÃ³n: DeclaraciÃ³n de cumplimiento de NIIF para PYMES, base de mediciÃ³n (costo histÃ³rico salvo excepciones), moneda de presentaciÃ³n (C$) y moneda funcional (C$ en Nicaragua salvo entidades dolarizadas).\n3) PolÃ­ticas contables significativas: Resumen de polÃ­ticas de reconocimiento/mediciÃ³n para cada partida material (ingresos SecciÃ³n 23, inventarios SecciÃ³n 13, PPE SecciÃ³n 17, deterioro SecciÃ³n 27, impuestos SecciÃ³n 29, provisiones SecciÃ³n 21, arrendamientos SecciÃ³n 20).\n4) Juicios y estimaciones clave: Vida Ãºtil PPE, tasa descuento provisiones, recuperabilidad impuestos diferidos, deterioro cartera/inventarios.\n5) InformaciÃ³n por partida del balance y resultados: Desglose de inventarios (MP, PE, PT), conciliaciÃ³n PPE (costo, adiciones, bajas, depreciaciÃ³n, saldo final), detalle de prÃ©stamos (tasas, vencimientos, garantÃ­as), anÃ¡lisis de vencimiento cuentas por cobrar/proveedores, composiciÃ³n del patrimonio.\n6) Revelaciones especÃ­ficas: Partidas con partes relacionadas (SecciÃ³n 33), compromisos de capital, contingencias (SecciÃ³n 21), eventos posteriores (SecciÃ³n 32), impuestos diferidos (conciliaciÃ³n tasa efectiva vs. 30%), ganancias por acciÃ³n (si aplica).\n\nEn Nicaragua, las notas deben incluir: (a) ConciliaciÃ³n entre utilidad contable y renta neta imponible (Art. 52 LCT), (b) Detalle de retenciones practicadas/sufridas, (c) RevelaciÃ³n de operaciones con partes relacionadas segÃºn Art. 14 LCT y SecciÃ³n 33 NIIF."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Lista de verificaciÃ³n (checklist) de notas para auditorÃ­a en Nicaragua",
      texto: "1. Â¿Incluye declaraciÃ³n explÃ­cita de cumplimiento de NIIF para PYMES adoptadas por CCPN?\n2. Â¿Revela la base de mediciÃ³n (costo histÃ³rico) y moneda funcional (C$)?\n3. Â¿Detalla polÃ­ticas de: ingresos (SecciÃ³n 23), inventarios (PEPS/Promedio, menor costo/valor neto), PPE (vidas Ãºtiles, mÃ©todo lineal), deterioro (SecciÃ³n 27), impuestos diferidos (SecciÃ³n 29)?\n4. Â¿Presenta conciliaciÃ³n PPE con adiciones, bajas, depreciaciÃ³n del ejercicio y saldo final?\n5. Â¿Desglosa prÃ©stamos por tasa, vencimiento, garantÃ­a y porciÃ³n corriente/no corriente?\n6. Â¿Incluye anÃ¡lisis de antigÃ¼edad de cartera y base de provisiÃ³n de deterioro (Â¿2% fiscal vs. NIIF real)?\n7. Â¿Revela operaciones con partes relacionadas (naturaleza, montos, saldos, tÃ©rminos)?\n8. Â¿Presenta conciliaciÃ³n fiscal: Utilidad contable -> Gastos no deducibles Art. 43 -> Renta neta imponible -> IR 30%?\n9. Â¿Revela eventos posteriores al 31 dic (SecciÃ³n 32) que no requieren ajuste pero sÃ­ revelaciÃ³n?\n10. Â¿Firman los estados el Representante Legal y el Contador PÃºblico Autorizado (CPA) con timbre CCPN?",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "5. PolÃ­ticas contables, cambios en estimaciones y correcciÃ³n de errores (SecciÃ³n 10 NIIF PYMES / NIC 8)\nLa SecciÃ³n 10 establece la jerarquÃ­a y tratamiento contable para tres situaciones distintas:\n\nA) SELECCIÃ“N Y CAMBIOS EN POLÃTICAS CONTABLES:\n- PolÃ­tica contable: principios, bases, convenciones, reglas y prÃ¡cticas especÃ­ficas aplicadas en la preparaciÃ³n de estados financieros.\n- JerarquÃ­a de selecciÃ³n: 1) Aplicar NIIF para PYMES especÃ­fica; 2) Si no hay NIIF especÃ­fica, usar juicio profesional para desarrollar polÃ­tica que proporcione informaciÃ³n relevante y fiable, considerando NIIF completas y prÃ¡cticas de la industria.\n- Cambio de polÃ­tica contable: Solo permitido si es requerido por una NIIF o resulta en informaciÃ³n mÃ¡s fiable y relevante. Se aplica RETROACTIVAMENTE: se ajustan saldos iniciales del patrimonio del perÃ­odo mÃ¡s antiguo presentado y se reexpresan las cifras comparativas. Revelar: naturaleza del cambio, razÃ³n, monto del ajuste en cada perÃ­odo afectado.\n\nB) CAMBIOS EN ESTIMACIONES CONTABLES:\n- EstimaciÃ³n contable: juicio sobre monto en libros de partidas que no pueden medirse con precisiÃ³n (vida Ãºtil PPE, tasas deterioro, provisiones, obligaciones beneficios empleados).\n- Cambio en estimaciÃ³n: Resultado de nueva informaciÃ³n o nuevos desarrollos. NO es correcciÃ³n de error. Se aplica PROSPECTIVAMENTE: afecta el perÃ­odo del cambio y perÃ­odos futuros. NO se reexpresan comparativos. Revelar: naturaleza y efecto del cambio en el perÃ­odo actual y futuro estimado.\n- Ejemplo clÃ¡sico: Cambio de vida Ãºtil de maquinaria de 10 a 8 aÃ±os restantes -> mayor depreciaciÃ³n mensual desde el mes del cambio.\n\nC) CORRECCIÃ“N DE ERRORES DE PERÃODOS ANTERIORES:\n- Error: OmisiÃ³n o inexactitud en estados financieros de perÃ­odos anteriores por no usar o mal usar informaciÃ³n disponible (errores matemÃ¡ticos, errores en aplicaciÃ³n de polÃ­ticas, omisiones, interpretaciones errÃ³neas de hechos).\n- CorrecciÃ³n: Se aplica RETROACTIVAMENTE (restatement): se reexpresan las cifras comparativas del perÃ­odo mÃ¡s antiguo presentado; si el error es anterior a ese perÃ­odo, se ajusta el saldo inicial de patrimonio (resultados acumulados) del perÃ­odo mÃ¡s antiguo presentado.\n- RevelaciÃ³n obligatoria: Naturaleza del error, perÃ­odos afectados, monto de la correcciÃ³n en cada partida afectada (balance, resultados, patrimonio) para cada perÃ­odo comparativo presentado, monto de la correcciÃ³n al inicio del perÃ­odo mÃ¡s antiguo presentado.\n- Diferencia clave: Error = informaciÃ³n disponible NO usada; Cambio de estimaciÃ³n = NUEVA informaciÃ³n; Cambio de polÃ­tica = NUEVA norma o juicio de mayor fiabilidad."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento fiscal de cambios contables y correcciones en Nicaragua (Ley 822)",
      texto: "â€¢ Cambio de polÃ­tica contable (retroactivo): La DGI exige que la conciliaciÃ³n fiscal se haga sobre la utilidad contable REEXPRESADA. El ajuste retroactivo al patrimonio (resultados acumulados) NO genera IR inmediato; su efecto fiscal se da vÃ­a impuestos diferidos (SecciÃ³n 29) si origina diferencias temporarias.\nâ€¢ Cambio de estimaciÃ³n (prospectivo): La depreciaciÃ³n recalculada prospectivamente es la base para el gasto deducible fiscal, sujeta a tasas mÃ¡ximas Art. 44 Reglamento LCT.\nâ€¢ CorrecciÃ³n de error (retroactiva/restatement): Si el error afectÃ³ declaraciones de IR de aÃ±os anteriores ya prescritos (4 aÃ±os Art. 97 LCT), la correcciÃ³n contable NO obliga a presentar declaraciones complementarias, pero SÃ debe revelarse en notas y ajustarse el activo/pasivo por impuesto diferido. Si el aÃ±o NO estÃ¡ prescrito, la empresa DEBE presentar declaraciÃ³n complementaria pagando la diferencia de IR mÃ¡s intereses/multas.\nâ€¢ La SecciÃ³n 29 NIIF PYMES exige reconocer activo/pasivo por impuesto diferido por TODAS las diferencias temporarias entre base contable y base fiscal, usando la tasa enacted (30% en Nicaragua).",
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
      titulo: "Caso 1: ElaboraciÃ³n de Estado de Resultado Integral clasificado por funciÃ³n con IR 30% y reserva legal",
      enunciado: "La empresa 'Industrias Textiles de Nicaragua S.A.' presenta los siguientes saldos al 31 de diciembre 2025 (en C$):\nVentas brutas: 50,000,000; Devoluciones y descuentos: 2,000,000; IVA facturado: 7,200,000 (15%).\nInventario inicial MP: 8,000,000; Compras MP netas: 22,000,000; Inventario final MP: 6,000,000.\nMOD: 5,000,000; CIF aplicados: 4,000,000; Inventario inicial PE: 1,500,000; Inventario final PE: 2,000,000.\nInventario inicial PT: 3,000,000; Inventario final PT: 4,500,000.\nGastos de venta: 3,500,000; Gastos de administraciÃ³n: 4,200,000; Otros ingresos operativos: 300,000.\nGastos financieros (intereses bancarios): 1,200,000; Ingresos financieros: 200,000; Ganancia cambiaria neta BCN: 150,000.\nGastos no deducibles Art. 43 LCT (multas DGI): 50,000. Capital social: 10,000,000. Utilidad acumulada anterior: 2,000,000.\nElabore Estado de Resultado Integral, calcule IR 30%, reserva legal 5%, y Determine utilidad neta y resultados acumulados finales.",
      explicacion: "ESTADO DE RESULTADO INTEGRAL (Por FunciÃ³n) - Industrias Textiles S.A. - AÃ±o terminado 31 dic 2025\nIngresos de actividades ordinarias (Ventas netas sin IVA: 50,000,000 - 2,000,000 = 48,000,000)\n(-) Costo de ventas:\n  Inventario inicial MP 8,000,000 + Compras netas 22,000,000 - Inventario final MP 6,000,000 = MP consumida 24,000,000\n  + MOD 5,000,000 + CIF 4,000,000 = Costo producciÃ³n 33,000,000\n  + Inventario inicial PE 1,500,000 - Inventario final PE 2,000,000 = Costo bienes terminados 32,500,000\n  + Inventario inicial PT 3,000,000 - Inventario final PT 4,500,000 = COSTO DE VENTAS 31,000,000\n(=) GANANCIA BRUTA = 48,000,000 - 31,000,000 = 17,000,000\n(-) Gastos de venta 3,500,000\n(-) Gastos de administraciÃ³n 4,200,000\n(+) Otros ingresos operativos 300,000\n(=) RESULTADO OPERATIVO = 9,600,000\n(+/-) RIF: Ingresos fin. 200,000 - Gastos fin. 1,200,000 + Ganancia cambiaria 150,000 = -850,000\n(=) UTILIDAD ANTES DE IR = 8,750,000\n(-) Gasto IR corriente (30% x Renta Neta Imponible):\n  ConciliaciÃ³n fiscal: Utilidad contable 8,750,000 + Gastos no deducibles 50,000 = Renta neta imponible 8,800,000\n  IR 30% = 2,640,000 (sin IR diferido en este ejemplo)\n(=) GANANCIA NETA DEL EJERCICIO = 6,110,000\n\nOTRO RESULTADO INTEGRAL: Ninguno en este caso.\nRESULTADO INTEGRAL TOTAL = 6,110,000\n\nDISTRIBUCIÃ“N DE UTILIDADES:\nReserva Legal (5% Art. 394 C. Comercio): 5% x 6,110,000 = 305,500\nUtilidad disponible para distribuciÃ³n: 6,110,000 - 305,500 = 5,804,500\nResultados Acumulados Finales = 2,000,000 (anterior) + 5,804,500 = 7,804,500",
                  asiento: [
        { "cuenta": "41111 - Ventas Gravadas", "debe": 0, "haber": 48000000.00 },
        { "cuenta": "21721 - IVA Débito por Pagar", "debe": 0, "haber": 7200000.00 },
        { "cuenta": "11131 - Bancos / Clientes (Ventas con IVA)", "debe": 55200000.00, "haber": 0 },
        { "cuenta": "61111 - Costo de Ventas", "debe": 31000000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario MP / 11521 PE / 11531 PT (Cierre inventarios)", "debe": 0, "haber": 31000000.00 },
        { "cuenta": "61211 - Gastos de Venta", "debe": 3500000.00, "haber": 0 },
        { "cuenta": "61311 - Gastos de Administración", "debe": 4200000.00, "haber": 0 },
        { "cuenta": "61311 - Gastos Financieros (Intereses)", "debe": 1200000.00, "haber": 0 },
        { "cuenta": "21411 - Acreedores y Gastos por Pagar (Gastos devengados)", "debe": 0, "haber": 8900000.00 },
        { "cuenta": "11131 - Bancos (Otros ingresos: 300k + 200k + 150k)", "debe": 650000.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operativos", "debe": 0, "haber": 300000.00 },
        { "cuenta": "41211 - Ingresos Financieros", "debe": 0, "haber": 200000.00 },
        { "cuenta": "41211 - Ganancia Cambiaria BCN", "debe": 0, "haber": 150000.00 },
        { "cuenta": "61111 - Gasto IR Corriente (30%)", "debe": 2640000.00, "haber": 0 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 2640000.00 },
        { "cuenta": "41111 - Ventas Gravadas (Cierre a 31411)", "debe": 48000000.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operativos (Cierre)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "41211 - Ingresos Financieros (Cierre)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "41211 - Ganancia Cambiaria BCN (Cierre)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "31411 - Utilidad del Ejercicio / Pérdidas y Ganancias (Cierre ingresos)", "debe": 0, "haber": 48650000.00 },
        { "cuenta": "31411 - Utilidad del Ejercicio / Pérdidas y Ganancias (Cierre gastos)", "debe": 42540000.00, "haber": 0 },
        { "cuenta": "61111 - Costo de Ventas (Cierre)", "debe": 0, "haber": 31000000.00 },
        { "cuenta": "61111 - Gasto IR Corriente (Cierre)", "debe": 0, "haber": 2640000.00 },
        { "cuenta": "61211 - Gastos de Venta (Cierre)", "debe": 0, "haber": 3500000.00 },
        { "cuenta": "61311 - Gastos de Administración (Cierre)", "debe": 0, "haber": 4200000.00 },
        { "cuenta": "61311 - Gastos Financieros (Cierre)", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "31411 - Utilidad del Ejercicio (Traslado a Patrimonio)", "debe": 6110000.00, "haber": 0 },
        { "cuenta": "31211 - Reserva Legal (5%)", "debe": 0, "haber": 305500.00 },
{ "cuenta": "31311 - Resultados Acumulados", "debe": 0, "haber": 5804500.00 }
      ],
      cuentasT: [
        { "cuenta": "11131 Bancos / Clientes", "debe": ["55,850,000.00"], "haber": [], "saldo": "Deudor: C$ 55,850,000.00" },
        { "cuenta": "21721 IVA Débito por Pagar", "debe": [], "haber": ["7,200,000.00"], "saldo": "Acreedor: C$ 7,200,000.00" },
        { "cuenta": "11511/11521/11531 Inventarios (Cierre)", "debe": [], "haber": ["31,000,000.00"], "saldo": "Abono por Costo de Ventas: C$ 31,000,000.00" },
        { "cuenta": "21411 Acreedores y Gastos por Pagar", "debe": [], "haber": ["8,900,000.00"], "saldo": "Acreedor: C$ 8,900,000.00" },
        { "cuenta": "21531 IR Anual por Pagar", "debe": [], "haber": ["2,640,000.00"], "saldo": "Acreedor: C$ 2,640,000.00" },
        { "cuenta": "31211 Reserva Legal", "debe": [], "haber": ["305,500.00"], "saldo": "Acreedor: C$ 305,500.00" },
        { "cuenta": "31311 Resultados Acumulados", "debe": [], "haber": ["7,804,500.00"], "saldo": "Acreedor: C$ 7,804,500.00 (2,000,000 ant. + 5,804,500)" },
        { "cuenta": "31411 Utilidad del Ejercicio (Cerrada)", "debe": ["48,650,000.00", "42,540,000.00", "6,110,000.00"], "haber": ["48,650,000.00", "42,540,000.00", "6,110,000.00"], "saldo": "C$ 0.00 (Cuenta de cierre saldada)" }
      ]
    },
    {
      titulo: "Caso 2: Estado de SituaciÃ³n Financiera clasificado bajo NIIF PYMES (Corriente/No Corriente)",
      enunciado: "A partir de los siguientes saldos de 'Comercial AgrÃ­cola S.A.' al 31 diciembre 2025 (C$), prepare el Estado de SituaciÃ³n Financiera clasificado:\nEfectivo: 500,000; Bancos nacionales: 1,200,000; Cuentas por cobrar clientes: 4,500,000 (deterioro estimado NIIF: 180,000; lÃ­mite fiscal 2%: 90,000); Inventario MP: 3,000,000; Inventario PT: 2,500,000; Gastos pagados anticipado: 300,000.\nTerrenos: 8,000,000; Edificios (costo 12,000,000 - dep. acum. 3,600,000); Maquinaria (costo 15,000,000 - dep. acum. 6,000,000); Equipo cÃ³mputo (costo 800,000 - dep. acum. 600,000).\nInversiÃ³n en asociada (mÃ©todo participaciÃ³n): 1,500,000. Activo por impuesto diferido (SecciÃ³n 29): 400,000.\nProveedores: 2,800,000; PrÃ©stamo bancario BAC (total 6,000,000, vence 1,200,000 en 2026); Pasivo por impuesto corriente (IR): 650,000; Pasivo por impuesto diferido: 1,200,000; Acreedores varios: 400,000.\nCapital social: 15,000,000; Reserva legal: 1,000,000; Resultados acumulados: 4,250,000; Utilidad ejercicio 2025: 2,100,000.",
      explicacion: "ESTADO DE SITUACIÃ“N FINANCIERA CLASIFICADO - Comercial AgrÃ­cola S.A. - 31 dic 2025 (C$)\nACTIVO CORRIENTE:\nEfectivo y equivalentes (500,000 + 1,200,000) = 1,700,000\nCuentas por cobrar neto (4,500,000 - 180,000 deterioro) = 4,320,000\nInventarios (3,000,000 + 2,500,000) = 5,500,000\nGastos pagados por anticipado = 300,000\nTotal Activo Corriente = 11,820,000\n\nACTIVO NO CORRIENTE:\nPropiedades, Planta y Equipo:\n  Terrenos = 8,000,000\n  Edificios neto (12,000,000 - 3,600,000) = 8,400,000\n  Maquinaria neto (15,000,000 - 6,000,000) = 9,000,000\n  Equipo cÃ³mputo neto (800,000 - 600,000) = 200,000\n  Total PPE = 25,600,000\nInversiÃ³n en asociada = 1,500,000\nActivo por impuesto diferido = 400,000\nTotal Activo No Corriente = 27,500,000\nTOTAL ACTIVO = 39,320,000\n\nPASIVO CORRIENTE:\nProveedores = 2,800,000\nPrÃ©stamo bancario porciÃ³n corriente = 1,200,000\nPasivo por impuesto corriente = 650,000\nAcreedores varios = 400,000\nTotal Pasivo Corriente = 5,050,000\n\nPASIVO NO CORRIENTE:\nPrÃ©stamo bancario largo plazo (6,000,000 - 1,200,000) = 4,800,000\nPasivo por impuesto diferido = 1,200,000\nTotal Pasivo No Corriente = 6,000,000\nTOTAL PASIVO = 11,050,000\n\nPATRIMONIO:\nCapital social = 15,000,000\nReserva legal = 1,000,000\nResultados acumulados (4,250,000 + 2,100,000) = 6,350,000\nTotal Patrimonio = 22,350,000\nTOTAL PASIVO + PATRIMONIO = 39,320,000.00 ✓",
      asiento: [
        { "cuenta": "11131 - Bancos / Efectivo", "debe": 1700000.00, "haber": 0 },
        { "cuenta": "11311 - Cuentas por Cobrar Clientes", "debe": 4500000.00, "haber": 0 },
        { "cuenta": "11391 - Deterioro Acumulado Cartera [CR]", "debe": 0, "haber": 180000.00 },
        { "cuenta": "11511 - Inventario MP / 11531 PT", "debe": 5500000.00, "haber": 0 },
        { "cuenta": "11611 - Gastos Pagados por Anticipado", "debe": 300000.00, "haber": 0 },
        { "cuenta": "12111 - Terrenos", "debe": 8000000.00, "haber": 0 },
        { "cuenta": "12121 - Edificios / 12131 Maquinaria / 12141 Equipo", "debe": 27800000.00, "haber": 0 },
        { "cuenta": "12191 - DepreciaciÃ³n Acumulada PPE [CR]", "debe": 0, "haber": 10200000.00 },
        { "cuenta": "11411 - InversiÃ³n en Asociada", "debe": 1500000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido", "debe": 400000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores", "debe": 0, "haber": 2800000.00 },
        { "cuenta": "21311 - PrÃ©stamo Bancario Corto Plazo", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "21531 - IR Corriente por Pagar", "debe": 0, "haber": 650000.00 },
        { "cuenta": "21411 - Acreedores Varios", "debe": 0, "haber": 400000.00 },
        { "cuenta": "22111 - PrÃ©stamo Bancario Largo Plazo", "debe": 0, "haber": 4800000.00 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido", "debe": 0, "haber": 1200000.00 },
        { "cuenta": "31111 - Capital Social", "debe": 0, "haber": 15000000.00 },
        { "cuenta": "31211 - Reserva Legal", "debe": 0, "haber": 1000000.00 },
        { "cuenta": "31311 - Resultados Acumulados (incl. Utilidad 2025)", "debe": 0, "haber": 12270000.00 }
      ],
      cuentasT: [
        { "cuenta": "Activo Corriente Total", "debe": ["11,820,000.00"], "haber": [], "saldo": "Deudor: C$ 11,820,000.00" },
        { "cuenta": "PPE Neto", "debe": ["25,600,000.00"], "haber": [], "saldo": "Deudor: C$ 25,600,000.00" },
        { "cuenta": "Activo No Corriente Total", "debe": ["27,500,000.00"], "haber": [], "saldo": "Deudor: C$ 27,500,000.00" },
        { "cuenta": "TOTAL ACTIVO", "debe": ["39,320,000.00"], "haber": [], "saldo": "Deudor: C$ 39,320,000.00" },
        { "cuenta": "Pasivo Corriente", "debe": [], "haber": ["5,050,000.00"], "saldo": "Acreedor: C$ 5,050,000.00" },
        { "cuenta": "Pasivo No Corriente", "debe": [], "haber": ["6,000,000.00"], "saldo": "Acreedor: C$ 6,000,000.00" },
        { "cuenta": "Patrimonio Total", "debe": [], "haber": ["28,270,000.00"], "saldo": "Acreedor: C$ 28,270,000.00" },
        { "cuenta": "TOTAL PASIVO + PATRIMONIO", "debe": [], "haber": ["39,320,000.00"], "saldo": "Acreedor: C$ 39,320,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Cambio prospectivo en estimaciÃ³n de vida Ãºtil de maquinaria (SecciÃ³n 10 / NIC 8)",
      enunciado: "La empresa 'MetalÃºrgica del Norte S.A.' adquiriÃ³ una mÃ¡quina CNC el 1 enero 2022 por C$ 2,400,000. Vida Ãºtil original estimada: 10 aÃ±os (depreciaciÃ³n lineal C$ 240,000/aÃ±o). Valor residual: C$ 0. Al 31 diciembre 2024 (3 aÃ±os de uso), la gerencia reevalÃºa la condiciÃ³n tÃ©cnica y determina que la vida Ãºtil restante es de 4 aÃ±os (total 7 aÃ±os en lugar de 10). La depreciaciÃ³n acumulada al 31 dic 2024 es C$ 720,000. Calcule la nueva depreciaciÃ³n mensual 2025 en adelante y registre el asiento.",
      explicacion: "CAMBIO EN ESTIMACIÃ“N CONTABLE (AplicaciÃ³n Prospectiva - SecciÃ³n 10 / NIC 8):\n1. Valor en libros al 31 dic 2024 = Costo 2,400,000 - Dep. Acum. 720,000 = C$ 1,680,000.\n2. Vida Ãºtil restante NUEVA = 4 aÃ±os (2025, 2026, 2027, 2028).\n3. Nueva depreciaciÃ³n anual = Valor en libros / Vida Ãºtil restante = 1,680,000 / 4 = C$ 420,000/aÃ±o.\n4. DepreciaciÃ³n mensual 2025 = 420,000 / 12 = C$ 35,000/mes.\n5. DepreciaciÃ³n anterior (original) = 240,000/aÃ±o = 20,000/mes.\n6. Incremento mensual = C$ 15,000. Incremento anual = C$ 180,000.\n\nREVELACIÃ“N EN NOTAS (obligatoria):\n- Naturaleza: Cambio en estimaciÃ³n de vida Ãºtil de maquinaria CNC de 10 a 7 aÃ±os totales.\n- RazÃ³n: ReevaluaciÃ³n tÃ©cnica por mayor intensidad de uso y desgaste observado.\n- Efecto perÃ­odo actual (2025): Incremento gasto depreciaciÃ³n C$ 180,000 anual.\n- Efecto perÃ­odos futuros (2026-2028): Gasto anual C$ 420,000 vs. C$ 240,000 original.\n- NO se reexpresan comparativos 2022-2024. NO se ajusta patrimonio inicial.\n\nIMPACTO FISCAL (Ley 822 Art. 44): Tasa mÃ¡xima fiscal maquinaria = 10% anual (10 aÃ±os). La depreciaciÃ³n contable nueva (C$ 420,000/aÃ±o = 17.5%) EXCEDE la fiscal (C$ 240,000/aÃ±o = 10%). El exceso C$ 180,000/aÃ±o es gasto no deducible -> diferencia temporaria -> activo por impuesto diferido 30% x 180,000 = C$ 54,000/aÃ±o.",
      asiento: [
        { "cuenta": "61111 - Gasto de DepreciaciÃ³n Maquinaria (2025)", "debe": 420000.00, "haber": 0 },
        { "cuenta": "12191 - DepreciaciÃ³n Acumulada Maquinaria [CR]", "debe": 0, "haber": 420000.00 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (30% exceso)", "debe": 54000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto Diferido / 61111 Gasto IR Diferido", "debe": 0, "haber": 54000.00 }
      ],
      cuentasT: [
        { "cuenta": "12131 Maquinaria CNC (Costo)", "debe": ["2,400,000.00"], "haber": [], "saldo": "Deudor: C$ 2,400,000.00" },
        { "cuenta": "12191 Dep. Acum. Maquinaria (al 31 dic 2025)", "debe": [], "haber": ["1,140,000.00"], "saldo": "Acreedor [CR]: C$ 1,140,000.00" },
        { "cuenta": "Maquinaria Neto (31 dic 2025)", "debe": ["1,260,000.00"], "haber": [], "saldo": "Deudor: C$ 1,260,000.00" },
        { "cuenta": "Gasto DepreciaciÃ³n 2025", "debe": ["420,000.00"], "haber": [], "saldo": "Deudor: C$ 420,000.00 (vs 240,000 original)" }
      ]
    },
    {
      titulo: "Caso 4: CorrecciÃ³n retroactiva de error contable de aÃ±o anterior (SecciÃ³n 10 / NIC 8)",
      enunciado: "En la auditorÃ­a 2025 de 'Servicios Profesionales S.A.', se detecta que en 2023 se omitiÃ³ contabilizar una factura de honorarios legales por C$ 360,000 (servicios recibidos en noviembre 2023, factura fechada diciembre 2023, pagada enero 2024). El error redujo los gastos de administraciÃ³n 2023 y sobre-estimÃ³ la utilidad neta 2023 en C$ 360,000. El IR 30% pagado en febrero 2024 se calculÃ³ sobre la utilidad errÃ³nea. La empresa presenta estados comparativos 2024-2025. Corrija el error retroactivamente.",
      explicacion: "CORRECCIÃ“N DE ERROR DE PERÃODO ANTERIOR (AplicaciÃ³n Retroactiva / Restatement - SecciÃ³n 10 / NIC 8):\n\n1. IDENTIFICACIÃ“N DEL ERROR: OmisiÃ³n de gasto devengado 2023 (C$ 360,000) por no registrar factura recibida antes del corte. InformaciÃ³n DISPONIBLE en 2023 no usada = ERROR.\n\n2. EFECTO EN 2023 (AÃ±o del error):\n- Gasto administraciÃ³n 2023 subestimado en C$ 360,000.\n- Utilidad antes de IR 2023 sobre-estimada en C$ 360,000.\n- IR 30% 2023 pagado en exceso: 360,000 x 30% = C$ 108,000.\n- Utilidad neta 2023 sobre-estimada: 360,000 - 108,000 = C$ 252,000.\n\n3. EFECTO EN 2024 (AÃ±o comparativo):\n- Al pagar la factura en enero 2024, se debiÃ³ cargar a proveedores (pasivo), NO a gasto 2024.\n- Si se cargÃ³ a gasto 2024, este estÃ¡ sobre-estimado en C$ 360,000.\n- Utilidad neta 2024 subestimada en C$ 252,000 (neto de IR).\n\n4. AJUSTE RETROACTIVO (Restatement) - Estados Comparativos 2024-2025:\n- Reexpresar 2024 (perÃ­odo mÃ¡s antiguo presentado):\n  * Aumentar Gasto Admin 2023 (vÃ­a ajuste a Resultados Acumulados inicio 2024) en C$ 360,000.\n  * Aumentar Activo por Impuesto Diferido / reducir IR por Pagar 2023 en C$ 108,000 (diferencia temporaria: gasto deducible 2023 contable vs fiscal).\n  * Disminuir Resultados Acumulados Inicio 2024 en C$ 252,000 (efecto neto en patrimonio).\n  * En 2024: Eliminar el gasto mal cargado de C$ 360,000 y su efecto IR (reducir gasto 2024 en 360,000, aumentar IR 2024 en 108,000).\n\n5. ASIENTO DE CORRECCIÃ“N AL 1 ENERO 2024 (Apertura perÃ­odo mÃ¡s antiguo presentado):\nDebe: 31311 Resultados Acumulados (ajuste neto) C$ 252,000\nDebe: 11811 Activo por Impuesto Diferido (IR pagado en exceso 2023) C$ 108,000\nHaber: 21211 Proveedores (pasivo omitido 2023) C$ 360,000\n\n6. REVELACIÃ“N EN NOTAS 2025:\n- Naturaleza: OmisiÃ³n de devengo de honorarios legales 2023.\n- PerÃ­odos afectados: 2023 (error), 2024 (comparativo reexpresado).\n- Montos: Gasto +360,000; IR -108,000; Patrimonio -252,000 en 2023; inversos en 2024.\n- Efecto en BPA 2023 y 2024 reexpresados.",
      asiento: [
        { "cuenta": "31311 - Resultados Acumulados (Ajuste neto error 2023)", "debe": 252000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (IR exceso 2023)", "debe": 108000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores (Honorarios legales omitidos 2023)", "debe": 0, "haber": 360000.00 },
        { "cuenta": "21211 - Proveedores (AplicaciÃ³n pago enero 2024 al pasivo 2023)", "debe": 360000.00, "haber": 0 },
        { "cuenta": "61311 - Gastos AdministraciÃ³n 2024 (ReversiÃ³n cargo indebido)", "debe": 0, "haber": 360000.00 },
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
      titulo: "Caso 5: PresentaciÃ³n de notas revelatorias completas (SecciÃ³n 8) - PolÃ­ticas, PPE, Partes Relacionadas y ConciliaciÃ³n Fiscal",
      enunciado: "Redacte las notas revelatorias obligatorias (SecciÃ³n 8 NIIF PYMES) para 'Agroexportadora del PacÃ­fico S.A.' al 31 diciembre 2025, que incluye:\n(a) PolÃ­tica de inventarios: PEPS, menor entre costo y valor neto realizable. Inventario cafÃ© verde C$ 12,500,000, cafÃ© tostado C$ 8,200,000, materiales empaque C$ 1,300,000. Deterioro NIIF C$ 450,000 (revelar base).\n(b) ConciliaciÃ³n PPE: Terrenos C$ 5,000,000; Edificios costo C$ 18,000,000, dep. inicio C$ 4,500,000, adiciones 2025 C$ 2,000,000, dep. ejercicio C$ 900,000; Maquinaria costo C$ 25,000,000, dep. inicio C$ 10,000,000, bajas C$ 1,500,000 (valor neto C$ 300,000, ganancia venta C$ 200,000), dep. ejercicio C$ 2,500,000.\n(c) PrÃ©stamo BDF: C$ 10,000,000 al 8.5% anual, vencimiento 2028, garantÃ­a hipotecaria edificios. PorciÃ³n corriente 2025: C$ 2,000,000.\n(d) Partes relacionadas: Venta a sociedad matriz (Costa Rica) C$ 15,000,000 a precios de mercado; compra a filial (Honduras) insumos C$ 3,000,000. Saldos: por cobrar matriz C$ 2,500,000; por pagar filial C$ 800,000.\n(e) ConciliaciÃ³n fiscal: Utilidad contable C$ 9,800,000; Gastos no deducibles Art. 43: multas C$ 80,000, donaciones exceso 10% C$ 120,000, provisiÃ³n indemnizaciÃ³n no pagada C$ 500,000; Ingresos no computables: dividendos con retenciÃ³n 15% C$ 300,000. Calcule Renta Neta Imponible e IR 30%.",
      explicacion: "NOTAS A LOS ESTADOS FINANCIEROS - Agroexportadora del PacÃ­fico S.A. - 31 diciembre 2025\n\nNOTA 1 - INFORMACIÃ“N GENERAL: Agroexportadora del PacÃ­fico S.A., sociedad anÃ³nima domiciliada en Managua, Nicaragua, RUC J-001-234567-8, dedicada a beneficio y exportaciÃ³n de cafÃ©. Estados financieros perÃ­odo 1 ene - 31 dic 2025. Moneda funcional y de presentaciÃ³n: CÃ³rdoba (C$). Aprobados por Junta Directiva 28 feb 2026.\n\nNOTA 2 - BASES DE PRESENTACIÃ“N: Cumplimiento NIIF para PYMES adoptadas por CCPN Res. 001-2011. Base de mediciÃ³n: Costo histÃ³rico. Negocio en marcha.\n\nNOTA 3 - POLÃTICAS CONTABLES SIGNIFICATIVAS:\n3.1 Inventarios (SecciÃ³n 13): ValuaciÃ³n PEPS. Medidos al menor entre costo y valor neto realizable. Costo incluye adquisiciÃ³n, transformaciÃ³n y costos indirectos asignados sistemÃ¡ticamente. Deterioro: Se reconoce cuando valor neto realizable < costo en libros. Al 31 dic 2025: CafÃ© verde C$ 12,500,000, CafÃ© tostado C$ 8,200,000, Materiales empaque C$ 1,300,000. Deterioro acumulado C$ 450,000 (basado en anÃ¡lisis de precios internacionales futuros y costos de venta estimados).\n3.2 Propiedades, Planta y Equipo (SecciÃ³n 17): Modelo costo. DepreciaciÃ³n lineal. Vidas Ãºtiles: Edificios 20 aÃ±os (5%), Maquinaria 10 aÃ±os (10%), Equipo transporte 5 aÃ±os (20%), Equipo cÃ³mputo 2 aÃ±os (50%). Terrenos no depreciables.\n3.3 Ingresos (SecciÃ³n 23): Reconocidos cuando se transfieren riesgos y beneficios (Incoterms FOB Puerto Corinto).\n3.4 Impuestos (SecciÃ³n 29): IR corriente 30%. Impuesto diferido por diferencias temporarias (tasa 30%).\n\nNOTA 4 - PROPIEDADES, PLANTA Y EQUIPO (ConciliaciÃ³n 2025):\nTerrenos: Saldo inicio 5,000,000 + Adiciones 0 - Bajas 0 = Saldo final 5,000,000.\nEdificios: Costo inicio 18,000,000 + Adiciones 2,000,000 - Bajas 0 = Costo final 20,000,000. Dep. acum. inicio 4,500,000 + Dep. ejercicio 900,000 - Bajas 0 = Dep. acum. final 5,400,000. Neto final 14,600,000.\nMaquinaria: Costo inicio 25,000,000 + Adiciones 0 - Bajas 1,500,000 = Costo final 23,500,000. Dep. acum. inicio 10,000,000 + Dep. ejercicio 2,500,000 - Bajas 1,200,000 = Dep. acum. final 11,300,000. Neto final 12,200,000. Ganancia venta baja: Valor libros 300,000 vs Precio 500,000 = Ganancia C$ 200,000 (Otros Ingresos).\nTotal PPE Neto 31 dic 2025 = 5,000,000 + 14,600,000 + 12,200,000 = C$ 31,800,000.\n\nNOTA 5 - PRÃ‰STAMOS BANCARIOS: BDF C$ 10,000,000, tasa 8.5% fija, vencimiento 2028, garantÃ­a hipotecaria edificios (Nota 4). Intereses devengados 2025: C$ 850,000. PorciÃ³n corriente (vence 2026): C$ 2,000,000. PorciÃ³n no corriente: C$ 8,000,000.\n\nNOTA 6 - PARTES RELACIONADAS (SecciÃ³n 33):\n- Sociedad Matriz (Costa Rica): Ventas C$ 15,000,000 (precios comparables mercado). Saldo por cobrar 31 dic 2025: C$ 2,500,000 (plazo 60 dÃ­as, sin intereses).\n- Filial (Honduras): Compras insumos C$ 3,000,000. Saldo por pagar 31 dic 2025: C$ 800,000 (plazo 45 dÃ­as).\n- Remuneraciones a gerentes clave: C$ 1,200,000 (sueldos, bonos, beneficios).\n\nNOTA 7 - CONCILIACIÃ“N FISCAL Y IMPUESTO DIFERIDO:\nUtilidad contable antes de IR: C$ 9,800,000\n(+) Gastos no deducibles Art. 43 LCT:\n  Multas DGI: 80,000\n  Donaciones exceso lÃ­mite 10%: 120,000\n  ProvisiÃ³n indemnizaciÃ³n Art. 45 no pagada (diferencia temporaria): 500,000\n  Total no deducibles: 700,000\n(-) Ingresos no computables:\n  Dividendos con retenciÃ³n definitiva 15%: 300,000\nRenta Neta Imponible = 9,800,000 + 700,000 - 300,000 = C$ 10,200,000\nIR Corriente 30% = C$ 3,060,000\n\nDiferencias temporarias 2025:\n- ProvisiÃ³n indemnizaciÃ³n 500,000 (deducible al pagarse) -> Activo imp. diferido 30% = 150,000\n- Exceso depreciaciÃ³n contable vs fiscal (si aplica) -> Pasivo imp. diferido\n\nGasto IR Total = IR Corriente 3,060,000 +/- IR Diferido.\nTasa efectiva = Gasto IR Total / 9,800,000.",
      asiento: [
        { "cuenta": "61111 - Gasto IR Corriente (30% x 10,200,000)", "debe": 3060000.00, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (ProvisiÃ³n indemnizaciÃ³n 500,000 x 30%)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "61111 - Gasto IR Diferido (Ingreso)", "debe": 0, "haber": 150000.00 },
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 0, "haber": 3060000.00 }
      ],
      cuentasT: [
        { "cuenta": "Utilidad Contable antes IR", "debe": [], "haber": ["9,800,000.00"], "saldo": "Acreedor: C$ 9,800,000.00" },
        { "cuenta": "Gastos No Deducibles (Art. 43)", "debe": ["700,000.00"], "haber": [], "saldo": "Deudor: C$ 700,000.00" },
        { "cuenta": "Ingresos No Computables", "debe": [], "haber": ["300,000.00"], "saldo": "Acreedor: C$ 300,000.00" },
        { "cuenta": "Renta Neta Imponible", "debe": ["10,200,000.00"], "haber": [], "saldo": "Deudor: C$ 10,200,000.00" },
        { "cuenta": "IR Corriente 30%", "debe": ["3,060,000.00"], "haber": [], "saldo": "Deudor: C$ 3,060,000.00" },
        { "cuenta": "Activo Imp. Diferido (ProvisiÃ³n)", "debe": ["150,000.00"], "haber": [], "saldo": "Deudor: C$ 150,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-cont-u1-q1",
      pregunta: "SegÃºn la SecciÃ³n 3 de NIIF para PYMES, Â¿cuÃ¡l es el supuesto fundamental que asume que la entidad continuarÃ¡ operando en el futuro previsible?",
      opciones: [
        "Devengo",
        "Negocio en marcha (Going Concern)",
        "Materialidad",
        "Uniformidad"
      ],
      respuestaCorrecta: 1,
      explicacion: "El supuesto de 'Negocio en marcha' (going concern) implica que la entidad no tiene intenciÃ³n ni necesidad de liquidarse y continuarÃ¡ operando. Si existen dudas significativas, la gerencia debe revelarlas en las notas."
    },
    {
      id: "av-cont-u1-q2",
      pregunta: "Â¿QuÃ© establece la SecciÃ³n 4 NIIF PYMES sobre la clasificaciÃ³n de activos y pasivos en el Estado de SituaciÃ³n Financiera?",
      opciones: [
        "Deben presentarse solo en orden de liquidez",
        "Deben clasificarse separadamente en corrientes y no corrientes",
        "No se requiere clasificaciÃ³n, solo totales",
        "Solo los pasivos se clasifican; los activos van en un solo bloque"
      ],
      respuestaCorrecta: 1,
      explicacion: "La SecciÃ³n 4 exige clasificar separadamente activos y pasivos en categorÃ­as corrientes (vencimiento â‰¤ 12 meses o ciclo operativo) y no corrientes, salvo que una presentaciÃ³n por liquidez sea mÃ¡s relevante."
    },
    {
      id: "av-cont-u1-q3",
      pregunta: "En la presentaciÃ³n del Estado de Resultado Integral por FUNCIÃ“N (predominante en Nicaragua), Â¿quÃ© rubro resulta de restar el Costo de Ventas a los Ingresos de Actividades Ordinarias?",
      opciones: [
        "Resultado Operativo",
        "Ganancia Bruta (Utilidad Bruta)",
        "Utilidad Neta",
        "Resultado Integral de Financiamiento"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ingresos de actividades ordinarias menos Costo de Ventas equivale a Ganancia Bruta. Luego se restan gastos de venta y administraciÃ³n para llegar al Resultado Operativo."
    },
    {
      id: "av-cont-u1-q4",
      pregunta: "Â¿CuÃ¡l de los siguientes componentes forma parte del Otro Resultado Integral (ORI) y NO pasa por el Estado de Resultados?",
      opciones: [
        "Gasto por depreciaciÃ³n de maquinaria",
        "Ganancia por venta de mercaderÃ­as",
        "Ganancia por revaluaciÃ³n de propiedades, planta y equipo (modelo revaluaciÃ³n SecciÃ³n 17)",
        "Intereses bancarios pagados"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las ganancias/pÃ©rdidas por revaluaciÃ³n de PPE (si se elige modelo revaluaciÃ³n), diferencias de conversiÃ³n de operaciones en el exterior, y participaciÃ³n en ORI de asociadas van al ORI y se acumulan en reservas de patrimonio."
    },
    {
      id: "av-cont-u1-q5",
      pregunta: "SegÃºn la SecciÃ³n 8 NIIF PYMES, Â¿quÃ© informaciÃ³n debe revelarse obligatoriamente sobre las polÃ­ticas contables de inventarios?",
      opciones: [
        "Solo el mÃ©todo de valuaciÃ³n (PEPS, Promedio, UEPS)",
        "El mÃ©todo de valuaciÃ³n, la base de mediciÃ³n (menor entre costo y valor neto realizable) y la polÃ­tica de deterioro",
        "El listado completo de cada artÃ­culo de inventario con su costo unitario",
        "El nombre del proveedor principal de cada tipo de inventario"
      ],
      respuestaCorrecta: 1,
      explicacion: "La SecciÃ³n 8 exige revelar las polÃ­ticas de mediciÃ³n: mÃ©todo de valuaciÃ³n (PEPS/Promedio), base (menor costo/valor neto realizable SecciÃ³n 13), y criterios de deterioro. UEPS estÃ¡ prohibido."
    },
    {
      id: "av-cont-u1-q6",
      pregunta: "Â¿CuÃ¡l es la diferencia fundamental entre un CAMBIO EN ESTIMACIÃ“N CONTABLE y una CORRECCIÃ“N DE ERROR segÃºn SecciÃ³n 10 / NIC 8?",
      opciones: [
        "El cambio en estimaciÃ³n se aplica retroactivamente; el error prospectivamente",
        "El cambio en estimaciÃ³n surge de NUEVA informaciÃ³n y se aplica PROSPECTIVAMENTE; el error es informaciÃ³n DISPONIBLE no usada y se corrige RETROACTIVAMENTE",
        "Ambos se aplican prospectivamente",
        "No hay diferencia; son lo mismo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cambio en estimaciÃ³n = nueva informaciÃ³n (ej. vida Ãºtil distinta) -> prospectivo. Error = omisiÃ³n/inexactitud con info disponible -> retroactivo (restatement)."
    },
    {
      id: "av-cont-u1-q7",
      pregunta: "Si una empresa cambia la vida Ãºtil de una maquinaria de 10 a 7 aÃ±os totales (3 aÃ±os ya usados, 4 restantes), Â¿cÃ³mo se contabiliza el efecto?",
      opciones: [
        "Se reexpresan los estados financieros de los 3 aÃ±os anteriores",
        "Se ajusta la depreciaciÃ³n futura (prospectivo): valor en libros actual / 4 aÃ±os restantes. NO se tocan comparativos",
        "Se carga todo el ajuste a resultados acumulados del aÃ±o actual",
        "Se anula la depreciaciÃ³n de los 3 aÃ±os y se recalcula todo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Es un cambio en estimaciÃ³n contable (SecciÃ³n 10). Se aplica prospectivamente: depreciaciÃ³n nueva = valor en libros neto al momento del cambio / vida Ãºtil restante. No se reexpresan comparativos."
    },
    {
      id: "av-cont-u1-q8",
      pregunta: "En Nicaragua, Â¿cuÃ¡l es el tratamiento fiscal del exceso de depreciaciÃ³n contable sobre la depreciaciÃ³n fiscal mÃ¡xima permitida (Art. 44 Reglamento LCT)?",
      opciones: [
        "Es 100% deducible en el IR",
        "Es gasto no deducible que genera una diferencia temporaria y un activo por impuesto diferido (SecciÃ³n 29)",
        "Se ignora para fines fiscales",
        "Reduce el capital social"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si la depreciaciÃ³n contable > depreciaciÃ³n fiscal (ej. 17.5% vs 10% mÃ¡x), el exceso no es deducible -> diferencia temporaria deducible -> activo por impuesto diferido al 30%."
    },
    {
      id: "av-cont-u1-q9",
      pregunta: "Â¿QuÃ© revelaciÃ³n es OBLIGATORIA en las notas cuando se corrige un error de perÃ­odo anterior retroactivamente (Restatement)?",
      opciones: [
        "Solo el monto total del error",
        "Naturaleza del error, perÃ­odos afectados, monto de la correcciÃ³n en cada partida y perÃ­odo comparativo, y efecto al inicio del perÃ­odo mÃ¡s antiguo presentado",
        "El nombre del contador que cometiÃ³ el error",
        "Una carta de disculpas a la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "La SecciÃ³n 10 / NIC 8 exige revelar: naturaleza, perÃ­odos afectados, monto por partida y perÃ­odo, y efecto en saldos iniciales del perÃ­odo mÃ¡s antiguo presentado."
    },
    {
      id: "av-cont-u1-q10",
      pregunta: "En el Estado de SituaciÃ³n Financiera bajo NIIF PYMES, Â¿cÃ³mo se presentan las cuentas de valuaciÃ³n (depreciaciÃ³n acumulada, deterioro cartera, deterioro inventarios)?",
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
      pregunta: "SegÃºn el CÃ³digo de Comercio de Nicaragua, Â¿quÃ© porcentaje mÃ­nimo de las utilidades netas debe destinarse anualmente a la Reserva Legal?",
      opciones: [
        "2%",
        "5% hasta alcanzar al menos el 10% del capital social",
        "10% sin lÃ­mite",
        "15% de las ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 394 C. Comercio: 5% de utilidades netas anuales a Reserva Legal hasta que alcance 10% del capital suscrito."
    },
    {
      id: "av-cont-u1-q12",
      pregunta: "Â¿CuÃ¡l es el plazo de prescripciÃ³n para que la DGI pueda fiscalizar y exigir el pago de diferencias de IR en Nicaragua (Art. 97 Ley 822)?",
      opciones: [
        "2 aÃ±os",
        "4 aÃ±os",
        "5 aÃ±os",
        "10 aÃ±os"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 97 de la Ley 822 establece un plazo de prescripciÃ³n de 4 aÃ±os para que la AdministraciÃ³n Tributaria determine obligaciones tributarias, contados desde la presentaciÃ³n de la declaraciÃ³n."
    }
  ]
};

