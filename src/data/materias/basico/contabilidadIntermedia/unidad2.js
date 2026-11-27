export const unidad2 = {
  id: "bas-interm-u2",
  numero: 2,
  titulo: "Cuentas por Cobrar: Estimación para Incobrables y Descuento de Documentos",
  subtitulo: "Métodos de provisión (porcentaje de ventas, antigüedad de saldos, análisis individual), descuento de pagarés en banco (con/sin recurso), y tratamiento NIIF PYMES Sección 11 en Nicaragua",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Reconocimiento Inicial y Posterior de Cuentas por Cobrar (NIIF PYMES Secc. 11):\nLas cuentas por cobrar comerciales se reconocen inicialmente al valor de la factura (precio de transacción) y posteriormente al costo amortizado usando el método de la tasa de interés efectiva. En la práctica de corto plazo (vencimiento < 1 año), el costo amortizado ≈ valor nominal menos provisión para incobrables. Se deben clasificar en: CxC Comerciales (clientes), CxC Relacionadas (partes vinculadas), CxC Empleados (anticipos, préstamos), CxC Fiscales (IVA crédito, retenciones a favor), y Otras CxC."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Requisitos DGI para Deducibilidad de Cuentas Incobrables (Ley 822 Art. 39, 43)",
      contenido: "Para que una cuenta incobrable sea gasto deducible en IR Anual:\n1. Debe haber sido incluida en ingresos gravados (base de IVA e IR).\n2. Debe estar debidamente documentada (factura, contrato, pagaré).\n3. Debe acreditarse la imposibilidad de cobro: juicio ejecutivo fallido, quiebra del deudor, prescripción (4 años Art. 1996 C. Civil), o costo de cobro > monto adeudado.\n4. La provisión contable (estimación) NO es deducible; solo lo es la BAJA EFECTIVA (escrituración) de la cuenta específica cuando se cumple lo anterior."
    },
    {
      tipo: "parrafo",
      contenido: "2. Métodos de Estimación de la Provisión para Incobrables:\n• Método del Porcentaje de Ventas (Enfoque Estado de Resultados): Aplica un % histórico de incobrabilidad sobre las ventas a crédito netas del período. Ej: Ventas crédito C$ 10,000,000; % histórico 1.5% -> Gasto provisión C$ 150,000. Simple pero no considera la antigüedad real de los saldos.\n• Método de Antigüedad de Saldos (Enfoque Balance General): Clasifica CxC por rangos de días (0-30, 31-60, 61-90, 91-120, >120) y aplica % crecientes de incobrabilidad. Ej: 0-30 días 1%, 31-60 3%, 61-90 10%, 91-120 25%, >120 50%. Suma = Provisión requerida al cierre. Ajuste = Provisión requerida - Saldo actual provisión.\n• Análisis Individual (Casuístico): Para CxC grandes o de alto riesgo, evalúa caso por caso: capacidad de pago, garantías, historial, situación legal. Complementa a los métodos estadísticos.\n• Método Híbrido: Usa antigüedad para la masa y análisis individual para saldos > umbral (ej. > C$ 100,000)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Mejor Práctica en Nicaragua: Antigüedad + Análisis Individual",
      contenido: "La DGI y auditores exigen que la provisión refleje la realidad. Usar solo % de ventas subestima riesgo en clientes morosos antiguos. La matriz de antigüedad mensual (0-30, 31-60, 61-90, 91-120, >120) con % crecientes es el estándar. Para saldos > C$ 50,000 o > 90 días, hacer análisis individual documentado (cartas de cobro, visitas, abogados)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Descuento de Documentos (Pagarés, Facturas) en Banco:\nUna empresa puede obtener liquidez anticipada descontando sus documentos por cobrar:\n• Descuento SIN RECURSO (Non-recourse): El banco asume el riesgo de insolvencia del deudor. La empresa da de baja la CxC (Crédito 11311) y reconoce el gasto financiero por el descuento (Débito 61311). No hay contingencia.\n• Descuento CON RECURSO (With recourse): La empresa responde si el deudor no paga. Contablemente: Se da de baja la CxC original (11311) y se reconoce un Pasivo Contingente / CxC Descontadas (21221) por el monto nominal. Al vencimiento, si el deudor paga, se cancela el pasivo; si no paga, la empresa reembolsa al banco (Débito 21221 / Crédito 11131).\n• Cálculo del descuento: D = VN × d × t (descuento comercial). Valor líquido = VN - D."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Tratamiento NIIF PYMES Secc. 11 y Norma SIBOIF",
      contenido: "• NIIF PYMES 11.13: Si la transferencia de CxC no califica para 'derecho a baja' (derecho a baja = transferencia sustancial de riesgos y beneficios), se mantiene el activo y se reconoce un pasivo financiero (préstamo garantizado con la CxC). El descuento CON RECURSO típicamente NO califica para baja.\n• SIBOIF: Los bancos deben provisionar los documentos descontados según categoría de riesgo del deudor final, no del cedente.\n• IVA: El descuento bancario (interés) no genera IVA. La cesión de CxC sin recurso puede considerarse exportación de servicios (tasa 0% IVA) si el banco es del exterior."
    },
    {
      tipo: "parrafo",
      contenido: "4. Baja Efectiva (Escrituración) de Cuentas Incobrables:\nCuando se agotan las gestiones de cobro y se cumple lo exigido por la DGI (Art. 39, 43 LCT):\n1. Asiento: Débito 61114 Gasto por Cuentas Incobrables (o 51111 Costo de Ventas si se prefiere) / Crédito 11311 Clientes (baja CxC) / Crédito 11319 Provisión para Incobrables (liberación provisión).\n2. Si no había provisión suficiente: Débito 61114 (monto total) / Crédito 11311 (saldo CxC) / Débito 11319 Provisión (saldo existente).\n3. Documentación obligatoria para DGI: Copia de demanda judicial, sentencia firme declarando insolvencia, certificado de quiebra, acta de conciliación fallida, o certificación de que costo de cobro > monto.\n4. Recuperación posterior: Si se cobra una cuenta ya dada de baja, Débito 11131 Bancos / Crédito 41211 Ingreso por Recuperación de CxC Dadas de Baja (ingreso gravado IVA 0%, ingreso gravable IR)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Provisión por Antigüedad de Saldos (Matriz mensual)",
      enunciado: "Al 31 de octubre, Distribuidora Occidental S.A. tiene CxC totales C$ 2,500,000.00. Matriz de antigüedad: 0-30 días C$ 1,200,000 (1%); 31-60 C$ 500,000 (3%); 61-90 C$ 300,000 (10%); 91-120 C$ 250,000 (25%); >120 C$ 250,000 (50%). Saldo actual provisión (11319) C$ 45,000.00. Calcule provisión requerida, ajuste y registre.",
      explicacion: "Provisión requerida por rangos:\n0-30: 1,200,000 × 1% = 12,000\n31-60: 500,000 × 3% = 15,000\n61-90: 300,000 × 10% = 30,000\n91-120: 250,000 × 25% = 62,500\n>120: 250,000 × 50% = 125,000\nTotal provisión REQUERIDA = C$ 244,500.00\nSaldo actual provisión = C$ 45,000.00\nAJUSTE (aumento provisión) = 244,500 - 45,000 = C$ 199,500.00\nGasto del mes (61114) = C$ 199,500.00",
      asiento: [
        { "cuenta": "61114 - Gasto por Estimación de Cuentas Incobrables", "debe": 199500.00, "haber": 0 },
        { "cuenta": "11319 - Provisión para Cuentas de Cobro Dudoso", "debe": 0, "haber": 199500.00 }
      ],
      cuentasT: [
        { "cuenta": "11319 Provisión Incobrables (Inicial 45,000 + Ajuste 199,500)", "debe": [], "haber": ["244,500.00"], "saldo": "Acreedor: C$ 244,500.00" },
        { "cuenta": "61114 Gasto Estimación Incobrables", "debe": ["199,500.00"], "haber": [], "saldo": "Deudor: C$ 199,500.00" },
        { "cuenta": "CxC Netas Realizables (2,500,000 - 244,500)", "debe": [], "haber": [], "saldo": "C$ 2,255,500.00" }
      ]
    },
    {
      titulo: "Caso 2: Análisis Individual de Cliente Mayor (Saldo > C$ 100,000)",
      enunciado: "Cliente 'Construcciones del Norte S.A.' debe C$ 350,000.00 (vencido 150 días). La empresa inició demanda ejecutiva (gastos legales C$ 15,000). El abogado informa que el cliente tiene bienes embargables por C$ 200,000 y deudas prioritarias (laborales, fiscales) por C$ 180,000. Recuperación estimada neta = C$ 20,000. Saldo provisión actual para este cliente C$ 50,000. Ajuste individual.",
      explicacion: "Análisis individual:\nDeuda total: C$ 350,000\nRecuperación esperada neta: C$ 20,000 (embargables 200k - prioritarios 180k = 20k)\nPérdida esperada (incobrable): 350,000 - 20,000 = C$ 330,000\nProvisión actual para este cliente: C$ 50,000\nAJUSTE INDIVIDUAL (aumento): 330,000 - 50,000 = C$ 280,000\nEste ajuste se suma al de la matriz general. Documentar en carpeta del cliente: informe abogado, embargo, deudas prioritarias.",
      asiento: [
        { "cuenta": "61114 - Gasto por Estimación de Cuentas Incobrables (Ajuste Individual)", "debe": 280000.00, "haber": 0 },
        { "cuenta": "11319 - Provisión para Cuentas de Cobro Dudoso", "debe": 0, "haber": 280000.00 }
      ],
      cuentasT: [
        { "cuenta": "11319 Provisión (Incremento Individual)", "debe": [], "haber": ["280,000.00"], "saldo": "Acreedor: C$ 330,000.00 (sobre este cliente)" },
        { "cuenta": "61114 Gasto Estimación", "debe": ["280,000.00"], "haber": [], "saldo": "Deudor: C$ 280,000.00" },
        { "cuenta": "CxC Cliente Construcciones Norte (Neto)", "debe": [], "haber": [], "saldo": "C$ 20,000.00 (valor recuperable)" }
      ]
    },
    {
      titulo: "Caso 3: Descuento de Pagaré SIN RECURSO en Banco",
      enunciado: "Exportadora Café S.A. descuenta en Banpro un pagaré de un cliente europeo por US$ 50,000.00 (vencimiento 90 días). Tasa descuento comercial 8% anual (base 360). Operación SIN RECURSO. Tipo BCN: C$ 36.80/US$. Registre la operación en C$.",
      explicacion: "1. Valor Nominal VN = US$ 50,000.00.\n2. Descuento D = 50,000 × 0.08 × (90/360) = US$ 1,000.00.\n3. Valor Líquido VL = 50,000 - 1,000 = US$ 49,000.00.\n4. En C$ (tipo 36.80): VN = 50,000 × 36.80 = C$ 1,840,000.00; D = 1,000 × 36.80 = C$ 36,800.00; VL = 49,000 × 36.80 = C$ 1,803,200.00.\n5. SIN RECURSO: Baja definitiva de CxC. Gasto financiero = descuento.\n6. IVA: El descuento (interés) no genera IVA. La cesión de CxC al exterior = tasa 0% IVA (exportación servicio).",
      asiento: [
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 1803200.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Bancarios y Pérdida Cambiaria (Descuento)", "debe": 36800.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales (CxC dada de baja)", "debe": 0, "haber": 1840000.00 }
      ],
      cuentasT: [
        { "cuenta": "11131 Bancos C$ (Valor líquido)", "debe": ["1,803,200.00"], "haber": [], "saldo": "Deudor: C$ 1,803,200.00" },
        { "cuenta": "61311 Gasto Descuento Bancario", "debe": ["36,800.00"], "haber": [], "saldo": "Deudor: C$ 36,800.00" },
        { "cuenta": "11311 Clientes (Baja CxC)", "debe": [], "haber": ["1,840,000.00"], "saldo": "Acreedor: C$ 1,840,000.00 (baja)" }
      ]
    },
    {
      titulo: "Caso 4: Descuento de Facturas CON RECURSO y contingencia",
      enunciado: "Industrial Nicaraguense S.A. descuenta en Lafise facturas por C$ 800,000.00 (vencimiento 60 días) a tasa descuento 12% anual comercial. Operación CON RECURSO. Tipo BCN no aplica (moneda nacional). La empresa debe registrar la contingencia. Al vencimiento (60 días), el cliente paga C$ 750,000.00 y una factura de C$ 50,000.00 queda impaga. El banco cobra la diferencia a la empresa. Registre descuento inicial, vencimiento pago parcial y reembolso impago.",
      explicacion: "1. Descuento D = 800,000 × 0.12 × (60/360) = C$ 16,000.00.\n   VL = 800,000 - 16,000 = C$ 784,000.00.\n2. CON RECURSO: No dar de baja CxC. Registrar pasivo por documentos descontados (21221).\n   Asiento inicial: Debe 11131 Bancos 784,000 + 61311 Gasto Descuento 16,000 / Haber 21221 Documentos Descontados 800,000.\n3. Vencimiento (60 días): Cliente paga 750,000. Una factura 50,000 impaga.\n   Banco cobra a empresa: Debe 21221 Documentos Descontados 50,000 / Haber 11131 Bancos 50,000.\n   Cancelar pasivo por pagado: Debe 21221 750,000 / Haber 11311 Clientes 750,000.\n   Impago queda en 21221 hasta que empresa lo recupere o lo dé de baja.",
      asiento: [
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 784000.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Bancarios y Pérdida Cambiaria (Descuento)", "debe": 16000.00, "haber": 0 },
        { "cuenta": "21221 - Documentos Descontados con Recurso (Pasivo)", "debe": 0, "haber": 800000.00 },
        { "cuenta": "11311 - Clientes Nacionales (Pago 750,000)", "debe": 0, "haber": 750000.00 },
        { "cuenta": "21221 - Documentos Descontados con Recurso (Cancelación pagado)", "debe": 750000.00, "haber": 0 },
        { "cuenta": "21221 - Documentos Descontados con Recurso (Impago 50,000 - Reembolso banco)", "debe": 50000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 50000.00 }
      ],
      cuentasT: [
        { "cuenta": "21221 Doc. Descontados (Inicial 800,000 - Pagado 750,000 - Reembolso 50,000)", "debe": ["800,000.00"], "haber": ["800,000.00"], "saldo": "0.00" },
        { "cuenta": "11311 Clientes (Pago recibido)", "debe": [], "haber": ["750,000.00"], "saldo": "Acreedor: C$ 750,000.00 (reducción)" },
        { "cuenta": "61311 Gasto Descuento", "debe": ["16,000.00"], "haber": [], "saldo": "Deudor: C$ 16,000.00" },
        { "cuenta": "11131 Bancos (VL inicial 784k - Reembolso 50k)", "debe": ["784,000.00"], "haber": ["50,000.00"], "saldo": "Deudor neto: C$ 734,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Baja Efectiva (Escrituración) de Cuenta Incobrable con Recuperación Posterior",
      enunciado: "Cliente 'Muebles del Sur S.A.' fue declarado en quiebra (sentencia firme). CxC C$ 180,000.00. Provisión acumulada para este cliente C$ 150,000.00. La empresa da de baja la cuenta. Dos años después, el síndico liquida activos y paga dividendos a acreedores: la empresa recibe C$ 12,000.00. Registre baja inicial y recuperación posterior.",
      explicacion: "1. BAJA INICIAL (Escrituración):\n   Débito 61114 Gasto Incobrables C$ 180,000 (monto total CxC)\n   Crédito 11311 Clientes C$ 180,000 (baja CxC)\n   Crédito 11319 Provisión Incobrables C$ 150,000 (liberación provisión)\n   Neto gasto P&G = 180,000 - 150,000 = C$ 30,000.\n   Documentación: Sentencia quiebra, certificado síndico, lista acreedores.\n\n2. RECUPERACIÓN POSTERIOR (2 años después):\n   Recibe C$ 12,000 del síndico.\n   Débito 11131 Bancos C$ 12,000\n   Crédito 41211 Ingreso Recuperación CxC Dadas de Baja C$ 12,000\n   (IVA 0% - recuperación de pérdida; IR gravable).",
      asiento: [
        { "cuenta": "61114 - Gasto por Estimación de Cuentas Incobrables (Baja)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "11319 - Provisión para Cuentas de Cobro Dudoso (Liberación)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes Nacionales (Baja CxC)", "debe": 0, "haber": 330000.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 12000.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operacionales (Recuperación CxC Baja)", "debe": 0, "haber": 12000.00 }
      ],
      cuentasT: [
        { "cuenta": "11311 Clientes (Baja)", "debe": [], "haber": ["330,000.00"], "saldo": "0.00 (cancelada)" },
        { "cuenta": "11319 Provisión (Liberación)", "debe": ["150,000.00"], "haber": [], "saldo": "0.00 (sobre este cliente)" },
        { "cuenta": "61114 Gasto Neto Baja", "debe": ["30,000.00"], "haber": [], "saldo": "Deudor: C$ 30,000.00 (efecto P&G)" },
        { "cuenta": "41211 Ingreso Recuperación", "debe": [], "haber": ["12,000.00"], "saldo": "Acreedor: C$ 12,000.00 (ingreso posterior)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-interm-u2-q1",
      pregunta: "Según NIIF PYMES Sección 11, ¿cómo se miden posteriormente las cuentas por cobrar comerciales de corto plazo?",
      opciones: [
        "Al valor nominal sin provisión",
        "Al costo amortizado ≈ valor nominal menos provisión",
        "Al valor razonable con cambios en resultados",
        "Al costo histórico sin ajustes"
      ],
      respuestaCorrecta: 1,
      explicacion: "Para CxC de corto plazo (< 1 año), el costo amortizado es prácticamente igual al valor nominal menos la provisión para incobrables."
    },
    {
      id: "bas-interm-u2-q2",
      pregunta: "¿Cuál es el requisito principal de la DGI (Ley 822) para que una cuenta incobrable sea gasto deducible en IR?",
      opciones: [
        "Tener una provisión contable del 100%",
        "Haber agotado la vía judicial y acreditar imposibilidad de cobro (sentencia, quiebra, prescripción)",
        "Tener la factura original",
        "Haber pasado 1 año sin cobrar"
      ],
      respuestaCorrecta: 1,
      explicacion: "La DGI exige acreditación de imposibilidad de cobro: sentencia judicial firme, quiebra, prescripción (4 años), o costo de cobro > monto. La provisión contable NO es deducible; solo la baja efectiva."
    },
    {
      id: "bas-interm-u2-q3",
      pregunta: "En el método de antigüedad de saldos, ¿qué porcentaje de incobrabilidad se suele aplicar a saldos > 120 días?",
      opciones: [
        "1-2%",
        "10-15%",
        "25-50% o más",
        "0%"
      ],
      respuestaCorrecta: 2,
      explicacion: "Saldos > 120 días tienen altísima probabilidad de incobrabilidad; típico 25-50% o 100% si hay quiebra/demanda."
    },
    {
      id: "bas-interm-u2-q4",
      pregunta: "¿Cuál es la diferencia contable clave entre descuento SIN RECURSO y CON RECURSO?",
      opciones: [
        "En SIN RECURSO se da de baja la CxC; en CON RECURSO se mantiene y se registra pasivo contingente",
        "En SIN RECURSO la tasa es menor",
        "En CON RECURSO no hay gasto financiero",
        "No hay diferencia contable"
      ],
      respuestaCorrecta: 0,
      explicacion: "SIN RECURSO: banco asume riesgo -> baja CxC + gasto descuento. CON RECURSO: empresa responde si deudor no paga -> mantiene CxC + registra pasivo 21221 Documentos Descontados."
    },
    {
      id: "bas-interm-u2-q5",
      pregunta: "Al descontar un pagaré SIN RECURSO, ¿qué cuenta se acredita por el valor nominal del documento?",
      opciones: [
        "11131 Bancos",
        "61311 Intereses Bancarios",
        "11311 Clientes (CxC)",
        "21221 Documentos Descontados"
      ],
      respuestaCorrecta: 2,
      explicacion: "SIN RECURSO = venta verdadera del documento. Se da de baja la CxC (11311) por su valor nominal. El descuento va a 61311 y el neto a 11131 Bancos."
    },
    {
      id: "bas-interm-u2-q6",
      pregunta: "En el descuento CON RECURSO, ¿qué cuenta pasivo se usa para registrar la obligación de responder si el deudor no paga?",
      opciones: [
        "21311 Préstamos Bancarios CP",
        "21221 Documentos Descontados con Recurso",
        "21211 Proveedores",
        "21531 IVA Débito por Pagar"
      ],
      respuestaCorrecta: 1,
      explicacion: "CON RECURSO: No hay baja de CxC. Se registra pasivo 21221 Documentos Descontados con Recurso por el nominal. Al vencimiento, si deudor paga, se cancela 21221; si no paga, empresa reembolsa banco (Debe 21221 / Haber 11131)."
    },
    {
      id: "bas-interm-u2-q7",
      pregunta: "Según Ley 822 Art. 39 y 43, ¿qué NO es deducible para IR Anual?",
      opciones: [
        "La baja efectiva de una cuenta incobrable documentada",
        "La provisión contable (estimación) para incobrables",
        "Los gastos judiciales de cobro",
        "La pérdida por quiebra del deudor"
      ],
      respuestaCorrecta: 1,
      explicacion: "La provisión contable (estimación) NO es deducible. Solo lo es la BAJA EFECTIVA (escrituración) de la cuenta específica cuando se acredita imposibilidad de cobro (sentencia, quiebra, prescripción)."
    },
    {
      id: "bas-interm-u2-q8",
      pregunta: "Al dar de baja una cuenta incobrable que tenía provisión parcial, ¿qué asiento se registra?",
      opciones: [
        "Debe 61114 / Haber 11311 + 11319",
        "Debe 61114 + 11319 / Haber 11311",
        "Debe 11311 / Haber 61114 + 11319",
        "Solo Debe 11319 / Haber 11311"
      ],
      respuestaCorrecta: 1,
      explicacion: "Baja con provisión: Debe 61114 (gasto total CxC) + Debe 11319 (liberación provisión) / Haber 11311 (baja CxC). Gasto neto P&G = CxC - Provisión."
    },
    {
      id: "bas-interm-u2-q9",
      pregunta: "Si se recupera una cuenta ya dada de baja por incobrable, ¿cómo se registra el ingreso?",
      opciones: [
        "Crédito 11311 Clientes",
        "Crédito 11319 Provisión",
        "Crédito 41211 Ingreso por Recuperación de CxC Dadas de Baja",
        "Crédito 61114 Gasto Incobrables (reversión)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Recuperación posterior a baja: Débito 11131 Bancos / Crédito 41211 Ingreso por Recuperación de CxC Dadas de Baja. IVA 0%, IR gravable."
    },
    {
      id: "bas-interm-u2-q10",
      pregunta: "En el método del porcentaje de ventas para provisión, si las ventas a crédito son C$ 10,000,000 y el % histórico de incobrabilidad es 1.2%, ¿cuál es el gasto de provisión del período?",
      opciones: [
        "C$ 12,000",
        "C$ 120,000",
        "C$ 1,200,000",
        "C$ 12,000,000"
      ],
      respuestaCorrecta: 1,
      explicacion: "10,000,000 × 1.2% = C$ 120,000. Este método estima gasto basado en ventas, no en saldos actuales."
    },
    {
      id: "bas-interm-u2-q11",
      pregunta: "¿Qué sucede contablemente al vencimiento de un documento descontado CON RECURSO si el deudor paga?",
      opciones: [
        "La empresa paga al banco el monto nominal",
        "Se cancela el pasivo 21221 y se acredita la CxC del cliente",
        "Se registra un ingreso extraordinario",
        "No hay asiento, el banco cobra directo al deudor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Vencimiento con pago: Debe 21221 Documentos Descontados / Haber 11311 Clientes (el banco cobró al deudor y cancela la obligación de la empresa)."
    },
    {
      id: "bas-interm-u2-q12",
      pregunta: "¿Qué exige NIIF PYMES Sección 11 para que una transferencia de CxC califique para 'derecho a baja' (derecho a baja)?",
      opciones: [
        "Que sea sin recurso solamente",
        "Transferencia sustancial de riesgos y beneficios del activo",
        "Que el banco acepte",
        "Que sea en moneda extranjera"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIIF PYMES 11.13: Solo se da de baja el activo si se transfieren sustancialmente todos los riesgos y beneficios. El descuento CON RECURSO típicamente NO califica (la empresa retiene riesgo de crédito)."
    }
  ]
};