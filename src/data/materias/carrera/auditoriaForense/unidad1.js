export const unidad1 = {
  id: "car-afor-u1",
  numero: 1,
  titulo: "Fundamentos de Auditoría Forense y Esquemas de Fraude Contable",
  subtitulo: "Diferencias con auditoría financiera, triángulo del fraude (Cressey), esquemas de fraude (apropiación indebida, corrupción, estados financieros fraudulentos), perfil del defraudador",
  tiempoLectura: "40 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Definición y Alcance de la Auditoría Forense:\nLa auditoría forense es una examinación especializada de registros financieros y operaciones con el objetivo de detectar, investigar y documentar fraude, corrupción, malversación u otros delitos financieros, para ser utilizados en procesos judiciales, arbitrales o administrativos. A diferencia de la auditoría financiera (NIA) que expresa opinión sobre razonabilidad de EEFF (seguridad razonable, muestreo, materialidad), la auditoría forense:\n• Objetivo: Investigar hechos específicos (fraude, desvío, lavado) para uso legal.\n• Estándar: Prueba preponderante de evidencia (mayor que seguridad razonable).\n• Alcance: 100% transacciones sospechosas (sin muestreo en áreas críticas).\n• Evidencia: Cadena de custodia obligatoria, documentación forense (imaging, hash SHA-256).\n• Reporte: Informe pericial para juez/fiscal, no opinión de auditoría."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Diferencias Clave: Auditoría Financiera vs. Forense",
      contenido: "• Objetivo: Financiera = Opinión razonabilidad EEFF. Forense = Investigar fraude/delito para uso judicial.\n• Estándar Prueba: Financiera = Seguridad Razonable (muestreo). Forense = Preponderancia Evidencia (100% transacciones clave).\n• Evidencia: Financiera = Papeles trabajo. Forense = Cadena Custodia, Imaging Forense, Hash SHA-256.\n• Reporte: Financiera = Dictamen Auditoría. Forense = Informe Pericial / Informe Forense.\n• Responsabilidad: Financiera = Opinión profesional. Forense = Testigo Experto / Perito Judicial."
    },
    {
      tipo: "parrafo",
      contenido: "2. Triángulo del Fraude (Donald Cressey) - Génesis del Fraude:\nTres elementos DEBEN coexistir para que ocurra fraude:\n1. PRESIÓN / INCENTIVO (Incentive/Pressure): Necesidad real o percibida que motiva el fraude.\n   - Financiera: Deudas personales, juego, adicciones, estilo vida costoso, metas agresivas bonos.\n   - Laboral: Metas irreales, amenaza despido, miedo a pérdida estatus.\n   - Organizacional: Presión resultados accionistas, metas presupuesto irreales.\n2. OPORTUNIDAD (Opportunity): Capacidad de cometer fraude sin ser detectado.\n   - Controles débiles: Falta segregación funciones, autorizaciones únicas, acceso sin supervisión.\n   - Sistemas: Contraseñas compartidas, logs inactivos, acceso remoto sin control.\n   - Procesos: Falta conciliaciones, arqueos sorpresa, rotación personal clave.\n3. RACIONALIZACIÓN (Rationalization): Justificación mental para cometer fraude.\n   - \"Me lo merezco (bajo salario)\". \"Es un préstamo, lo devuelvo\". \"Todos lo hacen\". \"La empresa no lo notará\". \"Es por el bien de la empresa\".\n• LOS TRES DEBEN COEXISTIR: Si falta uno, no hay fraude. Controles fuertes eliminan OPORTUNIDAD. Cultura ética reduce RACIONALIZACIÓN. Políticas bienestar reducen PRESIÓN."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Perfil del Defraudador (Estudios ACFE - Association of Certified Fraud Examiners):",
      contenido: "• No existe perfil único, pero patrones comunes:\n• Género: Hombres 70% casos, mujeres 30% (pero mujeres mayor monto promedio).\n• Edad: 31-45 años (mayor frecuencia), >45 años (mayor monto).\n• Antigüedad: >5 años (mayor acceso/confianza).\n• Nivel: Gerencia Media/Alta (35% casos, 70% monto).\n• Departamento: Operaciones (20%), Contabilidad (15%), Ventas (12%), Alta Gerencia (11%).\n• Educación: Universidad (50%), Posgrado (20%).\n• Historial: Sin antecedentes penales (85%).\n• Comportamiento: Estilo vida superior a ingresos, problemas personales (divorcio, adicciones), quejas trabajo, negativa a vacaciones/rotación."
    },
    {
      tipo: "parrafo",
      contenido: "3. Clasificación de Esquemas de Fraude (Árbol de Fraude ACFE - 3 Categorías Principales):\n\nA. APROPIACIÓN INDEBIDA DE ACTIVOS (Asset Misappropriation) - 86% casos, menor monto mediano:\n   1. Esquemas de Efectivo (Cash Schemes):\n      - Robo Efectivo Entrada (Skimming): Robo antes de registrar (ventas no facturadas, caja chica).\n      - Robo Efectivo Salida (Larceny): Robo después de registrar (caja chica, depósitos).\n      - Desvío Pagos (Fraudulent Disbursements): Cheques falsos, proveedores fantasmas, nóminas fantasmas, reembolsos gastos ficticios.\n   2. Esquemas de Inventario/Activos:\n      - Robo Inventario (físico, desvío recepciones).\n      - Uso Indebido Activos (vehículos, equipos para uso personal).\n      - Compra/Venta Fraudulenta (compras ficticias, venta activos bajo valor).\n\nB. CORRUPCIÓN (Corruption) - 43% casos, monto mediano mayor:\n   1. Soborno (Bribery): Ofrecimiento/aceptación valor para influir decisión (proveedores, funcionarios).\n   2. Conflicto Intereses (Conflict of Interest): Decisiones beneficiando parte relacionada (proveedor familiar, proveedor propio).\n   3. Extorsión (Extorsion): Exacción valor bajo amenaza.\n   4. Tráfico Influencias (Illegal Gratuities): Regalo/valor por acto oficial ya realizado.\n\nC. ESTADOS FINANCIEROS FRAUDULENTOS (Financial Statement Fraud) - 10% casos, MAYOR MONTO MEDIANO:\n   1. Ingresos Ficticios (Fictitious Revenues): Facturas fantasmas, reconocimiento anticipado, canje publicidad.\n   2. Ocultamiento Gastos/Pérdidas: Capitalización indebida, no provisionar deterioro, diferir gastos.\n   3. Manipulación Activos/Pasivos: Sobrevaluación inventarios, subvaluación pasivos, ocultar contingencias.\n   4. Revelaciones Fraudulentas: Omisión partes relacionadas, contingencias, cambios contables."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Marco Legal Nicaragua - Fraude y Corrupción:",
      contenido: "• Código Penal (Ley 641): Art. 342 Peculado, Art. 345 Malversación, Art. 347 Abuso Autoridad, Art. 348 Tráfico Influencias, Art. 349 Cohecho, Art. 350 Enriquecimiento Ilícito, Art. 351 Falsedad Ideológica.\n• Ley 977 (PLAFT): Lavado Activos, Financiamiento Terrorismo. Delitos Precedentes: Corrupción, Fraude, Tráfico Drogas.\n• Ley 822 (LCT): Art. 43 Gastos No Deducibles (sobornos, multas), Art. 43 Gastos No Deducibles (gastos sin factura).\n• Ley 737 (Contrataciones Públicas): Art. 77-80 Sanciones corrupción (inhabilitación, multas).\n• Convención ONU contra Corrupción (Ratificada Nicaragua 2006)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Esquema de Apropiación Indebida - Esquema de Facturas Fantasmas y Proveedores Fantasmas",
      enunciado: "Auditoría forense a 'Distribuidora Norteña S.A.' (Estelí). Denuncia anónima: 'Gerente Comercial y Jefe CxC crean clientes ficticios y facturas fantasma para desviar fondos'. Período: Ene-Dic 2023. Ventas reportadas C$ 85M. Muestra forense 100% en CxC > C$ 100k. Hallazgos: 12 clientes con ventas C$ 8.4M no existen en DGI (RUC inválido). Facturas secuenciales saltos anómalos (Ley Benford: dígito 1 esperado 30.1%, observado 12%). Cheques a 'proveedores' terminan en cuentas personales del Gerente (rastreo bancario). Emails recuperados (forense digital) muestran coordinación. Aplicar Triángulo Cressey y documentar evidencia cadena custodia.",
      explicacion: "INFORME FORENSE PRELIMINAR - Distribuidora Norteña S.A.\nTRIÁNGULO CRESEY:\n1. PRESIÓN: Gerente Comercial (bono 15% utilidad neta, meta C$ 12M). Jefe CxC (deudas personales C$ 2.8M).\n2. OPORTUNIDAD: Segregación funciones INEXISTENTE (Gerente aprueba clientes, autoriza crédito, supervisa cobros). Jefe CxC crea clientes en ERP (usuario admin), emite facturas, registra pagos, concilia banco. Controles TI débiles (sin logs auditoría, contraseñas compartidas). Circularización NUNCA en 3 años.\n3. RACIONALIZACIÓN: Emails: \"Es dinero de la empresa que nadie extraña\", \"Lo devolvemos en diciembre\", \"Todos los gerentes hacen lo mismo\".\n\nEVIDENCIA FORENSE (Cadena Custodia):\n- Imaging forense disco duro Servidor ERP (Hash SHA-256 verificado).\n- Recuperación 1,247 emails borrados (EnCase).\n- Análisis Benford's Law en 45,000 facturas: Desviación significativa (p < 0.001) dígitos 1,2,9.\n- Rastreo bancario: 27 cheques C$ 8.4M → Cuentas personales Gerente (BAC, Lafise) y Jefe CxC (Banpro).\n- Confirmación DGI: 12 RUC inexistentes / dados de baja / otras actividades.\n- Entrevistas grabadas (consentimiento): Testigos confirman presión metas.\n\nMONTO TOTAL FRAUDE: C$ 8,400,000 (10% ventas reportadas).\nCLASIFICACIÓN: Apropiación indebida agravada + Falsedad ideológica + Lavado activos (conversión).\nRECOMENDACIÓN: Denuncia penal inmediata. Congelamiento cuentas. Recuperación activos. Fortalecimiento controles: Segregación funciones, circularización anual, logs TI, rotación personal clave.",
      asiento: [
        { "cuenta": "11311 - Clientes Nacionales (Facturas Fantasma - 12 Clientes Ficticios)", "debe": 0, "haber": 8400000.00 },
        { "cuenta": "41111 - Ventas Netas (Ingresos Ficticios Reversados)", "debe": 8400000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Nacionales (Cheques Desviados a Cuentas Personales)", "debe": 8400000.00, "haber": 0 },
        { "cuenta": "11341 - Cuentas por Cobrar - Gerente Comercial (Desvío Fondos)", "debe": 0, "haber": 5200000.00 },
        { "cuenta": "11342 - Cuentas por Cobrar - Jefe CxC (Desvío Fondos)", "debe": 0, "haber": 3200000.00 },
        { "cuenta": "61117 - Pérdidas por Fraude Interno (Gasto No Deducible IR)", "debe": 8400000.00, "haber": 0 },
        { "cuenta": "31111 - Resultados Acumulados (Efecto Neto Ajuste Ejercicios Anteriores)", "debe": 0, "haber": 8400000.00 }
      ],
      cuentasT: [
        { "cuenta": "Clientes Ficticios (12)", "debe": [], "haber": ["8,400,000.00"], "saldo": "C$ 8,400,000.00 (Reversión)" },
        { "cuenta": "Ventas Ficticias Reversadas", "debe": ["8,400,000.00"], "haber": [], "saldo": "Deudor: C$ 8,400,000.00" },
        { "cuenta": "Desvío Gerente Comercial", "debe": ["5,200,000.00"], "haber": [], "saldo": "Deudor: C$ 5,200,000.00" },
        { "cuenta": "Desvío Jefe CxC", "debe": ["3,200,000.00"], "haber": [], "saldo": "Deudor: C$ 3,200,000.00" },
        { "cuenta": "Pérdida por Fraude", "debe": ["8,400,000.00"], "haber": [], "saldo": "Deudor: C$ 8,400,000.00 (No Deducible IR)" }
      ]
    },
    {
      titulo: "Caso 2: Esquema de Corrupción - Conflicto de Intereses y Soborno en Compras Públicas",
      enunciado: "Investigación forense a 'Municipio de Jinotega' - Adquisición medicamentos C$ 15M a 'FarmaSalud S.A.' (empresa del cuñado del Alcalde). Procedimiento: Contratación Directa (Art. 22 Ley 737) sin justificar emergencia. Precio 40% sobre mercado. Calidad deficiente (medicamentos vencidos). Alcalde y Secretario Municipal firman contrato. Cuñado factura a través de 'FarmaSalud' y 'Distribuidora Médica S.A.' (empresa pantalla). Pagos fraccionados (structuring) para evadir control. Aplicar Triángulo Cressey y tipificar delitos (Código Penal, Ley 737, Ley 977).",
      explicacion: "INVESTIGACIÓN FORENSE - CORRUPCIÓN MUNICIPAL\nTRIÁNGULO CRESEY:\n1. PRESIÓN: Alcalde (presión política, campaña reelección C$ 5M). Cuñado (necesidad capital empresa nueva). Secretario (presión Alcalde).\n2. OPORTUNIDAD: Contratación Directa sin competencia (Art. 22 Ley 737 mal aplicado). Falta supervisión Contraloría Interna Municipal. Evaluación técnica inexistente. Pagos fraccionados evitan umbral control.\n3. RACIONALIZACIÓN: \"Es para la salud del pueblo\". \"El precio incluye logística\". \"Todos los municipios lo hacen\".\n\nESQUEMA CORRUPCIÓN:\n1. CONFLICTO INTERESES (Art. 348 C. Penal - Tráfico Influencias): Alcalde adjudica a empresa familiar (cuñado) sin declarar conflicto.\n2. SOBORNO (Art. 349 C. Penal - Cohecho): Cuñado paga C$ 500k a Secretario por agilizar pagos.\n3. EMPRESA PANTALLA: 'Distribuidora Médica S.A.' (cuñado 90% via testaferros) factura 40% sobre mercado.\n4. STRUCTURING (Ley 977): Pagos fraccionados C$ 500k c/u (evitan umbral C$ 1M reporte bancario automático).\n5. FALSIDEZ IDEOLÓGICA (Art. 351 C. Penal): Certifican medicamentos calidad A entregan vencidos.\n\nEVIDENCIA:\n- Contrato Directo sin justificación emergencia (Ley 737 Art. 22).\n- Análisis precios mercado: 40% sobreprecio = C$ 6M sobreprecio.\n- Rastreo bancario: Cuñado → Cuentas personales Alcalde/Secretario (C$ 1.2M).\n- Emails/WhatsApp recuperados: Coordinación precios, pagos fraccionados.\n- Testigos: Proveedores competidores denunciaron.\n\nDELITOS TIPIFICADOS:\n- Peculado (Art. 342 C. Penal): Desvío C$ 6M sobreprecio + C$ 1.2M coimas = C$ 7.2M.\n- Malversación (Art. 345): Uso fondos públicos para beneficio privado.\n- Tráfico Influencias (Art. 348): Adjudicación a cuñado.\n- Cohecho (Art. 349): Coimas C$ 500k + C$ 700k.\n- Lavado Activos (Ley 977): Structuring pagos + Empresa pantalla.\n- Falsedad Ideológica (Art. 351): Medicamentos vencidos certificados como vigentes.\n\nRECOMENDACIÓN: Denuncia penal Fiscalía. Inhabilitación 10 años (Ley 737 Art. 77). Recuperación C$ 7.2M. Fortalecimiento Contrataciones: Licitación obligatoria, Declaración Jurada Conflicto Intereses, Portal Transparencia.",
      asiento: [
        { "cuenta": "11311 - Cuentas por Cobrar - Alcalde (Desvío Fondos)", "debe": 3600000.00, "haber": 0 },
        { "cuenta": "11312 - Cuentas por Cobrar - Secretario (Desvío Fondos)", "debe": 2400000.00, "haber": 0 },
        { "cuenta": "11313 - Cuentas por Cobrar - Cuñado/Empresas Pantalla (Sobreprecio + Coimas)", "debe": 7200000.00, "haber": 0 },
        { "cuenta": "11131 - Bancos Cuentas Corrientes (Erogaciones Irregulares Reclasificadas)", "debe": 0, "haber": 13200000.00 },
        { "cuenta": "61117 - Pérdidas por Corrupción (Gasto No Deducible IR Art. 43 LCT)", "debe": 13200000.00, "haber": 0 },
        { "cuenta": "11391 - Deterioro Acumulado de Cuentas por Cobrar [CR]", "debe": 0, "haber": 13200000.00 }
      ],
      cuentasT: [
        { "cuenta": "Sobreprecio Medicamentos (40%)", "debe": ["6,000,000.00"], "haber": [], "saldo": "Desvío C$ 6M" },
        { "cuenta": "Coimas (Alcalde + Secretario)", "debe": ["1,200,000.00"], "haber": [], "saldo": "Desvío C$ 1.2M" },
        { "cuenta": "Total Desvío (Peculado + Malversación)", "debe": ["13,200,000.00"], "haber": [], "saldo": "C$ 13.2M (Peculado + Malversación)" },
        { "cuenta": "Pérdida por Corrupción (No Deducible IR)", "debe": ["13,200,000.00"], "haber": [], "saldo": "Deudor: C$ 13.2M" }
      ]
    },
    {
      titulo: "Caso 3: Estados Financieros Fraudulentos - Ingresos Ficticios y Ocultamiento Pasivos",
      enunciado: "Auditoría forense a 'Constructora del Pacífico S.A.' (Oferta Pública Valores). Sospecha: EEFF 2022-2023 inflados para mantener calificación riesgo y precio acción. Hallazgos: 1) Ingresos Ficticios: Facturas C$ 25M a 'Cliente Fantasma S.A.' (empresa relacionada oculta) por obras no ejecutadas. 2) Ocultamiento Pasivos: Préstamo puente C$ 15M a 'Banco Financiero S.A.' (relacionado) no revelado, ni en EEFF ni en Notas. 3) Ocultamiento Pérdidas: Provisión deterioro cartera C$ 8M no registrada (cartera vencida >360 días). 4) Revelaciones Omisión: Partes relacionadas (accionistas, directivos) no reveladas (C$ 40M transacciones). Aplicar Triángulo Cressey y tipificar (Ley 822, Ley 977, Código Penal, Ley Mercado Valores).",
      explicacion: "INFORME FORENSE - ESTADOS FINANCIEROS FRAUDULENTOS\nTRIÁNGULO CRESEY:\n1. PRESIÓN: Mantener calificación AAA (riesgo pérdida acceso mercado valores). Bonos directivos ligados a EBITDA/Deuda (meta EBITDA C$ 50M). Presión accionistas precio acción.\n2. OPORTUNIDAD: Comité Auditoría inactivo (reuniones formales). Auditor Externo rotado pero equipo mismo 5 años (familiaridad). Controles internos débiles (reconocimiento ingresos sin verificación obra, conciliaciones bancarias tardías).\n3. RACIONALIZACIÓN: \"Es contabilidad creativa, no fraude\". \"Lo corregimos el próximo año\". \"Los inversionistas necesitan confianza\".\n\nESQUEMA ESTADOS FINANCIEROS FRAUDULENTOS:\n1. INGRESOS FICTICIOS (Fictitious Revenues): Facturas C$ 25M a 'Cliente Fantasma S.A.' (empresa relacionada oculta, 99% accionistas mismos directivos). Obras NO ejecutadas. Reconocimiento anticipado (obra 10% facturada 100%).\n2. OCULTAMIENTO PASIVOS: Préstamo puente C$ 15M a 'Banco Financiero S.A.' (accionista 30% Constructora). No revelado en EEFF ni Notas (pasivo oculto). Intereses C$ 1.5M no devengados.\n3. OCULTAMIENTO PÉRDIDAS: Cartera vencida >360 días C$ 50M. Provisión requerida C$ 8M (NIIF 9 / NIC 20). No provisionada -> Activos sobrevalorados C$ 8M.\n4. OMISIÓN REVELACIONES: Partes relacionadas C$ 40M (préstamos, compras, ventas, garantías cruzadas) no reveladas (NIC 24 / Sección 33 NIIF PYMES).\n\nEFECTO ESTADOS FINANCIEROS (C$ Millones):\n- Ingresos Inflados: +25 (Ingresos Ficticios).\n- Pasivos Ocultos: +15 (Préstamo Oculto).\n- Activos Sobrevalorados: +8 (Cartera sin Provisión).\n- Patrimonio Inflado: +18 (Utilidad Ficticia +17, Patrimonio Neto +1).\n\nDELITOS TIPIFICADOS:\n- Fraude Bursátil (Ley Mercado Valores Art. 45): Información falsa mercado valores.\n- Falsedad Ideológica (Art. 351 C. Penal): EEFF falsos presentados a inversionistas.\n- Lavado Activos (Ley 977): Conversión fondos ilícitos (ingresos ficticios) en activos aparentemente lícitos.\n- Información Privilegiada (Ley Mercado Valores): Directivos vendieron acciones antes caida precio.\n\nRECOMENDACIÓN: Denuncia Fiscalía (Fraude Bursátil, Lavado). Denuncia Superintendencia Bancos/Valores. Reexpresión EEFF 2022-2023 (NIC 8). Renuncia Directivos. Comité Auditoría Independiente. Auditoría Forense Completa 5 años.",
      asiento: [
        { "cuenta": "41111 - Ventas Netas (Reversión Ingresos Ficticios)", "debe": 25000000.00, "haber": 0 },
        { "cuenta": "11311 - Clientes (Ingresos Ficticios - Cliente Fantasma)", "debe": 0, "haber": 25000000.00 },
        { "cuenta": "11131 - Bancos / Ajustes por Préstamo Oculto (Reconocimiento Pasivo)", "debe": 15000000.00, "haber": 0 },
        { "cuenta": "21311 - Préstamos Bancarios CP (Pasivo Oculto - Préstamo Puente)", "debe": 0, "haber": 15000000.00 },
        { "cuenta": "61311 - Intereses Bancarios (Gasto Interés No Devengado)", "debe": 1500000.00, "haber": 0 },
        { "cuenta": "21311 - Intereses por Pagar Préstamo Puente", "debe": 0, "haber": 1500000.00 },
        { "cuenta": "61114 - Gastos por Estimación Incobrables (Provisión Cartera No Registrada)", "debe": 8000000.00, "haber": 0 },
        { "cuenta": "11391 - Deterioro Acumulado de Cartera de Clientes [CR]", "debe": 0, "haber": 8000000.00 },
        { "cuenta": "61117 - Pérdidas por Fraude Estados Financieros (No Deducible IR)", "debe": 48000000.00, "haber": 0 },
        { "cuenta": "31311 - Resultados Acumulados (Efecto Neto Ajuste)", "debe": 0, "haber": 48000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Ingresos Ficticios (Cliente Fantasma)", "debe": [], "haber": ["25,000,000.00"], "saldo": "C$ 25M Reversión" },
        { "cuenta": "Pasivo Oculto (Préstamo Puente)", "debe": [], "haber": ["15,000,000.00"], "saldo": "C$ 15M Pasivo Oculto" },
        { "cuenta": "Provisión Cartera No Registrada", "debe": ["8,000,000.00"], "haber": [], "saldo": "C$ 8M Gasto" },
        { "cuenta": "Total Inflación EEFF", "debe": [], "haber": [], "saldo": "C$ 48M (Ingresos +25M, Pasivos +15M, Activos -8M)" }
      ]
    },
    {
      titulo: "Caso 4: Lavado de Activos - Conversión y Estratificación mediante Empresas Pantalla",
      enunciado: "Investigación forense UAF/DGI a 'Grupo Empresarial X' (Constructor, Inmobiliaria, Exportadora). Esquema: 1) Narcotráfico genera efectivo (origen ilícito). 2) COLOCACIÓN: Efectivo depositado en 'Constructora X' (structuring: depósitos C$ 500k diarios × 60 días = C$ 30M). 3) ESTRATIFICACIÓN: 'Constructora X' paga a 'Inmobiliaria Y' (compra terrenos C$ 20M, sobreprecio 50%). 'Inmobiliaria Y' paga a 'Exportadora Z' (compra café C$ 15M, precio 200% mercado). 4) INTEGRACIÓN: 'Exportadora Z' exporta café a 'Comprador Internacional' (relacionado), recibe divisas limpias. Empresas pantalla: 5 S.A. constituidas en 30 días, capital C$ 100k c/u, testaferros. Rastreo: Efectivo → Constructora → Inmobiliaria → Exportadora → Divisas Limpias. Aplicar Ley 977, tipificar Lavado (Art. 3 Ley 977), tipificar Structuring (Art. 3 Ley 977), identificar Beneficiarios Finales (Ley 977 Art. 15).",
      explicacion: "INVESTIGACIÓN FORENSE - LAVADO ACTIVOS (Ley 977)\nFASES LAVADO:\n1. COLOCACIÓN (Placement): Efectivo ilícito → Sistema Financiero.\n   - Structuring (Art. 3 Ley 977): Depósitos C$ 500k/día × 60 días = C$ 30M (evitan umbral C$ 1M reporte automático).\n   - Empresa: 'Constructora X' (captura efectivo ventas ficticias + depósitos efectivo).\n2. ESTRATIFICACIÓN (Layering): Ocultar origen mediante transacciones complejas.\n   - 'Constructora X' → 'Inmobiliaria Y' (Compra terrenos C$ 20M, sobreprecio 50% = C$ 10M lavado).\n   - 'Inmobiliaria Y' → 'Exportadora Z' (Compra café C$ 15M, precio 200% mercado = C$ 7.5M lavado).\n   - Empresas Pantalla: 5 S.A. constituidas en 30 días, capital C$ 100k c/u, testaferros (prestanombres).\n3. INTEGRACIÓN (Integration): Fondos limpios → Economía Formal.\n   - 'Exportadora Z' exporta café a 'Comprador Internacional' (relacionado, paraíso fiscal). Recibe divisas limpias (USD) en cuentas offshore.\n   - Divisas reinvertidas en 'Constructora X' (ciclo completo).\n\nEMPRESAS PANTALLA (5 S.A.):\n- Constituidas en 30 días (Registro Público).\n- Capital C$ 100k c/u (mínimo legal).\n- Testaferros: 3 personas (empleados, familiares) prestanombres.\n- Beneficiario Final Real: 'Capo' Narcotráfico (oculto tras 3 capas sociedades).\n\nRASTREO FINANCIERO (Forense Digital + Bancario):\n- Imaging forense servidores contables (Hash SHA-256).\n- Rastreo bancario: 600 depósitos C$ 500k → 20 cuentas → 5 empresas → 3 testaferros → 1 beneficiario final.\n- Análisis Benford's Law en depósitos: Distribución anómala (p < 0.001).\n- Recuperación emails/WhatsApp borrados: Coordinación depósitos, precios, testaferros.\n\nDELITOS TIPIFICADOS (Ley 977, Código Penal):\n- Lavado Activos (Art. 3 Ley 977): Colocación + Estratificación + Integración = C$ 30M.\n- Structuring (Art. 3 Ley 977): Depósitos fraccionados C$ 500k/día evadir umbral C$ 1M.\n- Empresas Pantalla (Art. 15 Ley 977): Ocultamiento Beneficiario Final (testaferros, 3 capas).\n- Asociación Ilícita (Art. 370 C. Penal): Organización criminal (capo, testaferros, profesionales).\n- Enriquecimiento Ilícito (Art. 350 C. Penal): Incremento patrimonial injustificado testaferros.\n\nRECOMENDACIÓN: Denuncia UAF + Fiscalía (Lavado, Structuring, Asociación Ilícita). Congelamiento inmediato cuentas (Ley 977 Art. 25). Secuestro bienes (terrenos, café, cuentas). Investigación patrimonial testaferros. Colaboración Internacional (Comprador offshore, cuentas offshore).",
      asiento: [
        { "cuenta": "11131 - Bancos (Efectivo Ilícito Congelado - Structuring)", "debe": 30000000.00, "haber": 0 },
        { "cuenta": "21991 - Pasivo por Fondos Sujetos a Incautación UAF (Ley 977)", "debe": 0, "haber": 30000000.00 },
        { "cuenta": "61117 - Pérdida por Sobreprecio Ilícito (No Deducible IR Art. 43 LCT)", "debe": 17500000.00, "haber": 0 },
        { "cuenta": "12111 - Terrenos (Ajuste Sobreprecio Inmobiliaria - Estratificación)", "debe": 0, "haber": 10000000.00 },
        { "cuenta": "11511 - Inventario Café (Ajuste Sobreprecio Exportadora - Estratificación)", "debe": 0, "haber": 7500000.00 },
        { "cuenta": "11141 - Divisas Extranjeras (Divisas Offshore Identificadas - Integración)", "debe": 25000000.00, "haber": 0 },
        { "cuenta": "21991 - Pasivo por Decomiso / Restitución Ley 977", "debe": 0, "haber": 25000000.00 }
      ],
      cuentasT: [
        { "cuenta": "Colocación (Structuring C$ 500k/día × 60)", "debe": [], "haber": [], "saldo": "C$ 30,000,000.00" },
        { "cuenta": "Estratificación (Inmobiliaria + Exportadora)", "debe": [], "haber": [], "saldo": "C$ 17,500,000.00 (Sobreprecios)" },
        { "cuenta": "Integración (Divisas Limpias Offshore)", "debe": [], "haber": [], "saldo": "C$ 25,000,000.00 (USD Limpios)" },
        { "cuenta": "Total Lavado (3 Fases)", "debe": [], "haber": [], "saldo": "C$ 30,000,000.00 (Origen Ilícito)" },
        { "cuenta": "Empresas Pantalla (5 S.A. / Testaferros)", "debe": [], "haber": [], "saldo": "5 Empresas / 3 Testaferros / 1 Beneficiario Final" }
      ]
    },
    {
      titulo: "Caso 5: Perfil del Defraudador y Detección Temprana - Análisis Comportamental",
      enunciado: "Análisis de 50 casos fraude en Nicaragua (2018-2023) para construir perfil de riesgo y alertas tempranas. Variables: Género, Edad, Antigüedad, Nivel Jerárquico, Departamento, Educación, Historial Penal, Indicadores Comportamentales (Estilo vida > ingresos, Problemas personales, Quejas trabajo, Negativa vacaciones/rotación, Acceso sistemas sin supervisión). Resultados: 70% Hombres, 30% Mujeres (Mujeres mayor monto). Edad pico 35-45 años. Antigüedad >5 años (70% casos). Nivel: Gerencia Media/Alta (40% casos, 75% monto). Deptos: Contabilidad (20%), Operaciones (18%), Ventas (15%), Tesorería (12%). Educación: Universidad 60%. Historial Penal: 85% sin antecedentes. Indicadores: Estilo vida > ingresos (85%), Problemas personales (65%), Quejas trabajo (45%), Negativa vacaciones/rotación (60%), Acceso sistemas sin supervisión (70%). Construir Modelo Riesgo (Score 0-100) y Alertas Tempranas (Score >70 = Investigación Inmediata).",
      explicacion: "PERFIL DEFRAUDADOR NICARAGUA (Análisis 50 Casos 2018-2023):\n\nDEMOGRÁFICO:\n• Género: Hombres 70% (Monto Promedio C$ 15M), Mujeres 30% (Monto Promedio C$ 25M - mayor monto).\n• Edad: Pico 35-45 años (45% casos). >45 años = Mayor Monto (Promedio C$ 30M).\n• Antigüedad: >5 años = 70% casos (Acceso/Confianza). <2 años = 5% (Poca oportunidad).\n• Nivel Jerárquico: Gerencia Media/Alta = 40% casos, 75% Monto Total. Operativos = 60% casos, 25% Monto.\n• Departamento: Contabilidad (20%, Monto Alto), Operaciones (18%), Ventas (15%), Tesorería (12%), Compras (10%), Alta Gerencia (10%, Monto Muy Alto).\n• Educación: Universidad 60%, Posgrado 25%, Secundaria 15%.\n• Historial Penal: 85% SIN antecedentes penales previos.\n\nINDICADORES COMPORTAMENTALES (Alertas Tempranas):\n1. Estilo Vida > Ingresos Conocidos (85% casos): Autos lujo, viajes, casas > salario declarado.\n2. Problemas Personales (65%): Divorcio, adicciones (juego, alcohol), deudas usureras, enfermedad familiar costosa.\n3. Quejas Trabajo (45%): Insatisfacción salarial, falta reconocimiento, conflicto jefe.\n4. Negativa Vacaciones/Rotación (60%): \"Nadie más sabe hacer mi trabajo\", \"Si me voy se descubre\". Control exclusivo procesos/claves.\n5. Acceso Sistemas Sin Supervisión (70%): Usuario admin, contraseñas compartidas, logs desactivados, acceso remoto nocturno.\n\nMODELO RIESGO (Score 0-100):\nPeso Variables:\n- Estilo Vida > Ingresos: 25 pts\n- Acceso Sistemas Sin Supervisión: 20 pts\n- Negativa Vacaciones/Rotación: 15 pts\n- Problemas Personales: 15 pts\n- Antigüedad >5 años: 10 pts\n- Nivel Gerencial: 10 pts\n- Quejas Trabajo: 5 pts\n\nSCORE Y ALERTAS:\n- 0-30: Bajo Riesgo (Monitoreo Anual).\n- 31-50: Medio Riesgo (Monitoreo Semestral + Revisión Accesos).\n- 51-70: Alto Riesgo (Monitoreo Trimestral + Revisión Transacciones + Rotación Forzada).\n- 71-100: CRÍTICO (Investigación Inmediata + Suspensión Accesos + Auditoría Forense).\n\nIMPLEMENTACIÓN ALERTAS TEMPRANAS (Sistema Automatizado):\n1. HR: Reporte trimestral indicadores (vacaciones no tomadas >2 años, quejas formales, divorcios reportados).\n2. TI: Alertas automáticas (Acceso admin fuera horario, Descarga masiva datos, Cambio claves masivo, Acceso remoto nocturno).\n3. CONTABILIDAD: Alertas contables (Asientos usuario admin, Ajustes fines de semana, Cuentas contracíclicas).\n4. AUDITORÍA INTERNA: Muestreo dirigido Score >50 (Revisión transacciones, Entrevistas, Rotación).\n\nRESULTADO ESPERADO: Detección 80% fraudes ANTES de materializarse. Reducción 60% monto fraude. Cultura prevención.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Perfil Demográfico (Hombres 70%, Edad 35-45, Antigüedad >5 años)", "debe": [], "haber": [], "saldo": "70% Hombres / 35-45 años / >5 años antigüedad" },
        { "cuenta": "Nivel Jerárquico (Gerencial 40% casos = 75% Monto)", "debe": [], "haber": [], "saldo": "Gerencial = Mayor Riesgo/Monto" },
        { "cuenta": "Indicador #1: Estilo Vida > Ingresos (85%)", "debe": [], "haber": [], "saldo": "Alerta Temprana #1 (Peso 25)" },
        { "cuenta": "Indicador #2: Acceso Sistemas Sin Supervisión (70%)", "debe": [], "haber": [], "saldo": "Alerta Temprana #2 (Peso 20)" },
        { "cuenta": "Indicador #3: Negativa Vacaciones/Rotación (60%)", "debe": [], "haber": [], "saldo": "Alerta Temprana #3 (Peso 15)" },
        { "cuenta": "Modelo Score (0-100)", "debe": [], "haber": [], "saldo": ">70 = Investigación Inmediata" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-afor-u1-q1",
      pregunta: "¿Cuál es la diferencia fundamental entre una auditoría financiera (NIA) y una auditoría forense?",
      opciones: [
        "La forense la hace la policía y la financiera el contador",
        "La financiera opina sobre razonabilidad de EEFF (muestreo, materialidad); la forense investiga fraude/delitos para uso judicial (100% transacciones clave, evidencia cadena custodia, estándar prueba mayor)",
        "La forense es más barata y rápida",
        "No hay diferencia, son lo mismo con distinto nombre"
      ],
      respuestaCorrecta: 1,
      explicacion: "Auditoría financiera (NIA): Opinión razonabilidad EEFF, seguridad razonable, muestreo, materialidad. Auditoría forense: Investigación legal fraud/delitos, estándar prueba judicial, 100% transacciones sospechosas, cadena custodia evidencia."
    },
    {
      id: "car-afor-u1-q2",
      pregunta: "Según el Triángulo del Fraude de Cressey, ¿cuáles son los TRES elementos que DEBEN coexistir para que exista fraude?",
      opciones: [
        "Presión, Oportunidad y Racionalización",
        "Dinero, Poder y Contactos",
        "Intención, Acción y Resultado",
        "Cliente, Auditor y Estado"
      ],
      respuestaCorrecta: 0,
      explicacion: "Cressey: 1) Presión/Incentivo (necesidad), 2) Oportunidad (controles débiles), 3) Racionalización (justificación mental). Los tres deben estar presentes."
    },
    {
      id: "car-afor-u1-q3",
      pregunta: "¿Qué categoría de fraude (ACFE) tiene el MAYOR MONTO MEDIANO aunque sea la menos frecuente?",
      opciones: [
        "Apropiación Indebida de Activos",
        "Corrupción",
        "Estados Financieros Fraudulentos",
        "Ciberfraude"
      ],
      respuestaCorrecta: 2,
      explicacion: "Estados Financieros Fraudulentos (Financial Statement Fraud): 10% casos, pero MAYOR monto mediano (millones). Apropiación Indebida: 86% casos, menor monto. Corrupción: 43% casos, monto medio."
    },
    {
      id: "car-afor-u1-q4",
      pregunta: "En el Triángulo del Fraude, ¿qué representa la OPORTUNIDAD?",
      opciones: [
        "La necesidad económica del defraudador",
        "La capacidad de cometer fraude sin ser detectado (controles débiles, acceso sin supervisión)",
        "La justificación mental para cometer el fraude",
        "La presión de la gerencia por resultados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Oportunidad = Capacidad de cometer fraude sin ser detectado (controles débiles, falta segregación funciones, acceso sin supervisión, logs inactivos)."
    },
    {
      id: "car-afor-u1-q5",
      pregunta: "Según estudios ACFE, ¿qué departamento tiene la MAYOR FRECUENCIA de casos de fraude?",
      opciones: [
        "Alta Gerencia",
        "Contabilidad",
        "Operaciones",
        "Tesorería"
      ],
      respuestaCorrecta: 2,
      explicacion: "Operaciones (20%), Contabilidad (15%), Ventas (12%), Alta Gerencia (11%). Operaciones tiene mayor frecuencia por volumen transacciones y acceso activos."
    },
    {
      id: "car-afor-u1-q6",
      pregunta: "¿Qué esquema de fraude corresponde a 'Facturas fantasmas a clientes ficticios para inflar ingresos'?",
      opciones: [
        "Apropiación Indebida - Robo Efectivo",
        "Corrupción - Soborno",
        "Estados Financieros Fraudulentos - Ingresos Ficticios",
        "Apropiación Indebida - Esquema Nóminas Fantasmas"
      ],
      respuestaCorrecta: 2,
      explicacion: "Ingresos Ficticios (Fictitious Revenues) = Categoría Estados Financieros Fraudulentos. Facturas a clientes ficticios, reconocimiento anticipado, canje publicidad."
    },
    {
      id: "car-afor-u1-q7",
      pregunta: "Según estudios ACFE, ¿qué porcentaje de defraudadores NO tiene antecedentes penales previos?",
      opciones: [
        "50%",
        "70%",
        "85%",
        "95%"
      ],
      respuestaCorrecta: 2,
      explicacion: "85% de defraudadores NO tienen antecedentes penales previos. Suelen ser empleados de confianza sin historial criminal."
    },
    {
      id: "car-afor-u1-q7",
      pregunta: "En el Triángulo del Fraude, ¿qué representa la RACIONALIZACIÓN?",
      opciones: [
        "La presión económica",
        "La oportunidad de cometer el fraude",
        "La justificación mental para cometer el fraude (\"me lo merezco\", \"es un préstamo\")",
        "La oportunidad de no ser detectado"
      ],
      respuestaCorrecta: 2,
      explicacion: "Racionalización = Justificación mental: \"Me lo merezco\", \"Es un préstamo\", \"Todos lo hacen\", \"La empresa no lo notará\"."
    },
    {
      id: "car-afor-u1-q8",
      pregunta: "¿Cuál es el estándar de prueba en una auditoría forense comparado con una auditoría financiera?",
      opciones: [
        "Mismo estándar",
        "Forense: Preponderancia de evidencia (mayor que seguridad razonable)",
        "Forense: Seguridad razonable (menor)",
        "Forense: Prueba absoluta"
      ],
      respuestaCorrecta: 1,
      explicacion: "Auditoría Financiera = Seguridad Razonable (muestreo). Auditoría Forense = Preponderancia de Evidencia (estándar judicial, 100% transacciones clave, cadena custodia)."
    },
    {
      id: "car-afor-u1-q8",
      pregunta: "Según ACFE, ¿qué nivel jerárquico comete el MAYOR MONTO de fraude (aunque no la mayor frecuencia)?",
      opciones: [
        "Personal Operativo",
        "Gerencia Media",
        "Alta Gerencia / Directivos",
        "Tesorería"
      ],
      respuestaCorrecta: 2,
      explicacion: "Alta Gerencia/Directivos: 11% frecuencia pero 75% monto total fraude. Gerencia Media: 35% frecuencia. Operativo: 60% frecuencia, 25% monto."
    },
    {
      id: "car-afor-u1-q9",
      pregunta: "¿Qué delito tipifica el 'Structuring' (depósitos fraccionados para evadir reporte bancario) en Nicaragua?",
      opciones: [
        "Evasión Fiscal",
        "Lavado Activos (Art. 3 Ley 977) - Structuring",
        "Falsedad Ideológica",
        "Contrabando"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ley 977 Art. 3: Structuring (fraccionamiento depósitos efectivo bajo umbral reporte) = Lavado Activos (Fase Colocación). Pena 3-6 años prisión."
    },
    {
      id: "car-afor-u1-q10",
      pregunta: "¿Qué indica la 'Negativa a tomar vacaciones/rotación' en el perfil del defraudador?",
      opciones: [
        "Dedicación extrema al trabajo",
        "Control exclusivo de procesos/claves para ocultar fraude (\"nadie más sabe hacer mi trabajo\")",
        "Lealtad a la empresa",
        "No tiene significado"
      ],
      respuestaCorrecta: 1,
      explicacion: "Negativa vacaciones/rotación (60% casos): \"Nadie más sabe hacer mi trabajo\", \"Si me voy se descubre\". Control exclusivo procesos/claves para ocultar fraude."
    },
    {
      id: "car-afor-u1-q11",
      pregunta: "Según Ley 977, ¿qué sanción tiene el 'Structuring' (depósitos fraccionados)?",
      opciones: [
        "Multa C$ 50,000",
        "Prisión 3-6 años (Lavado Activos - Fase Colocación)",
        "Solo multa administrativa",
        "Solo cierre cuenta bancaria"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ley 977 Art. 3: Structuring = Lavado Activos (Fase Colocación). Pena prisión 3-6 años."
    },
    {
      id: "car-afor-u1-q12",
      pregunta: "En el perfil del defraudador (ACFE), ¿qué porcentaje NO tiene antecedentes penales previos?",
      opciones: [
        "50%",
        "70%",
        "85%",
        "95%"
      ],
      respuestaCorrecta: 2,
      explicacion: "85% de defraudadores NO tienen antecedentes penales previos. Suelen ser empleados de confianza sin historial criminal."
    }
  ]
};