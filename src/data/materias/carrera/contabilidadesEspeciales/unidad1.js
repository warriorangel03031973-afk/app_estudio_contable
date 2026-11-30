// src/data/materias/carrera/contabilidadesEspeciales/unidad1.js
// Nivel Universitario - Carrera - Unidad 1: Contabilidad Agropecuaria y Activos Biológicos (Sección 34 NIIF PYMES / NIC 41)

export const unidad1 = {
  id: "carr-ce-u1",
  numero: 1,
  titulo: "Contabilidad Agropecuaria y Activos Biológicos",
  subtitulo:
    "NIC 41 y Sección 34 NIIF PYMES: ganado bovino, plantaciones de café/cacao/caña, modelos de valor razonable y costo, reclasificación de categorías y mortandad",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto:
        "1. Naturaleza de los Activos Biológicos y Productos Agrícolas:\nUn activo biológico es un animal o planta viva que se cultiva o cría para producir productos agrícolas, para generar beneficios biológicos o para la reproducción. Ejemplos en el sector agropecuario nicaragüense: ganado bovino de leche y de engorde, plantaciones de café, cacao y caña de azúcar. Un producto agrícola es el producto de la cosecha de activos biológicos (leche, grano de café, caña cortada, carne en pie). La distinción es fundamental porque los activos biológicos se miden bajo NIC 41 / Sección 34 NIIF PYMES, mientras que los productos agrícolas al punto de cosecha se trasladan a inventarios (NIC 2 / Sección 13 NIIF PYMES) a su valor razonable menos costos de venta en la fecha de cosecha, el cual se convierte en el costo inicial del inventario.",
    },
    {
      tipo: "parrafo",
      texto:
        "2. Modelo de Valor Razonable menos Costos de Venta vs. Modelo del Costo:\nBajo NIC 41, un activo biológico se mide inicialmente y al cierre de cada periodo al valor razonable menos costos de venta, salvo que dicho valor no pueda determinarse sin esfuerzo desproporcionado. Bajo el modelo de valor razonable, el cambio en el valor se reconoce en el estado de resultados del periodo en que ocurre. Bajo el modelo del costo (permitido cuando el valor razonable no es medible de forma confiable sin esfuerzo desproporcionado), el activo se valúa al costo acumulado menos depreciación e deterioro, y los cambios en valor no se reconocen hasta la venta o baja. En Nicaragua, ganaderías lecheras y plantaciones de café suelen poder determinar valor razonable con referencia a precios de mercado locales (ferias ganaderas, precios de exportación de café), por lo que el modelo de valor razonable es el más aplicable.",
    },
    {
      tipo: "parrafo",
      texto:
        "3. Tratamiento de costos de crianza, alimentación, manejo veterinario, nacimientos, muertes y reclasificación de categorías:\nLos costos de alimentación, vacunación, manejo veterinario y cuidado diario de un animal en desarrollo se capitalizan como parte del costo del activo biológico bajo el modelo del costo, o se gasto directo bajo el modelo de valor razonable (según política contable consistente). Los nacimientos aumentan la población de activos biológicos (terneros). Las muertes se registran como baja del activo biológico con reconocimiento de pérdida. La reclasificación de categorías (ternero → vaquilla → vaca productora) se hace cuando el animal cambia su uso previsto, transfiriendo su valor en libros entre subcuentas de ganado sin afectar el estado de resultados. El agotamiento de plantaciones permanentes (café, cacao, caña) se reconoce a medida que se cosecha, transfiriendo el costo acumulado de la plantación al producto agrícola cosechado.",
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Normativo: NIC 41 y Sección 34 NIIF PYMES",
      texto:
        "La NIC 41 Agricultura y la Sección 34 de las NIIF para PYMES regulan la contabilidad de actividad agrícola. El objetivo es reconocer la biotransformación (crecimiento, decadencia, producción) y los cambios de valor de los activos biológicos en el momento en que ocurren. El valor razonable menos costos de venta refleja el precio que se recibiría por vender el activo biológico en su estado actual, menos los costos que se incurrirían para venderlo. Los costos de venta incluyen comisiones de corredores, corretaje y gastos de transporte al mercado, pero no los costos de transporte al punto de venta final.",
      citas: ["NIC-41", "NIIF-PYMES-SECCION-34"],
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Práctica recomendada en Nicaragua",
      texto:
        "Mantenga un registro individual por lote o categoría de ganado (terneros, vaquillas, vacas lecheras, toros de engorde) con fecha de nacimiento, raza, peso y valor razonable estimado. Para plantaciones de café, registre la densidad de plantas por manzana, edad del cafetal y costo acumulado de establecimiento. Esto facilita el cálculo del valor razonable al cierre y la detección oportuna de deterioro o mortandad.",
      citas: ["NIC-41-PRACTICA"],
    },
  ],
  ejemplos: [
    {
      titulo: "Reconocimiento inicial y medición al cierre de ganado bovino por cambio en valor razonable",
      enunciado:
        "Una ganadería lechera en Matagalpa adquiere 50 vacas lecheras a C$ 15,000.00 cada una (costo total C$ 750,000.00). Al cierre del ejercicio, el valor razonable de mercado por cabeza es de C$ 18,000.00 (valor total C$ 900,000.00). Se aplica el modelo de valor razonable menos costos de venta. Se asumen costos de venta del 2% del valor razonable.",
      explicacion:
        "1. Reconocimiento inicial: las 50 vacas se registran al costo de adquisición (C$ 750,000.00) como activo biológico.\n2. Cálculo del ajuste al cierre: valor razonable C$ 900,000.00 menos costos de venta 2% (C$ 18,000.00) = C$ 882,000.00 valor razonable neto.\n3. Diferencia a reconocer en resultados: C$ 882,000.00 - C$ 750,000.00 = C$ 132,000.00 de ganancia por cambio en valor razonable.",
      asiento: [
        { cuenta: "11611 - Activos Biológicos - Ganado Lechero (adquisición)", debe: 750000.00, haber: 0 },
        { cuenta: "11131 - Bancos y Otras Instituciones Financieras (pago)", debe: 0, haber: 750000.00 },
        { cuenta: "11611 - Activos Biológicos - Ganado Lechero (ajuste valor razonable)", debe: 132000.00, haber: 0 },
        { cuenta: "41511 - Ganancia por Cambio en Valor Razonable de Activos Biológicos", debe: 0, haber: 132000.00 },
      ],
      cuentasT: [
        {
          cuenta: "11611 Activos Biológicos - Ganado Lechero",
          debe: ["750,000.00", "132,000.00"],
          haber: [],
          saldo: "Deudor: C$ 882,000.00",
        },
        {
          cuenta: "11131 Bancos y Otras Instituciones Financieras",
          debe: [],
          haber: ["750,000.00"],
          saldo: "Acreedor: C$ 750,000.00",
        },
        {
          cuenta: "41511 Ganancia por Cambio en Valor Razonable de Activos Biológicos",
          debe: [],
          haber: ["132,000.00"],
          saldo: "Acreedor: C$ 132,000.00",
        },
      ],
    },
    {
      titulo: "Acumulación de costos de cultivo y cosecha de café y traslado a Inventario de Productos Agrícolas",
      enunciado:
        "Una caficultora en Jinotega acumula durante el ciclo productivo los siguientes costos en su plantación de café: preparación de suelo y plantación C$ 200,000.00, abonos y fertilizantes C$ 80,000.00, mano de obra de poda y cosecha C$ 120,000.00, y transporte del grano en pergamino al beneficio C$ 30,000.00 (costo acumulado total C$ 430,000.00). Al cosechar, obtiene 10,000 libras de café en pergamino con un valor razonable de mercado de C$ 60.00 por libra (valor total C$ 600,000.00) y costos de venta de C$ 20,000.00, dando un valor razonable menos costos de venta de C$ 580,000.00.",
      explicacion:
        "Paso A - Acumulación de costos de cultivo: se capitalizan en el activo biológico (plantación de café) los costos de preparación de suelo y plantación (C$ 200,000.00), abonos y fertilizantes (C$ 80,000.00), mano de obra directa (C$ 120,000.00) y transporte interno (C$ 30,000.00), total C$ 430,000.00.\nPaso B - Cosecha y medición al valor razonable menos costos de venta (Sección 34 NIIF PYMES): el producto agrícola (café en pergamino) se valúa al valor razonable menos costos de venta: C$ 600,000.00 - C$ 20,000.00 = C$ 580,000.00. Se transfiere el costo acumulado de la plantación (C$ 430,000.00) al inventario de productos agrícolas y la diferencia (C$ 580,000.00 - C$ 430,000.00 = C$ 150,000.00) se reconoce como ganancia por producto agrícola en cosecha.",
      asiento: [
        { cuenta: "11621 - Activos Biológicos - Plantación de Café (costos acumulados - Paso A)", debe: 430000.00, haber: 0 },
        { cuenta: "51411 - Costos de Cultivo y Cosecha (abonos, fertilizantes, mano de obra) - Paso A", debe: 0, haber: 280000.00 },
        { cuenta: "51412 - Mano de Obra Agrícola Directa - Paso A", debe: 0, haber: 120000.00 },
        { cuenta: "51413 - Transporte y Fletes Internos - Paso A", debe: 0, haber: 30000.00 },
        { cuenta: "11511 - Inventario de Productos Agrícolas (café en pergamino) - Paso B", debe: 580000.00, haber: 0 },
        { cuenta: "11621 - Activos Biológicos - Plantación de Café (baja por cosecha) - Paso B", debe: 0, haber: 430000.00 },
        { cuenta: "41512 - Ganancia por Producto Agrícola en Cosecha - Paso B", debe: 0, haber: 150000.00 },
      ],
      cuentasT: [
        {
          cuenta: "11621 Activos Biológicos - Plantación de Café",
          debe: ["430,000.00"],
          haber: ["430,000.00"],
          saldo: "Saldada: C$ 0.00",
        },
        {
          cuenta: "51411 Costos de Cultivo y Cosecha",
          debe: [],
          haber: ["280,000.00"],
          saldo: "Acreedor: C$ 280,000.00",
        },
        {
          cuenta: "51412 Mano de Obra Agrícola Directa",
          debe: [],
          haber: ["120,000.00"],
          saldo: "Acreedor: C$ 120,000.00",
        },
        {
          cuenta: "51413 Transporte y Fletes Internos",
          debe: [],
          haber: ["30,000.00"],
          saldo: "Acreedor: C$ 30,000.00",
        },
        {
          cuenta: "11511 Inventario de Productos Agrícolas",
          debe: ["580,000.00"],
          haber: [],
          saldo: "Deudor: C$ 580,000.00",
        },
        {
          cuenta: "41512 Ganancia por Producto Agrícola en Cosecha",
          debe: [],
          haber: ["150,000.00"],
          saldo: "Acreedor: C$ 150,000.00",
        },
      ],
    },
    {
      titulo: "Reclasificación de ganado en desarrollo a ganado productor y registro de pérdida por mortandad",
      enunciado:
        "Una ganadería de engorde en Chontales tiene 30 terneros en desarrollo valorados a C$ 8,000.00 cada uno (C$ 240,000.00 total) y 20 vacas productoras a C$ 18,000.00 cada una (C$ 360,000.00 total). Durante el año, 5 terneros mueren por enfermedad (pérdida por mortandad de C$ 40,000.00) y 10 terneros alcanzan la categoría de vaquillas productoras, por lo que se reclasifican de ganado en desarrollo a ganado productor con un valor razonable de C$ 14,000.00 cada uno.",
      explicacion:
        "1. Registro de mortandad: se da de baja el valor en libros de los 5 terneros fallecidos (5 × C$ 8,000.00 = C$ 40,000.00) como pérdida por mortandad.\n2. Reclasificación de categorías: los 10 terneros que pasan a vaquillas productoras se transfieren de la subcategoría de ganado en desarrollo a ganado productor. El valor de traspaso es el valor razonable al momento del cambio (10 × C$ 14,000.00 = C$ 140,000.00), generando una diferencia de revalorización (C$ 140,000.00 - C$ 80,000.00 = C$ 60,000.00) que se reconoce como ganancia por cambio en valor razonable.\n3. El saldo restante de ganado en desarrollo se ajusta automáticamente.",
      asiento: [
        { cuenta: "61611 - Pérdida por Mortandad de Ganado", debe: 40000.00, haber: 0 },
        { cuenta: "11612 - Activos Biológicos - Ganado en Desarrollo (baja por mortandad)", debe: 0, haber: 40000.00 },
        { cuenta: "11613 - Activos Biológicos - Ganado Productor (reclasificación de vaquillas)", debe: 140000.00, haber: 0 },
        { cuenta: "11612 - Activos Biológicos - Ganado en Desarrollo (salida de terneros reclasificados)", debe: 0, haber: 80000.00 },
        { cuenta: "41511 - Ganancia por Cambio en Valor Razonable de Activos Biológicos (reclasificación)", debe: 0, haber: 60000.00 },
      ],
      cuentasT: [
        {
          cuenta: "61611 Pérdida por Mortandad de Ganado",
          debe: ["40,000.00"],
          haber: [],
          saldo: "Deudor: C$ 40,000.00",
        },
        {
          cuenta: "11612 Activos Biológicos - Ganado en Desarrollo",
          debe: [],
          haber: ["40,000.00", "80,000.00"],
          saldo: "Acreedor neto: C$ 120,000.00 (saldo restante)",
        },
        {
          cuenta: "11613 Activos Biológicos - Ganado Productor",
          debe: ["140,000.00"],
          haber: [],
          saldo: "Deudor: C$ 140,000.00",
        },
        {
          cuenta: "41511 Ganancia por Cambio en Valor Razonable de Activos Biológicos",
          debe: [],
          haber: ["60,000.00"],
          saldo: "Acreedor: C$ 60,000.00",
        },
      ],
    },
  ],
  evaluacion: [
    {
      id: "carr-ce-u1-q1",
      pregunta:
        "¿Cuál es la diferencia fundamental entre un activo biológico y un producto agrícola según NIC 41 / Sección 34 NIIF PYMES?",
      opciones: [
        "El activo biológico es un animal o planta viva; el producto agrícola es el resultado de la cosecha",
        "No hay diferencia; son sinónimos",
        "El activo biológico solo es vegetal y el producto agrícola solo es animal",
        "El activo biológico se amortiza y el producto agrícola se deprecia",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Un activo biológico es un animal o planta viva. Un producto agrícola es el producto cosechado de dicho activo biológico (leche, grano de café, carne). Al punto de cosecha, el producto agrícola se valúa al valor razonable menos costos de venta y se clasifica como inventario.",
    },
    {
      id: "carr-ce-u1-q2",
      pregunta:
        "¿Cuándo se permite usar el modelo del costo en lugar del valor razonable menos costos de venta para un activo biológico?",
      opciones: [
        "Cuando el valor razonable no sea medible sin esfuerzo desproporcionado",
        "Siempre que la empresa prefiera el modelo del costo",
        "Solo para ganaderías de engorde, no para lecheras",
        "Solo cuando hay mortandad en el ejercicio",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "NIC 41 permite el modelo del costo solo como excepción cuando el valor razonable no pueda determinarse sin esfuerzo desproporcionado. En la práctica, la mayoría de activos biológicos en Nicaragua (ganado lechero, café) tienen valor razonable determinable por referencia a precios de mercado.",
    },
    {
      id: "carr-ce-u1-q3",
      pregunta:
        "¿Cómo se trata el cambio en el valor razonable de un activo biológico bajo el modelo de valor razonable?",
      opciones: [
        "Se reconoce en el estado de resultados del periodo en que ocurre",
        "Se acumula en una reserva de revalorización en el patrimonio",
        "No se reconoce hasta la venta del animal",
        "Se ajusta directamente contra el costo de adquisición sin afectar resultados",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Bajo el modelo de valor razonable, el cambio entre el valor razonable menos costos de venta del cierre y el valor en libros al inicio del periodo se reconoce como ganancia o pérdida en el estado de resultados del ejercicio.",
    },
    {
      id: "carr-ce-u1-q4",
      pregunta:
        "¿Cómo se valúa un producto agrícola en el punto de cosecha para su ingreso al inventario?",
      opciones: [
        "Al valor razonable menos costos de venta en la fecha de cosecha",
        "Al costo histórico de producción acumulado",
        "Al precio de venta estimado menos utilidad esperada",
        "A costo cero si es autoconsumo",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "El producto agrícola en el punto de cosecha se mide al valor razonable menos costos de venta. Ese valor se convierte en el costo inicial del inventario bajo NIC 2 / Sección 13 NIIF PYMES.",
    },
    {
      id: "carr-ce-u1-q5",
      pregunta:
        "Una ganadería tiene 50 vacas lecheras a C$ 15,000 cada una. Al cierre, el valor razonable neto es C$ 18,000 cada una menos 2% de costos de venta. ¿Cuál es la ganancia por cambio en valor razonable?",
      opciones: [
        "C$ 132,000.00",
        "C$ 150,000.00",
        "C$ 900,000.00",
        "C$ 30,000.00",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Costo en libros: 50 × C$ 15,000 = C$ 750,000. Valor razonable bruto: 50 × C$ 18,000 = C$ 900,000. Costos de venta 2%: C$ 18,000. Valor razonable neto: C$ 882,000. Ganancia: C$ 882,000 - C$ 750,000 = C$ 132,000.",
    },
    {
      id: "carr-ce-u1-q6",
      pregunta:
        "¿Qué ocurre contablemente cuando un ternero en desarrollo se reclasifica a vaca productora?",
      opciones: [
        "Se transfiere su valor en libros entre subcategorías de ganado; si el valor razonable es mayor, la diferencia es ganancia",
        "Se da de baja como pérdida inmediata",
        "No se registra ningún asiento",
        "Se vende automáticamente al mercado",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "La reclasificación entre categorías de ganado (ternero → vaquilla → vaca productora) se hace transfiriendo el costo acumulado entre subcuentas de activos biológicos. Si el valor razonable al momento del cambio es superior al costo en libros, la diferencia se reconoce como ganancia por cambio en valor razonable.",
    },
    {
      id: "carr-ce-u1-q7",
      pregunta:
        "¿Cómo se registra la mortandad (muerte) de un animal en un activo biológico?",
      opciones: [
        "Como baja del activo biológico con reconocimiento de una pérdida en resultados",
        "Como gasto de alimentación del periodo",
        "Como ingreso extraordinario",
        "No se registra hasta que se venda la carne",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "La muerte de un animal activa biológico se registra como baja del activo por su valor en libros, contra una cuenta de pérdida por mortandad o deterioro del activo biológico, afectando el estado de resultados del ejercicio.",
    },
    {
      id: "carr-ce-u1-q8",
      pregunta:
        "¿Qué cuenta del catálogo nicaragüense se utiliza para registrar el valor del café en pergamino cosechado al ingreso al inventario?",
      opciones: [
        "11511 Inventario de Mercaderías / Productos Agrícolas",
        "11621 Activos Biológicos - Plantación de Café",
        "51411 Costos de Cultivo y Cosecha",
        "41512 Ingresos por Ventas de Café",
      ],
      respuestaCorrecta: 0,
      explicacion:
        "Al momento de la cosecha, el producto agrícola (café en pergamino) se valúa al valor razonable menos costos de venta y se registra en el inventario de productos agrícolas, cuenta 11511 del catálogo nicaragüense, como costo inicial del inventario bajo NIC 2.",
    },
  ],
};
