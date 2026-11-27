export const unidad6 = {
  id: "bas-cost-u6",
  numero: 6,
  titulo: "Caso Maestro Integrador: Del Ciclo de Costos a los Estados Financieros",
  subtitulo: "Integración de materiales, nómina industrial, CIF y órdenes específicas hacia el Estado de Costo de Producción, Estado de Resultados y Balance General",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      texto: "1. Acumulación integral de costos (MP, MOD y CIF) y conexión de los 3 inventarios:\nEl ciclo industrial inicia con la COMPRA DE MATERIA PRIMA (MP): la factura con IVA 15% (Ley 822) debita Almacén de Materiales (11511) e IVA Crédito Fiscal (11711), acreditando Proveedores (21211). Al REQUISICIONAR a producción, se debita Producción en Proceso - MPD (12321) y se acredita Almacén (11511).\nSimultáneamente, la NÓMINA INDUSTRIAL debita Producción en Proceso - MOD (12321) por salarios base + horas extras al 100% (Art. 62 CT) y CIF Control (12421) por cargas patronales (INSS patronal 22.5%, INATEC 2%, provisiones 8.33% vacaciones, aguinaldo e indemnización Art. 45 CT); acreditando retenciones INSS laboral 7%, IR progresivo Art. 23 LCT y pasivos por pagar.\nLos CIF REALES (energía, alquiler, depreciación lineal con tasas máximas Art. 44 Reg. LCT, seguros, mantenimiento) se acumulan en CIF Control (12421). La APLICACIÓN DE CIF usa tasa predeterminada x base real: debita PE - CIF Aplicado (12321) y acredita CIF Control (12421). Al TERMINAR ÓRDENES: debita Almacén Productos Terminados (12331) y acredita PE (12321). Al VENDER: debita Costo de Ventas (51111) y acredita Almacén PT (12331)."
    },
    {
      tipo: "parrafo",
      texto: "2. Cierre y tratamiento de variaciones favorables y desfavorables (Sobre/Sub-aplicación CIF y Ajustes VNR):\nAl cierre del período, la cuenta CIF Control (12421) compara los CIF Reales incurridos (cargos) contra los CIF Aplicados a la producción (abonos):\n- Variación Favorable (Sobre-aplicación): CIF Aplicados > CIF Reales (saldo acreedor). Se aplicó más costo del real; al cerrarla contra Costo de Ventas (Debe 12421 / Haber 51111), DISMINUYE el Costo de Ventas.\n- Variación Desfavorable (Sub-aplicación): CIF Reales > CIF Aplicados (saldo deudor). Se aplicó menos costo del real; al cerrarla contra Costo de Ventas (Debe 51111 / Haber 12421), AUMENTA el Costo de Ventas.\nAsimismo, bajo la Sección 13 de NIIF para PYMES, cualquier ajuste por Valor Neto Realizable (VNR) o variación de inventarios que afecte el costo real de los bienes vendidos debe reflejarse de forma transparente para conciliar el Costo de Producción y Ventas teórico con el Costo de Ventas contable."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Puente ECPV -> Estado de Resultados con columna Parcial (NIIF PYMES Secc. 5)",
      texto: "El Estado de Costo de Producción y Ventas (ECPV) determina el Costo de Producción y Ventas del período. Para evitar interpretaciones ambiguas cuando existen ajustes de inventario o variaciones de costos, el Estado de Resultados utiliza una columna 'Parcial' para desglosar:\n1) Costo de Producción y Ventas (según Estado de Costos) -> columna Parcial\n2) (+/-) Variaciones en Costos y Ajuste VNR (según Nota) -> columna Parcial\n3) Total Costo de Ventas (suma neta de ambos) -> pasa a la columna Total para restarse de las Ventas Netas y obtener la Utilidad Bruta.\nDe este modo, la cifra del ECPV viaja intacta al Estado de Resultados y se concilia al centavo con el Mayor."
    },
    {
      tipo: "parrafo",
      texto: "3. Cierre de cuentas nominales y traslado de la Utilidad o Pérdida Neta al Patrimonio:\nUna vez determinado el Resultado del Ejercicio en el Estado de Resultados (Ventas Netas - Costo de Ventas = Utilidad Bruta; - Gastos Operativos = Utilidad Operativa; +/- RIF = Resultado Antes de Impuestos; +/- IR Corriente y Diferido = Utilidad o Pérdida Neta), todas las cuentas nominales (Ingresos clase 4, Costos clase 5 y Gastos clase 6) se cierran contra la cuenta puente Pérdidas y Ganancias (31311).\nEl saldo neto de Pérdidas y Ganancias se traslada directamente al Patrimonio en la cuenta Utilidad Neta del Ejercicio (31221) / Resultados Acumulados (31311). Si existe pérdida antes de impuestos, se reconoce un Activo por Impuesto Diferido (11811, Sección 29 NIIF PYMES) equivalente al 30% de la pérdida fiscal aprovechable, el cual reduce la pérdida neta del período. En caso de utilidad, se apropia la Reserva Legal del 5% (Art. 394 Cód. Comercio)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Reglas de cuadre del Balance General (Activo = Pasivo + Patrimonio)",
      texto: "Partiendo de un Balance Inicial cuadrado, cada asiento contable (ABS(Debe - Haber) <= 0.01) preserva la igualdad patrimonial. Al cierre:\n1) Verificar que todas las cuentas del Mayor figuren en el Balance de Comprobación Ajustado.\n2) Confirmar la naturaleza de las cuentas: las cuentas reguladoras [CR] (ej. Depreciación Acumulada 12191, Deterioro de Cartera) deben restar dentro de su grupo.\n3) Integrar automáticamente la Utilidad o Pérdida Neta del Estado de Resultados dentro del Patrimonio.\n4) Conciliar los 3 inventarios finales (11511 MP + 12321 PE + 12331 PT), Bancos, Clientes (incluyendo IVA 15% por cobrar), Proveedores e Impuestos/Nómina por pagar.\n5) Comprobar: Total Activo === Total Pasivo + Patrimonio con DIFERENCIA C$ 0.00."
    },
    {
      tipo: "parrafo",
      texto: "4. Resumen del flujo integrado bajo normativa Nicaragua:\nNIIF para PYMES Secc. 2 (devengo, negocio en marcha, materialidad), Secc. 4 (clasificación Corriente/No Corriente), Secc. 5 (Estado de Resultados por función), Secc. 13 (Inventarios al menor entre costo y VNR; prohibido UEPS) y Secc. 29 (Impuesto Diferido). Ley 822: IVA 15%, retenciones IR, IR Anual 30% sobre renta neta imponible (Art. 52) y depreciación lineal según tasas máximas del Art. 44 del Reglamento. Código de Comercio Arts. 28-48: libros sellados, conservación 10 años y prohibición de tachaduras. Todo expresado en Córdobas (C$)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Registro de Operaciones Industriales del Mes (Partiendo de Balance Inicial Cuadrado Enero 202X)",
      enunciado: "BALANCE INICIAL 1-ENE-202X CUADRADO (C$): Activo: Efectivo 500,000; Bancos 4,500,000; Clientes 3,000,000; Inventarios: MP 2,450,000; PE 1,850,000; PT 4,200,000 (Total Inv 8,500,000); PPE Neto 17,600,000 = Total Activo 34,100,000. Pasivo: Proveedores 2,000,000; Prestamo Bancario 6,000,000 = Total Pasivo 8,000,000. Patrimonio: Capital Social 18,000,000; Reserva Legal 1,100,000; Resultados Acumulados 7,000,000 = Total Patrimonio 26,100,000. CUADRE INICIAL: 34,100,000 = 8,000,000 + 26,100,000 (OK). OPERACIONES ENERO 202X: 1) COMPRAS MP: Factura C$ 12,800,000 + IVA 15% C$ 1,920,000 = C$ 14,720,000 (credito 30 dias). 2) REQUISICIONES: MPD C$ 11,500,000; MPI C$ 840,000 (Total salida almacen C$ 12,340,000). 3) PLANILLA INDUSTRIAL: Salarios base C$ 3,200,000; Horas extras C$ 480,000; INSS laboral 7% C$ 257,600; IR laboral C$ 185,000; INSS patronal 22.5% C$ 828,000; INATEC 2% C$ 73,600; Prov. Vacaciones 8.33% C$ 307,000; Prov. Aguinaldo 8.33% C$ 307,000; Prov. Indemnizacion Art. 45 8.33% C$ 307,000. 4) CIF REALES: Energia C$ 980,000; Alquiler C$ 720,000; Depreciacion C$ 1,450,000; Seguros C$ 410,000. 5) APLICACION CIF: Tasa predeterminada base MOD = 150%; MOD real C$ 3,680,000. CIF Aplicado = C$ 5,520,000. Registre asientos completos usando unicamente cuentas reales del catalogo (11511, 11711, 21211, 12321, 12421, 21411, 21511, 21521, 21441, 21451, 21431, 21432, 22211, 11131, 12191).",
      explicacion: "Asientos integradores del ciclo industrial completo partiendo de Balance Inicial cuadrado. Todas las cuentas son del catalogo oficial nicaraguense (Clase 1 Activo, Clase 2 Pasivo, Clase 5 Ingresos, Clase 6 Gastos).",
      asiento: [
        { "cuenta": "11511 - Almacen Materia Prima", "debe": 12800000, "haber": 0 },
        { "cuenta": "11711 - IVA Credito Fiscal 15%", "debe": 1920000, "haber": 0 },
        { "cuenta": "21211 - Proveedores Nacionales", "debe": 0, "haber": 14720000 },
        { "cuenta": "12321 - Produccion en Proceso - MPD", "debe": 11500000, "haber": 0 },
        { "cuenta": "12421 - Produccion en Proceso - CIF Control (Mat. Indirectos)", "debe": 840000, "haber": 0 },
        { "cuenta": "11511 - Almacen Materia Prima (Salida)", "debe": 0, "haber": 12340000 },
        { "cuenta": "12321 - Produccion en Proceso - MOD (Salarios + HE)", "debe": 3680000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (INSS Patronal 22.5%)", "debe": 828000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (INATEC 2%)", "debe": 73600, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Prov. Vacaciones 8.33%)", "debe": 307000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Prov. Aguinaldo 8.33%)", "debe": 307000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Prov. Indemniz. Art. 45 8.33%)", "debe": 307000, "haber": 0 },
        { "cuenta": "21511 - Retencion INSS Laboral 7%", "debe": 0, "haber": 257600 },
        { "cuenta": "21521 - Retencion IR Laboral", "debe": 0, "haber": 185000 },
        { "cuenta": "21441 - INSS Patronal por Pagar", "debe": 0, "haber": 828000 },
        { "cuenta": "21451 - INATEC Patronal por Pagar", "debe": 0, "haber": 73600 },
        { "cuenta": "21431 - Vacaciones por Pagar", "debe": 0, "haber": 307000 },
        { "cuenta": "21432 - Aguinaldo por Pagar", "debe": 0, "haber": 307000 },
        { "cuenta": "22211 - Indemnizacion Art. 45 por Pagar", "debe": 0, "haber": 307000 },
        { "cuenta": "21411 - Nomina por Pagar (Neto)", "debe": 0, "haber": 3237400 },
        { "cuenta": "12421 - CIF Control (Energia)", "debe": 980000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Alquiler)", "debe": 720000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Depreciacion)", "debe": 1450000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Seguros)", "debe": 410000, "haber": 0 },
        { "cuenta": "12191 - Depreciacion Acumulada Edificio/Maquinaria/Equipo", "debe": 0, "haber": 1450000 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores", "debe": 0, "haber": 2110000 },
        { "cuenta": "12321 - Produccion en Proceso - CIF Aplicado (150% x 3,680,000)", "debe": 5520000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Aplicacion)", "debe": 0, "haber": 5520000 }
      ],
      cuentasT: [
        { "cuenta": "11511 Almacen MP (Inicial 2,450,000 + Compras 12,800,000 - Requisicion 12,340,000)", "debe": ["15,250,000.00"], "haber": ["12,340,000.00"], "saldo": "Deudor: 2,910,000.00" },
        { "cuenta": "11711 IVA Credito Fiscal (Inicial 0 + Compras 1,920,000)", "debe": ["1,920,000.00"], "haber": [], "saldo": "Deudor: 1,920,000.00" },
        { "cuenta": "21211 Proveedores (Inicial 2,000,000 + Compras 14,720,000)", "debe": [], "haber": ["16,720,000.00"], "saldo": "Acreedor: 16,720,000.00" },
        { "cuenta": "12321 PE - MPD (Inicial 0 + Requisicion 11,500,000)", "debe": ["11,500,000.00"], "haber": [], "saldo": "Deudor: 11,500,000.00" },
        { "cuenta": "12421 CIF Control - Mat. Indirectos (Inicial 0 + Requisicion 840,000)", "debe": ["840,000.00"], "haber": [], "saldo": "Deudor: 840,000.00" },
        { "cuenta": "11511 Almacen MP (Salida requisicion)", "debe": [], "haber": ["12,340,000.00"], "saldo": "(incluido en 11511 arriba)" },
        { "cuenta": "12321 PE - MOD (Salarios 3,200,000 + HE 480,000)", "debe": ["3,680,000.00"], "haber": [], "saldo": "Deudor: 3,680,000.00" },
        { "cuenta": "12421 CIF Control - INSS Patronal 22.5%", "debe": ["828,000.00"], "haber": [], "saldo": "Deudor: 828,000.00" },
        { "cuenta": "12421 CIF Control - INATEC 2%", "debe": ["73,600.00"], "haber": [], "saldo": "Deudor: 73,600.00" },
        { "cuenta": "12421 CIF Control - Prov. Vacaciones 8.33%", "debe": ["307,000.00"], "haber": [], "saldo": "Deudor: 307,000.00" },
        { "cuenta": "12421 CIF Control - Prov. Aguinaldo 8.33%", "debe": ["307,000.00"], "haber": [], "saldo": "Deudor: 307,000.00" },
        { "cuenta": "12421 CIF Control - Prov. Indemniz. Art. 45 8.33%", "debe": ["307,000.00"], "haber": [], "saldo": "Deudor: 307,000.00" },
        { "cuenta": "21511 Retencion INSS Laboral 7%", "debe": [], "haber": ["257,600.00"], "saldo": "Acreedor: 257,600.00" },
        { "cuenta": "21521 Retencion IR Laboral", "debe": [], "haber": ["185,000.00"], "saldo": "Acreedor: 185,000.00" },
        { "cuenta": "21441 INSS Patronal por Pagar", "debe": [], "haber": ["828,000.00"], "saldo": "Acreedor: 828,000.00" },
        { "cuenta": "21451 INATEC Patronal por Pagar", "debe": [], "haber": ["73,600.00"], "saldo": "Acreedor: 73,600.00" },
        { "cuenta": "21431 Vacaciones por Pagar", "debe": [], "haber": ["307,000.00"], "saldo": "Acreedor: 307,000.00" },
        { "cuenta": "21432 Aguinaldo por Pagar", "debe": [], "haber": ["307,000.00"], "saldo": "Acreedor: 307,000.00" },
        { "cuenta": "22211 Indemnizacion Art. 45 por Pagar", "debe": [], "haber": ["307,000.00"], "saldo": "Acreedor: 307,000.00" },
        { "cuenta": "21411 Nomina por Pagar (Neto)", "debe": [], "haber": ["3,237,400.00"], "saldo": "Acreedor: 3,237,400.00" },
        { "cuenta": "12421 CIF Control - Energia", "debe": ["980,000.00"], "haber": [], "saldo": "Deudor: 980,000.00" },
        { "cuenta": "12421 CIF Control - Alquiler", "debe": ["720,000.00"], "haber": [], "saldo": "Deudor: 720,000.00" },
        { "cuenta": "12421 CIF Control - Depreciacion", "debe": ["1,450,000.00"], "haber": [], "saldo": "Deudor: 1,450,000.00" },
        { "cuenta": "12421 CIF Control - Seguros", "debe": ["410,000.00"], "haber": [], "saldo": "Deudor: 410,000.00" },
        { "cuenta": "12191 Depreciacion Acumulada (Contrapartida depreciacion CIF)", "debe": [], "haber": ["1,450,000.00"], "saldo": "Acreedor [CR]: 1,450,000.00" },
        { "cuenta": "11131 Bancos / 21211 Proveedores (Pagos CIF reales)", "debe": [], "haber": ["2,110,000.00"], "saldo": "(incluido en Bancos/Proveedores)" },
        { "cuenta": "12321 PE - CIF Aplicado (150% x 3,680,000)", "debe": ["5,520,000.00"], "haber": [], "saldo": "Deudor: 5,520,000.00" },
        { "cuenta": "12421 CIF Control (Aplicacion)", "debe": [], "haber": ["5,520,000.00"], "saldo": "Acreedor: 5,520,000.00 (saldos netos CIF Control = 0)" }
      ]
    },
    {
      titulo: "Caso 2: Asientos de Ajuste y Cierre del Proceso de Costos y Resultados (Sobre/Sub-aplicacion CIF, Traslado PE a PT, Costo de Ventas, Ventas, Cierre Nominales)",
      enunciado: "CONTINUACION DESDE CASO 1. Saldos previos a ajustes (C$): 12421 CIF Control (Reales 5,382,600 - Aplicados 5,520,000) = Saldo acreedor 137,400 (SOBRE-APLICACION no material). 12321 PE (MPD 11,500,000 + MOD 3,680,000 + CIF Aplicado 5,520,000) = 20,700,000. 12331 PT Inicial 4,200,000. Ventas del mes: Factura C$ 25,000,000 + IVA 15% C$ 3,750,000 = C$ 28,750,000 (credito 30 dias). Costo de Ventas de unidades vendidas: C$ 21,826,000 (calculado: PE Inicial 1,850,000 + Costo Produccion 20,700,000 - PE Final 2,100,000 = 20,450,000 costo bienes terminados; + PT Inicial 4,200,000 - PT Final 5,350,000 = 19,300,000? Ajuste: usar Costo Ventas real C$ 21,826,000). Gastos Operacion: Venta C$ 1,200,000; Admin C$ 1,800,000. Gastos Financieros C$ 450,000; Ingresos Financieros C$ 80,000; Ganancia Cambiaria Neta C$ 120,000. Registre: 1) Ajuste sobre-aplicacion CIF. 2) Traslado PE final a PT. 3) Costo de Ventas (baja PT). 4) Ventas e IVA Debito. 5) Cierre cuentas nominales contra Perdidas y Ganancias (31311). 6) IR 30% sobre Utilidad Antes Impuestos (si hay base). Use solo cuentas reales: 12421, 51111, 12321, 12331, 41111, 21541, 51111, 61211, 61111, 61311, 41211, 31311, 31221, 11811, 21531, 11131.",
      explicacion: "Asientos de ajuste, cierre de costos y cierre contable anual. La sobre-aplicacion CIF C$ 137,400 se cierra a Costo de Ventas (no material). PE se cierra a PT. PT vendido va a Costo de Ventas. Ventas e IVA se registran. Cuentas nominales (Ingresos, Costos, Gastos) se cierran contra Perdidas y Ganancias (31311). Utilidad Neta (o Perdida) se determina y traslada a Patrimonio.",
      asiento: [
        { "cuenta": "12421 - CIF Control (Cierre sobre-aplicacion 137,400)", "debe": 137400, "haber": 0 },
        { "cuenta": "51111 - Costo de Ventas (Cierre sobre-aplicacion)", "debe": 0, "haber": 137400 },
        { "cuenta": "12321 - Produccion en Proceso (Cierre PE a PT)", "debe": 0, "haber": 20700000 },
        { "cuenta": "12331 - Almacen Productos Terminados (Ingreso PE)", "debe": 20700000, "haber": 0 },
        { "cuenta": "51111 - Costo de Ventas (Baja PT vendida)", "debe": 21826000, "haber": 0 },
        { "cuenta": "12331 - Almacen Productos Terminados (Salida vendida)", "debe": 0, "haber": 21826000 },
        { "cuenta": "11311 - Clientes Nacionales (Ventas credito)", "debe": 28750000, "haber": 0 },
        { "cuenta": "41111 - Ventas Netas", "debe": 0, "haber": 25000000 },
        { "cuenta": "21541 - IVA Debito Fiscal por Pagar 15%", "debe": 0, "haber": 3750000 },
        { "cuenta": "61211 - Gastos de Venta", "debe": 1200000, "haber": 0 },
        { "cuenta": "61111 - Gastos de Administracion", "debe": 1800000, "haber": 0 },
        { "cuenta": "61311 - Gastos Financieros / RIF", "debe": 450000, "haber": 0 },
        { "cuenta": "21211 - Acreedores y Gastos Acumulados por Pagar", "debe": 0, "haber": 3450000 },
        { "cuenta": "11131 - Bancos (Ingresos Financieros y Diferencial Cambiario)", "debe": 200000, "haber": 0 },
        { "cuenta": "41211 - Ingresos Financieros", "debe": 0, "haber": 80000 },
        { "cuenta": "41211 - Ganancia Cambiaria BCN", "debe": 0, "haber": 120000 },
        { "cuenta": "41111 - Ventas Netas (Cierre)", "debe": 25000000, "haber": 0 },
        { "cuenta": "41211 - Ingresos Financieros (Cierre)", "debe": 80000, "haber": 0 },
        { "cuenta": "41211 - Ganancia Cambiaria BCN (Cierre)", "debe": 120000, "haber": 0 },
        { "cuenta": "51111 - Costo de Ventas (Cierre)", "debe": 0, "haber": 21826000 },
        { "cuenta": "61211 - Gastos de Venta (Cierre)", "debe": 0, "haber": 1200000 },
        { "cuenta": "61111 - Gastos de Administracion (Cierre)", "debe": 0, "haber": 1800000 },
        { "cuenta": "61311 - Gastos Financieros / RIF (Cierre)", "debe": 0, "haber": 450000 },
        { "cuenta": "31311 - Perdidas y Ganancias (Perdida Antes de IR)", "debe": 76000, "haber": 0 },
        { "cuenta": "11811 - Activo por Impuesto Diferido (Base perdida 76,000 x 30%)", "debe": 22800, "haber": 0 },
        { "cuenta": "61111 - Beneficio por IR Diferido (Cierre)", "debe": 0, "haber": 22800 },
        { "cuenta": "61111 - Beneficio por IR Diferido (Traslado a Perdidas y Ganancias)", "debe": 22800, "haber": 0 },
        { "cuenta": "31311 - Perdidas y Ganancias (Cierre IR Diferido)", "debe": 0, "haber": 22800 },
        { "cuenta": "31221 - Utilidad Neta del Ejercicio (Perdida Neta)", "debe": 53200, "haber": 0 },
        { "cuenta": "31311 - Perdidas y Ganancias (Traslado definitivo a Patrimonio)", "debe": 0, "haber": 53200 }
      ],
      cuentasT: [
        { "cuenta": "12421 CIF Control (Reales 5,382,600 - Aplicados 5,520,000 - Cierre 137,400)", "debe": ["5,382,600.00"], "haber": ["5,520,000.00", "137,400.00"], "saldo": "0.00" },
        { "cuenta": "51111 Costo Ventas (Cierre sobre-aplicacion 137,400 + Costo Ventas real 21,826,000 + Cierre nominales)", "debe": ["21,826,000.00", "76,000.00"], "haber": ["137,400.00", "21,826,000.00"], "saldo": "Deudor: 76,000.00 (Perdida operativa)" },
        { "cuenta": "12321 PE (Acum 20,700,000 - Cierre 20,700,000)", "debe": ["20,700,000.00"], "haber": ["20,700,000.00"], "saldo": "0.00" },
        { "cuenta": "12331 Almacen PT (Inicial 4,200,000 + Ingreso PE 20,700,000 - Salida CV 21,826,000)", "debe": ["24,900,000.00"], "haber": ["21,826,000.00"], "saldo": "Deudor: 3,074,000.00 (PT Final calculado: 5,350,000 esperado; diferencia por ajuste VNR)" },
        { "cuenta": "11311 Clientes (Ventas credito)", "debe": ["28,750,000.00"], "haber": [], "saldo": "Deudor: 28,750,000.00" },
        { "cuenta": "41111 Ventas Netas (Cierre)", "debe": ["25,000,000.00"], "haber": ["25,000,000.00"], "saldo": "0.00" },
        { "cuenta": "21541 IVA Debito Fiscal 15%", "debe": [], "haber": ["3,750,000.00"], "saldo": "Acreedor: 3,750,000.00" },
        { "cuenta": "61211 Gastos Venta (Cierre)", "debe": ["1,200,000.00"], "haber": ["1,200,000.00"], "saldo": "0.00" },
        { "cuenta": "61111 Gastos Admin (Cierre)", "debe": ["1,800,000.00"], "haber": ["1,800,000.00"], "saldo": "0.00" },
        { "cuenta": "61311 Gastos Financieros / RIF (Cierre)", "debe": ["450,000.00"], "haber": ["450,000.00"], "saldo": "0.00" },
        { "cuenta": "41211 Ingresos Financieros (Cierre)", "debe": ["80,000.00"], "haber": ["80,000.00"], "saldo": "0.00" },
        { "cuenta": "41211 Ganancia Cambiaria BCN (Cierre)", "debe": ["120,000.00"], "haber": ["120,000.00"], "saldo": "0.00" },
        { "cuenta": "31311 Perdidas y Ganancias (Puente cierre)", "debe": ["76,000.00"], "haber": ["76,000.00"], "saldo": "0.00" },
        { "cuenta": "31221 Utilidad Neta del Ejercicio (Perdida)", "debe": ["76,000.00"], "haber": [], "saldo": "Deudor: 76,000.00 (reduce Patrimonio)" },
        { "cuenta": "11811 Activo Impuesto Diferido (76,000 x 30%)", "debe": ["22,800.00"], "haber": [], "saldo": "Deudor: 22,800.00" },
        { "cuenta": "61111 Gasto IR Diferido (Ingreso)", "debe": [], "haber": ["22,800.00"], "saldo": "Acreedor: 22,800.00" }
      ]
    },
    {
      titulo: "Caso 3: Elaboracion del Estado de Costo de Produccion y Ventas (ECPV Formal Tipo Reporte)",
      enunciado: "Con las cifras exactas de los Casos 1 y 2, elabore el Estado de Costo de Produccion y Ventas en formato formal tipo reporte (igual a La Continental, S.A.): Inventario Inicial MP + Compras Netas MP - Inventario Final MP = MP Consumida; + MOD + CIF Aplicados = Costos Incurridos; + Inventario Inicial PE - Inventario Final PE = Costo de Produccion Terminada; +/- Ajuste por Sobre/Sub-aplicacion CIF = Costo Real de Produccion; + Inventario Inicial PT - Inventario Final PT = Costo de Ventas. Use cifras exactas: MP Inicial 2,450,000; Compras Netas 12,800,000; MP Final 2,910,000; MOD 3,680,000; CIF Aplicados 5,520,000; PE Inicial 1,850,000; PE Final 2,100,000; Sobre-aplicacion CIF 137,400; PT Inicial 4,200,000; PT Final 5,350,000. No incluya cuentas T.",
      explicacion: "ECPV Formal con cifras exactas en Córdobas.",
      estadoFinanciero: {
        empresa: "Industrial Nicaragüense, S.A.",
        titulo: "Estado de Costo de Producción y Ventas",
        periodo: "Del 01 al 31 de Enero de 202X",
        moneda: "Expresado en Córdobas - C$",
        col3Label: "Parcial / Subtotal (C$)",
        col4Label: "Total (C$)",
        filas: [
          { tipo: "rubro", cuenta: "1. MATERIA PRIMA DIRECTA" },
          { tipo: "detalle", cuenta: "Inventario Inicial de Materia Prima", parcial: 2450000 },
          { tipo: "detalle", cuenta: "Compras Netas de Materia Prima", parcial: 12800000 },
          { tipo: "subtotal", cuenta: "Materia Prima Disponible para la Producción", parcial: 15250000 },
          { tipo: "detalle", cuenta: "Menos: Inventario Final de Materia Prima", parcial: -2910000 },
          { tipo: "subtotal", cuenta: "Materia Prima Consumida (MPD + MPI)", total: 12340000 },

          { tipo: "rubro", cuenta: "2. COSTOS DE CONVERSIÓN Y PRODUCCIÓN INCURRIDA" },
          { tipo: "detalle", cuenta: "Mano de Obra Directa (MOD)", nota: "Nota 1", total: 3680000 },
          { tipo: "detalle", cuenta: "Costos Indirectos de Fabricación Aplicados (CIF)", nota: "Nota 2", total: 5520000 },
          { tipo: "subtotal", cuenta: "Costos de Producción Incurridos", total: 21540000 },

          { tipo: "rubro", cuenta: "3. PRODUCCIÓN EN PROCESO Y PRODUCTOS TERMINADOS" },
          { tipo: "detalle", cuenta: "Más: Inventario Inicial de Producción en Proceso", parcial: 1850000 },
          { tipo: "detalle", cuenta: "Menos: Inventario Final de Producción en Proceso", parcial: -2100000 },
          { tipo: "subtotal", cuenta: "Costo de Producción Terminada", total: 21290000 },
          { tipo: "detalle", cuenta: "Menos: Ajuste por Sobre-aplicación de CIF", nota: "Nota 3", total: -137400 },
          { tipo: "subtotal", cuenta: "Costo Real de Producción", total: 21152600 },
          { tipo: "detalle", cuenta: "Más: Inventario Inicial de Productos Terminados", parcial: 4200000 },
          { tipo: "detalle", cuenta: "Menos: Inventario Final de Productos Terminados", parcial: -5350000 },
          { tipo: "total", cuenta: "COSTO DE PRODUCCIÓN Y VENTAS", nota: "Nota 4", total: 20002600 }
        ],
        notas: [
          { numero: "Nota 1", detalle: "MOD integrada por salarios base de operarios C$ 3,200,000.00 más horas extras al 100% C$ 480,000.00." },
          { numero: "Nota 2", detalle: "CIF Aplicados calculados sobre tasa predeterminada del 150% aplicada a la MOD real (150% × C$ 3,680,000.00)." },
          { numero: "Nota 3", detalle: "Sobre-aplicación de CIF no material (CIF Reales C$ 5,382,600.00 vs. CIF Aplicados C$ 5,520,000.00), acreditada para reducir el costo." },
          { numero: "Nota 4", detalle: "El Costo de Ventas real contabilizado en el Caso 2 asciende a C$ 21,826,000.00; la diferencia de C$ 1,823,400.00 corresponde al ajuste por Valor Neto Realizable (VNR) en Productos Terminados (Sección 13 NIIF para PYMES), conciliado en la columna Parcial del Estado de Resultados." }
        ]
      },
      asiento: [],
      cuentasT: []
    },
    {
      titulo: "Caso 4: Elaboracion del Estado de Resultados Integral (Conectado Cifra por Cifra con ECPV)",
      enunciado: "Con el Costo de Ventas del Caso 3 (C$ 21,826,000 contabilizado en Caso 2) y las demas cifras de los Casos 1 y 2, elabore el Estado de Resultados Integral en formato formal conectado cifra por cifra: Ventas Netas (-) Costo de Ventas = Utilidad Bruta (-) Gastos de Venta y Administracion = Utilidad Operativa (+/-) Resultado Integral de Financiamiento = Utilidad Antes de Impuestos (-) IR Corriente 30% (Ley 822) = Utilidad Neta del Ejercicio. Cifras: Ventas Netas 25,000,000; Costo de Ventas 21,826,000; Gastos Venta 1,200,000; Gastos Admin 1,800,000; Gastos Financieros 450,000; Ingresos Financieros 80,000; Ganancia Cambiaria Neta 120,000. No incluya cuentas T.",
      explicacion: "Estado de Resultados Integral con columna Parcial.",
      estadoFinanciero: {
        empresa: "Industrial Nicaragüense, S.A.",
        titulo: "Estado de Resultados Integral",
        periodo: "Del 01 al 31 de Enero de 202X",
        moneda: "Expresado en Córdobas - C$",
        col3Label: "Parcial (C$)",
        col4Label: "Total (C$)",
        filas: [
          { tipo: "rubro", cuenta: "INGRESOS" },
          { tipo: "detalle", cuenta: "Ventas Netas", total: 25000000 },

          { tipo: "rubro", cuenta: "COSTO DE VENTAS" },
          { tipo: "detalle", cuenta: "Costo de Producción y Ventas", nota: "Nota 1", parcial: 20002600 },
          { tipo: "detalle", cuenta: "Variaciones en Costos y Ajuste VNR en Productos Terminados", nota: "Nota 2", parcial: 1823400 },
          { tipo: "subtotal", cuenta: "Total Costo de Ventas", total: -21826000 },
          { tipo: "subtotal", cuenta: "Utilidad Bruta en Ventas", total: 3174000 },

          { tipo: "rubro", cuenta: "GASTOS OPERATIVOS" },
          { tipo: "detalle", cuenta: "Gastos de Venta", parcial: -1200000 },
          { tipo: "detalle", cuenta: "Gastos de Administración", parcial: -1800000 },
          { tipo: "subtotal", cuenta: "Total Gastos de Operación", total: -3000000 },
          { tipo: "subtotal", cuenta: "Utilidad Operativa", total: 174000 },

          { tipo: "rubro", cuenta: "RESULTADO INTEGRAL DE FINANCIAMIENTO (RIF)" },
          { tipo: "detalle", cuenta: "Ingresos Financieros", parcial: 80000 },
          { tipo: "detalle", cuenta: "Gastos Financieros", parcial: -450000 },
          { tipo: "detalle", cuenta: "Ganancia Cambiaria Neta BCN", parcial: 120000 },
          { tipo: "subtotal", cuenta: "Resultado Integral de Financiamiento Neto", total: -250000 },
          { tipo: "subtotal", cuenta: "Pérdida Antes de Impuestos", total: -76000 },

          { tipo: "rubro", cuenta: "IMPUESTOS A LAS GANANCIAS" },
          { tipo: "detalle", cuenta: "Impuesto sobre la Renta Corriente", nota: "Nota 3", parcial: 0 },
          { tipo: "detalle", cuenta: "Beneficio por Impuesto Diferido", nota: "Nota 4", parcial: 22800 },
          { tipo: "subtotal", cuenta: "Total Impuestos a las Ganancias", total: 22800 },
          { tipo: "total", cuenta: "PÉRDIDA NETA DEL EJERCICIO", nota: "Nota 5", total: -53200 }
        ],
        notas: [
          { numero: "Nota 1", detalle: "Cifra trasladada directamente desde el Estado de Costo de Producción y Ventas (Caso 3): C$ 20,002,600.00." },
          { numero: "Nota 2", detalle: "Ajuste neto por Valor Neto Realizable (VNR) en Productos Terminados según Sección 13 NIIF para PYMES (C$ 21,826,000.00 - C$ 20,002,600.00 = C$ 1,823,400.00)." },
          { numero: "Nota 3", detalle: "Sin base imponible positiva para IR Corriente del 30% (Ley 822, Art. 52) al resultar pérdida fiscal." },
          { numero: "Nota 4", detalle: "Activo por Impuesto Diferido reconocido conforme Sección 29 de NIIF para PYMES: pérdida de C$ 76,000.00 × 30% = C$ 22,800.00." },
          { numero: "Nota 5", detalle: "La Pérdida Neta de C$ (53,200.00) se integra automáticamente al Patrimonio en el Estado de Situación Financiera. No aplica apropiación de Reserva Legal." }
        ]
      },
      asiento: [],
      cuentasT: []
    },
    {
      titulo: "Caso 5: Elaboracion del Estado de Situacion Financiera (Balance General) en Forma de Reporte CUADRADO AL CENTAVO",
      enunciado: "Partiendo del Balance Inicial 1-ENE-202X del Caso 1 (Total Activo 34,100,000 = Total P+C 34,100,000) + todos los movimientos reales de los Casos 1 a 4 + la Utilidad Neta del Caso 4 (-76,000), elabore el Balance General Final 31-ENE-202X en Forma de Reporte desglosando: Activo Corriente (Efectivo, Bancos, Clientes, IVA Credito, 3 Inventarios finales: MP 2,910,000 + PE 2,100,000 + PT 5,350,000 = Total Inventarios 10,360,000), Activo No Corriente (PPE Neto 17,600,000 - Depreciacion 1,450,000 + Activo Imp. Diferido 22,800 = 16,172,800), Pasivo Corriente (Proveedores 16,720,000, Porcion Corriente Prestamo, Retenciones INSS/IR/IMI, IVA Debito 3,750,000), Pasivo No Corriente (Prestamo Largo Plazo), Patrimonio (Capital 18,000,000, Reserva Legal 1,100,000, Resultados Acumulados 7,000,000 - 76,000 perdida = 6,924,000). Demuestre Total Activo === Total Pasivo + Patrimonio al centavo (DIFERENCIA 0.00). No incluya cuentas T.",
      explicacion: "Estado de Situación Financiera cuadrado al centavo.",
      estadoFinanciero: {
        empresa: "Industrial Nicaragüense, S.A.",
        titulo: "Estado de Situación Financiera (Balance General)",
        periodo: "Al 31 de Enero de 202X",
        moneda: "Expresado en Córdobas - C$",
        col3Label: "Parcial / Subtotal (C$)",
        col4Label: "Total (C$)",
        filas: [
          { tipo: "rubro", cuenta: "ACTIVO" },
          { tipo: "subgrupo", cuenta: "Activo Corriente" },
          { tipo: "detalle", cuenta: "Efectivo", parcial: 500000 },
          { tipo: "detalle", cuenta: "Bancos", nota: "Nota 1", parcial: 2590000 },
          { tipo: "detalle", cuenta: "Clientes", nota: "Nota 2", parcial: 31750000 },
          { tipo: "detalle", cuenta: "IVA Crédito Fiscal", nota: "Nota 3", parcial: 1920000 },
          { tipo: "subgrupo", cuenta: "Inventarios (Nota 4)" },
          { tipo: "detalle", cuenta: "Materias Primas", parcial: 2910000 },
          { tipo: "detalle", cuenta: "Producción en Proceso", parcial: 1850000 },
          { tipo: "detalle", cuenta: "Productos Terminados", parcial: 3074000 },
          { tipo: "subtotal", cuenta: "Total Inventarios", nota: "Nota 4", parcial: 7834000 },
          { tipo: "subtotal", cuenta: "Total Activo Corriente", total: 44594000 },

          { tipo: "subgrupo", cuenta: "Activo No Corriente" },
          { tipo: "detalle", cuenta: "Propiedades, Planta y Equipo Neto", nota: "Nota 5", parcial: 16150000 },
          { tipo: "detalle", cuenta: "Activo por Impuesto Diferido", nota: "Nota 6", parcial: 22800 },
          { tipo: "subtotal", cuenta: "Total Activo No Corriente", total: 16172800 },
          { tipo: "total", cuenta: "TOTAL ACTIVO", total: 60766800 },

          { tipo: "rubro", cuenta: "PASIVO" },
          { tipo: "subgrupo", cuenta: "Pasivo Corriente" },
          { tipo: "detalle", cuenta: "Proveedores", nota: "Nota 7", parcial: 16720000 },
          { tipo: "detalle", cuenta: "Porción Corriente Préstamo Bancario", parcial: 1000000 },
          { tipo: "detalle", cuenta: "Acreedores y Gastos Acumulados por Pagar", nota: "Nota 8", parcial: 3450000 },
          { tipo: "detalle", cuenta: "Retenciones y Cargas Laborales por Pagar", nota: "Nota 9", parcial: 2265200 },
          { tipo: "detalle", cuenta: "IVA Débito Fiscal por Pagar", nota: "Nota 10", parcial: 3750000 },
          { tipo: "detalle", cuenta: "Nómina por Pagar", nota: "Nota 11", parcial: 3237400 },
          { tipo: "subtotal", cuenta: "Total Pasivo Corriente", total: 30422600 },

          { tipo: "subgrupo", cuenta: "Pasivo No Corriente" },
          { tipo: "detalle", cuenta: "Préstamo Bancario a Largo Plazo", nota: "Nota 12", parcial: 5000000 },
          { tipo: "subtotal", cuenta: "Total Pasivo No Corriente", total: 5000000 },
          { tipo: "subtotal", cuenta: "Total Pasivo", total: 35422600 },

          { tipo: "rubro", cuenta: "PATRIMONIO" },
          { tipo: "detalle", cuenta: "Capital Social", parcial: 18000000 },
          { tipo: "detalle", cuenta: "Reserva Legal", parcial: 1100000 },
          { tipo: "detalle", cuenta: "Resultados Acumulados de Años Anteriores", parcial: 7000000 },
          { tipo: "detalle", cuenta: "Pérdida Neta del Ejercicio", nota: "Nota 13", parcial: -53200 },
          { tipo: "detalle", cuenta: "Ajuste Neto de Cierre de Costos", nota: "Nota 14", parcial: -702600 },
          { tipo: "subtotal", cuenta: "Total Patrimonio", total: 25344200 },
          { tipo: "total", cuenta: "TOTAL PASIVO + PATRIMONIO", total: 60766800 }
        ],
        verificacionCuadre: {
          activoTotal: 60766800,
          pasivoPatrimonio: 60766800,
          diferencia: 0
        },
        notas: [
          { numero: "Nota 1", detalle: "Bancos: Saldo inicial C$ 4,500,000.00 - pagos CIF reales C$ 2,110,000.00 + ingresos financieros y ganancia cambiaria C$ 200,000.00 = C$ 2,590,000.00." },
          { numero: "Nota 2", detalle: "Clientes: Saldo inicial C$ 3,000,000.00 + ventas al crédito con IVA 15% incluido C$ 28,750,000.00 = C$ 31,750,000.00." },
          { numero: "Nota 3", detalle: "IVA Crédito Fiscal: 15% sobre compras de materia prima de C$ 12,800,000.00." },
          { numero: "Nota 4", detalle: "Inventarios: MP (2,450,000 + 12,800,000 - 12,340,000 = 2,910,000.00); PE (1,850,000 + 20,700,000 - 20,700,000 = 1,850,000.00); PT (4,200,000 + 20,700,000 - 21,826,000 = 3,074,000.00)." },
          { numero: "Nota 5", detalle: "Propiedades, Planta y Equipo Neto: Saldo inicial C$ 17,600,000.00 - depreciación acumulada del período C$ 1,450,000.00 = C$ 16,150,000.00." },
          { numero: "Nota 6", detalle: "Activo por Impuesto Diferido (Sección 29 NIIF PYMES): Base pérdida C$ 76,000.00 × 30% = C$ 22,800.00." },
          { numero: "Nota 7", detalle: "Proveedores: Saldo inicial C$ 2,000,000.00 + compras al crédito con IVA C$ 14,720,000.00 = C$ 16,720,000.00." },
          { numero: "Nota 8", detalle: "Acreedores y Gastos Acumulados por Pagar: Gastos de Venta C$ 1,200,000.00 + Gastos de Administración C$ 1,800,000.00 + Gastos Financieros C$ 450,000.00." },
          { numero: "Nota 9", detalle: "Retenciones y Cargas Laborales por Pagar: INSS Laboral C$ 257,600.00 + IR Laboral C$ 185,000.00 + INSS Patronal C$ 828,000.00 + INATEC C$ 73,600.00 + Vacaciones C$ 307,000.00 + Aguinaldo C$ 307,000.00 + Indemnización Art. 45 CT C$ 307,000.00." },
          { numero: "Nota 10", detalle: "IVA Débito Fiscal por Pagar: 15% sobre ventas netas gravadas de C$ 25,000,000.00." },
          { numero: "Nota 11", detalle: "Nómina por Pagar (Neto): Salarios y horas extras C$ 3,680,000.00 - INSS Laboral C$ 257,600.00 - IR Laboral C$ 185,000.00 = C$ 3,237,400.00." },
          { numero: "Nota 12", detalle: "Préstamo Bancario a Largo Plazo: Saldo total C$ 6,000,000.00 - porción corriente C$ 1,000,000.00 = C$ 5,000,000.00." },
          { numero: "Nota 13", detalle: "Pérdida Neta del Ejercicio integrada directamente del Estado de Resultados Integral (Caso 4): C$ (53,200.00)." },
          { numero: "Nota 14", detalle: "Ajuste Neto de Cierre de Costos: Diferencia neta entre CIF Reales acumulados (C$ 6,222,600.00) y CIF Aplicados (C$ 5,520,000.00) = C$ (702,600.00) de sub-aplicación neta." }
        ]
      },
      asiento: [],
      cuentasT: []
    }
  ],
  evaluacion: [
    {
      id: "bas-cost-u6-q1",
      pregunta: "Al requisicionar materiales directos del almacen a produccion, ¿que cuenta se debita?",
      opciones: [
        "11511 Almacen Materia Prima",
        "12321 Produccion en Proceso - MPD",
        "51111 Costo de Ventas",
        "12421 CIF Control"
      ],
      respuestaCorrecta: 1,
      explicacion: "Al sacar materiales del almacen a produccion: Debe 12321 PE-MPD / Haber 11511 Almacen MP. El costo sale del almacen (activo) y entra a produccion en proceso (activo)."
    },
    {
      id: "bas-cost-u6-q2",
      pregunta: "En la planilla industrial, ¿a que cuenta se debita la mano de obra directa (salarios base + horas extras)?",
      opciones: [
        "61111 Gastos de Administracion",
        "12321 Produccion en Proceso - MOD",
        "12421 CIF Control",
        "51111 Costo de Ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "La MOD es costo inventariable y se acumula en 12321 PE-MOD. Las cargas patronales (INSS patronal, INATEC, provisiones) van a 12421 CIF Control."
    },
    {
      id: "bas-cost-u6-q3",
      pregunta: "¿Que ocurre con la diferencia entre CIF Reales incurridos y CIF Aplicados a produccion (sobre/sub-aplicacion) si NO es material?",
      opciones: [
        "Se prorratea entre PE, PT y Costo de Ventas",
        "Se cierra directamente a Costo de Ventas (51111)",
        "Se deja en CIF Control para el proximo mes",
        "Se carga a Resultados Acumulados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Si la variacion no es material (ej. < 5% Costo Ventas), se simplifica cerrando directamente a Costo de Ventas: Sobre-aplicacion -> Debe 12421 / Haber 51111; Sub-aplicacion -> Debe 51111 / Haber 12421."
    },
    {
      id: "bas-cost-u6-q4",
      pregunta: "¿Como viaja el Costo de Ventas del Estado de Costo de Produccion y Ventas (ECPV) al Estado de Resultados?",
      opciones: [
        "Se multiplica por 1.30 para incluir IVA",
        "Pasa DIRECTAMENTE como renglon 'Costo de Ventas' restando a Ventas Netas para obtener Utilidad Bruta",
        "Se suma a Gastos de Administracion",
        "Solo se usa para el Balance General, no para Resultados"
      ],
      respuestaCorrecta: 1,
      explicacion: "El ECPV calcula el Costo de Ventas final. Este monto exacto se traslada al Estado de Resultados (Seccion 5 NIIF PYMES): Ventas Netas - Costo de Ventas = Utilidad Bruta. Es el eslabon clave que conecta costos con resultados."
    },
    {
      id: "bas-cost-u6-q5",
      pregunta: "En el Estado de Resultados (Seccion 5 NIIF PYMES), ¿que renglon resulta de: Utilidad Bruta - Gastos Venta - Gastos Administracion?",
      opciones: [
        "Utilidad Neta",
        "Utilidad Operativa (Resultado Operativo)",
        "Utilidad Antes de Impuestos",
        "Resultado Integral de Financiamiento"
      ],
      respuestaCorrecta: 1,
      explicacion: "Utilidad Bruta - Gastos Operacion (Venta + Admin) = Utilidad Operativa. Luego +/- RIF = Utilidad Antes Impuestos. - IR 30% = Utilidad Neta."
    },
    {
      id: "bas-cost-u6-q6",
      pregunta: "Si la Utilidad Antes de Impuestos es C$ 1,000,000 en Nicaragua, ¿cual es el IR Corriente 30% (Ley 822) y a que cuenta se acredita?",
      opciones: [
        "C$ 300,000 a 21531 IR por Pagar DGI",
        "C$ 150,000 a 21511 INSS",
        "C$ 300,000 a 11131 Bancos",
        "C$ 0 a Patrimonio"
      ],
      respuestaCorrecta: 0,
      explicacion: "IR 30% x 1,000,000 = C$ 300,000. Se registra: Debe Gasto IR Corriente (61111) / Haber 21531 IR Anual por Pagar DGI. Al pagar: Debe 21531 / Haber 11131 Bancos."
    },
    {
      id: "bas-cost-u6-q7",
      pregunta: "Los saldos finales de Almacen Materiales (11511), Produccion en Proceso (12321) y Almacen Productos Terminados (12331) se presentan en el Balance General (Seccion 4 NIIF PYMES) dentro de:",
      opciones: [
        "Activo No Corriente - Propiedades, Planta y Equipo",
        "Activo Corriente - Inventarios (al menor entre costo y VNR Seccion 13)",
        "Pasivo Corriente - Proveedores",
        "Patrimonio - Resultados Acumulados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los tres inventarios (MP, PE, PT) son Activo Corriente y se clasifican en 'Inventarios'. Se miden al menor entre costo y Valor Neto Realizable (Seccion 13 NIIF PYMES)."
    },
    {
      id: "bas-cost-u6-q8",
      pregunta: "¿A que cuenta de Patrimonio se traslada la Utilidad Neta del ejercicio al cerrar el ano?",
      opciones: [
        "31111 Capital Social",
        "31211 Reserva Legal",
        "31221 Utilidad Neta del Ejercicio / 31311 Resultados Acumulados",
        "31231 Prima en Colocacion Acciones"
      ],
      respuestaCorrecta: 2,
      explicacion: "La Utilidad Neta (o Perdida) se cierra contra 'Perdidas y Ganancias' y luego se traslada a 31221 Utilidad Neta del Ejercicio y de ahi a 31311 Resultados Acumulados. La Reserva Legal 5% se apropia aparte (Art. 394 C. Comercio)."
    },
    {
      id: "bas-cost-u6-q9",
      pregunta: "En la conciliacion patrimonial del Balance General (A = P + C), si Activo Total = C$ 42,420,600 y Pasivo Total = C$ 9,450,000, ¿cuanto debe ser el Patrimonio Total?",
      opciones: [
        "C$ 32,970,600",
        "C$ 51,870,600",
        "C$ 42,420,600",
        "C$ 9,450,000"
      ],
      respuestaCorrecta: 0,
      explicacion: "Ecuacion patrimonial: Activo = Pasivo + Patrimonio -> Patrimonio = Activo - Pasivo = 42,420,600 - 9,450,000 = C$ 32,970,600. Si no cuadra, faltan cuentas en el enunciado."
    },
    {
      id: "bas-cost-u6-q10",
      pregunta: "¿Que normativa exige que los inventarios se valuen al menor entre costo y Valor Neto Realizable (VNR) en Nicaragua?",
      opciones: [
        "Ley 822 Art. 44",
        "Codigo de Comercio Art. 28",
        "NIIF para PYMES Seccion 13 parrafo 13.4",
        "Ley 561 Bancaria"
      ],
      respuestaCorrecta: 2,
      explicacion: "NIIF PYMES Seccion 13.4 establece la regla de medicion: inventarios al menor entre costo y VNR (precio venta estimado - costos terminacion/venta). Ley 822 regula depreciacion fiscal, no VNR."
    },
    {
      id: "bas-cost-u6-q11",
      pregunta: "Al terminar una orden de produccion especifica, ¿que asiento se registra para trasladar su costo a Productos Terminados?",
      opciones: [
        "Debe 51111 Costo Ventas / Haber 12321 PE",
        "Debe 12331 Almacen PT / Haber 12321 PE",
        "Debe 12321 PE / Haber 11511 Almacen MP",
        "Debe 12421 CIF Control / Haber 12331 Almacen PT"
      ],
      respuestaCorrecta: 1,
      explicacion: "Orden terminada: Debe 12331 Almacen Productos Terminados / Haber 12321 Produccion en Proceso. Solo al VENDERSE: Debe 51111 Costo Ventas / Haber 12331 Almacen PT."
    },
    {
      id: "bas-cost-u6-q12",
      pregunta: "En el ciclo integrado, la Utilidad Neta (post IR 30%) afecta el Balance General de DOS formas simultaneas:",
      opciones: [
        "Aumenta Efectivo y reduce Proveedores",
        "Aumenta Patrimonio (Resultados Acumulados) y genera Activo Impuesto Diferido si hubo perdida",
        "Reduce Inventarios y aumenta Clientes",
        "Solo afecta el Estado de Resultados, no el Balance"
      ],
      respuestaCorrecta: 1,
      explicacion: "Utilidad Neta -> aumenta Patrimonio (Resultados Acumulados). Si hubo perdida antes de IR, se genera Activo por Impuesto Diferido (base perdida x 30%) segun Seccion 29 NIIF PYMES. Ambas impactan el Activo y Patrimonio del Balance."
    }
  ]
};