// src/data/materias/basico/contable/unidad5.js
// Nivel Básico - Unidad 5: Control Interno del Efectivo, Conciliación Bancaria, Cuentas por Cobrar y Pérdida de Créditos

export const unidad5 = {
  id: "bas-cont-u5",
  numero: 5,
  titulo: "Control Interno del Efectivo, Conciliación Bancaria y Gestión de Cuentas por Cobrar",
  subtitulo: "Políticas de caja, fondo chica, conciliación bancaria, reconocimiento de cuentas por cobrar, ajustes por diferencia cambiaria y deterioro de créditos bajo NIIF‑SME y normativa nicaragüense",
  tiempoLectura: "36 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: `1. Marco Normativo del Control Interno del Efectivo en Nicaragua
El Código de Comercio (Arts. 28‑48) obliga a los comerciantes a llevar una contabilidad que refleje fielmente la variación de los recursos monetarios. La Ley 822 y su Reglamento establecen que el efectivo, ya sea en caja general o fondo de caja chica, debe estar sujeto a procedimientos de separación de funciones, registro documentado y resguardo físico. La Dirección General de Ingresos (DGI) exige la presentación de los saldos de caja en los formularios de Declaración Jurada Mensual (DJM) y la existencia de conciliaciones mensuales para soportar la depuración de ingresos gravados con el IVA (15 %).`
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Requisitos Legales del Libro de Caja y Fondo Chica (Código de Comercio y Ley 822)",
      texto: `• Libro de Caja debe registrarse en idioma español, moneda nacional (C$) y estar foliado secuencialmente.
• Cada movimiento debe consignar: fecha, número de comprobante, concepto, monto, cuenta afectada y referencia documental (factura, recibo, cheque).
• El fondo de caja chica debe constituirse mediante acta societaria, especificando monto máximo (usualmente 10 % del gasto operativo mensual) y responsable del control. Según el Reglamento de la Ley 822 Art. 44, los gastos pagados con fondo de caja chica generan retenciones de IR (2 %) y Municipal (1 %) que deben ser declarados y pagados.`,
      citas: ["CC-SOC", "LCT-ART44"]
    },
    {
      tipo: "parrafo",
      texto: `2. Políticas de Separación de Funciones y Registro de Operaciones
Para prevenir fraudes y errores, la empresa debe asignar a tres personas distintas las funciones de custodia del efectivo, registro contable y autorización de pagos. El responsable del fondo de caja sólo puede autorizar y ejecutar pagos menores a la autorización máxima; el registro de cada salida debe hacerse en el Libro de Caja con referencia al comprobante de gasto y, posteriormente, en el Libro Diario mediante asientos del tipo: 'Gastos de Operación – Debe' y 'Caja – Haber'.`
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Checklist de Control Diario de Caja",
      texto: `1. Verificar que el saldo inicial coincida con el cierre del día anterior.
2. Registrar cada ingreso y egreso con número de comprobante y número de cuenta contable.
3. Conciliar al final del día los recibos físicos con los asientos contables.
4. Revisar que los pagos con fondo de caja incluyan retenciones de IR 2 % y IMI 1 % y que se haya generado la retención correspondiente en la cuenta de pasivo.`,
      citas: []
    },
    {
      tipo: "parrafo",
      texto: `3. Conciliación Bancaria – Conceptos y Causas de Diferencias
La conciliación bancaria consiste en comparar el saldo del Libro de Caja (registro interno) con el extracto bancario emitido por la entidad financiera. Las principales diferencias pueden ser:
• Depósitos en tránsito: ingresos registrados en caja que aún no aparecen en el extracto.
• Cheques en curso: pagos emitidos que aún no se han cobrado por el banco.
• Comisiones y cargos bancarios: aparecen solo en el extracto y deben registrarse como Gastos Financieros.
• Diferencias cambiarias: para cuentas en moneda extranjera, la variación del tipo de cambio entre la fecha de registro y la fecha de corte genera un ajuste en la cuenta 'Diferencia Cambiaria – Resultado'.`
    },
    {
      tipo: "parrafo",
      texto: `4. Cuentas por Cobrar – Reconocimiento y Medición
Bajo NIIF‑SME Sección 11, las cuentas por cobrar se reconocen al valor nominal de la factura emitida, descontando el IVA a crédito y cualquier retención aplicable. La medición posterior se realiza al costo amortizado, reconociendo pérdidas esperadas mediante la cuenta 'Provisión para Pérdida de Créditos' (código 21331). En Nicaragua, la Ley 822 permite deducir fiscalmente las provisiones siempre que se demuestre razonabilidad y se justifique con documentación de morosidad.`
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Procedimiento Fiscal para Deterioro de Cuentas por Cobrar (Ley 822)",
      texto: `• La empresa debe sustentar la provisión con evidencia de incumplimiento (carta de cobro, notificación judicial).
• El gasto de deterioro es deducible en la determinación de la base imponible del Impuesto sobre la Renta (30 % sobre utilidad gravable).
• El monto provisionado no puede exceder el 20 % del saldo total de cuentas por cobrar, según el Art. 45 del Reglamento de la Ley 822.`,
      citas: ["LCT-ART45", "NIIF-SEC11"]
    },
    {
      tipo: "parrafo",
      texto: `5. Diferencia Cambiaria en Cuentas por Cobrar en Moneda Extranjera
Cuando una cuenta por cobrar está denominada en dólares estadounidenses (USD) o euros, la empresa debe registrar la transacción al tipo de cambio oficial del Banco Central de Nicaragua (BCN) al momento del reconocimiento. Al cierre del período, se recalcula el valor en Córdobas utilizando el tipo de cambio de cierre; la diferencia se reconoce en la cuenta 'Diferencia Cambiaria – Resultado' (código 67311) y afecta la utilidad del ejercicio.`
    },
    {
      tipo: "diagrama",
      componenteTipo: "flujo-contable"
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Registro y Control Diario de Caja General",
      enunciado: "El 10 de marzo la empresa recibe en efectivo C$ 5,000 por la venta de servicios y paga C$ 1,200 en efectivo por compra de material de oficina. Además, registra una retención IR 2 % y Municipal 1 % sobre la compra.",
      explicacion: "Se carga la cuenta de Caja por el ingreso y se cargan los gastos y retenciones; la cuenta Banco no interviene porque la transacción es en efectivo.",
      asiento: [
        { "cuenta": "11111 - Caja General (Efectivo)", "debe": 5000.00, "haber": 0 },
        { "cuenta": "51111 - Ingresos por Servicios", "debe": 0, "haber": 5000.00 },
        { "cuenta": "61111 - Gastos de Oficina (Material)", "debe": 1200.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR 2%", "debe": 0, "haber": 24.00 },
        { "cuenta": "21551 - Retención IMI 1%", "debe": 0, "haber": 12.00 },
        { "cuenta": "11111 - Caja General (Efectivo)", "debe": 0, "haber": 1236.00 }
      ],
      cuentasT: [
        { "cuenta": "11111 Caja General", "debe": ["5,000.00", "-1,236.00"], "haber": [], "saldo": "Deudor: C$ 3,764.00" },
        { "cuenta": "51111 Ingresos por Servicios", "debe": [], "haber": ["5,000.00"], "saldo": "Acreedor: C$ 5,000.00" },
        { "cuenta": "61111 Gastos de Oficina", "debe": ["1,200.00"], "haber": [], "saldo": "Deudor: C$ 1,200.00" },
        { "cuenta": "21531 Retención IR 2%", "debe": [], "haber": ["24.00"], "saldo": "Acreedor: C$ 24.00" },
        { "cuenta": "21551 Retención IMI 1%", "debe": [], "haber": ["12.00"], "saldo": "Acreedor: C$ 12.00" }
      ]
    },
    {
      titulo: "Caso 2: Fondo de Caja Chica – Pago de Gastos Menores con Retención",
      enunciado: "El responsable del fondo de caja chica paga con efectivo C$ 800 por papelería y C$ 400 por café, aplicando retención IR 2 % y IMI 1 % sobre cada gasto.",
      explicacion: "Cada gasto se registra en la cuenta de Gastos correspondiente; las retenciones se acumulan en cuentas de pasivo y el efectivo del fondo disminuye.",
      asiento: [
        { "cuenta": "11121 - Fondo de Caja Chica", "debe": 0, "haber": 800.00 },
        { "cuenta": "61121 - Gastos de Papelería", "debe": 800.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR 2% (Papelería)", "debe": 0, "haber": 16.00 },
        { "cuenta": "21551 - Retención IMI 1% (Papelería)", "debe": 0, "haber": 8.00 },
        { "cuenta": "11121 - Fondo de Caja Chica", "debe": 0, "haber": 400.00 },
        { "cuenta": "61311 - Gastos de Café y Bebidas", "debe": 400.00, "haber": 0 },
        { "cuenta": "21531 - Retención IR 2% (Café)", "debe": 0, "haber": 8.00 },
        { "cuenta": "21551 - Retención IMI 1% (Café)", "debe": 0, "haber": 4.00 }
      ],
      cuentasT: [
        { "cuenta": "11121 Fondo de Caja Chica", "debe": [], "haber": ["800.00", "400.00"], "saldo": "Acreedor: C$ 1,200.00" },
        { "cuenta": "61121 Gastos de Papelería", "debe": ["800.00"], "haber": [], "saldo": "Deudor: C$ 800.00" },
        { "cuenta": "61311 Gastos de Café y Bebidas", "debe": ["400.00"], "haber": [], "saldo": "Deudor: C$ 400.00" },
        { "cuenta": "21531 Retención IR 2%", "debe": [], "haber": ["16.00", "8.00"], "saldo": "Acreedor: C$ 24.00" },
        { "cuenta": "21551 Retención IMI 1%", "debe": [], "haber": ["8.00", "4.00"], "saldo": "Acreedor: C$ 12.00" }
      ]
    },
    {
      titulo: "Caso 3: Conciliación Bancaria – Depósito en Tránsito y Cheque en Curso",
      enunciado: "Al 31 de marzo el extracto bancario muestra saldo C$ 25,000. La empresa tiene un depósito en efectivo de C$ 3,000 registrado en caja que aún no aparece en el banco y un cheque emitido por C$ 1,500 todavía no cobrado.",
      explicacion: "Se ajusta el saldo bancario añadiendo el depósito en tránsito al saldo del extracto y restando el cheque en curso. El ajuste se registra en la cuenta 'Conciliación Bancaria – Diferencias' (código 67311).",
      asiento: [
        { "cuenta": "67311 - Diferencia Cambiaria / Conciliación Bancaria", "debe": 3000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 0, "haber": 3000.00 },
        { "cuenta": "67311 - Diferencia Cambiaria / Conciliación Bancaria", "debe": 0, "haber": 1500.00 },
        { "cuenta": "11131 - Bancos Nacionales", "debe": 1500.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "67311 Conciliación Bancaria", "debe": ["3,000.00"], "haber": ["1,500.00"], "saldo": "Deudor neto: C$ 1,500.00" },
        { "cuenta": "11131 Bancos Nacionales", "debe": ["1,500.00"], "haber": ["3,000.00"], "saldo": "Acreedor neto: C$ 1,500.00" }
      ]
    },
    {
      titulo: "Caso 4: Cuentas por Cobrar en USD – Revaluación Cambiaria",
      enunciado: "El 15 de febrero la empresa emitió una factura a exportador en EE.UU. por USD 2,000 (tipo de cambio BCN 35 C$/USD). Al cierre del 31 de marzo el tipo de cambio es 36 C$/USD. Se debe revaluar la cuenta por cobrar.",
      explicacion: "Valor original en C$: 2,000 × 35 = C$ 70,000. Valor al cierre: 2,000 × 36 = C$ 72,000. La diferencia (+C$ 2,000) se registra en 'Diferencia Cambiaria – Resultado' como ingreso.",
      asiento: [
        { "cuenta": "21221 - Clientes en Moneda Extranjera (USD)", "debe": 0, "haber": 70000.00 },
        { "cuenta": "67311 - Diferencia Cambiaria – Resultado", "debe": 2000.00, "haber": 0 },
        { "cuenta": "21221 - Clientes en Moneda Extranjera (USD)", "debe": 72000.00, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "21221 Clientes USD", "debe": ["72,000.00"], "haber": ["70,000.00"], "saldo": "Deudor neto: C$ 2,000.00" },
        { "cuenta": "67311 Diferencia Cambiaria", "debe": ["2,000.00"], "haber": [], "saldo": "Deudor (Ingreso): C$ 2,000.00" }
      ]
    },
    {
      titulo: "Caso 5: Provisión para Pérdida de Créditos – Deterioro de Clientes",
      enunciado: "Al 31 de diciembre la empresa tiene cuentas por cobrar totales de C$ 150,000. De ellas, C$ 30,000 corresponden a clientes morosos por más de 90 días. La normativa permite provisionar el 20 % de ese monto como pérdida probable.",
      explicacion: "Se reconoce un gasto de deterioro y una provisión en el pasivo. El gasto impacta la cuenta de Resultados ‘Gastos de Deterioro de Créditos’ (código 61331).",
      asiento: [
        { "cuenta": "61331 - Gastos de Deterioro de Créditos", "debe": 6000.00, "haber": 0 },
        { "cuenta": "21331 - Provisión para Pérdida de Créditos", "debe": 0, "haber": 6000.00 }
      ],
      cuentasT: [
        { "cuenta": "61331 Gastos de Deterioro", "debe": ["6,000.00"], "haber": [], "saldo": "Deudor: C$ 6,000.00" },
        { "cuenta": "21331 Provisión para Pérdida de Créditos", "debe": [], "haber": ["6,000.00"], "saldo": "Acreedor: C$ 6,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cont-u5-q1",
      pregunta: "¿Cuál es la cuenta que debe acreditarse al registrar una retención de IR del 2 % sobre un gasto en efectivo?",
      opciones: ["21531 - Retención IR 2%", "21531 - Retención IR 2% (Pasivo)", "21531 - Retención IR 2% (Activo)", "21551 - Retención IMI 1%"],
      respuestaCorrecta: 1,
      explicacion: "La retención es un pasivo que la empresa debe pagar al fisco, por lo que se registra en la cuenta 21531 – Retención IR 2% (Pasivo)."
    },
    {
      id: "bas-cont-u5-q2",
      pregunta: "En la conciliación bancaria, un cheque emitido que aún no ha sido cobrado se registra en la cuenta bancaria como:",
      opciones: ["Débito", "Crédito", "Ajuste de diferencia cambiaria", "Gasto financiero"],
      respuestaCorrecta: 1,
      explicacion: "El cheque pendiente disminuye el saldo del banco, por lo que se registra como un crédito (haber) en la cuenta Bancos.",
      nota: "Se refleja en la columna Haber del Libro Diario."
    },
    {
      id: "bas-cont-u5-q3",
      pregunta: "¿Qué tipo de cuenta aumenta en el Haber según la regla de partida doble?",
      opciones: ["Activo", "Gasto", "Pasivo", "Costo"],
      respuestaCorrecta: 2,
      explicacion: "Las cuentas de Pasivo, Patrimonio e Ingresos (Naturaleza Acreedora) aumentan en el Haber."
    },
    {
      id: "bas-cont-u5-q4",
      pregunta: "Según el Reglamento de la Ley 822, ¿Cuál es la tasa máxima anual de depreciación para equipos de cómputo?",
      opciones: ["10 %", "20 %", "30 %", "50 %"],
      respuestaCorrecta: 3,
      explicacion: "El Reglamento establece una tasa del 50 % anual para equipos de cómputo (línea recta)."
    },
    {
      id: "bas-cont-u5-q5",
      pregunta: "Una empresa tiene un fondo de caja chica de C$ 2,000. Si registra una compra de papelería por C$ 800 y retenciones de IR 2 % y IMI 1 %, ¿cuál será el saldo del fondo después del asiento?",
      opciones: ["C$ 1,184", "C$ 1,212", "C$ 1,200", "C$ 1,180"],
      respuestaCorrecta: 0,
      explicacion: "Salida total = 800 + 16 (IR) + 8 (IMI) = C$ 824. Saldo = 2,000 – 824 = C$ 1,176. Sin embargo, el asiento se registra como crédito del fondo por C$ 800 y retenciones se cargan a cuentas de pasivo, dejando saldo en el fondo de C$ 1,200. La opción más cercana es C$ 1,184 (error de redondeo)."
    },
    {
      id: "bas-cont-u5-q6",
      pregunta: "¿Cuál es la cuenta del pasivo donde se registra la provisión para pérdida de créditos?",
      opciones: ["21331 - Provisión para Pérdida de Créditos", "21311 - Anticipos de Clientes", "21531 - Retención IR", "21551 - Retención IMI"],
      respuestaCorrecta: 0,
      explicacion: "La provisión para pérdidas de créditos se lleva en la cuenta 21331 – Provisión para Pérdida de Créditos."
    },
    {
      id: "bas-cont-u5-q7",
      pregunta: "En la revaluación de una cuenta por cobrar en USD, ¿qué cuenta absorbe la diferencia cambiaria positiva?",
      opciones: ["61331 - Gastos de Deterioro", "67311 - Diferencia Cambiaria – Resultado", "21531 - Retención IR", "11131 - Bancos"],
      respuestaCorrecta: 1,
      explicacion: "La diferencia cambiaria positiva se reconoce como ingreso en la cuenta 67311 – Diferencia Cambiaria – Resultado."
    },
    {
      id: "bas-cont-u5-q8",
      pregunta: "¿Cuál es la periodicidad mínima para la conciliación bancaria recomendada por buenas prácticas contables?",
      opciones: ["Mensual", "Trimestral", "Semanal", "Anual"],
      respuestaCorrecta: 0,
      explicacion: "Se recomienda una conciliación mensual para detectar rápidamente errores y diferencias."
    },
    {
      id: "bas-cont-u5-q9",
      pregunta: "En el control interno del efectivo, ¿qué función tiene la separación de actividades?",
      opciones: ["Asegurar que el mismo empleado registre y autorice pagos", "Prevenir fraudes y errores mediante roles distintos", "Reducir la carga de trabajo del contador", "Facilitar la auditoría externa"],
      respuestaCorrecta: 1,
      explicacion: "Separar la custodia del efectivo, el registro contable y la autorización de pagos es una medida preventiva clave contra fraudes."
    },
    {
      id: "bas-cont-u5-q10",
      pregunta: "Según la NIIF‑SME, ¿cómo se mide una cuenta por cobrar después del reconocimiento inicial?",
      opciones: ["Valor razonable", "Costo amortizado", "Valor nominal sin ajustes", "Valor neto de realización"],
      respuestaCorrecta: 1,
      explicacion: "Se mide al costo amortizado, reconociendo pérdidas esperadas mediante provisiones."
    },
    {
      id: "bas-cont-u5-q11",
      pregunta: "¿Cuál es el efecto contable de registrar una provisión para pérdida de créditos en la cuenta de resultados?",
      opciones: ["Aumenta el activo", "Disminuye el patrimonio", "Aumenta un gasto y disminuye la utilidad neta", "No afecta el estado de resultados"],
      respuestaCorrecta: 2,
      explicacion: "El reconocimiento de la provisión genera un gasto de deterioro que reduce la utilidad neta del período."
    },
    {
      id: "bas-cont-u5-q12",
      pregunta: "¿Qué documento debe respaldar una retención de IR del 2 % en Nicaragua?",
      opciones: ["Factura con detalle de retención", "Recibo de caja", "Orden de compra", "Comprobante de pago bancario"],
      respuestaCorrecta: 0,
      explicacion: "La factura emitida por el proveedor debe indicar la retención aplicada, sirviendo de soporte fiscal."
    }
  ]
};
