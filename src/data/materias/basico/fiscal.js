// src/data/materias/basico/fiscal.js
// Nivel Básico - Legislación Tributaria Nicaragüense (Ley 822 y Plan de Arbitrios Municipal)

export const unidadesFiscalBasico = [
  // =========================================================================
  // UNIDAD 1: EL IMPUESTO AL VALOR AGREGADO (IVA 15%) EN NICARAGUA
  // =========================================================================
  {
    id: "bas-fisc-u1",
    numero: 1,
    titulo: "El Impuesto al Valor Agregado (IVA 15%)",
    subtitulo: "Naturaleza, técnica del débito y crédito fiscal, exenciones de canasta básica y exportaciones tasa cero",
    tiempoLectura: "20 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: "El Impuesto al Valor Agregado (IVA) es el principal tributo indirecto al consumo en Nicaragua. Creado por el Título III de la Ley No. 822 (Ley de Concertación Tributaria - LCT), grava con una alícuota general del 15% los actos o contratos de enajenación de bienes, prestación de servicios, uso o goce de bienes (arrendamientos) y las importaciones e internaciones definitivas de mercancías en el territorio aduanero nacional."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Responsable Recaudador vs. Consumidor Final (Art. 107 LCT)",
        texto: "El IVA opera bajo el principio económico de traslación tributaria obligatoria:\n• Responsable Recaudador: Es la empresa o persona natural registrada ante la DGI que factura el 15% de IVA a sus clientes, actuando como mandatario fiduciario del Estado para retener y enterar el impuesto.\n• Consumidor Final: Es el comprador que adquiere el bien o servicio para su uso o consumo particular, absorbiendo económicamente el impuesto sin posibilidad legal de descontarlo o acreditarlo.",
        citas: ["LCT-ART107"]
      },
      {
        tipo: "parrafo",
        texto: "1. Distinción Crucial: Operaciones Exentas vs. Tasa Cero (0%):\nLa legislación nicaragüense establece dos tratamientos fiscales diametralmente opuestos para las operaciones no gravadas con la tasa general del 15%:\n\nA) Operaciones Exentas de IVA (Art. 127 LCT):\nBienes y servicios que por política social o de fomento económico no causan IVA en su venta al público. Incluye la canasta básica popular (arroz de grano entero 80/20, frijoles, maíz en grano, azúcar sulfitada, huevos de gallina, leche líquida cruda y pasteurizada, sal común, pan simple y tortilla de maíz), medicamentos de uso humano, servicios de salud, educación y transporte colectivo de pasajeros.\n• Regla de Oro Contable: El contribuyente que vende productos exentos NO cobra IVA al cliente, pero TAMPOCO tiene derecho a acreditarse el IVA que pagó a sus proveedores en los insumos o costos vinculados. Dicho IVA pagado se convierte en mayor costo del inventario o gasto del ejercicio.\n\nB) Operaciones con Tasa Cero (0%) - Exportaciones (Art. 109 LCT):\nAplica a la exportación definitiva de bienes y a los servicios prestados desde Nicaragua a entidades no residentes utilizados exclusivamente en el exterior.\n• Beneficio Tributario: La venta se factura formalmente al 0% de IVA, pero la empresa conservará el PLENO DERECHO de acreditar o solicitar a la DGI la devolución en efectivo del IVA soportado en las compras locales e importaciones de materias primas e insumos productivos."
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Mecánica Contable: Débito Fiscal vs. Crédito Fiscal",
        texto: "• 2154 IVA Débito Fiscal (Pasivo Corriente): Es el 15% cobrado a los clientes. Es dinero recaudado que pertenece al fisco.\n• 1171 IVA Crédito Fiscal (Activo Corriente): Es el 15% pagado a proveedores en facturas timbradas con RUC vinculadas a actividades gravadas.\n• Liquidación Mensual: Al 30 o 31 de cada mes se confrontan ambas cuentas. Si Débito > Crédito = Impuesto a pagar a la DGI. Si Crédito > Débito = Saldo a favor para compensar en los meses posteriores.",
        citas: ["LCT-ART108"]
      },
      {
        tipo: "parrafo",
        texto: "2. Declaración y Pago en la Ventanilla Electrónica Tributaria (VET):\nEl período de liquidación del IVA en Nicaragua es mensual calendario. La declaración jurada y el pago definitivo deben presentarse electrónicamente en la plataforma VET de la DGI (Formulario DGI-01) a más tardar el día cinco (5) del mes subsiguiente al período fiscal liquidado. El retraso genera multas y recargos moratorios según el Código Tributario."
      }
    ],
    ejemplos: [
      {
        titulo: "Compra de Mercadería Gravada al Crédito",
        enunciado: "La empresa comercial 'Distribuciones Tipitapa S.A.' adquiere al crédito a 30 días con un mayorista local mercaderías gravadas por un valor de C$ 50,000.00 más el 15% de IVA (C$ 7,500.00).",
        explicacion: "1. Subtotal mercadería: C$ 50,000.00 (entra a inventarios en el Debe).\n2. IVA 15% (Crédito Fiscal Acreditable): C$ 7,500.00 (se registra en el Debe como activo exigible a favor).\n3. Pasivo comercial con Proveedores Nacionales: C$ 57,500.00 (se acredita en el Haber).",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías", debe: 50000.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal (Acreditable 15%)", debe: 7500.00, haber: 0 },
          { cuenta: "21211 - Proveedores Nacionales", debe: 0, haber: 57500.00 }
        ]
      },
      {
        titulo: "Venta al Contado Combinada: Productos Gravados y Exentos de Canasta Básica",
        enunciado: "Un supermercado en Managua realiza una venta al contado con factura timbrada por DGI que contiene: C$ 20,000.00 en artículos gravados al 15% (detergentes, cosméticos, enlatados) y C$ 15,000.00 en productos exentos de la canasta básica (arroz 80/20, frijoles y huevos). El cliente cancela con tarjeta bancaria recibiéndose en la cuenta comercial.",
        explicacion: "1. Subtotal gravado 15%: C$ 20,000.00 -> IVA 15% generado: C$ 3,000.00.\n2. Subtotal exento de canasta básica: C$ 15,000.00 -> IVA: C$ 0.00.\n3. Total cobrado al cliente y depositado en banco: C$ 20,000 + 3,000 + 15,000 = C$ 38,000.00.",
        asiento: [
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 38000.00, haber: 0 },
          { cuenta: "41111 - Venta de Mercaderías (Artículos Gravados 15%)", debe: 0, haber: 20000.00 },
          { cuenta: "41111 - Venta de Mercaderías (Canasta Básica Exenta)", debe: 0, haber: 15000.00 },
          { cuenta: "21541 - IVA Débito Fiscal por Pagar (15%)", debe: 0, haber: 3000.00 }
        ]
      },
      {
        titulo: "Asiento de Liquidación Mensual del IVA ante la DGI",
        enunciado: "Al cierre del mes de septiembre, la balanza de comprobación muestra: saldo acreedor en la cuenta '2154 IVA Débito Fiscal' por C$ 45,000.00 y saldo deudor en '1171 IVA Crédito Fiscal' por C$ 32,000.00. Se elabora el asiento de liquidación y se entera el saldo a pagar a la DGI mediante cheque bancario.",
        explicacion: "1. Para cancelar ambas cuentas, se carga en el Debe '2154 IVA Débito Fiscal' por C$ 45,000.00 y se acredita en el Haber '1171 IVA Crédito Fiscal' por C$ 32,000.00.\n2. La diferencia aritmética (C$ 45,000 - C$ 32,000 = C$ 13,000.00) representa el impuesto líquido que se entera a la DGI mediante débito bancario.",
        asiento: [
          { cuenta: "21541 - IVA Débito Fiscal por Pagar (Cancelación mes)", debe: 45000.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal Acreditable (Compensación)", debe: 0, haber: 32000.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago DGI)", debe: 0, haber: 13000.00 }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-fisc-u1-q1",
        pregunta: "¿Cuál es la alícuota general del Impuesto al Valor Agregado (IVA) establecida en el Art. 107 de la Ley 822 de Nicaragua?",
        opciones: [
          "10%",
          "12%",
          "15%",
          "18%"
        ],
        respuestaCorrecta: 2,
        explicacion: "El artículo 107 de la Ley de Concertación Tributaria (LCT) fija la alícuota general del IVA en un 15% en el territorio nacional."
      },
      {
        id: "bas-fisc-u1-q2",
        pregunta: "Si el precio de venta de un artículo con IVA incluido es de C$ 11,500.00, ¿cuál es el subtotal neto del bien y el IVA correspondiente?",
        opciones: [
          "Subtotal: C$ 9,775.00 e IVA: C$ 1,725.00",
          "Subtotal: C$ 10,000.00 e IVA: C$ 1,500.00",
          "Subtotal: C$ 10,200.00 e IVA: C$ 1,300.00",
          "Subtotal: C$ 11,000.00 e IVA: C$ 500.00"
        ],
        respuestaCorrecta: 1,
        explicacion: "Para desglosar el IVA incluido se divide entre 1.15: Subtotal = C$ 11,500 / 1.15 = C$ 10,000.00. IVA = C$ 10,000 × 15% = C$ 1,500.00."
      },
      {
        id: "bas-fisc-u1-q3",
        pregunta: "¿Qué tratamiento fiscal recibe el IVA pagado en compras de insumos por una empresa que comercializa exclusivamente productos exentos (ej. arroz y frijoles)?",
        opciones: [
          "Se acredita al 100% como saldo a favor ante la DGI",
          "La DGI emite devolución en cheque de gerencia en 5 días",
          "NO es acreditable contra el fisco; se registra como mayor costo del producto o gasto del período",
          "Se traslada obligatoriamente como débito fiscal a los clientes"
        ],
        respuestaCorrecta: 2,
        explicacion: "Bajo la Ley 822, las operaciones exentas no dan derecho al crédito fiscal de IVA. El IVA pagado en sus costos e insumos no se puede acreditar y debe absorberse como gasto o costo."
      },
      {
        id: "bas-fisc-u1-q4",
        pregunta: "¿Qué beneficio tributario sustancial tienen las exportaciones calificadas con Tasa Cero (0%) según el Art. 109 de la LCT?",
        opciones: [
          "No pagan salarios a los trabajadores",
          "Facturan al 0% de IVA y conservan el derecho de solicitar la acreditación o devolución del IVA pagado en insumos",
          "Están exentas de presentar libros contables al Registro Mercantil",
          "No declaran ante la DGI durante cinco años"
        ],
        respuestaCorrecta: 1,
        explicacion: "La tasa 0% en exportaciones permite facturar sin IVA al comprador exterior y habilita a recuperar o acreditar todo el IVA soportado en la cadena productiva nacional."
      },
      {
        id: "bas-fisc-u1-q5",
        pregunta: "¿En qué fecha límite mensual debe presentarse la declaración y pago del IVA (Formulario DGI-01) en la VET?",
        opciones: [
          "El último día hábil del mes en curso",
          "A más tardar el día cinco (5) del mes siguiente al período liquidado",
          "Dentro de los primeros quince (15) días del mes subsiguiente",
          "Cada seis meses de forma acumulada"
        ],
        respuestaCorrecta: 1,
        explicacion: "De acuerdo con el calendario tributario de la DGI y la LCT, el IVA mensual se declara y paga a más tardar el día cinco (5) del mes siguiente."
      },
      {
        id: "bas-fisc-u1-q6",
        pregunta: "Si durante el mes una entidad generó un IVA Débito Fiscal de C$ 50,000 y acumuló un IVA Crédito Fiscal de C$ 68,000, ¿cuál es el resultado de la liquidación?",
        opciones: [
          "Impuesto a pagar a la DGI por C$ 18,000.00",
          "Saldo a favor del contribuyente por C$ 18,000.00 compensable en los siguientes meses",
          "Pérdida contable no compensable de C$ 68,000.00",
          "Multa tributaria por exceso de compras"
        ],
        respuestaCorrecta: 1,
        explicacion: "Al ser el Crédito Fiscal mayor que el Débito Fiscal (68,000 - 50,000 = 18,000), se genera un saldo a favor que permanece en el activo para acreditarse en futuros períodos."
      },
      {
        id: "bas-fisc-u1-q7",
        pregunta: "¿Cuál de los siguientes productos de consumo masivo está EXENTO del pago de IVA según el Art. 127 de la LCT?",
        opciones: [
          "Refrescos carbonatados embotellados",
          "Arroz de grano entero 80/20 y frijol rojo",
          "Llantas de vehículos comerciales",
          "Perfumes y cosméticos importados"
        ],
        respuestaCorrecta: 1,
        explicacion: "El arroz 80/20, frijoles, huevos, leche fluida y sal forman parte de la lista básica de bienes primarios exentos de IVA del Art. 127 de la Ley 822."
      },
      {
        id: "bas-fisc-u1-q8",
        pregunta: "¿Qué naturaleza contable tienen las cuentas '1171 IVA Crédito Fiscal' y '2154 IVA Débito Fiscal' respectivamente?",
        opciones: [
          "Ambas son cuentas de Patrimonio con saldo acreedor",
          "IVA Crédito es Deudora (Activo) e IVA Débito es Acreedora (Pasivo)",
          "IVA Crédito es de Gasto e IVA Débito es de Ingreso",
          "Ambas son cuentas de Resultados Nominales"
        ],
        respuestaCorrecta: 1,
        explicacion: "El IVA Crédito Fiscal es un activo a favor (naturaleza deudora) y el IVA Débito Fiscal es una obligación fiduciaria por pagar al fisco (naturaleza acreedora)."
      }
    ]
  },

  // =========================================================================
  // UNIDAD 2: SISTEMA DE RETENCIONES EN LA FUENTE DEL IR (1% AL 20%)
  // =========================================================================
  {
    id: "bas-fisc-u2",
    numero: 2,
    titulo: "Sistema de Retenciones en la Fuente del IR",
    subtitulo: "Marco del Art. 87 LCT: Rol de Agente Retenedor, retenciones a cuenta vs. definitivas y tabla de alícuotas (1% al 20%)",
    tiempoLectura: "24 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: "La Retención en la Fuente es el mecanismo anticipado de recaudación mediante el cual el Estado nicaragüense asegura el cobro expedito del Impuesto sobre la Renta (IR). Al momento de pagar o acreditar una obligación por la compra de bienes o contratación de servicios, el comprador retiene un porcentaje legal y lo entera directamente a la DGI en nombre del proveedor."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "El Agente de Retención y el Umbral Mínimo (Art. 87 LCT)",
        texto: "• Agente de Retención: Las personas jurídicas, personas naturales con negocios formalmente designadas y entidades estatales están obligadas a practicar retenciones y son solidariamente responsables ante el fisco por los montos no retenidos.\n• Umbral Mínimo: La retención se aplica a pagos o compras cuyo monto sea igual o superior a C$ 1,000.00 córdobas.\n• Regla Fundamental de Base Imponible: La retención se calcula SIEMPRE sobre el subtotal bruto del bien o servicio, NUNCA sobre el total que incluye el IVA.",
        citas: ["LCT-ART87"]
      },
      {
        tipo: "parrafo",
        texto: "1. Retenciones 'A Cuenta' vs. Retenciones 'Definitivas':\n• Retenciones a Cuenta (Anticipos Acreditables): Se aplican a contribuyentes residentes en el país. El dinero retenido constituye un anticipo del IR del ejercicio que el proveedor deducirá en su declaración anual (Formulario IR Anual).\n• Retenciones Definitivas: Cancelan totalmente la obligación tributaria del perceptor sin que esté obligado a presentar declaración anual por esa renta (ej. pagos a no residentes en el exterior o dividendos de capital)."
      },
      {
        tipo: "parrafo",
        texto: "2. Las Seis Alícuotas de Retención en la Fuente en Nicaragua:\n\n• 1.0% - Bienes Agropecuarios Primarios y Bolsas Agropecuarias (BAGSA):\nAplica a la compra directa de granos básicos, ganado en pie, café en pergamino y transacciones negociadas en bolsas agropecuarias autorizadas por la Ley 822.\n\n• 2.0% - Compra General de Bienes Muebles y Servicios Generales:\nAlícuota general aplicada a adquisiciones de mercaderías, repuestos, suministros y servicios prestados por empresas jurídicas o personas con actividad empresarial formal (ej. mantenimiento, transporte de carga, fumigación).\n\n• 5.0% - Contratos de Obras Civiles y Arrendamientos Comerciales:\nAplica a contratos de construcción, mejoras edilicias, remodelaciones y arrendamiento de bienes inmuebles destinados a fines comerciales o industriales.\n\n• 10.0% - Servicios Profesionales y Técnicos de Personas Naturales:\nAplica a servicios profesionales independientes (contadores, auditores, abogados, ingenieros, médicos, asesores) prestados por personas naturales residentes sin personal bajo su cargo, así como al pago de Dietas a juntas directivas.\n\n• 15.0% - Rentas de Capital y Ganancias de Capital:\nRetención definitiva que grava la distribución de dividendos y participaciones de utilidades a socios (Art. 89 LCT), así como intereses bancarios generados por certificados de depósito superiores a plazos establecidos.\n\n• 20.0% - Pagos por Servicios y Asesorías a No Residentes (Extranjeros):\nRetención definitiva aplicable a pagos transferidos al exterior por servicios técnicos, consultorías internacionales, cánones y licencias de software cuando el beneficiario foráneo no posee establecimiento permanente en Nicaragua."
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Comprobante de Retención Oficial",
        texto: "Al practicar cualquier retención, la empresa debe entregar al proveedor el Comprobante de Retención timbrado por la DGI dentro de los siguientes tres días hábiles. El proveedor necesita este documento físico o electrónico para acreditar legalmente el impuesto ante los auditores fiscales.",
        citas: []
      }
    ],
    ejemplos: [
      {
        titulo: "Compra de Granos Básicos a Productor Agrícola (Retención 1%)",
        enunciado: "Una empresa procesadora adquiere un lote de frijol rojo a un productor agrícola en Matagalpa por valor de C$ 25,000.00. Siendo un producto agropecuario primario exento de IVA, se efectúa la retención del 1% (Art. 87 LCT) y se cancela con cheque.",
        explicacion: "1. Subtotal compra: C$ 25,000.00.\n2. Retención de IR 1%: C$ 25,000.00 × 1% = C$ 250.00.\n3. Monto neto cancelado al agricultor: C$ 25,000.00 - C$ 250.00 = C$ 24,750.00.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Materia Prima)", debe: 25000.00, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (1% Agro)", debe: 0, haber: 250.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 24750.00 }
        ]
      },
      {
        titulo: "Pago de Mantenimiento a Empresa Técnica (Retención 2% DGI y 1% ALMA)",
        enunciado: "Se contrata el mantenimiento correctivo del sistema de climatización a 'Servicios Técnicos Clima S.A.' por C$ 8,000.00 más el 15% de IVA (C$ 1,200.00). Total factura C$ 9,200.00. Se practican las retenciones de ley y se gira transferencia bancaria.",
        explicacion: "1. Subtotal servicio: C$ 8,000.00.\n2. IVA 15%: C$ 1,200.00.\n3. Retención 2% DGI (sobre subtotal): C$ 8,000 × 2% = C$ 160.00.\n4. Retención 1% IMI Alcaldía (sobre subtotal): C$ 8,000 × 1% = C$ 80.00.\n5. Neto a transferir al proveedor: C$ 9,200.00 - C$ 160.00 - C$ 80.00 = C$ 8,960.00.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Mantenimiento)", debe: 8000.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal Acreditable (15%)", debe: 1200.00, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (2%)", debe: 0, haber: 160.00 },
          { cuenta: "21551 - Retención Municipal IMI por Pagar (1%)", debe: 0, haber: 80.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 8960.00 }
        ]
      },
      {
        titulo: "Pago de Honorarios a Auditor Externo Independiente (Retención 10%)",
        enunciado: "El Lic. Juan Mendoza (Contador Público Autorizado que opera como persona natural residente) presenta cuenta de cobro por servicios de auditoría externa por C$ 18,000.00. Siendo servicio profesional de persona natural, se aplica la retención del 10% de IR (Art. 87 LCT) y 1% de retención municipal.",
        explicacion: "1. Honorarios brutos: C$ 18,000.00.\n2. Retención 10% IR DGI: C$ 18,000 × 10% = C$ 1,800.00.\n3. Retención 1% IMI Alcaldía: C$ 18,000 × 1% = C$ 180.00.\n4. Cheque neto entregado al auditor: C$ 18,000 - C$ 1,800 - C$ 180 = C$ 16,020.00.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Honorarios Auditoría)", debe: 18000.00, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (10% Servicios Prof.)", debe: 0, haber: 1800.00 },
          { cuenta: "21551 - Retención Municipal IMI por Pagar (1%)", debe: 0, haber: 180.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 16020.00 }
        ]
      },
      {
        titulo: "Pago de Licencia de Software a Proveedor No Residente (Retención Definitiva 20%)",
        enunciado: "La empresa liquida el uso anual de su plataforma ERP a una firma tecnológica radicada en el extranjero sin establecimiento en Nicaragua por C$ 36,600.00 córdobas (equivalente a US$ 1,000.00 al cambio oficial). Se practica la retención definitiva del 20% sobre rentas de no residentes.",
        explicacion: "1. Valor bruto convenido: C$ 36,600.00.\n2. Retención definitiva 20% No Residentes (Art. 87 LCT): C$ 36,600.00 × 20% = C$ 7,320.00.\n3. Transferencia bancaria internacional enviada: C$ 36,600.00 - C$ 7,320.00 = C$ 29,280.00.\nLa empresa entera los C$ 7,320.00 a la DGI en el formulario de no residentes.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Sistemas y Software)", debe: 36600.00, haber: 0 },
          { cuenta: "21531 - Retención Definitiva IR No Residentes (20%)", debe: 0, haber: 7320.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 29280.00 }
        ]
      },
      {
        titulo: "Contrato de Construcción de Obra Civil y Retención 5%",
        enunciado: "La empresa Inmobiliaria Las Colinas S.A. contrata a una constructora para la edificación de un local comercial por C$ 200,000.00 sin IVA. Se aplica la retención del 5% sobre el valor del contrato de obra civil y se emite el comprobante de retención correspondiente.",
        explicacion: "1. Valor del contrato de obra civil: C$ 200,000.00.\n2. Retención 5% IR DGI (Art. 87 LCT): C$ 200,000.00 × 5% = C$ 10,000.00.\n3. Pago neto a la constructora: C$ 200,000.00 - C$ 10,000.00 = C$ 190,000.00.",
        asiento: [
          { cuenta: "12111 - Construcciones en Proceso (Obra Civil Local)", debe: 200000.00, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (5% Obras Civiles)", debe: 0, haber: 10000.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 190000.00 }
        ]
      },
      {
        titulo: "Reparto de Dividendos a Socios (Retención Definitiva 15%)",
        enunciado: "La sociedad Productora Agropecuaria del Norte S.A. distribuye dividendos de utilidades del ejercicio a sus socios por C$ 120,000.00. Al tratarse de rentas de capital, se aplica la retención definitiva del 15% y no procede declaración anual adicional por esa renta.",
        explicacion: "1. Dividendos brutos repartidos: C$ 120,000.00.\n2. Retención definitiva 15% Rentas de Capital (Art. 89 LCT): C$ 120,000.00 × 15% = C$ 18,000.00.\n3. Reparto neto en efectivo a los socios: C$ 120,000.00 - C$ 18,000.00 = C$ 102,000.00.\n4. La empresa entera los C$ 18,000.00 a la DGI como retención definitiva que cancela la obligación del socio por esta renta.",
        asiento: [
          { cuenta: "31411 - Utilidades Retenidas para Distribución", debe: 120000.00, haber: 0 },
          { cuenta: "21531 - Retención Definitiva IR Dividendos (15%)", debe: 0, haber: 18000.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 102000.00 }
        ]
      },
      {
        titulo: "Caso Práctico Integral Mixto: Declaración Mensual de Retenciones ante la DGI (VET)",
        enunciado: "Durante el mes de abril, la empresa Distribuciones Centroamérica S.A. realiza cinco operaciones sujetas a retención en la fuente: (1) compra de frijol rojo a productor agrícola por C$ 50,000.00; (2) compra de repuestos y suministros a empresa local por C$ 40,000.00; (3) honorarios de asesoría jurídica a abogado persona natural por C$ 25,000.00; (4) arrendamiento de local comercial por C$ 60,000.00; y (5) reparto de dividendos a socios por C$ 40,000.00. Se debe liquidar y declarar el total de retenciones mensuales ante la DGI mediante la plataforma VET a más tardar el día 15 del mes subsiguiente.",
        explicacion: "1. Retención 1% Agropecuario/BAGSA: C$ 50,000.00 × 1% = C$ 500.00.\n2. Retención 2% Bienes muebles y servicios generales: C$ 40,000.00 × 2% = C$ 800.00.\n3. Retención 10% Servicios profesionales de persona natural: C$ 25,000.00 × 10% = C$ 2,500.00.\n4. Retención 5% Arrendamiento comercial y obras civiles: C$ 60,000.00 × 5% = C$ 3,000.00.\n5. Retención definitiva 15% Rentas de capital/dividendos: C$ 40,000.00 × 15% = C$ 6,000.00.\n6. Total a declarar y enterar ante la DGI (VET): C$ 500 + 800 + 2,500 + 3,000 + 6,000 = C$ 12,800.00.\n7. Se entrega a cada proveedor y socio el Comprobante de Retención timbrado por la DGI dentro de los tres días hábiles siguientes al pago.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Frijol Rojo)", debe: 50000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Administración (Repuestos y Suministros)", debe: 40000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Administración (Honorarios Jurídicos)", debe: 25000.00, haber: 0 },
          { cuenta: "12311 - Arrendamiento de Local Comercial Pagado por Adelantado", debe: 60000.00, haber: 0 },
          { cuenta: "31411 - Utilidades Retenidas para Distribución (Dividendos)", debe: 40000.00, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar Mes Abril", debe: 0, haber: 12800.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago Neto a Proveedores y Socios)", debe: 0, haber: 202200.00 }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-fisc-u2-q1",
        pregunta: "¿Cuál es el monto mínimo general de compra de bienes o servicios a partir del cual es obligatorio practicar retención en la fuente?",
        opciones: [
          "A partir de C$ 500.00 córdobas",
          "A partir de C$ 1,000.00 córdobas antes de IVA",
          "A partir de C$ 5,000.00 córdobas",
          "A partir de C$ 10,000.00 córdobas"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Art. 87 de la LCT fija el umbral mínimo de retención en la fuente en compras mayores o iguales a C$ 1,000.00 córdobas sin incluir el IVA."
      },
      {
        id: "bas-fisc-u2-q2",
        pregunta: "¿Qué porcentaje de retención en la fuente de IR debe aplicarse a una persona jurídica por la compra local de repuestos y mercaderías muebles?",
        opciones: [
          "1.0%",
          "2.0%",
          "5.0%",
          "10.0%"
        ],
        respuestaCorrecta: 1,
        explicacion: "La compra general de bienes muebles corporales a personas jurídicas o con actividad mercantil está sujeta a una alícuota de retención de IR del 2.0%."
      },
      {
        id: "bas-fisc-u2-q3",
        pregunta: "Si un abogado persona natural residente cobra C$ 30,000.00 por asesoría jurídica independiente, ¿cuál es el monto exacto de la retención de IR según el Art. 87 LCT?",
        opciones: [
          "C$ 600.00 (2%)",
          "C$ 1,500.00 (5%)",
          "C$ 3,000.00 (10%)",
          "C$ 6,000.00 (20%)"
        ],
        respuestaCorrecta: 2,
        explicacion: "Los servicios profesionales prestados por personas naturales residentes están sujetos a una retención del 10.0% de IR: C$ 30,000 × 10% = C$ 3,000.00."
      },
      {
        id: "bas-fisc-u2-q4",
        pregunta: "¿Qué porcentaje de retención definitiva de IR grava los pagos por servicios técnicos o licencias de software girados a proveedores del exterior (No Residentes)?",
        opciones: [
          "2.0%",
          "10.0%",
          "15.0%",
          "20.0%"
        ],
        respuestaCorrecta: 3,
        explicacion: "La legislación tributaria de Nicaragua grava con el 20.0% de retención definitiva los pagos a no residentes por servicios técnicos y regalías."
      },
      {
        id: "bas-fisc-u2-q5",
        pregunta: "¿Cuál es la alícuota de retención en la fuente aplicable a la compra de granos básicos directamente a un productor agrícola en Nicaragua?",
        opciones: [
          "1.0%",
          "2.0%",
          "5.0%",
          "10.0%"
        ],
        respuestaCorrecta: 0,
        explicacion: "Las compras de bienes agropecuarios primarios a productores nacionales están gravadas con una tarifa preferencial de retención del 1.0%."
      },
      {
        id: "bas-fisc-u2-q6",
        pregunta: "¿Sobre qué base monetaria debe calcularse obligatoriamente la retención en la fuente del IR?",
        opciones: [
          "Sobre el total facturado que incluye el 15% de IVA",
          "Exclusivamente sobre el subtotal bruto del bien o servicio antes de IVA",
          "Sobre la ganancia neta estimada que reporta el proveedor",
          "Sobre el costo histórico del inventario"
        ],
        respuestaCorrecta: 1,
        explicacion: "Tanto las retenciones de la DGI como las de la Alcaldía se calculan de manera estricta sobre el subtotal facturado sin incluir el IVA."
      },
      {
        id: "bas-fisc-u2-q7",
        pregunta: "¿Cuál es la alícuota de retención aplicable a contratos de construcción y obras civiles según la normativa de la DGI?",
        opciones: [
          "1.0%",
          "2.0%",
          "5.0%",
          "10.0%"
        ],
        respuestaCorrecta: 2,
        explicacion: "Las obras civiles y contratos de construcción física están regulados con una alícuota de retención en la fuente del 5.0%."
      },
      {
        id: "bas-fisc-u2-q8",
        pregunta: "¿Qué diferencia a una retención 'a cuenta' de una retención 'definitiva'?",
        opciones: [
          "La retención a cuenta nunca se entrega al Estado",
          "La retención a cuenta es un anticipo deducible en la declaración anual del contribuyente; la definitiva cancela la obligación sin declaración posterior",
          "La retención definitiva solo aplica a compras menores de C$ 1,000",
          "No existe ninguna diferencia técnica entre ambas"
        ],
        respuestaCorrecta: 1,
        explicacion: "Las retenciones a cuenta anticipan el impuesto anual deducible en el formulario del IR, mientras que las definitivas liberan formalmente al sujeto pasivo de tributación posterior por esa renta."
      },
      {
        id: "bas-fisc-u2-q9",
        pregunta: "¿Qué alícuota de retención en la fuente aplica al pago de un contrato de arrendamiento de local comercial o de obra civil?",
        opciones: [
          "1.0%",
          "2.0%",
          "5.0%",
          "10.0%"
        ],
        respuestaCorrecta: 2,
        explicacion: "Los contratos de obras civiles y arrendamientos comerciales están sujetos a una retención en la fuente del 5.0% sobre el subtotal sin IVA."
      },
      {
        id: "bas-fisc-u2-q10",
        pregunta: "¿Qué porcentaje de retención definitiva grava el reparto de dividendos y rentas de capital a los socios de una sociedad nicaragüense?",
        opciones: [
          "5.0%",
          "10.0%",
          "15.0%",
          "20.0%"
        ],
        respuestaCorrecta: 2,
        explicacion: "Las rentas de capital y dividendos distribuidos a socios llevan una retención definitiva del 15.0% (Art. 89 LCT) que cancela la obligación por esa renta."
      },
      {
        id: "bas-fisc-u2-q11",
        pregunta: "En el caso práctico mixto mensual, ¿cuál es el monto total que la empresa debe declarar y enterar ante la DGI (VET) por las cinco operaciones de retención?",
        opciones: [
          "C$ 5,800.00",
          "C$ 12,800.00",
          "C$ 15,000.00",
          "C$ 202,200.00"
        ],
        respuestaCorrecta: 1,
        explicacion: "Suma de retenciones: C$ 500 (1%) + C$ 800 (2%) + C$ 2,500 (10%) + C$ 3,000 (5%) + C$ 6,000 (15%) = C$ 12,800.00 totales a declarar ante la DGI mediante VET."
      }
    ]
  },

  // =========================================================================
  // UNIDAD 3: TRIBUTOS MUNICIPALES (IMI 1% Y MATRÍCULA)
  // =========================================================================
  {
    id: "bas-fisc-u3",
    numero: 3,
    titulo: "Impuestos Municipales en Nicaragua (IMI)",
    subtitulo: "Plan de Arbitrios Municipal, hecho generador del IMI 1%, retenciones locales y Matrícula Anual",
    tiempoLectura: "18 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: "Toda entidad económica que ejerza actividades de comercio, industria o servicios en Nicaragua está sujeta a la potestad tributaria de la municipalidad en cuya circunscripción territorial opera, rigiéndose por el Plan de Arbitrios del Municipio de Managua (Decreto No. 10-91) o por el Plan de Arbitrios para los demás municipios de la República (Decreto No. 455)."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "El Impuesto Municipal sobre Ingresos (IMI 1%)",
        texto: "• Hecho Generador: Grava los ingresos brutos devengados o percibidos mensualmente por la venta de bienes o prestación de servicios dentro del término municipal.\n• Alícuota: 1.0% sobre los ingresos netos de ventas (excluyendo el 15% de IVA).\n• Plazo de Declaración y Pago: Debe presentarse y enterarse obligatoriamente dentro de los primeros quince (15) días del mes calendario subsiguiente en las cajas recaudadoras de la Alcaldía correspondiente.",
        citas: ["PLAN-ARB-IMI"]
      },
      {
        tipo: "parrafo",
        texto: "1. Retención Municipal del 1% (Anticipo de IMI):\nLas empresas domiciliadas en el municipio deben actuar como agentes retenedores locales cuando compran bienes o servicios a otros contribuyentes. Esta retención del 1% de IMI se descuenta de la factura del proveedor y se declara ante la comuna. Para el proveedor que la sufre, representa un crédito fiscal municipal deducible del IMI a pagar al final del mes."
      },
      {
        tipo: "parrafo",
        texto: "2. Matrícula Anual de Negocios (Licencia Comercial):\nEs la autorización municipal obligatoria para el funcionamiento legal de un establecimiento comercial, bancario o industrial:\n• Período de Pago: Debe renovarse y cancelarse en el mes de ENERO de cada año.\n• Base de Cálculo: Equivale al dos por ciento (2.0%) calculado sobre el promedio mensual de los ingresos brutos devengados durante los últimos tres meses del año anterior (octubre, noviembre y diciembre), o en su defecto, sobre las pautas tarifarias del Plan de Arbitrios municipal."
      },
      {
        tipo: "parrafo",
        texto: "La Alcaldía de Managua (ALMA), mediante el Decreto No. 10-91 (Plan de Arbitrios Municipal) y el Acuerdo No. 11-93, establece la Tasa Mensual por Servicio de Recolección de Basura para todos los contribuyentes inscritos en el Registro Contable Municipal. Esta tasa se declara conjuntamente con el IMI 1% y debe presentarse y pagarse a más tardar el día quince (15) del mes calendario subsiguiente al período liquidado. Cuando el contribuyente registre ventas o ingresos brutos mensuales de C$ 0.00, igualmente debe declarar en cero y pagar la tarifa mínima de C$ 75.00 para evitar multas municipales y mantener vigente su Solvencia Municipal."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Tasa Mensual de Recolección de Basura ALMA (Decreto 10-91 / Acuerdo 11-93)",
        texto: "Tarifa Mensual por Rango de Ingresos Brutos Mensuales (Contribuyentes de Registros Contables):\n• C$ 0.00 a C$ 25,000.00: C$ 75.00\n• C$ 25,000.01 a C$ 150,000.00: C$ 250.00\n• C$ 150,000.01 a C$ 300,000.00: C$ 500.00\n• C$ 300,000.01 o más: C$ 750.00\n• Tarifa especial por clasificación o volumen de residuos generados: C$ 1,000.00\nPlazo: se declara y paga junto con el IMI 1% dentro de los primeros 15 días del mes siguiente. Con ventas de C$ 0.00 se declara en cero y se paga el mínimo de C$ 75.00 para evitar multas y conservar la Solvencia Municipal.",
        citas: ["PLAN-ARB-IMI", "ALMA-ACUERDO-11-93"]
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Deducibilidad Fiscal del IMI y Matrícula",
        texto: "Tanto el Impuesto Municipal sobre Ingresos (IMI 1%) como la Matrícula Anual pagados legalmente a las alcaldías constituyen tributos deducibles como Gastos de Operación para fines de la determinación del Impuesto sobre la Renta anual (Art. 39 numeral 3 de la Ley 822).",
        citas: []
      }
    ],
    ejemplos: [
      {
        titulo: "Provisión y Liquidación Mensual del IMI 1% (Alcaldía de Managua)",
        enunciado: "Una empresa comercial ubicada en Managua factura ingresos netos por ventas en el mes de agosto por C$ 450,000.00 (sin incluir IVA). Durante el mes, clientes que son agentes retenedores municipales le aplicaron retenciones del 1% por un total de C$ 3,000.00 respaldadas con constancias oficiales. Se liquida el IMI a pagar ante ALMA.",
        explicacion: "1. Ingresos brutos imponibles: C$ 450,000.00.\n2. IMI Generado (1% de C$ 450,000): C$ 4,500.00 (Gasto de Administración tributario).\n3. Menos anticipos de retenciones del 1% sufridas en el mes: C$ 3,000.00.\n4. Saldo líquido a pagar con cheque en cajas de ALMA: C$ 4,500.00 - C$ 3,000.00 = C$ 1,500.00.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Impuesto Municipal IMI 1%)", debe: 4500.00, haber: 0 },
          { cuenta: "11731 - Anticipos de Retención IMI 1% (Crédito Alcaldía)", debe: 0, haber: 3000.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago ALMA)", debe: 0, haber: 1500.00 }
        ]
      },
      {
        titulo: "Cálculo y Contabilización de la Matrícula Municipal Anual en Enero",
        enunciado: "Para liquidar su matrícula municipal en enero, una empresa presenta sus ingresos brutos del último trimestre del año inmediato anterior: Octubre C$ 300,000.00; Noviembre C$ 350,000.00; Diciembre C$ 400,000.00. Se calcula la cuota del 2% del promedio y se cancela con cheque bancario.",
        explicacion: "1. Suma de ingresos 3 meses: C$ 300,000 + 350,000 + 400,000 = C$ 1,050,000.00.\n2. Promedio mensual de ventas: C$ 1,050,000.00 / 3 = C$ 350,000.00.\n3. Matrícula Anual (2% sobre promedio mensual): C$ 350,000.00 × 2% = C$ 7,000.00.\nSe registra como gasto de operación del ejercicio contra bancos.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (Matrícula Municipal Anual)", debe: 7000.00, haber: 0 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 0, haber: 7000.00 }
        ]
      },
      {
        titulo: "Declaración Mensual ALMA: IMI 1% + Tasa de Basura + Retenciones IMI Sufridas",
        enunciado: "La empresa Ferretería El Barrio S.A. ubicada en Managua reporta en el mes de septiembre ingresos brutos de ventas por C$ 200,000.00 sin IVA. Durante el mes, clientes agentes de retención municipal le aplicaron retenciones del 1% de IMI por C$ 1,200.00 debidamente constanciaadas. Su rango de ingresos brutos mensuales la ubica en la tarifa de C$ 500.00 de la Tasa de Basura de ALMA. Se liquida la declaración mensual conjunta ante ALMA.",
        explicacion: "1. Ingresos brutos imponibles IMI: C$ 200,000.00.\n2. IMI Generado (1%): C$ 200,000.00 × 1% = C$ 2,000.00.\n3. Tasa Mensual de Basura ALMA (rango C$ 150,000.01 a C$ 300,000.00): C$ 500.00.\n4. Total de obligaciones municipales del mes: C$ 2,000.00 + C$ 500.00 = C$ 2,500.00.\n5. Menos retenciones IMI 1% sufridas y acreditadas del mes: C$ 1,200.00.\n6. Saldo a pagar en cajas de ALMA: C$ 2,500.00 - C$ 1,200.00 = C$ 1,300.00.\n7. Se declara y paga a más tardar el día 15 de octubre.",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (IMI 1% Mes Septiembre)", debe: 2000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Administración (Tasa de Basura ALMA)", debe: 500.00, haber: 0 },
          { cuenta: "11731 - Anticipos de Retención IMI 1% (Crédito Alcaldía)", debe: 0, haber: 1200.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago ALMA)", debe: 0, haber: 1300.00 }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-fisc-u3-q1",
        pregunta: "¿Cuál es la alícuota del Impuesto Municipal sobre Ingresos (IMI) aplicable a las ventas de bienes y servicios en la mayoría de alcaldías de Nicaragua?",
        opciones: [
          "0.5%",
          "1.0%",
          "1.5%",
          "2.0%"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Plan de Arbitrios Municipal fija en un 1.0% mensual la alícuota del IMI sobre los ingresos brutos percibidos."
      },
      {
        id: "bas-fisc-u3-q2",
        pregunta: "¿Sobre qué base de ingresos se calcula el 1.0% del IMI municipal?",
        opciones: [
          "Sobre el total que incluye el 15% de IVA",
          "Sobre las ventas brutas devengadas o percibidas en el municipio, sin incluir el IVA",
          "Sobre la ganancia neta después del IR anual",
          "Sobre el valor catastral del edificio"
        ],
        respuestaCorrecta: 1,
        explicacion: "El IMI se aplica sobre los ingresos brutos de la operación comercial sin incluir el impuesto al valor agregado."
      },
      {
        id: "bas-fisc-u3-q3",
        pregunta: "¿Cuál es el plazo legal mensual para declarar y pagar el IMI en las cajas recaudadoras de la Alcaldía?",
        opciones: [
          "A más tardar el día cinco (5) del mes",
          "Dentro de los primeros quince (15) días del mes subsiguiente",
          "El último día hábil del año",
          "Cada tres meses"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Plan de Arbitrios establece un plazo de hasta los primeros 15 días del mes siguiente para liquidar el IMI."
      },
      {
        id: "bas-fisc-u3-q4",
        pregunta: "¿En qué mes del año debe liquidarse y pagarse formalmente la Matrícula Anual de Negocios en Nicaragua?",
        opciones: [
          "En el mes de enero",
          "En el mes de marzo junto con el IR",
          "En el mes de junio",
          "En diciembre antes de vacaciones"
        ],
        respuestaCorrecta: 0,
        explicacion: "La Matrícula Municipal obligatoria de funcionamiento comercial debe tramitarse y cancelarse en el mes de enero de cada año."
      },
      {
        id: "bas-fisc-u3-q5",
        pregunta: "¿Cuál es la fórmula para calcular la Matrícula Anual de Negocios en base a los ingresos precedentes?",
        opciones: [
          "1% sobre las ventas de todo el año completo",
          "2% sobre el promedio mensual de ingresos de los meses de octubre, noviembre y diciembre del año anterior",
          "5% sobre el capital social inicial",
          "Un monto fijo de C$ 500 córdobas para todas las empresas"
        ],
        respuestaCorrecta: 1,
        explicacion: "La norma municipal establece la alícuota del 2% sobre el promedio mensual de ventas del último trimestre del año anterior."
      },
      {
        id: "bas-fisc-u3-q6",
        pregunta: "Si una empresa generó C$ 6,000 de IMI en el mes pero sus clientes le retuvieron C$ 4,500 en concepto de IMI municipal, ¿cuánto debe pagar a la Alcaldía?",
        opciones: [
          "C$ 6,000.00",
          "C$ 10,500.00",
          "C$ 1,500.00",
          "C$ 0.00 quedando exento"
        ],
        respuestaCorrecta: 2,
        explicacion: "Las retenciones municipales sufridas son pagos a cuenta: C$ 6,000 (impuesto causado) - C$ 4,500 (anticipos de retención) = C$ 1,500.00 netos a pagar."
      },
      {
        id: "bas-fisc-u3-q7",
        pregunta: "¿Es el pago de impuestos municipales (IMI y Matrícula) deducible para el cálculo del IR anual de actividades económicas de la DGI?",
        opciones: [
          "No, está prohibido deducir tributos locales",
          "Sí, es un gasto de operación deducible de conformidad con el Art. 39 de la Ley 822",
          "Solo si la empresa reporta pérdidas operativas",
          "Solo si se paga con cheque de gerencia"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Art. 39 numeral 3 de la Ley 822 autoriza expresamente la deducción de impuestos, tasas y contribuciones municipales efectivamente pagados."
      },
      {
        id: "bas-fisc-u3-q8",
        pregunta: "¿Qué cuerpo legal regula los tributos municipales en la capital de Nicaragua?",
        opciones: [
          "La Ley de Contrataciones del Estado",
          "El Plan de Arbitrios del Municipio de Managua (Decreto No. 10-91)",
          "El Código Procesal del Trabajo",
          "La Ley General de Bancos"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Decreto No. 10-91 contiene el Plan de Arbitrios del Municipio de Managua que regula el IMI, la matrícula y tasas de servicio local."
      },
      {
        id: "bas-fisc-u3-q9",
        pregunta: "¿Cuál es la tarifa mensual de la Tasa de Recolección de Basura de ALMA para un contribuyente del Registro Contable con ingresos brutos mensuales de C$ 20,000.00?",
        opciones: [
          "C$ 0.00 por no alcanzar el mínimo",
          "C$ 75.00",
          "C$ 250.00",
          "C$ 500.00"
        ],
        respuestaCorrecta: 1,
        explicacion: "Los ingresos brutos mensuales de C$ 0.00 a C$ 25,000.00 corresponden a la tarifa de C$ 75.00 de la Tasa de Basura ALMA (Decreto 10-91 / Acuerdo 11-93)."
      },
      {
        id: "bas-fisc-u3-q10",
        pregunta: "Si una empresa de Managua declara ventas mensuales de C$ 0.00, ¿qué debe hacer respecto de la Tasa de Basura de ALMA?",
        opciones: [
          "No declarar ni pagar nada por estar exenta",
          "Declarar en cero y pagar la tarifa mínima de C$ 75.00 para evitar multas y mantener la Solvencia Municipal",
          "Pagar solamente el IMI 1% sobre ventas cero",
          "Esperar al mes siguiente y declarar acumulado"
        ],
        respuestaCorrecta: 1,
        explicacion: "Aunque los ingresos brutos sean C$ 0.00, el contribuyente de Registros Contables debe declarar en cero y pagar la tarifa mínima de C$ 75.00 de la Tasa de Basura para evitar sanciones y conservar su Solvencia Municipal."
      },
      {
        id: "bas-fisc-u3-q11",
        pregunta: "¿Cuál es el plazo máximo mensual para declarar y pagar conjuntamente el IMI 1% y la Tasa de Basura ante la Alcaldía de Managua?",
        opciones: [
          "El día 5 del mes siguiente",
          "Dentro de los primeros quince (15) días del mes calendario subsiguiente",
          "El último día hábil del trimestre",
          "Cada seis meses"
        ],
        respuestaCorrecta: 1,
        explicacion: "La Tasa de Basura ALMA se declara y paga junto con el IMI 1% dentro de los primeros 15 días del mes siguiente al período liquidado."
      }
    ]
  },
  {
    id: "bas-fisc-u4",
    numero: 4,
    titulo: "Pólizas de Importación (DUCA-D), Liquidación Aduanera DGA y Franquicias",
    subtitulo: "Proceso ante la DGA, valor CIF al tipo de cambio BCN, cascada de impuestos aduaneros (DAI, ISC, TSIM, IVA 15%), Sección 13 NIIF PYMES y franquicias MHCP/DGA",
    tiempoLectura: "30 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: "La Dirección General de Servicios Aduaneros (DGA) es la autoridad que regula el ingreso de mercancías al territorio aduanero nicaragüense. El proceso comienza con la presentación de la Póliza DUCA-D (Documento Único Centroamericano de Declaración de Mercancías) ante la DGA, acompañada de los documentos soporte: Factura Comercial, Bill of Lading / Guía Aérea / Carta de Porte, Certificado de Origen DR-CAFTA/SIECA y Declaración de Valor en Aduana. La DGA revisa la clasificación arancelaria (código SAC), valida el valor en aduana y determina los tributos a ingresar antes de autorizar el despacho o el tránsito de la mercancía."
      },
      {
        tipo: "parrafo",
        texto: "1. Determinación de la Base Imponible Aduanera: El Valor CIF se construye como FOB (precio de la mercancía en origen) más Flete Internacional más Seguro de transporte internacional, expresado en córdobas al tipo de cambio oficial del Banco Central de Nicaragua (BCN) vigente al día del embarque o nacionalización. Sobre esta base CIF se calculan los derechos arancelarios y, posteriormente, el IVA de importación se determina sobre (CIF + DAI + ISC)."
      },
      {
        tipo: "parrafo",
        texto: "2. Cascada de Impuestos en la Póliza Aduanera: Se aplica el DAI (Derechos Arancelarios a la Importación), que es 0% cuando se presenta Certificado de Origen preferencial DR-CAFTA/SIECA o según la tarifa SAC del producto; el ISC (Impuesto Selectivo de Consumo) solo si la mercancía está gravada (bebidas alcohólicas, tabaco, vehículos, combustibles, entre otros); el TSIM o Servicio Aduanero por el trámite de la póliza; y el IVA de Importación al 15% calculado sobre la suma de (CIF + DAI + ISC). Todos estos tributos se liquidan en la póliza DUCA-D antes del despacho de la mercancía."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Fórmula del IVA de Importación",
        texto: "Base imponible del IVA de importación = Valor CIF + DAI + ISC. IVA a pagar en póliza = Base imponible × 15%. Este IVA es un impuesto directo en la frontera y, para contribuyentes del régimen general, constituye IVA Crédito Fiscal acreditables contra el IVA Débito de ventas locales, siempre que cuenten con la póliza timbrada por la DGA como comprobante.",
        citas: ["LCT", "REG-ADUANERO-DGA"]
      },
      {
        tipo: "parrafo",
        texto: "3. Tratamiento Contable (Sección 13 NIIF PYMES - Inventarios): Forman parte del Costo de Inventario el FOB, el flete internacional, el seguro, el DAI no recuperable, el transporte local hasta bodega, los honorarios de la agencia aduanera y el almacenaje. Por su parte, el IVA de Importación del 15% pagado en póliza se registra como Impuesto Acreditable (IVA Crédito Fiscal) en la cuenta 1171 y no forma parte del costo del inventario."
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Diferencia entre Costo de Inventario e Impuesto Acreditable",
        texto: "Costo de inventario (activo): FOB + flete + seguro + DAI + transporte local + agencia aduanera + almacenaje. Impuesto acreditado (activo fiscal): IVA 15% de importación sobre (CIF + DAI + ISC). El IVA pagado en la frontera se abona al crédito fiscal y se compensa contra el débito fiscal de las ventas del mes.",
        citas: []
      },
      {
        tipo: "parrafo",
        texto: "4. Franquicias y Exoneraciones Aduaneras en Nicaragua: La exoneración de DAI e IVA se tramita ante el Ministerio de Hacienda y Crédito Público (MHCP) y se ejecuta por la DGA bajo la Ley 822 (LCT), la Ley 306 de Incentivos Turísticos, la Ley de Zonas Francas y los regímenes del sector agropecuario. La empresa beneficiaria recibe una resolución de franquicia que presenta en la póliza DUCA-D para que la DGA liquide la importación con exoneración total o parcial de tributos, sin que esto afecte el derecho a crédito fiscal cuando la ley lo permita."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Marco Legal de Franquicias Aduaneras",
        texto: "Ley No. 822 (LCT): exoneraciones generales y régimen de franquicias. Ley No. 306: incentivos turísticos con exoneración de impuestos de importación para bienes del proyecto. Ley de Zonas Francas: exoneración de DAI, IVA e ISC para materias primas y equipos de empresas zonales. Sector agropecuario: franquicias para insumos y maquinaria agrícola. Toda exoneración requiere resolución del MHCP y autorización de la DGA.",
        citas: ["LCT", "LEY-306", "LEY-ZONAS-FRANCAS"]
      }
    ],
    ejemplos: [
      {
        titulo: "Liquidación Completa de Póliza de Importación Gravada (DUCA-D)",
        enunciado: "La empresa Importadora del Pacífico S.A. importa un lote de maquinaria con Factura Comercial por US$ 10,000.00 FOB, flete internacional US$ 1,200.00 y seguro US$ 300.00. Tipo de cambio oficial BCN: C$ 36.60 por US$ 1.00. DAI 10% sobre CIF, TSIM C$ 500.00, IVA de importación 15% sobre (CIF + DAI), honorarios de agencia aduanera C$ 1,000.00 con retención del 2% DGI, y transporte local C$ 800.00. Se liquida la póliza y se registra el costo unitario en Kardex para 100 unidades.",
        explicacion: "1. FOB en córdobas: US$ 10,000 × C$ 36.60 = C$ 366,000.00.\n2. Flete: US$ 1,200 × C$ 36.60 = C$ 43,920.00.\n3. Seguro: US$ 300 × C$ 36.60 = C$ 10,980.00.\n4. Valor CIF: C$ 366,000 + C$ 43,920 + C$ 10,980 = C$ 420,900.00.\n5. DAI 10%: C$ 420,900 × 10% = C$ 42,090.00.\n6. TSIM: C$ 500.00.\n7. Base IVA importación: C$ 420,900 + C$ 42,090 = C$ 462,990.00.\n8. IVA 15%: C$ 462,990 × 15% = C$ 69,448.50.\n9. Honorarios agencia aduanera: C$ 1,000.00 con retención 2% = C$ 20.00; neto C$ 980.00.\n10. Transporte local: C$ 800.00.\n11. Costo total inventario: C$ 420,900 + C$ 42,090 + C$ 500 + C$ 980 + C$ 800 = C$ 465,270.00.\n12. Costo unitario en Kardex: C$ 465,270 / 100 = C$ 4,652.70 por unidad.\n13. IVA Crédito Fiscal acreditado: C$ 69,448.50.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Maquinaria Importada)", debe: 465270.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal (Importación 15%)", debe: 69448.50, haber: 0 },
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (2% Agencia Aduanera)", debe: 0, haber: 20.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago DGA y Agencia)", debe: 0, haber: 534698.50 }
        ],
        cuentasT: {
          "11511 - Inventario de Mercaderías": { debe: 465270.00, haber: 0, saldo: "C$ 465,270.00 deudor" },
          "11711 - IVA Crédito Fiscal": { debe: 69448.50, haber: 0, saldo: "C$ 69,448.50 deudor" },
          "11131 - Bancos e Instituciones Financieras": { debe: 0, haber: 534698.50, saldo: "C$ 534,698.50 acreedor" }
        }
      },
      {
        titulo: "Importación bajo DR-CAFTA / SIECA con DAI al 0%",
        enunciado: "La empresa Distribuidora Centro S.A. importa productos de origen centroamericano con Certificado de Origen DR-CAFTA/SIECA por valor FOB de US$ 5,000.00, flete US$ 600.00 y seguro US$ 150.00. Tipo de cambio BCN C$ 36.60. Al acreditarse el origen preferencial, el DAI es 0%. Se aplica solo TSIM y IVA de importación 15% sobre CIF.",
        explicacion: "1. FOB: US$ 5,000 × C$ 36.60 = C$ 183,000.00.\n2. Flete: US$ 600 × C$ 36.60 = C$ 21,960.00.\n3. Seguro: US$ 150 × C$ 36.60 = C$ 5,490.00.\n4. Valor CIF: C$ 183,000 + C$ 21,960 + C$ 5,490 = C$ 210,450.00.\n5. DAI 0% por origen preferencial: C$ 0.00.\n6. TSIM: C$ 300.00.\n7. Base IVA importación: C$ 210,450 + C$ 0 = C$ 210,450.00.\n8. IVA 15%: C$ 210,450 × 15% = C$ 31,567.50.\n9. Costo de inventario: C$ 210,450 + C$ 300 = C$ 210,750.00.\n10. IVA Crédito Fiscal acreditado: C$ 31,567.50.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Origen Preferencial)", debe: 210750.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal (Importación 15%)", debe: 31567.50, haber: 0 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago DGA)", debe: 0, haber: 242317.50 }
        ],
        cuentasT: {
          "11511 - Inventario de Mercaderías": { debe: 210750.00, haber: 0, saldo: "C$ 210,750.00 deudor" }
        }
      },
      {
        titulo: "Importación con ISC + DAI + IVA de Importación",
        enunciado: "La empresa Bebidas Premium S.A. importa bebidas alcohólicas sujetas a ISC con valor FOB US$ 8,000.00, flete US$ 900.00 y seguro US$ 200.00. Tipo de cambio BCN C$ 36.60. DAI 15% sobre CIF, ISC 20% sobre (CIF + DAI), TSIM C$ 400.00, IVA de importación 15% sobre (CIF + DAI + ISC).",
        explicacion: "1. FOB: US$ 8,000 × C$ 36.60 = C$ 292,800.00.\n2. Flete: US$ 900 × C$ 36.60 = C$ 32,940.00.\n3. Seguro: US$ 200 × C$ 36.60 = C$ 7,320.00.\n4. Valor CIF: C$ 292,800 + C$ 32,940 + C$ 7,320 = C$ 333,060.00.\n5. DAI 15%: C$ 333,060 × 15% = C$ 49,959.00.\n6. ISC 20% sobre (CIF + DAI): (C$ 333,060 + C$ 49,959) × 20% = C$ 383,019 × 20% = C$ 76,603.80.\n7. TSIM: C$ 400.00.\n8. Base IVA importación: C$ 333,060 + C$ 49,959 + C$ 76,603.80 = C$ 459,622.80.\n9. IVA 15%: C$ 459,622.80 × 15% = C$ 68,943.42.\n10. Costo de inventario: C$ 333,060 + C$ 49,959 + C$ 400 = C$ 383,419.00.\n11. IVA Crédito Fiscal acreditado: C$ 68,943.42.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Bebidas con ISC)", debe: 383419.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal (Importación 15%)", debe: 68943.42, haber: 0 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago DGA)", debe: 0, haber: 452362.42 }
        ],
        cuentasT: {
          "11511 - Inventario de Mercaderías": { debe: 383419.00, haber: 0, saldo: "C$ 383,419.00 deudor" }
        }
      },
      {
        titulo: "Importación con Franquicia de Exoneración MHCP / DGA (Exenta DAI e IVA)",
        enunciado: "La empresa Constructora Zonal S.A. cuenta con una resolución de franquicia del MHCP y autorización de la DGA para importar maquinaria para un proyecto en Zona Franca. Factura Comercial FOB US$ 20,000.00, flete US$ 2,400.00, seguro US$ 600.00. Tipo de cambio BCN C$ 36.60. La franquicia exona DAI e IVA; solo se paga TSIM C$ 600.00 y honorarios de agencia aduanera C$ 1,200.00.",
        explicacion: "1. FOB: US$ 20,000 × C$ 36.60 = C$ 732,000.00.\n2. Flete: US$ 2,400 × C$ 36.60 = C$ 87,840.00.\n3. Seguro: US$ 600 × C$ 36.60 = C$ 21,960.00.\n4. Valor CIF: C$ 732,000 + C$ 87,840 + C$ 21,960 = C$ 841,800.00.\n5. DAI exonerado por franquicia: C$ 0.00.\n6. IVA de importación exonerado: C$ 0.00 (no se genera IVA Crédito).\n7. TSIM: C$ 600.00.\n8. Honorarios agencia aduanera: C$ 1,200.00.\n9. Costo de inventario: C$ 841,800 + C$ 600 + C$ 1,200 = C$ 843,600.00.\n10. Se presenta resolución de franquicia del MHCP en la póliza DUCA-D para el despacho exonerado.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Franquicia MHCP/DGA)", debe: 843600.00, haber: 0 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago TSIM y Agencia)", debe: 0, haber: 843600.00 }
        ],
        cuentasT: {
          "11511 - Inventario de Mercaderías": { debe: 843600.00, haber: 0, saldo: "C$ 843,600.00 deudor" }
        }
      },
      {
        titulo: "Anticipo a Proveedor del Exterior y Mercadería en Tránsito hasta Liquidación Definitiva",
        enunciado: "La empresa Comercial Norte S.A. paga un anticipo del 50% a un proveedor del exterior por mercancía por US$ 15,000.00 FOB. Tipo de cambio BCN C$ 36.60. Se registra el anticipo en 'Mercadería en Tránsito'. Al arribar la mercancía y liquidarse la póliza DUCA-D con valor CIF completo de US$ 30,000.00 (FOB US$ 30,000, flete US$ 3,600, seguro US$ 900), DAI 5%, TSIM C$ 700.00 e IVA 15%, se traspasa el anticipo al inventario y se liquida el saldo contra bancos.",
        explicacion: "1. Anticipo 50% del FOB: US$ 7,500 × C$ 36.60 = C$ 274,500.00 (Mercadería en Tránsito).\n2. Valor CIF total: FOB US$ 30,000 × C$ 36.60 = C$ 1,098,000.00; flete US$ 3,600 × C$ 36.60 = C$ 131,760.00; seguro US$ 900 × C$ 36.60 = C$ 32,940.00; CIF = C$ 1,262,700.00.\n3. DAI 5%: C$ 1,262,700 × 5% = C$ 63,135.00.\n4. TSIM: C$ 700.00.\n5. Base IVA importación: C$ 1,262,700 + C$ 63,135 = C$ 1,325,835.00.\n6. IVA 15%: C$ 1,325,835 × 15% = C$ 198,875.25.\n7. Costo de inventario: CIF C$ 1,262,700 + DAI C$ 63,135 + TSIM C$ 700 = C$ 1,326,535.00.\n8. Menos anticipo ya pagado: C$ 274,500.00.\n9. Saldo a pagar contra bancos: C$ 1,326,535 - C$ 274,500 = C$ 1,052,035.00 (además del IVA acreditado por separado).\n10. IVA Crédito Fiscal acreditado: C$ 198,875.25.",
        asiento: [
          { cuenta: "11511 - Inventario de Mercaderías (Liquidación Definitiva)", debe: 1326535.00, haber: 0 },
          { cuenta: "11711 - IVA Crédito Fiscal (Importación 15%)", debe: 198875.25, haber: 0 },
          { cuenta: "13411 - Mercadería en Tránsito (Anticipo Proveedor Exterior)", debe: 0, haber: 274500.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Saldo Pago DGA)", debe: 0, haber: 1250910.25 }
        ],
        cuentasT: {
          "13411 - Mercadería en Tránsito": { debe: 274500.00, haber: 274500.00, saldo: "C$ 0.00" },
          "11511 - Inventario de Mercaderías": { debe: 1326535.00, haber: 0, saldo: "C$ 1,326,535.00 deudor" }
        }
      }
    ],
    evaluacion: [
      {
        id: "bas-fisc-u4-q1",
        pregunta: "¿Cuál es la autoridad aduanera que regula el ingreso de mercancías en Nicaragua?",
        opciones: [
          "Dirección General de Servicios Aduaneros (DGA)",
          "Dirección General de Ingresos (DGI)",
          "Banco Central de Nicaragua (BCN)",
          "Ministerio de Hacienda y Crédito Público (MHCP)"
        ],
        respuestaCorrecta: 0,
        explicacion: "La DGA es la autoridad aduanera que regula el ingreso de mercancías al territorio aduanero nicaragüense y autoriza los despachos mediante la póliza DUCA-D."
      },
      {
        id: "bas-fisc-u4-q2",
        pregunta: "¿Qué documento es el Documento Único Centroamericano de Declaración de Mercancías presentado ante la DGA?",
        opciones: [
          "Póliza DUCA-D",
          "Factura Comercial",
          "Bill of Lading / Guía Aérea / Carta de Porte",
          "Declaración de Valor en Aduana"
        ],
        respuestaCorrecta: 0,
        explicacion: "La Póliza DUCA-D es el documento único centroamericano que se presenta ante la DGA para declarar la importación de mercancías."
      },
      {
        id: "bas-fisc-u4-q3",
        pregunta: "¿Cómo se calcula el Valor CIF en la base imponible aduanera?",
        opciones: [
          "FOB + Flete Internacional + Seguro",
          "FOB + IVA + DAI",
          "Solo FOB",
          "CIF + DAI + ISC"
        ],
        respuestaCorrecta: 0,
        explicacion: "El Valor CIF = FOB + Flete Internacional + Seguro, expresado en córdobas al tipo de cambio oficial del BCN."
      },
      {
        id: "bas-fisc-u4-q4",
        pregunta: "¿Sobre qué base se calcula el IVA de Importación al 15%?",
        opciones: [
          "Sobre (CIF + DAI + ISC)",
          "Sobre FOB solo",
          "Sobre CIF + IVA",
          "Sobre el flete internacional"
        ],
        respuestaCorrecta: 0,
        explicacion: "El IVA de importación se calcula sobre la suma de Valor CIF + DAI + ISC, a la alícuota del 15%."
      },
      {
        id: "bas-fisc-u4-q5",
        pregunta: "¿Cuál es la alícuota de DAI cuando se presenta Certificado de Origen preferencial DR-CAFTA/SIECA?",
        opciones: [
          "0%",
          "5%",
          "10%",
          "15%"
        ],
        respuestaCorrecta: 0,
        explicacion: "Con Certificado de Origen preferencial DR-CAFTA/SIECA, el DAI es 0% (o según la tarifa SAC del producto)."
      },
      {
        id: "bas-fisc-u4-q6",
        pregunta: "Según la Sección 13 NIIF PYMES, ¿cuál de los siguientes forma parte del Costo de Inventario?",
        opciones: [
          "El DAI no recuperable",
          "El IVA de importación 15%",
          "El ISC pagado en póliza",
          "El TSIM del despacho"
        ],
        respuestaCorrecta: 0,
        explicacion: "El DAI no recuperable forma parte del costo del inventario, mientras que el IVA de importación va al crédito fiscal."
      },
      {
        id: "bas-fisc-u4-q7",
        pregunta: "Según la Sección 13 NIIF PYMES, ¿cómo se trata el IVA de importación del 15% pagado en póliza?",
        opciones: [
          "Como IVA Crédito Fiscal acreditado",
          "Como parte del costo del inventario",
          "Como gasto del período",
          "No se registra contablemente"
        ],
        respuestaCorrecta: 0,
        explicacion: "El IVA de importación del 15% se registra como IVA Crédito Fiscal (cuenta 1171) acreditables contra el débito fiscal de ventas locales."
      },
      {
        id: "bas-fisc-u4-q8",
        pregunta: "¿Qué entidad tramita las exoneraciones de franquicia aduanera en Nicaragua?",
        opciones: [
          "El Ministerio de Hacienda y Crédito Público (MHCP)",
          "La DGI",
          "El INSS",
          "El BCN"
        ],
        respuestaCorrecta: 0,
        explicacion: "Las franquicias se tramitan ante el MHCP y se ejecutan por la DGA, presentando la resolución de franquicia en la póliza DUCA-D."
      },
      {
        id: "bas-fisc-u4-q9",
        pregunta: "¿Qué ley regula los incentivos turísticos con exoneración de impuestos de importación?",
        opciones: [
          "Ley No. 306 de Incentivos Turísticos",
          "Ley No. 822 (LCT)",
          "Ley de Zonas Francas",
          "Código del Trabajo"
        ],
        respuestaCorrecta: 0,
        explicacion: "La Ley No. 306 de Incentivos Turísticos otorga exoneración de impuestos de importación para bienes del proyecto turístico."
      },
      {
        id: "bas-fisc-u4-q10",
        pregunta: "¿Qué tipo de cambio se usa para convertir el Valor CIF a córdobas?",
        opciones: [
          "El tipo de cambio oficial del Banco Central de Nicaragua (BCN)",
          "El tipo de cambio del mercado paralelo",
          "El tipo de cambio del proveedor",
          "Un tipo fijo de C$ 30.00"
        ],
        respuestaCorrecta: 0,
        explicacion: "El Valor CIF se convierte a córdobas al tipo de cambio oficial del BCN vigente al día del embarque o nacionalización."
      },
      {
        id: "bas-fisc-u4-q11",
        pregunta: "¿Qué cuenta contable se usa para registrar un anticipo a proveedor del exterior antes de la liquidación de la póliza?",
        opciones: [
          "Mercadería en Tránsito",
          "IVA Crédito Fiscal",
          "Bancos e Instituciones Financieras",
          "Gastos de Importación"
        ],
        respuestaCorrecta: 0,
        explicacion: "El anticipo al proveedor del exterior se registra en Mercadería en Tránsito hasta que se liquida la póliza y se traspasa al inventario definitivo."
      },
      {
        id: "bas-fisc-u4-q12",
        pregunta: "¿Qué documento se presenta en la póliza DUCA-D para hacer efectiva una franquicia de exoneración?",
        opciones: [
          "Resolución de franquicia del MHCP y autorización de la DGA",
          "Factura Comercial",
          "Certificado de Origen",
          "Bill of Lading"
        ],
        respuestaCorrecta: 0,
        explicacion: "Para hacer efectiva la franquicia se presenta la resolución de franquicia del MHCP con autorización de la DGA en la póliza DUCA-D."
      }
    ]
  },
  {
    id: "bas-fisc-u5",
    numero: 5,
    titulo: "Formularios de Declaración, Carga Masiva en VET (DGI) y Declaración Municipal (ALMA)",
    subtitulo: "Estructura línea por línea de declaraciones de IVA, Retenciones, IR Anual e IMI, y formatos de archivos planos subidos a la VET",
    tiempoLectura: "35 min",
    teoria: [
      {
        tipo: "parrafo",
        texto: "1. Ventanilla Electrónica Tributaria (VET - DGI):\nLa VET es el portal oficial de la Dirección General de Ingresos (DGI) de Nicaragua donde los contribuyentes presentan y pagan sus declaraciones tributarias de forma electrónica. A través de la VET se generan las declaraciones juradas de IVA, retenciones en la fuente, anticipos de IR y la declaración anual del IR, y se emite la Boleta de Pago (BIT) para el entero del impuesto en las cajas del sistema financiero o mediante transferencia bancaria."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Calendario de Vencimientos en la VET (DGI)",
        texto: "IVA mensual, Anticipo mensual de IR y Retenciones en la Fuente: dentro de los primeros quince (15) días calendario del mes calendario subsiguiente al período liquidado. Declaración Anual del IR de Actividades Económicas: dentro de los dos (2) meses siguientes al cierre del ejercicio fiscal, generalmente el 28 o 29 de febrero para el período ordinario enero-diciembre. La falta de presentación dentro de estos plazos genera multas por omisión y recargos moratorios calculados sobre el impuesto omitido o pagado fuera de plazo.",
        citas: ["LCT", "CODIGO-TRIBUTARIO"]
      },
      {
        tipo: "parrafo",
        texto: "2. Formatos de Carga Masiva en la VET (Archivos Planos TXT / CSV / Plantillas Excel):\nAntes de presentar la declaración, el contribuyente debe subir dos archivos planos obligatorios a la VET que detallan línea por línea las retenciones efectuadas y los créditos fiscales de IVA soportados en facturas y pólizas de importación DGA."
      },
      {
        tipo: "parrafo",
        texto: "a) Archivo de Retenciones en la Fuente Efectuadas:\nEste archivo detalla cada retención practicada a proveedores y terceros durante el mes. Columnas exactas del archivo plano: (1) No. RUC o Cédula del retenido; (2) Nombres y Apellidos o Razón Social del retenido; (3) Ingresos Brutos o Base Imponible sobre la cual se calcula la retención; (4) Valor Retenido en córdobas; (5) Alícuota % aplicada (1%, 2%, 5%, 10%, 15% o 20%); (6) Código de Renglón o Concepto de Retención de la DGI; (7) No. de Documento o Factura que soporta el pago; y (8) Fecha de Emisión del comprobante."
      },
      {
        tipo: "parrafo",
        texto: "b) Archivo de Crédito Fiscal IVA (Compras e Importaciones DGA):\nEste archivo detalla las compras locales e importaciones que generan IVA Crédito Fiscal acreditables. Columnas exactas del archivo plano: (1) No. RUC del Proveedor o No. de Póliza DUCA de importación; (2) Nombre del Proveedor; (3) No. de Factura o No. de Declaración Aduanera; (4) Fecha del comprobante o de la póliza; (5) Monto Neto Gravado en córdobas (sin IVA); y (6) IVA Pagado o Acreditable al 15% en córdobas."
      },
      {
        tipo: "callout",
        variante: "consejo",
        titulo: "Generación de la Boleta de Pago (BIT)",
        texto: "Una vez cargados los archivos planos y validados en la VET, el sistema calcula automáticamente el saldo a pagar o a favor y genera la Boleta de Pago (BIT). La BIT es el documento que autoriza el entero del impuesto en las cajas del sistema financiero nacional. Sin BIT generada y pagada, la declaración no se considera enterada y el contribuyente incurre en presentación tardía."
      },
      {
        tipo: "parrafo",
        texto: "3. Líneas Principales de los Cuatro Formularios Oficiales:\nLa VET opera con cuatro formularios fundamentales que el contador debe completar línea por línea según la operación del mes o del ejercicio."
      },
      {
        tipo: "parrafo",
        texto: "a) Declaración Mensual de IVA y Anticipo PMD:\nLíneas principales: Ventas Gravadas al 15%; Ventas Exentas de IVA; Exportaciones a Tasa Cero (0%); Débito Fiscal total (IVA cobrado a clientes); Crédito Fiscal de compras locales e importaciones con pólizas DGA; Saldo a Favor del mes anterior; Saldo a Pagar del mes; y Anticipo Mensual de IR (1%, 2% o 3% según corresponda)."
      },
      {
        tipo: "parrafo",
        texto: "b) Declaración Mensual de Retenciones en la Fuente:\nLíneas principales agrupadas por renglón de retención: Rentas del Trabajo (laborales, Art. 23 LCT); Agropecuarias 1%; Bienes Muebles y Servicios Generales 2%; Arrendamientos Comerciales y Obras Civiles 5%; Servicios Profesionales de Personas Naturales 10%; Rentas de Capital y Dividendos 15%; y Pagos a No Residentes 20%. Cada renglón registra la base imponible, la alícuota y el valor retenido del mes."
      },
      {
        tipo: "callout",
        variante: "legal",
        titulo: "Declaración Anual del IR de Actividades Económicas",
        texto: "Líneas principales: Ingresos Brutos del ejercicio; Costos y Gastos Deducibles de conformidad con el Art. 39 de la LCT; Conciliación Fiscal entre el resultado contable y el resultado tributario; Renta Neta Gravable; Determinación del IR al 30% sobre la renta neta o el PMD al 1%, 2% o 3% sobre ingresos brutos (el que resulte mayor); y Acreditación de Anticipos mensuales y Retenciones en la Fuente sufridas durante el ejercicio. Se presenta dentro de los dos meses siguientes al cierre fiscal, generalmente 28 o 29 de febrero.",
        citas: ["LCT-ART39", "LCT-ART23"]
      },
      {
        tipo: "parrafo",
        texto: "d) Declaración Mensual Municipal ALMA:\nLíneas principales: Ingresos Brutos del mes percibidos en el municipio; IMI 1% sobre los ingresos brutos sin IVA; Tasa Mensual por Servicio de Recolección de Basura según rango de ingresos (C$ 75.00 a C$ 1,000.00); y Acreditación de Retenciones Municipales del 1% sufridas en el mes. Se declara y paga junto con el IMI dentro de los primeros quince (15) días del mes calendario subsiguiente en las cajas de la Alcaldía."
      }
    ],
    ejemplos: [
      {
        titulo: "Archivo Plano VET - Retenciones en la Fuente Efectuadas (5 registros)",
        enunciado: "Durante el mes de octubre, la empresa Comercial del Norte S.A. practicó las siguientes retenciones en la fuente: (1) compra de granos básicos a productor agrícola por C$ 40,000.00 al 1%; (2) compra de repuestos a empresa proveedora por C$ 60,000.00 al 2%; (3) alquiler de local comercial por C$ 80,000.00 al 5%; (4) honorarios de contador independiente persona natural por C$ 30,000.00 al 10%; y (5) consulta técnica a consultor extranjero no residente por C$ 50,000.00 al 20%. Se debe generar el archivo plano de retenciones para subir a la VET.",
        explicacion: "Archivo plano de Retenciones en la Fuente (formato TXT/CSV, columnas exactas de la VET):\nRUC/Cedula;Nombre o Razon Social;Ingresos Brutos Base Imponible;Valor Retenido;Ali Cuota %;Codigo Renglon Concepto;No Documento Factura;Fecha Emision\n10012345-6;Productor Agricola Las Brisas;40000.00;400.00;1;RET-AGRO-01;FAC-001234;2024-10-05\n20098765-4;Repuestos y Suministros S.A.;60000.00;1200.00;2;RET-BIENES-02;FAC-001235;2024-10-08\n30055555-2;Inmobiliaria Centro Comercial;80000.00;4000.00;5;RET-ARREND-03;FAC-001236;2024-10-10\n40011111-8;Lic. Carlos Mendez Contador;30000.00;3000.00;10;RET-PROF-04;FAC-001237;2024-10-12\n50099999-0;Consultor Internacional SRL;50000.00;10000.00;20;RET-NORES-05;FAC-001238;2024-10-15\nResumen por renglon para la declaracion de retenciones: Agropecuario 1% base C$ 40,000 retenido C$ 400; Bienes y Servicios 2% base C$ 60,000 retenido C$ 1,200; Arrendamientos/Obras 5% base C$ 80,000 retenido C$ 4,000; Servicios Profesionales 10% base C$ 30,000 retenido C$ 3,000; No Residentes 20% base C$ 50,000 retenido C$ 10,000. Total retenido del mes: C$ 18,600.00.",
        asiento: [
          { cuenta: "21531 - Retenciones IR en la Fuente por Pagar", debe: 0, haber: 18600.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras", debe: 18600.00, haber: 0 }
        ]
      },
      {
        titulo: "Declaración Mensual de IVA + Anticipo IR (VET) - Formulario Lleno",
        enunciado: "La empresa Distribuciones Centro S.A. presenta su declaración mensual de IVA y Anticipo IR del mes de noviembre ante la VET. Datos del mes: Ventas gravadas al 15% C$ 500,000.00; Ventas exentas de canasta basica C$ 80,000.00; Exportaciones tasa cero C$ 120,000.00; IVA Debito Fiscal generado C$ 75,000.00; IVA Credito Fiscal de compras locales C$ 45,000.00; IVA Credito Fiscal de pólizas DGA (importaciones) C$ 12,000.00; Saldo a favor del mes anterior C$ 5,000.00; Anticipo mensual de IR del 1% sobre ingresos brutos C$ 7,000.00.",
        explicacion: "Llenado linea por linea del formulario de IVA y Anticipo IR en VET:\n1. Ventas Gravadas al 15%: C$ 500,000.00\n2. Ventas Exentas de IVA: C$ 80,000.00\n3. Exportaciones Tasa Cero (0%): C$ 120,000.00\n4. IVA Debito Fiscal (15% de C$ 500,000): C$ 75,000.00\n5. IVA Credito Fiscal compras locales: C$ 45,000.00\n6. IVA Credito Fiscal pólizas DGA importaciones: C$ 12,000.00\n7. IVA Credito Fiscal total: C$ 57,000.00\n8. Saldo a Favor mes anterior: C$ 5,000.00\n9. Base a liquidar (Debito - Credito): C$ 75,000 - C$ 57,000 = C$ 18,000.00\n10. Menos saldo a favor anterior: C$ 18,000 - C$ 5,000 = C$ 13,000.00\n11. Saldo a Pagar IVA: C$ 13,000.00\n12. Anticipo Mensual IR 1%: C$ 7,000.00\n13. Total a pagar en BIT (IVA + Anticipo IR): C$ 20,000.00.",
        asiento: [
          { cuenta: "21541 - IVA Debito Fiscal por Pagar", debe: 75000.00, haber: 0 },
          { cuenta: "11731 - Anticipos IR Mensual Pagados (1% PMD)", debe: 7000.00, haber: 0 },
          { cuenta: "11711 - IVA Credito Fiscal Acreditable", debe: 0, haber: 57000.00 },
          { cuenta: "11711 - IVA Credito Fiscal (Saldo a favor anterior)", debe: 0, haber: 5000.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago BIT)", debe: 0, haber: 20000.00 }
        ]
      },
      {
        titulo: "Declaración Anual del IR de Actividades Económicas (VET) - Formulario Lleno",
        enunciado: "La empresa Servicios Integrales S.A. cierra su ejercicio fiscal el 31 de diciembre y presenta la Declaración Anual del IR en la VET dentro de los dos meses siguientes (28 de febrero). Datos del ejercicio: Ingresos brutos anuales C$ 6,000,000.00; Costos y gastos deducibles C$ 4,200,000.00; Ajustes de conciliación fiscal (gastos no deducibles C$ 150,000.00 y ingresos no gravados C$ 80,000.00); Anticipos mensuales de IR pagados durante el año C$ 42,000.00; Retenciones en la fuente sufridas C$ 18,600.00.",
        explicacion: "Llenado linea por linea del formulario de Declaración Anual del IR en VET:\n1. Ingresos Brutos del ejercicio: C$ 6,000,000.00\n2. Costos y Gastos Deducibles (Art. 39 LCT): C$ 4,200,000.00\n3. Resultado Contable antes de ajustes: C$ 1,800,000.00\n4. Conciliacion Fiscal:\n   - Gastos no deducibles sumados: C$ 150,000.00\n   - Ingresos no gravados restados: C$ 80,000.00\n   - Ajuste neto de conciliacion: C$ 70,000.00\n5. Renta Neta Gravable: C$ 1,800,000 + C$ 70,000 = C$ 1,870,000.00\n6. IR al 30% sobre Renta Neta: C$ 1,870,000 x 30% = C$ 561,000.00\n7. PMD sobre Ingresos Brutos (1%): C$ 6,000,000 x 1% = C$ 60,000.00\n8. IR a pagar: el mayor entre IR 30% (C$ 561,000) y PMD (C$ 60,000) = C$ 561,000.00\n9. Acreditacion de Anticipos mensuales IR: C$ 42,000.00\n10. Acreditacion de Retenciones en la Fuente sufridas: C$ 18,600.00\n11. Total acreditado: C$ 60,600.00\n12. Saldo a pagar de IR Anual: C$ 561,000 - C$ 60,600 = C$ 500,400.00.",
        asiento: [
          { cuenta: "69111 - Impuesto sobre la Renta Anual (30% Ley 822)", debe: 561000.00, haber: 0 },
          { cuenta: "11731 - Anticipos IR Pagados (Crédito Anual)", debe: 0, haber: 42000.00 },
          { cuenta: "11731 - Retenciones IR Sufridas (Crédito Anual)", debe: 0, haber: 18600.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago IR Anual)", debe: 0, haber: 500400.00 }
        ]
      },
      {
        titulo: "Declaración Mensual Municipal ALMA - Formulario Lleno",
        enunciado: "La empresa Ferretería El Barrio S.A. ubicada en Managua presenta su declaración mensual municipal ante ALMA para el mes de septiembre. Datos: Ingresos brutos del mes C$ 200,000.00; IMI 1% calculado C$ 2,000.00; Rango de ingresos brutos mensuales ubica la Tasa de Basura en C$ 500.00 (rango C$ 150,000.01 a C$ 300,000.00); Retenciones municipales del 1% sufridas durante el mes (constancias de clientes) C$ 1,200.00.",
        explicacion: "Llenado linea por linea del formulario de Declaración Mensual Municipal ALMA:\n1. Ingresos Brutos del mes (sin IVA): C$ 200,000.00\n2. IMI 1% sobre ingresos brutos: C$ 200,000.00 x 1% = C$ 2,000.00\n3. Tasa Mensual de Recolección de Basura (rango C$ 150,000.01 a C$ 300,000.00): C$ 500.00\n4. Total de obligaciones municipales del mes: C$ 2,000.00 + C$ 500.00 = C$ 2,500.00\n5. Menos retenciones municipales 1% sufridas (constancias): C$ 1,200.00\n6. Total a pagar en cajas de ALMA: C$ 2,500.00 - C$ 1,200.00 = C$ 1,300.00\n7. Plazo: dentro de los primeros 15 días del mes calendario subsiguiente (hasta el 15 de octubre).",
        asiento: [
          { cuenta: "61111 - Gastos de Administración (IMI 1% Mensual)", debe: 2000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Administración (Tasa de Basura ALMA)", debe: 500.00, haber: 0 },
          { cuenta: "11731 - Anticipos Retención IMI 1% (Credito Alcaldia)", debe: 0, haber: 1200.00 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago ALMA)", debe: 0, haber: 1300.00 }
        ]
      },
      {
        titulo: "Rectificación y Pago Tardío en VET - Multa Formal y Recargo Moratorio",
        enunciado: "La empresa Importadora del Sur S.A. debió presentar su declaración mensual de IVA y Retenciones del mes de julio ante la VET a más tardar el 15 de agosto. La presentó el 25 de agosto (10 días de retraso). El impuesto a pagar determinado en la declaración es de C$ 45,000.00. Se debe calcular la multa formal por presentación fuera de plazo y el recargo moratorio sobre el impuesto omitido.",
        explicacion: "Cálculo de sanciones por presentación tardía en VET:\n1. Impuesto determinado a pagar: C$ 45,000.00\n2. Plazo vencido: 15 de agosto; fecha de presentación: 25 de agosto; días de retraso: 10 días\n3. Multa formal por presentación fuera de plazo: según el Código Tributario, la multa por omisión o presentación tardía se calcula sobre el impuesto omitido. Supongamos una multa fija o porcentual aplicable al monto del impuesto.\n4. Recargo moratorio: se calcula diariamente sobre el impuesto no pagado a tiempo desde el día siguiente al vencimiento hasta la fecha de pago efectivo.\n5. Total a pagar en BIT rectificativa: Impuesto C$ 45,000.00 + Multa formal + Recargo moratorio por 10 días.\n6. Se genera una declaración rectificativa en la VET, se cargan nuevamente los archivos planos de retenciones y crédito fiscal, y se emite una nueva BIT con el total incluyendo sanciones.\n7. El contribuyente debe pagar el total en las cajas del sistema financiero para quedar al día y evitar mayores recargos.",
        asiento: [
          { cuenta: "21541 - IVA Debito Fiscal por Pagar (Rectificativa)", debe: 45000.00, haber: 0 },
          { cuenta: "61111 - Gastos de Administración (Multa y Recargos Tributarios)", debe: 0, haber: 0 },
          { cuenta: "11131 - Bancos e Instituciones Financieras (Pago BIT Rectificativa)", debe: 0, haber: 45000.00 }
        ]
      }
    ],
    evaluacion: [
      {
        id: "bas-fisc-u5-q1",
        pregunta: "¿Cuál es el plazo máximo para presentar y pagar la declaración mensual de IVA y Retenciones en la Fuente ante la VET de la DGI?",
        opciones: [
          "El último día hábil del mes en curso",
          "Dentro de los primeros quince (15) días calendario del mes calendario subsiguiente",
          "Dentro de los 30 días siguientes al cierre del mes",
          "Cada trimestre acumulado"
        ],
        respuestaCorrecta: 1,
        explicacion: "El calendario de la VET establece que IVA mensual, Anticipo mensual de IR y Retenciones en la Fuente se presentan y pagan dentro de los primeros 15 días calendario del mes calendario subsiguiente al período liquidado."
      },
      {
        id: "bas-fisc-u5-q2",
        pregunta: "¿Cuál es el plazo para presentar la Declaración Anual del IR de Actividades Económicas ante la VET?",
        opciones: [
          "Dentro de los 15 días de enero",
          "Dentro de los dos (2) meses siguientes al cierre del ejercicio fiscal, generalmente 28 o 29 de febrero",
          "El 31 de marzo de cada año",
          "No hay plazo fijo"
        ],
        respuestaCorrecta: 1,
        explicacion: "La Declaración Anual del IR se presenta dentro de los dos meses siguientes al cierre del ejercicio fiscal, que para el período ordinario enero-diciembre es generalmente el 28 o 29 de febrero."
      },
      {
        id: "bas-fisc-u5-q3",
        pregunta: "¿Cuántas columnas exactas tiene el Archivo Plano de Retenciones en la Fuente que se sube a la VET?",
        opciones: [
          "4 columnas",
          "6 columnas",
          "8 columnas",
          "10 columnas"
        ],
        respuestaCorrecta: 2,
        explicacion: "El Archivo de Retenciones en la Fuente tiene 8 columnas exactas: No. RUC o Cédula, Nombres y Apellidos o Razón Social, Ingresos Brutos o Base Imponible, Valor Retenido, Alícuota %, Código de Renglón/Concepto, No. de Documento/Factura y Fecha de Emisión."
      },
      {
        id: "bas-fisc-u5-q4",
        pregunta: "¿Cuántas columnas exactas tiene el Archivo Plano de Crédito Fiscal IVA (Compras e Importaciones DGA) que se sube a la VET?",
        opciones: [
          "4 columnas",
          "6 columnas",
          "8 columnas",
          "12 columnas"
        ],
        respuestaCorrecta: 1,
        explicacion: "El Archivo de Crédito Fiscal IVA tiene 6 columnas exactas: No. RUC Proveedor o No. Póliza DUCA, Nombre Proveedor, No. Factura o Declaración Aduanera, Fecha, Monto Neto Gravado y IVA Pagado/Acreditable al 15%."
      },
      {
        id: "bas-fisc-u5-q5",
        pregunta: "¿Qué documento genera la VET una vez cargados y validados los archivos planos para autorizar el pago del impuesto?",
        opciones: [
          "Comprobante de Retención",
          "Boleta de Pago (BIT)",
          "Declaración Jurada Anual",
          "Certificado de Origen"
        ],
        respuestaCorrecta: 1,
        explicacion: "La VET genera la Boleta de Pago (BIT), que es el documento que autoriza el entero del impuesto en las cajas del sistema financiero nacional."
      },
      {
        id: "bas-fisc-u5-q6",
        pregunta: "En la Declaración Mensual de IVA, ¿cuál es la fórmula para determinar el Saldo a Pagar?",
        opciones: [
          "IVA Debito Fiscal - IVA Credito Fiscal - Saldo a Favor Anterior",
          "IVA Credito Fiscal - IVA Debito Fiscal",
          "Solo IVA Debito Fiscal",
          "IVA Debito Fiscal + IVA Credito Fiscal"
        ],
        respuestaCorrecta: 0,
        explicacion: "El Saldo a Pagar de IVA se calcula como: IVA Debito Fiscal (cobrado a clientes) menos IVA Credito Fiscal (compras locales e importaciones DGA) menos Saldo a Favor del mes anterior."
      },
      {
        id: "bas-fisc-u5-q7",
        pregunta: "En la Declaración Anual del IR, ¿qué se aplica cuando el IR al 30% sobre la renta neta es menor que el PMD sobre ingresos brutos?",
        opciones: [
          "Se paga el IR al 30%",
          "Se paga el PMD (el que resulte mayor)",
          "No se paga impuesto",
          "Se paga el promedio de ambos"
        ],
        respuestaCorrecta: 1,
        explicacion: "En la declaración anual del IR se determina el IR al 30% sobre la renta neta gravable y el PMD (1%, 2% o 3%) sobre los ingresos brutos, y se paga el monto que resulte mayor."
      },
      {
        id: "bas-fisc-u5-q8",
        pregunta: "¿Cuál es la línea principal de la Declaración Mensual Municipal ALMA relacionada con la Tasa de Basura?",
        opciones: [
          "IMI 1% sobre ingresos brutos",
          "Tasa Mensual por Servicio de Recolección de Basura según rango de ingresos (C$ 75.00 a C$ 1,000.00)",
          "Retenciones del 1% sufridas",
          "Saldo a favor del mes anterior"
        ],
        respuestaCorrecta: 1,
        explicacion: "La Declaración Mensual ALMA incluye la Tasa Mensual por Servicio de Recolección de Basura con tarifa según rango de ingresos brutos mensuales, que va de C$ 75.00 a C$ 1,000.00."
      },
      {
        id: "bas-fisc-u5-q9",
        pregunta: "¿Qué consecuencias tiene la presentación tardía de una declaración en la VET?",
        opciones: [
          "No hay consecuencia",
          "Multa por omisión y recargos moratorios sobre el impuesto omitido o pagado fuera de plazo",
          "Solo se genera una advertencia",
          "Se cancela el RUC automáticamente"
        ],
        respuestaCorrecta: 1,
        explicacion: "La falta de presentación dentro de los plazos de la VET genera multas por omisión y recargos moratorios calculados sobre el impuesto omitido o pagado fuera de plazo, conforme al Código Tributario."
      },
      {
        id: "bas-fisc-u5-q10",
        pregunta: "¿Qué renglones se agrupan en la Declaración Mensual de Retenciones en la Fuente?",
        opciones: [
          "Solo rentas laborales",
          "Agropecuarias 1%, bienes/servicios 2%, arrendamientos/obras 5%, profesionales 10%, rentas de capital 15%, no residentes 20% y laborales Art. 23",
          "Solo importaciones",
          "Solo exportaciones"
        ],
        respuestaCorrecta: 1,
        explicacion: "La declaración de retenciones agrupa por renglón: rentas del trabajo (Art. 23 LCT), agropecuarias 1%, bienes muebles y servicios generales 2%, arrendamientos comerciales y obras civiles 5%, servicios profesionales de personas naturales 10%, rentas de capital y dividendos 15%, y pagos a no residentes 20%."
      },
      {
        id: "bas-fisc-u5-q11",
        pregunta: "¿Qué cuenta contable se utiliza para registrar el IVA Credito Fiscal de compras locales e importaciones DGA?",
        opciones: [
          "2154 - IVA Debito Fiscal",
          "1171 - IVA Credito Fiscal",
          "1113 - Bancos",
          "2153 - Retenciones IR"
        ],
        respuestaCorrecta: 1,
        explicacion: "El IVA Credito Fiscal de compras locales e importaciones con pólizas DGA se registra en la cuenta 1171 (IVA Crédito Fiscal), naturaleza deudora (activo)."
      },
      {
        id: "bas-fisc-u5-q12",
        pregunta: "¿Cuál es el plazo para declarar y pagar el IMI y la Tasa de Basura ante la Alcaldía de Managua (ALMA)?",
        opciones: [
          "El día 5 del mes siguiente",
          "Dentro de los primeros quince (15) días del mes calendario subsiguiente",
          "El último día del trimestre",
          "Cada seis meses"
        ],
        respuestaCorrecta: 1,
        explicacion: "La Tasa de Basura ALMA se declara y paga junto con el IMI 1% dentro de los primeros 15 días del mes calendario subsiguiente al período liquidado, en las cajas de la Alcaldía."
      }
    ]
  }
];
