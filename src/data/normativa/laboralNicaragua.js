// src/data/normativa/laboralNicaragua.js
// Código del Trabajo de Nicaragua (Ley 185) y Régimen de Seguridad Social (INSS / INATEC)

export const laboralNicaragua = {
  "CT-ART45": {
    id: "CT-ART45",
    titulo: "Art. 45 CT: Indemnización por Antigüedad",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título II, Capítulo V",
    resumen: "Regula la indemnización por término de contrato por decisión del empleador: un mes de salario por cada uno de los primeros 3 años; 20 días por los años subsiguientes, con un techo máximo de 5 meses.",
    texto: "Cuando el contrato sea por tiempo indeterminado y el empleador decida rescindirlo unilateralmente, deberá pagar al trabajador una indemnización equivalente a:\n• 1 mes de salario por cada uno de los primeros 3 años de servicio.\n• 20 días de salario por cada año a partir del cuarto año.\nEn ningún caso la indemnización será menor a un mes ni mayor a cinco meses de salario. Las fracciones de año se liquidarán proporcionalmente.",
    aplicacionNica: "Base para el cálculo del pasivo laboral contingente. Toda empresa en Nicaragua debe provisionar mensualmente el 8.33% del salario ordinario para respaldar esta contingencia contable."
  },
  "CT-ART76": {
    id: "CT-ART76",
    titulo: "Art. 76 CT: Vacaciones Remuneradas",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título III, Capítulo II",
    resumen: "Derecho a 15 días continuos de descanso remunerado por cada seis meses de labor ininterrumpida (equivalente a 30 días anuales o 2.5 días acumulados por mes trabajado).",
    texto: "Todo trabajador tiene derecho a quince días de descanso remunerado por cada seis meses de trabajo continuo al servicio de un mismo empleador. Las vacaciones no son compensables en dinero, salvo a la terminación de la relación laboral.",
    aplicacionNica: "Contablemente genera una provisión mensual del 8.33% (30 días / 360 días) en la cuenta de Gastos de Personal contra Provisión de Vacaciones por Pagar."
  },
  "CT-ART93": {
    id: "CT-ART93",
    titulo: "Art. 93-98 CT: Décimo Tercer Mes (Aguinaldo)",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título III, Capítulo V",
    resumen: "Pago adicional de un mes de salario ordinario devengado entre el 1 de diciembre y el 30 de noviembre, a pagarse en los primeros diez días de diciembre.",
    texto: "Todo trabajador tiene derecho a que su empleador le pague un mes de salario adicional después de un año de trabajo continuo, o la parte proporcional que corresponda. Debe pagarse dentro de los primeros diez días del mes de diciembre. Es inembargable, exento de INSS y exento del IR laboral.",
    aplicacionNica: "Provisión mensual del 8.33%. Por mandato legal estricto, el aguinaldo no sufre ninguna deducción de INSS ni de IR, protegiendo el poder adquisitivo decembrino."
  },
  "CT-ART58": {
    id: "CT-ART58",
    titulo: "Art. 58-62 CT: Jornadas de Trabajo y Horas Extras",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título III, Capítulo I",
    resumen: "Jornada ordinaria diurna (8 hrs/día, 48 hrs/semana), mixta (7.5 hrs/día, 42 hrs/semana) y nocturna (7 hrs/día, 42 hrs/semana). El trabajo extraordinario se paga con un 100% de recargo.",
    texto: "El trabajo efectivo fuera de la jornada ordinaria constituye horas extraordinarias y se remunerará con un cien por ciento (100%) más del valor de la hora ordinaria.",
    aplicacionNica: "Fórmula de cálculo: Salario Mensual / 30 días / 8 horas = Valor Hora Ordinaria. Hora Extraordinaria = Valor Hora Ordinaria × 2. Está afecta a INSS e IR."
  },
  "INSS-LABORAL": {
    id: "INSS-LABORAL",
    titulo: "INSS Laboral (7.0% deducción al trabajador)",
    categoria: "Seguridad Social de Nicaragua (INSS)",
    referencia: "Ley de Seguridad Social (Decreto 974 y Decreto Ejecutivo 06-2019)",
    resumen: "Aporte del 7.0% deducido obligatoriamente de la nómina total devengada del trabajador (sin techo salarial).",
    texto: "La cuota del seguro de Invalidez, Vejez, Muerte y Riesgos Profesionales correspondiente a los trabajadores asegurados es del 7.0% sobre la totalidad de sus remuneraciones ordinarias y extraordinarias.",
    aplicacionNica: "Se deduce quincenal o mensualmente y se declara en la planilla digital VAF del INSS. El monto deducido es gasto no gravable para el cálculo del IR de Rentas del Trabajo (Art. 23 LCT)."
  },
  "INSS-PATRONAL": {
    id: "INSS-PATRONAL",
    titulo: "INSS Patronal (21.5% o 22.5% según número de trabajadores)",
    categoria: "Seguridad Social de Nicaragua (INSS)",
    referencia: "Decreto Ejecutivo No. 06-2019 de Reformas al Reglamento General del INSS",
    resumen: "Aporte patronal mensual según tamaño de la nómina:\n• Menos de 50 trabajadores: 21.5%\n• 50 o más trabajadores: 22.5%",
    texto: "La aportación patronal para el régimen integral de seguridad social se calcula sobre el total devengado de la planilla mensual de la empresa:\n• Empleadores con menos de 50 trabajadores: 21.5%\n• Empleadores con 50 o más trabajadores: 22.5%.",
    aplicacionNica: "Es un gasto de operación deducible del IR para la empresa (Art. 39 LCT) y se cancela a más tardar el día 18 del mes siguiente ante el INSS."
  },
  "INATEC-APORTE": {
    id: "INATEC-APORTE",
    titulo: "Aporte Patronal INATEC (2.0%)",
    categoria: "Instituto Nacional Tecnológico (INATEC)",
    referencia: "Decreto No. 40-94 y Ley Orgánica del INATEC",
    resumen: "Contribución patronal obligatoria del 2.0% sobre el monto total de los sueldos y salarios devengados en el mes.",
    texto: "Los empleadores del sector público y privado aportarán mensualmente al Instituto Nacional Tecnológico (INATEC) un equivalente al 2% sobre el monto total de las remuneraciones devengadas por sus trabajadores.",
    aplicacionNica: "Se declara de forma simultánea en la factura única del INSS/INATEC. Es deducible para fines del IR corporativo anual."
  },
  "SALARIO-MINIMO-NI": {
    id: "SALARIO-MINIMO-NI",
    titulo: "Salario Mínimo Nacional (Ley 625 y Acuerdo Ministerial 02-2026 MITRAB)",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley No. 625 (Ley de Salario Mínimo) / Acuerdo Ministerial No. 02-2026 MITRAB (La Gaceta No. 43)",
    resumen: "Establece los salarios mínimos legales para 10 sectores económicos de Nicaragua vigentes del 1 de marzo de 2026 al 28 de febrero de 2027 (con ajuste general del 4.0% y 6.7% en Zona Franca).",
    texto: "El salario mínimo es la retribución ordinaria mínima que satisface las necesidades vitales del trabajador y su familia. Conforme al Acuerdo Ministerial No. 02-2026 emitido por el Ministerio del Trabajo (MITRAB), la Comisión Nacional de Salario Mínimo (CNSM) aprobó un incremento del 4.0% para 9 sectores económicos a partir del 1 de marzo de 2026 y un 6.7% para la industria de Zona Franca vigente desde el 1 de enero de 2026. Ningún empleador puede pactar remuneraciones por debajo de estas tarifas oficiales para una jornada ordinaria de 8 horas diarias o 48 horas semanales.",
    aplicacionNica: "Piso legal ineludible para la fijación de sueldos en contratos de trabajo individuales o colectivos, base para el cálculo de cotizaciones del INSS, inembargabilidad del salario y determinación de horas extras y descansos obligatorios."
  },

  // =========================================================================
  // CÓDIGO DEL TRABAJO (LEY 185) - ENTRADAS GENERALES Y ARTÍCULOS
  // =========================================================================
  "CODIGO-TRABAJO": {
    id: "CODIGO-TRABAJO",
    titulo: "Código del Trabajo de Nicaragua (Ley 185) - Marco General",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley No. 185, Código del Trabajo de la República de Nicaragua",
    resumen: "Norma laboral principal de Nicaragua. Regula los contratos de trabajo, jornadas, descansos, vacaciones, aguinaldo, indemnizaciones, salario mínimo, sindicalización y conflictos laborales, con supervisión del MITRAB.",
    texto: "El Código del Trabajo (Ley 185) rige las relaciones individuales y colectivas de trabajo en Nicaragua. Establece: contratos individuales y colectivos, jornada ordinaria (diurna 8h/48s, mixta 7.5h/42s, nocturna 7h/42s), horas extraordinarias (recargo 100%), descanso semanal, vacaciones (15 días por semestre), aguinaldo (décimo tercer mes), indemnización por antigüedad (Art. 45) y salario mínimo por sector (Ley 625).",
    aplicacionNica: "Todo empleador en Nicaragua debe registrar contratos ante el MITRAB, pagar aguinaldo y vacaciones, y provisionar el pasivo laboral (indemnización) mensualmente (8.33% del salario ordinario)."
  },
  "CT-ART44": {
    id: "CT-ART44",
    titulo: "Art. 44 CT: Descanso Semanal Remunerado",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título III, Capítulo I",
    resumen: "Derecho de todo trabajador a un descanso semanal remunerado de al menos veinticuatro horas continuas, preferiblemente los domingos, sin reducción del salario.",
    texto: "Todo trabajador tiene derecho a un descanso semanal de por lo menos veinticuatro (24) horas continuas, remunerado, que se concederá preferentemente los domingos. Si se labora en el día de descanso, se paga con el recargo correspondiente por trabajo extraordinario o en día de descanso.",
    aplicacionNica: "Genera provisiones contables de costo de personal cuando el descanso cae en día laborable y debe compensarse."
  },
  "CT-ART48": {
    id: "CT-ART48",
    titulo: "Art. 48 CT: Remuneración en Días de Descanso y Feriados",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título III, Capítulo I",
    resumen: "Regula la remuneración del trabajo efectuado en días de descanso semanal o días de descanso obligatorio (feriados), con recargos por trabajo en día no laborable.",
    texto: "El trabajo realizado en días de descanso semanal remunerado o en días de descanso obligatorio se remunera con el salario ordinario correspondiente más el recargo por trabajo extraordinario o por día de descanso, según corresponda, sin perjuicio del descanso compensatorio.",
    aplicacionNica: "Impacta el cálculo de planilla y horas extras en feriados nacionales de Nicaragua (1 de enero, 1 de mayo, etc.)."
  },
  "CT-ART63": {
    id: "CT-ART63",
    titulo: "Art. 63 CT: Suspensión del Contrato de Trabajo",
    categoria: "Código del Trabajo (Ley 185)",
    referencia: "Ley 185, Título II, Capítulo II",
    resumen: "Regula las causas de suspensión del contrato de trabajo (fuerza mayor, falta de materia prima, cierre temporal) y los efectos sobre el salario y las prestaciones durante el período de suspensión.",
    texto: "El contrato de trabajo se suspende por causas como fuerza mayor, falta de materia prima o combustible, cierre temporal del establecimiento por orden de autoridad competente, o incapacidad temporal del trabajador. Durante la suspensión no se devenga salario salvo lo pactado o dispuesto por la autoridad.",
    aplicacionNica: "Relevante para el cálculo del pasivo laboral y la continuidad de cotizaciones al INSS durante suspensiones temporales."
  },
  "INSS-APORTES": {
    id: "INSS-APORTES",
    titulo: "Aportes al INSS (Seguridad Social de Nicaragua) - Marco General",
    categoria: "Seguridad Social de Nicaragua (INSS)",
    referencia: "Ley de Seguridad Social / Decreto Ejecutivo No. 06-2019",
    resumen: "Sistema de aportes obligatorios al Instituto Nicaragüense de Seguridad Social (INSS): cuota obrera del 7.0% y cuota patronal del 21.5% o 22.5% según tamaño de la nómina, sobre el total devengado.",
    texto: "Los aportes al INSS financian el seguro de Invalidez, Vejez, Muerte y Riesgos Profesionales. El trabajador aporta el 7.0% deducido de su nómina y el empleador aporta el 21.5% (menos de 50 trabajadores) o 22.5% (50 o más trabajadores), sobre el monto total devengado mensual.",
    aplicacionNica: "Se declara en la planilla digital VAF del INSS y se cancela a más tardar el día 18 del mes siguiente. La cuota obrera es gasto no gravable para el IR de rentas del trabajo (Art. 23 LCT)."
  }
};
