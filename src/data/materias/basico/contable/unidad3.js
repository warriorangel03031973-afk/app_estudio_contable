// src/data/materias/basico/contable/unidad3.js
// Nivel Básico - Unidad 3: Inventarios, Sistemas de Registro, Métodos de Valuación y VNR en Nicaragua

export const unidad3 = {
  id: "bas-cont-u3",
  numero: 3,
  titulo: "Inventarios: Control, Valuación y Deterioro bajo NIIF para PYMES",
  subtitulo: "Capital de trabajo, clasificación logística y funcional, sistemas perpetuo y periódico, Kardex (Promedio Ponderado y PEPS) y Valor Neto Realizable (Sección 13)",
  tiempoLectura: "32 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto de Inventarios y su Importancia en el Capital de Trabajo y el Ciclo Operativo:\nDe acuerdo con la Sección 13 de las NIIF para PYMES (párrafo 13.1), los inventarios son activos:\n(a) Poseídos para ser vendidos en el curso normal de la operación;\n(b) En proceso de producción con vistas a esa venta; o\n(c) En forma de materiales o suministros que se consumirán en el proceso de producción o en la prestación de servicios.\n\nEn la gestión financiera, el inventario constituye uno de los componentes medulares del Capital de Trabajo (inversión en activos a corto plazo junto con efectivo, cuentas por cobrar e inversiones temporales). Mantiene una relación directa e interdependiente con las compras, las cuentas por pagar a proveedores, la facturación de ventas y la cobranza a clientes. Un control contable y físico riguroso permite conocer las fluctuaciones de existencias, prevenir mermas, robos, obsolescencia y costos excesivos de almacenaje, evitando tanto el desabastecimiento como la inmovilización innecesaria de liquidez."
    },
    {
      tipo: "parrafo",
      texto: "2. Clasificación Integral de los Inventarios:\nEn la doctrina contable y logística universitaria, los inventarios se clasifican desde cuatro perspectivas complementarias:\n\nA) Según su Ubicación:\n• Inventarios Físicos: Todos los bienes materiales y tangibles almacenados en bodegas, tiendas o centros de distribución (mercaderías, insumos, bienes para alquiler o venta).\n• Inventarios Intangibles (en sentido amplio de inventario patrimonial): Registros no físicos administrados en el área financiera y administrativa, tales como derechos de cobro, saldos bancarios, licencias de software, derechos de autor y marcas (aclarando que bajo NIIF Sección 13, la partida contable de 'Inventarios' agrupa únicamente bienes tangibles o costos de servicios en ejecución).\n\nB) Según su Tipo de Producto (Empresas Comerciales e Industriales):\n• Materias Primas: Insumos básicos adquiridos que aún no han sido procesados ni transformados en la línea de producción.\n• Productos en Proceso de Fabricación: Bienes parcialmente elaborados a la fecha de cierre que acumulan costos de materia prima, mano de obra directa y costos indirectos de fabricación (CIF).\n• Productos Terminados: Artículos completamente fabricados o adquiridos de proveedores listos para su comercialización inmediata.\n• Suministros de Fábrica: Materiales auxiliares indispensables para la producción que no se cuantifican unitariamente con exactitud en el producto final (pinturas, lubricantes, lijas, empaques menores).\n\nC) Según su Función Operativa:\n• De Seguridad o Reserva: Existencias mantenidas en almacén como colchón preventivo ante escasez de materia prima, alzas imprevistas de precios o picos inesperados de demanda.\n• De Desacoplamiento: Existencias intermedias situadas entre dos etapas productivas no sincronizadas para evitar detenciones en la línea.\n• En Tránsito: Mercancías ya adquiridas y despachadas por el proveedor (bajo términos FOB/CIF convenidos) que aún se encuentran viajando hacia la bodega de la empresa.\n• De Ciclo: Compras o lotes de producción mayores a la necesidad inmediata para aprovechar descuentos por volumen en bienes no perecederos.\n• Estacional: Acumulación planificada de existencias durante temporadas de baja demanda para cubrir picos previsibles (ej. temporada navideña o inicio del verano en Nicaragua).\n\nD) Según la Logística de Abastecimiento:\n• En Ductos: Inventarios distribuidos simultáneamente a lo largo de múltiples proveedores y canales de suministro para gestionar la cadena logística.\n• Para la Especulación: Bienes o materias primas cotizadas adquiridas ante expectativas de alzas futuras de precios.\n• De Naturaleza Regular o Cíclica: Stock calculado con precisión matemática para cubrir la demanda normal entre pedidos de reabastecimiento.\n• De Existencias Obsoletas, Muertas o Perdidas: Artículos deteriorados, vencidos, dañados o extraviados que deben cuantificarse y darse de baja o castigarse contablemente."
    },
    {
      tipo: "parrafo",
      texto: "3. Principios de Valuación y Medición según NIIF para PYMES (Sección 13):\nLas reglas de valuación aseguran transparencia, comparabilidad y fiabilidad en los estados financieros. Conforme al párrafo 13.4 de NIIF para PYMES, una entidad medirá sus inventarios al importe MENOR entre:\n1) El Costo (de adquisición o de transformación); y\n2) El Valor Neto Realizable (VNR) — denominado en la norma como Precio de Venta Estimado menos los Costos de Terminación y Venta.\n\nIntegración del Costo de Adquisición (párrafo 13.6):\nEl costo de compra comprende:\n• El precio de compra facturado.\n• Los aranceles de importación y otros impuestos NO recuperables ante la DGI/DGA (el IVA Crédito Fiscal acreditable NO forma parte del costo del inventario).\n• Los fletes o transporte marítimo/terrestre, seguros de tránsito, almacenamiento y manejo directamente atribuibles a la adquisición.\n• MENOS: Los descuentos comerciales, rebajas, bonificaciones y descuentos por pronto pago obtenidos del proveedor.\n\nDefinición de Valor Neto Realizable (VNR):\nEs el precio de venta estimado en el curso normal de la operación, menos los costos estimados para terminar su producción y los necesarios para llevar a cabo la venta (comisiones sobre ventas, empaque especial o flete de entrega). Si al cierre del ejercicio el costo en libros supera al VNR (por daño, obsolescencia o caída de precios de mercado), se debe reconocer de inmediato una pérdida por deterioro en el Estado de Resultados, rebajando el inventario mediante una cuenta complementaria de valuación."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Prohibición del Método UEPS en NIIF para PYMES y Normativa Fiscal Nicaragüense",
      texto: "• Prohibición expresa bajo NIIF para PYMES (Sección 13, párrafo 13.18): El método UEPS (Últimas Entradas, Primeras Salidas / LIFO) está TERMINANTEMENTE PROHIBIDO para la preparación de estados financieros, porque distorsiona el valor del inventario final en el Balance General al dejar valuadas las existencias con costos históricos antiguos y alejados de la realidad económica.\n• Métodos autorizados en Nicaragua (CCPN y Reglamento de la Ley 822 - LCT): Para efectos financieros y tributarios ante la DGI, las empresas nicaragüenses deben utilizar exclusivamente: 1) Costo Específico (identificación individual para bienes únicos como vehículos o maquinaria), 2) Promedio Ponderado, o 3) PEPS (Primeras Entradas, Primeras Salidas). El método elegido debe aplicarse uniformemente durante todo el período fiscal.",
      citas: ["NIIF-SEC13", "LCT-REGL"]
    },
    {
      tipo: "parrafo",
      texto: "4. Sistemas de Registro Contable vs. Métodos de Valuación:\nEs fundamental distinguir el sistema con que se registran los movimientos del método matemático con que se asigna el costo:\n\nA) Sistemas de Registro de Inventarios:\n• Sistema de Inventario Perpetuo (Permanente): Mantiene un registro continuo e inmediato de cada entrada y salida de mercadería mediante tarjetas auxiliares Kardex. Cada vez que se realiza una venta, se registran simultáneamente dos asientos: uno por el ingreso de la venta (Clientes/Bancos vs. Ventas e IVA Débito) y otro por el costo de la mercadería vendida (Costo de Ventas vs. Inventarios). Permite conocer en cualquier instante el saldo exacto de existencias y el costo de ventas sin esperar al cierre.\n• Sistema de Inventario Periódico (Analítico): No registra salidas en la cuenta Inventarios durante el año. Las adquisiciones se acumulan en cuentas temporales ('Compras', 'Fletes sobre Compras', 'Devoluciones sobre Compras') y solo al final del período, mediante conteo físico, se determina el inventario final y se calcula el Costo de Ventas por diferencia (Inventario Inicial + Compras Netas - Inventario Final).\n\nB) Métodos de Valuación Permitidos:\n• Costo Específico: Asigna el costo exacto de cada unidad individual (ideal para concesionarias de vehículos, joyerías o inmuebles).\n• Promedio Ponderado: Recalcula el costo unitario promedio cada vez que ingresa una nueva compra dividiendo el Costo Total Acumulado entre las Unidades Totales Disponibles. Suaviza las fluctuaciones de precios.\n• PEPS (Primeras Entradas, Primeras Salidas / FIFO): Asume que los primeros lotes adquiridos son los primeros en venderse; en consecuencia, el inventario final queda valuado a los costos de compra más recientes y el costo de ventas refleja los costos más antiguos."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Comprobación Matemática Infalible de la Tarjeta Kardex",
      texto: "Tanto en Promedio Ponderado como en PEPS, al cerrar la tarjeta Kardex de un producto siempre debe cumplirse la identidad fundamental de costos:\n• Mercadería Disponible para la Venta (Inventario Inicial + Compras Netas) = Costo de Ventas + Inventario Final.\nAdemás, recuerda que los fletes sobre compras y aranceles no recuperables aumentan el costo unitario en el Kardex, mientras que el IVA 15% pagado al proveedor se contabiliza por separado en la cuenta '11711 IVA Crédito Fiscal' y nunca entra al Kardex.",
      citas: ["NIIF-SEC13"]
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Cálculo del Costo de Adquisición con Descuento Comercial, Fletes, Aranceles e IVA 15%",
      enunciado: "Una distribuidora en Managua adquiere 100 cajas de repuestos por un precio de lista de C$ 1,000.00 cada una (C$ 100,000.00). El proveedor otorga un descuento comercial del 5% en factura (C$ 5,000.00). Adicionalmente, la empresa paga flete y seguro de traslado por C$ 8,000.00 y derechos arancelarios no recuperables por C$ 7,000.00. El IVA del 15% acreditable sobre la operación gravada suma C$ 16,500.00. Todo se cancela mediante transferencia bancaria desde BAC. Determina el costo unitario de ingreso al Kardex y registra el asiento.",
      explicacion: "Integración del costo de adquisición según Sección 13.6 NIIF PYMES:\n• Precio bruto de compra (100 cajas × C$ 1,000): C$ 100,000.00\n• (-) Descuento comercial del 5%: -C$ 5,000.00 → Subtotal neto compra: C$ 95,000.00\n• (+) Fletes y seguros de traslado: +C$ 8,000.00\n• (+) Aranceles no recuperables: +C$ 7,000.00\n• (=) Costo Total de Adquisición del Inventario: C$ 110,000.00\n• Costo Unitario para el Kardex: C$ 110,000.00 ÷ 100 cajas = C$ 1,100.00 por caja.\n• El IVA Crédito Fiscal (C$ 16,500.00) es un impuesto recuperable y se registra aparte en la cuenta 11711. La salida total de Bancos (C$ 126,500.00) va en el Haber.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías (100 cajas a C$ 1,100.00)", debe: 110000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal Acreditable 15%", debe: 16500.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Transferencia BAC total)", debe: 0, haber: 126500.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventario de Mercaderías",
          debe: ["110,000.00"],
          haber: [],
          saldo: "Deudor: C$ 110,000.00"
        },
        {
          cuenta: "11711 IVA Crédito Fiscal",
          debe: ["16,500.00"],
          haber: [],
          saldo: "Deudor: C$ 16,500.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: [],
          haber: ["126,500.00"],
          saldo: "Acreedor (salida): C$ 126,500.00"
        }
      ]
    },
    {
      titulo: "Caso 2: Kardex y Asientos por el Método de Promedio Ponderado (Sistema Perpetuo)",
      enunciado: "Una comercializadora en Masaya inicia el mes con un Inventario Inicial de 100 unidades a C$ 200.00 c/u (C$ 20,000.00). Durante el mes realiza dos movimientos: (1) Compra al crédito de 150 unidades a C$ 250.00 c/u (C$ 37,500.00) más 15% de IVA (C$ 5,625.00); (2) Venta al contado (depósito en Banpro) de 180 unidades a C$ 350.00 c/u (C$ 63,000.00) más 15% de IVA (C$ 9,450.00). Valúa la salida por Promedio Ponderado y registra ambos movimientos.",
      explicacion: "Cálculo en Tarjeta Kardex (Promedio Ponderado):\n1. Saldo Inicial: 100 u × C$ 200.00 = C$ 20,000.00.\n2. Entrada por Compra: 150 u × C$ 250.00 = C$ 37,500.00.\n   • Nuevo Saldo Disponible: 250 unidades con Costo Total de C$ 57,500.00.\n   • Nuevo Costo Promedio Unitario = C$ 57,500.00 ÷ 250 u = C$ 230.00.\n3. Salida por Venta de 180 unidades:\n   • Costo de Ventas = 180 u × C$ 230.00 = C$ 41,400.00.\n   • Inventario Final = 70 u × C$ 230.00 = C$ 16,100.00.\n   • Comprobación: C$ 41,400.00 + C$ 16,100.00 = C$ 57,500.00.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías (Compra 150 u)", debe: 37500.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 5625.00, haber: 0 },
        { cuenta: "21211 - Proveedores Nacionales (Crédito)", debe: 0, haber: 43125.00 },
        { cuenta: "11131 - Bancos Nacionales (Venta contado 180 u)", debe: 72450.00, haber: 0 },
        { cuenta: "41111 - Ventas de Mercaderías", debe: 0, haber: 63000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar 15%", debe: 0, haber: 9450.00 },
        { cuenta: "51111 - Costo de Ventas (180 u × C$ 230.00)", debe: 41400.00, haber: 0 },
        { cuenta: "11511 - Inventario de Mercaderías (Salida Kardex)", debe: 0, haber: 41400.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventario (Saldo Inicial C$ 20,000)",
          debe: ["20,000.00 (SI)", "37,500.00"],
          haber: ["41,400.00"],
          saldo: "Deudor: C$ 16,100.00"
        },
        {
          cuenta: "51111 Costo de Ventas",
          debe: ["41,400.00"],
          haber: [],
          saldo: "Deudor: C$ 41,400.00"
        },
        {
          cuenta: "41111 Ventas",
          debe: [],
          haber: ["63,000.00"],
          saldo: "Acreedor: C$ 63,000.00"
        }
      ]
    },
    {
      titulo: "Caso 3: Kardex y Asientos por el Método PEPS (Primeras Entradas, Primeras Salidas)",
      enunciado: "Una ferretería en Matagalpa tiene en existencia inicial (Lote 1) 80 unidades a C$ 150.00 c/u (C$ 12,000.00). Compra al contado con cheque BAC (Lote 2) 120 unidades a C$ 180.00 c/u (C$ 21,600.00) más IVA 15% (C$ 3,240.00). Posteriormente vende al crédito 140 unidades a C$ 280.00 c/u (C$ 39,200.00) más IVA 15% (C$ 5,880.00). Calcula el Costo de Ventas e Inventario Final bajo el método PEPS y contabiliza las operaciones.",
      explicacion: "Desglose por capas en Tarjeta Kardex (PEPS):\n• Total disponible: 80 u (C$ 150) + 120 u (C$ 180) = 200 unidades (C$ 33,600.00).\n• Salida de 140 unidades vendidas (agotando primero las más antiguas):\n  1. Del Lote 1 (más antiguo): salen las 80 u × C$ 150.00 = C$ 12,000.00.\n  2. Del Lote 2 (para completar 140 u): salen 60 u × C$ 180.00 = C$ 10,800.00.\n  • Costo de Ventas PEPS = C$ 12,000.00 + C$ 10,800.00 = C$ 22,800.00.\n• Inventario Final PEPS: quedan las 60 unidades más recientes del Lote 2 × C$ 180.00 = C$ 10,800.00.\n• Comprobación: C$ 22,800.00 + C$ 10,800.00 = C$ 33,600.00.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías (Compra Lote 2: 120 u)", debe: 21600.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 3240.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago cheque BAC)", debe: 0, haber: 24840.00 },
        { cuenta: "11311 - Clientes por Cobrar (Venta crédito 140 u)", debe: 45080.00, haber: 0 },
        { cuenta: "41111 - Ventas de Mercaderías", debe: 0, haber: 39200.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar 15%", debe: 0, haber: 5880.00 },
        { cuenta: "51111 - Costo de Ventas PEPS (80×150 + 60×180)", debe: 22800.00, haber: 0 },
        { cuenta: "11511 - Inventario de Mercaderías (Salida Kardex PEPS)", debe: 0, haber: 22800.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventario (Saldo Inicial C$ 12,000)",
          debe: ["12,000.00 (SI)", "21,600.00"],
          haber: ["22,800.00"],
          saldo: "Deudor: C$ 10,800.00"
        },
        {
          cuenta: "51111 Costo de Ventas (PEPS)",
          debe: ["22,800.00"],
          haber: [],
          saldo: "Deudor: C$ 22,800.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: [],
          haber: ["24,840.00"],
          saldo: "Acreedor (salida): C$ 24,840.00"
        }
      ]
    },
    {
      titulo: "Caso 4: Compra de Mercadería en Sistema Perpetuo con IVA 15% y Retenciones 2% IR / 1% IMI",
      enunciado: "Una tienda comercial de Granada compra un lote de mercadería a un proveedor nacional (Régimen General, gran contribuyente) por un subtotal de C$ 50,000.00 más 15% de IVA (C$ 7,500.00), totalizando C$ 57,500.00. Como agente retenedor, la empresa aplica la retención del 2% de IR en la fuente (DGI) y el 1% de Impuesto Municipal sobre Ingresos (IMI Alcaldía), pagando el saldo neto mediante transferencia bancaria desde BAC.",
      explicacion: "Cálculo tributario y contable en Nicaragua:\n• Inventario de Mercaderías (subtotal sin IVA): C$ 50,000.00 (Debe).\n• IVA Crédito Fiscal 15%: C$ 7,500.00 (Debe).\n• Base para retenciones (siempre sobre el subtotal antes de IVA): C$ 50,000.00.\n  - Retención IR en la fuente 2% DGI (Art. 87 LCT): C$ 50,000 × 2% = C$ 1,000.00 (Pasivo en el Haber).\n  - Retención Municipal IMI 1% Alcaldía: C$ 50,000 × 1% = C$ 500.00 (Pasivo en el Haber).\n• Pago neto por transferencia bancaria BAC: C$ 57,500.00 - C$ 1,000.00 - C$ 500.00 = C$ 56,000.00 (disminución de Activo Bancos en el Haber).",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías", debe: 50000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 7500.00, haber: 0 },
        { cuenta: "21531 - Retenciones IR en la Fuente por Pagar DGI (2%)", debe: 0, haber: 1000.00 },
        { cuenta: "21551 - Retención Municipal IMI por Pagar (1%)", debe: 0, haber: 500.00 },
        { cuenta: "11131 - Bancos Nacionales (Transferencia neta BAC)", debe: 0, haber: 56000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventario de Mercaderías",
          debe: ["50,000.00"],
          haber: [],
          saldo: "Deudor: C$ 50,000.00"
        },
        {
          cuenta: "21531 / 21551 Retenciones por Pagar",
          debe: [],
          haber: ["1,000.00 (IR)", "500.00 (IMI)"],
          saldo: "Acreedor: C$ 1,500.00"
        },
        {
          cuenta: "11131 Bancos Nacionales",
          debe: [],
          haber: ["56,000.00"],
          saldo: "Acreedor (salida): C$ 56,000.00"
        }
      ]
    },
    {
      titulo: "Caso 5: Ajuste de Cierre por Deterioro al Valor Neto Realizable (VNR — Sección 13)",
      enunciado: "Al 31 de diciembre, 'Electrodomésticos del Pacífico S.A.' mantiene en inventario 20 televisores de generación anterior registrados al costo unitario de C$ 10,000.00 cada uno (Costo Total en libros: C$ 200,000.00). Debido al lanzamiento de nuevos modelos, el precio estimado de venta cayó a C$ 8,500.00 por unidad y los costos estimados necesarios para venderlos (comisiones de venta y entrega) son de C$ 500.00 por unidad. Determina el VNR y registra el ajuste por deterioro exigido por la Sección 13 de NIIF para PYMES.",
      explicacion: "Prueba de deterioro Costo vs. VNR (párrafos 13.4 y 27.2 NIIF PYMES):\n• Costo en libros: 20 unidades × C$ 10,000.00 = C$ 200,000.00.\n• Valor Neto Realizable (VNR) unitario = Precio de venta estimado (C$ 8,500.00) - Costos estimados de venta (C$ 500.00) = C$ 8,000.00.\n• VNR Total = 20 unidades × C$ 8,000.00 = C$ 160,000.00.\n• Comparación (el menor entre Costo y VNR): El VNR (C$ 160,000.00) es menor que el Costo (C$ 200,000.00).\n• Pérdida por deterioro a reconocer = C$ 200,000.00 - C$ 160,000.00 = C$ 40,000.00.\nSe carga al Costo de Ventas / Pérdida por deterioro (Debe) y se acredita la cuenta complementaria de valuación '11591 Deterioro Acumulado de Inventarios' (Haber) para presentar en el Balance el valor neto realizable de C$ 160,000.00.",
      asiento: [
        { cuenta: "51211 - Pérdida por Deterioro de Inventarios (Costo de Ventas)", debe: 40000.00, haber: 0 },
        { cuenta: "11591 - Deterioro Acumulado de Inventarios [CR]", debe: 0, haber: 40000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventarios (Costo Histórico)",
          debe: ["200,000.00"],
          haber: [],
          saldo: "Deudor Bruto: C$ 200,000.00"
        },
        {
          cuenta: "11591 Deterioro de Inventarios [CR]",
          debe: [],
          haber: ["40,000.00"],
          saldo: "Acreedor [CR]: C$ 40,000.00 (Neto: C$ 160,000.00)"
        },
        {
          cuenta: "51211 Pérdida por Deterioro (Resultados)",
          debe: ["40,000.00"],
          haber: [],
          saldo: "Deudor: C$ 40,000.00"
        }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cont-u3-q1",
      pregunta: "Según la Sección 13 de NIIF para PYMES (párrafo 13.4), ¿cómo deben medirse los inventarios al cierre del período?",
      opciones: [
        "Siempre al precio de venta al público más el 15% de IVA",
        "Al importe menor entre el costo y el precio de venta estimado menos los costos de terminación y venta (Valor Neto Realizable)",
        "Únicamente al valor de reposición futuro aunque sea mayor al costo",
        "Al costo histórico sin considerar obsolescencia ni daños"
      ],
      respuestaCorrecta: 1,
      explicacion: "La regla de oro de la Sección 13 establece que los inventarios se miden al menor entre el costo y el Valor Neto Realizable (VNR) para evitar sobrevalorar activos en el Balance."
    },
    {
      id: "bas-cont-u3-q2",
      pregunta: "¿Cuál de los siguientes conceptos NO debe incluirse dentro del costo de adquisición de los inventarios en el Kardex?",
      opciones: [
        "Los fletes y seguros de transporte hasta la bodega de la empresa",
        "Los aranceles aduaneros de importación no recuperables",
        "El IVA Crédito Fiscal (15%) acreditable ante la DGI",
        "El precio neto de compra después de descuentos comerciales"
      ],
      respuestaCorrecta: 2,
      explicacion: "Conforme al párrafo 13.6 de NIIF para PYMES, solo se incluyen impuestos no recuperables. El IVA acreditable en Nicaragua es recuperable contra el IVA Débito Fiscal y se registra por separado en la cuenta 11711."
    },
    {
      id: "bas-cont-u3-q3",
      pregunta: "Si una empresa compra 50 unidades a C$ 500.00 c/u, recibe un descuento comercial de C$ 2,500.00 y paga flete de C$ 1,500.00, ¿cuál es el costo unitario de ingreso al Kardex?",
      opciones: [
        "C$ 500.00",
        "C$ 480.00",
        "C$ 530.00",
        "C$ 580.00"
      ],
      respuestaCorrecta: 1,
      explicacion: "Costo Total = (50 × 500) - 2,500 + 1,500 = 25,000 - 2,500 + 1,500 = C$ 24,000.00. Dividido entre 50 unidades = C$ 480.00 por unidad."
    },
    {
      id: "bas-cont-u3-q4",
      pregunta: "¿Qué método de valuación de inventarios está expresamente PROHIBIDO por la Sección 13 de las NIIF para PYMES y por la normativa tributaria en Nicaragua?",
      opciones: [
        "PEPS (Primeras Entradas, Primeras Salidas)",
        "Promedio Ponderado",
        "UEPS (Últimas Entradas, Primeras Salidas)",
        "Identificación o Costo Específico"
      ],
      respuestaCorrecta: 2,
      explicacion: "El párrafo 13.18 de NIIF para PYMES prohíbe expresamente el método UEPS (LIFO) porque subvalúa el inventario final en épocas inflacionarias y distorsiona el Balance General."
    },
    {
      id: "bas-cont-u3-q5",
      pregunta: "En la clasificación funcional de los inventarios, ¿qué nombre recibe el stock que se mantiene en bodega como previsión ante escasez, alzas de precio o demanda inesperada?",
      opciones: [
        "Inventario en tránsito",
        "Inventario de seguridad o de reserva",
        "Inventario de desacoplamiento",
        "Inventario de existencias muertas"
      ],
      respuestaCorrecta: 1,
      explicacion: "El inventario de seguridad o reserva actúa como respaldo operativo frente a variaciones imprevistas en la cadena de suministro o en la demanda de los clientes."
    },
    {
      id: "bas-cont-u3-q6",
      pregunta: "En el Sistema de Inventario Perpetuo, ¿qué ocurre contablemente cada vez que se factura una venta de mercadería?",
      opciones: [
        "Solo se registra el ingreso por ventas sin tocar el inventario hasta diciembre",
        "Se registran dos asientos simultáneos: el ingreso de la venta (Clientes/Bancos vs. Ventas e IVA) y la salida del costo (Costo de Ventas vs. Inventarios)",
        "Se debita la cuenta Compras y se acredita Proveedores",
        "Se calcula el inventario final por simple estimación"
      ],
      respuestaCorrecta: 1,
      explicacion: "El sistema perpetuo actualiza continuamente tanto el saldo del inventario como el Costo de Ventas en el instante mismo de cada venta utilizando la tarjeta Kardex."
    },
    {
      id: "bas-cont-u3-q7",
      pregunta: "Una empresa tiene 40 unidades a C$ 100.00 y compra 60 unidades adicionales a C$ 150.00. Si aplica el método de Promedio Ponderado, ¿cuál es el nuevo costo unitario promedio?",
      opciones: [
        "C$ 125.00",
        "C$ 130.00",
        "C$ 140.00",
        "C$ 120.00"
      ],
      respuestaCorrecta: 1,
      explicacion: "Costo total acumulado = (40 × 100) + (60 × 150) = 4,000 + 9,000 = C$ 13,000.00. Unidades totales = 100. Costo promedio = 13,000 ÷ 100 = C$ 130.00."
    },
    {
      id: "bas-cont-u3-q8",
      pregunta: "Cuando una empresa aplica el método PEPS (Primeras Entradas, Primeras Salidas) en un entorno de precios crecientes, ¿cómo queda valuado el Inventario Final?",
      opciones: [
        "A los costos de compra más antiguos del período",
        "A los costos de compra más recientes del período",
        "Siempre a cero al finalizar el mes",
        "Al promedio simple de los últimos diez años"
      ],
      respuestaCorrecta: 1,
      explicacion: "Bajo PEPS, las unidades más antiguas son las primeras en salir al Costo de Ventas; por lo tanto, las existencias finales corresponden a los lotes comprados más recientemente."
    },
    {
      id: "bas-cont-u3-q9",
      pregunta: "Al clasificar los inventarios industriales según su tipo de producto, ¿qué partidas integran el costo del 'Inventario de Productos en Proceso de Fabricación'?",
      opciones: [
        "Únicamente el valor de venta al público",
        "La materia prima incorporada, la mano de obra directa y los costos indirectos de fabricación acumulados a la fecha de cierre",
        "Solo los gastos de publicidad y comisiones de vendedores",
        "Las licencias de software administrativo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los productos en proceso acumulan los tres elementos del costo de producción (materiales, mano de obra y CIF) correspondientes a su grado de avance al cierre."
    },
    {
      id: "bas-cont-u3-q10",
      pregunta: "En el Sistema de Inventario Periódico, ¿cómo se determina el Costo de Ventas al finalizar el ejercicio?",
      opciones: [
        "Consultando el saldo automático de la cuenta 51111 durante todo el año",
        "Mediante la fórmula: Inventario Inicial + Compras Netas - Inventario Final (obtenido por conteo físico)",
        "Sumando el IVA Débito Fiscal y el IVA Crédito Fiscal",
        "Multiplicando las ventas totales por el 30%"
      ],
      respuestaCorrecta: 1,
      explicacion: "Como el sistema periódico no lleva Kardex en línea en la contabilidad general, el costo de ventas se calcula al cierre tras practicar el inventario físico."
    },
    {
      id: "bas-cont-u3-q11",
      pregunta: "Si un producto tiene un costo en libros de C$ 5,000.00, su precio de venta estimado bajó a C$ 4,600.00 y requiere C$ 300.00 en gastos para venderlo, ¿cuál es su Valor Neto Realizable (VNR) y cuánto debe ajustarse por deterioro?",
      opciones: [
        "VNR C$ 4,900.00; deterioro de C$ 100.00",
        "VNR C$ 4,300.00; deterioro de C$ 700.00",
        "VNR C$ 4,600.00; deterioro de C$ 400.00",
        "No requiere ajuste porque el precio de venta es positivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "VNR = Precio de venta estimado (4,600) - Costos estimados de venta (300) = C$ 4,300.00. Como el VNR es menor al costo (5,000), el deterioro es 5,000 - 4,300 = C$ 700.00."
    },
    {
      id: "bas-cont-u3-q12",
      pregunta: "¿Qué identidad matemática debe cumplirse siempre al cerrar una tarjeta Kardex correctamente elaborada?",
      opciones: [
        "Inventario Inicial - Compras = Inventario Final",
        "Mercadería Disponible para la Venta (Inventario Inicial + Compras Netas) = Costo de Ventas + Inventario Final",
        "Ventas Netas + IVA = Costo de Ventas",
        "Compras Netas - Descuentos = Bancos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Todo el costo disponible para la venta durante el período necesariamente o bien salió vendido (Costo de Ventas) o bien permanece en bodega (Inventario Final)."
    }
  ]
};
