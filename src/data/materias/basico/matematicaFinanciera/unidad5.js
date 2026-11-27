export const unidad5 = {
  id: "bas-matfin-u5",
  numero: 5,
  titulo: "Equivalencia de Capitales y Ecuaciones de Valor",
  subtitulo: "Técnicas de comparación de alternativas financieras, valor presente neto (VPN), tasa interna de retorno (TIR) y ecuaciones de valor para reestructuración de deudas en Nicaragua (C$)",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Principio de Equivalencia Financiera:\nDos o más flujos de efectivo son equivalentes si, llevados a una fecha común (Fecha Focal) usando una tasa de interés dada, resultan en el mismo valor. Este principio es la base para comparar alternativas de inversión, financiamiento o reestructuración de deudas. En Nicaragua, la tasa de referencia suele ser el costo de capital de la empresa (WACC) o la tasa de mercado para operaciones similares.\n\nLa equivalencia exige:\n• Misma tasa de interés (i) para todos los flujos.\n• Fecha Focal (FF) claramente definida (puede ser el presente, el futuro, o cualquier fecha intermedia).\n• Convención de capitalización compuesta (estándar para plazos > 1 año) o simple (plazos ≤ 1 año)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Uso Obligatorio de Tasa de Interés Efectiva (NIIF PYMES Secc. 11 y SIBOIF)",
      contenido: "• Al comparar alternativas de financiamiento (préstamos, arrendamientos, emisión de bonos), NIIF PYMES exige usar la Tasa de Interés Efectiva (TIR del flujo de caja) y no la tasa nominal.\n• SIBOIF exige que la TCEA (Tasa de Costo Efectivo Anual) sea la base para cualquier publicidad o comparación de productos financieros.\n• En reestructuraciones de deuda con proveedores o bancos, la ecuación de valor debe resolver a la tasa de mercado actual, no a la tasa histórica del contrato original."
    },
    {
      tipo: "parrafo",
      contenido: "2. Valor Presente Neto (VPN) y Tasa Interna de Retorno (TIR):\n• VPN = Σ [Flujo Caja_t / (1 + k)^t] - Inversión Inicial, donde k = costo de capital (WACC). Si VPN > 0, el proyecto crea valor; si VPN < 0, destruye valor; si VPN = 0, es indiferente.\n• TIR = Tasa k que hace VPN = 0. Es la rentabilidad intrínseca del proyecto. Regla de decisión: Aceptar si TIR > k (costo de capital); Rechazar si TIR < k.\n• Conflictos VPN vs. TIR: En proyectos mutuamente excluyentes o con flujos no convencionales (cambios de signo múltiples), la TIR puede dar múltiples soluciones o criterios contradictorios. En esos casos, el VPN es el criterio superior."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Cálculo de TIR en Excel/Calculadora Financiera",
      contenido: "• Función Excel: =TIR(valores; [estimación]) donde valores incluye la inversión inicial (negativa) y los flujos netos posteriores.\n• Para flujos mensuales, la TIR resultará mensual; anualizar: TEA = (1 + TIR_mensual)^12 - 1.\n• Si la TIR da error #NUM!, probar con estimación inicial (ej. 0.1 o 10%).\n• MIRR (Tasa Interna de Retorno Modificada) evita el problema de reinversión a la TIR asumiendo reinversión al costo de capital k."
    },
    {
      tipo: "parrafo",
      contenido: "3. Ecuaciones de Valor para Reestructuración de Deudas:\nCuando una empresa renegocia deudas con proveedores o bancos, se establece una Ecuación de Valor:\nΣ (Deudas Originales llevadas a FF) = Σ (Nuevos Pagos llevados a FF)\n\nPasos:\n1) Identificar cada deuda original: Monto, fecha de vencimiento, tasa pactada.\n2) Identificar cada nuevo pago: Monto, fecha propuesta.\n3) Elegir Fecha Focal (usualmente la fecha de firma del acuerdo o la fecha del primer nuevo pago).\n4) Llevar cada flujo a la FF:\n   - Flujos antes de FF: Capitalizan (Valor Futuro = C × (1 + i)^t).\n   - Flujos después de FF: Descuentan (Valor Presente = M / (1 + i)^t).\n5) Despejar la incógnita (usualmente el monto de un nuevo pago, la tasa, o el plazo).\n6) Verificar: VPN de la nueva estructura a la tasa de mercado debe ser ≥ 0 para ambas partes."
    },
    {
      tipo: "parrafo",
      contenido: "4. Análisis de Sensibilidad y Punto de Equilibrio Financiero:\n• Punto de Equilibrio Financiero: Nivel de ventas donde VPN = 0 (o Utilidad = 0 considerando costo financiero).\n• Análisis de Sensibilidad (What-if): Varíanse supuestos clave (ventas ±10%, costos ±15%, tasa interés ±2%, tipo de cambio ±5%) y se observa impacto en VPN y TIR.\n• Escenario Base / Optimista / Pesimista: Se construyen tres VPNs con supuestos distintos para dimensionar el rango de resultados.\n• Análisis de Monte Carlo (avanzado): Simulación de miles de escenarios con distribuciones probabilísticas para variables clave."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Comparación de dos alternativas de financiamiento mediante VPN",
      enunciado: "Industrial Nicaraguense S.A. necesita C$ 500,000.00 para capital de trabajo. Opción A: Préstamo bancario a 2 años, cuota mensual fija C$ 23,500.00 (TCEA 18%). Opción B: Factoring de cuentas por cobrar: recibe C$ 470,000.00 hoy (descuento C$ 30,000.00) y cede cartera que cobrará en 60 días. Costo de capital (WACC) empresa = 20% efectivo anual. Calcule VPN de cada opción y decida.",
      explicacion: "OPCIÓN A (Préstamo):\n1. Flujo inicial: +500,000 (recibe).\n2. 24 cuotas de -23,500. Tasa mensual k_m = (1.20)^(1/12) - 1 = 1.53%.\n3. VP cuotas = 23,500 × [(1 - 1.0153^(-24)) / 0.0153] = C$ 468,912.\n4. VPN_A = 500,000 - 468,912 = C$ 31,088 (> 0, favorable).\n\nOPCIÓN B (Factoring):\n1. Flujo inicial: +470,000 (recibe hoy).\n2. Cede cartera de C$ 500,000 que cobraría en 60 días (no hay flujo saliente directo).\n3. Costo implícito: (500,000 - 470,000) / 470,000 = 6.38% en 60 días.\n   TEA implícita = (1.0638)^(365/60) - 1 = 53.6% (muy alta).\n4. VPN_B: No hay flujos salientes futuros, pero el costo de oportunidad de la cartera es alto.\n\nDECISIÓN: Opción A (VPN C$ 31,088) es superior. El factoring cuesta 53.6% TEA vs. préstamo 18% TCEA.",
      asiento: [
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 500000.00, haber: 0 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente)", debe: 0, haber: 500000.00 }
      ],
      cuentasT: [
        { cuenta: "VPN Opción A", debe: [], haber: [], saldo: "C$ 31,088.00 (Positivo)" },
        { cuenta: "TEA Factoring", debe: [], haber: [], saldo: "53.6% (Muy costoso)" },
        { cuenta: "Decisión", debe: [], haber: [], saldo: "Elegir Préstamo Bancario Opción A" }
      ]
    },
    {
      titulo: "Caso 2: Cálculo de TIR de un proyecto de inversión en maquinaria",
      enunciado: "Una agroindustria evalúa comprar una empacadora por C$ 800,000.00 que generará flujos netos anuales (C$): Año 1: 250,000; Año 2: 280,000; Año 3: 300,000; Año 4: 280,000; Año 5: 250,000 (valor rescate 50,000 incluido). WACC = 16%. Calcule TIR y VPN, y decida.",
      explicacion: "1. Flujos: -800,000 (Año 0); +250,000 (A1); +280,000 (A2); +300,000 (A3); +280,000 (A4); +250,000 (A5).\n2. VPN a 16%: -800,000 + 250,000/1.16 + 280,000/1.16^2 + 300,000/1.16^3 + 280,000/1.16^4 + 250,000/1.16^5 = C$ 128,445.67 (> 0).\n3. TIR (resolviendo VPN=0): ≈ 28.7% (usando Excel: =TIR({-800000;250000;280000;300000;280000;250000})).\n4. TIR (28.7%) > WACC (16%) y VPN > 0. PROYECTO ACEPTABLE.\n5. Payback: 800,000 / (promedio 272,000) ≈ 2.94 años.",
      asiento: [
        { cuenta: "12121 - Edificios e Instalaciones Fabriles y Comerciales", debe: 800000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 800000.00 }
      ],
      cuentasT: [
        { cuenta: "VPN (16%)", debe: [], haber: [], saldo: "C$ 128,445.67" },
        { cuenta: "TIR", debe: [], haber: [], saldo: "28.7%" },
        { cuenta: "WACC", debe: [], haber: [], saldo: "16.0%" },
        { cuenta: "Decisión", debe: [], haber: [], saldo: "ACEPTAR PROYECTO" }
      ]
    },
    {
      titulo: "Caso 3: Ecuación de valor para reestructuración de deuda con proveedor",
      enunciado: "Distribuidora Norte S.A. debe a Proveedor Industrial C$ 300,000.00 (vencen en 30 días) y C$ 500,000.00 (vencen en 90 días). Acuerda pagar C$ 200,000.00 hoy y el saldo en 3 cuotas mensuales iguales (vencidas) a una tasa del 1.5% mensual. Calcule la cuota mensual y registre el acuerdo.",
      explicacion: "1. Fecha Focal = Hoy (día 0). Tasa i = 1.5% mensual.\n2. Deudas llevadas a Hoy (FF):\n   - C$ 300,000 en 30 días (≈ 1 mes): 300,000 / 1.015 = C$ 295,566.50.\n   - C$ 500,000 en 90 días (≈ 3 meses): 500,000 / 1.015^3 = C$ 477,880.35.\n   - Total deudas en FF = 295,566.50 + 477,880.35 = C$ 773,446.85.\n3. Pago hoy: C$ 200,000.00 (ya está en FF).\n4. 3 cuotas R (vencidas, meses 1, 2, 3) llevadas a FF:\n   VP cuotas = R × [(1 - 1.015^(-3)) / 0.015] = R × 2.9266.\n5. Ecuación: 773,446.85 = 200,000 + R × 2.9266\n   R × 2.9266 = 573,446.85\n   R = 573,446.85 / 2.9266 = C$ 195,940.00 por mes.\n6. Cuota mensual = C$ 195,940.00 (incluye capital + interés 1.5% sobre saldo).",
      asiento: [
        { cuenta: "21211 - Proveedores Nacionales Moneda Nacional (C$)", debe: 800000.00, haber: 0 },
        { cuenta: "11131 - Bancos Cuentas Corrientes Moneda Nacional (C$)", debe: 0, haber: 200000.00 },
        { cuenta: "21311 - Préstamos Bancarios Corto Plazo (Porción Corriente)", debe: 0, haber: 600000.00 }
      ],
      cuentasT: [
        { cuenta: "Deudas Originales (VP Hoy)", debe: [], haber: [], saldo: "C$ 773,446.85" },
        { cuenta: "Pago Inicial Hoy", debe: ["200,000.00"], haber: [], saldo: "C$ 200,000.00" },
        { cuenta: "VP 3 Cuotas (R=195,940)", debe: [], haber: [], saldo: "C$ 573,446.85" },
        { cuenta: "Cuota Mensual Resultante", debe: [], haber: [], saldo: "C$ 195,940.00" }
      ]
    },
    {
      titulo: "Caso 4: Análisis de sensibilidad (VPN vs. WACC, Ventas, Costos) para proyecto inmobiliario",
      enunciado: "Un desarrollador evalúa un proyecto de lotes: Inversión C$ 1,200,000.00. Flujos netos esperados 5 años: 400,000; 500,000; 550,000; 500,000; 450,000. WACC base = 18%. Construya tabla de sensibilidad variando WACC (14%, 18%, 22%), Ventas (-10%, Base, +10%) y Costos (+10%, Base, -10%). Identifique variables críticas.",
      explicacion: "1. VPN Base (18%): -1,200,000 + 400,000/1.18 + 500,000/1.18^2 + 550,000/1.18^3 + 500,000/1.18^4 + 450,000/1.18^5 = C$ 154,322.14.\n\nTABLA DE SENSIBILIDAD (VPN en C$):\n| Variable        | -10% / 14%    | Base / 18%    | +10% / 22%    |\n|-----------------|---------------|---------------|---------------|\n| WACC            | 287,410       | 154,322       | 39,876        |\n| Ventas (-10%)   | 39,355        | 154,322       | 269,289       |\n| Costos (+10%)   | 179,489       | 154,322       | 129,155       |\n\n2. Análisis:\n- WACC es variable crítica: al 22% el proyecto apenas es viable (VPN 39,876).\n- Ventas +10% mejora mucho el VPN; -10% lo hace marginal.\n- Costos tienen impacto moderado.\n3. Punto de equilibrio WACC (TIR): ≈ 24.5% (VPN=0).\n4. Decisión: Viable si se mantiene WACC < 22% y ventas no caen > 15%.",
      asiento: [],
      cuentasT: [
        { cuenta: "VPN Base (18%)", debe: [], haber: [], saldo: "C$ 154,322.14" },
        { cuenta: "TIR (Punto Equilibrio)", debe: [], haber: [], saldo: "24.5%" },
        { cuenta: "Variable Más Crítica", debe: [], haber: [], saldo: "WACC (Tasa Descuento)" },
        { cuenta: "Margen Seguridad WACC", debe: [], haber: [], saldo: "6.5 pp (24.5% - 18%)" }
      ]
    },
    {
      titulo: "Caso 5: Decisión Arrendar (Leasing) vs. Comprar con Préstamo usando VPN",
      enunciado: "Una empresa necesita equipo por C$ 600,000.00, vida útil 5 años. Opción A: Comprar con préstamo al 15% anual, 5 años, cuota mensual, valor rescate C$ 50,000. Opción B: Leasing financiero 5 años, cuota mensual C$ 11,500.00, opción de compra final C$ 50,000. Tasa impuesto 30% (Ley 822), depreciación fiscal 20% anual. WACC después de impuesto = 10.5%. Compare VPN de flujos después de impuesto.",
      explicacion: "ANÁLISIS FLUJOS DESPUÉS DE IMPUESTO (k = 10.5% anual = 0.84% mensual):\n\nOPCIÓN A (COMPRAR):\n1. Préstamo: C$ 600,000 al 15% (i=1.25% mes), 60 meses. Cuota R = 14,273.63.\n2. Interés mensual deducible (escudo fiscal 30%). Depreciación fiscal 20% = 120,000/año = 10,000/mes (escudo 30%).\n3. Flujo neto mes = -Cuota + (Interés × 0.30) + (Deprec × 0.30).\n4. Año 5: +Valor rescate 50,000 (ingreso gravado 30%).\n5. VPN_A ≈ C$ -412,000 (costo presente neto).\n\nOPCIÓN B (LEASING):\n1. Cuota fija C$ 11,500/mes (deducible 100% como gasto arrendamiento operativo/financiero).\n2. Escudo fiscal = 11,500 × 0.30 = C$ 3,450/mes.\n3. Flujo neto mes = -11,500 + 3,450 = -8,050.\n4. Opción compra final C$ 50,000 (deducible depreciación futura).\n5. VPN_B ≈ C$ -398,000.\n\nCOMPARACIÓN: VPN_B (-398k) > VPN_A (-412k) => LEASING es MENOS COSTOSO en VPN (diferencia C$ 14,000 a favor).\nDECISIÓN: Arrendar (Leasing) opción B.",
      asiento: [],
      cuentasT: [
        { cuenta: "VPN Comprar (A)", debe: [], haber: [], saldo: "C$ -412,000.00" },
        { cuenta: "VPN Leasing (B)", debe: [], haber: [], saldo: "C$ -398,000.00" },
        { cuenta: "Diferencia a favor Leasing", debe: [], haber: [], saldo: "C$ 14,000.00" },
        { cuenta: "Decisión Óptima", debe: [], haber: [], saldo: "ARRENDAR (Leasing Financiero)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-matfin-u5-q1",
      pregunta: "¿Qué establece el Principio de Equivalencia Financiera?",
      opciones: [
        "Todos los bancos deben ofrecer la misma tasa de interés",
        "Dos flujos de caja son equivalentes si, llevados a una fecha común con una tasa dada, tienen igual valor",
        "El valor del dinero no cambia en el tiempo",
        "Solo se pueden comparar flujos en la misma moneda"
      ],
      respuestaCorrecta: 1,
      explicacion: "La equivalencia significa que moviendo flujos a una Fecha Focal común con una tasa de interés, resultan en el mismo monto."
    },
    {
      id: "bas-matfin-u5-q2",
      pregunta: "¿Cuál es la regla de decisión básica usando VPN?",
      opciones: [
        "Aceptar si VPN < 0",
        "Aceptar si VPN > 0",
        "Aceptar si VPN = 0",
        "Siempre rechazar si VPN ≠ 0"
      ],
      respuestaCorrecta: 1,
      explicacion: "VPN > 0 significa que el proyecto genera valor por encima del costo de capital; VPN < 0 destruye valor."
    },
    {
      id: "bas-matfin-u5-q3",
      pregunta: "Si un proyecto tiene TIR = 22% y el WACC de la empresa = 18%, ¿qué se debe hacer?",
      opciones: [
        "Rechazar el proyecto",
        "Aceptar el proyecto",
        "Es indiferente",
        "Calcular solo el Payback"
      ],
      respuestaCorrecta: 1,
      explicacion: "TIR (22%) > WACC (18%) indica que el proyecto rinde más que el costo de capital; se acepta."
    },
    {
      id: "bas-matfin-u5-q4",
      pregunta: "En una ecuación de valor para reestructurar deudas, ¿qué es la Fecha Focal?",
      opciones: [
        "La fecha de constitución de la empresa",
        "La fecha común elegida para comparar deudas originales y nuevos pagos",
        "El 31 de diciembre del año fiscal",
        "La fecha de vencimiento de la deuda más antigua"
      ],
      respuestaCorrecta: 1,
      explicacion: "La Fecha Focal es el punto de referencia temporal al que se trasladan todos los flujos (capitalizar los anteriores, descontar los posteriores)."
    },
    {
      id: "bas-matfin-u5-q5",
      pregunta: "Al llevar un flujo anterior a la Fecha Focal en interés compuesto, ¿qué operación se aplica?",
      opciones: [
        "Descuento: M / (1 + i)^t",
        "Capitalización: C × (1 + i)^t",
        "Multiplicación simple: C × i × t",
        "División entre (1 - i × t)"
      ],
      respuestaCorrecta: 1,
      explicacion: "Flujos antes de la FF se capitalizan (llevan al futuro) multiplicando por (1 + i)^t."
    },
    {
      id: "bas-matfin-u5-q6",
      pregunta: "¿Qué indica un VPN positivo al evaluar un proyecto de inversión?",
      opciones: [
        "El proyecto destruye valor",
        "El proyecto genera valor por encima del costo de capital",
        "El proyecto recupera la inversión exactamente",
        "La TIR es menor que el WACC"
      ],
      respuestaCorrecta: 1,
      explicacion: "VPN > 0 significa que los flujos descontados al costo de capital superan la inversión inicial; se crea valor."
    },
    {
      id: "bas-matfin-u5-q7",
      pregunta: "En proyectos mutuamente excluyentes, si la TIR y el VPN dan recomendaciones contradictorias, ¿qué criterio prevalece?",
      opciones: [
        "La TIR siempre prevalece",
        "El VPN prevalece como criterio superior",
        "Se promedian ambos",
        "Se elige el de mayor Payback"
      ],
      respuestaCorrecta: 1,
      explicacion: "El VPN es el criterio teóricamente superior porque asume reinversión al costo de capital (realista), mientras que la TIR asume reinversión a la propia TIR (poco realista)."
    },
    {
      id: "bas-matfin-u5-q8",
      pregunta: "¿Qué es el Análisis de Sensibilidad en evaluación de proyectos?",
      opciones: [
        "Calcular la TIR con distintos métodos",
        "Variar supuestos clave (ventas, costos, tasa) y observar impacto en VPN/TIR",
        "Hacer el Payback con distintas tasas",
        "Comparar solo dos escenarios"
      ],
      respuestaCorrecta: 1,
      explicacion: "El análisis de sensibilidad (what-if) cambia variables críticas una a una para ver cuáles afectan más la viabilidad."
    },
    {
      id: "bas-matfin-u5-q9",
      pregunta: "¿Cuál es el principal problema de la TIR en proyectos con flujos no convencionales (cambios de signo múltiples)?",
      opciones: [
        "Siempre da error de cálculo",
        "Puede tener múltiples soluciones matemáticas (múltiples TIR)",
        "No se puede calcular en Excel",
        "Siempre es menor que el WACC"
      ],
      respuestaCorrecta: 1,
      explicacion: "Con cambios de signo en los flujos (ej. - + - +), la ecuación polinomial puede tener varias raíces reales, dando múltiples TIR válidas."
    },
    {
      id: "bas-matfin-u5-q10",
      pregunta: "¿Qué mide el Payback (Período de Recuperación) y cuál es su limitación principal?",
      opciones: [
        "Mide la rentabilidad total; no tiene limitaciones",
        "Mide cuánto tarda en recuperarse la inversión; ignora el valor del dinero en el tiempo y flujos posteriores",
        "Mide la TIR; es siempre exacto",
        "Mide el VPN; es superior al VPN"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Payback simple no descuenta flujos (ignora valor tiempo) y ignora flujos después del recupero. Existe Payback Descontado que corrige lo primero."
    },
    {
      id: "bas-matfin-u5-q11",
      pregunta: "En una reestructuración de deuda, si la Fecha Focal se elige como la fecha del primer nuevo pago, ¿cómo se tratan los pagos posteriores a esa fecha?",
      opciones: [
        "Se capitalizan (llevan al futuro)",
        "Se descuentan (traen al presente/FF)",
        "Se multiplican por la tasa nominal",
        "No se mueven"
      ],
      respuestaCorrecta: 1,
      explicacion: "Flujos posteriores a la Fecha Focal se descuentan (traen al presente) dividiendo por (1+i)^t."
    },
    {
      id: "bas-matfin-u5-q12",
      pregunta: "Para comparar correctamente un préstamo bancario (TCEA 18%) vs. factoring (descuento 6% en 60 días), ¿qué tasa debe usarse como base común?",
      opciones: [
        "La tasa nominal del préstamo (18%)",
        "La tasa del factoring (6%)",
        "La Tasa Efectiva Anual (TEA) de ambos",
        "El promedio simple de ambas tasas"
      ],
      respuestaCorrecta: 2,
      explicacion: "La TEA anualiza ambos costos a una base común (año), permitiendo comparar manzanas con manzanas. Factoring 6% en 60 días ≈ 53% TEA."
    }
  ]
};