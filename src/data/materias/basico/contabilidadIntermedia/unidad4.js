export const unidad4 = {
  id: "bas-interm-u4",
  numero: 4,
  titulo: "Activos Intangibles, Amortización y Gastos Pagados por Anticipado",
  subtitulo: "Reconocimiento (NIC 38 / NIIF PYMES Secc. 18), vida útil finita vs. indefinida, amortización, deterioro, gastos pagados por anticipado y tratamiento fiscal en Nicaragua (C$)",
  tiempoLectura: "38 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Reconocimiento de Activos Intangibles (NIC 38 / NIIF PYMES Secc. 18):\nUn activo intangible es un activo no monetario, identificable, sin sustancia física. Se reconoce si: (a) es probable que genere beneficios económicos futuros, y (b) su costo puede medirse fiablemente. Costo incluye precio compra, impuestos no recuperables, costos directamente atribuibles para preparar el activo para su uso. En Nicaragua, IVA 15% acreditable NO es costo (va a 11711). Ejemplos: Software (licencias, desarrollo interno), marcas, patentes, licencias, franquicias, derechos de autor, listas de clientes, buena voluntad (solo en combinación de negocios).\n\nClasificación por vida útil:\n• Vida Útil FINITA: Se amortiza sistemáticamente (ej. software 3-5 años, patentes 10-20 años, licencias por plazo contrato).\n• Vida Útil INDEFINIDA: NO se amortiza; test de deterioro ANUAL obligatorio (NIC 36). Ej: Marcas famosas, buena voluntad, licencias perpetuas renovables automáticamente."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Tratamiento Fiscal Intangibles en Nicaragua (Ley 822 Art. 44)",
      contenido: "• Amortización fiscal (Línea Recta, tasas máximas Reglamento Art. 44):\n  - Software, sistemas, licencias: 50% anual (2 años).\n  - Patentes, marcas, derechos autor: 10% anual (10 años).\n  - Licencias, concesiones, franquicias: según plazo legal/contrato, mínimo 5%.\n  - Buena voluntad (Goodwill): NO amortizable fiscalmente (no deducible). Solo se deduce si se vende/baja.\n• Diferencia contable vs. fiscal -> Impuesto Diferido (NIC 12 / Secc. 29).\n• Gastos de investigación (fase investigación): Gasto del período (NO capitalizable). Desarrollo (fase desarrollo): Capitalizable si cumple 6 criterios NIC 38 (factibilidad técnica, intención, capacidad, beneficio probable, recursos, medición fiable)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Amortización de Intangibles de Vida Finita:\nMétodo: Línea Recta (estándar) salvo que otro método refleje mejor el consumo de beneficios. Tasa = 1 / Vida útil estimada (en años).\nEjemplos vida útil típica Nicaragua:\n• Software licenciado / ERP: 3-5 años (20-33% anual).\n• Desarrollo software interno: 3-5 años.\n• Patentes: Menor de 20 años o vida legal patente.\n• Licencias / Franquicias: Plazo contractual (ej. 10 años).\n• Listas de clientes / Relaciones contractuales: 5-10 años.\n• Buena voluntad (Goodwill): Vida INDEFINIDA -> NO se amortiza; test deterioro anual.\nValor residual: Generalmente CERO para intangibles (salvo compromiso de recompra)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Buena Voluntad (Goodwill) SOLO en Combinación de Negocios",
      contenido: "La buena voluntad NO se genera internamente (no se capitaliza marca propia, lista clientes propia, etc.). Solo surge en COMBINACIÓN DE NEGOCIOS (NIIF PYMES Secc. 19 / NIC 3): Goodwill = Costo de adquisición - Valor Justo Neto de Activos Identificables y Pasivos Asumidos. Se asigna a Unidades Generadoras de Efectivo (UGE) y test deterioro ANUAL a nivel UGE (NIC 36). En Nicaragua, Goodwill NO es amortizable fiscalmente (Art. 44 LCT)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Deterioro de Intangibles (NIC 36 / NIIF PYMES Secc. 27):\n• Vida Finita: Test deterioro si hay indicios (obsolescencia, caída mercado, cambio uso). Valor Recuperable = Max(VJ - Costos Venta, VU).\n• Vida Indefinida (Goodwill, marcas): Test deterioro ANUAL OBLIGATORIO (aunque no haya indicios). Se asigna a UGE. Valor Recuperable de UGE vs. Valor Neto Contable (incluye Goodwill). Si VNC UGE > Valor Recuperable UGE -> Primero reducir Goodwill, luego otros activos pro-rata. Reversión: Goodwill NUNCA se revierte. Otros intangibles: sí si cambian condiciones.\n• Revaluación (NIC 38): Solo permitido si hay mercado activo (raro para intangibles). Si se revalúa -> superávit a Patrimonio (Revaluación Intangibles)."
    },
    {
      tipo: "parrafo",
      contenido: "4. Gastos Pagados por Anticipado (Prepaid Expenses):\nSon pagos efectuados por bienes/servicios que se recibirán en períodos futuros. Se registran como ACTIVO (Clase 116xx) y se amortizan a gasto conforme se consume el beneficio (principio devengo). Ejemplos Nicaragua:\n• Seguros pagados por anticipado (11611): Amortización mensual = Prima / Meses vigencia.\n• Alquileres pagados por anticipado (11621): Amortización lineal sobre plazo contrato.\n• Suscripciones, licencias anuales pagadas por adelantado (11631).\n• Intereses pagados por anticipado (descuento documentos, 11641).\n• Publicidad pagada por anticipado (11651).\nAmortización: Débito Gasto correspondiente (61111, 61211, 61311, etc.) / Crédito Cuenta Anticipado (116xx). No genera IVA al amortizar (ya se acreditó IVA al pagar).\nConciliación: Al cierre, verificar que saldo anticipado = servicios pendientes de recibir."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Adquisición y Amortización de Licencia de Software ERP",
      enunciado: "Comercializadora del Pacífico S.A. adquiere licencia perpetua de ERP (SAP Business One) por C$ 450,000.00 + IVA 15% C$ 67,500.00 = C$ 517,500.00. Incluye implementación C$ 150,000.00 (servicios profesionales). Vida útil estimada 5 años. Valor residual C$ 0. Registre adquisición, IVA y amortización mensual año 1.",
      explicacion: "1. Costo intangible = Licencia 450,000 + Implementación 150,000 = C$ 600,000.00.\n2. IVA 15%: Licencia 67,500 + Implementación 22,500 = C$ 90,000 (va a 11711 Crédito Fiscal).\n3. Retención 10% sobre servicios profesionales (implementación): 150,000 × 10% = C$ 15,000 (va a 21531 Retenciones en la Fuente por Pagar).\n4. Pago neto a Bancos: 450,000 + 150,000 + 90,000 - 15,000 = C$ 675,000.\n5. Vida útil 5 años = 60 meses. Valor residual 0.\n6. Amortización mensual = 600,000 / 60 = C$ 10,000.00/mes.\n7. Amortización anual = 10,000 × 12 = C$ 120,000.00.\n8. Fiscal (Ley 822 Software 50%): Amort. fiscal = 600,000 × 50% = C$ 300,000/año (vs. contable 120,000). Diferencia temporal año 1 = 300,000 - 120,000 = C$ 180,000 (Fiscal > Contable -> Gasto fiscal mayor -> Utilidad fiscal menor -> Diferencia GRAVABLE futura -> PASIVO Imp. Diferido = 180,000 × 30% = C$ 54,000).",
      asiento: [
        { "cuenta": "12211 - Activos Intangibles (Licencia ERP + Implementación)", "debe": 600000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal 15%", "debe": 90000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 675000.00 },
        { "cuenta": "21531 - Retenciones en la Fuente del IR por Pagar (10% servicios profesionales)", "debe": 0, "haber": 15000.00 },
        { "cuenta": "61119 - Amortización de Activos Intangibles (Mes 1)", "debe": 10000.00, "haber": 0 },
        { "cuenta": "12391 - Amortización Acumulada Intangibles [CR]", "debe": 0, "haber": 10000.00 },
        { "cuenta": "61120 - Gasto por Impuesto sobre la Renta Diferido", "debe": 54000.00, "haber": 0 },
        { "cuenta": "21811 - Pasivo por Impuesto sobre la Renta Diferido", "debe": 0, "haber": 54000.00 }
      ],
      cuentasT: [
        { "cuenta": "12211 Activos Intangibles (Costo ERP)", "debe": ["600,000.00"], "haber": [], "saldo": "Deudor: C$ 600,000.00" },
        { "cuenta": "11711 IVA Crédito Fiscal", "debe": ["90,000.00"], "haber": [], "saldo": "Deudor: C$ 90,000.00" },
        { "cuenta": "21531 Retenciones en la Fuente por Pagar", "debe": [], "haber": ["15,000.00"], "saldo": "Acreedor: C$ 15,000.00" },
        { "cuenta": "61119 Amortización Mensual (Contable)", "debe": ["10,000.00"], "haber": [], "saldo": "Gasto: C$ 10,000.00/mes" },
        { "cuenta": "12391 Amortización Acumulada Intangibles [CR]", "debe": [], "haber": ["10,000.00"], "saldo": "Acreedor: C$ 10,000.00" },
        { "cuenta": "Amortización Anual Fiscal (50%)", "debe": [], "haber": [], "saldo": "Base IR: C$ 300,000.00/año" },
        { "cuenta": "Diferencia Temporal Año 1 (Fiscal 300k - Contable 120k)", "debe": [], "haber": [], "saldo": "C$ 180,000.00 (Gravable futura -> Pasivo Imp. Dif.)" },
        { "cuenta": "61120 Gasto por Impuesto Diferido", "debe": ["54,000.00"], "haber": [], "saldo": "Gasto: C$ 54,000.00" },
        { "cuenta": "21811 Pasivo por Impuesto Diferido (30%)", "debe": [], "haber": ["54,000.00"], "saldo": "Acreedor: C$ 54,000.00" }
      ]
    },
    {
      titulo: "Caso 2: Goodwill en Adquisición de Empresa (Combinación de Negocios)",
      enunciado: "Industrial Nicaraguense S.A. adquiere 100% de 'Muebles del Norte S.A.' por C$ 5,000,000.00. Valor Justo Neto de activos identificables de Muebles del Norte: Activos C$ 4,200,000 (incluye marca registrada C$ 300,000, lista clientes C$ 200,000), Pasivos C$ 1,000,000. VJ Neto = 4,200,000 - 1,000,000 = C$ 3,200,000. Calcule Goodwill, asigne a UGE y registre reconocimiento. Goodwill NO amortizable; test deterioro anual.",
      explicacion: "1. Goodwill = Costo Adquisición - VJ Neto Identificable = 5,000,000 - 3,200,000 = C$ 1,800,000.00.\n2. Activos identificables (VJ):\n   - Marca registrada: C$ 300,000 (Vida indefinida? Si marca fuerte -> indefinida; si débil -> 10-20 años).\n   - Lista clientes: C$ 200,000 (Vida finita 5-10 años).\n   - Equipo de transporte: C$ 500,000.\n   - Inventario: C$ 800,000.\n   - Otros activos identificables: C$ 2,400,000.\n   Total activos: C$ 4,200,000. Pasivos asumidos: C$ 1,000,000. VJ Neto: C$ 3,200,000.\n3. Asignación UGE: Muebles del Norte = 1 UGE. Goodwill C$ 1,800,000 asignado a esta UGE.\n4. Test deterioro anual: Comparar VNC UGE (incluye Goodwill 1,800,000) vs. Valor Recuperable UGE (VP flujos futuros). Si VNC > VR -> Deterioro Goodwill primero.\n4. Fiscal: Goodwill NO amortizable (Art. 44 LCT). No genera impuesto diferido por amortización. Solo si se vende/deteriora.",
      asiento: [
        { "cuenta": "12211 - Activos Intangibles (Marca Registrada VJ)", "debe": 300000.00, "haber": 0 },
        { "cuenta": "12211 - Activos Intangibles (Lista Clientes VJ)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "12211 - Goodwill (Plusvalía en Combinación de Negocios)", "debe": 1800000.00, "haber": 0 },
        { "cuenta": "12141 - Equipo de Transporte y Vehículos de Reparto (VJ)", "debe": 500000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Mercaderías (VJ)", "debe": 800000.00, "haber": 0 },
        { "cuenta": "12131 - Mobiliario y Equipo de Oficina (Otros Activos Identificables VJ)", "debe": 2400000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 5000000.00 },
        { "cuenta": "21211 - Proveedores Nacionales MN (Pasivos Asumidos VJ)", "debe": 0, "haber": 1000000.00 }
      ],
      cuentasT: [
        { "cuenta": "12211 Activos Intangibles (Marca VJ)", "debe": ["300,000.00"], "haber": [], "saldo": "Deudor: C$ 300,000.00 (Vida Indefinida?)" },
        { "cuenta": "12211 Activos Intangibles (Lista Clientes VJ)", "debe": ["200,000.00"], "haber": [], "saldo": "Deudor: C$ 200,000.00 (Vida 5-10 años)" },
        { "cuenta": "12211 Goodwill (Plusvalía)", "debe": ["1,800,000.00"], "haber": [], "saldo": "Deudor: C$ 1,800,000.00 (Vida Indefinida)" },
        { "cuenta": "Goodwill - Test Deterioro Anual UGE", "debe": [], "haber": [], "saldo": "Comparar VNC UGE vs. Valor Recuperable" },
        { "cuenta": "11131 Bancos (Pago adquisición)", "debe": [], "haber": ["5,000,000.00"], "saldo": "Acreedor: C$ 5,000,000.00" },
        { "cuenta": "21211 Proveedores (Pasivos Asumidos)", "debe": [], "haber": ["1,000,000.00"], "saldo": "Acreedor: C$ 1,000,000.00" }
      ]
    },
    {
      titulo: "Caso 3: Gasto Pagado por Anticipado - Seguro Anual de Maquinaria",
      enunciado: "El 1 de julio, la empresa paga la póliza anual de seguro de maquinaria y equipo por C$ 360,000.00 (vigencia 12 meses: jul-jun). IVA 15% C$ 54,000.00 incluido en el pago total C$ 414,000.00. Registre pago, IVA y amortización mensual (jul-dic). Al 31 diciembre, ¿cuál es el saldo del anticipado?",
      explicacion: "1. Pago total C$ 414,000 = Prima neta 360,000 + IVA 54,000.\n2. IVA 15% acreditado: Debe 11711 IVA Crédito 54,000 / Haber Bancos.\n3. Anticipado Seguros (11611): Debe 360,000 / Haber Bancos 360,000 (o neto en un asiento).\n4. Amortización mensual = 360,000 / 12 = C$ 30,000/mes.\n5. Jul-Dic (6 meses): Amortización = 30,000 × 6 = C$ 180,000.\n6. Saldo anticipado 31-dic = 360,000 - 180,000 = C$ 180,000 (cubre ene-jun).\n7. Gasto Seguro jul-dic (61115 Servicios Básicos y Alquileres) = C$ 180,000.\n8. IVA: Acreditado en su totalidad al pago (no mensual).",
      asiento: [
        { "cuenta": "11611 - Seguros Pagados por Anticipado", "debe": 360000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal 15%", "debe": 54000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 414000.00 },
        { "cuenta": "61115 - Gastos de Seguros (Jul-Dic: 6 × 30,000)", "debe": 180000.00, "haber": 0 },
        { "cuenta": "11611 - Seguros Pagados por Anticipado (Amortización)", "debe": 0, "haber": 180000.00 }
      ],
      cuentasT: [
        { "cuenta": "11611 Seguros Anticipado (Inicial 360,000 - Amort. 180,000)", "debe": ["360,000.00"], "haber": ["180,000.00"], "saldo": "Deudor: C$ 180,000.00 (Saldo 31-dic)" },
        { "cuenta": "61115 Gasto Seguros (Jul-Dic)", "debe": ["180,000.00"], "haber": [], "saldo": "Deudor: C$ 180,000.00" },
        { "cuenta": "11711 IVA Crédito (Acreditado al pago)", "debe": ["54,000.00"], "haber": [], "saldo": "Deudor: C$ 54,000.00" }
      ]
    },
    {
      titulo: "Caso 4: Desarrollo Interno de Software - Fase Investigación vs. Desarrollo",
      enunciado: "Una empresa invierte en crear su propio sistema de gestión de inventarios. Fase Investigación (3 meses): Estudio factibilidad, evaluación tecnologías, prototipos = C$ 120,000.00. Fase Desarrollo (6 meses): Codificación, pruebas, documentación, capacitación = C$ 480,000.00. Cumple 6 criterios NIC 38 para capitalizar desarrollo. Vida útil estimada 4 años. Registre gastos investigación y activo desarrollo, y amortización primer año.",
      explicacion: "1. FASE INVESTIGACIÓN (NIC 38.54): NUNCA se capitaliza. Gasto del período.\n   Debe 61121 Gastos de Investigación (Fase Investigación) / Haber Bancos C$ 120,000.\n2. FASE DESARROLLO (NIC 38.57): Capitalizable si cumple 6 criterios:\n   a) Factibilidad técnica; b) Intención completar; c) Capacidad usar/vender; d) Beneficios probables; e) Recursos disponibles; f) Medición fiable costos.\n   Se capitaliza: C$ 480,000 -> Activo Intangible 'Sistema Inventarios Propio' (12211).\n3. Vida útil 4 años = 48 meses. Amort. mensual = 480,000 / 48 = C$ 10,000/mes.\n3. Amortización año 1 (si inicia jul) = 10,000 × 6 = C$ 60,000.\n4. Fiscal: Software 50% (Art. 44). Diferencia temporal -> Imp. Diferido.",
      asiento: [
        { "cuenta": "61121 - Gastos de Investigación y Desarrollo (Fase Investigación)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "12211 - Activos Intangibles (Desarrollo Propio - Sistema Inventarios)", "debe": 480000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", "debe": 0, "haber": 600000.00 },
        { "cuenta": "61119 - Amortización de Activos Intangibles (Año 1 parcial)", "debe": 60000.00, "haber": 0 },
        { "cuenta": "12391 - Amortización Acumulada Intangibles [CR]", "debe": 0, "haber": 60000.00 }
      ],
      cuentasT: [
        { "cuenta": "61121 Gasto Investigación", "debe": ["120,000.00"], "haber": [], "saldo": "Deudor: C$ 120,000.00 (Gasto período)" },
        { "cuenta": "12211 Software Propio (Activo)", "debe": ["480,000.00"], "haber": [], "saldo": "Deudor: C$ 480,000.00" },
        { "cuenta": "61119 Amortización Año 1 (6 meses)", "debe": ["60,000.00"], "haber": [], "saldo": "Gasto: C$ 60,000.00" },
        { "cuenta": "12391 Amortización Acumulada Intangibles [CR]", "debe": [], "haber": ["60,000.00"], "saldo": "Acreedor: C$ 60,000.00" },
        { "cuenta": "Vida Útil Restante", "debe": [], "haber": [], "saldo": "3.5 años (42 meses)" }
      ]
    },
    {
      titulo: "Caso 5: Conciliación de Gastos Pagados por Anticipado al Cierre Anual",
      enunciado: "Al 31 de diciembre, la empresa revisa sus cuentas de anticipados: (a) Seguros 11611: Saldo C$ 180,000 (póliza jul-jun, correcto). (b) Alquiler 11621: Saldo C$ 90,000 (pagado dic-nov, vencimiento 30-nov, ¡error! debería ser 0). (c) Suscripciones 11631: Saldo C$ 45,000 (suscripción anual dic-nov, correcto). (d) Publicidad 11651: Saldo C$ 120,000 (campaña pagada ene, ya ejecutada mar, ¡error! debería ser 0). Regularice con asientos de ajuste.",
      explicacion: "Análisis y ajustes:\n(a) Seguros 180,000: Póliza jul-jun, al 31-dic quedan 6 meses (ene-jun). Correcto. Sin ajuste.\n(b) Alquiler 90,000: Pagado dic-nov (12 meses). Al 31-dic YA VENCIDO (nov). Debe ser 0. Ajuste: Debe 61115 Gasto Alquiler 90,000 / Haber 11621 Alquiler Anticipado 90,000.\n(c) Suscripciones 45,000: Pagado dic-nov (12 meses). Al 31-dic YA VENCIDO (nov). Ajuste: Debe 61115 Gasto Suscripciones 45,000 / Haber 11631 Suscripciones Anticipadas 45,000.\n(d) Publicidad 120,000: Campaña ene-mar. Al 31-dic YA EJECUTADA. Ajuste: Debe 61212 Gasto Publicidad 120,000 / Haber 11651 Publicidad Anticipada 120,000.\nTotal ajustes gasto = 90,000 + 45,000 + 120,000 = C$ 255,000.",
      asiento: [
        { "cuenta": "61115 - Gastos de Administración (Alquiler vencido)", "debe": 90000.00, "haber": 0 },
        { "cuenta": "11621 - Alquileres Pagados por Anticipado", "debe": 0, "haber": 90000.00 },
        { "cuenta": "61115 - Gastos de Administración (Suscripciones vencidas)", "debe": 45000.00, "haber": 0 },
        { "cuenta": "11631 - Suscripciones Pagadas por Anticipado", "debe": 0, "haber": 45000.00 },
        { "cuenta": "61212 - Gastos de Publicidad (Campaña ejecutada)", "debe": 120000.00, "haber": 0 },
        { "cuenta": "11651 - Publicidad Pagada por Anticipado", "debe": 0, "haber": 120000.00 }
      ],
      cuentasT: [
        { "cuenta": "11611 Seguros (Correcto)", "debe": [], "haber": [], "saldo": "Deudor: C$ 180,000.00 (Sin ajuste)" },
        { "cuenta": "11621 Alquiler (Ajuste)", "debe": [], "haber": ["90,000.00"], "saldo": "0.00 (Regularizado)" },
        { "cuenta": "11631 Suscripciones (Ajuste)", "debe": [], "haber": ["45,000.00"], "saldo": "0.00 (Regularizado)" },
        { "cuenta": "11651 Publicidad (Ajuste)", "debe": [], "haber": ["120,000.00"], "saldo": "0.00 (Regularizado)" },
        { "cuenta": "61115 Gasto Alquiler (Ajuste)", "debe": ["90,000.00"], "haber": [], "saldo": "Deudor: C$ 90,000.00" },
        { "cuenta": "61115 Gasto Suscripciones (Ajuste)", "debe": ["45,000.00"], "haber": [], "saldo": "Deudor: C$ 45,000.00" },
        { "cuenta": "61212 Gasto Publicidad (Ajuste)", "debe": ["120,000.00"], "haber": [], "saldo": "Deudor: C$ 120,000.00" },
        { "cuenta": "Total Gastos Ajuste Cierre", "debe": ["255,000.00"], "haber": [], "saldo": "Deudor: C$ 255,000.00" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-interm-u4-q1",
      pregunta: "Según NIC 38 / NIIF PYMES Secc. 18, ¿cuál es el criterio principal para reconocer un activo intangible?",
      opciones: [
        "Que tenga valor de mercado",
        "Que sea identificable, sin sustancia física, y genere beneficios económicos futuros probables con costo medible",
        "Que tenga patente registrada",
        "Que sea software"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un intangible debe ser: 1) Identificable (separado o contractual), 2) Sin sustancia física, 3) Generar beneficios económicos futuros probables, 4) Costo medible fiablemente."
    },
    {
      id: "bas-interm-u4-q2",
      pregunta: "¿Qué fase del desarrollo de software NUNCA se capitaliza según NIC 38?",
      opciones: [
        "Fase de codificación",
        "Fase de pruebas",
        "Fase de investigación",
        "Fase de documentación"
      ],
      respuestaCorrecta: 2,
      explicacion: "Fase Investigación: NUNCA se capitaliza (gasto del período). Fase Desarrollo: SÍ se capitaliza si cumple 6 criterios NIC 38."
    },
    {
      id: "bas-interm-u4-q3",
      pregunta: "Según Ley 822 Art. 44, ¿cuál es la tasa máxima de amortización fiscal para software y sistemas informáticos?",
      opciones: ["10%", "20%", "50%", "33%"],
      respuestaCorrecta: 2,
      explicacion: "Software, sistemas, licencias: 50% anual (vida útil 2 años) según Reglamento Ley 822 Art. 44."
    },
    {
      id: "bas-interm-u4-q4",
      pregunta: "La Buena Voluntad (Goodwill) ¿cuándo se reconoce y cuál es su vida útil?",
      opciones: [
        "Se genera internamente por marca propia; vida 10 años",
        "Solo en combinación de negocios; vida INDEFINIDA (no amortizable)",
        "Al comprar software; vida 5 años",
        "Al registrar marca propia; vida 20 años"
      ],
      respuestaCorrecta: 1,
      explicacion: "Goodwill SOLO surge en COMBINACIÓN DE NEGOCIOS (NIIF PYMES Secc. 19). Vida INDEFINIDA -> NO se amortiza; test deterioro ANUAL (NIC 36)."
    },
    {
      id: "bas-interm-u4-q5",
      pregunta: "¿Cuál es el tratamiento fiscal del Goodwill en Nicaragua (Ley 822)?",
      opciones: [
        "Amortizable 10% anual",
        "Amortizable 20% anual",
        "NO amortizable (no deducible); solo se deduce al vender/bajar",
        "Amortizable 50% como software"
      ],
      respuestaCorrecta: 2,
      explicacion: "Ley 822 Art. 44: Goodwill NO es amortizable fiscalmente. No genera gasto deducible por amortización. Solo se reconoce al vender o dar de baja."
    },
    {
      id: "bas-interm-u4-q6",
      pregunta: "Un activo intangible de vida indefinida (ej. marca famosa, Goodwill) ¿qué test requiere anualmente?",
      opciones: [
        "Test de amortización acelerada",
        "Test de deterioro (NIC 36) a nivel UGE",
        "Test de revaluación a valor justo",
        "Test de vida útil restante"
      ],
      respuestaCorrecta: 1,
      explicacion: "Intangibles vida indefinida (Goodwill, marcas fuertes): Test deterioro ANUAL OBLIGATORIO (NIC 36), aunque no haya indicios. Goodwill se testea a nivel UGE."
    },
    {
      id: "bas-interm-u4-q7",
      pregunta: "En Nicaragua, ¿el IVA 15% acreditable pagado en la compra de una licencia de software forma parte del costo del intangible?",
      opciones: [
        "Sí, siempre forma parte del costo",
        "No, se registra en 11711 IVA Crédito Fiscal y NO es costo",
        "Solo el 50% forma parte del costo",
        "Depende de si es importado"
      ],
      respuestaCorrecta: 1,
      explicacion: "IVA 15% acreditable (Ley 822) NO es costo. Se registra en 11711 IVA Crédito Fiscal. El costo del intangible es el precio neto de IVA."
    },
    {
      id: "bas-interm-u4-q8",
      pregunta: "Un seguro anual pagado por anticipado C$ 240,000 (vigencia ene-dic). Al 30 de junio, ¿cuál es el gasto reconocido y el saldo del anticipado?",
      opciones: [
        "Gasto 120,000; Saldo 120,000",
        "Gasto 60,000; Saldo 180,000",
        "Gasto 240,000; Saldo 0",
        "Gasto 0; Saldo 240,000"
      ],
      respuestaCorrecta: 0,
      explicacion: "Amortización mensual = 240,000 / 12 = 20,000. Junio = 6 meses × 20,000 = 120,000 gasto. Saldo anticipado = 240,000 - 120,000 = 120,000 (cubre jul-dic)."
    },
    {
      id: "bas-interm-u4-q9",
      pregunta: "Según NIC 38, ¿qué fase del desarrollo de software PUEDE capitalizarse si cumple 6 criterios?",
      opciones: [
        "Fase de investigación",
        "Fase de desarrollo",
        "Fase de idea",
        "Fase de marketing"
      ],
      respuestaCorrecta: 1,
      explicacion: "Fase Desarrollo: Capitalizable si cumple 6 criterios (factibilidad técnica, intención, capacidad, beneficio probable, recursos, medición fiable)."
    },
    {
      id: "bas-interm-u4-q10",
      pregunta: "¿Qué ocurre con la amortización fiscal vs. contable de un software (contable 5 años, fiscal 50% = 2 años)?",
      opciones: [
        "No hay diferencia",
        "Genera Impuesto Diferido (PASIVO si fiscal > contable)",
        "Genera Activo por Impuesto Diferido siempre",
        "Se ignora la diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Fiscal (50% = 2 años) > Contable (5 años) -> Gasto fiscal mayor al inicio -> Diferencia temporal GRAVABLE futura -> PASIVO por Impuesto Diferido."
    },
    {
      id: "bas-interm-u4-q11",
      pregunta: "Un alquiler pagado por anticipado C$ 120,000 (vigencia 12 meses). Al mes 10, ¿cuál es el saldo del anticipado?",
      opciones: ["C$ 120,000", "C$ 20,000", "C$ 100,000", "C$ 0"],
      respuestaCorrecta: 1,
      explicacion: "Mensual = 120,000/12 = 10,000. Mes 10 = 10 × 10,000 = 100,000 gastado. Saldo = 120,000 - 100,000 = 20,000 (quedan 2 meses)."
    },
    {
      id: "bas-interm-u4-q12",
      pregunta: "La fase de INVESTIGACIÓN de un proyecto de desarrollo interno ¿cómo se contabiliza?",
      opciones: [
        "Se capitaliza como intangible",
        "Se registra como gasto del período (61114)",
        "Se registra como anticipado",
        "Se capitaliza solo si hay patente"
      ],
      respuestaCorrecta: 1,
      explicacion: "NIC 38.54: Los gastos de investigación NUNCA se capitalizan. Se reconocen como gasto del período en que se incurren (61114 Gastos de Investigación)."
    }
  ]
};