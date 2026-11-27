// src/data/materias/basico/contable/unidad1.js
// Nivel Básico - Unidad 1: Introducción a la Contabilidad, Partida Doble y Estructura Patrimonial

export const unidad1 = {
  id: "bas-cont-u1",
  numero: 1,
  titulo: "Introducción a la Contabilidad: Elementos Fundamentales y Estructura Patrimonial",
  subtitulo: "Naturaleza de las cuentas, teoría de la partida doble, cuenta T, reglas de cargo y abono y clasificación patrimonial bajo NIIF para PYMES en Nicaragua",
  tiempoLectura: "28 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto, Naturaleza y Finalidad de la Contabilidad Financiera:\nLa contabilidad financiera es una técnica sistemática y estructurada que se utiliza para registrar operaciones, transacciones mercantiles, transformaciones internas y otros eventos económicos identificables y cuantificables que afectan a una entidad. Su propósito fundamental es producir información financiera veraz, oportuna y expresada en unidades monetarias —Córdobas (C$) en el caso de la República de Nicaragua— a fin de que los usuarios internos (gerencia, socios, junta directiva) y externos (bancos, proveedores, Dirección General de Ingresos - DGI e inversionistas) puedan tomar decisiones económicas fundamentadas.\n\nEn el ejercicio profesional nicaragüense, las entidades que no tienen obligación pública de rendir cuentas (empresas privadas, comercios, industrias y pymes nacionales) deben preparar sus estados financieros conforme a las Normas Internacionales de Información Financiera para Pequeñas y Medianas Entidades (NIIF para PYMES), adoptadas oficialmente por el Colegio de Contadores Públicos de Nicaragua (CCPN)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Jurídico y Fiscal de la Contabilidad en Nicaragua",
      texto: "• Código de Comercio de Nicaragua (Arts. 28 al 48): Obliga a todo comerciante a llevar contabilidad formal en idioma español y en moneda nacional (Córdobas C$), conservando los libros y documentos soporte durante un plazo mínimo de 10 años. Los cuatro libros oficiales debidamente foliados y sellados en el Registro Público Mercantil son: 1) Libro Diario, 2) Libro Mayor, 3) Libro de Inventarios y Balances, y 4) Libro de Actas de Asambleas.\n• Ley No. 822 (Ley de Concertación Tributaria - LCT) y su Reglamento: Exige que la contabilidad refleje fielmente las operaciones gravadas con el IVA (15%), las retenciones en la fuente del IR (2%, 10%, etc.) y la base imponible del Impuesto sobre la Renta anual ante la DGI, utilizando el principio contable de acumulación o devengo.",
      citas: ["NIIF-SEC2", "LCT-ART107", "LCT-ART87"]
    },
    {
      tipo: "parrafo",
      texto: "2. La Cuenta Contable y su Clasificación Técnica por Naturaleza:\nLas transacciones económicas generan aumentos o disminuciones en los recursos de la entidad (Activo), en sus fuentes externas de financiamiento (Pasivo) y en sus fuentes internas (Patrimonio o Capital Contable). Según Romero (2012), la cuenta es el instrumento de registro donde se anotan en forma clara, ordenada y comprensible esos aumentos y disminuciones. Debido a su función económica, no todas las cuentas utilizan el mismo lado para aumentar o disminuir, dividiéndose en tres grandes familias:\n\nA) Cuentas Reales o Patrimoniales (Permanentes):\nRepresentan los bienes, derechos y obligaciones del ente económico a una fecha determinada (Estática Contable). Sus saldos son acumulativos y no se cierran al finalizar el año fiscal; el saldo final al 31 de diciembre pasa automáticamente como saldo inicial del 1 de enero del siguiente período. Comprenden:\n• Clase 1 - Activo (Naturaleza Deudora).\n• Clase 2 - Pasivo (Naturaleza Acreedora).\n• Clase 3 - Patrimonio o Capital Contable (Naturaleza Acreedora).\n\nB) Cuentas Nominales o de Resultados (Transitorias):\nMiden el desempeño operativo de la empresa durante un período fiscal (Dinámica Contable). Tienen una vigencia anual y deben quedar saldadas en cero al 31 de diciembre mediante los asientos de cierre contable, transfiriendo la utilidad o pérdida neta al Patrimonio. Comprenden:\n• Clase 4 - Ingresos (Naturaleza Acreedora).\n• Clase 5 - Costos de Ventas y Producción (Naturaleza Deudora).\n• Clase 6 - Gastos de Operación: Administración, Venta y Financieros (Naturaleza Deudora).\n\nC) Cuentas Complementarias o de Valuación de Activo [CR]:\nSon cuentas de Balance General con naturaleza ACREEDORA que se presentan restando a su cuenta de activo principal para mostrar el valor neto en libros o valor neto de realización conforme a NIIF para PYMES. Ejemplos obligatorios en Nicaragua:\n• 1139 Deterioro Acumulado de Cuentas por Cobrar (rebaja el saldo bruto de Clientes).\n• 1159 Deterioro de Inventarios (rebaja las mercaderías obsoletas o dañadas).\n• 1219 Depreciación Acumulada de Propiedad, Planta y Equipo (rebaja edificios, mobiliario y vehículos)."
    },
    {
      tipo: "parrafo",
      texto: "3. Teoría de la Partida Doble y la Ecuación Patrimonial:\nFormulada sistemáticamente por Fray Luca Pacioli, la Teoría de la Partida Doble establece que todo hecho económico tiene una causa y un efecto, afectando simultáneamente al menos a dos cuentas contables por igual valor monetario, de tal forma que la suma de los cargos (Debe) sea siempre idéntica a la suma de los abonos (Haber). Esto preserva en todo momento el equilibrio matemático de la Ecuación Contable:\n\n• Ecuación Patrimonial Básica: ACTIVO = PASIVO + PATRIMONIO (Capital)\n• Ecuación Patrimonial Ampliada: ACTIVO = PASIVO + CAPITAL SOCIAL + (INGRESOS - COSTOS - GASTOS)\n\nBeneficios técnicos fundamentales de la partida doble:\n1. Precisión y exactitud: Garantiza que ningún evento económico quede registrado de manera unilateral o incompleta.\n2. Cumplimiento normativo: Asegura la integridad de los estados financieros exigidos por el CCPN, la SIBOIF, la DGI y las instituciones bancarias.\n3. Detección oportuna de errores y fraudes: Cualquier descuadre entre débitos y créditos evidencia inmediatamente omisiones, errores de transcripción o alteraciones en la balanza de comprobación."
    },
    {
      tipo: "diagrama",
      componenteTipo: "cuenta-t"
    },
    {
      tipo: "parrafo",
      texto: "4. Estructura de la Cuenta T y Reglas Universales del Cargo y del Abono:\nEn sentido formal, la cuenta se representa gráficamente mediante una 'T' (esquema de Libro Mayor) compuesta por un encabezado (nombre y código de la cuenta) y dos columnas:\n• Lado Izquierdo — DEBE: Anotar una cantidad en este lado se denomina Cargar o Debitar. La suma de los cargos se llama Movimiento Deudor.\n• Lado Derecho — HABER: Anotar una cantidad en este lado se denomina Abonar o Acreditar. La suma de los abonos se llama Movimiento Acreedor.\n• Saldo de la Cuenta: Es la diferencia aritmética entre el Movimiento Deudor y el Movimiento Acreedor. Si el Movimiento Deudor es mayor, el saldo es Deudor; si el Movimiento Acreedor es mayor, el saldo es Acreedor; si ambos son iguales, la cuenta está Saldada (C$ 0.00).\n\nReglas de Cargo y Abono según la naturaleza de la cuenta:\n• Activos, Costos y Gastos (Naturaleza Deudora): Inician y aumentan con un CARGO en el DEBE; disminuyen con un ABONO en el HABER.\n• Pasivos, Patrimonio e Ingresos (Naturaleza Acreedora): Inician y aumentan con un ABONO en el HABER; disminuyen con un CARGO en el DEBE. ¡Recuerda especialmente que el Patrimonio (Capital Social, Reservas y Utilidades) SIEMPRE aumenta en el HABER y disminuye en el DEBE!"
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla Práctica para No Equivocarse en Asientos Contables",
      texto: "Antes de registrar cualquier póliza o comprobante en Nicaragua, hazte tres preguntas:\n1. ¿Qué entra o qué derecho/gasto nace? → Si es un Activo que aumenta (ej. Bancos al recibir un depósito, Inventario que entra a bodega) o un Gasto/Costo, va al DEBE.\n2. ¿Cómo se pagó o qué deuda/patrimonio nace? → Si sale dinero de Bancos (un pago con cheque o transferencia), es un Activo que DISMINUYE, por lo tanto Bancos va al HABER. Si queda debiendo a un proveedor o se emite capital social, es Pasivo o Patrimonio que AUMENTA, por lo tanto va al HABER.\n3. Verifica que Total Debe = Total Haber al centavo.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "5. Estudio Profundo del Activo según NIIF para PYMES (Sección 2 y Sección 4):\nUn Activo es un recurso controlado por la entidad como resultado de sucesos pasados, del que la entidad espera obtener, en el futuro, beneficios económicos fundadamente esperados (flujos de efectivo o equivalentes). Para su reconocimiento debe ser identificable, cuantificable confiablemente en Córdobas y pertenecer a una sola entidad económica.\n\nClasificación del Activo por su disponibilidad y ciclo de operación:\n• Activo Corriente (Circulante): Conforme al párrafo 4.5 de la NIIF para PYMES, un activo se clasifica como corriente cuando: a) se espera realizar, vender o consumir en el ciclo normal de operación; b) se mantiene principalmente con fines de negociación; c) se espera realizar dentro de los 12 meses siguientes a la fecha sobre la que se informa; o d) es efectivo o equivalente al efectivo no restringido. Ejemplos: Caja General, Caja Chica, Bancos Nacionales, Clientes por Cobrar, Inventarios de Mercaderías, IVA Crédito Fiscal y Seguros Pagados por Anticipado.\n• Activo No Corriente (Fijo e Intangible): Todos los demás recursos adquiridos para uso permanente en la producción, distribución o administración, cuya vida útil excede los 12 meses y no están destinados a la venta habitual. Ejemplos: Terrenos, Edificios, Maquinaria Industrial, Mobiliario y Equipo de Oficina, Vehículos de Reparto, Software y Licencias."
    },
    {
      tipo: "parrafo",
      texto: "6. Estudio Profundo del Pasivo según NIIF para PYMES y Grado de Exigibilidad:\nConforme al Marco Conceptual y a la Sección 2 de NIIF para PYMES (y la doctrina clásica de Finney-Miller), el Pasivo es una obligación presente de la entidad, surgida a raíz de sucesos pasados, al vencimiento de la cual, y para cancelarla, la entidad espera desprenderse de recursos que incorporan beneficios económicos (efectivo, bienes o servicios).\n\nCaracterísticas esenciales del Pasivo:\n1) Representa deudas y obligaciones presentes.\n2) Se liquidará en el futuro mediante entrega de efectivo, instrumentos financieros, bienes o prestación de servicios.\n3) Es virtualmente ineludible (existe alta certeza legal o implícita de pago).\n4) Proviene de transacciones pasadas (ej. recepción de mercadería, firma de pagaré, devengo de planilla).\n5) Es identificable y cuantificable monetariamente en Córdobas.\n6) Pertenece a la entidad económica.\n\nClasificación por Grado de Exigibilidad (relación inversa al plazo de vencimiento: a menor plazo, mayor exigibilidad):\n• Pasivo Corriente (Corto Plazo — ≤ 12 meses): Obligaciones que deben liquidarse en el ciclo normal de operación o dentro de los 12 meses siguientes al cierre. Ejemplos en Nicaragua: Proveedores Nacionales y del Exterior, Cuentas por Pagar, IVA Débito Fiscal por Pagar, Retenciones IR DGI por Pagar (2%, 10%), Retención Municipal IMI Alcaldía (1%), Aportes INSS e INATEC por Pagar, Provisiones de Aguinaldo y Vacaciones, y la porción corriente de préstamos bancarios.\n• Pasivo No Corriente (Largo Plazo — > 12 meses): Financiamientos estructurados a plazos superiores a un año que no forman parte del capital de trabajo operativo. Ejemplos: Préstamos Hipotecarios a 5 años, Pagarés a Largo Plazo, Arrendamientos Financieros a largo plazo y Provisión de Indemnización Laboral (Art. 45 Código del Trabajo)."
    },
    {
      tipo: "parrafo",
      texto: "7. Estudio Profundo del Patrimonio o Capital Contable (Sección 4 y Sección 6 NIIF PYMES):\nDesde la perspectiva de la dualidad económica, el Patrimonio representa la participación residual en los activos de la entidad una vez deducidos todos sus pasivos (Patrimonio = Activo - Pasivo). Establece la relación jurídica y financiera entre la sociedad y sus propietarios o accionistas, midiendo qué proporción de los activos totales ha sido financiada con recursos propios.\n\nClasificación técnica del Patrimonio:\n• Capital Contribuido: Conformado por las aportaciones directas de los propietarios o socios, ya sea en efectivo o en especie (bienes muebles e inmuebles debidamente valuados), incluyendo: Capital Social Aportado (acciones comunes o preferentes suscritas y pagadas según escritura pública), Aportes para Futuros Aumentos de Capital y Prima en Colocación de Acciones.\n• Capital Ganado (o Déficit): Conformado por los resultados acumulados de la gestión operativa del negocio y las apropiaciones estatutarias o legales: Utilidades Acumuladas de Ejercicios Anteriores, Utilidad (o Pérdida) Neta del Ejercicio actual, y la Reserva Legal (segregación obligatoria de utilidades dispuesta por el Código de Comercio de Nicaragua)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Explora la Codificación Contable Oficial de 5 Dígitos",
      texto: "Para aplicar correctamente las reglas de cargo y abono en la práctica nicaragüense, es indispensable dominar la estructura decimal del catálogo de cuentas (1 Activo, 2 Pasivo, 3 Patrimonio, 4 Ingresos, 5 Costos, 6 Gastos). Explora nuestro catálogo interactivo con instructivo contable y tratamiento fiscal DGI/INSS:",
      citas: ["NIIF-SEC4", "CC-SOC"]
    },
    {
      tipo: "catalogo"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Constitución de Sociedad Anónima con Aportes Mixtos en Managua",
      enunciado: "El 2 de enero, se constituye mediante escritura pública en Managua la empresa comercial 'Servicios y Distribuciones del Pacífico S.A.' con tres socios. El Socio A aporta C$ 120,000.00 en efectivo depositados en una cuenta corriente en BAC; el Socio B aporta mobiliario y estantería de oficina valorados en C$ 40,000.00 según avalúo; y el Socio C aporta una camioneta de reparto valorada en C$ 140,000.00. Capital Social suscrito y pagado: C$ 300,000.00.",
      explicacion: "Análisis de partida doble:\n• Aumentan tres cuentas de Activo (Bancos Corriente, Mobiliario No Corriente y Vehículos No Corriente), por lo que todas se CARGAN en el Debe.\n• Aumenta el Patrimonio Contribuido a través de la cuenta Capital Social Aportado (naturaleza acreedora), por lo que se ABONA en el Haber por C$ 300,000.00.\n• Ecuación Patrimonial resultante: Activo (C$ 300,000) = Pasivo (C$ 0) + Capital (C$ 300,000).",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Cuenta BAC - Aporte Socio A)", debe: 120000.00, haber: 0 },
        { cuenta: "12131 - Mobiliario y Equipo de Oficina (Aporte Socio B)", debe: 40000.00, haber: 0 },
        { cuenta: "12141 - Equipo de Transporte y Vehículos (Aporte Socio C)", debe: 140000.00, haber: 0 },
        { cuenta: "31111 - Capital Social Aportado (Aportes iniciales)", debe: 0, haber: 300000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos Nacionales (Activo)",
          debe: ["120,000.00"],
          haber: [],
          saldo: "Deudor: C$ 120,000.00"
        },
        {
          cuenta: "12131 Mobiliario y Equipo (Activo)",
          debe: ["40,000.00"],
          haber: [],
          saldo: "Deudor: C$ 40,000.00"
        },
        {
          cuenta: "12141 Vehículos (Activo)",
          debe: ["140,000.00"],
          haber: [],
          saldo: "Deudor: C$ 140,000.00"
        },
        {
          cuenta: "31111 Capital Social (Patrimonio)",
          debe: [],
          haber: ["300,000.00"],
          saldo: "Acreedor: C$ 300,000.00"
        }
      ]
    },
    {
      titulo: "Caso 2: Compra de Mercadería Gravada (IVA 15%) con Modalidad de Pago Mixta",
      enunciado: "'Servicios y Distribuciones del Pacífico S.A.' adquiere un lote de mercadería para la venta por un subtotal de C$ 60,000.00 más 15% de IVA (C$ 9,000.00) según factura membretada DGI. Condiciones: 40% se paga al contado mediante transferencia bancaria desde BAC y el 60% restante queda al crédito a 30 días con el proveedor local.",
      explicacion: "Cálculo financiero:\n• Subtotal Mercadería (Inventario): C$ 60,000.00 (Activo Corriente aumenta → Debe).\n• IVA Crédito Fiscal 15% (Art. 107 LCT): C$ 9,000.00 (Activo Corriente exigible/acreditable aumenta → Debe).\n• Total Factura: C$ 69,000.00.\n• Pago Bancario 40% (C$ 69,000 × 0.40 = C$ 27,600.00): Salida de dinero del banco; el Activo Bancos DISMINUYE, por tanto se registra en el HABER.\n• Crédito con Proveedor 60% (C$ 69,000 × 0.60 = C$ 41,400.00): Pasivo Corriente AUMENTA, por tanto se registra en el HABER.",
      asiento: [
        { cuenta: "11511 - Inventario de Mercaderías", debe: 60000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 9000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago transferencia 40%)", debe: 0, haber: 27600.00 },
        { cuenta: "21211 - Proveedores Nacionales (Crédito 30 días 60%)", debe: 0, haber: 41400.00 }
      ],
      cuentasT: [
        {
          cuenta: "11511 Inventario de Mercaderías",
          debe: ["60,000.00"],
          haber: [],
          saldo: "Deudor: C$ 60,000.00"
        },
        {
          cuenta: "11711 IVA Crédito Fiscal 15%",
          debe: ["9,000.00"],
          haber: [],
          saldo: "Deudor: C$ 9,000.00"
        },
        {
          cuenta: "11131 Bancos Nacionales (Salida)",
          debe: [],
          haber: ["27,600.00"],
          saldo: "Abono por pago: C$ 27,600.00"
        },
        {
          cuenta: "21211 Proveedores Nacionales",
          debe: [],
          haber: ["41,400.00"],
          saldo: "Acreedor: C$ 41,400.00"
        }
      ]
    },
    {
      titulo: "Caso 3: Pago de Servicios Administrativos con Retenciones DGI (2%) y Alcaldía (1%)",
      enunciado: "La empresa recibe factura por servicios de mantenimiento de oficinas por C$ 20,000.00 más 15% de IVA (C$ 3,000.00), totalizando C$ 23,000.00. Actuando como agente retenedor en Nicaragua, aplica el 2% de Retención en la Fuente del IR (Art. 87 LCT) y el 1% de Retención Municipal IMI (Alcaldía de Managua), pagando el neto resultante con cheque bancario.",
      explicacion: "Cálculo de retenciones (siempre sobre el subtotal sin IVA):\n• Gasto Administrativo (Cuenta Nominal Deudora): C$ 20,000.00 → Debe.\n• IVA Crédito Fiscal 15%: C$ 3,000.00 → Debe.\n• Retención IR 2% DGI (2% de C$ 20,000): C$ 400.00 (Pasivo Corriente → Haber).\n• Retención IMI 1% Alcaldía (1% de C$ 20,000): C$ 200.00 (Pasivo Corriente → Haber).\n• Cheque Bancario neto a pagar: C$ 23,000.00 - C$ 400.00 - C$ 200.00 = C$ 22,400.00 (Salida de Bancos → Haber).",
      asiento: [
        { cuenta: "61111 - Gastos de Administración (Mantenimiento)", debe: 20000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal 15%", debe: 3000.00, haber: 0 },
        { cuenta: "21531 - Retenciones IR en la Fuente por Pagar (2%)", debe: 0, haber: 400.00 },
        { cuenta: "21551 - Retención Municipal IMI por Pagar (1%)", debe: 0, haber: 200.00 },
        { cuenta: "11131 - Bancos Nacionales (Pago neto con cheque)", debe: 0, haber: 22400.00 }
      ],
      cuentasT: [
        {
          cuenta: "61111 Gastos de Administración",
          debe: ["20,000.00"],
          haber: [],
          saldo: "Deudor: C$ 20,000.00"
        },
        {
          cuenta: "11711 IVA Crédito Fiscal",
          debe: ["3,000.00"],
          haber: [],
          saldo: "Deudor: C$ 3,000.00"
        },
        {
          cuenta: "21531 Retención IR 2% (Pasivo)",
          debe: [],
          haber: ["400.00"],
          saldo: "Acreedor: C$ 400.00"
        },
        {
          cuenta: "21551 Retención IMI 1% (Pasivo)",
          debe: [],
          haber: ["200.00"],
          saldo: "Acreedor: C$ 200.00"
        },
        {
          cuenta: "11131 Bancos Nacionales (Cheque)",
          debe: [],
          haber: ["22,400.00"],
          saldo: "Abono por pago: C$ 22,400.00"
        }
      ]
    },
    {
      titulo: "Caso 4: Préstamo Bancario a Largo Plazo y Liquidación de Deuda a Proveedor",
      enunciado: "La empresa obtiene un préstamo bancario comercial a 36 meses (Pasivo No Corriente) por C$ 250,000.00, los cuales son acreditados directamente en su cuenta de BAC. En la misma fecha, utiliza esos fondos para emitir una transferencia por C$ 41,400.00 cancelando el saldo pendiente con el proveedor del Caso 2.",
      explicacion: "Análisis de partida doble compuesto:\n1. Por el préstamo recibido: Aumenta Bancos en el DEBE (C$ 250,000.00) y aumenta la deuda a largo plazo 'Préstamos Bancarios LP' en el HABER (C$ 250,000.00).\n2. Por la cancelación al proveedor: Disminuye el Pasivo Corriente 'Proveedores Nacionales' cargándolo en el DEBE (C$ 41,400.00), y disminuye Bancos abonándolo en el HABER (C$ 41,400.00).\nEl saldo neto de Bancos por estas dos operaciones queda en C$ 208,600.00 deudor.",
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Desembolso de préstamo)", debe: 250000.00, haber: 0 },
        { cuenta: "21211 - Proveedores Nacionales (Cancelación de deuda)", debe: 41400.00, haber: 0 },
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo (36 meses)", debe: 0, haber: 250000.00 },
        { cuenta: "11131 - Bancos Nacionales (Pago transferencia a proveedor)", debe: 0, haber: 41400.00 }
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos Nacionales",
          debe: ["250,000.00"],
          haber: ["41,400.00"],
          saldo: "Deudor neto: C$ 208,600.00"
        },
        {
          cuenta: "21211 Proveedores Nacionales",
          debe: ["41,400.00"],
          haber: ["41,400.00 (previo)"],
          saldo: "Saldada: C$ 0.00"
        },
        {
          cuenta: "22111 Préstamos Bancarios LP",
          debe: [],
          haber: ["250,000.00"],
          saldo: "Acreedor: C$ 250,000.00"
        }
      ]
    },
    {
      titulo: "Caso 5: Venta de Mercadería al Crédito con IVA 15% y Reconocimiento de Costo",
      enunciado: "La empresa vende al crédito (a 15 días) mercadería a 'Comercial Jinotega S.A.' por un valor de venta de C$ 80,000.00 más 15% de IVA (C$ 12,000.00), totalizando C$ 92,000.00. De acuerdo con el control de inventario (kardex), el costo de adquisición de la mercadería entregada fue de C$ 48,000.00.",
      explicacion: "Análisis integral de cuentas Reales y Nominales:\n• Nace el derecho de cobro en 'Clientes Nacionales' (Activo Corriente → Debe C$ 92,000.00).\n• Se reconoce el ingreso operativo en 'Ventas de Mercaderías' (Nominal Acreedora → Haber C$ 80,000.00).\n• Se registra el impuesto cobrado al cliente por pagar a la DGI en 'IVA Débito Fiscal' (Pasivo Corriente → Haber C$ 12,000.00).\n• Simultáneamente, se reconoce el 'Costo de Ventas' (Nominal Deudora → Debe C$ 48,000.00) y se da salida a la mercadería de bodega disminuyendo 'Inventario de Mercaderías' (Activo → Haber C$ 48,000.00).",
      asiento: [
        { cuenta: "11311 - Clientes Nacionales (Comercial Jinotega S.A.)", debe: 92000.00, haber: 0 },
        { cuenta: "51111 - Costo de Ventas de Mercaderías", debe: 48000.00, haber: 0 },
        { cuenta: "41111 - Ventas de Mercaderías Gravadas 15%", debe: 0, haber: 80000.00 },
        { cuenta: "21541 - IVA Débito Fiscal por Pagar (15%)", debe: 0, haber: 12000.00 },
        { cuenta: "11511 - Inventario de Mercaderías (Salida de bodega)", debe: 0, haber: 48000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11311 Clientes Nacionales (Activo)",
          debe: ["92,000.00"],
          haber: [],
          saldo: "Deudor: C$ 92,000.00"
        },
        {
          cuenta: "41111 Ventas (Ingreso - Nominal)",
          debe: [],
          haber: ["80,000.00"],
          saldo: "Acreedor: C$ 80,000.00"
        },
        {
          cuenta: "21541 IVA Débito Fiscal (Pasivo)",
          debe: [],
          haber: ["12,000.00"],
          saldo: "Acreedor: C$ 12,000.00"
        },
        {
          cuenta: "51111 Costo de Ventas (Nominal)",
          debe: ["48,000.00"],
          haber: [],
          saldo: "Deudor: C$ 48,000.00"
        },
        {
          cuenta: "11511 Inventario (Salida)",
          debe: [],
          haber: ["48,000.00"],
          saldo: "Abono por salida: C$ 48,000.00"
        }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cont-u1-q1",
      pregunta: "¿Cuál es la formulación matemática correcta de la Ecuación Patrimonial Fundamental?",
      opciones: [
        "Activo = Pasivo - Capital",
        "Activo = Pasivo + Patrimonio (Capital)",
        "Patrimonio = Activo + Pasivo",
        "Pasivo = Activo + Patrimonio"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Activo total de una entidad equivale siempre a la suma de las fuentes externas (Pasivo) y las fuentes internas de financiamiento (Patrimonio o Capital)."
    },
    {
      id: "bas-cont-u1-q2",
      pregunta: "¿Cuáles son los cuatro libros obligatorios que ordena llevar el Código de Comercio de Nicaragua (Arts. 28-48)?",
      opciones: [
        "Libro de Caja Chica, Kardex, Planilla INSS y Talonario DGI",
        "Libro Diario, Libro Mayor, Libro de Inventarios y Balances, y Libro de Actas",
        "Solo el Libro de Bancos y el Registro de Compras",
        "Únicamente el Estado de Resultados y el Balance General"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Código de Comercio exige formalmente los Libros Diario, Mayor, Inventarios y Balances, y Actas de Asambleas, en español, en Córdobas y conservados mínimo 10 años."
    },
    {
      id: "bas-cont-u1-q3",
      pregunta: "Según la naturaleza de las cuentas y las reglas del cargo y abono, ¿en qué lado aumenta y cuál es el saldo normal de las cuentas de Patrimonio o Capital?",
      opciones: [
        "Aumentan en el Debe y tienen saldo Deudor",
        "Aumentan en el Haber y tienen saldo Acreedor",
        "Aumentan en el Debe y disminuyen en el Haber",
        "No tienen saldo definido hasta el cierre fiscal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las cuentas de Patrimonio (Capital Social, Reservas, Utilidades Acumuladas) son de naturaleza acreedora: inician y aumentan mediante abonos en el HABER y disminuyen con cargos en el DEBE."
    },
    {
      id: "bas-cont-u1-q4",
      pregunta: "En el esquema de una Cuenta T, ¿qué nombre recibe la suma de todas las anotaciones registradas en el lado derecho (Haber)?",
      opciones: [
        "Movimiento Deudor",
        "Cargo o Débito",
        "Movimiento Acreedor",
        "Saldo Neto Realizable"
      ],
      respuestaCorrecta: 2,
      explicacion: "Las anotaciones en el lado derecho (Haber) se llaman abonos o créditos, y su sumatoria total se denomina Movimiento Acreedor."
    },
    {
      id: "bas-cont-u1-q5",
      pregunta: "¿Qué diferencia fundamental distingue a las Cuentas Reales (Patrimoniales) de las Cuentas Nominales (De Resultados)?",
      opciones: [
        "Las cuentas reales se cancelan al 31 de diciembre y las nominales pasan al siguiente año",
        "Las cuentas reales acumulan saldos permanentes entre ejercicios; las nominales se liquidan en cero al cierre anual",
        "Las cuentas nominales representan bienes tangibles de la empresa",
        "Las cuentas reales solo registran operaciones en efectivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las cuentas reales (Activo, Pasivo, Patrimonio) son permanentes y sus saldos trascienden de un período a otro; las nominales (Ingresos, Costos, Gastos) se cierran cada 31 de diciembre."
    },
    {
      id: "bas-cont-u1-q6",
      pregunta: "¿Cuál de las siguientes opciones corresponde a una Cuenta Complementaria o de Valuación de Activo [CR]?",
      opciones: [
        "11131 Bancos Nacionales",
        "12191 Depreciación Acumulada de Propiedad, Planta y Equipo",
        "21211 Proveedores Nacionales",
        "41111 Ventas de Mercaderías"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las cuentas de valuación o complementarias de activo poseen saldo acreedor y se presentan en el Estado de Situación Financiera deduciendo el costo del activo principal."
    },
    {
      id: "bas-cont-u1-q7",
      pregunta: "Cuando una empresa nicaragüense emite un cheque o realiza una transferencia bancaria para pagar a un proveedor, ¿cómo se registra la cuenta Bancos Nacionales?",
      opciones: [
        "Se carga en el Debe porque el banco recibe la orden",
        "Se abona en el Haber porque es un Activo que está disminuyendo",
        "Se registra en el Debe de Capital Social",
        "No se registra hasta fin de mes"
      ],
      respuestaCorrecta: 1,
      explicacion: "Bancos es una cuenta de Activo (naturaleza deudora). Al efectuar un pago sale efectivo de la cuenta bancaria, disminuyendo el activo; por tanto, siempre va en el HABER."
    },
    {
      id: "bas-cont-u1-q8",
      pregunta: "Según la Sección 4 de NIIF para PYMES, ¿cuándo debe clasificarse un Activo como Corriente?",
      opciones: [
        "Cuando tiene una vida útil superior a 5 años",
        "Cuando se espera realizar, vender o consumir en el ciclo normal de operación o dentro de los 12 meses siguientes",
        "Únicamente cuando se trata de terrenos y edificios",
        "Cuando fue adquirido mediante un préstamo hipotecario"
      ],
      respuestaCorrecta: 1,
      explicacion: "El párrafo 4.5 de NIIF para PYMES establece que los activos mantenidos para la venta, consumo o realización dentro del ciclo operativo (o ≤ 12 meses) y el efectivo no restringido son Activos Corrientes."
    },
    {
      id: "bas-cont-u1-q9",
      pregunta: "¿Qué significa el criterio de 'grado de exigibilidad' para clasificar los Pasivos?",
      opciones: [
        "La facilidad con la que un activo se convierte en dinero",
        "La relación inversa al plazo de vencimiento: a menor tiempo para pagar la deuda, mayor grado de exigibilidad (Pasivo Corriente)",
        "El monto total de impuestos pagados a la DGI",
        "El porcentaje de acciones que posee cada socio"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los pasivos se ordenan según su exigibilidad; las deudas que vencen en 12 meses o menos (como Proveedores, Retenciones DGI e INSS) tienen mayor exigibilidad y se clasifican como Pasivo Corriente."
    },
    {
      id: "bas-cont-u1-q10",
      pregunta: "Dentro de la clasificación del Patrimonio o Capital Contable, ¿qué partidas integran el 'Capital Ganado'?",
      opciones: [
        "El Capital Social Aportado y la Prima en Venta de Acciones",
        "Las utilidades o pérdidas acumuladas, la utilidad del ejercicio y las reservas creadas de utilidades",
        "Los préstamos bancarios a largo plazo y las hipotecas",
        "El efectivo en caja general y los inventarios"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Capital Contribuido proviene de los aportes directos de los socios, mientras que el Capital Ganado refleja las utilidades/pérdidas retenidas y reservas provenientes de la operación de la entidad."
    },
    {
      id: "bas-cont-u1-q11",
      pregunta: "Si una empresa en Managua posee Activos Totales por C$ 850,000.00, Pasivos Corrientes por C$ 180,000.00 y Pasivos No Corrientes por C$ 270,000.00, ¿cuánto asciende su Patrimonio Neto?",
      opciones: [
        "C$ 1,300,000.00",
        "C$ 400,000.00",
        "C$ 670,000.00",
        "C$ 580,000.00"
      ],
      respuestaCorrecta: 1,
      explicacion: "Pasivo Total = C$ 180,000 + C$ 270,000 = C$ 450,000. Aplicando la ecuación patrimonial: Patrimonio = Activo - Pasivo = C$ 850,000 - C$ 450,000 = C$ 400,000.00."
    },
    {
      id: "bas-cont-u1-q12",
      pregunta: "¿Cuál es el marco normativo contable oficial adoptado por el CCPN para entidades que no cotizan en bolsa en Nicaragua?",
      opciones: [
        "Únicamente las reglas empíricas de caja sin devengo",
        "Normas Internacionales de Información Financiera para Pequeñas y Medianas Entidades (NIIF para PYMES)",
        "Normativa exclusiva de la Reserva Federal de Estados Unidos",
        "Reglamento interno de cada municipalidad"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Colegio de Contadores Públicos de Nicaragua (CCPN) adoptó oficialmente las NIIF para PYMES como marco técnico de referencia para la preparación de estados financieros en el país."
    }
  ]
};
