// src/data/materias/avanzado/fiscal/unidad4.js
// Nivel Avanzado - Regímenes Fiscales Especiales: Zonas Francas (Ley 917) y Cuota Fija (DGI, Ley 822)

export const unidad4 = {
  id: "av-fisc-u4",
  numero: 4,
  titulo: "Regímenes Fiscales Especiales: Zonas Francas (Ley 917) y Cuota Fija (DGI)",
  subtitulo: "Ley 917 de Zonas Francas Industriales de Exportación, exenciones, obligaciones retenedoras y Régimen de Cuota Fija Ley 822 (Art. 244 en adelante) - contabilización en partida doble, C$",
  tiempoLectura: "60 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Régimen de Zonas Francas Industriales de Exportación (Ley 917 y su Reglamento)\nLas Zonas Francas Industriales de Exportación son áreas declaradas por el Estado nicaragüense donde se industrializan bienes para la exportación, reguladas por la Ley No. 917 y su Reglamento y operativas bajo la Comisión Nacional de Zonas Francas (CNZF). Para operar bajo este régimen la empresa debe: obtener la licencia de operación de la CNZF, destinar la producción a la exportación (salvo ventas autorizadas al mercado local), mantener contabilidad organizada y cumplir con las obligaciones laborales y fiscales vigentes."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Exenciones Fiscales del Régimen de Zonas Francas (Ley 917)",
      texto: "El régimen concede exenciones tributarias amplias: (a) 100% de exención del Impuesto sobre la Renta durante los primeros 10 años de operación y el 60% a partir del undécimo año; (b) exención de Impuesto al Valor Agregado (IVA), Derecho de Admisión a la Importación (DAI), Impuesto Selectivo de Consumo (ISC), impuestos municipales (IMI/IBI) e impuestos de timbre fiscal en operaciones de exportación; (c) exención en la importación de materias primas, maquinaria, equipos y repuestos bajo internación temporal para el proceso productivo de exportación."
    },
    {
      tipo: "parrafo",
      texto: "2. Obligaciones Vigentes de la Empresa en Zona Franca\nA pesar de las exenciones, la empresa bajo Ley 917 NO está exenta de todo: debe actuar como agente retenedor del Impuesto sobre la Renta Laboral (Art. 23 del Código del Trabajo) sobre los salarios de su personal, practicar retenciones en la fuente a proveedores locales, enterar las cotizaciones patronales al INSS (22.5%) e INATEC (2%), y liquidar y pagar los impuestos correspondientes (DAI e IVA 15%) cuando nacionalice mercancías o venda desperdicios y maquinaria en el mercado local nicaragüense, pues esas operaciones pierden el carácter de exportación."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Régimen Especial de Cuota Fija (Ley 822, Art. 244 y siguientes)",
      texto: "Personas naturales con ingresos brutos anuales iguales o inferiores a C$ 1,200,000.00 (hasta C$ 100,000.00 mensuales) y cuya actividad económica no esté excluida por el Reglamento pueden tributar bajo el Régimen de Cuota Fija. Se paga una tarifa fija mensual según el estrato de ingresos, no se traslada IVA en las facturas, se está exento de presentar la declaración anual de Impuesto sobre la Renta, y si los ingresos brutos anuales superan el techo de C$ 1,200,000.00 el contribuyente debe trasladarse al Régimen General, inscribirse en el IVA y abrir las cuentas de IVA Acreditable (compras) e IVA Débito (ventas)."
    },
    {
      tipo: "parrafo",
      texto: "3. Tabla Referencial de Cuotas Fijas Mensuales (Ley 822 / Reglamento)\nTarifas fijas mensuales ilustrativas según estrato de ingresos brutos: hasta C$ 50,000.00 mensuales → C$ 100.00 mensuales; de C$ 50,000.01 a C$ 100,000.00 mensuales → C$ 250.00 mensuales. El contribuyente paga la cuota fija correspondiente y la DGI la fiscaliza mediante la Ventanilla Electrónica Tributaria (VET)."
    },
    {
      tipo: "parrafo",
      texto: "4. Diferencias Clave entre Regímenes\nZona Franca: persona jurídica, exportación, exenciones amplias, agente retenedor e INSS/INATEC vigentes, impuestos al nacionalizar. Cuota Fija: persona natural, mercado local, tarifa fija mensual, sin IVA, sin declaración anual de IR, techo de C$ 1,200,000.00 anuales."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Operación mensual de empresa bajo Ley 917: importación en internación temporal, planilla con retenciones laborales/INSS y retención en la fuente a proveedor local",
      enunciado: "La empresa 'Maquiladora del Pacífico S.A.' opera bajo Ley 917 (Zona Franca). En enero 2026 registra:\n1. Importación bajo internación temporal de maquinaria para proceso exportador: C$ 1,000,000.00 (exenta DAI, IVA, ISC).\n2. Planilla mensual: salarios brutos C$ 500,000.00; retención IR Laboral Art. 23 LCT: C$ 25,000.00; INSS empleado 4%: C$ 20,000.00; INSS patronal 22.5%: C$ 112,500.00; INATEC 2%: C$ 10,000.00.\n3. Servicios de proveedor local: C$ 200,000.00 + IVA 15% (C$ 30,000.00) con retención en la fuente IR 2% (C$ 4,000.00).\nRegistrar el asiento integrado de la operación mensual.",
      explicacion: "1. Importación bajo internación temporal (Ley 917): ingreso de maquinaria exenta de DAI, IVA e ISC; se registra el activo y la obligación con el proveedor del exterior (líneas 1-2).\n2. Planilla mensual: salarios brutos C$ 500,000.00 con retenciones legales (IR Laboral Art. 23 C$ 25,000.00; INSS empleado 4% C$ 20,000.00) y cargas patronales (INSS 22.5% C$ 112,500.00; INATEC 2% C$ 10,000.00). Neto a pagar a trabajadores: C$ 455,000.00 (líneas 3-10).\n3. Compra de servicios a proveedor local: C$ 200,000.00 + IVA 15% (C$ 30,000.00, crédito fiscal de compras locales) con retención en la fuente del 2% (C$ 4,000.00); saldo a pagar C$ 226,000.00 (líneas 11-14).\nCuadre: Debe C$ 1,852,500.00 = Haber C$ 1,852,500.00. Partida doble cuadrada al centavo.",
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo (Internación Temporal Ley 917 - exenta DAI/IVA)", debe: 1000000.00, haber: 0 },
        { cuenta: "21711 - Cuentas por Pagar Proveedores del Exterior", debe: 0, haber: 1000000.00 },
        { cuenta: "51111 - Salarios y Jornales (Planilla Mensual ZF)", debe: 500000.00, haber: 0 },
        { cuenta: "51211 - Carga Patronal INSS (22.5%)", debe: 112500.00, haber: 0 },
        { cuenta: "51221 - Carga Patronal INATEC (2%)", debe: 10000.00, haber: 0 },
        { cuenta: "21521 - IR Laboral Retenido (Art. 23 LCT)", debe: 0, haber: 25000.00 },
        { cuenta: "21522 - INSS Empleado Retenido (4%)", debe: 0, haber: 20000.00 },
        { cuenta: "11131 - Bancos (Neto Planilla a Trabajadores)", debe: 0, haber: 455000.00 },
        { cuenta: "21523 - INSS Patronal por Enterar (22.5%)", debe: 0, haber: 112500.00 },
        { cuenta: "21524 - INATEC por Enterar (2%)", debe: 0, haber: 10000.00 },
        { cuenta: "61311 - Servicios Locales de Proveedores (base retención en fuente)", debe: 200000.00, haber: 0 },
        { cuenta: "11731 - IVA Crédito Fiscal / Acreditable (Compra Local 15%)", debe: 30000.00, haber: 0 },
        { cuenta: "21511 - Retención en la Fuente IR Proveedores Locales (2%)", debe: 0, haber: 4000.00 },
        { cuenta: "21711 - Cuentas por Pagar Proveedores Locales", debe: 0, haber: 226000.00 }
      ]
    },
    {
      titulo: "Caso 2: Nacionalización de maquinaria/desperdicios desde Zona Franca hacia el mercado local nicaragüense (cálculo y contabilización de DAI e IVA 15% por nacionalización)",
      enunciado: "La empresa 'Maquiladora del Pacífico S.A.' (Ley 917) nacionaliza maquinaria para venderla en el mercado local nicaragüense. Valor CIF de la maquinaria: C$ 600,000.00. Arancel DAI aplicable: 10%. IVA 15% sobre base CIF + DAI. Registrar el asiento de nacionalización calculando DAI e IVA.",
      explicacion: "1. Valor CIF de los bienes nacionalizados: C$ 600,000.00.\n2. DAI por nacionalización (arancel referencial 10% sobre CIF): C$ 60,000.00.\n3. Base para el IVA: CIF C$ 600,000.00 + DAI C$ 60,000.00 = C$ 660,000.00. IVA 15%: C$ 99,000.00 (crédito fiscal de nacionalización, línea 3).\n4. Obligación total con la DGA/DGI: C$ 159,000.00 (línea 4) y pago del valor CIF por bancos C$ 600,000.00 (línea 5).\nAl nacionalizar, la operación pierde el carácter de exportación de la Zona Franca y tributa como importación ordinaria.\nCuadre: Debe C$ 759,000.00 = Haber C$ 759,000.00.",
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo (Nacionalización Mercado Local - Valor CIF)", debe: 600000.00, haber: 0 },
        { cuenta: "61311 - DAI por Nacionalización (Arancel 10% sobre CIF)", debe: 60000.00, haber: 0 },
        { cuenta: "11731 - IVA Crédito Fiscal Nacionalización (15% sobre CIF + DAI = C$ 660,000)", debe: 99000.00, haber: 0 },
        { cuenta: "21731 - Cuentas por Pagar DGA-DGI (DAI + IVA Nacionalización)", debe: 0, haber: 159000.00 },
        { cuenta: "11131 - Bancos e Instituciones Financieras (Pago Valor CIF)", debe: 0, haber: 600000.00 }
      ]
    },
    {
      titulo: "Caso 3: Traslado de contribuyente de Régimen de Cuota Fija a Régimen General por superación del techo anual C$ 1,200,000 y apertura de IVA Acreditable/Débito",
      enunciado: "Un contribuyente persona natural tributaba en Régimen de Cuota Fija (Ley 822 Art. 244). En 2025 obtuvo ingresos brutos de C$ 1,350,000.00 (supera el techo de C$ 1,200,000.00). Pagó cuota fija mensual de C$ 250.00 (estrato C$ 50,000.01 - C$ 100,000.00 mensuales). Al superar el techo debe trasladarse al Régimen General: inscribirse en IVA, trasladar IVA en facturas, abrir IVA Acreditable (compras) e IVA Débito (ventas). Registrar el asiento de apertura comprando mercadería por C$ 400,000.00 + IVA 15% (C$ 60,000.00) y pagando la cuota fija anual.",
      explicacion: "1. El contribuyente del Régimen de Cuota Fija cerró el año con ingresos brutos de C$ 1,350,000.00, superando el techo de C$ 1,200,000.00 (hasta C$ 100,000.00 mensuales), por lo que debe trasladarse al Régimen General: inscribirse en el IVA, trasladar IVA en sus facturas y presentar declaración anual de IR (línea 1: cuota fija anual pagada C$ 3,000.00, 12 cuotas de C$ 250.00).\n2. Apertura bajo Régimen General: inventario de mercaderías C$ 400,000.00 y apertura de IVA Crédito Fiscal / Acreditable de compras C$ 60,000.00 (líneas 2-3), con cuenta por pagar a proveedores por C$ 460,000.00 (línea 5) y pago de la cuota fija por bancos C$ 3,000.00 (línea 4).\nCuadre: Debe C$ 463,000.00 = Haber C$ 463,000.00.",
      asiento: [
        { cuenta: "61311 - Impuestos y Tasas (Cuota Fija Anual Pagada - Régimen Especial)", debe: 3000.00, haber: 0 },
        { cuenta: "11211 - Inventario de Mercaderías (Apertura Régimen General)", debe: 400000.00, haber: 0 },
        { cuenta: "11711 - IVA Crédito Fiscal / Acreditable (Apertura Compras con IVA)", debe: 60000.00, haber: 0 },
        { cuenta: "11131 - Bancos (Pago Cuota Fija Anual DGI)", debe: 0, haber: 3000.00 },
        { cuenta: "21711 - Cuentas por Pagar Proveedores (Compra Mercadería C$ 400,000 + IVA C$ 60,000)", debe: 0, haber: 460000.00 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "av-fisc-u4-q1",
      pregunta: "¿Qué porcentaje del Impuesto sobre la Renta está exento una empresa bajo el Régimen de Zonas Francas (Ley 917) durante los primeros 10 años de operación?",
      opciones: ["50%", "60%", "100%", "0% (paga el 30% completo)"],
      respuestaCorrecta: 2,
      explicacion: "Ley 917: exención del 100% del IR los primeros 10 años; a partir del año 11 paga el 60% (es decir, exención del 60% y tributa el 40% restante)."
    },
    {
      id: "av-fisc-u4-q2",
      pregunta: "¿Cuál es el techo de ingresos brutos anuales para permanecer en el Régimen Especial de Cuota Fija de la Ley 822?",
      opciones: ["C$ 600,000.00", "C$ 1,200,000.00", "C$ 2,400,000.00", "No hay techo"],
      respuestaCorrecta: 1,
      explicacion: "Art. 244 y siguientes Ley 822: personas naturales con ingresos brutos anuales iguales o inferiores a C$ 1,200,000.00 (hasta C$ 100,000.00 mensuales). Al superarlo debe trasladarse al Régimen General."
    },
    {
      id: "av-fisc-u4-q3",
      pregunta: "¿Cuál de las siguientes obligaciones SÍ subsiste para una empresa operando bajo Ley 917 en Zona Franca?",
      opciones: ["Pagar IVA del 15% sobre sus exportaciones", "Actuar como agente retenedor del IR Laboral (Art. 23 LCT) e ingresar INSS patronal 22.5% e INATEC 2%", "Estar exenta de toda retención en la fuente a proveedores locales", "No llevar contabilidad organizada"],
      respuestaCorrecta: 1,
      explicacion: "Las exenciones no eliminan las obligaciones laborales: agente retenedor IR Laboral, retenciones fuente, INSS 22.5% patronal e INATEC 2%."
    },
    {
      id: "av-fisc-u4-q4",
      pregunta: "Cuando una empresa de Zona Franca nacionaliza maquinaria o desperdicios para venderlos en el mercado local nicaragüense, ¿qué impuestos se deben liquidar?",
      opciones: ["Ninguno, porque la exención de Ley 917 es absoluta", "Solo el IMI municipal", "DAI y el IVA del 15% por la nacionalización", "Solo el Impuesto de Timbre Fiscal"],
      respuestaCorrecta: 2,
      explicacion: "Al perder el carácter de exportación, la nacionalización grava DAI y IVA 15% (sobre CIF + DAI), los cuales se contabilizan al momento de nacionalizar."
    },
    {
      id: "av-fisc-u4-q5",
      pregunta: "Bajo el Régimen de Cuota Fija (Ley 822), ¿cuál es el tratamiento del IVA en las facturas que emite el contribuyente?",
      opciones: ["Traslada el IVA del 15% como cualquier contribuyente", "No traslada IVA en sus facturas", "Traslada solo el 50% del IVA", "Está exento de IVA solo en ventas al exterior"],
      respuestaCorrecta: 1,
      explicacion: "El régimen de cuota fija no traslada IVA ni presenta declaración anual de IR; paga una tarifa fija mensual según su estrato de ingresos."
    },
    {
      id: "av-fisc-u4-q6",
      pregunta: "¿Qué debe hacer un contribuyente de Cuota Fija cuyos ingresos brutos anuales superan C$ 1,200,000.00?",
      opciones: ["Sigue en cuota fija pagando recargo del 10%", "Se traslada al Régimen General, se inscribe en el IVA y abre IVA Acreditable e IVA Débito", "Devuelve el excedente a la DGI", "Cierra definitivamente el negocio"],
      respuestaCorrecta: 1,
      explicacion: "Superado el techo anual debe trasladarse al Régimen General: inscribirse en IVA, trasladar IVA en facturas, abrir IVA Acreditable (compras) e IVA Débito (ventas) y declarar periódicamente."
    },
    {
      id: "av-fisc-u4-q7",
      pregunta: "¿Qué porcentaje de cotización patronal debe enterar una empresa de Zona Franca al INSS sobre la planilla de sus trabajadores?",
      opciones: ["7%", "21.5%", "22.5%", "0% (exenta por Ley 917)"],
      respuestaCorrecta: 2,
      explicacion: "La carga patronal al INSS bajo el régimen vigente es del 22.5% sobre los salarios brutos, además del INATEC del 2%; la exención de Ley 917 no cubre las obligaciones laborales y de seguridad social."
    },
    {
      id: "av-fisc-u4-q8",
      pregunta: "En la operación mensual de una empresa bajo Ley 917, ¿cuál es el tratamiento de la retención en la fuente a proveedores locales?",
      opciones: ["No se practica retención alguna porque está exenta", "Se practica retención en la fuente sobre pagos por bienes y servicios locales y se enteran a la DGI", "Solo se retiene si el proveedor es del exterior", "La retención se destina al INSS"],
      respuestaCorrecta: 1,
      explicacion: "La empresa en Zona Franca retiene en la fuente a proveedores locales (por ejemplo el 2% sobre servicios) y la entera a la DGI, aun cuando sus exportaciones estén exentas."
    }
  ]
};