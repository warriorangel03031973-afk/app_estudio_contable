// src/data/materias/avanzado/fiscal/unidad3.js
// Nivel Avanzado - Rentas a No Residentes y Técnica de Retención Asumida (Gross-Up)

export const unidad3 = {
  id: "av-fisc-u3",
  numero: 3,
  titulo: "Rentas a No Residentes y Técnica de Retención Asumida (Gross-Up)",
  subtitulo: "Principio de territorialidad, alícuotas Art. 53 Ley 822 y piramidación fiscal en Nicaragua",
  tiempoLectura: "30 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto de No Residente y Principio de Territorialidad (Fuente Nicaragüense)\nLa Ley 822 de la Ley de Concertación Tributaria, regida por el Decreto 191-2010 y su Reglamento, aplica el principio de territorialidad, por el cual se grava únicamente la renta de fuente nicaragüense, es decir, la renta que se origina o se aprovecha económicamente dentro del territorio de Nicaragua, sin importar el domicilio del contribuyente o del perceptor de la renta. Una persona natural o jurídica se considera residente fiscal en Nicaragua cuando su permanencia en el país durante el año calendario excede los ciento ochenta (180) días o cuando tiene su centro de intereses económicos en el territorio nacional. Cuando la renta pagada al exterior se aprovecha en el país, la fuente nicaragüense queda activa y procede la retención definitiva."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Alícuotas de Retención Definitiva a No Residentes (Art. 53 Ley 822 y Reglamento)",
      texto: "Las rentas de no residentes que se generan en Nicaragua son gravadas mediante retención definitiva en la fuente por parte del agente retenedor nicaragüense:\n1. Servicios profesionales, asesoría técnica, consultoría, arrendamiento y rentas de actividades económicas en general: veinte por ciento (20%).\n2. Intereses pagados a entidades financieras del exterior: diez por ciento (10%); intereses pagados a otros acreedores no residentes: quince por ciento (15%).\n3. Dividendos y participaciones de utilidades: quince por ciento (15%).\n4. Transporte internacional y comunicaciones: tres por ciento (3%).\n5. Reaseguros: uno punto cinco por ciento (1.5%) y primas de seguros: tres, cinco o diez por ciento (3%, 5% o 10%) según el tipo de riesgo y ramo asegurado.\n6. Transacciones con paraísos fiscales o jurisdicciones no cooperantes: treinta por ciento (30%)."
    },
    {
      tipo: "parrafo",
      texto: "Técnica de Retención Asumida (Gross-Up o Piramidación Fiscal).\nEl proveedor extranjero exige recibir su factura íntegra libre de impuestos, por ejemplo US$ 10,000.00 netos, y la empresa nicaragüense asume la retención. La fórmula matemática de retención asumida es: Monto Bruto Gravable = Monto Neto Pactado / (1 - Tasa de Retención). Con una tasa del 20%, el Monto Bruto Gravable es el Monto Neto Pactado dividido entre 0.80, y la Retención Asumida se obtiene restando al Monto Bruto Gravable el Monto Neto Pactado, lo que genera el acrecentamiento o Gross-Up."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Deducibilidad del Gasto y Tratamiento del Gross-Up (Art. 39 y 43 Ley 822)",
      texto: "El gasto por el servicio prestado al exterior es deducible del Impuesto sobre la Renta anual únicamente si se retiene y se entera el impuesto a la Dirección General de Ingresos (DGI). Sin embargo, el monto adicional del impuesto asumido mediante la técnica de retención asumida (Gross-Up) se considera un gasto no deducible en la conciliación fiscal del Impuesto sobre la Renta anual, de modo que el agente retenedor debe registrar la retención asumida por cuenta del proveedor extranjero como un gasto no deducible."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Pago de consultoria tecnica a firma extranjera (retencion definitiva 20%)",
      enunciado: "La empresa paga a una firma extranjera de consultoria tecnica por US$ 2,000.00. Tipo de cambio oficial BCN: C$ 36.6243 por US$ 1.00.\nCalcular la base gravable en cordobas, la retencion definitiva del 20%, el pago neto al proveedor y el entero a la DGI.",
      explicacion: "1. Conversion a cordobas al tipo oficial BCN: US$ 2,000.00 x C$ 36.6243 = C$ 73,248.60 (base gravable).\n2. Retencion definitiva a no residentes del 20%: C$ 73,248.60 x 20% = C$ 14,649.72.\n3. Pago neto a la firma extranjera: C$ 73,248.60 - C$ 14,649.72 = C$ 58,598.88 (equivalente a US$ 1,600.00 netos).\n4. Entero a la DGI: C$ 14,649.72 en los primeros cinco dias habitables del mes siguiente al pago.",
      asiento: [
        { cuenta: "61311 - Gastos de Administracion (Consultoria Tecnica Extranjera)", debe: 73248.60, haber: 0 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes (20% DGI)", debe: 0, haber: 14649.72 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Transferencia al exterior)", debe: 0, haber: 58598.88 }
      ]
    },
    {
      titulo: "Caso 2: Tecnica de retencion asumida (Gross-Up) por asesoria extranjera de US$ 8,000.00 netos",
      enunciado: "Una empresa nicaraguense contrata asesoria en la nube de un proveedor extranjero por US$ 8,000.00 netos. El proveedor exige recibir el monto integro sin retenciones. Tasa de retencion 20%, tipo de cambio oficial BCN C$ 36.6243.\nCalcular la base bruta gravable, la retencion asumida, separar el gasto deducible del gasto no deducible y registrar el asiento.",
      explicacion: "1. Monto Neto Pactado: US$ 8,000.00.\n2. Formula Gross-Up (tasa 20%): Base Bruta Gravable = US$ 8,000.00 / (1 - 0.20) = US$ 8,000.00 / 0.80 = US$ 10,000.00.\n3. Retencion Asumida = US$ 10,000.00 - US$ 8,000.00 = US$ 2,000.00 (equivalente al 20% de la base bruta).\n4. Conversion al tipo oficial BCN (C$ 36.6243): gasto deducible neto US$ 8,000.00 x C$ 36.6243 = C$ 292,994.40; retencion asumida US$ 2,000.00 x C$ 36.6243 = C$ 73,248.60; base bruta US$ 10,000.00 x C$ 36.6243 = C$ 366,243.00.\n5. Tratamiento fiscal: el gasto por la asesoria de C$ 292,994.40 es deducible al haberse retenido y enterado a la DGI; el monto adicional del Gross-Up de C$ 73,248.60 es gasto NO deducible en la conciliacion fiscal del IR anual (Arts. 39 y 43 Ley 822).",
      asiento: [
        { cuenta: "61311 - Gastos de Administracion (Asesoria Extranjera - gasto deducible)", debe: 292994.40, haber: 0 },
        { cuenta: "61311 - Gastos No Deducibles (Retencion IR Asumida Gross-Up)", debe: 73248.60, haber: 0 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Pago neto al proveedor)", debe: 0, haber: 292994.40 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes por Pagar (DGI)", debe: 0, haber: 73248.60 }
      ]
    },
    {
      titulo: "Caso 3: Pago de intereses de prestamo al exterior: banco extranjero (10%) vs. casa matriz no financiera (15%)",
      enunciado: "Una empresa nicaraguense paga intereses de dos prestamos extranjeros por US$ 10,000.00 cada uno al tipo de cambio oficial BCN de C$ 36.6243: (a) prestamo de un banco extranjero, retencion definitiva del 10%; (b) prestamo de su casa matriz no financiera, retencion definitiva del 15%.\nCalcular la retencion y el pago neto en cada caso.",
      explicacion: "1. Prestamo de banco extranjero (tasa 10%): Base bruta US$ 10,000.00 x C$ 36.6243 = C$ 366,243.00; retencion 10% = C$ 36,624.30; pago neto al banco = C$ 329,618.70 (US$ 9,000.00).\n2. Prestamo de casa matriz no financiera (tasa 15%): Base bruta US$ 10,000.00 x C$ 36.6243 = C$ 366,243.00; retencion 15% = C$ 54,936.45; pago neto a la casa matriz = C$ 311,306.55 (US$ 8,500.00).\n3. La diferencia de alicuota obedece a que el Art. 53 de la Ley 822 aplica el 10% a entidades financieras del exterior y el 15% a otros acreedores no residentes.\n4. Ambas retenciones se enteran a la DGI y los intereses son gastos deducibles de la empresa nicaraguense.",
      asiento: [
        { cuenta: "61411 - Gastos Financieros (Intereses Prestamo Banco Extranjero)", debe: 366243.00, haber: 0 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes Intereses Banco (10% DGI)", debe: 0, haber: 36624.30 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Transferencia neto banco)", debe: 0, haber: 329618.70 },
        { cuenta: "61411 - Gastos Financieros (Intereses Prestamo Casa Matriz No Financiera)", debe: 366243.00, haber: 0 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes Intereses Casa Matriz (15% DGI)", debe: 0, haber: 54936.45 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Transferencia neto casa matriz)", debe: 0, haber: 311306.55 }
      ]
    },
    {
      titulo: "Caso 4: Decreto y pago de dividendos a socio extranjero no residente (retencion definitiva 15%)",
      enunciado: "La empresa decreta dividendos a un socio persona juridica no residente por US$ 4,000.00 de utilidades generadas en Nicaragua. Tipo de cambio oficial BCN: C$ 36.6243 por US$ 1.00.\nCalcular la retencion definitiva del 15%, el pago neto al socio y el entero a la DGI.",
      explicacion: "1. Dividendo bruto: US$ 4,000.00 x C$ 36.6243 = C$ 146,497.20.\n2. Retencion definitiva a no residentes sobre dividendos y participaciones de utilidades: C$ 146,497.20 x 15% = C$ 21,974.58 (US$ 600.00).\n3. Pago neto al socio extranjero: C$ 146,497.20 - C$ 21,974.58 = C$ 124,522.62 (US$ 3,400.00 netos).\n4. Entero a la DGI: C$ 21,974.58 en los primeros cinco dias habitables del mes siguiente al pago o acreditamiento del dividendo.\n5. El dividendo con retencion definitiva no se computa nuevamente en la renta neta gravable del pagador para evitar doble tributacion.",
      asiento: [
        { cuenta: "21811 - Dividendos por Pagar a Socios No Residentes", debe: 146497.20, haber: 0 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes Dividendos (15% DGI)", debe: 0, haber: 21974.58 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Transferencia al exterior)", debe: 0, haber: 124522.62 }
      ]
    },
    {
      titulo: "Caso 5: Pago de servicios a empresa domiciliada en paraiso fiscal (retencion agravada 30%)",
      enunciado: "Una empresa nicaraguense contrata servicios de asesoria a una empresa domiciliada en una jurisdiccion no cooperante declarada por la DGI (paraiso fiscal) por US$ 3,000.00. Tipo de cambio oficial BCN: C$ 36.6243 por US$ 1.00.\nCalcular la retencion agravada del 30% segun la Ley 822, el pago neto y el entero a la DGI.",
      explicacion: "1. Servicios brutos: US$ 3,000.00 x C$ 36.6243 = C$ 109,872.90.\n2. Retencion agravada por transaccion con paraiso fiscal o jurisdiccion no cooperante: C$ 109,872.90 x 30% = C$ 32,961.87 (US$ 900.00).\n3. Pago neto a la empresa del paraiso fiscal: C$ 109,872.90 - C$ 32,961.87 = C$ 76,911.03 (US$ 2,100.00 netos).\n4. Entero a la DGI: C$ 32,961.87 en los primeros cinco dias habitables del mes siguiente.\n5. La alicuota del 30% se aplica independientemente del tipo de renta cuando el beneficiario es residente en paraiso fiscal o jurisdiccion no cooperante, y el gasto solo es deducible si la retencion fue enterada a la DGI.",
      asiento: [
        { cuenta: "61311 - Gastos de Administracion (Servicios Empresa Paraiso Fiscal)", debe: 109872.90, haber: 0 },
        { cuenta: "21531 - Retencion Definitiva IR No Residentes Paraiso Fiscal (30% DGI)", debe: 0, haber: 32961.87 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Transferencia al paraiso fiscal)", debe: 0, haber: 76911.03 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-fisc-u3-q1",
      pregunta: "¿Cuál es el criterio de residencia fiscal en Nicaragua según el principio de territorialidad de la Ley 822?",
      opciones: [
        "Permanencia superior a 180 días en el año calendario o centro de intereses económicos en el país",
        "Tener nacionalidad nicaragüense",
        "Poseer cédula de identidad nicaragüense",
        "Estar inscrito en el RUC de la DGI"
      ],
      respuestaCorrecta: 0,
      explicacion: "Un contribuyente es residente fiscal en Nicaragua si permanece más de 180 días en el año calendario o tiene su centro de intereses económicos en el país; la nacionalidad o el RUC por sí solos no definen la residencia fiscal."
    },
    {
      id: "av-fisc-u3-q2",
      pregunta: "¿Cuál es la alícuota de retención definitiva aplicable a servicios profesionales, asesoría técnica, consultoría y arrendamiento pagados a no residentes (Art. 53 LCT)?",
      opciones: [
        "3%",
        "10%",
        "15%",
        "20%"
      ],
      respuestaCorrecta: 3,
      explicacion: "El Art. 53 de la Ley 822 fija el 20% para servicios profesionales, asesoría técnica, consultoría, arrendamiento y rentas de actividades económicas en general pagadas a no residentes."
    },
    {
      id: "av-fisc-u3-q3",
      pregunta: "¿Cuál es la retención definitiva sobre intereses pagados a un banco extranjero y sobre intereses pagados a una casa matriz no financiera?",
      opciones: [
        "10% para ambos casos",
        "10% al banco extranjero y 15% a la casa matriz no financiera",
        "15% para ambos casos",
        "20% para ambos casos"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Art. 53 LCT establece el 10% para intereses pagados a entidades financieras del exterior y el 15% para otros acreedores no residentes, como una casa matriz no financiera."
    },
    {
      id: "av-fisc-u3-q4",
      pregunta: "¿Cuál es la alícuota de retención definitiva sobre dividendos y participaciones de utilidades pagados a un socio no residente?",
      opciones: [
        "3%",
        "10%",
        "15%",
        "30%"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los dividendos y participaciones de utilidades distribuidos a socios no residentes sufren una retención definitiva del 15% según el Art. 53 de la Ley 822."
    },
    {
      id: "av-fisc-u3-q5",
      pregunta: "¿Cuál es la alícuota de retención definitiva para transporte internacional y comunicaciones pagados a no residentes?",
      opciones: [
        "1.5%",
        "3%",
        "10%",
        "20%"
      ],
      respuestaCorrecta: 1,
      explicacion: "El transporte internacional y las comunicaciones pagados a no residentes tienen una retención definitiva del 3% según el Art. 53 de la Ley 822."
    },
    {
      id: "av-fisc-u3-q6",
      pregunta: "¿Cuáles son las alícuotas de retención definitiva para reaseguros y primas de seguros pagados a no residentes?",
      opciones: [
        "Reaseguros 20% y primas 15%",
        "Reaseguros 1.5% y primas de seguros 3%, 5% o 10% según el ramo",
        "Reaseguros 30% y primas 3%",
        "Reaseguros 10% y primas 20%"
      ],
      respuestaCorrecta: 1,
      explicacion: "El reaseguro se grava al 1.5% y las primas de seguros al 3%, 5% o 10% según el tipo de riesgo y ramo asegurado, conforme al Art. 53 LCT y su Reglamento."
    },
    {
      id: "av-fisc-u3-q7",
      pregunta: "¿Cuál es la alícuota agravada de retención definitiva para transacciones con paraísos fiscales o jurisdicciones no cooperantes (Ley 822)?",
      opciones: [
        "15%",
        "20%",
        "25%",
        "30%"
      ],
      respuestaCorrecta: 3,
      explicacion: "Las transacciones con paraísos fiscales o jurisdicciones no cooperantes declaradas por la DGI tienen una retención definitiva agravada del 30%, independientemente del tipo de renta."
    },
    {
      id: "av-fisc-u3-q8",
      pregunta: "¿Cuál es la fórmula matemática de la técnica Gross-Up para determinar la base bruta gravable?",
      opciones: [
        "Monto Bruto = Monto Neto x (1 - Tasa)",
        "Monto Bruto = Monto Neto / (1 - Tasa de Retención)",
        "Monto Bruto = Monto Neto + Tasa",
        "Monto Bruto = Monto Neto x Tasa"
      ],
      respuestaCorrecta: 1,
      explicacion: "La fórmula de Gross-Up es Monto Bruto Gravable = Monto Neto Pactado / (1 - Tasa de Retención); con tasa 20%, un neto de US$ 8,000 da una base bruta de US$ 10,000."
    },
    {
      id: "av-fisc-u3-q9",
      pregunta: "Aplicando Gross-Up al 20% sobre un pago neto de US$ 8,000.00, ¿cuáles son la base bruta y la retención asumida?",
      opciones: [
        "Base US$ 9,600 y retención US$ 1,600",
        "Base US$ 10,000 y retención US$ 2,000",
        "Base US$ 12,000 y retención US$ 4,000",
        "Base US$ 8,000 y retención US$ 1,600"
      ],
      respuestaCorrecta: 1,
      explicacion: "Base bruta = US$ 8,000 / 0.80 = US$ 10,000; retención asumida = US$ 10,000 - US$ 8,000 = US$ 2,000, equivalente al 20% de la base bruta."
    },
    {
      id: "av-fisc-u3-q10",
      pregunta: "¿Es deducible del IR anual el monto del impuesto asumido mediante Gross-Up por cuenta de un proveedor extranjero?",
      opciones: [
        "Sí, es 100% deducible como gasto financiero",
        "No, el gasto neto del servicio es deducible solo si se retiene y entera a la DGI, pero el monto adicional del Gross-Up es gasto NO deducible en la conciliación fiscal (Arts. 39 y 43 LCT)",
        "Sí, si el proveedor entrega factura de la DGI",
        "Solo si se paga en cordobas"
      ],
      respuestaCorrecta: 1,
      explicacion: "El servicio es deducible únicamente si se practica y enteran la retención a la DGI; sin embargo, el adicional del impuesto asumido (Gross-Up) es un tributo satisfecho por cuenta de tercero y no es deducible en la conciliación fiscal del IR anual."
    },
    {
      id: "av-fisc-u3-q11",
      pregunta: "¿Cuándo se considera gravada en Nicaragua una renta pagada al exterior bajo el principio de territorialidad?",
      opciones: [
        "Nunca, porque se pagó en el extranjero",
        "Cuando el servicio, bien o derecho se utiliza, disfruta o aprovecha económicamente en territorio nacional",
        "Solo si el pagador es una gran empresa",
        "Solo si el cobrador tiene RUC nicaragüense"
      ],
      respuestaCorrecta: 1,
      explicacion: "Una renta pagada al exterior es gravada en Nicaragua cuando se origina o se aprovecha económicamente dentro del territorio nacional, por ejemplo consultorías usadas en operaciones locales o licencias de software utilizadas por sistemas del país."
    },
    {
      id: "av-fisc-u3-q12",
      pregunta: "¿En qué plazo debe enterarse a la DGI la retención definitiva practicada a un no residente?",
      opciones: [
        "Al 31 de diciembre de cada año",
        "Dentro de los primeros cinco (5) días hábiles del mes siguiente al pago o acreditamiento",
        "Cada seis meses",
        "Solo al presentar la declaración anual"
      ],
      respuestaCorrecta: 1,
      explicacion: "Las retenciones en la fuente a no residentes se enteran a la DGI dentro de los primeros cinco días hábiles del mes siguiente al mes en que se efectuó el pago o el acreditamiento."
    }
  ]
};
