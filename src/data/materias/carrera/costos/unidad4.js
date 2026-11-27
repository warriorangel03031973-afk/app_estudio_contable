export const unidad4 = {
  id: "carr-cost-u4",
  numero: 4,
  titulo: "Costeo Directo vs. Absorbente y Analisis Costo-Volumen-Utilidad (CVU)",
  subtitulo: "Enfoques de valuacion de inventarios, margen de contribucion, punto de equilibrio en unidades y Cordobas, margen de seguridad y mezcla de ventas",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Introduccion: dos enfoques de valuacion de inventarios\nEl costo de un producto puede valorarse bajo dos aproximaciones estructuralmente diferentes: el Costeo Absorbente (Tradicional o Completo) y el Costeo Directo (Variable o Directo). Ambos asignan al producto la Materia Prima Directa (MPD), la Mano de Obra Directa (MOD) y la parte variable de los Costos Indirectos de Fabricacion (CIF Variables), pero divergen en el tratamiento de los CIF Fijos (depreciacion de maquinaria, alquiler de planta, supervision fija, seguros industriales), que son costos de capacidad instalada que no varían con el volumen de produccion dentro del rango relevante.\n\nBajo el Costeo Absorbente, los CIF Fijos se consideran un costo del producto: se imputan a las unidades producidas, capitalizan en el inventario de productos terminados y se reconocen como Costo de Ventas solo cuando las unidades se venden. Bajo el Costeo Directo, los CIF Fijos son un gasto del periodo: se cargan integralmente al estado de resultados del mes en que se incurren, independientemente de cuántas unidades se produzcan o vendan, y nunca forman parte del valor del inventario.\n\nEsta diferencia estructural genera utilidades diferentes cuando existencias iniciales y finales difieren, lo que hace necesaria la reconciliacion de utilidades entre ambos metodos."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento normativo en Nicaragua: Absorbente obligatorio, Directo para decisiones internas",
      texto: "• NIIF para PYMES Seccion 13 (Inventarios): exige que el costo de los inventarios incluya todos los costos de compra, costos de conversion y otros costos incurridos para llevar los inventarios a su ubicacion y condicion actuales. Los costos indirectos de fabricacion fijos se asignan sistematicamente al costo de produccion y, por tanto, son inventariables; el metodo del costo directo (variable) no es admisible para la valoracion de inventarios en estados financieros de proposito general.\n• Ley No. 822 (Ley de Concertacion Tributaria) y su Reglamento: la base imponible del Impuesto sobre la Renta (30 %) se determina con base en la contabilidad bajo el principio de devengo y con la valoracion de inventarios conforme a la normativa comercial y contable aplicable, esto es, Costeo Absorbente.\n• El Costeo Directo es una herramienta exclusiva de contabilidad gerencial para la toma de decisiones internas (precios, aceptacion de pedidos especiales, make-or-buy, analisis de rentabilidad por producto), pero nunca sustituye al absorbente para fines financieros ni fiscales en Nicaragua.\n\nCitas: NIIF-SEC13, LCT-ART45, LCT-ART107",
      citas: ["NIIF-SEC13", "LCT-ART45", "LCT-ART107"]
    },
    {
      tipo: "parrafo",
      texto: "2. Reconciliacion matematica de utilidades entre Absorbente y Directo\nCuando la produccion y las ventas difieren, la utilidad bajo absorcion varia porque una parte de los CIF Fijos queda diferida en el inventario final (o se libera del inventario inicial). La diferencia de utilidades se cuantifica exactamente con:\n\nDiferencia de Utilidades = Variacion en Inventario en Unidades x Tasa CIF Fija Unitaria\n\nDonde la Variacion en Inventario en Unidades = Unidades Producidas - Unidades Vendidas y la Tasa CIF Fija Unitaria = CIF Fijos Totales del Periodo / Unidades Producidas.\n\nRegla de signos: si la produccion excede a las ventas (inventario aumenta), el absorbente difiere una porcion de los CIF Fijos en inventario y reporta una utilidad MAYOR que el directo; si las ventas exceden a la produccion (inventario disminuye), el absorbente libera CIF Fijos diferidos en periodos anteriores y reporta una utilidad MENOR que el directo. Si produccion = ventas, ambas utilidades coinciden."
    },
    {
      tipo: "parrafo",
      texto: "3. Analisis Costo-Volumen-Utilidad (CVU): Margen de Contribucion\nEl CVU estudia la interrelacion entre costos, volumen de actividad y utilidad. Su concepto central es el Margen de Contribucion (MC), es decir, la porcion del ingreso por ventas que queda disponible para cubrir los Costos Fijos Totales (CF) y, una vez cubiertos, generar utilidad.\n\nMC Unitario (MCu) = Precio de Venta Unitario (P) - Costo Variable Unitario (CVu)\nRazon de Margen de Contribucion (RMC) = MCu / P = (P - CVu) / P\n\nEl MC en Cordobas de un lote se expresa como: MC Total = MCu x Unidades Vendidas = Ventas Totales - Costos Variables Totales. La Utilidad Operativa antes de impuestos se determina como: Utilidad = MC Total - CF."
    },
    {
      tipo: "parrafo",
      texto: "4. Punto de Equilibrio (PE): en unidades y en Cordobas\nEl Punto de Equilibrio es el nivel de actividad en el que los ingresos totales igualan a los costos totales y la utilidad operativa es cero.\n\nPE en Unidades = CF / MCu\nPE en Cordobas = CF / RMC = CF x P / MCu\n\nEn el PE, las ventas totales cubren exactamente los costos variables y los costos fijos. Cualquier unidad vendida por encima del PE incrementa la utilidad en un monto igual al MCu, y cualquier venta por debajo del PE genera una perdida equivalente."
    },
    {
      tipo: "parrafo",
      texto: "5. Planeacion de Utilidades: unidades requeridas para una Utilidad Deseada\nPara planificar una utilidad objetivo, las unidades requeridas se obtienen sumando los Costos Fijos Totales y la utilidad deseada, y dividiendo entre el MC Unitario.\n\nAntes de impuestos: Unidades = (CF + Utilidad Operativa Deseada) / MCu\nDespues de impuestos en Nicaragua (ISR 30 %): Unidades = (CF + Utilidad Neta Deseada / (1 - 0.30)) / MCu = (CF + Utilidad Neta Deseada / 0.70) / MCu\n\nLa division entre 0.70 convierte la utilidad neta despues de impuestos en la utilidad bruta (antes de impuestos) que la empresa debe generar para que, tras pagar el 30 % a la DGI, quede la utilidad neta planificada."
    },
    {
      tipo: "parrafo",
      texto: "6. Margen de Seguridad\nEl Margen de Seguridad mide cuanto pueden caer las ventas reales o esperadas por debajo del nivel actual antes de que la empresa entre en perdidas (llegue al PE).\n\nMargen de Seguridad en Unidades = Ventas Reales (unidades) - PE en Unidades\nMargen de Seguridad en Cordobas = Ventas Reales (C$) - PE en Cordobas\nMargen de Seguridad (porcentaje) = (Margen de Seguridad en Unidades / Ventas Reales en Unidades) x 100 = (Margen de Seguridad en Cordobas / Ventas Reales en Cordobas) x 100\n\nUn margen de seguridad amplio indica baja vulnerabilidad a caídas de demanda; uno estrecho senala operacion cerca del punto critico y bajo colchon de ganancias."
    },
    {
      tipo: "parrafo",
      texto: "7. Punto de Equilibrio Multiproducto: Margen de Contribucion Ponderado por Mezcla de Ventas\nCuando la empresa vende varios productos, no existe un PE unico por producto; se construye una canasta o paquete de ventas representativo de la mezcla de ventas (por ejemplo, 2 unidades de A por cada 1 de B).\n\nMC Ponderado = suma (MCu del producto i x proporcion de ventas del producto i)\nPE en Unidades del Paquete = CF / MC Ponderado\nUnidades de cada producto = PE del Paquete x proporcion de la mezcla de ese producto\nPE en Cordobas = CF / RMC Ponderado, donde el RMC Ponderado se calcula sobre los ingresos totales de la canasta.\n\nLa mezcla de ventas debe mantenerse constante para que el PE multiproducto sea valido; cualquier cambio en la proporcion de venta de los productos altera el MC ponderado y, por tanto, el punto de equilibrio."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Aplicacion practica del CVU en Cordobas",
      texto: "Siempre expresa P, CVu, MCu y CF en Cordobas (C$) y valida que el precio de venta cubra el costo variable unitario (P > CVu); si P <= CVu, cada unidad vendida aumenta la perdida y no existe punto de equilibrio financiero. Usa el CVU para decidir precios de venta, evaluar pedidos especiales, determinar niveles de producción mínimos y medir el impacto de cambios en costos fijos o variables sobre la utilidad operativa.",
      citas: []
    },
    {
      tipo: "diagrama",
      componenteTipo: "grafica-cvu"
    }
  ],
  ejemplos: [
    {
      titulo: "Cas 1: Estado de Resultados Absorbente vs Directo con conciliacion de inventarios",
      enunciado: "Fabrica Plasticos del Norte S.A. produce un solo producto con los siguientes datos mensuales en Cordobas: Precio de venta unitario P = C$ 150; Costo variable unitario CVu = C$ 90 (MPD C$ 50, MOD C$ 25, CIF variable C$ 15); CIF fijos totales del mes = C$ 60,000. Unidades producidas = 2,000; unidades vendidas = 1,500; inventario inicial = 0. Elaborar el Estado de Resultados bajo ambos metodos y reconciliar la diferencia de utilidades.",
      explicacion: "Tasa CIF fija unitaria = C$ 60,000 / 2,000 = C$ 30 por unidad.\nCosto de producto Absorbente = CVu C$ 90 + CIF fija unitaria C$ 30 = C$ 120.\n\nEstado de Resultados Absorbente:\nVentas: 1,500 x C$ 150 = C$ 225,000\nCosto de Ventas: 1,500 x C$ 120 = C$ 180,000\nUtilidad Bruta: C$ 45,000\nGastos del periodo (administracion y ventas): C$ 0\nUtilidad Operativa Absorbente: C$ 45,000\nInventario final: 500 unidades x C$ 120 = C$ 60,000 (activo).\n\nEstado de Resultados Directo:\nVentas: C$ 225,000\nCosto Variable de Ventas: 1,500 x C$ 90 = C$ 135,000\nMargen de Contribucion: C$ 90,000\nCIF Fijos gasto del periodo: C$ 60,000\nUtilidad Operativa Directo: C$ 30,000\nInventario final: C$ 0 (los CIF fijos se expensan).\n\nConciliacion: Diferencia = C$ 45,000 - C$ 30,000 = C$ 15,000.\nVerificacion: (Produccion 2,000 - Ventas 1,500) x Tasa CIF fija unitaria C$ 30 = 500 x C$ 30 = C$ 15,000. Como la produccion excede a las ventas, el inventario aumento y el absorbente reporta una utilidad mayor en C$ 15,000, exactamente el CIF fijo diferido en inventario final.",
      cuadro: {
        columnas: ["Concepto", "Absorbente (C$)", "Directo (C$)"],
        filas: [
          ["Ventas (1,500 x C$ 150)", "225,000", "225,000"],
          ["Costo de ventas / costo variable ventas", "180,000", "135,000"],
          ["Margen de contribucion", "—", "90,000"],
          ["CIF fijos gasto del periodo", "—", "60,000"],
          ["Utilidad operativa", "45,000", "30,000"],
          ["Inventario final (500 un.)", "60,000", "0"],
          ["Diferencia de utilidades", "15,000", "—"]
        ]
      },
      asiento: [
        { cuenta: "13111 - Inventario de Productos Terminados (CIF fijos diferidos)", debe: 60000, haber: 0 },
        { cuenta: "63911 - CIF Fijos de Fabricacion (aplicacion a inventario)", debe: 0, haber: 60000 },
        { cuenta: "63911 - CIF Fijos de Fabricacion (gasto del periodo directo)", debe: 60000, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales / Proveedores", debe: 0, haber: 60000 }
      ],
      reconciliacion: "Diferencia de Utilidades = (2,000 - 1,500) x C$ 30 = C$ 15,000 a favor del Absorbente."
    },
    {
      titulo: "Caso 2: Punto de Equilibrio en unidades y Cordobas y Margen de Seguridad",
      enunciado: "Distribuidora Pacifico S.A. vende un producto a P = C$ 200 por unidad, con costo variable unitario CVu = C$ 120 y costos fijos totales mensuales CF = C$ 80,000. Las ventas reales esperadas del mes son 1,400 unidades. Calcular: MC unitario, razon de margen de contribucion, PE en unidades, PE en Cordobas, y el margen de seguridad en unidades, Cordobas y porcentaje.",
      explicacion: "MC Unitario MCu = P - CVu = C$ 200 - C$ 120 = C$ 80 por unidad.\nRazon de Margen de Contribucion RMC = MCu / P = C$ 80 / C$ 200 = 0.40 = 40 %.\nPE en Unidades = CF / MCu = C$ 80,000 / C$ 80 = 1,000 unidades.\nPE en Cordobas = CF / RMC = C$ 80,000 / 0.40 = C$ 200,000 (equivalente a 1,000 x C$ 200).\n\nMargen de Seguridad:\nVentas reales = 1,400 unidades x C$ 200 = C$ 280,000.\nMS en Unidades = 1,400 - 1,000 = 400 unidades.\nMS en Cordobas = C$ 280,000 - C$ 200,000 = C$ 80,000.\nMS porcentaje = (400 / 1,400) x 100 = 28.57 % (o C$ 80,000 / C$ 280,000 x 100 = 28.57 %).\nInterpretacion: las ventas pueden caer 400 unidades (C$ 80,000, 28.57 %) antes de llegar al punto de equilibrio y comenzar a generar perdidas.",
      cuadro: {
        columnas: ["Indicador", "Valor"],
        filas: [
          ["Precio de venta unitario (P)", "C$ 200"],
          ["Costo variable unitario (CVu)", "C$ 120"],
          ["Margen de contribucion unitario (MCu)", "C$ 80"],
          ["Razon de margen de contribucion (RMC)", "40 %"],
          ["Costos fijos totales (CF)", "C$ 80,000"],
          ["PE en unidades", "1,000 unidades"],
          ["PE en Cordobas", "C$ 200,000"],
          ["Ventas reales esperadas", "1,400 unidades / C$ 280,000"],
          ["Margen de seguridad unidades", "400 unidades"],
          ["Margen de seguridad Cordobas", "C$ 80,000"],
          ["Margen de seguridad porcentaje", "28.57 %"]
        ]
      },
      asiento: []
    },
    {
      titulo: "Caso 3: Ventas necesarias para utilidad neta despues del 30% de IR en Nicaragua",
      enunciado: "Construcciones San Juan S.A. tiene costos fijos totales mensuales CF = C$ 100,000, precio de venta unitario P = C$ 250 y costo variable unitario CVu = C$ 170. La gerencia desea obtener una utilidad neta despues de impuestos de C$ 70,000. El Impuesto sobre la Renta en Nicaragua es del 30 %. Calcular las unidades requeridas para alcanzar dicha utilidad neta.",
      explicacion: "MC Unitario MCu = P - CVu = C$ 250 - C$ 170 = C$ 80 por unidad.\nUtilidad operativa (antes de impuestos) requerida = Utilidad neta deseada / (1 - 0.30) = C$ 70,000 / 0.70 = C$ 100,000.\nUnidades requeridas = (CF + Utilidad antes de impuestos) / MCu = (C$ 100,000 + C$ 100,000) / C$ 80 = C$ 200,000 / C$ 80 = 2,500 unidades.\n\nVerificacion:\nVentas = 2,500 x C$ 250 = C$ 625,000\nCostos variables = 2,500 x C$ 170 = C$ 425,000\nMargen de contribucion = C$ 200,000\nMenos costos fijos = C$ 100,000\nUtilidad antes de impuestos = C$ 100,000\nISR 30 % = C$ 30,000\nUtilidad neta despues de impuestos = C$ 70,000 (objetivo alcanzado).\nSi se usara incorrectamente la utilidad neta sin ajustar por impuestos: (C$ 100,000 + C$ 70,000) / C$ 80 = 2,125 unidades, lo cual genera solo C$ 59,500 de utilidad neta, por lo que el ajuste por (1 - 0.30) es indispensable.",
      cuadro: {
        columnas: ["Concepto", "Monto (C$)"],
        filas: [
          ["Precio de venta unitario (P)", "250"],
          ["Costo variable unitario (CVu)", "170"],
          ["Margen de contribucion unitario (MCu)", "80"],
          ["Costos fijos totales (CF)", "100,000"],
          ["Utilidad neta deseada despues de IR", "70,000"],
          ["Utilidad requerida antes de IR (70,000 / 0.70)", "100,000"],
          ["Total a cubrir (CF + Utilidad antes de IR)", "200,000"],
          ["Unidades requeridas (200,000 / 80)", "2,500"],
          ["Ventas totales (2,500 x 250)", "625,000"],
          ["Utilidad neta despues de IR 30%", "70,000"]
        ]
      },
      asiento: []
    },
    {
      titulo: "Caso 4: Analisis de sensibilidad ante cambios en precio, costo variable y costo fijo",
      enunciado: "Agroinsumos del Sur S.A. opera en la siguiente situacion base: P = C$ 300, CVu = C$ 180, CF = C$ 120,000, volumen de ventas = 1,500 unidades. Calcular la utilidad base y el efecto de tres escenarios de sensibilidad: (A) precio de venta baja 10 %, (B) costo variable aumenta 15 %, (C) costos fijos aumentan 20 %. Comparar el PE y la utilidad en cada escenario.",
      explicacion: "Caso base: MCu = C$ 300 - C$ 180 = C$ 120. RMC = 120 / 300 = 40 %. PE unidades = 120,000 / 120 = 1,000. Utilidad = (C$ 120 x 1,500) - C$ 120,000 = C$ 180,000 - C$ 120,000 = C$ 60,000.\n\nEscenario A (precio -10 %): P = C$ 270. MCu = C$ 270 - C$ 180 = C$ 90. PE unidades = 120,000 / 90 = 1,333.33 (1,334). Utilidad a 1,500 = (C$ 90 x 1,500) - C$ 120,000 = C$ 135,000 - C$ 120,000 = C$ 15,000. Caida de utilidad: C$ 45,000.\nEscenario B (CVu +15 %): CVu = C$ 180 x 1.15 = C$ 207. MCu = C$ 300 - C$ 207 = C$ 93. PE unidades = 120,000 / 93 = 1,290.32 (1,291). Utilidad a 1,500 = (C$ 93 x 1,500) - C$ 120,000 = C$ 139,500 - C$ 120,000 = C$ 19,500. Caida de utilidad: C$ 40,500.\nEscenario C (CF +20 %): CF = C$ 120,000 x 1.20 = C$ 144,000. MCu = C$ 120 (sin cambio). PE unidades = 144,000 / 120 = 1,200. Utilidad a 1,500 = C$ 180,000 - C$ 144,000 = C$ 36,000. Caida de utilidad: C$ 24,000.\nConclusión: la reducción de precio es el escenario mas dañino porque baja el MC unitario y sube el PE significativamente, seguida del aumento del costo variable.",
      cuadro: {
        columnas: ["Escenario", "P (C$)", "CVu (C$)", "MCu (C$)", "CF (C$)", "PE unidades", "Utilidad a 1,500 (C$)", "Caida vs base (C$)"],
        filas: [
          ["Base", "300", "180", "120", "120,000", "1,000", "60,000", "—"],
          ["A: Precio -10%", "270", "180", "90", "120,000", "1,334", "15,000", "45,000"],
          ["B: CVu +15%", "300", "207", "93", "120,000", "1,291", "19,500", "40,500"],
          ["C: CF +20%", "300", "180", "120", "144,000", "1,200", "36,000", "24,000"]
        ]
      },
      asiento: []
    },
    {
      titulo: "Caso 5: Punto de Equilibrio Multiproducto para 3 lineas de productos",
      enunciado: "Ferreteria Centroamericana S.A. vende tres lineas de productos con la siguiente informacion mensual en Cordobas: Producto A: P = C$ 100, CVu = C$ 60, mezcla de ventas 50 %. Producto B: P = C$ 150, CVu = C$ 100, mezcla 30 %. Producto C: P = C$ 200, CVu = C$ 140, mezcla 20 %. Costos fijos totales CF = C$ 90,000. Calcular el PE multiproducto en unidades del paquete, unidades de cada producto y PE en Cordobas.",
      explicacion: "MC unitario por producto: A = C$ 100 - C$ 60 = C$ 40; B = C$ 150 - C$ 100 = C$ 50; C = C$ 200 - C$ 140 = C$ 60.\nMC Ponderado = (C$ 40 x 0.50) + (C$ 50 x 0.30) + (C$ 60 x 0.20) = C$ 20 + C$ 15 + C$ 12 = C$ 47 por unidad de paquete.\nIngresos ponderados del paquete = (C$ 100 x 0.50) + (C$ 150 x 0.30) + (C$ 200 x 0.20) = C$ 50 + C$ 45 + C$ 40 = C$ 135.\nRazon de Margen de Contribucion Ponderada = C$ 47 / C$ 135 = 0.3481 = 34.81 %.\nPE en unidades del paquete = CF / MC Ponderado = C$ 90,000 / C$ 47 = 1,914.89 ≈ 1,915 paquetes.\nUnidades de cada producto:\nA: 1,915 x 0.50 = 957.5 ≈ 958 unidades\nB: 1,915 x 0.30 = 574.5 ≈ 575 unidades\nC: 1,915 x 0.20 = 383 unidades\nPE en Cordobas = CF / RMC Ponderado = C$ 90,000 / 0.3481 = C$ 258,511 (aprox).\nVerificacion de ingresos: (958 x C$ 100) + (575 x C$ 150) + (383 x C$ 200) = C$ 95,800 + C$ 86,250 + C$ 76,600 = C$ 258,650 (aprox. PE en Cordobas, diferencia por redondeo).\nCondicion: la mezcla de ventas (50:30:20) debe mantenerse constante; si cambia proporcion, el MC ponderado y el PE se alteran.",
      cuadro: {
        columnas: ["Producto", "P (C$)", "CVu (C$)", "MCu (C$)", "Mezcla", "Unidades PE"],
        filas: [
          ["A", "100", "60", "40", "50 %", "958"],
          ["B", "150", "100", "50", "30 %", "575"],
          ["C", "200", "140", "60", "20 %", "383"],
          ["Paquete ponderado", "—", "—", "47", "100 %", "1,915"]
        ]
      },
      asiento: [],
      resumen: "PE en Cordobas aproximado: C$ 258,511. Mantener la mezcla de ventas es indispensable para la validez del PE multiproducto."
    }
  ],
  evaluacion: [
    {
      id: "carr-cost-u4-q1",
      pregunta: "Bajo el Costeo Absorbente, los CIF Fijos se tratan como:",
      opciones: [
        "Un gasto del periodo que nunca se inventaria",
        "Un costo del producto inventariable que se capitaliza en inventario",
        "Un costo que se ignora en la valoracion de inventarios",
        "Solo un costo administrativo"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el Costeo Absorbente los CIF fijos se imputan a las unidades producidas, se capitalizan en inventario de productos terminados y se reconocen como costo de ventas al venderse, conforme a NIIF para PYMES Seccion 13."
    },
    {
      id: "carr-cost-u4-q2",
      pregunta: "Bajo el Costeo Directo, los CIF Fijos se reconocen como:",
      opciones: [
        "Costo de producto en el inventario final",
        "Gasto del periodo en el estado de resultados del mes en que se incurren",
        "Un activo diferido a largo plazo",
        "Un ingreso diferido"
      ],
      respuestaCorrecta: 1,
      explicacion: "En el Costeo Directo los CIF fijos son gasto del periodo y nunca forman parte del valor del inventario; se usan solo para decisiones gerenciales internas."
    },
    {
      id: "carr-cost-u4-q3",
      pregunta: "Si Produccion = Ventas, la utilidad bajo Costeo Absorbente y bajo Costeo Directo:",
      opciones: [
        "Es mayor en Absorbente",
        "Es mayor en Directo",
        "Es identical en ambos metodos",
        "No se puede determinar"
      ],
      respuestaCorrecta: 2,
      explicacion: "Cuando produccion es igual a ventas, la variacion en inventario es cero, por lo que no hay CIF fijos diferidos ni liberados y ambas utilidades coinciden."
    },
    {
      id: "carr-cost-u4-q4",
      pregunta: "La formula de la diferencia de utilidades entre Absorbente y Directo es:",
      opciones: [
        "Ventas x Precio - Costos Fijos",
        "Variacion en Inventario en Unidades x Tasa CIF Fija Unitaria",
        "MC Total - Utilidad Deseada",
        "CF / Razon de Margen de Contribucion"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencia de Utilidades = (Unidades Producidas - Unidades Vendidas) x (CIF Fijos Totales / Unidades Producidas)."
    },
    {
      id: "carr-cost-u4-q5",
      pregunta: "El Margen de Contribucion Unitario (MCu) se calcula como:",
      opciones: [
        "P + CVu",
        "P - CVu",
        "CF / Unidades",
        "CVu / P"
      ],
      respuestaCorrecta: 1,
      explicacion: "MCu = Precio de Venta Unitario (P) menos Costo Variable Unitario (CVu). Es lo que queda de cada unidad para cubrir costos fijos y generar utilidad."
    },
    {
      id: "carr-cost-u4-q6",
      pregunta: "El Punto de Equilibrio en unidades se calcula como:",
      opciones: [
        "MCu / CF",
        "CF / MCu",
        "P / CVu",
        "Ventas - Costos Variables"
      ],
      respuestaCorrecta: 1,
      explicacion: "PE en Unidades = Costos Fijos Totales / Margen de Contribucion Unitario. Es el volumen en el que utilidad operativa es cero."
    },
    {
      id: "carr-cost-u4-q7",
      pregunta: "El Punto de Equilibrio en Cordobas se calcula como:",
      opciones: [
        "CF / MCu",
        "CF / Razon de Margen de Contribucion",
        "MCu x Unidades",
        "Ventas x CVu"
      ],
      respuestaCorrecta: 1,
      explicacion: "PE en Cordobas = CF / RMC = CF x P / MCu. Expresa el nivel de ventas en moneda necesaria para cubrir todos los costos."
    },
    {
      id: "carr-cost-u4-q8",
      pregunta: "Para planificar una utilidad neta despues del 30% de IR en Nicaragua, las unidades requeridas son:",
      opciones: [
        "(CF + Utilidad Neta Deseada) / MCu",
        "(CF + Utilidad Neta Deseada / (1 - 0.30)) / MCu",
        "Utilidad Neta Deseada / MCu",
        "CF / (MCu x 0.30)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Se debe convertir la utilidad neta deseada en utilidad antes de impuestos dividiendo entre 0.70: Unidades = (CF + Utilidad Neta / 0.70) / MCu."
    },
    {
      id: "carr-cost-u4-q9",
      pregunta: "El Margen de Seguridad en porcentaje se calcula como:",
      opciones: [
        "PE en unidades / Ventas reales en unidades",
        "(Ventas reales - PE) / Ventas reales x 100",
        "CF / MC Total",
        "MCu / P x 100"
      ],
      respuestaCorrecta: 1,
      explicacion: "MS % = (Ventas Reales - PE) / Ventas Reales x 100, ya sea en unidades o en Cordobas. Mide el colchon antes de entrar en perdidas."
    },
    {
      id: "carr-cost-u4-q10",
      pregunta: "En el PE multiproducto, el Margen de Contribucion Ponderado se calcula:",
      opciones: [
        "Sumando los MCu de todos los productos sin ponderar",
        "Suma de (MCu del producto i x proporcion de ventas del producto i)",
        "Promedio simple de los precios de venta",
        "CF dividido entre el numero de productos"
      ],
      respuestaCorrecta: 1,
      explicacion: "MC Ponderado = suma (MCu i x proporcion de ventas i). Se usa para construir un paquete de ventas representativo de la mezcla constante."
    },
    {
      id: "carr-cost-u4-q11",
      pregunta: "Para fines financieros y fiscales en Nicaragua (NIIF para PYMES Seccion 13 y Ley 822), el metodo obligatorio de valuacion de inventarios es:",
      opciones: [
        "Costeo Directo (Variable)",
        "Costeo Absorbente (Tradicional)",
        "Costo estandar",
        "Costo promedio ponderado solo"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Costeo Absorbente es obligatorio para estados financieros y la base imponible del ISR (30 %) bajo Ley 822. El Directo es solo para decisiones gerenciales internas."
    },
    {
      id: "carr-cost-u4-q12",
      pregunta: "Si el precio de venta es menor o igual al costo variable unitario (P <= CVu):",
      opciones: [
        "Existe un punto de equilibrio factible",
        "Cada unidad vendida aumenta la perdida y no hay PE financiero",
        "La utilidad siempre es positiva",
        "Solo se reducen los costos fijos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si P <= CVu, el MC unitario es cero o negativo, por lo que cada unidad vendida cubre cero o aumenta la perdida; nunca se cubren los costos fijos y no existe punto de equilibrio."
    }
  ]
};
