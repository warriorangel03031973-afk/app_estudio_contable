// src/data/materias/basico/costos/unidad2.js
// Nivel Básico - Contabilidad de Costos I: Unidad 2 – Control y contabilización de los materiales de producción (Nicaragua, C$)

export const unidad2 = {
  id: "bas-cost-u2",
  numero: 2,
  titulo: "Control y contabilización de los materiales de producción",
  subtitulo: "Concepto, clasificación, proceso administrativo y contable, y métodos de valuación de inventarios de materiales (Nicaragua, C$)",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: `1. Concepto e importancia de los materiales\nLos materiales son el primer elemento del costo de producción; recursos que al ser transformados generan bienes terminados. Su correcta identificación y gestión afecta directamente la determinación del costo unitario y la rentabilidad del proceso productivo. En Nicaragua, la normativa tributaria (Ley 822) exige que los costos de materiales estén debidamente soportados y registrados para la deducción fiscal.`
    },
    {
      tipo: "parrafo",
      texto: `2. Clasificación de materiales\n- **Materiales Directos**: forman parte integral del producto y pueden identificarse fácilmente en cada unidad (ej. madera en una mesa, tela en una camisa).\n- **Materiales Indirectos**: necesarios para la producción pero difíciles de cuantificar por unidad (pegamento, lubricantes, barniz). Estos se clasifican dentro de los Costos Indirectos de Fabricación (CIF).`
    },
    {
      tipo: "parrafo",
      texto: `3. Control administrativo y documental de compras y recepción (5 pasos)\n1) **Solicitud de Compra** – autorizada por el gerente de producción.\n2) **Proceso de Cotización y Análisis** – se comparan precio, marca, tiempo de entrega y condiciones de crédito entre al menos tres proveedores.\n3) **Orden de Compra** – instrucción escrita al proveedor que sirve como base contractual.\n4) **Recepción de Materiales e Informe de Recepción de Bodega** – se cotejan la orden, la nota de remisión y la inspección física.\n5) **Tarjeta de Control de Inventarios (Kárdex)** – registro de entradas, salidas y saldos por artículo.`
    },
    {
      tipo: "diagrama",
      componenteTipo: "ciclo-documental-costos"
    },
    {
      tipo: "parrafo",
      texto: "6. Control interno del ciclo documental y segregación de funciones\nCada documento se emite en un momento preciso y por un área definida: la Solicitud de Compra la inicia Producción cuando necesita insumos y la autoriza el gerente de producción; las Proformas y Cotizaciones las solicita Compras a al menos tres proveedores y las compara Compras; el Cuadro Comparativo y Selección lo aprueba el Comité o la Gerencia; la Orden de Compra la emite Compras y la envía al proveedor seleccionado; el Informe de Recepción lo extiende Bodega al cotejar la orden, la nota de remisión y la mercadería física; el Registro en Kardex lo hace Contabilidad con respaldo de Bodega; la Requisición a Planta la autoriza Producción para entregar materiales al área productiva; y la Entrada a Bodega de Producto Terminado la confirma Almacén PT. Si se omite un paso (por ejemplo, comprar sin solicitud autorizada, recibir sin informe de bodega o despachar a planta sin requisición) se rompe la trazabilidad documental, se pierde el control de costos y se facilita el desvío o el pago de bienes no recibidos. La segregación de funciones evita que una sola persona solicite, apruebe, reciba y registre la misma operación."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Consejo: respete la secuencia y la autorización de cada documento",
      texto: "Antes de emitir una Orden de Compra, verifique que exista una Solicitud de Compra firmada por el gerente de producción y un Cuadro Comparativo aprobado por el Comité o la Gerencia. Al recibir, Bodega debe extender el Informe de Recepción solo si coinciden la orden, la nota de remisión y la inspección física; sin este informe no se debe contabilizar la entrada ni pagar al proveedor. Contabilidad registra el Kardex con respaldo de Bodega y Producción despacha materiales mediante requisición autorizada. Omitir cualquiera de estos controles rompe la segregación de funciones y expone a la empresa a compras no autorizadas, pagos sin recepción y pérdidas de inventario.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: `4. Contabilización de compras e IVA Acreditable (Nicaragua)\nAl ingreso al almacén se carga la cuenta **Almacén de Materiales y Suministros** (código 11511) y la cuenta **IVA Acreditable (15 %)** (código 21711) contra **Proveedores** (código 21111) o **Bancos** (código 11131). En compras sin IVA se registra el valor neto; en compras con IVA incluido se desglosa dividiendo entre 1.15. Las adquisiciones exoneradas de IVA, según Ley 822, se registran sin movimiento de IVA.`
    },
    {
      tipo: "parrafo",
      texto: `5. Entrega a producción y métodos de valuación de salidas de inventario\n- **Entrega a producción**: mediante Requisición de Materiales. Los materiales directos se cargan a **Producción en Proceso – Materiales Directos** (código 12321) y los indirectos a **Costos Indirectos de Fabricación (Cuenta Control)** (código 12421), acreditando la cuenta de almacén.\n- **Métodos de valuación**:\n  • **Promedio Ponderado** – recalcula el costo unitario promedio después de cada entrada (costo total en valor / unidades totales).\n  • **PEPS (Primeras Entradas Primeras Salidas)** – las salidas se cubren con los costos más antiguos.\n  • **UEPS (Últimas Entradas Primeras Salidas)** – aunque es una herramienta académica, la **Sección 13 de NIIF‑SME** y la Dirección General de Ingresos (DGI) en Nicaragua prohíben su aplicación fiscal y financiera.`
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Prohibición de UEPS en Nicaragua",
      texto: `• NIIF‑SME Sección 13 establece que los inventarios deben valorarse al menor entre costo y valor neto realizable; el método UEPS no está permitido para efectos de presentación financiera.\n• La Ley 822 y su Reglamento, a través de la DGI, consideran que el UEPS no refleja adecuadamente la realidad económica y, por tanto, no es aceptado para la determinación del Impuesto sobre la Renta.`,
      citas: ["NIIF-SEC13", "LCT-ART45"]
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Mejores prácticas de control de materiales",
      texto: `1. Mantenga la **Tarjeta de Control (Kárdex)** actualizada en tiempo real para evitar descoordinaciones entre almacén y producción.\n2. Registre siempre el **IVA desglosado**; facilite la deducción del impuesto acreditable tanto en la declaración mensual como en la anual.\n3. Separe claramente los **Materiales Directos** de los **Indirectos** en el Kárdex para simplificar la asignación de costos a producción.`,
      citas: []
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Compra de materias primas con IVA (50 % contado, 50 % crédito)",
      enunciado: `Una empresa compra materias primas por C$ 30,000 más 15 % de IVA. El 50 % se paga al contado mediante banco y el 50 % queda a crédito con proveedores.`,
      explicacion: `Se registra el valor neto (C$ 30,000) y el IVA acreditable (C$ 4,500). La mitad del valor neto y del IVA se carga a Bancos y la otra mitad a Proveedores.`,
      asiento: [
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 30000, "haber": 0 },
        { "cuenta": "21711 - IVA Acreditable", "debe": 4500, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 0, "haber": 17250 },
        { "cuenta": "21111 - Proveedores", "debe": 0, "haber": 17250 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacén", "debe": ["30,000.00"], "haber": [], "saldo": "Deudor: C$ 30,000" },
        { "cuenta": "21711 IVA", "debe": ["4,500.00"], "haber": [], "saldo": "Deudor: C$ 4,500" },
        { "cuenta": "11131 Bancos", "debe": [], "haber": ["17,250.00"], "saldo": "Acreedor: C$ 17,250" },
        { "cuenta": "21111 Proveedores", "debe": [], "haber": ["17,250.00"], "saldo": "Acreedor: C$ 17,250" }
      ]
    },
    {
      titulo: "Caso 2: Kardex con método de promedio ponderado",
      enunciado: `Material: Arandela de acero 3/8".\n01‑jun: compra 10 u. a C$ 1.00.\n05‑jun: requisición 5 u.\n05‑jun: compra 20 u. a C$ 2.00.\n10‑jun: compra 15 u. a C$ 3.67.\n15‑jun: requisición 25 u.`,
      explicacion: `Se calcula el costo promedio después de cada entrada y se usa para valorar las salidas. El costo total disponible al 15‑jun es C$ 190.53 (30 u.) y el promedio es C$ 6.351. La salida de 25 u. se valora a C$ 62.53, quedando 15 u. con costo promedio C$ 2.5013 ≈ C$ 37.52.`,
      asiento: [
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 190.53, "haber": 0 },
        { "cuenta": "22111 - Costo de Materiales Consumidos (Promedio)", "debe": 0, "haber": 62.53 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 0, "haber": 128.00 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacén", "debe": ["190.53"], "haber": [], "saldo": "Deudor: C$ 190.53" },
        { "cuenta": "22111 Costo Promedio", "debe": [], "haber": ["62.53"], "saldo": "Acreedor: C$ 62.53" },
        { "cuenta": "11131 Bancos", "debe": [], "haber": ["128.00"], "saldo": "Acreedor: C$ 128.00" }
      ]
    },
    {
      titulo: "Caso 3: Kardex con método PEPS",
      enunciado: `Mismo historial de arandelas que en el caso 2, pero se valoran las salidas con PEPS.`,
      explicacion: `Se utilizan los costos de las primeras entradas. Salida de 25 u. se cubre con 10 u. a C$ 1.00, 20 u. a C$ 2.00 (solo 15 u. de esta capa). Costo de salida = (10×1) + (15×2) = C$ 40.00. Saldo final: 15 u. a C$ 3.67 = C$ 55.05.`,
      asiento: [
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 55.05, "haber": 0 },
        { "cuenta": "22111 - Costo de Materiales Consumidos (PEPS)", "debe": 0, "haber": 40.00 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 0, "haber": 115.05 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacén", "debe": ["55.05"], "haber": [], "saldo": "Deudor: C$ 55.05" },
        { "cuenta": "22111 PEPS", "debe": [], "haber": ["40.00"], "saldo": "Acreedor: C$ 40.00" },
        { "cuenta": "11131 Bancos", "debe": [], "haber": ["115.05"], "saldo": "Acreedor: C$ 115.05" }
      ]
    },
    {
      titulo: "Caso 4: Comparación con UEPS (solo académico)",
      enunciado: `Mismo historial, valorado con UEPS.`,
      explicacion: `Se utilizan los costos de las últimas entradas. Salida de 25 u. se cubre con 15 u. a C$ 3.67 y 10 u. a C$ 2.00. Costo salida = (15×3.67) + (10×2.00) = C$ 75.05. Saldo final: 15 u. a C$ 1.00 = C$ 15.00. Se muestra el impacto en el costo de producción frente a PEPS y promedio.`,
      asiento: [
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 15.00, "haber": 0 },
        { "cuenta": "22111 - Costo de Materiales Consumidos (UEPS)", "debe": 0, "haber": 75.05 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 0, "haber": 90.05 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacén", "debe": ["15.00"], "haber": [], "saldo": "Deudor: C$ 15.00" },
        { "cuenta": "22111 UEPS", "debe": [], "haber": ["75.05"], "saldo": "Acreedor: C$ 75.05" },
        { "cuenta": "11131 Bancos", "debe": [], "haber": ["90.05"], "saldo": "Acreedor: C$ 90.05" }
      ]
    },
    {
      titulo: "Caso 5: Despacho de materiales a producción mediante requisición",
      enunciado: `Requisición No. 3000: Materiales directos C$ 45,000 y materiales indirectos C$ 5,000, destinados a producción.`,
      explicacion: `Se cargan los materiales directos a la cuenta de Producción en Proceso – Materiales Directos (código 12321) y los indirectos a la cuenta de Costos Indirectos de Fabricación (código 12421), acreditando el Almacén.`,
      asiento: [
        { "cuenta": "12321 - Producción en Proceso – Materiales Directos", "debe": 45000, "haber": 0 },
        { "cuenta": "12421 - Costos Indirectos de Fabricación (Cuenta Control)", "debe": 5000, "haber": 0 },
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 0, "haber": 50000 }
      ],
      cuentasT: [
        { "cuenta": "12321 Directos", "debe": ["45,000.00"], "haber": [], "saldo": "Deudor: C$ 45,000" },
        { "cuenta": "12421 Indirectos", "debe": ["5,000.00"], "haber": [], "saldo": "Deudor: C$ 5,000" },
        { "cuenta": "11511 Almacén", "debe": [], "haber": ["50,000.00"], "saldo": "Acreedor: C$ 50,000" }
      ]
    },
    {
      titulo: "Caso Integral: Trazabilidad Documental Completa (Proforma hasta Entrada a Bodega)",
      enunciado: "Una panadería en Nicaragua necesita reponer harina de trigo, azúcar granulada y sal refinada. Se sigue el ciclo documental completo: solicitud de compra, tres proformas con cuadro comparativo, orden de compra, informe de recepción de bodega, registro en kardex, requisición a planta y entrada de producto terminado, con sus respectivos asientos contables.",
      explicacion: "Escenario: Panadería El Trigo Dorado S.A. (Nicaragua) necesita reponer harina de trigo, azúcar granulada y sal refinada. Se sigue el ciclo documental completo desde la solicitud hasta la entrada a bodega y el despacho a planta.\n\nDOCUMENTO 1 - SOLICITUD DE COMPRA\nNo. SC-00123 | Fecha: 05/06/2026 | Departamento: Producción\nSolicitado por: Juan Pérez (Jefe de Producción) | Autorizado por: María López (Gerente de Producción)\nDetalle:\n1) Harina de trigo tipo 0000, 500 sacos de 50 lb a C$ 28.50 c/u.\n2) Azúcar granulada, 1,000 kg a C$ 18.75 c/u.\n3) Sal refinada, 200 kg a C$ 5.20 c/u.\nTotal estimado: C$ 358,250.00. Justificación: reposición de materias primas según programa de producción semanal.\nFirmas: Solicitante ____________ | Autorizador ____________ | Fecha ____________\n\nDOCUMENTO 2 - CUADRO COMPARATIVO DE 3 PROFORMAS\nNo. SC-00123 | Fecha: 08/06/2026 | Elaborado por: Compras\n| Artículo | Proveedor A Granos del Norte | Proveedor B Distribuidora Central | Proveedor C Importadora Pacifico | Selección |\n| Harina de trigo | C$ 28.50 | C$ 27.90 | C$ 29.10 | Proveedor B (menor precio, entrega 5 días, crédito 30 días) |\n| Azúcar granulada | C$ 18.75 | C$ 19.20 | C$ 18.50 | Proveedor C (menor precio, entrega 3 días) |\n| Sal refinada | C$ 5.20 | C$ 5.00 | C$ 5.40 | Proveedor B (menor precio) |\nRecomendación: adjudicar harina y sal a Distribuidora Central y azúcar a Importadora Pacifico por mejor relación precio, plazo y crédito. Aprobado por: Comité de Compras / Gerencia General. Firma ____________\n\nDOCUMENTO 3 - ORDEN DE COMPRA\nNo. OC-4567 | Fecha: 10/06/2026 | Proveedor: Distribuidora Central S.A. | Condiciones: Crédito 30 días | Entrega: 15/06/2026\nEmite: Ana Ruiz (Compras) | Autoriza: Gerente de Compras\nDetalle:\nHarina de trigo 500 sacos a C$ 27.90 = C$ 13,950.00\nSal refinada 200 kg a C$ 5.00 = C$ 1,000.00\nSubtotal: C$ 14,950.00 | IVA 15%: C$ 2,242.50 | Total: C$ 17,192.50\nFirmas: Emite ____________ | Autoriza ____________ | Fecha ____________\n\nDOCUMENTO 4 - INFORME DE RECEPCIÓN DE BODEGA\nNo. IR-789 | Fecha: 15/06/2026 | OC No. OC-4567 | Proveedor: Distribuidora Central S.A.\nRecepcionado por: Carlos Méndez (Bodeguero) | Verificado por: Supervisor de Bodega\nDetalle:\nHarina de trigo 500 sacos recibidos, condición buena, peso verificado 25,000 lb.\nSal refinada 200 kg recibidos, condición buena.\nCotejo: OC vs nota de remisión vs mercadería física, sin discrepancias.\nUbicación almacén: Pasillo A, estante 3.\nFirmas: Bodeguero ____________ | Supervisor ____________ | Fecha ____________\n\nDOCUMENTO 5 - REQUISICIÓN DE MATERIALES A PLANTA\nNo. RQ-3001 | Fecha: 16/06/2026 | Departamento: Producción\nSolicitado por: Jefe de Producción | Autorizado por: Gerente de Producción\nDetalle:\nHarina de trigo 150 sacos para lote de panificación L-2026-015, valor C$ 4,185.00.\nSal refinada 40 kg, valor C$ 200.00.\nTotal: C$ 4,385.00. Costo: Producción en Proceso - Materiales Directos (cuenta 12321).\nFirmas: Solicitante ____________ | Autorizador ____________ | Fecha ____________\n\nASIENTO CONTABLE AL RECIBIR LA COMPRA (a crédito):\n11511 - Almacén de Materiales y Suministros: Debe C$ 14,950.00, Haber C$ 0.00\n21711 - IVA Acreditable: Debe C$ 2,242.50, Haber C$ 0.00\n21111 - Proveedores: Debe C$ 0.00, Haber C$ 17,192.50\n\nASIENTO CONTABLE AL DESPACHAR A PRODUCCIÓN (requisición):\n12321 - Producción en Proceso - Materiales Directos: Debe C$ 4,385.00, Haber C$ 0.00\n11511 - Almacén de Materiales y Suministros: Debe C$ 0.00, Haber C$ 4,385.00",
      asiento: [
        { "cuenta": "11511 - Almacén de Materiales y Suministros", "debe": 14950, "haber": 0 },
        { "cuenta": "21711 - IVA Acreditable", "debe": 2242.5, "haber": 0 },
        { "cuenta": "21111 - Proveedores", "debe": 0, "haber": 17192.5 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacén", "debe": ["14,950.00"], "haber": [], "saldo": "Deudor: C$ 14,950" },
        { "cuenta": "21711 IVA", "debe": ["2,242.50"], "haber": [], "saldo": "Deudor: C$ 2,242.50" },
        { "cuenta": "21111 Proveedores", "debe": [], "haber": ["17,192.50"], "saldo": "Acreedor: C$ 17,192.50" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cost-u2-q1",
      pregunta: "¿Cuál es la clasificación correcta de un lubricante utilizado en la máquina de producción?",
      opciones: ["Material Directo", "Material Indirecto", "Gasto Operativo", "Activo Fijo"],
      respuestaCorrecta: 1,
      explicacion: "El lubricante es un insumo necesario para la operación pero no se incorpora directamente al producto; por lo tanto, es un Material Indirecto y parte de los Costos Indirectos de Fabricación."
    },
    {
      id: "bas-cost-u2-q2",
      pregunta: "En la compra con IVA incluido de C$ 115 000, ¿cuál es el valor del IVA acreditable?",
      opciones: ["C$ 15 000", "C$ 19 565.22", "C$ 20 000", "C$ 23 000"],
      respuestaCorrecta: 1,
      explicacion: "IVA acreditable = Precio con IVA ÷ 1.15 × 0.15 = 115,000 ÷ 1.15 × 0.15 = C$ 15 000."
    },
    {
      id: "bas-cost-u2-q3",
      pregunta: "Según la NIIF‑SME, ¿qué método de valoración de inventarios está prohibido en Nicaragua?",
      opciones: ["Promedio Ponderado", "PEPS", "UEPS", "Costo Estándar"],
      respuestaCorrecta: 2,
      explicacion: "La Sección 13 de NIIF‑SME y la normativa tributaria (Ley 822) prohíben el uso del método UEPS para la presentación financiera y fiscal."
    },
    {
      id: "bas-cost-u2-q4",
      pregunta: "Al registrar la recepción de materiales, ¿cuál es la cuenta contrapartida del Almacén de Materiales y Suministros?",
      opciones: ["Proveedores", "Bancos", "Cuentas por Pagar", "IVA Acreditable"],
      respuestaCorrecta: 0,
      explicacion: "La cuenta contrapartida depende del origen del pago; cuando la compra se hace a crédito, la contrapartida es Proveedores. Cuando se paga al contado, es Bancos. En el ejemplo 1 se utilizan ambas."
    },
    {
      id: "bas-cost-u2-q5",
      pregunta: "¿Cuál es la secuencia correcta del proceso administrativo de compras de materiales?",
      opciones: ["Orden de Compra → Solicitud → Recepción → Cotización → Kardex", "Solicitud → Cotización → Orden de Compra → Recepción → Kardex", "Cotización → Solicitud → Orden de Compra → Kardex → Recepción", "Kardex → Recepción → Orden de Compra → Solicitud → Cotización"],
      respuestaCorrecta: 1,
      explicacion: "El proceso inicia con la Solicitud, sigue con la Cotización, luego la Orden de Compra, la Recepción y finalmente el registro en el Kardex."
    },
    {
      id: "bas-cost-u2-q6",
      pregunta: "En el método PEPS, ¿qué unidades se utilizan para valorar la salida de 25 u. del caso de arandelas?",
      opciones: ["Las 25 u. más recientes", "Las 25 u. más antiguas", "Las 25 u. con mayor costo unitario", "Promedio de todas las unidades"],
      respuestaCorrecta: 1,
      explicacion: "PEPS (Primeras Entradas Primeras Salidas) usa las unidades más antiguas (las primeras compras) para cubrir la salida."
    },
    {
      id: "bas-cost-u2-q7",
      pregunta: "¿Qué documento respalda la requisición de materiales a producción?",
      opciones: ["Orden de Compra", "Kárdex", "Requisición de Materiales", "Factura de Proveedor"],
      respuestaCorrecta: 2,
      explicacion: "La Requisición de Materiales es el documento interno que autoriza la salida del almacén hacia producción."
    },
    {
      id: "bas-cost-u2-q8",
      pregunta: "Si una compra está exonerada de IVA según Ley 822, ¿cómo se registra el IVA?",
      opciones: ["Se registra como IVA Acreditable 0", "No se registra IVA", "Se registra como IVA Débito", "Se registra como Pasivo por IVA"],
      respuestaCorrecta: 1,
      explicacion: "En compras exoneradas no hay movimiento de IVA; simplemente se registra el valor neto del material sin cuenta de IVA."
    },
    {
      id: "bas-cost-u2-q9",
      pregunta: "¿Cuál es el principal beneficio de mantener actualizado el Kárdex?",
      opciones: ["Reducir la necesidad de auditorías externas", "Facilitar la conciliación de inventario y valorar correctamente el costo de materiales", "Eliminar la necesidad de registrar el IVA", "Permitir la aplicación del método UEPS"],
      respuestaCorrecta: 1,
      explicacion: "El Kárdex permite conocer en tiempo real los saldos y costos, facilitando la conciliación y la correcta valuación de inventarios."
    },
    {
      id: "bas-cost-u2-q10",
      pregunta: "Al entregar materiales directos a producción, ¿qué cuenta de costo se debita?",
      opciones: ["Costos Indirectos de Fabricación", "Producción en Proceso – Materiales Directos", "Almacén de Materiales", "Gastos de Venta"],
      respuestaCorrecta: 1,
      explicacion: "Los materiales directos se cargan a la cuenta de Producción en Proceso – Materiales Directos, que forma parte del costo de producción."
    },
    {
      id: "bas-cost-u2-q11",
      pregunta: "En el cálculo del promedio ponderado, ¿qué sucede después de una entrada de materiales?",
      opciones: ["El costo promedio se mantiene igual", "Se recalcula dividiendo el costo total acumulado entre el total de unidades", "Se descarta el costo de unidades anteriores", "Se aplican las últimas unidades al costo promedio"],
      respuestaCorrecta: 1,
      explicacion: "Cada ingreso actualiza el costo total y el número de unidades, y el nuevo promedio se calcula como costo total / unidades totales."
    },
    {
      id: "bas-cost-u2-q12",
      pregunta: "¿Qué normativa establece la obligación de conservar los documentos de soporte de los materiales por 10 años?",
      opciones: ["Código de Comercio Art. 28‑48", "Ley 822 Art. 44", "NIIF‑SME Sección 4", "Reglamento de la Ley 822 Art. 12"],
      respuestaCorrecta: 0,
      explicacion: "El Código de Comercio nicaragüense (Arts. 28‑48) exige foliado, registro y conservación de los documentos contables por 10 años."
    }
  ]
};
