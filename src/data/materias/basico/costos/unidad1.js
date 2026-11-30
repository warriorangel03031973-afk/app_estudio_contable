// src/data/materias/basico/costos/unidad1.js
// Nivel Básico - Contabilidad de Costos I: Unidad 1 – Conceptos Fundamentales y Clasificaciones

export const unidad1 = {
  id: "bas-cost-u1",
  numero: 1,
  titulo: "Conceptos Fundamentales y Clasificaciones de Costos",
  subtitulo: "Definición económica y contable de costo, relación con Contabilidad Financiera y Gerencial, clasificación de costos y estructura del Estado de Costo de Producción y Ventas (Nicaragua, C$)",
  tiempoLectura: "38 min",
teoria: [
    {
      tipo: "parrafo",
      texto: "1. Concepto de costo, gasto y perdida, y relacion entre Contabilidad Financiera, Contabilidad de Costos y Contabilidad Gerencial.\nEn economia, el costo es el valor de los recursos escasos que se sacrifican para obtener un bien o servicio. En contabilidad, el costo es el desembolso o valor devengado que se puede capitalizar porque esta directamente relacionado con la produccion de un bien o la prestacion de un servicio y forma parte del activo productivo (Inventario). El gasto es el consumo de recursos que no genera beneficios futuros y se reconoce inmediatamente en el estado de resultados. La perdida es una disminucion no recuperable de valor (ej. deterioro de inventario, siniestro sin seguro).\nLa Contabilidad Financiera produce estados financieros (Balance, Estado de Resultados) para usuarios externos bajo principio de devengo. La Contabilidad de Costos registra, cuantifica y asigna costos de produccion, permite la valoracion del inventario y la determinacion del costo de ventas; sus salidas alimentan a la Contabilidad Financiera. La Contabilidad Gerencial utiliza la informacion de costos (costo primo, costo de conversion, costos variables/fijos) para planificacion, control y toma de decisiones internas (precio de venta, presupuestos, analisis de rentabilidad). En Nicaragua, todo debe expresarse en Cordobas (C$) segun NIIF para PYMES Seccion 2 y 4, y Ley 822."
    },
    {
      tipo: "callout",
      variante: "legal",
      titulo: "Marco Normativo Nicaraguense (NIIF PYMES y Ley 822)",
      texto: "• Codigo de Comercio Arts. 28-48: Costos de produccion en inventario requieren soporte documental y conservacion 10 años. • Ley 822 y Reglamento: Costos de produccion obligatorios para determinacion IR 30%; deben ser deducibles (sustentados y necesarios para ingreso gravado). • NIIF PYMES Sec. 2 y 4: Capitalizacion de costos inventariables (MPD, MOD, CIF) y presentacion separada de costos de periodo."
    },
    {
      tipo: "parrafo",
      texto: "2. Las 12 Clasificaciones de Costos con concepto, razonamiento de uso y ejemplos industriales en Nicaragua:\n1) Por funcion: Agrupa costos segun su rol en la operacion. Produccion (MPD, MOD, CIF de fabrica), Ventas (comisiones, flete salida, publicidad), Administracion (sueldos gerenciales, alquiler oficina, depreciacion admin). Uso: Analisis de rentabilidad por funcion y conciliacion fiscal DGI. Ejemplo Nicaragua: Fabrica de calzado en Managua: cuero y suelas = produccion; comisiones vendedores = ventas; sueldo gerente general = administracion."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Clave Clasificacion por Funcion",
      texto: "Un mismo costo (ej. alquiler) puede ser de produccion (planta), venta (bodega exhibicion) o administracion (oficina central). La clave es la destinacion del espacio. Para DGI, separar correctamente define deducibilidad."
    },
    {
      tipo: "parrafo",
      texto: "2) Por identificacion (directos vs. indirectos): Costos directos se trazan inequivocamente a un objeto de costo (producto, orden, lote) de forma economicamente viable (MPD, MOD). Costos indirectos (CIF) no pueden trazarse directamente y requieren bases de asignacion (horas maquina, superficie). Un costo puede ser directo al departamento pero indirecto al producto: Ej. salario del supervisor de molienda es directo al departamento Molienda (se le asigna 100%), pero indirecto al producto final (harina) porque no se sabe cuanto corresponde a cada kilo; requiere prorrateo."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Directo al Departamento vs. Indirecto al Producto",
      texto: "La trazabilidad depende del objeto de costo. Al nivel departamental hay menos objetos, es mas facil asignar directo. Al nivel producto hay miles de unidades, la asignacion directa es costosa/imposible; se usan tasas predeterminadas."
    },
    {
      tipo: "parrafo",
      texto: "3) Por grado de asociacion (Costo Primo vs. Costo de Conversion): Costo Primo = MPD + MOD (costos directamente identificables con el producto). Costo de Conversion = MOD + CIF (costos para transformar materiales en producto terminado). Uso: Analisis de estructura de costos, decisiones make-or-buy, fijacion precios. Ejemplo Nicaragua: Azucarera: caña = MPD; cortadores = MOD; Costo Primo = caña + corte. Costo Conversion = corte + fabrica (vapor, evaporadores, cristalizadores)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Cuándo usar cada uno",
      texto: "Costo Primo para valorar materia prima y mano de obra directa en inventarios simples. Costo Conversion para evaluar eficiencia de la fabrica y comparar costos de procesamiento entre periodos o plantas."
    },
    {
      tipo: "parrafo",
      texto: "4) Por tiempo de calculo (Historicos vs. Predeterminados): Historicos = costos reales registrados despues de incurridos (contabilidad financiera, auditoria, conciliacion fiscal). Predeterminados = estimados antes de la produccion (estándares, presupuestos); usados para valoracion oportuna de inventarios, control de variaciones, cotizaciones. Uso: Historicos para cumplimiento legal y fiscal; Predeterminados para gestion interna y control. Ejemplo Nicaragua: Historicos para declaracion IR anual; Predeterminados (estándares) para cotizar exportacion de café a Europa."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Ventaja de Predeterminados en Nicaragua",
      texto: "Permiten conocer costo unitario durante el mes sin esperar cierre contable; esencial para industrias continuas (azucareras zafra nov-mar, cerveceras, cementeras) donde el costo real se conoce tarde."
    },
    {
      tipo: "parrafo",
      texto: "5) Por enfrentamiento a ingresos (Costos del producto inventariables vs. Costos del periodo): Costos del producto = inventariables (MPD, MOD, CIF) se capitalizan en inventario y se enfrentan a ingresos cuando se vende (Costo de Ventas). Costos del periodo = no inventariables (gastos venta, administracion, financieros, investigacion no capitalizable) se reconocen inmediatamente en resultados del periodo. Uso: Determinacion correcta utilidad bruta y neta. Ejemplo Nicaragua: Fabrica muebles: madera y carpinteros = inventariable; publicidad lanzamiento = costo del periodo."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla de Oro NIIF PYMES Sec. 4",
      texto: "Solo costos que generan beneficios futuros (inventario) se capitalizan. Si no hay beneficio futuro probable = gasto del periodo. Para DGI, costos inventariables son deducibles al venderse; costos de periodo deducibles al incurrirse."
    },
    {
      tipo: "parrafo",
      texto: "6) Por controlabilidad (Controlables vs. No controlables segun nivel jerarquico): Costos controlables = puede influir el responsable en un horizonte dado (variables, algunas mixtas). No controlables = fuera de su decision (fijos comprometidos: alquiler planta, depreciacion, seguros; decisiones nivel superior). Uso: Evaluacion desempeño gerencial, presupuestos flexibles. Ejemplo Nicaragua: Jefe produccion controla horas extras y materiales indirectos; no controla alquiler planta ni sueldo gerente general (decision directiva)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Controlabilidad es Relativa",
      texto: "Un costo no controlable para un jefe de turno (depreciacion) puede ser controlable para el gerente de planta (decide comprar/arrendar maquinaria). Siempre definir el nivel de responsabilidad."
    },
    {
      tipo: "parrafo",
      texto: "7) Por comportamiento ante el volumen (Variables, Fijos discretos y comprometidos, Semivariables y escalonados): Variables = varian en proporcion directa al volumen (MPD, MOD a destajo, comisiones). Fijos = constantes en total en rango relevante. Fijos comprometidos = decisiones largo plazo dificil cambiar (depreciacion, alquiler planta, seguros). Fijos discretos = decisiones anuales modificables (publicidad, investigacion, capacitacion). Semivariables = componente fijo + variable (energia electrica: cargo fijo + kWh; mantenimiento: programa fijo + reparaciones por uso). Escalonados = fijos en rangos, saltan al superar umbral (supervision: 1 supervisor cada 20 operarios). Uso: Analisis Costo-Volumen-Utilidad, punto equilibrio, decisiones corto plazo. Ejemplo Nicaragua: Cerveceria: maltas/levadura = variables; alquiler planta = fijo comprometido; publicidad = fijo discrecional; energia = semivariable; supervisores = escalonados."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Separacion Semivariables en Nicaragua",
      texto: "Use metodo alto-bajo o regresion para separar componente fijo y variable. Ej. factura ENEL: cargo fijo C$ 5,000 + C$ 3.50/kWh. El fijo va a CIF fijo; variable a CIF variable. Mejora precision del punto de equilibrio."
    },
    {
      tipo: "parrafo",
      texto: "8) Por relevancia en toma de decisiones (Relevantes vs. Irrelevantes): Costos relevantes = difieren entre alternativas futuras (costos incrementales, costos de oportunidad, costos evitables). Costos irrelevantes = no cambian entre alternativas (costos sumergidos/hundidos, costos fijos inmutables, costos iguales en todas opciones). Uso: Decisiones make-or-buy, cerrar linea, precio especial, reemplazo equipos. Ejemplo Nicaragua: Maquila textil evalua coser local vs. importar terminado: salarios costureros = relevante; depreciacion maquinas ya compradas = irrelevante (hundido)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Nunca decidir con Costos Hundidos",
      texto: "Los costos hundidos (ya incurridos, no recuperables) son irrelevantes. Decidir basandose en ellos lleva a errores (falacia costo hundido). Solo costos futuros diferenciales importan."
    },
    {
      tipo: "parrafo",
      texto: "9) Por tipo de sacrificio (Desembolsables vs. Costo de oportunidad): Desembolsables = requieren salida de efectivo (pagos proveedores, nomina, impuestos). Costo de oportunidad = valor de la mejor alternativa no elegida (no es gasto contable, pero si economico). Uso: Decisiones de inversion, uso capacidad ociosa, asignacion recursos escasos. Ejemplo Nicaragua: Fabrica tiene capacidad ociosa 30%. Usarla para pedido especial: costos variables = desembolsables; costo oportunidad = 0 (capacidad libre). Si capacidad 100%, costo oportunidad = margen de contribucion perdido de productos regulares."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Costo Oportunidad en Decisiones Reales",
      texto: "Aunque no se registra en contabilidad, debe incluirse en analisis economico. En Nicaragua, con tasas de interes altas, el costo oportunidad de capital propio invertido en inventario es significativo."
    },
    {
      tipo: "parrafo",
      texto: "10) Por cambio originado por actividad (Diferenciales incrementales/decrementales vs. Costos sumergidos/hundidos): Costos diferenciales incrementales = costo adicional de aumentar actividad (pedido extra). Decrementales = ahorro por reducir actividad (cerrar turno). Costos sumergidos/hundidos = ya incurridos, no recuperables, no afectan decision futura. Uso: Analisis marginal, decisiones de volumen. Ejemplo Nicaragua: Azucarera decide extender zafra 2 semanas: costos incrementales = caña adicional, vapor extra, horas extra, mantenimiento extra; costos hundidos = depreciacion ingenio, sueldos gerenciales año completo."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Diferencial vs. Marginal",
      texto: "Diferencial compara dos alternativas completas; marginal analiza una unidad adicional. En practica Nicaraguense, usar diferencial para decisiones discretas (aceptar/rechazar pedido) y marginal para optimizacion continua."
    },
    {
      tipo: "parrafo",
      texto: "11) Por relacion con disminucion de actividades (Evitables vs. Inevitables): Costos evitables = se eliminan si cesa la actividad (costos variables, algunos fijos discretos, fijos comprometidos a largo plazo si se vende activo). Costos inevitables = persisten aun cesando actividad (fijos comprometidos corto plazo, obligaciones contractuales, costos hundidos). Uso: Decisiones cierre planta, discontinuar producto, tercerizacion. Ejemplo Nicaragua: Cerrar linea refrescos: evitables = concentrados, botellas, mano de obra directa, energia variable; inevitables = alquiler planta (contrato 3 años), depreciacion equipos especializados, indemnizaciones laborales Art. 45 CT."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Evitabilidad Depende del Horizonte",
      texto: "A corto plazo, la mayoria de fijos son inevitables. A largo plazo, casi todos son evitables (se pueden vender activos, no renovar contratos). En Nicaragua, indemnizaciones Art. 45 CT hacen costos laborales parcialmente inevitables al cerrar."
    },
    {
      tipo: "parrafo",
      texto: "12) Por impacto en la calidad (Costos de Calidad: Prevencion, Evaluacion, Fallas internas y Fallas externas): Prevencion = evitar defectos (capacitacion, diseno robusto, mantenimiento preventivo, calibracion equipos). Evaluacion = detectar defectos (inspeccion entrada, control proceso, pruebas final, auditorias). Fallas internas = defectos detectados antes de cliente (reproceso, desecho, retrabajo, paradas linea). Fallas externas = defectos llegan al cliente (garantia, devoluciones, reclamos, perdida reputacion, multas). Uso: Gestion calidad total, analisis costo-beneficio inversion en prevencion. Ejemplo Nicaragua: Procesadora camaron exportacion: prevencion = HACCP, capacitacion manipuladores; evaluacion = lab. microbiologia, sensores temperatura; fallas internas = reproceso lote contaminado; fallas externas = rechazo EU por salmonella (perdida cliente, multas, imagen pais)."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Regla 1-10-100 Calidad",
      texto: "Corregir en prevencion cuesta 1; en evaluacion 10; en fallas externas 100. Invertir en prevencion y evaluacion reduce drásticamente fallas internas/externas. En Nicaragua, fallas externas en exportacion destruyen reputacion y accesos a mercados."
    },
    {
      tipo: "parrafo",
      texto: "3. Los 3 Elementos del Costo de Produccion:\nMateria Prima Directa (MPD): Insumos fisicos identificables directamente con el producto final y cuantificables por unidad (ej. madera en muebles, tela en camisas, caña en azucar). En Nicaragua, incluye precio compra neto de descuentos + fletes + aranceles no recuperables + seguros transporte; excluye IVA credito fiscal 15% (Ley 822).\nMano de Obra Directa (MOD): Remuneracion total del personal que transforma fisicamente la MPD en producto (operadores, soldadores, costureras). Incluye salario base + horas extras 100% (Art. 62 CT) + comisiones produccion + cargas patronales INSS 22.5% (o 21.5% <50 empleados) + INATEC 2% + provisiones 8.33% vacaciones + 8.33% aguinaldo + 8.33% indemnizacion Art. 45 CT.\nCostos Indirectos de Fabricación (CIF): Todos los costos de produccion NO trazables directamente a unidad especifica: materiales indirectos (lubricantes, tornillos, pintura), mano de obra indirecta (supervisores, bodegueros, mantenimiento, limpieza), servicios planta (energia, agua, vapor), depreciacion maquinaria/edificio fabrica (lineal, tasas max Art. 44 Reg. Ley 822: edificios 5%, maquinaria 10%, equipos 20%, computo 50%), seguros fabrica, impuestos prediales, alquiler planta, mantenimiento preventivo/correctivo."
    },
    {
      tipo: "callout",
      variante: "consejo",
      titulo: "Relaciones Clave: Costo Primo y Conversion",
      texto: "Costo Primo = MPD + MOD (costos directos trazables). Costo de Conversion = MOD + CIF (costos para transformar). Costo Produccion Total = MPD + MOD + CIF = Costo Primo + CIF = MPD + Costo Conversion. En Nicaragua, CIF debe capitalizarse en inventario (NIIF PYMES Sec. 4) y es deducible IR (Ley 822) si esta debidamente asignado."
    },
    {
      tipo: "parrafo",
      texto: "4. Estado de Costo de Produccion y Ventas (ECPV) - Estructura profesional con cifras ilustrativas en Cordobas (C$):\nEMPRESA INDUSTRIAL NICARAGUENSE S.A.\nESTADO DE COSTO DE PRODUCCION Y VENTAS\nMES TERMINADO 31 DE ENERO DE 202X\n(Expresado en Cordobas C$)\n\nMATERIA PRIMA DIRECTA:\nInventario Inicial de Materia Prima                                    2,450,000.00\n+ Compras Netas de Materia Prima                                     12,800,000.00\n- Devoluciones y Descuentos sobre Compras                               (150,000.00)\n+ Fletes y Seguros sobre Compras                                         420,000.00\n= Materia Prima Disponible para la Produccion                         15,520,000.00\n- Inventario Final de Materia Prima                                    (3,180,000.00)\n= MATERIA PRIMA DIRECTA CONSUMIDA (MPD)                              12,340,000.00\n\nMANO DE OBRA DIRECTA (MOD):\nSalarios Base Operadores                                               3,200,000.00\nHoras Extras (100% recargo)                                             480,000.00\nCargas Patronales INSS 22.5% / INATEC 2%                                896,000.00\nProvisiones Vacaciones 8.33% / Aguinaldo 8.33% / Indemn. 8.33%         1,280,000.00\n= MANO DE OBRA DIRECTA TOTAL (MOD)                                    5,856,000.00\n\nCOSTOS INDIRECTOS DE FABRICACION (CIF):\nMateriales Indirectos (lubricantes, tornillos, pintura)                  320,000.00\nMano de Obra Indirecta (supervision, mantenimiento, bodega)            1,150,000.00\nEnergia Electrica Planta (fijo C$ 150,000 + variable C$ 8.50/kWh)       980,000.00\nDepreciacion Maquinaria/Edificio Fabrica (lineal, tasas max DGI)        1,450,000.00\nSeguros, Impuestos Prediales, Alquiler Planta                           720,000.00\nMantenimiento Preventivo/Correctivo                                     410,000.00\n= COSTOS INDIRECTOS DE FABRICACION TOTAL (CIF)                        5,030,000.00\n\nCOSTO DE PRODUCCION TOTAL (MPD + MOD + CIF)                          23,226,000.00\n+ Inventario Inicial de Produccion en Proceso                            1,850,000.00\n- Inventario Final de Produccion en Proceso                             (2,100,000.00)\n= COSTO DE PRODUCCION DE BIENES TERMINADOS                            22,976,000.00\n\n+ Inventario Inicial de Productos Terminados                            4,200,000.00\n- Inventario Final de Productos Terminados                              (5,350,000.00)\n= COSTO DE VENTAS                                                      21,826,000.00\n\n+ Otros Ingresos Operacionales (venta desperdicios)                       180,000.00\n- Gastos Operacionales (Administracion C$ 1,200,000 + Ventas C$ 850,000) (2,050,000.00)\n= UTILIDAD BRUTA                                                        1,906,000.00\n\nNOTA: Los 3 inventarios se encadenan: MPD consumida + MOD + CIF = Costo Produccion Total; + Inicial PE - Final PE = Costo Bienes Terminados; + Inicial PT - Final PT = Costo de Ventas. Cada inventario (MP, PE, PT) se valua al menor entre costo y VNR (NIIF PYMES Sec. 13)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Clasificacion mixta de 10 partidas industriales por funcion, identificacion y comportamiento",
      enunciado: "La empresa Procesadora de Alimentos Nicaragua S.A. registra en enero las siguientes partidas (C$): (1) Caña de azucar comprada C$ 5,000,000; (2) Salarios cortadores de caña C$ 800,000; (3) Energia electrica molienda (fijo C$ 150,000 + variable C$ 4.20/kWh) C$ 680,000; (4) Lubricantes y tornillos molino C$ 95,000; (5) Sueldo supervisor molienda C$ 180,000; (6) Depreciacion ingenio (lineal 10%) C$ 420,000; (7) Comisiones vendedores azucar C$ 210,000; (8) Publicidad marca azucar C$ 175,000; (9) Sueldo gerente general C$ 350,000; (10) Alquiler bodega producto terminado C$ 120,000. Clasifique cada partida por: Funcion (Produccion/Ventas/Administracion), Identificacion (MPD/MOD/CIF/Gasto Periodo), Comportamiento (Fijo Comprometido/Fijo Discrecional/Variable/Semivariable/Escalonado). Registre el asiento contable global.",
      explicacion: "Clasificacion:\n1) Caña: Produccion, MPD, Variable.\n2) Cortadores: Produccion, MOD, Variable.\n3) Energia: Produccion, CIF, Semivariable (fijo 150k + var 530k).\n4) Lubricantes: Produccion, CIF, Variable.\n5) Supervisor molienda: Produccion, CIF, Fijo Comprometido.\n6) Depreciacion: Produccion, CIF, Fijo Comprometido.\n7) Comisiones: Ventas, Gasto Periodo, Variable.\n8) Publicidad: Ventas, Gasto Periodo, Fijo Discrecional.\n9) Gerente: Administracion, Gasto Periodo, Fijo Comprometido.\n10) Alquiler bodega PT: Produccion, CIF, Fijo Comprometido.\nAsiento global debita cuentas de produccion (MPD, MOD, CIF) y gastos periodo (ventas, admin), acredita bancos/proveedores.",
      asiento: [
        { "cuenta": "12111 - Materia Prima Directa (Caña)", "debe": 5000000, "haber": 0 },
        { "cuenta": "62111 - Mano de Obra Directa (Cortadores)", "debe": 800000, "haber": 0 },
        { "cuenta": "63111 - Energia Electrica Molienda (CIF)", "debe": 680000, "haber": 0 },
        { "cuenta": "63211 - Materiales Indirectos Molienda (CIF)", "debe": 95000, "haber": 0 },
        { "cuenta": "63311 - Sueldo Supervisor Molienda (CIF)", "debe": 180000, "haber": 0 },
        { "cuenta": "63411 - Depreciacion Ingenio (CIF)", "debe": 420000, "haber": 0 },
        { "cuenta": "61211 - Comisiones Vendedores (Gasto Venta)", "debe": 210000, "haber": 0 },
        { "cuenta": "61311 - Publicidad Marca (Gasto Venta)", "debe": 175000, "haber": 0 },
        { "cuenta": "61111 - Sueldo Gerente General (Gasto Admin)", "debe": 350000, "haber": 0 },
        { "cuenta": "63511 - Alquiler Bodega PT (CIF)", "debe": 120000, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales / 21211 Proveedores", "debe": 0, "haber": 8030000 }
      ],
      cuentasT: [
        { "cuenta": "12111 MPD Caña", "debe": ["5,000,000.00"], "haber": [], "saldo": "Deudor: C$ 5,000,000" },
        { "cuenta": "62111 MOD Cortadores", "debe": ["800,000.00"], "haber": [], "saldo": "Deudor: C$ 800,000" },
        { "cuenta": "63111-63511 CIF Molienda (Total)", "debe": ["1,495,000.00"], "haber": [], "saldo": "Deudor: C$ 1,495,000" },
        { "cuenta": "61211-61311 Gastos Venta", "debe": ["385,000.00"], "haber": [], "saldo": "Deudor: C$ 385,000" },
        { "cuenta": "61111 Gasto Admin Gerente", "debe": ["350,000.00"], "haber": [], "saldo": "Deudor: C$ 350,000" },
        { "cuenta": "11131/21211 Bancos/Proveedores", "debe": [], "haber": ["8,030,000.00"], "saldo": "Acreedor: C$ 8,030,000" }
      ]
    },
    {
      titulo: "Caso 2: Toma de decisiones gerenciales con costos relevantes, irrelevantes, sumergidos, evitables y costo de oportunidad",
      enunciado: "Maquila Textil Nicaraguense S.A. tiene capacidad ociosa 40%. Recibe pedido especial 50,000 camisetas a C$ 85 c/u (precio regular C$ 120). Costos unitarios regulares: Tela C$ 35, Mano obra directa C$ 18, CIF variable C$ 7, CIF fijo C$ 12 (depreciacion C$ 8 + alquiler prorrateado C$ 4). La tela para pedido especial requiere importacion C$ 38 c/u. La gerencia evalua: (A) Aceptar pedido especial. (B) Usar capacidad para producto regular. (C) Subarrendar area ociosa por C$ 500,000/mes. Identifique costos relevantes, irrelevantes, sumergidos, evitables y calcule costo de oportunidad de cada alternativa.",
      explicacion: "Analisis de relevancia:\n- Relevantes (difieren entre alternativas): Tela importada C$ 38 (vs C$ 35 regular), MOD C$ 18, CIF variable C$ 7, ingreso pedido C$ 85.\n- Irrelevantes (no cambian): CIF fijo depreciacion C$ 8 (sumergido/hundido, ya incurrido), alquiler C$ 4 (comprometido, inevitable corto plazo).\n- Sumergidos: Depreciacion maquinaria C$ 8 (no recuperable, irrelevante).\n- Evitables: Solo si cierra planta (no aplica aqui).\n- Costo oportunidad:\n  Alt A (pedido especial): Margen contribucion = 85 - (38+18+7) = C$ 22/u. Total = 50,000 x 22 = C$ 1,100,000.\n  Alt B (producto regular): Margen regular = 120 - (35+18+7) = C$ 60/u. En 40% capacidad = 20,000 u. = C$ 1,200,000.\n  Alt C (subarrendar): C$ 500,000 fijo.\nDecision optima: Alt B (producto regular) genera mayor contribucion C$ 1,200,000 vs C$ 1,100,000 vs C$ 500,000.",
      asiento: [
        { "cuenta": "11131 - Bancos (Ingreso Pedido Especial 50,000 x C$ 85)", "debe": 4250000, "haber": 0 },
        { "cuenta": "41111 - Ventas Pedido Especial", "debe": 0, "haber": 4250000 },
        { "cuenta": "51111 - Costo Ventas Pedido Especial (Tela 38+MOD 18+CIF Var 7 = 63 x 50,000)", "debe": 3150000, "haber": 0 },
        { "cuenta": "11511 - Inventario Materia Prima (Tela Importada)", "debe": 0, "haber": 1900000 },
        { "cuenta": "12321 - Produccion en Proceso MOD", "debe": 0, "haber": 900000 },
        { "cuenta": "12421 - CIF Variable", "debe": 0, "haber": 350000 },
        { "cuenta": "12331 - Almacen Productos Terminados", "debe": 3150000, "haber": 0 },
        { "cuenta": "51111 - Costo Ventas", "debe": 0, "haber": 3150000 }
      ],
      cuentasT: [
        { "cuenta": "11131 Bancos (Ingreso)", "debe": ["4,250,000.00"], "haber": [], "saldo": "Deudor: C$ 4,250,000" },
        { "cuenta": "41111 Ventas Especial", "debe": [], "haber": ["4,250,000.00"], "saldo": "Acreedor: C$ 4,250,000" },
        { "cuenta": "51111 Costo Ventas (Relevantes)", "debe": ["3,150,000.00"], "haber": [], "saldo": "Deudor: C$ 3,150,000" },
        { "cuenta": "Costo Oportunidad Alt B (No contable)", "debe": [], "haber": [], "saldo": "C$ 1,200,000 margen perdido" }
      ]
    },
    {
      titulo: "Caso 3: Calculo integral de Costo Primo, Conversion, Produccion Total, Unitario y Precio Venta con margen 40%",
      enunciado: "Fabrica de Muebles La Ceiba S.A. produce 2,500 sillas mes. Costos incurridos: Madera C$ 1,875,000; Tornillos/pegamento (indirectos) C$ 125,000; Carpinteros directos C$ 900,000; Supervisores/ayudantes C$ 350,000; Energia/Alquiler/Depreciacion planta C$ 600,000. Calcule: Costo Primo, Costo de Conversion, Costo de Produccion Total, Costo Unitario, y Precio de Venta aplicando margen 40% sobre costo. Registre asientos de acumulacion de costos y traslado a productos terminados.",
      explicacion: "Calculos:\nMPD = Madera C$ 1,875,000.\nMOD = Carpinteros C$ 900,000.\nCIF = Tornillos/pegamento 125,000 + Supervisores 350,000 + Energia/Alquiler/Dep 600,000 = C$ 1,075,000.\nCosto Primo = MPD + MOD = 1,875,000 + 900,000 = C$ 2,775,000.\nCosto Conversion = MOD + CIF = 900,000 + 1,075,000 = C$ 1,975,000.\nCosto Produccion Total = MPD + MOD + CIF = 1,875,000 + 900,000 + 1,075,000 = C$ 3,850,000.\nCosto Unitario = 3,850,000 / 2,500 = C$ 1,540.00.\nPrecio Venta (margen 40%) = 1,540 x 1.40 = C$ 2,156.00.\nVentas proyectadas = 2,500 x 2,156 = C$ 5,390,000. Utilidad bruta proyectada = 5,390,000 - 3,850,000 = C$ 1,540,000.",
      asiento: [
        { "cuenta": "12111 - Materia Prima Directa (Madera)", "debe": 1875000, "haber": 0 },
        { "cuenta": "63211 - Materiales Indirectos (Tornillos/Pegamento)", "debe": 125000, "haber": 0 },
        { "cuenta": "62111 - Mano de Obra Directa (Carpinteros)", "debe": 900000, "haber": 0 },
        { "cuenta": "63311 - Mano de Obra Indirecta (Supervisores/Ayudantes)", "debe": 350000, "haber": 0 },
        { "cuenta": "63111 - Energia/Alquiler/Depreciacion Planta", "debe": 600000, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales / 21211 Proveedores / 21411 Nominas", "debe": 0, "haber": 3850000 },
        { "cuenta": "12321 - Produccion en Proceso MPD", "debe": 1875000, "haber": 0 },
        { "cuenta": "12111 - Materia Prima Directa (Salida a PE)", "debe": 0, "haber": 1875000 },
        { "cuenta": "12321 - Produccion en Proceso MOD", "debe": 900000, "haber": 0 },
        { "cuenta": "62111 - Mano de Obra Directa (Aplicada a PE)", "debe": 0, "haber": 900000 },
        { "cuenta": "12321 - Produccion en Proceso CIF Aplicado", "debe": 1075000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Reales)", "debe": 0, "haber": 1075000 },
        { "cuenta": "12331 - Almacen Productos Terminados (2,500 sillas x C$ 1,540)", "debe": 3850000, "haber": 0 },
        { "cuenta": "12321 - Produccion en Proceso (Cierre orden)", "debe": 0, "haber": 3850000 }
      ],
      cuentasT: [
        { "cuenta": "12111 MPD Madera", "debe": ["1,875,000.00"], "haber": [], "saldo": "Deudor: C$ 1,875,000" },
        { "cuenta": "62111 MOD Carpinteros", "debe": ["900,000.00"], "haber": [], "saldo": "Deudor: C$ 900,000" },
        { "cuenta": "CIF Total (Indirectos)", "debe": ["1,075,000.00"], "haber": [], "saldo": "Deudor: C$ 1,075,000" },
        { "cuenta": "Costo Primo (MPD+MOD)", "debe": ["2,775,000.00"], "haber": [], "saldo": "Deudor: C$ 2,775,000" },
        { "cuenta": "Costo Conversion (MOD+CIF)", "debe": ["1,975,000.00"], "haber": [], "saldo": "Deudor: C$ 1,975,000" },
        { "cuenta": "Costo Produccion Total", "debe": ["3,850,000.00"], "haber": [], "saldo": "Deudor: C$ 3,850,000" },
        { "cuenta": "12331 Almacen PT (2,500 u.)", "debe": ["3,850,000.00"], "haber": [], "saldo": "Deudor: C$ 3,850,000" }
      ]
    },
    {
      titulo: "Caso 4: Elaboracion completa Estado de Costo de Produccion y Ventas con inventarios iniciales/finales y asientos de traslado",
      enunciado: "Industrial Nicaraguense S.A. presenta datos enero 202X (C$): Inventarios iniciales: MP C$ 2,450,000; PE C$ 1,850,000; PT C$ 4,200,000. Compras MP netas C$ 12,800,000; Devoluciones compras C$ 150,000; Fletes/seguros compras C$ 420,000. MOD C$ 5,856,000. CIF total C$ 5,030,000. Inventarios finales: MP C$ 3,180,000; PE C$ 2,100,000; PT C$ 5,350,000. Otros ingresos operacionales C$ 180,000. Gastos operacionales: Admin C$ 1,200,000; Ventas C$ 850,000. Elabore ECPV completo y asientos de: consumo MP, aplicacion CIF, cierre ordenes, traslado PE a PT, venta PT a costo de ventas.",
      explicacion: "ECPV estructurado:\nMP Disponible = 2,450,000 + 12,800,000 - 150,000 + 420,000 = 15,520,000.\nMP Consumida = 15,520,000 - 3,180,000 = 12,340,000.\nCosto Produccion Total = 12,340,000 + 5,856,000 + 5,030,000 = 23,226,000.\nCosto Bienes Terminados = 23,226,000 + 1,850,000 - 2,100,000 = 22,976,000.\nCosto de Ventas = 22,976,000 + 4,200,000 - 5,350,000 = 21,826,000.\nUtilidad Bruta = 21,826,000 + 180,000 - 2,050,000 = 1,906,000 (antes otros gastos).\nAsientos encadenan: MP -> PE -> PT -> Costo Ventas.",
      asiento: [
        { "cuenta": "11511 - Inventario Materia Prima (Compras netas + fletes)", "debe": 13070000, "haber": 0 },
        { "cuenta": "11711 - IVA Credito Fiscal (estimado)", "debe": 1960500, "haber": 0 },
        { "cuenta": "21211 - Proveedores / 11131 Bancos", "debe": 0, "haber": 15030500 },
        { "cuenta": "51111 - Costo de Ventas (MP Consumida)", "debe": 12340000, "haber": 0 },
        { "cuenta": "11511 - Inventario Materia Prima (Salida a produccion)", "debe": 0, "haber": 12340000 },
        { "cuenta": "12321 - Produccion en Proceso MOD", "debe": 5856000, "haber": 0 },
        { "cuenta": "62111 - Mano de Obra Directa / Nominas por Aplicar", "debe": 0, "haber": 5856000 },
        { "cuenta": "12321 - Produccion en Proceso CIF Aplicado", "debe": 5030000, "haber": 0 },
        { "cuenta": "12421 - CIF Control (Reales)", "debe": 0, "haber": 5030000 },
        { "cuenta": "12321 - Produccion en Proceso (Cierre PE)", "debe": 0, "haber": 22976000 },
        { "cuenta": "12331 - Almacen Productos Terminados", "debe": 22976000, "haber": 0 },
        { "cuenta": "51111 - Costo de Ventas (PT Vendidos)", "debe": 21826000, "haber": 0 },
        { "cuenta": "12331 - Almacen Productos Terminados (Salida)", "debe": 0, "haber": 21826000 },
        { "cuenta": "11131 - Bancos (Otros Ingresos Operacionales)", "debe": 180000, "haber": 0 },
        { "cuenta": "41211 - Otros Ingresos Operacionales", "debe": 0, "haber": 180000 },
        { "cuenta": "61111 - Gastos Administracion", "debe": 1200000, "haber": 0 },
        { "cuenta": "61211 - Gastos Ventas", "debe": 850000, "haber": 0 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores", "debe": 0, "haber": 2050000 }
      ],
      cuentasT: [
        { "cuenta": "MP Inicial", "debe": ["2,450,000.00"], "haber": [], "saldo": "Deudor: C$ 2,450,000" },
        { "cuenta": "MP Compras Netas + Fletes", "debe": ["13,070,000.00"], "haber": [], "saldo": "Deudor: C$ 13,070,000" },
        { "cuenta": "MP Consumida (a PE)", "debe": [], "haber": ["12,340,000.00"], "saldo": "Acreedor: C$ 12,340,000" },
        { "cuenta": "MP Final", "debe": [], "haber": ["3,180,000.00"], "saldo": "Acreedor: C$ 3,180,000" },
        { "cuenta": "PE Inicial", "debe": ["1,850,000.00"], "haber": [], "saldo": "Deudor: C$ 1,850,000" },
        { "cuenta": "Costo Produccion Total", "debe": ["23,226,000.00"], "haber": [], "saldo": "Deudor: C$ 23,226,000" },
        { "cuenta": "PE Final", "debe": [], "haber": ["2,100,000.00"], "saldo": "Acreedor: C$ 2,100,000" },
        { "cuenta": "PT Inicial", "debe": ["4,200,000.00"], "haber": [], "saldo": "Deudor: C$ 4,200,000" },
        { "cuenta": "Costo Bienes Terminados", "debe": ["22,976,000.00"], "haber": [], "saldo": "Deudor: C$ 22,976,000" },
        { "cuenta": "PT Final", "debe": [], "haber": ["5,350,000.00"], "saldo": "Acreedor: C$ 5,350,000" },
        { "cuenta": "Costo de Ventas", "debe": ["21,826,000.00"], "haber": [], "saldo": "Deudor: C$ 21,826,000" }
      ]
    },
    {
      titulo: "Caso 5: Costos de Calidad (prevencion, evaluacion, fallas internas, externas) y impacto en rentabilidad",
      enunciado: "Exportadora Camaron del Pacifico S.A. invierte en calidad: Capacitacion HACCP manipuladores C$ 180,000; Mantenimiento preventivo congeladores C$ 220,000; Laboratorio microbiologia interno C$ 350,000; Sensores temperatura camiones C$ 150,000. Durante el trimestre: Reproceso lote contaminado C$ 480,000; Desecho 500 kg camaron C$ 625,000; Retrabajo empaque C$ 190,000; Reclamo cliente EU por salmonella: devolucion C$ 1,200,000 + multa sanitaria C$ 800,000 + perdida cliente futuro C$ 3,500,000. Clasifique cada costo, calcule total por categoria, indice fallas/prevencion, y analice impacto en utilidad neta si margen bruto 25%.",
      explicacion: "Clasificacion:\nPrevencion: Capacitacion HACCP 180,000 + Mantenimiento preventivo 220,000 = C$ 400,000.\nEvaluacion: Lab microbiologia 350,000 + Sensores temperatura 150,000 = C$ 500,000.\nFallas internas: Reproceso 480,000 + Desecho 625,000 + Retrabajo 190,000 = C$ 1,295,000.\nFallas externas: Devolucion 1,200,000 + Multa 800,000 + Perdida cliente 3,500,000 = C$ 5,500,000.\nTotal Costos Calidad = 400,000 + 500,000 + 1,295,000 + 5,500,000 = C$ 7,695,000.\nIndice Fallas/Prevencion = (1,295,000 + 5,500,000) / 400,000 = 16.99 (critico).\nRegla 1-10-100: Cada C$ 1 en prevencion ahorra C$ 10 en evaluacion y C$ 100 en fallas externas.\nImpacto utilidad: Si ventas trimestre C$ 50,000,000 (margen 25% = C$ 12,500,000 utilidad bruta), costos fallas totales C$ 6,795,000 reducen utilidad neta en 54%. Invertir C$ 500,000 mas en prevencion/evaluacion podria evitar fallas externas C$ 5,500,000 (ROI 1,000%).",
      asiento: [
        { "cuenta": "61411 - Capacitacion HACCP (Prevencion)", "debe": 180000, "haber": 0 },
        { "cuenta": "63511 - Mantenimiento Preventivo (Prevencion)", "debe": 220000, "haber": 0 },
        { "cuenta": "61511 - Laboratorio Microbiologia (Evaluacion)", "debe": 350000, "haber": 0 },
        { "cuenta": "63611 - Sensores Temperatura (Evaluacion)", "debe": 150000, "haber": 0 },
        { "cuenta": "51211 - Reproceso Lote (Falla Interna)", "debe": 480000, "haber": 0 },
        { "cuenta": "51311 - Desecho Camaron (Falla Interna)", "debe": 625000, "haber": 0 },
        { "cuenta": "51411 - Retrabajo Empaque (Falla Interna)", "debe": 190000, "haber": 0 },
        { "cuenta": "61611 - Devolucion Cliente EU (Falla Externa)", "debe": 1200000, "haber": 0 },
        { "cuenta": "61711 - Multa Sanitaria (Falla Externa)", "debe": 800000, "haber": 0 },
        { "cuenta": "61811 - Perdida Cliente Futuro (Falla Externa)", "debe": 3500000, "haber": 0 },
        { "cuenta": "11131 - Bancos / 21211 Proveedores / 21411 Nominas", "debe": 0, "haber": 7695000 }
      ],
      cuentasT: [
        { "cuenta": "Prevencion Total (HACCP + Mtto)", "debe": ["400,000.00"], "haber": [], "saldo": "Deudor: C$ 400,000" },
        { "cuenta": "Evaluacion Total (Lab + Sensores)", "debe": ["500,000.00"], "haber": [], "saldo": "Deudor: C$ 500,000" },
        { "cuenta": "Fallas Internas Total", "debe": ["1,295,000.00"], "haber": [], "saldo": "Deudor: C$ 1,295,000" },
        { "cuenta": "Fallas Externas Total", "debe": ["5,500,000.00"], "haber": [], "saldo": "Deudor: C$ 5,500,000" },
        { "cuenta": "Costos Calidad Totales", "debe": ["7,695,000.00"], "haber": [], "saldo": "Deudor: C$ 7,695,000" },
        { "cuenta": "Indice Fallas/Prevencion", "debe": [], "haber": [], "saldo": "16.99 (Alerta: > 1 indica fallas superan prevencion)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "bas-cost-u1-q1",
      pregunta: "En economia, ¿que diferencia fundamental existe entre costo, gasto y perdida?",
      opciones: [
        "Costo genera beneficio futuro (inventario), gasto se consume en el periodo, perdida es disminucion no recuperable de valor",
        "Costo es solo para fabricas, gasto para comercio, perdida para servicios",
        "No hay diferencia, son sinonimos contables",
        "Costo siempre es mayor que gasto y perdida"
      ],
      respuestaCorrecta: 0,
      explicacion: "El costo se capitaliza porque genera beneficios futuros (inventario). El gasto se reconoce inmediatamente al no generar beneficio futuro. La perdida es una salida de recursos sin contrapartida (ej. deterioro, siniestro)."
    },
    {
      id: "bas-cost-u1-q2",
      pregunta: "¿Cual de las siguientes relaciones describe correctamente el flujo de informacion entre las tres contabilidades?",
      opciones: [
        "Contabilidad Gerencial -> Contabilidad de Costos -> Contabilidad Financiera",
        "Contabilidad Financiera -> Contabilidad de Costos -> Contabilidad Gerencial",
        "Contabilidad de Costos -> Contabilidad Financiera (costo ventas) y Contabilidad Gerencial (analisis decisiones)",
        "Todas operan independientemente sin compartir datos"
      ],
      respuestaCorrecta: 2,
      explicacion: "La Contabilidad de Costos alimenta a la Financiera con el costo de ventas para el Estado de Resultados, y a la Gerencial con costos unitarios, variables/fijos, CVP para toma de decisiones."
    },
    {
      id: "bas-cost-u1-q3",
      pregunta: "Un alquiler de C$ 200,000 mensuales: para la planta es CIF fijo comprometido; para bodega de exhibicion es gasto de venta fijo; para oficina central es gasto admin fijo. Esto ilustra la clasificacion:",
      opciones: [
        "Por comportamiento ante el volumen",
        "Por funcion (produccion, ventas, administracion)",
        "Por identificacion (directo/indirecto)",
        "Por relevancia en decisiones"
      ],
      respuestaCorrecta: 1,
      explicacion: "La clasificacion por funcion agrupa costos segun su rol operativo: produccion (fabrica), ventas (distribucion/comercializacion), administracion (direccion). Un mismo concepto (alquiler) cambia de cuenta segun la destinacion del espacio."
    },
    {
      id: "bas-cost-u1-q4",
      pregunta: "El salario del supervisor de molienda es directo al departamento molienda pero indirecto al producto final (harina). ¿Por que?",
      opciones: [
        "Porque el supervisor no toca la harina",
        "Porque al nivel producto hay miles de unidades y trazabilidad directa es costosa/imposible; se requiere prorrateo",
        "Porque el supervisor es personal administrativo",
        "Porque la harina no tiene costo"
      ],
      respuestaCorrecta: 1,
      explicacion: "La trazabilidad depende del objeto de costo. Al nivel departamental hay pocos objetos (facil asignar directo). Al nivel producto hay miles de unidades; asignar directo es antieconomico; se usan tasas predeterminadas."
    },
    {
      id: "bas-cost-u1-q5",
      pregunta: "Costo Primo = MPD + MOD. Costo de Conversion = MOD + CIF. Si MPD=100, MOD=60, CIF=40, ¿cuales son los valores correctos?",
      opciones: [
        "Costo Primo=160, Conversion=100, Produccion Total=200",
        "Costo Primo=100, Conversion=160, Produccion Total=200",
        "Costo Primo=160, Conversion=100, Produccion Total=100",
        "Costo Primo=60, Conversion=100, Produccion Total=160"
      ],
      respuestaCorrecta: 0,
      explicacion: "Costo Primo = 100+60=160. Conversion = 60+40=100. Produccion Total = 100+60+40=200 = Primo + CIF = MPD + Conversion."
    },
    {
      id: "bas-cost-u1-q6",
      pregunta: "Costos historicos vs. predeterminados: ¿cual es la ventaja clave de los predeterminados (estándares) en industrias continuas nicaragüenses (azucareras, cerveceras)?",
      opciones: [
        "Eliminan la necesidad de contabilizar costos reales",
        "Permiten conocer costo unitario durante el mes sin esperar cierre contable",
        "Son obligatorios para la DGI en declaracion IR",
        "Reemplazan al Estado de Costo de Produccion y Ventas"
      ],
      respuestaCorrecta: 1,
      explicacion: "En industrias continuas (zafra nov-mar), los costos reales se conocen tarde. Los estándares dan costo unitario oportuno para valoracion inventarios, control variaciones y cotizaciones exportacion."
    },
    {
      id: "bas-cost-u1-q7",
      pregunta: "En una decision make-or-buy (fabricar vs comprar), la depreciacion de maquinaria ya comprada C$ 500,000 es:",
      opciones: [
        "Costo relevante (incremental)",
        "Costo irrelevante (sumergido/hundido)",
        "Costo evitable",
        "Costo de oportunidad"
      ],
      respuestaCorrecta: 1,
      explicacion: "La depreciacion de activos ya adquiridos es costo hundido (ya incurrido, no recuperable). No difiere entre alternativas futuras, por tanto es irrelevante. Decidir con costos hundidos es falacia."
    },
    {
      id: "bas-cost-u1-q8",
      pregunta: "Una fabrica tiene capacidad ociosa 30%. Aceptar un pedido especial implica costos variables C$ 60/u y precio C$ 75/u. Si no hay capacidad ociosa, el costo de oportunidad seria:",
      opciones: [
        "C$ 0 (capacidad libre)",
        "Margen de contribucion perdido de productos regulares desplazados",
        "Solo los costos fijos",
        "El precio de venta C$ 75"
      ],
      respuestaCorrecta: 1,
      explicacion: "Con capacidad ociosa, costo oportunidad = 0. Sin capacidad ociosa, aceptar pedido especial desplaza produccion regular; costo oportunidad = margen contribucion (precio - costo variable) de los productos regulares que dejan de fabricarse."
    },
    {
      id: "bas-cost-u1-q9",
      pregunta: "Costos evitables vs inevitables al cerrar una linea de refrescos: alquiler planta (contrato 3 años), depreciacion equipos especializados, indemnizaciones Art. 45 CT. ¿Como se clasifican?",
      opciones: [
        "Todos evitables",
        "Todos inevitables",
        "Evitables: concentrados, botellas, MOD, energia variable. Inevitables: alquiler, depreciacion, indemnizaciones",
        "Solo indemnizaciones son inevitables"
      ],
      respuestaCorrecta: 2,
      explicacion: "A corto plazo, fijos comprometidos (alquiler contrato, depreciacion equipos, indemnizaciones laborales Art. 45) son inevitables. Variables (insumos, MOD, energia) son evitables. A largo plazo, casi todos se vuelven evitables."
    },
    {
      id: "bas-cost-u1-q10",
      pregunta: "Segun la regla 1-10-100 de costos de calidad: corregir en prevencion cuesta 1, en evaluacion 10, en fallas externas 100. Si una empresa gasta C$ 400,000 en prevencion y C$ 500,000 en evaluacion, pero tiene fallas externas C$ 5,500,000, ¿que indica el indice Fallas/Prevencion = (Fallas Internas + Externas) / Prevencion?",
      opciones: [
        "Indice bajo (< 1), calidad excelente",
        "Indice 16.99, fallas superan ampliamente a prevencion (critico)",
        "Indice 10, balanceado",
        "No se puede calcular"
      ],
      respuestaCorrecta: 1,
      explicacion: "Indice = (1,295,000 + 5,500,000) / 400,000 = 16.99. Valor > 1 indica que costos de fallas superan inversion en prevencion. Cada C$ 1 en prevencion ahorra C$ 100 en fallas externas; ROI de invertir mas en prevencion es enorme."
    },
    {
      id: "bas-cost-u1-q11",
      pregunta: "En el Estado de Costo de Produccion y Ventas, el encadenamiento de los 3 inventarios es:",
      opciones: [
        "MP Consumida + MOD + CIF = Costo Produccion Total; + Inicial PE - Final PE = Costo Bienes Terminados; + Inicial PT - Final PT = Costo de Ventas",
        "MP Inicial + Compras = MP Consumida; MP Consumida = Costo Ventas directamente",
        "PT Inicial - PT Final = Costo Produccion Total; MOD + CIF = MP Consumida",
        "Solo se usa Inventario Final de PT para todo"
      ],
      respuestaCorrecta: 0,
      explicacion: "Los 3 inventarios se encadenan secuencialmente: 1) MP Disponible - Final MP = MP Consumida. 2) MP Consumida + MOD + CIF = Costo Produccion Total; + Inicial PE - Final PE = Costo Bienes Terminados. 3) + Inicial PT - Final PT = Costo de Ventas."
    },
    {
      id: "bas-cost-u1-q12",
      pregunta: "En Nicaragua, ¿que normativa exige capitalizar CIF en inventario y permite su deduccion en IR si esta debidamente asignado?",
      opciones: [
        "Solo Ley 822",
        "Solo Codigo de Comercio",
        "NIIF para PYMES Seccion 4 (capitalizacion) y Ley 822 (deducibilidad IR)",
        "Solo NIIF Plenas"
      ],
      respuestaCorrecta: 2,
      explicacion: "NIIF PYMES Sec. 4 requiere capitalizar costos inventariables (MPD, MOD, CIF) en inventario. Ley 822 permite deducir CIF en IR 30% siempre que esten debidamente asignados y sustentados para generar ingreso gravado."
    }
  ]
};