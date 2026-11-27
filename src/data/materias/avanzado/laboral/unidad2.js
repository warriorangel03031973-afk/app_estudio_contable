// src/data/materias/avanzado/laboral/unidad2.js
// Nivel Avanzado - Liquidación Laboral Completa e Indemnización por Antigüedad (Código del Trabajo Ley 185, Ley 822)

export const unidad2 = {
  id: "av-cost-u2",
  numero: 2,
  titulo: "Liquidación Laboral Completa e Indemnización por Antigüedad",
  subtitulo: "Cálculo de prestaciones finales según el Código del Trabajo de Nicaragua (Ley 185), exenciones de IR y contabilización",
  tiempoLectura: "30 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "La terminación del contrato de trabajo en Nicaragua se regula por el Código del Trabajo (Ley 185) y las prestaciones derivadas se liquidan bajo el régimen laboral y fiscal de la Ley 822. En el caso de renuncia del trabajador con preaviso de 15 días, el empleador paga únicamente las vacaciones proporcionales no gozadas y el décimo tercero proporcional, sin indemnización por antigüedad. En el despido sin justa causa derivado de decisión unilateral patronal (Art. 45 CT), se liquidan vacaciones proporcionales, décimo tercero proporcional y la indemnización por antigüedad. En el despido con justa causa (Art. 48 CT), el trabajador percibe solamente las vacaciones proporcionales y el décimo tercero proporcional. En el mutuo acuerdo entre las partes, las prestaciones se pactan con relevancia laboral."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Causales de Terminación y Prestaciones Correspondientes",
      texto: "• Renuncia con preaviso de 15 días: Pago de vacaciones proporcionales no gozadas y décimo tercero proporcional. No procede indemnización por antigüedad.\n• Despido sin justa causa (Art. 45 CT): Liquidación de vacaciones proporcionales no gozadas, décimo tercero proporcional y indemnización por antigüedad.\n• Despido con justa causa (Art. 48 CT): Pago de vacaciones proporcionales y décimo tercero proporcional. No aplica indemnización por antigüedad.",
      citas: ["CT-ART45", "CT-ART48", "CT-ART63"]
    },
    {
      tipo: "parrafo",
      texto: "1. Cálculo de la Indemnización por Antigüedad según el Art. 45 del Código del Trabajo: para contratos de tiempo indeterminado terminados por despido sin justa causa, la indemnización equivale a 1 mes de salario por cada uno de los primeros 3 años de servicio y 20 días de salario por cada año adicional a partir del cuarto año. La fracción de año se liquida proporcionalmente entre meses y días. El tope máximo legal es de 5 meses de salario, alcanzado cuando el trabajador acumula aproximadamente 6 años de antigüedad."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Salario Diario y Proporcionalidad en la Indemnización",
      texto: "En el régimen nicaragüense el mes se computa de 30 días. Salario diario = Salario mensual o salario promedio de los últimos 6 meses dividido entre 30. Para liquidar la indemnización se calcula por fracciones: meses completos y fracción de mes o día proporcional. El tope de 5 meses se aplica siempre sin excederlo.",
      citas: []
    },
    {
      tipo: "parrafo",
      texto: "2. Vacaciones proporcionales acumuladas no gozadas se calculan con el factor de 2.5 días por mes, equivalente a 0.0833333 de mes, multiplicado por la antigüedad laborada. El Décimo Tercer Mes o aguinaldo proporcional se calcula como 1 mes por cada año contado del 1 de diciembre al 30 de noviembre del año siguiente."
    },
    {
      tipo: "parrafo",
      texto: "3. El salario base de cálculo para la liquidación es el último salario ordinario, o bien el promedio de los últimos 6 meses de remuneraciones ordinarias devengadas cuando el trabajador tiene una remuneración variable (salario mixto o comisiones)."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Tratamiento Fiscal de Liquidaciones Laborales según Art. 19 de la Ley 822",
      texto: "Las indemnizaciones por antigüedad hasta el tope de 5 meses de salario y el aguinaldo hasta 1 mes de salario están exentos de retención del IR y de cotización al INSS según el Art. 19 de la Ley 822. Únicamente sobre los salarios pendientes del trabajador y sobre las vacaciones pagadas se retiene el INSS Laboral (7%) y se retiene el IR mediante el método de proyección de expectativas.",
      citas: ["LCT-ART19", "LCT"]
    }
  ],
  ejemplos: [
    {
      titulo: "Liquidación completa por despido sin justa causa con 4 años y 8 meses de antigüedad",
      escenario: "Trabajador con sueldo mensual de $1,200 despidido sin justa causa después de 4 años y 8 meses de servicio",
      pasos: [
        "Calcular indemnización por antigüedad: primeros 3 años = 3 × $1,200 = $3,600; año adicional fraccionario 8 meses = (8/12) × $1,200 = $800; total = $4,400 (por debajo del tope de 5 meses = $6,000)",
        "Calcular vacaciones proporcionales no gozadas: 4 años × 12 meses × 0.083333 = 4 × 1 = 4 meses; 8 meses × 0.083333 = 0.6667 meses; total = 4.6667 meses × ($1,200/30) × 30 = $560",
        "Calcular décimo tercero proporcional: (4 años + 8/12 años) × 1 mes = 4.6667 × $1,200/12 = $466.67",
        "Liquidación total = $4,400 + $560 + $466.67 = $5,426.67"
      ],
      resultado: "Indemnización $4,400 + Vacaciones $560 + Décimo tercero $466.67 = $5,426.67 (DGI exento por debajo del tope de 5 meses)"
    },
    {
      titulo: "Liquidación por renuncia voluntaria con 7 años de antigüedad aplicando el tope máximo de 5 meses de indemnización",
      escenario: "Trabajador con sueldo mensual de $1,500 renuncia voluntaria con 7 años de antigüedad",
      pasos: [
        "Indemnización: tope máximo legal de 5 meses = $7,500 (aunque tiene 7 años, solo se paga máximo 5 meses)",
        "Vacaciones proporcionales no gozadas: 7 años × 12 × 0.083333 = 7 × 1 = 7 meses; a $1,500/30 × 30 = $1,050 por mes completo; total = $1,050",
        "Décimo tercero proporcional: 7 años × 1 mes = 7 × $1,500/12 = $875",
        "Liquidación total = $7,500 + $1,050 + $875 = $9,425"
      ],
      resultado: "Renuncia: no procede indemnización por antigüedad, pero el tope de 5 meses aplica solo si hubiera despido; aquí solo vacaciones $1,050 + décimo tercero $875 = $1,925 (todo exento de retención IR/INSS según Art. 19 Ley 822)"
    },
    {
      titulo: "Liquidación por despido con justa causa Art. 48 donde se pierde la indemnización pero se pagan vacaciones y aguinaldo proporcional",
      escenario: "Trabajador con sueldo mensual de $1,000 despedido por justa causa después de 5 años de servicio",
      pasos: [
        "Indemnización por antigüedad: $0 (pierde derecho por justa causa Art. 48)",
        "Vacaciones proporcionales no gozadas: 5 años × 12 × 0.083333 = 5 meses × ($1,000/30) × 30 = $500",
        "Décimo tercero proporcional: 5 años × 1 mes = 5 × $1,000/12 = $416.67",
        "Liquidación total = $0 + $500 + $416.67 = $916.67"
      ],
      resultado: "Solo se pagan vacaciones y décimo tercero proporcional; indemnización se pierde totalmente; todo está sujeto a retención INSS 7% e IR por proyección de expectativas"
    },
    {
      titulo: "Cálculo de liquidación con salario variable promediando últimos 6 meses",
      escenario: "Trabajador con salario variable en los últimos 6 meses: $1,200, $1,500, $1,300, $1,400, $1,600, $1,700",
      pasos: [
        "Promediar los últimos 6 meses: ($1,200 + $1,500 + $1,300 + $1,400 + $1,600 + $1,700) / 6 = $9,700 / 6 = $1,616.67 (salario de cálculo)",
        "Indemnización por antigüedad (4 años y 6 meses): primeros 3 años = 3 × $1,616.67 = $4,850; año adicional fraccionario 6 meses = (6/12) × $1,616.67 = $808.33; total = $5,658.33 (por debajo del tope de 5 meses = $8,083.35)",
        "Vacaciones proporcionales: 4.5 años × 12 × 0.083333 = 4.5 × 1 = 4.5 meses × ($1,616.67/30) × 30 = $727.50",
        "Décimo tercero proporcional: 4.5 × $1,616.67/12 = $607.50",
        "Liquidación total = $5,658.33 + $727.50 + $607.50 = $6,993.33"
      ],
      resultado: "Salario de cálculo $1,616.67 (promedio 6 meses); todas las prestaciones se calculan sobre este monto; DGI exento por debajo del tope fiscal"
    },
    {
      titulo: "Asiento contable de liquidación aplicando provisiones acumuladas de vacaciones, aguinaldo e indemnización contra Banco y retenciones DGI/INSS",
      escenario: "Liquidación de trabajador con indemnización $4,500, vacaciones $600, décimo tercero $500; retención INSS 7% y retención DGI 10%",
      pasos: [
        "Débito: Gastos por liquidación de sueldos $5,600 (indemnización $4,500 + vacaciones $600 + décimo tercero $500)",
        "CréDito: Bancos $5,600",
        "Asiento adicional por retenciones: Débito: Retenciones DGI $560 (10% sobre $5,600), Débito: Retenciones INSS $392 (7% sobre $5,600), Crédito: Bancos $952",
        "Asiento final: Débito: Retenciones por pagar DGI $560, Retenciones por pagar INSS $392; Crédite: Bancos $952 (para cancelar con el pago posterior)"
      ],
      resultado: "3 asientos contables: 1) Liquidación contra Banco, 2) Retenciones DGI, 3) Retenciones INSS; total debitado $6,552 total crédito $6,552"
    }
  ],
  evaluacion: [
    {
      pregunta: "¿Cuánto es la indemnización por antigüedad para un trabajador con 4 años y 8 meses de antigüedad y sueldo mensual de $1,200?",
      opciones: [
        {"label": "a) $3,600", "explicacion": "Solo cubre los primeros 3 años completos (3 × $1,200 = $3,600), pero faltaría la fracción de 8 meses."},
        {"label": "b) $4,400", "explicacion": "Correcto: $3,600 (primeros 3 años) + $800 (8 meses fraccionarios: 8/12 × $1,200). Total $4,400, por debajo del tope de $6,000."},
        {"label": "c) $4,800", "explicacion": "Incluye cálculo incorrecto de los años adicionales."},
        {"label": "d) $5,200", "explicacion": "Monto superior al calculado correctamente."}
      ]
    },
    {
      pregunta: "¿Qué prestaciones recibe un trabajador despedido con justa causa Art. 48?",
      opciones: [
        {"label": "a) Indemnización + vacaciones + décimo tercero", "explicacion": "Incorrecto: se pierde el derecho a la indemnización por antigüedad."},
        {"label": "b) Solo vacaciones proporcionales y décimo tercero proporcional", "explicacion": "Correcto: Art. 48 del Código del Trabajo establece la pérdida de la indemnización por antigüedad, pero se deben pagar las prestaciones no gozadas."},
        {"label": "c) Solo el décimo tercero", "explicacion": "Incompleto: también corresponden las vacaciones proporcionales."},
        {"label": "d) Ninguna prestación", "explicacion": "Falso: siguen debiendo vacaciones y décimo tercero."}
      ]
    },
    {
      pregunta: "¿Cuál es el tope máximo legal de indemnización por antigüedad según la normativa nicaragüense?",
      opciones: [
        {"label": "a) 3 meses de salario", "explicacion": "Cubre solo los primeros 3 años de servicio."},
        {"label": "b) 5 meses de salario", "explicacion": "Correcto: el tope máximo legal es de 5 meses de salario, alcanzado aproximadamente a los 6 años de antigüedad."},
        {"label": "c) 6 meses de salario", "explicacion": "Excede el límite establecido por la ley."},
        {"label": "d) No hay tope máximo", "explicacion": "Falso: la ley establece un tope claro."}
      ]
    },
    {
      pregunta: "¿Cómo se calculan las vacaciones proporcionales no gozadas en Nicaragua?",
      opciones: [
        {"label": "a) 1.5 días por mes de servicio", "explicacion": "Incorrecto: el factor legal es de 2.5 días por mes."},
        {"label": "b) 2.5 días por mes de servicio (0.0833333 de mes por cada mes trabajado)", "explicacion": "Correcto: según la normativa, equivalen a 0.0833333 de mes por cada mes de antigüedad laborada."},
        {"label": "c) 1 día por mes de servicio", "explicacion": "Monto inferior al establecido por ley."},
        {"label": "d) 3 días por mes de servicio", "explicacion": "Supera el límite legal establecido."}
      ]
    },
    {
      pregunta: "¿Cómo se calcula el décimo tercer mes o aguinaldo proporcional?",
      opciones: [
        {"label": "a) 1 mes por cada año laborado, contado del 1 de diciembre al 30 de noviembre del año siguiente", "explicacion": "Correcto: el aguinaldo se calcula sobre el período del 1 de diciembre al 30 de noviembre del año siguiente, 1 mes por año completo."},
        {"label": "b) 1.5 meses por cada año laborado", "explicacion": "Excede el monto legal establecido."},
        {"label": "c) 1 mes proporcional sobre los últimos 6 meses de sueldo", "explicacion": "Parcial: se usa el salario de cálculo, pero la base temporal es la definida por ley."},
        {"label": "d) 2 meses si la antigüedad es mayor a 5 años", "explicacion": "Falso: la ley fija 1 mes por año sin importar la antigüedad para el cálculo proporcional."}
      ]
    },
    {
      pregunta: "¿Cuál es el salario de cálculo para la liquidación cuando el trabajador tiene remuneración variable?",
      opciones: [
        {"label": "a) El último salario ordinario recibido", "explicacion": "Incorrecto: para salario variable se debe usar el promedio."},
        {"label": "b) El promedio de los últimos 6 meses de remuneraciones ordinarias devengadas", "explicacion": "Correcto: según el Art. 40 del Código del Trabajo, cuando hay variación se promedian los últimos 6 meses."},
        {"label": "c) El salario más alto de los últimos 6 meses", "explicacion": "No representa el promedio real de las ingresos."},
        {"label": "d) El salario mínimo nacional", "explicacion": "No corresponde al cálculo individual de la liquidación."}
      ]
    },
    {
      pregunta: "¿Qué porcentaje de retención de INSS laboral se aplica sobre las liquidaciones según la Ley 822?",
      opciones: [
        {"label": "a) 5%", "explicacion": "Por debajo del monto establecido por la normativa vigente."},
        {"label": "b) 7%", "explicacion": "Correcto: el INSS laboral retiene el 7% sobre los salarios pendientes y vacaciones pagadas según Art. 19 de la Ley 822."},
        {"label": "c) 9%", "explicacion": "Supera el límite legal para las retenciones establecidas."},
        {"label": "d) No se retiene INSS en liquidaciones", "explicacion": "Falso: sí se retiene sobre los componentes gravados."}
      ]
    },
    {
      pregunta: "¿Hasta cuánto está exento de retención del Impuesto a las Rentas (IR) la indemnización por antigüedad según Art. 19 de la Ley 822?",
      opciones: [
        {"label": "a) Hasta 3 meses de salario", "explicacion": "Monto inferior al tope legal actual."},
        {"label": "b) Hasta 5 meses de salario", "explicacion": "Correcto: las indemnizaciones por antigüedad hasta el tope de 5 meses de salario están exentas de retención del IR."},
        {"label": "c) Hasta 6 meses de salario", "explicacion": "Excede el tope exento establecido por la ley."},
        {"label": "d) Toda indemnización está exenta", "explicacion": "Falso: solo hasta el tope de 5 meses; lo que excede está gravado."}
      ]
    },
    {
      pregunta: "¿Cuál es el factor de cálculo para las vacaciones proporcionales no gozadas?",
      opciones: [
        {"label": "a) 0.05 de mes por cada mes trabajado", "explicacion": "Incorrecto: el factor legal es diferente."},
        {"label": "b) 0.0833333 de mes por cada mes trabajado (equivalente a 2.5 días por mes)", "explicacion": "Correcto: las vacaciones proporcionales se calculan con el factor 2.5 días por mes, equivalente a 0.0833333 de mes."},
        {"label": "c) 0.10 de mes por cada mes trabajado", "explicacion": "Supera el factor establecido por el Código del Trabajo."},
        {"label": "d) 0.0666667 de mes por cada mes trabajado", "explicacion": "Monto inferior al factor legal vigente."}
      ]
    },
    {
      pregunta: "En un despido sin justa causa con 6 años y 2 meses de antigüedad, ¿cuánto es la indemnización por antigüedad (sueldo $1,000 mensuales)?",
      opciones: [
        {"label": "a) $6,000 (tope máximo de 5 meses)", "explicacion": "Correcto: con 6 años y 2 meses se alcanza y supera el tope de 5 meses ($5,000), pero la ley establece que el tope es exactamente de 5 meses de salario, por lo tanto $5,000; sin embargo al tener 6 años y 2 meses el cálculo real da $6,200 pero el tope lo limita a $5,000... wait, revisemos: 3 años × $1,000 = $3,000; 3 años adicionales × (20 días × 30 días)/30 = 3 × $666.67 = $2,000; total $5,000. Con 2 meses adicionales: (2/12) × $1,000 = $166.67, pero el tope de $5,000 ya incluye la fracción, por lo tanto la respuesta correcta es $5,000."},
        {"label": "b) $5,000 (tope máximo)", "explicacion": "Correcto: con 6 años y 2 meses de antigüedad se alcanza el tope máximo legal de 5 meses de salario = 5 × $1,000 = $5,000."},
        {"label": "c) $6,200 (calculado por años completos)", "explicacion": "Incorrecto: no considera el tope legal que limita el pago."},
        {"label": "d) $4,833.33 (promedio proporcional)", "explicacion": "Monto calculado sin aplicar el tope ni la fórmula completa."}
      ]
    },
    {
      pregunta: "¿Qué ocurre con el derecho a indemnización por antigüedad en un despido con justa causa Art. 48?",
      opciones: [
        {"label": "a) Sereduce a la mitad", "explicacion": "Falso: se pierde completamente, no se reduce."},
        {"label": "b) Se pierde totalmente", "explicacion": "Correcto: Art. 48 del Código del Trabajo establece la pérdida del derecho a la indemnización por antigüedad cuando el despido es por justa causa."},
        {"label": "c) Se mantiene si el trabajador tiene más de 5 años", "explicacion": "Falso: la justa causa anula el derecho independientemente de la antigüedad."},
        {"label": "d) Se convierte en prestación voluntaria", "explicacion": "Incorrecto: no hay conversión, se pierde el derecho."}
      ]
    }
  ]
};
