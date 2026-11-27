// src/data/materias/basico/costos/unidad4.js
// Nivel Básico - Contabilidad de Costos I: Unidad 4 – Costos Indirectos de Fabricación (CIF)

export const unidad4 = {
  "id": "bas-cost-u4",
  "numero": 4,
  "titulo": "Costos Indirectos de Fabricación: Tasas, Aplicación y Departamentalización",
  "subtitulo": "Naturaleza y clasificación de CIF, tasas predeterminadas (6 bases), sobre/sub-aplicación, contabilización y prorrateo primario/secundario (Método Directo y Escalonado)",
  "tiempoLectura": "45 min",
  "teoria": [
    {
      "tipo": "parrafo",
      "texto": "1. Naturaleza, concepto y clasificación de los Costos Indirectos de Fabricación (CIF)\nLos CIF (también llamados gastos generales de fábrica, carga fabril o factory overhead) comprenden todos los costos de producción excepto materiales directos y mano de obra directa. Incluyen: materiales indirectos (lubricantes, barnices, tornillos), mano de obra indirecta (supervisores, bodegueros, vigilantes, personal de mantenimiento), servicios básicos de planta (electricidad, agua, gas industrial), seguros de maquinaria y edificios, depreciación de activos de fábrica (método lineal, tasas máximas Reglamento Ley 822: edificios 5%, maquinaria 10%, equipos 20%, cómputo 50%), impuestos a la propiedad, alquiler de fábrica y mantenimiento preventivo/correctivo.\nRelaciones clave:\n- Costo Primo = Materiales Directos (MD) + Mano de Obra Directa (MOD)\n- Costo de Conversión = MOD + CIF\nClasificación por comportamiento dentro del rango relevante:\n- CIF Fijos: permanecen constantes en total independientemente del volumen (alquiler de fábrica C$ 15,000/mes, depreciación línea recta C$ 25,000/mes, impuestos prediales).\n- CIF Variables: cambian en proporción directa al volumen de producción (materiales indirectos, mano de obra indirecta por horas extras, comisiones de ventas internas de fábrica).\n- CIF Mixtos o Semivariables: tienen componente fijo y variable (electricidad: cargo fijo + cargo por kWh; mantenimiento: programa fijo + reparaciones por uso; supervisión: salarios base + bonos por producción)."
    },
    {
      "tipo": "parrafo",
      "texto": "2. CIF Real vs. CIF Estimado (Predeterminado) y las 6 Bases de Tasa Predeterminada\nEl CIF Real se conoce solo al cierre del período (facturas pagadas, depreciación contabilizada); para valorar inventarios y costo de ventas oportunamente se usa una Tasa Predeterminada de CIF calculada al inicio del período:\nTasa CIF = CIF Presupuestado (anual o mensual) / Base de Aplicación Presupuestada\nLas 6 bases clásicas:\n1) Base Materiales Directos: (CIF Presup. / MD Presup.) x 100 -> Tasa % sobre costo de MD.\n2) Base Mano de Obra Directa: (CIF Presup. / MOD Presup.) x 100 -> Tasa % sobre costo de MOD.\n3) Base Costo Primo: (CIF Presup. / (MD + MOD) Presup.) x 100 -> Tasa % sobre costo primo.\n4) Base Horas Hombre (HMOD): CIF Presup. / Horas Hombre MOD Presup. -> Tasa C$/hora hombre.\n5) Base Horas Máquina (HM): CIF Presup. / Horas Máquina Presup. -> Tasa C$/hora máquina.\n6) Base Unidades de Producción: CIF Presup. / Unidades Presup. -> Tasa C$/unidad.\nCriterio de selección: usar la base que mejor correlacione con la incidencia real de los CIF (horas máquina en plantas automatizadas, horas hombre en intensivas en mano de obra, costo primo en mix equilibrado)."
    },
    {
      "tipo": "callout",
      "variante": "legal",
      "titulo": "Normativa nicaragüense aplicada a CIF y depreciación de fábrica",
      "texto": "• Ley 822 y Reglamento (Art. 44): Depreciación fiscal obligatoria en línea recta con tasas máximas: edificios 5% (20 años), maquinaria e instalaciones 10% (10 años), equipo de transporte 20% (5 años), mobiliario y equipo de oficina 20% (5 años), equipos de cómputo 50% (2 años). La depreciación de maquinaria de fábrica es CIF fijo y debe capitalizarse en el costo del producto.\n• NIIF PYMES Sección 17 y Sección 4: Los CIF inventariables (incluyendo depreciación fabril) se capitalizan en Producción en Proceso; los CIF no inventariables (ej. depreciación de oficinas administrativas) van a gasto del período.\n• Código de Comercio Arts. 28-48: Los soportes de CIF (facturas de electricidad, contratos de alquiler, pólizas de seguro, actas de depreciación) deben conservarse 10 años foliados y sellados.",
      "citas": ["LCT-ART44", "NIIF-SEC17", "NIIF-SEC4", "CC-ART30"]
    },
    {
      "tipo": "parrafo",
      "texto": "3. Sobre-aplicación y Sub-aplicación del CIF\nAl cierre del período se comparan CIF Reales (incurridos/pagados) vs. CIF Aplicados (Tasa Predeterminada x Base Real Incurrida).\n- Sobre-aplicación (Over-applied): CIF Reales < CIF Aplicados. Se aplicó más CIF del que realmente ocurrió. El saldo acreedor en la cuenta CIF Control se debita (reduce) y se acredita a Costo de Ventas (o se prorratea entre Inventario Final, Producción en Proceso y Costo de Ventas si es material).\n- Sub-aplicación (Under-applied): CIF Reales > CIF Aplicados. Se aplicó menos CIF del real. El saldo deudor en CIF Control se debita a Costo de Ventas (o prorratea).\nLa causa principal es variación en el denominador (volumen real vs. presupuestado) o en el numerador (costos reales vs. estimados)."
    },
    {
      "tipo": "callout",
      "variante": "consejo",
      "titulo": "Claves para minimizar la variación de CIF aplicado",
      "texto": "1. Recalcule tasas predeterminadas cada trimestre si el volumen o la estructura de costos cambian significativamente. 2. Use tasas departamentales (no una sola tasa planta) cuando los productos consuman CIF en proporciones distintas. 3. Separe CIF fijos de variables antes de elegir la base; horas máquina absorbe mejor fijos de depreciación/alquiler; horas hombre absorbe mejor variables de supervisión/energía. 4. Documente y justifique la base elegida ante auditores y DGI.",
      "citas": []
    },
    {
      "tipo": "parrafo",
      "texto": "4. Contabilización de los CIF\nLos CIF reales se acumulan en la cuenta 'Producción en Proceso - Costos Indirectos de Fabricación' (CIF Control, código 12421) mediante asientos:\n- Alquiler fábrica: Debe 12421 / Haber 11131 Bancos.\n- Depreciación maquinaria: Debe 12421 / Haber 1219 Depreciación Acumulada [CR].\n- Seguros fábrica (amortización): Debe 12421 / Haber 1161 Seguros Pagados por Anticipado.\n- Mantenimiento al crédito: Debe 12421 / Haber 2121 Proveedores.\n- Mano de obra indirecta (MOI): Debe 12421 / Haber 21411 Nómina por Distribuir / 21511 INSS Laboral / 21521 IR / 12421 CIF (cargas patronales INSS 22.5%, INATEC 2%, prestaciones 16.66%).\n- Materiales indirectos: Debe 12421 / Haber 11511 Inventario de Materiales y Suministros (salida por requisición).\nAl aplicar CIF a producción: Debe 12321 Producción en Proceso - MOD (si base MOD) o 12321 Producción en Proceso - CIF Aplicado / Haber 12421 CIF Control."
    },
    {
      "tipo": "parrafo",
      "texto": "5. Departamentalización: Prorrateo Primario y Secundario\nCuando se fabrican múltiples productos, los CIF se asignan primero a departamentos de producción y servicio (Prorrateo Primario) y luego los costos de departamentos de servicio se redistribuyen a producción (Prorrateo Secundario) para calcular tasas departamentales precisas.\nMétodo Directo: Asigna costos de departamentos de servicio DIRECTAMENTE a los de producción, IGNORANDO servicios mutuos entre departamentos de servicio. Es simple pero menos preciso.\nMétodo Escalonado (Step-down): Ordena departamentos de servicio por el que atiende a MAYOR NÚMERO de departamentos (incluyendo otros de servicio). Asigna el primero a todos (producción + otros servicio), luego el segundo (ya acumulado) a producción y restantes servicio, SIN RETROCEDER. Es más preciso y aceptado por NIIF.\nEjemplo típico: Dpto. X Mantenimiento (atiende a Y, A, B) se asigna primero; luego Dpto. Y Administración (ya recibió de X, atiende a A, B) se asigna segundo. Resultado: tasas por HMOD o HM departamentales reflejan consumo real de servicios internos."
    }
  ],
  "ejemplos": [
    {
      "titulo": "Caso 1: Cálculo de las 6 tasas predeterminadas de CIF – El Alboroto, S.A.",
      "enunciado": "Presupuesto anual El Alboroto, S.A.: Materiales Directos C$ 1,500,000; Mano de Obra Directa C$ 1,100,000; CIF Presupuestado C$ 900,000; 60,000 Horas Hombre MOD; 50,000 Horas Máquina; 1,800,000 Unidades. Calcule las 6 tasas predeterminadas.",
      "explicacion": "1) Base MD: (900,000 / 1,500,000) x 100 = 60% sobre costo MD.\n2) Base MOD: (900,000 / 1,100,000) x 100 = 81.82% sobre costo MOD.\n3) Base Costo Primo: 900,000 / (1,500,000 + 1,100,000) x 100 = 900,000 / 2,600,000 x 100 = 34.62% sobre costo primo.\n4) Base Horas Hombre: 900,000 / 60,000 = C$ 15.00 por hora hombre.\n5) Base Horas Máquina: 900,000 / 50,000 = C$ 18.00 por hora máquina.\n6) Base Unidades: 900,000 / 1,800,000 = C$ 0.50 por unidad.\nSelección: Si la fábrica es automatizada, use Horas Máquina (C$ 18.00/HM); si intensiva en mano de obra, use Horas Hombre (C$ 15.00/HMOD).",
      "asiento": [
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Presupuesto)", "debe": 900000.00, "haber": 0 },
        { "cuenta": "39999 - CIF Presupuestado (Cuenta Memorándum)", "debe": 0, "haber": 900000.00 }
      ],
      "cuentasT": [
        { "cuenta": "12421 CIF Control (Presup.)", "debe": ["900,000.00"], "haber": [], "saldo": "Deudor: C$ 900,000.00" },
        { "cuenta": "Tasa Base MD", "debe": [], "haber": [], "saldo": "60% sobre MD" },
        { "cuenta": "Tasa Base MOD", "debe": [], "haber": [], "saldo": "81.82% sobre MOD" },
        { "cuenta": "Tasa Base Costo Primo", "debe": [], "haber": [], "saldo": "34.62% sobre Costo Primo" },
        { "cuenta": "Tasa Base HMOD", "debe": [], "haber": [], "saldo": "C$ 15.00 / hora hombre" },
        { "cuenta": "Tasa Base HM", "debe": [], "haber": [], "saldo": "C$ 18.00 / hora máquina" },
        { "cuenta": "Tasa Base Unidades", "debe": [], "haber": [], "saldo": "C$ 0.50 / unidad" }
      ]
    },
    {
      "titulo": "Caso 2: Contabilización completa de CIF reales – El Alboroto, S.A. (mes)",
      "enunciado": "CIF reales incurridos en el mes: alquiler fábrica C$ 15,000 (pagado banco), depreciación maquinaria C$ 25,000, seguro fábrica amortizado C$ 10,000, mantenimiento correctivo al crédito C$ 18,000, mano de obra indirecta (supervisión) C$ 30,000 (neta C$ 22,500 + INSS Lab 7% C$ 2,100 + IR C$ 1,500 + INSS Pat 22.5% C$ 6,750 + INATEC 2% C$ 600 + prestaciones 16.66% C$ 5,000 = total C$ 30,000 aprox.), materiales indirectos requisitados C$ 60,000. Registre todos los asientos.",
      "explicacion": "Asientos individuales:\n1. Alquiler: Debe 12421 C$ 15,000 / Haber 11131 Bancos C$ 15,000.\n2. Depreciación: Debe 12421 C$ 25,000 / Haber 1219 Dep. Acum. Maquinaria C$ 25,000.\n3. Seguro: Debe 12421 C$ 10,000 / Haber 1161 Seguros Pagados Anticipado C$ 10,000.\n4. Mantenimiento: Debe 12421 C$ 18,000 / Haber 2121 Proveedores C$ 18,000.\n5. MOI (supervisión): Debe 12421 C$ 30,000 / Haber 21411 Nómina C$ 22,500 + 21511 INSS Lab C$ 2,100 + 21521 IR C$ 1,500 + 21441 INSS Pat C$ 6,750 + 21451 INATEC C$ 600 + 21431/32 Prest. C$ 5,000.\n6. Materiales indirectos: Debe 12421 C$ 60,000 / Haber 11511 Inventario Materiales C$ 60,000.\nTotal CIF reales mes = C$ 158,000.",
      "asiento": [
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Alquiler)", "debe": 15000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales (Alquiler)", "debe": 0, "haber": 15000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Depreciación)", "debe": 25000.00, "haber": 0 },
        { "cuenta": "12191 - Depreciación Acumulada Maquinaria [CR]", "debe": 0, "haber": 25000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Seguro)", "debe": 10000.00, "haber": 0 },
        { "cuenta": "11611 - Seguros Pagados por Anticipado", "debe": 0, "haber": 10000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Mantenimiento)", "debe": 18000.00, "haber": 0 },
        { "cuenta": "21211 - Proveedores Nacionales (Mantenimiento)", "debe": 0, "haber": 18000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (MOI + Cargas)", "debe": 30000.00, "haber": 0 },
        { "cuenta": "21411 - Nómina por Distribuir (MOI Neta)", "debe": 0, "haber": 22500.00 },
        { "cuenta": "21511 - Retención INSS Laboral 7%", "debe": 0, "haber": 2100.00 },
        { "cuenta": "21521 - Retención IR Laboral", "debe": 0, "haber": 1500.00 },
        { "cuenta": "21441 - INSS Patronal por Pagar 22.5%", "debe": 0, "haber": 6750.00 },
        { "cuenta": "21451 - INATEC Patronal por Pagar 2%", "debe": 0, "haber": 600.00 },
        { "cuenta": "21431 - Vacaciones por Pagar / 21432 Aguinaldo por Pagar", "debe": 0, "haber": 5000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Mat. Indirectos)", "debe": 60000.00, "haber": 0 },
        { "cuenta": "11511 - Inventario de Materiales y Suministros", "debe": 0, "haber": 60000.00 }
      ],
      "cuentasT": [
        { "cuenta": "12421 CIF Control (Total Reales)", "debe": ["158,000.00"], "haber": [], "saldo": "Deudor: C$ 158,000.00" },
        { "cuenta": "11131 Bancos (Alquiler)", "debe": [], "haber": ["15,000.00"], "saldo": "Acreedor: C$ 15,000.00" },
        { "cuenta": "12191 Dep. Acum. Maquinaria", "debe": [], "haber": ["25,000.00"], "saldo": "Acreedor [CR]: C$ 25,000.00" },
        { "cuenta": "11611 Seguros Anticipado", "debe": [], "haber": ["10,000.00"], "saldo": "Acreedor: C$ 10,000.00" },
        { "cuenta": "21211 Proveedores (Manten.)", "debe": [], "haber": ["18,000.00"], "saldo": "Acreedor: C$ 18,000.00" },
        { "cuenta": "21411 Nómina MOI", "debe": [], "haber": ["22,500.00"], "saldo": "Acreedor: C$ 22,500.00" },
        { "cuenta": "11511 Inventario Mat. Ind.", "debe": [], "haber": ["60,000.00"], "saldo": "Acreedor: C$ 60,000.00" }
      ]
    },
    {
      "titulo": "Caso 3: Aplicación de CIF y determinación de Sobre/Sub-aplicación – Textiles Nicarao, S.A.",
      "enunciado": "Textiles Nicarao, S.A. usa tasa predeterminada base Horas Hombre: C$ 20.00/HMOD. Presupuesto: 40,000 HMOD, CIF C$ 800,000. Real del mes: HMOD reales 38,000 horas; CIF reales incurridos C$ 780,000. Calcule CIF aplicados y determine sobre/sub-aplicación.",
      "explicacion": "CIF Aplicados = Tasa Pred. x HMOD Reales = C$ 20.00 x 38,000 = C$ 760,000.\nCIF Reales = C$ 780,000.\nComparación: Reales (C$ 780,000) > Aplicados (C$ 760,000) -> SUB-APLICACIÓN de C$ 20,000.\nAsiento de aplicación a producción: Debe 12321 Producción en Proceso - CIF Aplicado C$ 760,000 / Haber 12421 CIF Control C$ 760,000.\nAsiento de cierre (sub-aplicación): Debe 51111 Costo de Ventas C$ 20,000 / Haber 12421 CIF Control C$ 20,000 (o prorratee si es material).\nSaldo final CIF Control = C$ 780,000 (reales) - C$ 760,000 (aplicados) - C$ 20,000 (cierre) = C$ 0.",
      "asiento": [
        { "cuenta": "12321 - Producción en Proceso - CIF Aplicado (Base HMOD)", "debe": 760000.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control", "debe": 0, "haber": 760000.00 },
        { "cuenta": "51111 - Costo de Ventas (Sub-aplicación CIF)", "debe": 20000.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Control (Cierre sub-aplicación)", "debe": 0, "haber": 20000.00 }
      ],
      "cuentasT": [
        { "cuenta": "12421 CIF Control", "debe": ["780,000.00 (Reales)"], "haber": ["760,000.00 (Aplicados)", "20,000.00 (Cierre)"], "saldo": "C$ 0.00" },
        { "cuenta": "12321 Producción en Proceso - CIF Aplicado", "debe": ["760,000.00"], "haber": [], "saldo": "Deudor: C$ 760,000.00" },
        { "cuenta": "51111 Costo de Ventas (Ajuste)", "debe": ["20,000.00"], "haber": [], "saldo": "Deudor: C$ 20,000.00 (Sub-aplicación)" }
      ]
    },
    {
      "titulo": "Caso 4: Prorrateo Secundario por Método Directo – Cía. Alfa Ltda.",
      "enunciado": "Cía. Alfa Ltda.: Dpto. X Mantenimiento (C$ 8,000,000 costo directo, base pies cuadrados); Dpto. Y Administración (C$ 6,000,000 costo directo, base horas mano de obra). Áreas: Dpto. X 1,000 m2; Dpto. Y 2,000 m2; Dpto. A Máquinas 4,000 m2 (20,000 HMOD); Dpto. B Ensamble 3,000 m2 (30,000 HMOD). Método Directo: asigne X e Y directamente a A y B (ignore X-Y). Calcule costos finales y tasas por HMOD.",
      "explicacion": "Pies cuadrados totales producción = 4,000 (A) + 3,000 (B) = 7,000 m2.\nHoras hombre totales producción = 20,000 (A) + 30,000 (B) = 50,000 HMOD.\nAsignación Dpto. X (C$ 8,000,000) por m2:\n- A Máquinas: (4,000 / 7,000) x 8,000,000 = C$ 4,571,429.\n- B Ensamble: (3,000 / 7,000) x 8,000,000 = C$ 3,428,571.\nAsignación Dpto. Y (C$ 6,000,000) por HMOD:\n- A Máquinas: (20,000 / 50,000) x 6,000,000 = C$ 2,400,000.\n- B Ensamble: (30,000 / 50,000) x 6,000,000 = C$ 3,600,000.\nCostos finales departamentales (asumiendo costos directos A=0, B=0 para el ejemplo):\n- Dpto. A: 4,571,429 + 2,400,000 = C$ 6,971,429. Tasa A = 6,971,429 / 20,000 HMOD = C$ 348.57/HMOD.\n- Dpto. B: 3,428,571 + 3,600,000 = C$ 7,028,571. Tasa B = 7,028,571 / 30,000 HMOD = C$ 234.29/HMOD.",
      "asiento": [
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. A (Mantenimiento)", "debe": 4571429.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. A (Administración)", "debe": 2400000.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. B (Mantenimiento)", "debe": 3428571.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. B (Administración)", "debe": 3600000.00, "haber": 0 },
        { "cuenta": "12421 - CIF Control Dpto. X Mantenimiento (Distribución)", "debe": 0, "haber": 8000000.00 },
        { "cuenta": "12421 - CIF Control Dpto. Y Administración (Distribución)", "debe": 0, "haber": 6000000.00 }
      ],
      "cuentasT": [
        { "cuenta": "Dpto. A Máquinas (Total CIF)", "debe": ["6,971,429.00"], "haber": [], "saldo": "Deudor: C$ 6,971,429.00" },
        { "cuenta": "Dpto. B Ensamble (Total CIF)", "debe": ["7,028,571.00"], "haber": [], "saldo": "Deudor: C$ 7,028,571.00" },
        { "cuenta": "Tasa Dpto. A (HMOD)", "debe": [], "haber": [], "saldo": "C$ 348.57 / HMOD" },
        { "cuenta": "Tasa Dpto. B (HMOD)", "debe": [], "haber": [], "saldo": "C$ 234.29 / HMOD" }
      ]
    },
    {
      "titulo": "Caso 5: Prorrateo Secundario por Método Escalonado – Cía. Alfa Ltda. (mismos datos)",
      "enunciado": "Método Escalonado: Dpto. X Mantenimiento atiende a Y, A, B (3 deptos); Dpto. Y Administración atiende a A, B (2 deptos). Asigne primero X (C$ 8,000,000) a Y, A, B por m2; luego Y (C$ 6,000,000 + recibido de X) a A, B por HMOD. Áreas totales para X: Y=2,000, A=4,000, B=3,000 = 9,000 m2. HMOD para Y: A=20,000, B=30,000 = 50,000 HMOD.",
      "explicacion": "PASO 1: Distribuir Dpto. X (C$ 8,000,000) por m2 (total 9,000 m2):\n- A Dpto. Y: (2,000/9,000) x 8,000,000 = C$ 1,777,778.\n- A Dpto. A: (4,000/9,000) x 8,000,000 = C$ 3,555,556.\n- A Dpto. B: (3,000/9,000) x 8,000,000 = C$ 2,666,667.\nCosto acumulado Dpto. Y = 6,000,000 + 1,777,778 = C$ 7,777,778.\nPASO 2: Distribuir Dpto. Y acumulado (C$ 7,777,778) por HMOD (total 50,000 HMOD):\n- A Dpto. A: (20,000/50,000) x 7,777,778 = C$ 3,111,111.\n- A Dpto. B: (30,000/50,000) x 7,777,778 = C$ 4,666,667.\nCostos FINALES de producción:\n- Dpto. A: 3,555,556 (de X) + 3,111,111 (de Y) = C$ 6,666,667. Tasa A = 6,666,667 / 20,000 = C$ 333.33/HMOD.\n- Dpto. B: 2,666,667 (de X) + 4,666,667 (de Y) = C$ 7,333,334. Tasa B = 7,333,334 / 30,000 = C$ 244.44/HMOD.\nDiferencia vs. Método Directo: El escalonado reconoce que Mantenimiento atiende a Administración, elevando el costo de Y y cambiando la asignación final (A baja de 348.57 a 333.33; B sube de 234.29 a 244.44).",
      "asiento": [
        { "cuenta": "12421 - CIF Dpto. Y (Recibido de X Mantenimiento)", "debe": 1777778.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. A (De X)", "debe": 3555556.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. B (De X)", "debe": 2666667.00, "haber": 0 },
        { "cuenta": "12421 - CIF Control Dpto. X (Distribución total)", "debe": 0, "haber": 8000000.00 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. A (De Y acumulado)", "debe": 3111111.00, "haber": 0 },
        { "cuenta": "12421 - Producción en Proceso - CIF Dpto. B (De Y acumulado)", "debe": 4666667.00, "haber": 0 },
        { "cuenta": "12421 - CIF Control Dpto. Y (Distribución total acumulada)", "debe": 0, "haber": 7777778.00 }
      ],
      "cuentasT": [
        { "cuenta": "Dpto. A Máquinas (Total CIF Escalonado)", "debe": ["6,666,667.00"], "haber": [], "saldo": "Deudor: C$ 6,666,667.00" },
        { "cuenta": "Dpto. B Ensamble (Total CIF Escalonado)", "debe": ["7,333,334.00"], "haber": [], "saldo": "Deudor: C$ 7,333,334.00" },
        { "cuenta": "Tasa Dpto. A Escalonado (HMOD)", "debe": [], "haber": [], "saldo": "C$ 333.33 / HMOD" },
        { "cuenta": "Tasa Dpto. B Escalonado (HMOD)", "debe": [], "haber": [], "saldo": "C$ 244.44 / HMOD" }
      ]
    }
  ],
  "evaluacion": [
    {
      "id": "bas-cost-u4-q1",
      "pregunta": "¿Cuál es la fórmula del Costo Primo y del Costo de Conversión?",
      "opciones": ["Costo Primo = MD + CIF; Costo de Conversión = MOD + MD", "Costo Primo = MD + MOD; Costo de Conversión = MOD + CIF", "Costo Primo = MOD + CIF; Costo de Conversión = MD + MOD", "Costo Primo = CIF + MOD; Costo de Conversión = MD + CIF"],
      "respuestaCorrecta": 1,
      "explicacion": "Costo Primo = Materiales Directos + Mano de Obra Directa (costos trazables directamente). Costo de Conversión = Mano de Obra Directa + CIF (costos para transformar materiales en producto terminado)."
    },
    {
      "id": "bas-cost-u4-q2",
      "pregunta": "¿Cómo se clasifican los Costos Indirectos de Fabricación según su comportamiento?",
      "opciones": ["Directos, Indirectos, Mixtos", "Fijos, Variables, Mixtos (Semivariables)", "Productivos, No productivos, Administrativos", "Reales, Estimados, Presupuestados"],
      "respuestaCorrecta": 1,
      "explicacion": "CIF Fijos (constantes en total: alquiler, depreciación línea recta), CIF Variables (proporcionales al volumen: materiales indirectos), CIF Mixtos/Semivariables (parte fija + parte variable: electricidad, mantenimiento)."
    },
    {
      "id": "bas-cost-u4-q3",
      "pregunta": "¿Cuál de las siguientes NO es una de las 6 bases clásicas para calcular la tasa predeterminada de CIF?",
      "opciones": ["Base Materiales Directos (% sobre costo MD)", "Base Horas Máquina (C$/hora máquina)", "Base Utilidad Bruta (% sobre ventas)", "Base Unidades de Producción (C$/unidad)"],
      "respuestaCorrecta": 2,
      "explicacion": "Las 6 bases son: 1) Materiales Directos, 2) Mano de Obra Directa, 3) Costo Primo, 4) Horas Hombre, 5) Horas Máquina, 6) Unidades de Producción. La utilidad bruta no es base de aplicación de CIF."
    },
    {
      "id": "bas-cost-u4-q4",
      "pregunta": "Si CIF Reales = C$ 780,000 y CIF Aplicados = C$ 760,000, ¿qué ocurre y cuánto?",
      "opciones": ["Sobre-aplicación de C$ 20,000", "Sub-aplicación de C$ 20,000", "No hay variación", "Sub-aplicación de C$ 1,540,000"],
      "respuestaCorrecta": 1,
      "explicacion": "Reales (780,000) > Aplicados (760,000) = Sub-aplicación. Diferencia = C$ 20,000. Se debe debitar a Costo de Ventas (o prorratear) para cerrar la cuenta CIF Control."
    },
    {
      "id": "bas-cost-u4-q5",
      "pregunta": "En la contabilización de CIF reales, ¿qué cuenta se debita por la depreciación de maquinaria de fábrica?",
      "opciones": ["1219 Depreciación Acumulada [CR]", "12421 Producción en Proceso - CIF Control", "51111 Costo de Ventas", "61311 Gastos Financieros"],
      "respuestaCorrecta": 1,
      "explicacion": "La depreciación de maquinaria de fábrica es CIF fijo inventariable: Debe 12421 CIF Control / Haber 1219 Depreciación Acumulada [CR]. Se capitaliza en el costo del producto."
    },
    {
      "id": "bas-cost-u4-q6",
      "pregunta": "¿Cuál es la diferencia clave entre el Método Directo y el Método Escalonado en el prorrateo secundario?",
      "opciones": ["El Directo usa horas máquina; el Escalonado usa horas hombre", "El Directo ignora servicios entre departamentos de servicio; el Escalonado los reconoce en secuencia", "El Directo es obligatorio por NIIF; el Escalonado es opcional", "El Directo prorratea solo fijos; el Escalonado solo variables"],
      "respuestaCorrecta": 1,
      "explicacion": "Método Directo: asigna costos de dptos. de servicio directamente a producción, ignorando servicios mutuos entre dptos. de servicio. Método Escalonado: ordena dptos. de servicio y asigna en secuencia, reconociendo servicios a otros dptos. de servicio sin retroceder."
    },
    {
      "id": "bas-cost-u4-q7",
      "pregunta": "En el Método Escalonado, ¿qué departamento de servicio se asigna primero?",
      "opciones": ["El de menor costo directo", "El que atiende a mayor número de departamentos (incluyendo otros de servicio)", "El de mayor costo directo", "El que solo atiende a producción"],
      "respuestaCorrecta": 1,
      "explicacion": "Se asigna primero el departamento de servicio que presta servicios al mayor número de departamentos (producción + otros de servicio). Ej: Mantenimiento atiende a Administración, Máquinas y Ensamble (3), mientras Administración solo atiende a Máquinas y Ensamble (2)."
    },
    {
      "id": "bas-cost-u4-q8",
      "pregunta": "Cía. Alfa Ltda.: Dpto. X C$ 8,000,000 base m2 (total 9,000 m2: Y=2,000, A=4,000, B=3,000). ¿Cuánto de X se asigna a Dpto. Y por Método Escalonado?",
      "opciones": ["C$ 1,777,778", "C$ 3,555,556", "C$ 2,666,667", "C$ 888,889"],
      "respuestaCorrecta": 0,
      "explicacion": "(2,000 m2 Y / 9,000 m2 total) x C$ 8,000,000 = C$ 1,777,778. Este monto se suma al costo directo de Y antes de distribuir Y a producción."
    },
    {
      "id": "bas-cost-u4-q9",
      "pregunta": "Al cerrar una sub-aplicación de CIF no material, ¿qué cuenta se debita?",
      "opciones": ["12421 CIF Control", "51111 Costo de Ventas", "12321 Producción en Proceso", "31111 Capital Social"],
      "respuestaCorrecta": 1,
      "explicacion": "La sub-aplicación (CIF Reales > Aplicados) aumenta el costo real del período. Si no es material, se debita directamente a Costo de Ventas (51111) y se acredita 12421 CIF Control para cerrarla en cero."
    },
    {
      "id": "bas-cost-u4-q10",
      "pregunta": "¿Qué tasa de depreciación fiscal (Ley 822 Art. 44) aplica a maquinaria industrial de fábrica en Nicaragua?",
      "opciones": ["5% (20 años)", "10% (10 años)", "20% (5 años)", "50% (2 años)"],
      "respuestaCorrecta": 1,
      "explicacion": "Maquinaria e instalaciones industriales: 10% anual (vida útil 10 años) según Art. 44 Reglamento Ley 822. Edificios 5%, vehículos/mobiliario 20%, equipos cómputo 50%."
    },
    {
      "id": "bas-cost-u4-q11",
      "pregunta": "Si se usa la Base Horas Hombre para aplicar CIF y las horas reales son MENORES a las presupuestadas, ¿qué ocurrirá típicamente?",
      "opciones": ["Sobre-aplicación de CIF", "Sub-aplicación de CIF", "Aplicación exacta", "No se puede determinar"],
      "respuestaCorrecta": 1,
      "explicacion": "Horas reales < Horas presupuestadas -> Base real menor -> CIF Aplicados (Tasa x Horas Reales) < CIF Presupuestado. Si los CIF reales no bajan igual, habrá Sub-aplicación (reales > aplicados)."
    },
    {
      "id": "bas-cost-u4-q12",
      "pregunta": "¿A qué cuenta se acredita la salida de materiales indirectos del almacén hacia producción?",
      "opciones": ["11511 Inventario de Materiales y Suministros", "12421 Producción en Proceso - CIF", "21211 Proveedores", "51111 Costo de Ventas"],
      "respuestaCorrecta": 0,
      "explicacion": "Los materiales indirectos (lubricantes, tornillos) salen del almacén 11511 mediante requisición: Debe 12421 CIF Control / Haber 11511 Inventario de Materiales y Suministros."
    }
  ]
};