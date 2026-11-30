// src/data/materias/carrera/auditoria/unidad4.js
// Nivel Carrera - Contabilidad Gubernamental y Ejecución Presupuestaria (MHCP / SIGAF)

export const unidad4 = {
  id: "carr-aud-u4",
  numero: 4,
  titulo: "Contabilidad Gubernamental y Ejecución Presupuestaria (MHCP / SIGAF)",
  subtitulo: "Ley 550 Administración Financiera y Régimen Presupuestario, normas básicas de contabilidad gubernamental MHCP, SIGAF, momentos del gasto y del ingreso, C$",
  tiempoLectura: "50 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Marco Normativo del Sector Público en Nicaragua\nLa gestión financiera y presupuestaria del Estado nicaragüense se rige por la Ley No. 550 (Ley de Administración Financiera y del Régimen Presupuestario), las Normas Básicas de Contabilidad Gubernamental emitidas por el Ministerio de Hacienda y Crédito Público (MHCP) y operacionalizadas mediante el Sistema Integrado de Gestión Administrativa y Financiera (SIGAF). La Contraloría General de la República (CGR, Ley 681) fiscaliza la ejecución y emite las NAGUN."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Ley 550 - Principios de Administración Financiera Pública",
      contenido: "Establece los principios de legalidad, eficiencia, economía, eficacia y transparencia en el uso de los recursos públicos; el presupuesto anual aprobado por la Asamblea Nacional es el límite de erogaciones; y toda erogación debe pasar por los momentos presupuestarios de aprobación, compromiso, devengado y pago."
    },
    {
      tipo: "parrafo",
      contenido: "2. Contabilidad Patrimonial vs. Contabilidad Presupuestaria\nLa contabilidad patrimonial registra los bienes, deudas y el patrimonio de la institución (balance y estado de resultados del sector público). La contabilidad presupuestaria registra la autorización y ejecución del crédito presupuestario (aprobación, compromiso, devengado, pagado; e ingreso estimado, devengado y recaudado). Bajo SIGAF ambas contabilidades se integran automáticamente: al devengarse un gasto nace la obligación patrimonial y al pagarse se ejecuta el crédito presupuestario."
    },
    {
      tipo: "parrafo",
      contenido: "3. Momentos Contables del Gasto Público\n1) Aprobación presupuestaria: la Asamblea Nacional aprueba el presupuesto y el MHCP asigna el crédito a cada institución. 2) Compromiso: orden de compra o contrato que reserva la disponibilidad presupuestaria. 3) Devengado: recepción conforme del bien o servicio — es el momento en que nace la obligación patrimonial de la institución. 4) Pagado: transferencia mediante la Cuenta Única del Tesoro (CUT), que cancela la obligación y ejecuta definitivamente el presupuesto."
    },
    {
      tipo: "parrafo",
      contenido: "4. Momentos Contables del Ingreso Público\n1) Estimado: se proyecta el ingreso en el presupuesto de ingresos (crédito estimado). 2) Devengado: nace el derecho de cobro del Estado (ej. transferencia del Tesoro autorizada). 3) Recaudado: el efectivo llega a la Cuenta Única del Tesoro (CUT) y se integra al patrimonio institucional."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Control de la CGR y cuentas SIGAF",
      contenido: "Las cuentas presupuestarias son de memoria y se cancelan en el cierre presupuestario anual contra el resultado del ejercicio. La CGR revisa que compromisos, devengados y pagados no excedan el crédito aprobado y que las retenciones de ley (IR e IMI) se enteren a la DGI y a la alcaldía correspondiente."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Registro completo del ciclo presupuestario y patrimonial de compra de equipo institucional: Compromiso, Devengado (recepción del bien con retención IR/IMI) y Pagado vía CUT",
      enunciado: "Una institución pública adquiere equipo institucional por C$ 500,000.00. Proceso: orden de compra (compromiso), recepción conforme (devengado) con retenciones: IR 2% (C$ 10,000.00) e IMI municipal 1% (C$ 5,000.00). Pago neto al proveedor C$ 485,000.00 mediante transferencia CUT. Registrar el asiento integrado del ciclo completo.",
      explicacion: "CICLO PRESUPUESTARIO Y PATRIMONIAL - EQUIPO INSTITUCIONAL C$ 500,000.00\n\n1. COMPROMISO (Orden de Compra): reserva disponibilidad presupuestaria. Debe 41111 / Haber 41121 = C$ 500,000.00 (líneas 1-2).\n2. DEVENGADO PRESUPUESTARIO (Recepción Conforme): Debe 41211 / Haber 41221 = C$ 500,000.00 (líneas 3-4).\n3. DEVENGADO PATRIMONIAL: Recepción del bien C$ 500,000.00 (línea 5); obligación neta proveedor C$ 485,000.00 (línea 6); retención IR 2% C$ 10,000.00 (línea 7); retención IMI 1% C$ 5,000.00 (línea 8).\n4. PAGO CUT: Cancela obligaciones y ejecuta crédito. Debe 21311 C$ 485,000.00 + 21521 C$ 10,000.00 + 21531 C$ 5,000.00 + 41311 C$ 500,000.00; Haber 41321 C$ 500,000.00 + 11141 C$ 485,000.00 + 11142 C$ 15,000.00 (líneas 9-15).\nCuadre total: Debe C$ 2,500,000.00 = Haber C$ 2,500,000.00.",
      asiento: [
        { cuenta: "41111 - Compromiso de Gasto Presupuestario (Orden de Compra Equipo)", debe: 500000.00, haber: 0 },
        { cuenta: "41121 - Disponibilidad Presupuestaria Comprometida (Crédito Gasto)", debe: 0, haber: 500000.00 },
        { cuenta: "41211 - Devengado de Gasto Presupuestario (Recepción Conforme)", debe: 500000.00, haber: 0 },
        { cuenta: "41221 - Obligación Presupuestaria por Devengar", debe: 0, haber: 500000.00 },
        { cuenta: "12321 - Equipo y Mobiliario Institucional (Recepción Conforme)", debe: 500000.00, haber: 0 },
        { cuenta: "21311 - Cuentas por Pagar a Proveedores (Estado)", debe: 0, haber: 485000.00 },
        { cuenta: "21521 - Retención IR en la Fuente (2% Art. 87 LCT)", debe: 0, haber: 10000.00 },
        { cuenta: "21531 - Retención Municipal IMI (1%)", debe: 0, haber: 5000.00 },
        { cuenta: "21311 - Cuentas por Pagar Proveedores", debe: 485000.00, haber: 0 },
        { cuenta: "21521 - Retención IR por Enterar", debe: 10000.00, haber: 0 },
        { cuenta: "21531 - Retención Municipal IMI por Enterar", debe: 5000.00, haber: 0 },
        { cuenta: "41311 - Pagado de Gasto Presupuestario (Transferencia CUT)", debe: 500000.00, haber: 0 },
        { cuenta: "41321 - Ejecución Presupuestaria Pagada (CUT)", debe: 0, haber: 500000.00 },
        { cuenta: "11141 - CUT (Transferencia Neta al Proveedor)", debe: 0, haber: 485000.00 },
        { cuenta: "11142 - CUT Retenciones Terceros (IR/IMI) por Enterar", debe: 0, haber: 15000.00 }
      ]
    },
    {
      titulo: "Caso 2: Ejecución de nómina institucional del sector público con retenciones de ley y aporte patronal presupuestado",
      enunciado: "Institución pública procesa nómina mensual: salarios brutos C$ 300,000.00; retención IR Art. 23 LCT: C$ 15,000.00; INSS empleado 4%: C$ 12,000.00; INSS patronal 22.5%: C$ 67,500.00; INATEC 2%: C$ 6,000.00. Neto a trabajadores: C$ 273,000.00. Retenciones y aportes se enteran por CUT. Registrar devengado y pago integrado.",
      explicacion: "NÓMINA INSTITUCIONAL C$ 300,000.00 BRUTOS\n\n1. DEVENGADO PRESUPUESTARIO: Gasto personal C$ 300,000.00 + cargas patronales C$ 73,500.00 (INSS 22.5% + INATEC 2%) = obligación presupuestaria C$ 373,500.00 (líneas 1-3).\n2. DEVENGADO PATRIMONIAL: Gasto salarios C$ 300,000.00 (línea 4); gasto INSS patronal C$ 67,500.00 (línea 5); gasto INATEC C$ 6,000.00 (línea 6); retención IR C$ 15,000.00 (línea 7); INSS empleado C$ 12,000.00 (línea 8); INSS patronal por enterar C$ 67,500.00 (línea 9); INATEC por enterar C$ 6,000.00 (línea 10); CUT neto trabajadores C$ 273,000.00 (línea 11).\n3. PAGO CUT: Entera retenciones y aportes (líneas 12-15: 21521 d15,000 + 21522 d12,000 + 21523 d67,500 + 21524 d6,000 = C$ 100,500.00); ejecuta gasto presupuestario C$ 373,500.00 (línea 16); CUT retenciones terceros C$ 100,500.00 (línea 18).\nCuadre total: Debe C$ 1,221,000.00 = Haber C$ 1,221,000.00.",
      asiento: [
        { cuenta: "41211 - Devengado Gasto Personal (Salarios Brutos Nómina)", debe: 300000.00, haber: 0 },
        { cuenta: "41212 - Devengado Cargas Patronales (INSS 22.5% + INATEC 2%)", debe: 73500.00, haber: 0 },
        { cuenta: "41221 - Obligación Presupuestaria Nómina Institucional", debe: 0, haber: 373500.00 },
        { cuenta: "51111 - Gasto Servicios Personales (Salarios y Jornales)", debe: 300000.00, haber: 0 },
        { cuenta: "51211 - Gasto Carga Patronal INSS (22.5%)", debe: 67500.00, haber: 0 },
        { cuenta: "51221 - Gasto Carga Patronal INATEC (2%)", debe: 6000.00, haber: 0 },
        { cuenta: "21521 - Retención IR Art. 23 por Enterar (DGI)", debe: 0, haber: 15000.00 },
        { cuenta: "21522 - INSS Empleado Retenido (4%) por Enterar", debe: 0, haber: 12000.00 },
        { cuenta: "21523 - INSS Patronal por Enterar (22.5%)", debe: 0, haber: 67500.00 },
        { cuenta: "21524 - INATEC por Enterar (2%)", debe: 0, haber: 6000.00 },
        { cuenta: "11141 - CUT (Transferencia Nómina Neto a Trabajadores)", debe: 0, haber: 273000.00 },
        { cuenta: "21521 - Retención IR por Enterar", debe: 15000.00, haber: 0 },
        { cuenta: "21522 - INSS Empleado por Enterar", debe: 12000.00, haber: 0 },
        { cuenta: "21523 - INSS Patronal por Enterar", debe: 67500.00, haber: 0 },
        { cuenta: "21524 - INATEC por Enterar", debe: 6000.00, haber: 0 },
        { cuenta: "41311 - Pagado Gasto Presupuestario Nómina (CUT)", debe: 373500.00, haber: 0 },
        { cuenta: "41321 - Ejecución Pagada Presupuestaria (CUT)", debe: 0, haber: 373500.00 },
        { cuenta: "11141 - CUT (Transferencia Retenciones a Terceros INSS/INATEC/DGI)", debe: 0, haber: 100500.00 }
      ]
    },
    {
      titulo: "Caso 3: Transferencia corriente/capital recibida del Tesoro Nacional y cierre presupuestario anual",
      enunciado: "Institución recibe transferencia del Tesoro Nacional: corriente C$ 1,500,000.00 + capital C$ 500,000.00 = C$ 2,000,000.00. Proceso: ingreso estimado → devengado (derecho de cobro) → recaudado (CUT) → ingreso al patrimonio → cierre presupuestario anual (cancelación cuentas de memoria SIGAF). Registrar asiento integrado del ciclo completo.",
      explicacion: "TRANSFERENCIA TESORO NACIONAL C$ 2,000,000.00 (CORRIENTE + CAPITAL) + CIERRE ANUAL\n\n1. INGRESO ESTIMADO: Debe 31111 C$ 2,000,000.00 / Haber 31112 C$ 2,000,000.00 (líneas 1-2).\n2. INGRESO DEVENGADO: Derecho de cobro nace. Debe 31121 C$ 2,000,000.00 / Haber 31111 C$ 2,000,000.00 (líneas 3-4). 31111 queda en cero.\n3. RECAUDADO (CUT): Efectivo en CUT C$ 2,000,000.00 (línea 5); ingreso recaudado presupuestario C$ 2,000,000.00 (línea 6); cancela devengado 31121 C$ 2,000,000.00 (línea 7); integra a patrimonio 39111 C$ 2,000,000.00 (línea 8).\n4. CIERRE PRESUPUESTARIO ANUAL: Cancela cuentas de memoria. Haber 31131 C$ 2,000,000.00 (línea 9); Debe 31112 C$ 2,000,000.00 (línea 10). 31131 y 31112 quedan en cero.\nCuadre total: Debe C$ 10,000,000.00 = Haber C$ 10,000,000.00. Patrimonio neto +C$ 2,000,000.00 (línea 8).",
      asiento: [
        { cuenta: "31111 - Ingreso Estimado - Transferencia Tesoro Nacional (Corriente y Capital)", debe: 2000000.00, haber: 0 },
        { cuenta: "31112 - Crédito Presupuestario Ingreso Estimado (Disponibilidad MHCP/SIGAF)", debe: 0, haber: 2000000.00 },
        { cuenta: "31121 - Ingreso Devengado - Derecho de Cobro Tesoro Nacional", debe: 2000000.00, haber: 0 },
        { cuenta: "31111 - Ingreso Estimado - Liquidación estimación", debe: 0, haber: 2000000.00 },
        { cuenta: "11141 - CUT - Cuenta Única del Tesoro (Transferencia Recibida)", debe: 2000000.00, haber: 0 },
        { cuenta: "31131 - Ingreso Recaudado Presupuestario", debe: 2000000.00, haber: 0 },
        { cuenta: "31121 - Ingreso Devengado (Cancelación por Recaudación)", debe: 0, haber: 2000000.00 },
        { cuenta: "39111 - Patrimonio Institucional - Ingresos del Ejercicio", debe: 0, haber: 2000000.00 },
        { cuenta: "31131 - Ingreso Recaudado Presupuestario (Cierre Anual SIGAF)", debe: 0, haber: 2000000.00 },
        { cuenta: "31112 - Crédito Presupuestario Ingreso Estimado (Cierre Anual SIGAF)", debe: 2000000.00, haber: 0 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-aud-u4-q1",
      pregunta: "¿Qué ley establece el Régimen de Administración Financiera y del Régimen Presupuestario del sector público en Nicaragua?",
      opciones: ["Ley 822", "Ley 550", "Ley 737", "Ley 977"],
      respuestaCorrecta: 1,
      explicacion: "Ley No. 550, Ley de Administración Financiera y del Régimen Presupuestario."
    },
    {
      id: "carr-aud-u4-q2",
      pregunta: "¿Qué es el SIGAF en el contexto de la gestión pública nicaragüense?",
      opciones: ["Sistema de Impuestos y Aduanas Fronterizas", "Sistema Integrado de Gestión Administrativa y Financiera (MHCP)", "Sistema de Información Geográfica Agropecuaria y Forestal", "Sistema de Aseguramiento de la Calidad Financiera"],
      respuestaCorrecta: 1,
      explicacion: "SIGAF = Sistema Integrado de Gestión Administrativa y Financiera, plataforma del MHCP para ejecutar el presupuesto público."
    },
    {
      id: "carr-aud-u4-q3",
      pregunta: "¿En qué momento del gasto público nace la obligación patrimonial de la institución?",
      opciones: ["Aprobación presupuestaria", "Compromiso (orden de compra)", "Devengado (recepción conforme del bien o servicio)", "Pagado (transferencia CUT)"],
      respuestaCorrecta: 2,
      explicacion: "El devengado, al recepcionar conforme el bien o servicio, es el momento en que nace la obligación patrimonial (se registra el gasto y la cuenta por pagar)."
    },
    {
      id: "carr-aud-u4-q4",
      pregunta: "¿Por qué se utiliza la Cuenta Única del Tesoro (CUT) en el pago del gasto público?",
      opciones: ["Para pagar a proveedores en efectivo de caja", "Es la cuenta única por donde el MHCP canaliza todos los pagos del Tesoro Nacional", "Solo sirve para recibir préstamos internacionales", "Es una cuenta de ahorros de la institución"],
      respuestaCorrecta: 1,
      explicacion: "Todos los pagos del sector público se efectúan mediante transferencia por la CUT del Tesoro Nacional, que cancela obligaciones y ejecuta el presupuesto."
    },
    {
      id: "carr-aud-u4-q5",
      pregunta: "¿Cuáles son los tres momentos contables del ingreso público?",
      opciones: ["Aprobación, compromiso, pagado", "Estimado, devengado y recaudado", "Presupuestado, ejecutado, liquidado", "Ingreso, egreso, saldo"],
      respuestaCorrecta: 1,
      explicacion: "Ingreso público: estimado (proyección), devengado (nace el derecho de cobro) y recaudado (efectivo en CUT)."
    },
    {
      id: "carr-aud-u4-q6",
      pregunta: "¿Cómo se relacionan la contabilidad presupuestaria y la contabilidad patrimonial bajo SIGAF?",
      opciones: ["Son independientes y nunca se cruzan", "Se integran automáticamente: el devengado genera la obligación patrimonial y el pago ejecuta el crédito presupuestario", "Solo la patrimonial se usa en el cierre anual", "La presupuestaria solo la lleva la CGR"],
      respuestaCorrecta: 1,
      explicacion: "SIGAF integra ambas: cuentas presupuestarias (memoria) y patrimoniales se mueven sincrónicamente en cada momento del gasto y del ingreso."
    },
    {
      id: "carr-aud-u4-q7",
      pregunta: "Al pagar una factura de proveedor del Estado con retenciones de ley, ¿qué se hace con el IR y el IMI retenidos?",
      opciones: ["Se quedan en la institución como ahorro", "Se enteran a la DGI y a la alcaldía correspondiente por cuenta del proveedor", "Se devuelven al proveedor al año siguiente", "Se cancelan contra el presupuesto sin pago"],
      respuestaCorrecta: 1,
      explicacion: "La institución actúa como agente de retención: retiene IR e IMI al proveedor y las enter a la DGI/alcaldía; el neto se paga por CUT."
    },
    {
      id: "carr-aud-u4-q8",
      pregunta: "¿Qué ocurre en el cierre presupuestario anual con las cuentas presupuestarias de memoria?",
      opciones: ["Se borran sin registro", "Se cancelan contra el resultado del ejercicio (patrimonio) y no se arrastran como saldo de caja", "Se transferen a la cuenta bancaria de la institución", "Se duplican en el siguiente ejercicio automáticamente"],
      respuestaCorrecta: 1,
      explicacion: "Al cierre anual se cancelan las cuentas de memoria (estimado, devengado, recaudado, comprometido, pagado) contra el resultado del ejercicio; el saldo real de caja es el de la CUT."
    }
  ]
};