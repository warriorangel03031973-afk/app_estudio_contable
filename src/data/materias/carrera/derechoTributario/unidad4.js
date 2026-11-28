export const unidad4 = {
  id: "car-dt-u4",
  numero: 4,
  titulo: "Prescripción de la Obligación Tributaria, Solvencia Fiscal y Acuerdos de Pago",
  subtitulo: "Prescripción extintiva (acción determinar, cobrar), interrupción/suspensión, caducidad fiscalización, solvencia fiscal (certificado, vigencia, uso), acuerdos de pago (ordinarios, especiales, quita/espera), compensación de saldos",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Prescripción de la Obligación Tributaria (Ley 562 Arts. 50-57):\nLa prescripción extingue la ACCIÓN del Estado para determinar y cobrar el tributo, NO la obligación sustantiva (deuda subsiste pero no puede exigirse coactivamente).\n• PRESCRIPCIÓN ACCIÓN DETERMINAR (Fiscalizar) - Art. 51:\n   - 4 AÑOS desde presentación declaración (o fecha debió presentarse).\n   - 6 AÑOS si NO presentó declaración.\n   - Se interrumpe: Notificación pliego cargos, inicio fiscalización, reconocimiento deuda, pago parcial (Art. 56).\n   - Se suspende: Recursos administrativos, judiciales, fuerza mayor (Art. 57).\n• PRESCRIPCIÓN ACCIÓN COBRAR (Ejecutar) - Art. 53:\n   - 4 AÑOS desde FIRMEZA título ejecutivo (resolución sancionadora firme, liquidación oficial, sentencia TATA firme).\n   - Se interrumpe: Notificación demanda ejecutiva, embargo, reconocimiento deuda, pago parcial.\n   - Se suspende: Recursos judiciales, force majeure.\n• CADUCIDAD FISCALIZACIÓN (Art. 55): Límite perentorio para QUE DGI INICIE fiscalización.\n   - 4 AÑOS desde presentación declaración (6 años si no declaró).\n   - Es PLAZO PERENTORIO (no se interrumpe, solo suspende). Vencido -> DGI NO puede iniciar fiscalización (pero puede cobrar si ya determinó)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Diferencias Clave: Prescripción vs. Caducidad",
      contenido: "• PRESCRIPCIÓN: Extingue ACCIÓN (determinar/cobrar). Se INTERRUMPE (nuevo plazo) y SUSPENDE. Aplicable a determinar y cobrar.\n• CADUCIDAD: Límite PERENTORIO para INICIAR fiscalización. NO se interrumpe (solo suspende). Solo para INICIAR fiscalización. Si DGI ya inició antes de vencer -> caducidad no aplica.\n• PRÁCTICA: Si DGI notifica pliego cargos DENTRO de 4 años -> interrumpe prescripción Y vence caducidad (ya inició). Si notifica DESPUÉS de 4 años -> CADUCIDAD OPERA (no puede fiscalizar) Y prescripción puede estar viva si interrumpió antes."
    },
    {
      tipo: "parrafo",
      contenido: "2. Solvencia Fiscal (Ley 562 Arts. 83-86, Ley 822 Art. 94, Normas DGI):\nEl CERTIFICADO DE SOLVENCIA FISCAL acredita que el contribuyente NO tiene deudas tributarias firmes exigibles (impuestos, multas, intereses). Es REQUISITO OBLIGATORIO para:\n1. Contrataciones con el Estado (Ley 737 Art. 32).\n2. Inscripción/renovación Registro Mercantil.\n3. Licencias municipales, permisos ambientales.\n4. Trámites migratorios (residencia, naturalización).\n5. Operaciones bancarias (préstamos > C$ 500,000, apertura cuentas corporativas).\n6. Exportaciones/Importaciones (DUCA).\n7. Liquidación/disolución sociedades.\n\nVIGENCIA: 30 DÍAS desde emisión (Art. 85 Ley 562). Se emite por DGI (portal VET o ventanilla). Requisitos: Estar al día en declaraciones y pagos (IR, IVA, Retenciones, PMD, IMI). No tener deudas firmes en cobro coactivo.\n\nRESPONSABILIDAD: Funcionario que emita certificado falso -> Responsabilidad penal (Art. 86 Ley 562)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Certificado Solvencia Fiscal: Vigencia y Renovación",
      contenido: "• Vigencia: 30 DÍAS calendario desde emisión.\n• Renovación: Nueva solicitud (no se prorroga automáticamente).\n• Uso: Cada trámite requiere certificado VIGENTE al momento de presentar.\n• Consulta: Portal DGI (VET) permite verificar validez en tiempo real (código QR).\n• Excepción: Trámites urgentes (salida país) -> certificado express (24h) con tarifa adicional."
    },
    {
      tipo: "parrafo",
      contenido: "3. Acuerdos de Pago (Ley 562 Arts. 87-92, Reglamento DGI):\nCuando contribuyente NO puede pagar deuda tributaria firme al contado, puede solicitar ACUERDO DE PAGO:\n• ORDINARIO (Art. 88): Deuda ≤ C$ 500,000. Plazo máx. 12 meses. Cuotas mensuales iguales. Interés moratorio 1.5% mensual sobre saldos. Requiere: Solicitud escrita, reconocimiento deuda, garantía (aval, hipoteca, prenda) si > C$ 100,000. DGI resuelve 10 días.\n• ESPECIAL (Art. 89): Deuda > C$ 500,000 o situación económica difícil. Plazo máx. 36 meses. Cuotas crecientes/decrecientes según flujo caja. Requiere: Estudio económico-financiero, garantías reales (hipoteca, prenda), aval DGI. Aprobación Director General.\n• QUIETA/ESPERA (Art. 90): EXCEPCIONAL. Situación de fuerza mayor, calamidad pública, emergencia nacional. Quita = condonación parcial capital/intereses. Espera = diferimiento plazo sin intereses. Requiere: Decreto Presidencial / Resolución Ministerial. Aprobación Ministro Hacienda.\n• INCUMPLIMIENTO (Art. 91): Falta de pago 2 cuotas consecutivas -> RESCISIÓN AUTOMÁTICA -> Cobro coactivo inmediato (embargo, remate) + multa 10% saldo insoluto + interés moratorio.\n• GARANTÍAS: Aval bancario, Hipoteca (1er grado), Prenda (vehículos, maquinaria), Fidelidad (seguro caución). Valor ≥ 120% deuda."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Compensación de Saldos a Favor (Ley 562 Art. 93, Ley 822 Art. 94):",
      contenido: "El contribuyente con SALDO A FAVOR (IVA Crédito, Retenciones en exceso, Pagos a Cuenta en exceso) puede COMPENSAR con DEUDAS TRIBUTARIAS FIRMES (IR, IVA Débito, Multas, Intereses).\n• REQUISITOS:\n   1. Saldo a favor FIRME (reconocido por DGI - resolución expresa o silencio positivo devolución).\n   2. Deuda tributaria FIRME (resolución firme, liquidación oficial, sentencia TATA).\n   3. Mismo contribuyente (mismo NIT).\n   4. Solicitud escrita (Formulario Compensación DGI).\n• EFECTO: Extingue obligaciones por compensación (Art. 1560 C. Civil). DGI emite Resolución Compensación.\n• LÍMITE: No procede compensar deudas en cobro coactivo EJECUTADO (embargo trabado) salvo autorización juez.\n• PLAZO: Solicitud dentro de 4 años (prescripción saldo a favor)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Cálculo de Prescripción - Fiscalización Iniciada en Límite",
      enunciado: "Empresa 'Textiles Unidos S.A.' presentó declaración IR 2018 el 31-mar-2019. DGI notificó Pliego de Cargos el 28-mar-2023 (último día hábil antes de vencer 4 años). La empresa alega prescripción. Analice si la acción de determinar está prescrita y si la caducidad operó.",
      explicacion: "ANÁLISIS:\n1. PRESCRIPCIÓN ACCIÓN DETERMINAR (Art. 51):\n   - Declaración presentada 31-mar-2019.\n   - Plazo 4 años = 31-mar-2023.\n   - Pliego notificado 28-mar-2023 (DENTRO de plazo).\n   - INTERRUPCIÓN PREScripción (Art. 56): Notificación pliego cargos INTERRUMPE prescripción -> NUEVO PLAZO 4 años desde notificación (28-mar-2027).\n   -> ACCIÓN DETERMINAR VIVA.\n\n2. CADUCIDAD FISCALIZACIÓN (Art. 55):\n   - Plazo 4 años desde presentación = 31-mar-2023.\n   - Fiscalización INICIADA (pliego notificado) 28-mar-2023 (DENTRO de plazo).\n   -> CADUCIDAD NO OPERA (ya inició fiscalización).\n\nCONCLUSIÓN: DGI ACTUÓ A TIEMPO. Prescripción interrumpida, caducidad no opera. Fiscalización procede.\nNOTA: Si pliego notificado 01-abr-2023 (1 día después) -> CADUCIDAD OPERA (no puede fiscalizar) PERO prescripción podría estar viva si interrumpió antes (ej. requerimiento info 2022).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Presentación Declaración IR 2018", "debe": [], "haber": [], "saldo": "31-mar-2019" },
        { "cuenta": "Vencimiento Prescripción/Caducidad (4 años)", "debe": [], "haber": [], "saldo": "31-mar-2023" },
        { "cuenta": "Notificación Pliego Cargos", "debe": [], "haber": [], "saldo": "28-mar-2023 (DENTRO PLAZO)" },
        { "cuenta": "Resultado", "debe": [], "haber": [], "saldo": "Prescripción INTERRUMPIDA. Caducidad NO OPERA. Fiscalización PROCEDE." }
      ]
    },
    {
      titulo: "Caso 2: Solicitud y Obtención de Certificado de Solvencia Fiscal",
      enunciado: "Empresa 'Constructora del Pacífico S.A.' requiere Certificado de Solvencia Fiscal para licitación pública (Ley 737). Tiene: IR 2023 pagado, IVA 2023 al día, Retenciones al día, PMD pagado. Una retención IVA de enero 2024 por C$ 50,000 pendiente de enterar (vencimiento 15-feb). Solicita certificado 10-ene. ¿Procede? ¿Qué hacer?",
      explicacion: "ANÁLISIS:\n1. REQUISITO SOLVENCIA: Estar AL DÍA en TODAS las obligaciones (declaraciones Y pagos) al momento de solicitud.\n2. RETENCIÓN PENDIENTE: Retención IVA enero C$ 50,000 (vencimiento 15-feb). Al 10-ene AÚN NO VENCIDA (plazo 15 feb).\n3. CRITERIO DGI: 'Al día' = Sin deudas VENCIDAS Y EXIGIBLES. Retención no vencida -> NO es deuda exigible aún.\n3. PROCEDE: DGI DEBE EMITIR certificado (no hay deuda vencida).\n4. VIGENCIA: 30 días desde emisión (ej. 15-ene a 14-feb). Si licitación es 20-feb -> certificado VENCIDO -> debe renovar.\n5. ACCIÓN: Solicitar 10-ene. Recibir ~12-ene. Vigencia hasta ~13-feb. Si trámite después 13-feb -> RENOVAR (nueva solicitud).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Retención IVA Enero (Vencimiento 15-feb)", "debe": [], "haber": [], "saldo": "NO VENCIDA al 10-ene -> No deuda exigible" },
        { "cuenta": "Certificado Solvencia", "debe": [], "haber": [], "saldo": "PROCEDE (Sin deudas vencidas)" },
        { "cuenta": "Vigencia Certificado", "debe": [], "haber": [], "saldo": "30 días (ej. 12-ene a 11-feb)" },
        { "cuenta": "Acción si Trámite Posterior", "debe": [], "haber": [], "saldo": "RENOVAR Certificado (Nueva Solicitud)" }
      ]
    },
    {
      titulo: "Caso 3: Acuerdo de Pago Ordinario - Cuotas, Intereses y Garantías",
      enunciado: "Empresa 'Distribuidora Occidental S.A.' debe C$ 300,000 (IR C$ 150,000 + IVA C$ 100,000 + Multas C$ 50,000). Solicita Acuerdo de Pago Ordinario a 12 meses. Calcule cuota mensual, interés moratorio total, y determine garantía requerida.",
      explicacion: "ACUERDO ORDINARIO (Art. 88 Ley 562):\n• Deuda ≤ C$ 500,000 -> Ordinario (300k < 500k).\n• Plazo máx. 12 meses.\n• Cuotas MENSUALES IGUALES (capital + interés).\n• Interés Moratorio 1.5% MENSUAL sobre SALDOS INSOLUTOS.\n\nCÁLCULO (Sistema Francés - Cuota Fija):\nDeuda: C$ 300,000. Plazo: 12 meses. Tasa mensual: 1.5% = 0.015.\nCuota R = 300,000 × [0.015 / (1 - 1.015^(-12))] = 300,000 × 0.090258 = C$ 27,077.40/mes.\nTotal Pagado = 27,077.40 × 12 = C$ 324,928.80.\nInterés Total = 324,928.80 - 300,000 = C$ 24,928.80.\n\nGARANTÍA (Art. 88): Deuda > C$ 100,000 -> REQUERIDA.\nOpciones: Aval Bancario, Hipoteca 1er Grado, Prenda, Fidelidad.\nValor Garantía ≥ 120% Deuda = 300,000 × 1.20 = C$ 360,000.\n\nCUOTA MENSUAL: C$ 27,077.40. INTERÉS TOTAL: C$ 24,928.80. GARANTÍA: ≥ C$ 360,000 (Hipoteca/Aval/Prenda).",
      asiento: [
        { "cuenta": "21531 - IR Anual por Pagar (Parte Acuerdo)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "21541 - IVA Débito por Pagar (Parte Acuerdo)", "debe": 100000.00, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administración (Multas Parte Acuerdo)", "debe": 50000.00, "haber": 0 },
        { "cuenta": "21991 - Acuerdos de Pago por Pagar (CP)", "debe": 0, "haber": 300000.00 },
        { "cuenta": "21992 - Acuerdos de Pago por Pagar (LP)", "debe": 0, "haber": 0 }
      ],
      cuentasT: [
        { "cuenta": "Deuda Total", "debe": [], "haber": [], "saldo": "C$ 300,000.00" },
        { "cuenta": "Cuota Mensual (Sistema Francés)", "debe": [], "haber": [], "saldo": "C$ 27,077.40" },
        { "cuenta": "Total Pagado (12 cuotas)", "debe": [], "haber": [], "saldo": "C$ 324,928.80" },
        { "cuenta": "Interés Moratorio Total (1.5% mensual)", "debe": [], "haber": [], "saldo": "C$ 24,928.80" },
        { "cuenta": "Garantía Requerida (≥120%)", "debe": [], "haber": [], "saldo": "C$ 360,000.00 (Hipoteca/Aval/Prenda)" }
      ]
    },
    {
      titulo: "Caso 4: Compensación de Saldos - IVA Crédito vs. IR e IVA Débito",
      enunciado: "Empresa 'Exportadora Café S.A.' tiene saldos a favor DGI al 31-dic-202X: IVA Crédito Fiscal C$ 2,000,000 (resolución firme 15-ene). Deudas firmes al 31-ene: IR Anual C$ 800,000 (liquidación oficial 31-ene), IVA Débito C$ 500,000 (declaración IVA ene), Multa Firme C$ 200,000 (Resolución Sancionadora firme 10-ene). Solicita compensación total. Calcule saldos resultantes.",
      explicacion: "COMPENSACIÓN DE SALDOS (Ley 562 Art. 93, Art. 1560 C. Civil):\nREQUISITOS CUMPLIDOS:\n1. Saldo a favor FIRME: IVA Crédito C$ 2,000,000 (Resolución Firme 15-ene).\n2. Deudas FIRMES: IR 800k (Liq. Of.), IVA Débito 500k (Decl. IVA), Multa 200k (Res. Sanc. Firme).\n3. Mismo NIT. Solicitud Formulario Compensación DGI.\n\nCOMPENSACIÓN (Orden prioridad DGI: Impuestos > Multas):\n1. IVA Crédito 2,000,000 compensa:\n   - IR Anual 800,000 -> Saldo IVA Crédito = 1,200,000.\n   - IVA Débito 500,000 -> Saldo IVA Crédito = 700,000.\n   - Multa 200,000 -> Saldo IVA Crédito = 500,000.\n2. DEUDAS EXTINGUIDAS: IR 800k, IVA Débito 500k, Multa 200k = TOTAL 1,500,000.\n3. SALDO A FAVOR REMANENTE: IVA Crédito C$ 500,000 (queda a favor para compensaciones futuras o devolución).\n\nASIENTO COMPENSACIÓN:\nDébito 21531 IR Anual por Pagar 800,000\nDébito 21541 IVA Débito por Pagar 500,000\nDébito 61111 Gastos Admin (Multa) 200,000\nCrédito 11711 IVA Crédito Fiscal 1,500,000\n(Saldo IVA Crédito remanente 500,000 queda en 11711).",
      asiento: [
        { "cuenta": "21531 - IR Anual por Pagar", "debe": 800000.00, "haber": 0 },
        { "cuenta": "21541 - IVA Débito por Pagar", "debe": 500000.00, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administración (Multa)", "debe": 200000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (Compensación)", "debe": 0, "haber": 1500000.00 }
      ],
      cuentasT: [
        { "cuenta": "IVA Crédito Inicial", "debe": [], "haber": [], "saldo": "C$ 2,000,000.00" },
        { "cuenta": "Deudas Compensadas (IR + IVA Débito + Multa)", "debe": [], "haber": [], "saldo": "C$ 1,500,000.00" },
        { "cuenta": "Saldo IVA Crédito Remanente", "debe": [], "haber": [], "saldo": "C$ 500,000.00 (Queda a favor)" },
        { "cuenta": "Deudas Extinguidas", "debe": [], "haber": [], "saldo": "IR 800k + IVA Débito 500k + Multa 200k = 1.5M" }
      ]
    },
    {
      titulo: "Caso 5: Incumplimiento Acuerdo de Pago - Rescisión y Cobro Coactivo",
      enunciado: "Empresa firmó Acuerdo de Pago Especial a 24 meses por C$ 800,000 (cuota C$ 35,000/mes). Pagó 6 cuotas (C$ 210,000). Dejó de pagar cuotas 7 y 8 (meses 7 y 8). DGI notifica rescisión. Calcule saldo insoluto, multa por incumplimiento (10% saldo), interés moratorio (2 meses), y procedimiento cobro coactivo.",
      explicacion: "INCUMPLIMIENTO ACUERDO (Art. 91 Ley 562):\n• 2 CUOTAS CONSECUTIVAS IMPAGADAS -> RESCISIÓN AUTOMÁTICA.\n• SALDO INSOLUTO = Deuda Original - Pagos = 800,000 - 210,000 = C$ 590,000.\n• MULTA INCUMPLIMIENTO (Art. 91): 10% SALDO INSOLUTO = 590,000 × 10% = C$ 59,000.\n• INTERÉS MORATORIO (2 meses × 1.5% sobre saldo): 590,000 × 1.5% × 2 = C$ 17,700.\n• TOTAL ADEUDADO TRAS RESCISIÓN = 590,000 (saldo) + 59,000 (multa) + 17,700 (interés) = C$ 666,700.\n\nPROCEDIMIENTO COBRO COACTIVO (Art. 94-98 Ley 562):\n1. Notificación Rescisión + Liquidación Total (Saldo + Multa + Interés).\n2. Requerimiento Pago 5 DÍAS HÁBILES.\n3. Si no paga -> EMBARGO PREVENTIVO (Cuentas bancarias, vehículos, inmuebles, créditos).\n4. REMATE JUDICIAL (Juzgado Civil) si no paga en 10 días post-embargo.\n5. PRODUCTO REMATE -> Pago: 1. Gastos remate, 2. Créditos Laborales, 3. Créditos Fiscales (Impuestos + Multas + Intereses), 4. Créditos Garantizados, 5. Créditos Comunes.\n6. EXCEDENTE -> Al contribuyente.\n\nRESPONSABILIDAD SOLIDARIA (Art. 69): Gerente/Contador responden solidariamente si dolo/culpa.",
      asiento: [
        { "cuenta": "21991 - Acuerdos de Pago por Pagar (Saldo Insoluto Rescindido)", "debe": 590000.00, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administración (Multa 10% Incumplimiento No Deducible Art. 43 LCT)", "debe": 59000.00, "haber": 0 },
        { "cuenta": "61311 - Intereses Bancarios y Pérdida Cambiaria (Interés Moratorio No Deducible)", "debe": 17700.00, "haber": 0 },
        { "cuenta": "21551 - Deuda Tributaria Exigible por Rescisión de Acuerdo (DGI)", "debe": 0, "haber": 666700.00 }
      ],
      cuentasT: [
        { "cuenta": "Saldo Insoluto (800k - 210k)", "debe": [], "haber": [], "saldo": "C$ 590,000.00" },
        { "cuenta": "Multa Incumplimiento (10%)", "debe": ["59,000.00"], "haber": [], "saldo": "Deudor: C$ 59,000.00" },
        { "cuenta": "Interés Moratorio (2 meses × 1.5%)", "debe": ["17,700.00"], "haber": [], "saldo": "Deudor: C$ 17,700.00" },
        { "cuenta": "TOTAL ADEUDADO TRAS RESCISIÓN", "debe": [], "haber": [], "saldo": "C$ 666,700.00" },
        { "cuenta": "Procedimiento Cobro Coactivo", "debe": [], "haber": [], "saldo": "Embargo -> Remate -> Pago Prioridad (Laboral, Fiscal, Garantizado, Común)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-dt-u4-q1",
      pregunta: "¿Cuál es el plazo de prescripción para la ACCIÓN DE DETERMINAR (fiscalizar) si el contribuyente presentó su declaración?",
      opciones: [
        "2 años",
        "4 años desde la presentación de la declaración",
        "6 años desde el vencimiento",
        "No prescribe"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 51 Ley 562: Prescripción acción determinar = 4 años desde presentación declaración. Si no declaró = 6 años desde vencimiento plazo."
    },
    {
      id: "car-dt-u4-q2",
      pregunta: "¿Qué diferencia hay entre PRESCRIPCIÓN y CADUCIDAD en materia tributaria?",
      opciones: [
        "Son lo mismo",
        "Prescripción extingue acción (se interrumpe/suspende); Caducidad es límite perentorio para INICIAR fiscalización (no se interrumpe)",
        "Caducidad es para cobrar; Prescripción para fiscalizar",
        "No hay diferencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "Prescripción: Extingue ACCIÓN (determinar/cobrar). Se INTERRUMPE y SUSPENDE. Caducidad: Límite PERENTORIO para INICIAR fiscalización. NO se interrumpe (solo suspende). Solo para INICIAR fiscalización."
    },
    {
      id: "car-dt-u4-q3",
      pregunta: "¿Cuál es la vigencia del Certificado de Solvencia Fiscal según Ley 562 Art. 85?",
      opciones: [
        "15 días",
        "30 días calendario",
        "60 días",
        "90 días"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 85 Ley 562: Certificado Solvencia Fiscal tiene VIGENCIA DE 30 DÍAS CALENDARIO desde emisión."
    },
    {
      id: "car-dt-u4-q4",
      pregunta: "En un Acuerdo de Pago ORDINARIO (Ley 562 Art. 88), ¿cuál es el monto máximo de deuda y plazo?",
      opciones: [
        "Deuda ≤ C$ 1,000,000, Plazo 24 meses",
        "Deuda ≤ C$ 500,000, Plazo 12 meses",
        "Deuda ≤ C$ 200,000, Plazo 6 meses",
        "Sin límite"
      ],
      respuestaCorrecta: 1,
      explicacion: "Acuerdo Ordinario (Art. 88): Deuda ≤ C$ 500,000, Plazo máx. 12 meses, cuotas mensuales iguales, interés 1.5% mensual. Garantía si > C$ 100,000."
    },
    {
      id: "car-dt-u4-q5",
      pregunta: "¿Qué ocurre si el contribuyente incumple 2 cuotas CONSECUTIVAS en un Acuerdo de Pago?",
      opciones: [
        "Se le da una prórroga de 30 días",
        "RESCISIÓN AUTOMÁTICA del acuerdo -> Cobro coactivo inmediato + multa 10% saldo + interés",
        "Solo se le cobra interés moratorio",
        "Se renegocia el acuerdo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 91 Ley 562: 2 CUOTAS CONSECUTIVAS IMPAGADAS -> RESCISIÓN AUTOMÁTICA -> Cobro coactivo inmediato + Multa 10% saldo insoluto + Interés moratorio."
    },
    {
      id: "car-dt-u4-q6",
      pregunta: "¿Qué requisitos se necesitan para COMPENSAR saldos a favor con deudas tributarias?",
      opciones: [
        "Solo tener saldo a favor",
        "Saldo a favor FIRME + Deuda FIRME + Mismo NIT + Solicitud escrita",
        "Solo que la DGI autorice",
        "Solo que la deuda sea de IVA"
      ],
      respuestaCorrecta: 1,
      explicacion: "Compensación (Art. 93 Ley 562): 1) Saldo a favor FIRME (resolución firme/silencio positivo), 2) Deuda FIRME (resolución firme/liquidación/sentencia), 3) Mismo NIT, 4) Solicitud escrita Formulario DGI."
    },
    {
      id: "car-dt-u4-q6",
      pregunta: "¿Cuál es la multa por INCUMPLIMIENTO de Acuerdo de Pago (2 cuotas consecutivas impagadas)?",
      opciones: [
        "5% del saldo insoluto",
        "10% del saldo insoluto",
        "20% del saldo insoluto",
        "No hay multa, solo interés"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 91 Ley 562: Multa por incumplimiento = 10% del SALDO INSOLUTO al momento de rescisión."
    },
    {
      id: "car-dt-u4-q7",
      pregunta: "¿Cuál es la vigencia del Certificado de Solvencia Fiscal?",
      opciones: [
        "15 días",
        "30 días calendario",
        "60 días",
        "Indefinida mientras no cambie situación"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 85 Ley 562: Certificado Solvencia Fiscal tiene VIGENCIA DE 30 DÍAS CALENDARIO desde emisión."
    },
    {
      id: "car-dt-u4-q7",
      pregunta: "En un Acuerdo de Pago ESPECIAL (Ley 562 Art. 89), ¿cuál es el plazo máximo?",
      opciones: [
        "12 meses",
        "24 meses",
        "36 meses",
        "60 meses"
      ],
      respuestaCorrecta: 2,
      explicacion: "Acuerdo Especial (Art. 89): Deuda > C$ 500,000 o situación difícil. Plazo MÁX. 36 MESES. Cuotas crecientes/decrecientes. Garantías reales obligatorias. Aprobación Director General."
    },
    {
      id: "car-dt-u4-q8",
      pregunta: "¿Qué ocurre si el contribuyente NO paga 2 cuotas CONSECUTIVAS de un Acuerdo de Pago?",
      opciones: [
        "Se le da 30 días de gracia",
        "RESCISIÓN AUTOMÁTICA -> Cobro coactivo inmediato + Multa 10% saldo + Interés moratorio",
        "Se le envía una carta de advertencia",
        "Se congela la cuenta bancaria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 91 Ley 562: 2 CUOTAS CONSECUTIVAS IMPAGADAS -> RESCISIÓN AUTOMÁTICA -> Cobro coactivo inmediato + Multa 10% saldo insoluto + Interés moratorio."
    },
    {
      id: "car-dt-u4-q9",
      pregunta: "¿Qué requisitos se necesitan para COMPENSAR saldos a favor con deudas tributarias?",
      opciones: [
        "Solo tener saldo a favor",
        "Saldo a favor FIRME + Deuda FIRME + Mismo NIT + Solicitud escrita",
        "Solo que la DGI autorice",
        "Solo que la deuda sea de IVA"
      ],
      respuestaCorrecta: 1,
      explicacion: "Compensación (Art. 93 Ley 562): 1) Saldo a favor FIRME (resolución firme/silencio positivo devolución), 2) Deuda FIRME (resolución firme/liquidación/sentencia), 3) Mismo NIT, 4) Solicitud escrita Formulario DGI."
    },
    {
      id: "car-dt-u4-q10",
      pregunta: "¿Cuál es la diferencia entre Acuerdo de Pago ORDINARIO y ESPECIAL?",
      opciones: [
        "Ninguna, son iguales",
        "Ordinario: ≤C$ 500k, 12 meses. Especial: >C$ 500k o situación difícil, 36 meses, garantías reales, aprobación Director General",
        "Ordinario es para personas naturales; Especial para jurídicas",
        "Especial no tiene interés"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ordinario (Art. 88): ≤C$ 500k, 12 meses, cuotas iguales, interés 1.5%, garantía si >C$ 100k. Especial (Art. 89): >C$ 500k o situación difícil, 36 meses, cuotas variables, garantías reales obligatorias, aprobación Director General."
    },
    {
      id: "car-dt-u4-q11",
      pregunta: "¿Qué garantía se requiere en Acuerdo de Pago Ordinario si la deuda supera C$ 100,000?",
      opciones: [
        "Ninguna",
        "Aval bancario, hipoteca, prenda o fidelidad (valor ≥ 120% deuda)",
        "Solo firma del contribuyente",
        "Solo cheque posfechado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 88: Deuda > C$ 100,000 -> Garantía OBLIGATORIA (Aval bancario, Hipoteca 1er grado, Prenda, Fidelidad). Valor ≥ 120% deuda."
    },
    {
      id: "car-dt-u4-q12",
      pregunta: "¿Cuántas cuotas consecutivas impagadas causan RESCISIÓN AUTOMÁTICA de un Acuerdo de Pago?",
      opciones: [
        "1 cuota",
        "2 cuotas consecutivas",
        "3 cuotas",
        "5 cuotas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Art. 91 Ley 562: 2 CUOTAS CONSECUTIVAS IMPAGADAS -> RESCISIÓN AUTOMÁTICA -> Cobro coactivo inmediato + Multa 10% saldo insoluto + Interés moratorio."
    }
  ]
};