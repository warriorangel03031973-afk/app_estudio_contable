// src/data/materias/carrera/finanzas/unidad2.js
// Nivel Carrera - Finanzas Corporativas: Evaluación de Proyectos de Inversión y Costo de Capital (Nicaragua, Ley 822)

export const unidad2 = {
  id: "carr-fin-u2",
  numero: 2,
  titulo: "Evaluación de Proyectos de Inversión (VAN, TIR) y Costo de Capital (WACC)",
  subtitulo: "Valor del dinero en el tiempo, flujos de caja relevantes, escudo fiscal de depreciación, criterios VAN/TIR/PRI y cálculo del CPPC (WACC)",
  tiempoLectura: "35 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Valor del Dinero en el Tiempo (VDT): concepto y variables:\nEl Valor del Dinero en el Tiempo (VDT) establece que una cantidad de dinero disponible hoy vale más que la misma cantidad disponible en una fecha futura, porque el dinero puede invertirse y generar rendimiento, y porque la inflación erosiona el poder adquisitivo. En Nicaragua se expresa tanto en Córdobas (C$) como en Dólares (US$), según la moneda del flujo y el contrato aplicable. Las cuatro variables fundamentales son: Valor Presente (VP o PV), Valor Futuro (VF o FV), la tasa de interés o descuento (i o r) y el número de períodos (n). El cálculo siempre debe hacerse con flujos en la misma moneda (todos en C$ o todos en US$), nunca mezclando monedas sin convertir al tipo de cambio del día de la operación."
    },
    {
      tipo: "parrafo",
      texto: "2. Valor Presente y Valor Futuro:\nValor Futuro (capitalización compuesta): VF = VP × (1 + i)^n. Valor Presente (descuento): VP = VF / (1 + i)^n. Ejemplo en C$: si invertís C$ 100,000.00 a una tasa anual del 8% durante 3 años, el VF es C$ 100,000 × (1.08)^3 ≈ C$ 125,971.20. Recíprocamente, el VP hoy de C$ 125,971.20 a recibir dentro de 3 años al 8% es C$ 100,000. La elección de la tasa (i) es la decisión más crítica: debe reflejar el coste de oportunidad del capital y el riesgo del proyecto, no el tipo de interés nominal del banco de forma mecánica."
    },
    {
      tipo: "parrafo",
      texto: "3. Anualidades y tasas nominales vs. efectivas:\nAnualidad: serie de flujos iguales y espaciados en el tiempo. Anualidad ordinaria (flujos al final de cada período): VP_A = PMT × [1 - (1 + i)^-n] / i; VF_A = PMT × [(1 + i)^n - 1] / i. Anualidad vencida o debida (flujos al inicio): se multiplica el resultado por (1 + i). Se aplica a pagos de alquileres, cuotas de préstamos y flujos operativos recurrentes del proyecto. Tasa nominal vs. tasa efectiva: la tasa nominal es la tasa pactada sin considerar la capitalización intraanual; la tasa efectiva anual (TEA) sí considera los periodos de capitalización: TEA = (1 + i_nom/m)^m - 1, donde m es el número de capitalizaciones por año. Ejemplo: una tasa nominal del 12% capitalizada mensualmente (m = 12) da una TEA de (1 + 0.12/12)^12 - 1 ≈ 12.68%. Para evaluar proyectos en Nicaragua, descuenta siempre con la tasa efectiva equivalente al periodo de los flujos (mensual, trimestral o anual)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco fiscal: Ley 822 e IR del 30%",
      texto: "• Ley No. 822, Ley de Concertación Tributaria: el Impuesto sobre la Renta (IR) para personas jurídicas en Nicaragua es del 30% sobre la renta neta imponible. Este 30% es la tasa (T) que se usa en el escudo fiscal de la depreciación y en el componente de deuda del WACC: Kd × (1 - 0.30).\n• Solo son deducibles los gastos e intereses necesarios para generar renta gravada; los costos hundidos, los intereses no relacionados con la actividad productiva y las distribuciones de utilidades no reducen la base imponible.\n• Toda proyección de flujos de caja debe hacerse en la moneda funcional de la entidad (C$ o US$) y con el tipo de cambio vigente del Banco Central de Nicaragua (BCN) para conversiones.",
      citas: ["LCT", "LCT-IR", "BCN-TC"]
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla de los flujos relevantes",
      texto: "Incluye únicamente flujos de caja incrementales que cambien si se acepta el proyecto: inversión inicial, flujos operativos después de impuestos y flujo terminal. Excluye costos hundidos (ya incurridos, no recuperables) e intereses financieros (el costo de la deuda ya se refleja en la tasa de descuento/WACC; contabilizarlos dos veces sesgaría la decisión). No incluyas asignaciones arbitrarias de gastos corporativos que no cambian con el proyecto.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "4. Construcción de Flujos de Caja Relevantes — Inversión inicial (t = 0):\nIncluye el gasto de capital (CAPEX) —compra de maquinaria, equipo, software, obras civiles e instalaciones— más el capital de trabajo neto inicial (CInN), definido como el incremento en cuentas por cobrar e inventarios menos el incremento en cuentas por pagar operativas que el proyecto requiere para arrancar. Ejemplo en US$: CAPEX de US$ 200,000.00 más CInN inicial de US$ 30,000.00 dan una inversión inicial total de US$ 230,000.00 (salida de caja en t = 0). El CInN se recupera al final de la vida del proyecto."
    },
    {
      tipo: "parrafo",
      texto: "5. Flujos operativos incrementales después de impuestos (t = 1 a n):\nSolo se consideran los incrementos de ingresos y costos/gastos en efectivo que genera el proyecto versus la situación sin proyecto. El ingreso incremental menos los costos operativos en efectivo da la utilidad operativa antes de impuestos; se le resta el IR del 30% para obtener la Utilidad Neta (UN) del proyecto. Flujo Operativo (FNOI) = Utilidad Neta + Depreciación del período. La depreciación es un gasto no monetario que reduce la base imponible, generando el escudo fiscal de la depreciación: Escudo Fiscal = Depreciación × Tasa de IR (30%). Ejemplo en C$: depreciación anual de C$ 40,000.00 genera un ahorro de impuesto de C$ 40,000 × 0.30 = C$ 12,000.00, que se suma al flujo de caja disponible. Cuanto mayor la depreciación (dentro de lo permitido por la DGI), mayor el escudo fiscal y mayor el FNOI."
    },
    {
      tipo: "parrafo",
      texto: "6. Flujo terminal (último período, t = n):\nIncluye el flujo operativo del año final más el valor de rescate neto de impuestos y la recuperación del capital de trabajo neto. Valor de rescate neto de impuestos = Precio de venta del activo - Valor contable residual; si hay ganancia (precio de venta mayor que el valor contable), se paga el 30% de IR sobre la ganancia y se resta del precio de venta; si hay pérdida, se genera un ahorro fiscal que se suma. Recuperación del CInN: se suma al flujo terminal el capital de trabajo que se libera (cobro de clientes, venta de inventarios, pago a proveedores operativos). Ejemplo: rescate de equipo por US$ 40,000.00 con valor contable de US$ 10,000.00 genera ganancia de US$ 30,000.00 e impuesto de US$ 9,000.00 (30%), por lo que el rescate neto de impuestos es US$ 31,000.00, más la recuperación del CInN inicial."
    },
    {
      tipo: "parrafo",
      texto: "7. Criterios de Evaluación Financiera — a) Valor Actual Neto (VAN o VPN):\nDescuenta todos los flujos de caja relevantes del proyecto (inversión inicial como flujo negativo en t = 0, flujos operativos y flujo terminal) a la tasa de descuento igual al WACC, y los suma. VAN = Σ (FCC_t / (1 + WACC)^t) para t = 0 a n. Regla de decisión: aceptar el proyecto si VAN > 0 (crea valor para los accionistas), rechazar si VAN < 0 e indiferente si VAN = 0. Entre proyectos independientes se aceptan todos los que tengan VAN positivo; entre mutuamente excluyentes se elige el de VAN más alto. Ejemplo en C$: un proyecto con inversión inicial de C$ 500,000.00 y flujos anuales de C$ 150,000.00 durante 5 años al WACC del 12% tiene un VAN positivo aproximado de C$ 39,920.00, por lo que es aceptable."
    },
    {
      tipo: "parrafo",
      texto: "8. Criterios de Evaluación Financiera — b) Tasa Interna de Retorno (TIR):\nEs la tasa de descuento (r) que hace que el VAN del proyecto sea exactamente igual a cero (VAN = 0), es decir, la rentabilidad intrínseca del proyecto expresada como porcentaje anual. Regla de decisión: aceptar si TIR > WACC (el proyecto rinde más de lo que cuesta el capital), rechazar si TIR < WACC. Limitaciones importantes: (1) puede existir TIR múltiple o ninguna TIR real cuando los flujos de caja cambian de signo más de una vez (flujos no convencionales); en esos casos se prefiere el VAN o la TIR modificada (MIRR); (2) para proyectos mutuamente excluyentes de distinto tamaño o vida diferente, la TIR puede generar un ranking inconsistente con el VAN, y debe primar el criterio del VAN; (3) la TIR asume tácitamente la reinversión de flujos intermedios a la propia TIR, lo cual puede ser poco realista."
    },
    {
      tipo: "parrafo",
      texto: "9. Criterios de Evaluación Financiera — c) Período de Recuperación de la Inversión (PRI):\nMide cuánto tiempo tarda el proyecto en recuperar la inversión inicial a partir de sus flujos de caja acumulados. PRI simple ignora el valor del tiempo del dinero: PRI = Inversión Inicial / Flujo Operativo Anual promedio (o se suma año a año hasta alcanzar cero acumulado). PRI descontado descuenta los flujos al WACC antes de acumular, por lo que siempre es igual o mayor que el PRI simple y es técnicamente preferible. Regla de decisión: aceptar si el PRI es menor al período máximo establecido por la dirección (corteje de liquidez/riesgo). El PRI no mide rentabilidad total ni considera flujos después del corte, por lo que nunca debe usarse como único criterio; se usa como complemento de liquidez y riesgo del VAN y la TIR."
    },
    {
      tipo: "parrafo",
      texto: "10. Criterios de Evaluación Financiera — d) Índice de Rentabilidad o Relación Beneficio-Costo (IR o B-C):\nMide el valor creado por unidad de moneda invertida. IR = VAN de los flujos futuros (sin contar la inversión inicial en t = 0) / Inversión Inicial, o equivalentemente IR = (VP de flujos de caja positivos futuros) / (VP de flujos de caja negativos/inversión). Regla de decisión: aceptar si IR > 1 (el proyecto devuelve más de un córdoba o dólar por cada uno invertido), rechazar si IR < 1, indiferente si IR = 1. Un IR de 1.20 significa que por cada C$ 1.00 invertido se generan C$ 1.20 de valor presente. Como el VAN, el IR es consistente para proyectos mutuamente excluyentes solo cuando se comparan escalas similares; de lo contrario se complementa con el VAN absoluto."
    },
    {
      tipo: "parrafo",
      texto: "11. Costo Promedio Ponderado de Capital (WACC / CPPC):\nEs la tasa de retorno mínima que la empresa debe ofrecer a sus proveedores de capital (accionistas y acreedores) ponderada por la estructura de capital, y se usa como tasa de descuento en el VAN. Fórmula: WACC = (Ke × E/V) + (Kd × (1 - T) × D/V), donde: Ke = costo del capital propio (rentabilidad exigida por los accionistas), E = valor de mercado del capital propio, D = valor de mercado de la deuda, V = E + D (valor total de la firma), y T = tasa del Impuesto sobre la Renta. En Nicaragua, T = 0.30 (30%, Ley 822), por lo que el componente de deuda se calcula como Kd × (1 - 0.30) = Kd × 0.70: este 30% es el escudo fiscal de los intereses, porque los intereses de la deuda son gasto deducible del IR (Art. 39 de la Ley 822), reduciendo el costo real de la deuda para la empresa. Ke se estima mediante el modelo CAPM (Ke = Rf + β × (Rm - Rf)) o, para empresas que pagan dividendos estables, mediante el modelo de crecimiento de dividendos de Gordon (Ke = D1/P0 + g). El WACC resultante, ya sea en C$ o en US$ según la moneda de financiamiento y flujos, es la barrera (hurdle rate): solo se aceptan proyectos con retorno superior al WACC."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Art. 39 Ley 822: escudo fiscal de los intereses",
      texto: "• Art. 39 Ley No. 822 (LCT): los intereses pagados por deudas contraídas para generar renta gravada son deducciones admisibles al determinar la renta neta imponible, por lo que el costo efectivo después de impuestos de la deuda es Kd × (1 - 0.30).\n• La deducción de intereses debe guardar relación con la actividad productiva y los límites de endeudamiento que aplique la DGI; intereses de deudas no productivas no son deducibles.\n• El costo del capital propio (Ke) no genera escudo fiscal: los dividendos no son deducibles del IR, razón por la cual el componente de capital propio en el WACC no lleva el factor (1 - T).",
      citas: ["LCT-ART39", "LCT", "DGI-IR"]
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Uso correcto del WACC como umbral",
      texto: "• Usa el WACC como tasa de descuento únicamente para proyectos con el mismo perfil de riesgo que la empresa promedio; si el proyecto es más arriesgado, ajusta la tasa hacia arriba (prima de riesgo del proyecto) antes de calcular el VAN.\n• Mantén coherencia monetaria: si los flujos se proyectan en C$, el WACC y la deuda/accionariado deben valorarse en C$; si es un proyecto de exportación con ingresos en US$, trabaja en US$ con el tipo de cambio del BCN.\n• Compara siempre el VAN en términos de valor presente neto, no solo la TIR porcentual, para evitar aceptar proyectos pequeños con alta TIR pero baja creación de valor absoluto.",
      citas: []
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Cálculo del WACC con escudo fiscal del 30% sobre deuda bancaria",
      enunciado: "Distribuidora del Sur S.A. financia su operación con C$ 8,000,000.00 de capital propio (los accionistas exigen un rendimiento anual del 15%) y C$ 4,000,000.00 de un préstamo bancario a largo plazo con el BDF al 10% de interés anual. La tasa del Impuesto sobre la Renta en Nicaragua es del 30% (Ley 822). Calcula el Costo Promedio Ponderado de Capital (WACC) e indica si un proyecto que rinde un 13% anual es aceptable.",
      explicacion: "Paso 1. Estructura de capital total: V = E + D = C$ 8,000,000.00 + C$ 4,000,000.00 = C$ 12,000,000.00.\nPaso 2. Ponderaciones: peso del patrimonio E/V = 8M / 12M = 0.6667 (66.67%); peso de la deuda D/V = 4M / 12M = 0.3333 (33.33%).\nPaso 3. Costo de la deuda después de impuestos (escudo fiscal del IR): Kd × (1 - T) = 10% × (1 - 0.30) = 10% × 0.70 = 7.00% anual. El ahorro por el escudo fiscal es del 30% sobre los intereses bancarios, porque son deducibles del IR (Art. 39 Ley 822).\nPaso 4. WACC = (E/V × Ke) + (D/V × Kd × (1 - T)) = (0.6667 × 15%) + (0.3333 × 7.00%) = 10.00% + 2.33% = 12.33% anual.\nDecisión: el umbral de aceptación es el WACC de 12.33%. Un proyecto que rinde un 13% anual supera el WACC (13% > 12.33%), por tanto es aceptable porque crea valor para los accionistas.",
      tabla: {
        headers: ["Componente", "Monto (C$)", "Peso", "Costo", "Costo ponderado"],
        filas: [
          ["Capital propio (E)", "8,000,000.00", "66.67%", "15.00%", "10.00%"],
          ["Deuda bancaria (D) después de IR 30%", "4,000,000.00", "33.33%", "7.00% (10% × 0.70)", "2.33%"],
          ["Total V = E + D", "12,000,000.00", "100.00%", "-", "WACC = 12.33%"]
        ]
      },
      asiento: [
        { cuenta: "11131 - Bancos Nacionales (Desembolso Crédito BDF)", debe: 4000000.00, haber: 0 },
        { cuenta: "22111 - Préstamos Bancarios a Largo Plazo (Pasivo No Corriente)", debe: 0, haber: 4000000.00 },
        { cuenta: "11131 - Bancos Nacionales (Aporte Socios en Efectivo)", debe: 8000000.00, haber: 0 },
        { cuenta: "31111 - Capital Social Pagado (Emisión de Acciones)", debe: 0, haber: 8000000.00 }
      ],
      cuentasT: [
        {
          cuenta: "11131 Bancos Nacionales (Activo)",
          debe: ["4,000,000.00", "8,000,000.00"],
          haber: [],
          saldo: "Deudor: C$ 12,000,000.00"
        },
        {
          cuenta: "22111 Préstamos Bancarios LP (Pasivo)",
          debe: [],
          haber: ["4,000,000.00"],
          saldo: "Acreedor: C$ 4,000,000.00"
        },
        {
          cuenta: "31111 Capital Social Pagado (Patrimonio)",
          debe: [],
          haber: ["8,000,000.00"],
          saldo: "Acreedor: C$ 8,000,000.00"
        }
      ]
    },
    {
      titulo: "Caso 2: Flujos de caja incrementales con escudo fiscal de depreciación",
      enunciado: "Comercial Oriental S.A. evalúa comprar una máquina de envasado por C$ 500,000.00 con vida útil de 5 años y depreciación lineal (C$ 100,000.00 por año). Se proyectan ingresos incrementales de C$ 200,000.00 anuales y costos operativos en efectivo de C$ 80,000.00 anuales. La tasa del IR es del 30% y no hay capital de trabajo neto adicional. Construye el flujo operativo anual después de impuestos (FNOI) y cuantifica el escudo fiscal de la depreciación.",
      explicacion: "Paso 1. Utilidad operativa antes de impuestos = Ingresos - Costos en efectivo - Depreciación = C$ 200,000.00 - C$ 80,000.00 - C$ 100,000.00 = C$ 20,000.00.\nPaso 2. Impuesto sobre la Renta (30%) = C$ 20,000.00 × 0.30 = C$ 6,000.00.\nPaso 3. Utilidad Neta del proyecto = C$ 20,000.00 - C$ 6,000.00 = C$ 14,000.00.\nPaso 4. Flujo Operativo (FNOI) = Utilidad Neta + Depreciación = C$ 14,000.00 + C$ 100,000.00 = C$ 114,000.00 anuales.\nPaso 5. Escudo fiscal de la depreciación = Depreciación × Tasa de IR = C$ 100,000.00 × 0.30 = C$ 30,000.00 anuales. Este ahorro de impuesto se suma al flujo de caja disponible y es la razón por la cual el FNOI (C$ 114,000.00) supera la utilidad neta (C$ 14,000.00). La depreciación no implica salida de caja, pero reduce la base gravable del IR.",
      tabla: {
        headers: ["Año", "Ingresos (C$)", "Costos efectivo (C$)", "Utilidad antes de IR (C$)", "IR 30% (C$)", "Utilidad neta (C$)", "Depreciación (C$)", "FNOI (C$)"],
        filas: [
          ["1", "200,000.00", "80,000.00", "20,000.00", "6,000.00", "14,000.00", "100,000.00", "114,000.00"],
          ["2", "200,000.00", "80,000.00", "20,000.00", "6,000.00", "14,000.00", "100,000.00", "114,000.00"],
          ["3", "200,000.00", "80,000.00", "20,000.00", "6,000.00", "14,000.00", "100,000.00", "114,000.00"],
          ["4", "200,000.00", "80,000.00", "20,000.00", "6,000.00", "14,000.00", "100,000.00", "114,000.00"],
          ["5", "200,000.00", "80,000.00", "20,000.00", "6,000.00", "14,000.00", "100,000.00", "114,000.00"]
        ]
      },
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo Industrial (Adquisición máquina)", debe: 500000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago inversión inicial)", debe: 0, haber: 500000.00 },
        { cuenta: "61311 - Gastos por Depreciación del Ejercicio", debe: 100000.00, haber: 0 },
        { cuenta: "12391 - Depreciación Acumulada de Maquinaria y Equipo", debe: 0, haber: 100000.00 }
      ],
      cuentasT: [
        {
          cuenta: "12311 Maquinaria y Equipo (Activo No Corriente)",
          debe: ["500,000.00"],
          haber: [],
          saldo: "Deudor: C$ 500,000.00"
        },
        {
          cuenta: "12391 Depreciación Acumulada (Valuación de Activo)",
          debe: [],
          haber: ["100,000.00"],
          saldo: "Acreedor: C$ 100,000.00"
        }
      ]
    },
    {
      titulo: "Caso 3: Cálculo completo de VAN y decisión de aceptación de maquinaria industrial",
      enunciado: "Industrias del Pacífico S.A. considera adquirir una prensa industrial por C$ 1,000,000.00 (inversión inicial en t = 0). Se proyectan flujos operativos de C$ 350,000.00 anuales durante 4 años. Al final del año 4 se vende la máquina por C$ 50,000.00; su valor contable residual es C$ 0 (totalmente depreciada), por lo que hay una ganancia gravable de C$ 50,000.00 con impuesto del 30% (C$ 15,000.00), dando un rescate neto de impuestos de C$ 35,000.00. El WACC de la empresa es del 12%. Calcula el VAN y decide si se acepta el proyecto.",
      explicacion: "Paso 1. Flujo en t = 0: -C$ 1,000,000.00 (salida por inversión inicial).\nPaso 2. Flujos operativos años 1 a 4: C$ 350,000.00 cada año.\nPaso 3. Flujo en año 4 incluye rescate neto de impuestos: C$ 350,000.00 + C$ 35,000.00 = C$ 385,000.00.\nPaso 4. Descuento al WACC del 12%:\n  Año 1: 350,000 / 1.12^1 = C$ 312,500.00\n  Año 2: 350,000 / 1.12^2 = C$ 279,017.86\n  Año 3: 350,000 / 1.12^3 = C$ 249,122.19\n  Año 4: 385,000 / 1.12^4 = C$ 244,673.58\nPaso 5. Suma de flujos descontados = C$ 1,085,313.63.\nPaso 6. VAN = C$ 1,085,313.63 - C$ 1,000,000.00 = + C$ 85,313.63.\nDecisión: VAN positivo (> 0), el proyecto supera el costo de capital del 12% y crea valor; se ACEPTA la compra de la prensa industrial.",
      tabla: {
        headers: ["Año", "Flujo de caja (C$)", "Factor descuento 12%", "VP del flujo (C$)"],
        filas: [
          ["0", "-1,000,000.00", "1.0000", "-1,000,000.00"],
          ["1", "350,000.00", "0.8929", "312,500.00"],
          ["2", "350,000.00", "0.7972", "279,017.86"],
          ["3", "350,000.00", "0.7118", "249,122.19"],
          ["4", "385,000.00", "0.6355", "244,673.58"],
          ["Total", "-", "-", "VAN = +85,313.63"]
        ]
      },
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo Industrial (Adquisición prensa)", debe: 1000000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago inversión inicial I_0)", debe: 0, haber: 1000000.00 }
      ],
      cuentasT: [
        {
          cuenta: "12311 Maquinaria y Equipo (Activo No Corriente)",
          debe: ["1,000,000.00"],
          haber: [],
          saldo: "Deudor: C$ 1,000,000.00"
        },
        {
          cuenta: "11131 Bancos Nacionales (Activo Corriente)",
          debe: [],
          haber: ["1,000,000.00"],
          saldo: "Acreedor (salida): C$ 1,000,000.00"
        }
      ]
    },
    {
      titulo: "Caso 4: Cálculo e interpretación de TIR y Período de Recuperación Descontado",
      enunciado: "Inversiones Centroamérica S.A. evalúa un proyecto con inversión inicial de C$ 800,000.00 y flujos operativos uniformes de C$ 250,000.00 anuales durante 5 años. El WACC de la empresa es del 12%. Calcula la Tasa Interna de Retorno (TIR), intérpretenla frente al WACC y determina el Período de Recuperación de la Inversión descontado (PRI descontado).",
      explicacion: "Paso 1. TIR: es la tasa que iguala el VAN a cero. Se resuelve C$ 800,000.00 = C$ 250,000.00 × [1 - (1 + TIR)^-5] / TIR, es decir, el factor de anualidad de 5 años debe ser 3.2000. Probando tasas: al 16% el factor es 3.2743 y al 18% es 3.1272. Por interpolación, la TIR ≈ 17.0%.\nPaso 2. Interpretación: TIR (17.0%) > WACC (12%), por tanto el proyecto rinde por encima del costo de capital y es ACEPTABLE según el criterio TIR.\nPaso 3. PRI descontado al 12% (flujos descontados acumulados):\n  Año 1: 250,000 / 1.12 = C$ 223,214.29 → acumulado C$ 223,214.29\n  Año 2: 250,000 / 1.12^2 = C$ 199,298.47 → acumulado C$ 422,512.76\n  Año 3: 250,000 / 1.12^3 = C$ 177,945.06 → acumulado C$ 600,457.82\n  Año 4: 250,000 / 1.12^4 = C$ 158,879.52 → acumulado C$ 759,337.34\n  Año 5: 250,000 / 1.12^5 = C$ 141,856.71 → acumulado C$ 901,194.05\n  La inversión de C$ 800,000.00 se recupera entre el año 4 y el 5. Falta al cierre del año 4: C$ 800,000.00 - C$ 759,337.34 = C$ 40,662.66. Fracción del año 5: C$ 40,662.66 / C$ 141,856.71 = 0.29.\n  PRI descontado ≈ 4.29 años. (El PRI simple sería C$ 800,000 / C$ 250,000 = 3.20 años, pero ignora el valor del dinero en el tiempo).",
      tabla: {
        headers: ["Año", "Flujo (C$)", "VP al 12% (C$)", "VP acumulado (C$)"],
        filas: [
          ["0", "-800,000.00", "-800,000.00", "-800,000.00"],
          ["1", "250,000.00", "223,214.29", "-576,785.71"],
          ["2", "250,000.00", "199,298.47", "-377,487.24"],
          ["3", "250,000.00", "177,945.06", "-199,542.18"],
          ["4", "250,000.00", "158,879.52", "-40,662.66"],
          ["5", "250,000.00", "141,856.71", "+101,194.05"]
        ]
      },
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo (Inversión inicial proyecto)", debe: 800000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago inversión inicial)", debe: 0, haber: 800000.00 }
      ]
    },
    {
      titulo: "Caso 5: Comparación de proyectos mutuamente excluyentes (VAN vs. TIR)",
      enunciado: "Café de las Montañas S.A. debe elegir entre dos proyectos de secadora de café mutuamente excluyentes con un WACC del 12%:\n• Proyecto A: vida 3 años, inversión C$ 400,000.00, flujos de C$ 200,000.00 anuales.\n• Proyecto B: vida 7 años, inversión C$ 900,000.00, flujos de C$ 220,000.00 anuales.\nCalcula VAN y TIR de cada uno, identifica el conflicto entre criterios y decide cuál aceptar.",
      explicacion: "Proyecto A (3 años):\n  Factor anualidad 3 años al 12% = [1 - 1.12^-3] / 0.12 = 2.4018.\n  VP de flujos = C$ 200,000.00 × 2.4018 = C$ 480,366.23.\n  VAN A = C$ 480,366.23 - C$ 400,000.00 = + C$ 80,366.23.\n  TIR A: factor = 400,000 / 200,000 = 2.0000 en 3 años; al 23% el factor es ≈ 2.0183, por tanto TIR A ≈ 23%.\nProyecto B (7 años):\n  Factor anualidad 7 años al 12% = [1 - 1.12^-7] / 0.12 = 4.5638.\n  VP de flujos = C$ 220,000.00 × 4.5638 = C$ 1,004,036.45.\n  VAN B = C$ 1,004,036.45 - C$ 900,000.00 = + C$ 104,036.45.\n  TIR B: factor = 900,000 / 220,000 = 4.0909 en 7 años; entre 15% (factor 4.1604) y 16% (factor 4.0386), por tanto TIR B ≈ 16%.\nConflicto de criterios: la TIR favorece al Proyecto A (23% > 16%), mientras que el VAN favorece al Proyecto B (C$ 104,036.45 > C$ 80,366.23).\nDecisión: para proyectos mutuamente excluyentes de distinto tamaño y vida, el criterio rector es el VAN porque mide la creación de valor absoluto en moneda. Se ACEPTA el Proyecto B y se rechaza el Proyecto A, a pesar de su menor TIR.",
      tabla: {
        headers: ["Indicador", "Proyecto A (3 años)", "Proyecto B (7 años)", "Ganador según criterio"],
        filas: [
          ["Inversión inicial (C$)", "400,000.00", "900,000.00", "-"],
          ["Flujo anual (C$)", "200,000.00", "220,000.00", "-"],
          ["Vida (años)", "3", "7", "-"],
          ["TIR", "≈ 23%", "≈ 16%", "Proyecto A (TIR)"],
          ["VAN al 12% (C$)", "+80,366.23", "+104,036.45", "Proyecto B (VAN)"],
          ["Decisión", "Rechazar", "Aceptar", "VAN (criterio rector)"]
        ]
      },
      asiento: [
        { cuenta: "12311 - Maquinaria y Equipo (Proyecto B seleccionado)", debe: 900000.00, haber: 0 },
        { cuenta: "11131 - Bancos Nacionales (Pago inversión Proyecto B)", debe: 0, haber: 900000.00 }
      ]
    }
  ],
  evaluacion: [
    {
      id: "carr-fin-u2-q1",
      pregunta: "¿Qué establece el Valor del Dinero en el Tiempo (VDT)?",
      opciones: [
        "Un dólar futuro vale más que un dólar hoy",
        "Un dinero disponible hoy vale más que la misma cantidad disponible en una fecha futura",
        "El valor del dinero no varía con el tiempo",
        "Solo aplica a flujos en dólares estadounidenses"
      ],
      respuestaCorrecta: 1,
      explicacion: "El VDT reconoce que el dinero puede invertirse para generar rendimiento y que la inflación erosiona el poder adquisitivo, por lo que una cantidad hoy vale más que la misma cantidad en el futuro."
    },
    {
      id: "carr-fin-u2-q2",
      pregunta: "¿Cuál es la fórmula del Valor Futuro bajo capitalización compuesta?",
      opciones: [
        "VF = VP / (1 + i)^n",
        "VF = VP × (1 + i)^n",
        "VF = VP × i × n",
        "VF = VP + i + n"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Valor Futuro se obtiene capitalizando el Valor Presente: VF = VP × (1 + i)^n, donde i es la tasa y n el número de períodos."
    },
    {
      id: "carr-fin-u2-q3",
      pregunta: "¿Cómo se calcula la tasa efectiva anual (TEA) a partir de una tasa nominal capitalizada mensualmente?",
      opciones: [
        "TEA = tasa nominal × 12",
        "TEA = (1 + i_nom/m)^m - 1",
        "TEA = i_nom / m",
        "TEA = (1 + i_nom) × m"
      ],
      respuestaCorrecta: 1,
      explicacion: "La tasa efectiva anual considera los periodos de capitalización intraanual: TEA = (1 + i_nom/m)^m - 1, donde m es el número de capitalizaciones por año."
    },
    {
      id: "carr-fin-u2-q4",
      pregunta: "¿Cuál es la tasa del Impuesto sobre la Renta (IR) para personas jurídicas en Nicaragua según la Ley 822?",
      opciones: [
        "15%",
        "20%",
        "30%",
        "35%"
      ],
      respuestaCorrecta: 2,
      explicacion: "La Ley No. 822 (Ley de Concertación Tributaria) establece una tasa del IR del 30% sobre la renta neta imponible de las personas jurídicas en Nicaragua."
    },
    {
      id: "carr-fin-u2-q5",
      pregunta: "¿Qué NO se debe incluir en los flujos de caja relevantes de un proyecto?",
      opciones: [
        "Inversión inicial de CAPEX y capital de trabajo neto",
        "Flujos operativos incrementales después de impuestos",
        "Costos hundidos ya incurridos y no recuperables",
        "Recuperación del capital de trabajo al final del proyecto"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los costos hundidos son irrelevantes porque ya se incurrieron y no cambian con la decisión de aceptar o rechazar el proyecto."
    },
    {
      id: "carr-fin-u2-q6",
      pregunta: "¿Cómo se calcula el Flujo Operativo (FNOI) de un proyecto?",
      opciones: [
        "FNOI = Ingresos - Costos",
        "FNOI = Utilidad Neta + Depreciación del período",
        "FNOI = Utilidad Neta - Depreciación",
        "FNOI = Utilidad antes de IR × Tasa de IR"
      ],
      respuestaCorrecta: 1,
      explicacion: "La depreciación es un gasto no monetario que se suma a la utilidad neta para obtener el flujo de caja operativo real disponible."
    },
    {
      id: "carr-fin-u2-q7",
      pregunta: "¿Qué representa el escudo fiscal de la depreciación bajo una tasa de IR del 30%?",
      opciones: [
        "Un pago adicional de impuesto por depreciar activos",
        "Un ahorro de impuesto igual a Depreciación × 30%",
        "Una deducción del 100% de la inversión en el año 1",
        "Un crédito fiscal del IVA del 15%"
      ],
      respuestaCorrecta: 1,
      explicacion: "La depreciación reduce la base imponible del IR, generando un ahorro tributario (escudo fiscal) de Depreciación × 0.30 que aumenta el flujo de caja del proyecto."
    },
    {
      id: "carr-fin-u2-q8",
      pregunta: "¿Cuál es la regla de decisión del Valor Actual Neto (VAN)?",
      opciones: [
        "Aceptar si VAN = 0",
        "Aceptar si VAN > 0",
        "Aceptar si VAN < 0",
        "Aceptar siempre que el VAN sea positivo en dólares"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un VAN positivo indica que el proyecto genera un rendimiento superior a la tasa de descuento (WACC) y crea valor para los accionistas; por tanto se acepta."
    },
    {
      id: "carr-fin-u2-q9",
      pregunta: "¿Cómo se define la Tasa Interna de Retorno (TIR)?",
      opciones: [
        "La tasa de inflación oficial del Banco Central de Nicaragua",
        "La tasa de descuento que hace que el VAN del proyecto sea igual a cero",
        "La tasa de interés máxima que cobran los bancos comerciales",
        "La tasa de dividendo garantizada a los accionistas"
      ],
      respuestaCorrecta: 1,
      explicacion: "La TIR es la tasa de rentabilidad intrínseca donde el valor presente de las entradas de efectivo iguala exactamente el desembolso de la inversión inicial (VAN = 0)."
    },
    {
      id: "carr-fin-u2-q10",
      pregunta: "Si la TIR de un proyecto es del 17% y el WACC de la empresa es del 12%, ¿qué decisión se toma?",
      opciones: [
        "Rechazar el proyecto",
        "Aceptar el proyecto porque TIR > WACC",
        "Pospone el proyecto hasta que la TIR baje al WACC",
        "Aceptar solo si el VAN es exactamente cero"
      ],
      respuestaCorrecta: 1,
      explicacion: "Cuando la TIR supera la tasa de corte (WACC), el rendimiento del proyecto es mayor que el costo de financiarlo, creando excedente neto para los accionistas."
    },
    {
      id: "carr-fin-u2-q11",
      pregunta: "¿Cuál es la principal deficiencia del Período de Recuperación Simple (PRI)?",
      opciones: [
        "Requiere conocer la depreciación acumulada",
        "No considera el valor del dinero en el tiempo ni los flujos después de la fecha de recuperación",
        "Solo aplica a proyectos en moneda extranjera",
        "Exige calcular el impuesto diferido de la DGI"
      ],
      respuestaCorrecta: 1,
      explicacion: "El PRI simple trata todos los flujos por igual independientemente del año y desestima los beneficios posteriores a la fecha de recuperación."
    },
    {
      id: "carr-fin-u2-q12",
      pregunta: "En proyectos mutuamente excluyentes de distinto tamaño, ¿qué criterio debe primar si la TIR y el VAN dan rankings distintos?",
      opciones: [
        "El proyecto con mayor TIR",
        "El proyecto con mayor VAN",
        "El proyecto con menor Período de Recuperación",
        "El proyecto con mayor Índice de Rentabilidad siempre"
      ],
      respuestaCorrecta: 1,
      explicacion: "El VAN mide la creación de valor absoluto en moneda y es el criterio rector definitivo para proyectos mutuamente excluyentes; la TIR puede generar rankings inconsistentes por diferencias de escala o vida."
    }
  ]
};
