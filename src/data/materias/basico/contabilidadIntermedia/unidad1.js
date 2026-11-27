export const unidad1 = {
  id: "bas-interm-u1",
  numero: 1,
  titulo: "Control de Efectivo: Arqueos de Caja Chica y Conciliaciones Bancarias",
  subtitulo: "Fondo fijo (imprest), reposiciones, arqueos sorpresa, conciliación bancaria mensual y tratamiento de diferencias en Nicaragua (C$)",
  tiempoLectura: "38 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Fondo Fijo de Caja Chica (Sistema Imprest):\nEl fondo fijo (imprest) es un monto constante de efectivo (ej. C$ 50,000.00) entregado a un custodio para pagos menores (viáticos, materiales de oficina, fletes, pagos a proveedores ocasionales). La regla de oro: Efectivo en caja + Comprobantes de gastos = Monto fijo del fondo. Cuando los comprobantes suman un umbral (ej. 80% del fondo) o mensualmente, se solicita reposición por el total de comprobantes, debitando las cuentas de gasto correspondientes y acreditando Bancos. El fondo NUNCA se debita ni acredita en las reposiciones; solo se ajusta si la gerencia autoriza cambiar su monto fijo."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Normativa Nicaragua: Caja Chica y Retenciones (Ley 822, DGI)",
      contenido: "• Retención en la fuente: Al pagar a proveedores ocasionales desde caja chica, si el monto supera los límites de la tabla de retenciones (ej. servicios profesionales > C$ 1,000), se debe retener IR (1%-20%) y IVA (15% crédito fiscal si es factura). El custodio debe exigir factura con NIT y retener en el acto.\n• Límite deducibilidad: Gastos de caja chica sin factura no son deducibles para IR (Art. 39 LCT). Todo comprobante debe tener NIT, número de autorización DGI y fecha.\n• Límite efectivo: El Reglamento de la Ley 822 sugiere que pagos > C$ 5,000.00 se hagan por cheque/transferencia, no en efectivo de caja chica."
    },
    {
      tipo: "parrafo",
      contenido: "2. Arqueo de Caja Chica (Sorpresa y Programa):\nEl arqueo es el conteo físico del efectivo (billetes, monedas, vales, cheques) y su comparación con el saldo teórico (Libro Auxiliar de Caja Chica). Tipos:\n• Arqueo Sorpresa: Sin aviso previo al custodio. Detecta desvíos, préstamos personales, gastos no comprobados. Debe hacerlo un auditor interno o contador distinto al custodio.\n• Arqueo Programado: Mensual o quincenal, con presencia del custodio. Verifica concordancia y reposición oportuna.\n• Acta de Arqueo: Documento firmado por arqueador y custodio. Si hay Diferencia (Sobrante/Faltante): Sobrante -> Ingreso (41211); Faltante -> Gasto (61111) o Cuenta por Cobrar al custodio (11341) si hay responsabilidad. Todo faltante > C$ 1,000 requiere investigación formal."
    },
    {
      tipo: "parrafo",
      contenido: "3. Conciliación Bancaria Mensual:\nEs la comparación obligatoria entre el saldo del Libro Banco (contabilidad, cuenta 11131) y el saldo del Estado de Cuenta del Banco. Diferencias típicas en Nicaragua:\n• Cheques en tránsito (emitidos, no cobrados): Restar del saldo banco.\n• Depósitos en tránsito (realizados, no acreditados): Sumar al saldo banco.\n• Cargos bancarios no registrados (comisiones, intereses, chequeras): Debitar Gasto 61311 / Acreditar Banco 11131.\n• Abonos bancarios no registrados (intereses ganados, cobro de efectos, transferencias recibidas): Debitar Banco 11131 / Acreditar Ingreso 41211.\n• Errores del banco: Notificar por escrito; no ajustar contabilidad hasta que el banco corrija.\n• Errores propios: Corregir con asiento de ajuste.\n• Cheques sin fondos (rebotados): Revertir el abono original (Debitar Cliente 11311 / Acreditar Banco 11131) y cargar gasto por comisión si procede.\nLa conciliación debe cuadrar al centavo: Saldo Libro Ajustado = Saldo Banco Ajustado."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Claves para Conciliación Bancaria Efectiva",
      contenido: "1. Hacerla dentro de los primeros 5 días hábiles del mes siguiente.\n2. Usar hoja de trabajo estandarizada: Saldo Libro (+/-) Ajustes = Saldo Conciliado; Saldo Banco (+/-) Ajustes = Saldo Conciliado.\n3. Archivar el estado de cuenta bancario original (PDF/impreso) con la conciliación firmada por el contador y el gerente financiero.\n4. Investigar y resolver diferencias > C$ 500.00 en el mismo mes; no arrastrar saldos de conciliación.\n5. Cheques con > 6 meses sin cobrar: Prescriben (Código Comercio Art. 720); dar de baja del tránsito y volver a cuentas por pagar o ingreso si procede."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Reposición de Caja Chica con retenciones IR e IVA",
      enunciado: "El fondo fijo de caja chica es C$ 50,000.00. El custodio presenta reposición por comprobantes: (a) Materiales oficina C$ 12,000.00 + IVA 15% C$ 1,800.00 = C$ 13,800.00 (factura con retención IVA 100%); (b) Viáticos chofer C$ 8,000.00 (sin retención, monto < límite); (c) Servicios profesionales abogado C$ 15,000.00 + IVA 15% C$ 2,250.00 = C$ 17,250.00 (retención IR 1% = C$ 150.00, retención IVA 100% = C$ 2,250.00). Total comprobantes C$ 39,050.00. Solicita reposición.",
      explicacion: "Total a reponer = C$ 39,050.00. Desglose contable:\n- Gasto Materiales: C$ 12,000.00 (61111)\n- IVA Crédito Materiales: C$ 1,800.00 (11711)\n- Gasto Viáticos: C$ 8,000.00 (61111)\n- Gasto Servicios Profesionales: C$ 15,000.00 (61111)\n- IVA Crédito Servicios: C$ 2,250.00 (11711)\n- Retención IR Abogado: C$ 150.00 (21521)\n- Retención IVA Abogado: C$ 2,250.00 (21541)\nTotal Debe = 12,000+1,800+8,000+15,000+2,250 = C$ 39,050.00\nTotal Haber = 150+2,250 = C$ 2,400.00 (retenciones)\nNeto a pagar de Bancos = 39,050 - 2,400 = C$ 36,650.00",
      asiento: [
        { "cuenta": "61111 - Gastos de Operación (Materiales 12,000 + Viáticos 8,000 + Servicios 15,000)", "debe": 35000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (1,800 + 2,250)", "debe": 4050.00, "haber": 0 },
        { "cuenta": "21521 - Retención IR por Pagar (Abogado 1%)", "debe": 0, "haber": 150.00 },
        { "cuenta": "21541 - Retención IVA por Pagar (100%)", "debe": 0, "haber": 2250.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 36650.00 }
      ],
      cuentasT: [
        { "cuenta": "61111 Gastos Operación", "debe": ["35,000.00"], "haber": [], "saldo": "Deudor: C$ 35,000.00" },
        { "cuenta": "11711 IVA Crédito Fiscal", "debe": ["4,050.00"], "haber": [], "saldo": "Deudor: C$ 4,050.00" },
        { "cuenta": "21521 Retención IR", "debe": [], "haber": ["150.00"], "saldo": "Acreedor: C$ 150.00" },
        { "cuenta": "21541 Retención IVA", "debe": [], "haber": ["2,250.00"], "saldo": "Acreedor: C$ 2,250.00" },
        { "cuenta": "11131 Bancos C$", "debe": [], "haber": ["36,650.00"], "saldo": "Acreedor: C$ 36,650.00 (reposición neta)" }
      ]
    },
    {
      titulo: "Caso 2: Arqueo Sorpresa de Caja Chica con faltante",
      enunciado: "Arqueo sorpresa al 15 de enero: Fondo fijo C$ 50,000.00. Conteo físico: Billetes C$ 28,500.00; Monedas C$ 1,200.00; Vales de gastos sin reponer C$ 18,300.00; Cheque de cliente por cobrar C$ 2,500.00. Total físico + vales = C$ 50,500.00. Diferencia: Sobrante C$ 500.00. El custodio no explica el origen. Registre el arqueo y el sobrante.",
      explicacion: "Total teórico (fondo fijo) = C$ 50,000.00.\nConteo físico: Efectivo 29,700 + Vales 18,300 + Cheque 2,500 = C$ 50,500.00.\nDiferencia: Sobrante C$ 500.00 (50,500 - 50,000).\nComo el custodio no justifica, se registra como ingreso extraordinario (41211). Se debe investigar si corresponde a un pago de cliente no identificado o error en vales.",
      asiento: [
        { "cuenta": "11111 - Caja Chica / Caja General", "debe": 500.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operacionales (Sobrante arqueo)", "debe": 0, "haber": 500.00 }
      ],
      cuentasT: [
        { "cuenta": "11111 Caja Chica", "debe": ["500.00"], "haber": [], "saldo": "Deudor: C$ 500.00 (incremento fondo)" },
        { "cuenta": "41211 Sobrante Arqueo", "debe": [], "haber": ["500.00"], "saldo": "Acreedor: C$ 500.00 (ingreso)" }
      ]
    },
    {
      titulo: "Caso 3: Conciliación Bancaria Mensual con diferencias típicas",
      enunciado: "Al 31 de enero: Saldo Libro Banco (11131) C$ 1,250,000.00. Saldo Estado Cuenta Banco C$ 1,180,000.00. Diferencias detectadas: (1) Cheques emitidos no cobrados: C$ 145,000.00; (2) Depósito en tránsito del 30/ene: C$ 75,000.00; (3) Comisión bancaria no registrada: C$ 2,500.00; (4) Interés ganado cuenta ahorro no registrado: C$ 1,800.00; (5) Cheque de cliente rebotado (sin fondos) C$ 40,000.00 (originalmente abonado). Elabore conciliación y asientos de ajuste.",
      explicacion: "CONCILIACIÓN BANCARIA 31-ENE-202X:\nSaldo Libro (antes ajuste)                    1,250,000.00\n(-) Comisión bancaria                            (2,500.00)\n(+) Interés ganado                                  1,800.00\n(-) Cheque rebotado                              (40,000.00)\n= Saldo Libro AJUSTADO                      1,209,300.00\n\nSaldo Banco (estado cuenta)                 1,180,000.00\n(+) Depósito en tránsito                        75,000.00\n(-) Cheques en tránsito                      (145,000.00)\n= Saldo Banco AJUSTADO                       1,110,000.00\n\n¡NO CUADRA! Diferencia C$ 99,300.00.\nRevisión: Faltó registrar cheque emitido C$ 99,300.00 (proveedor).\nAsiento faltante: Debe 21211 Proveedores / Haber 11131 Bancos.\nSaldo Libro FINAL = 1,209,300 - 99,300 = 1,110,000.00.\nSaldo Banco FINAL = 1,110,000.00. CUADRA.",
      asiento: [
        { "cuenta": "61311 - Intereses Bancarios y Pérdida Cambiaria (Comisión)", "debe": 2500.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 2500.00 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 1800.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operacionales (Interés ganado)", "debe": 0, "haber": 1800.00 },
        { "cuenta": "11311 - Clientes Nacionales (Cheque rebotado)", "debe": 40000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 40000.00 },
        { "cuenta": "21211 - Proveedores Nacionales (Cheque omitido)", "debe": 99300.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 99300.00 }
      ],
      cuentasT: [
        { "cuenta": "Saldo Libro Inicial", "debe": ["1,250,000.00"], "haber": [], "saldo": "C$ 1,250,000.00" },
        { "cuenta": "Ajustes Libro (-Comisión -Rebotado +Interés -Cheque omitido)", "debe": ["1,800.00"], "haber": ["141,800.00"], "saldo": "C$ 1,110,000.00" },
        { "cuenta": "Saldo Banco Inicial", "debe": ["1,180,000.00"], "haber": [], "saldo": "C$ 1,180,000.00" },
        { "cuenta": "Ajustes Banco (+Dep. tránsito -Cheques tránsito)", "debe": ["75,000.00"], "haber": ["145,000.00"], "saldo": "C$ 1,110,000.00" },
        { "cuenta": "CONCILIADO", "debe": [], "haber": [], "saldo": "C$ 1,110,000.00 = C$ 1,110,000.00 ✓" }
      ]
    },
    {
      titulo: "Caso 4: Cheques vencidos (>6 meses) y regularización",
      enunciado: "En la conciliación de junio, aparecen 3 cheques emitidos en noviembre anterior sin cobrar: Ch. 001 C$ 15,000.00 (proveedor A), Ch. 002 C$ 8,500.00 (proveedor B), Ch. 003 C$ 22,000.00 (proveedor C). Total C$ 45,500.00 en tránsito > 6 meses. Según Art. 720 C. Comercio, prescriben. Los proveedores A y B confirman no haberlos recibido; el proveedor C solicita reposición. Regularice.",
      explicacion: "Prescripción cheques (Art. 720 C. Com.): 6 meses desde la fecha de emisión.\n- Proveedor A (C$ 15,000): Prescrito, no reclama -> Ingreso 41211.\n- Proveedor B (C$ 8,500): Prescrito, no reclama -> Ingreso 41211.\n- Proveedor C (C$ 22,000): Solicita reposición -> Anular cheque viejo, emitir nuevo.\nAsientos:\n1. Anular 3 cheques: Debe 11131 Bancos C$ 45,500 / Haber 21211 Proveedores C$ 45,500.\n2. Ingreso A y B: Debe 21211 Proveedores C$ 23,500 / Haber 41211 Ingresos C$ 23,500.\n3. Reposición C: Debe 21211 Proveedores C$ 22,000 / Haber 11131 Bancos C$ 22,000 (nuevo cheque).",
      asiento: [
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 45500.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores Nacionales", "debe": 0, "haber": 45500.00 },
        { "cuenta": "21211 - Proveedores Nacionales (A y B prescritos)", "debe": 23500.00, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operacionales (Prescripción)", "debe": 0, "haber": 23500.00 },
        { "cuenta": "21211 - Proveedores Nacionales (C - Reposición)", "debe": 22000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 22000.00 }
      ],
      cuentasT: [
        { "cuenta": "21211 Proveedores (Anulación 3 cheques)", "debe": [], "haber": ["45,500.00"], "saldo": "Acreedor: C$ 45,500.00 (reversión)" },
        { "cuenta": "41211 Ingreso Prescripción (A+B)", "debe": [], "haber": ["23,500.00"], "saldo": "Acreedor: C$ 23,500.00" },
        { "cuenta": "11131 Bancos (Reposición C)", "debe": [], "haber": ["22,000.00"], "saldo": "Acreedor: C$ 22,000.00 (nuevo pago)" }
      ]
    },
    {
      titulo: "Caso 5: Fondo de Caja Chica en Dólares (USD) para viáticos internacionales",
      enunciado: "La empresa mantiene un fondo fijo de caja chica en USD para viáticos al exterior: US$ 1,000.00. Al 31 de marzo, arqueo: Efectivo US$ 450.00; Comprobantes viáticos US$ 520.00 (hotel, alimentación, taxi); Diferencia sobrante US$ 30.00. Tipo BCN 31/mar: C$ 36.75/US$. Registre en C$ la reposición y el sobrante.",
      explicacion: "1. Fondo fijo USD = US$ 1,000.00.\n2. Comprobantes = US$ 520.00 (gastos viáticos).\n3. Efectivo físico = US$ 450.00.\n4. Teórico = 1,000 - 520 = US$ 480.00. Físico = 450.00. Faltante US$ 30.00 (NO sobrante). Error en enunciado: dice sobrante pero es faltante.\n5. Reposición en USD = US$ 520.00. Al tipo BCN 36.75 = C$ 19,110.00.\n6. Faltante US$ 30.00 = C$ 1,102.50 -> Gasto 61111 o Cuenta por Cobrar al custodio.\n7. Asientos en C$ (moneda funcional).",
      asiento: [
        { "cuenta": "61111 - Gastos de Operación (Viáticos US$ 520 × 36.75)", "debe": 19110.00, "haber": 0 },
        { "cuenta": "11341 - Cuentas por Cobrar - Custodio Caja Chica (Faltante US$ 30 × 36.75)", "debe": 1102.50, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 20212.50 }
      ],
      cuentasT: [
        { "cuenta": "61111 Gasto Viáticos (C$)", "debe": ["19,110.00"], "haber": [], "saldo": "Deudor: C$ 19,110.00" },
        { "cuenta": "11341 Cuenta por Cobrar Custodio", "debe": ["1,102.50"], "haber": [], "saldo": "Deudor: C$ 1,102.50" },
        { "cuenta": "11131 Bancos C$ (Reposición neta)", "debe": [], "haber": ["20,212.50"], "saldo": "Acreedor: C$ 20,212.50" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-interm-u1-q1",
      pregunta: "En el sistema de fondo fijo (imprest) de caja chica, ¿qué ocurre con la cuenta de Caja Chica al hacer una reposición?",
      opciones: [
        "Se debita por el monto repuesto",
        "Se acredita por el monto repuesto",
        "NO se mueve; solo se debitan gastos y se acredita Bancos",
        "Se anula y se recrea"
      ],
      respuestaCorrecta: 2,
      explicacion: "El fondo fijo mantiene su monto constante. La reposición debita las cuentas de gasto/IVA y acredita Bancos (neto de retenciones). La cuenta Caja Chica no se toca."
    },
    {
      id: "bas-interm-u1-q2",
      pregunta: "¿Cuál es el tratamiento contable de un faltante en arqueo de caja chica que no es justificado por el custodio?",
      opciones: [
        "Se ignora si es menor a C$ 1,000",
        "Se carga a Gasto (61111) o Cuenta por Cobrar al custodio (11341)",
        "Se reduce el fondo fijo permanentemente",
        "Se carga a IVA Crédito Fiscal"
      ],
      respuestaCorrecta: 1,
      explicacion: "Faltante no justificado = Gasto (61111) si se asume pérdida, o Cuenta por Cobrar al custodio (11341) si hay responsabilidad personal y se espera recupero."
    },
    {
      id: "bas-interm-u1-q3",
      pregunta: "En la conciliación bancaria, los cheques emitidos pero no cobrados por el banco (en tránsito) ¿cómo se tratan?",
      opciones: [
        "Se suman al saldo del libro",
        "Se restan del saldo del banco",
        "Se suman al saldo del banco",
        "Se ignoran hasta que se cobren"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cheques en tránsito: ya salieron del libro (se acreditó Banco), pero el banco aún no los carga. Para conciliar, se RESTAN del saldo del estado de cuenta bancario."
    },
    {
      id: "bas-interm-u1-q4",
      pregunta: "Un cheque de cliente depositado es devuelto por 'sin fondos' (rebotado). ¿Qué asiento corrige el error?",
      opciones: [
        "Debe 11131 Bancos / Haber 11311 Clientes",
        "Debe 11311 Clientes / Haber 11131 Bancos",
        "Debe 41111 Ventas / Haber 11311 Clientes",
        "Debe 61111 Gastos / Haber 11131 Bancos"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cheque rebotado: Se revierte el abono original. Debe 11311 Clientes (vuelve a deber) / Haber 11131 Bancos (sale el dinero). Si hay comisión bancaria, adicional Debe 61311 / Haber 11131."
    },
    {
      id: "bas-interm-u1-q5",
      pregunta: "Según el Código de Comercio Art. 720, ¿cuánto tiempo tiene un cheque para ser presentado al cobro antes de prescribir?",
      opciones: [
        "30 días",
        "3 meses",
        "6 meses",
        "1 año"
      ],
      respuestaCorrecta: 2,
      explicacion: "Art. 720 C. Comercio: La acción cambiaria contra el librador prescribe a los 6 meses contados desde la fecha de emisión."
    },
    {
      id: "bas-interm-u1-q6",
      pregunta: "¿Qué se hace con un cheque prescrito (>6 meses) que el proveedor NO ha reclamado?",
      opciones: [
        "Se mantiene en tránsito indefinidamente",
        "Se anula y se reconoce como Ingreso (41211) por prescripción",
        "Se paga automáticamente al fisco",
        "Se destruye y se olvida"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cheque prescrito sin reclamo: Anular (Debe Banco / Haber Proveedores) y reconocer Ingreso 41211 por prescripción de la obligación."
    },
    {
      id: "bas-interm-u1-q7",
      pregunta: "¿Cuál es el plazo recomendado para realizar la conciliación bancaria mensual?",
      opciones: [
        "Antes del día 10 del mes siguiente",
        "Dentro de los primeros 5 días hábiles del mes siguiente",
        "Al cierre del año fiscal",
        "Cada trimestre"
      ],
      respuestaCorrecta: 1,
      explicacion: "Buena práctica y normativa interna: conciliar dentro de los primeros 5 días hábiles del mes siguiente para detectar y corregir errores oportunamente."
    },
    {
      id: "bas-interm-u1-q8",
      pregunta: "Al pagar un gasto de caja chica a un proveedor ocasional por servicios profesionales de C$ 15,000.00 + IVA, ¿qué retenciones se deben practicar?",
      opciones: [
        "Solo IR 1%",
        "IR 1% + IVA 100% (retención)",
        "Solo IVA 15%",
        "No hay retención por ser caja chica"
      ],
      respuestaCorrecta: 1,
      explicacion: "Servicios profesionales > C$ 1,000: Retención IR 1% (Art. 87 LCT) y Retención IVA 100% (Art. 45 LCT). El custodio debe retener en el acto y entregar al proveedor el neto."
    },
    {
      id: "bas-interm-u1-q9",
      pregunta: "¿Qué diferencia hay entre un arqueo sorpresa y uno programado?",
      opciones: [
        "El sorpresa lo hace el custodio; el programado el auditor",
        "El sorpresa es sin aviso previo; el programado es con aviso y presencia del custodio",
        "El sorpresa es mensual; el programado es anual",
        "No hay diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Arqueo sorpresa: sin aviso, detecta fraudes/préstamos. Arqueo programado: con aviso, verificación rutinaria con el custodio presente."
    },
    {
      id: "bas-interm-u1-q10",
      pregunta: "En la conciliación bancaria, un depósito en tránsito (hecho el último día del mes, acreditado por el banco el 1ro del mes siguiente) ¿cómo se trata?",
      opciones: [
        "Se resta del saldo libro",
        "Se suma al saldo banco",
        "Se ignora",
        "Se registra como ingreso anticipado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Depósito en tránsito: ya está en el libro (se debitó Banco), pero el banco aún no lo acredita. Para conciliar, se SUMA al saldo del estado de cuenta bancario."
    },
    {
      id: "bas-interm-u1-q11",
      pregunta: "Si en la conciliación bancaria hay una diferencia de C$ 500.00 que no se logra identificar tras investigación razonable, ¿qué procedimiento sigue?",
      opciones: [
        "Forzar el cuadre con un asiento a 'Diferencias en Conciliación'",
        "Registrar como gasto/ingreso según sea faltante/sobrante y documentar la investigación",
        "Esperar al próximo mes a ver si aparece",
        "Culpar al banco y no ajustar"
      ],
      respuestaCorrecta: 1,
      explicacion: "Diferencias no identificadas tras investigación: registrar como gasto (faltante) o ingreso (sobrante) en 61111/41211, documentando la investigación. No usar cuentas 'parche'."
    },
    {
      id: "bas-interm-u1-q12",
      pregunta: "Una empresa tiene fondo fijo de caja chica en USD (US$ 1,000). Al arquear, hay faltante de US$ 50. Tipo BCN C$ 36.50. ¿Cómo se registra en moneda funcional (C$)?",
      opciones: [
        "No se registra por ser moneda extranjera",
        "Se registra el faltante en C$ al tipo de cambio del día (50 × 36.50 = C$ 1,825) como gasto o cuenta por cobrar al custodio",
        "Se registra solo en USD",
        "Se ignora por ser monto menor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Todo se registra en moneda funcional (C$). Faltante US$ 50 × tipo BCN 36.50 = C$ 1,825. Se debita 61111 Gasto o 11341 CxC Custodio / Haber 11131 Bancos (reposición neta en C$)."
    }
  ]
};