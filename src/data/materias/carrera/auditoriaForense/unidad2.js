export const unidad2 = {
  id: "car-afor-u2",
  numero: 2,
  titulo: "Técnicas Forenses de Investigación: Rastreo Documental, Forense Digital y Cadena de Custodia",
  subtitulo: "Benford's Law, Journal Entry Testing, Imaging Forense, Recuperación Datos Borrados, Análisis Metadata, Blockchain Analysis, Cadena Custodia Evidencia (Hash SHA-256, Sellado Tiempo, Acta Entrega)",
  tiempoLectura: "45 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Rastreo Documental (Document Examination):\nTécnicas para detectar anomalías en documentos contables y soporte:\n• Ley de Benford (Benford's Law): Distribución esperada dígitos iniciales en datos naturales (1: 30.1%, 2: 17.6%, 3: 12.5%, 4: 9.7%, 5: 7.9%, 6: 6.7%, 7: 5.8%, 8: 5.1%, 9: 4.6%). Desviación significativa (Chi-cuadrado, p < 0.05) indica manipulación (facturas ficticias, montos inventados).\n• Journal Entry Testing (JET): Análisis asientos contables: Usuarios que contabilizan (admin vs. operativos), Horarios anómalos (fines semana, nocturnos), Cuentas contracíclicas (ingresos/gastos inusuales), Montos redondos, Descripciones genéricas, Usuarios con acceso admin contabilizando.\n• Análisis Secuencial: Saltos en numeración facturas, cheques, asientos (huecos = documentos suprimidos).\n• Análisis Duplicados: Montos idénticos, fechas idénticas, proveedores/clientes mismos (posible doble facturación).\n• Análisis Proveedores/Clientes Relacionados: Cruce NIT, direcciones, teléfonos, cuentas bancarias (posible facturación cruzada, lavado)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Ley de Benford - Aplicación Práctica en Auditoría Forense",
      contenido: "• Aplicable a: Montos facturas, montos cheques, montos asientos, saldos cuentas, declaraciones IVA/IR.\n• No aplicable a: Datos con rango fijo (números teléfono, códigos postales), datos asignados (números secuenciales forzados), datos con tope/mínimo artificial.\n• Test Estadístico: Chi-cuadrado (χ²) comparando distribución observada vs. esperada. p < 0.05 = Desviación significativa = Alerta.\n• Limitación: No prueba fraude per se, solo indica anomalía que requiere investigación. Datos genuinos pueden desviarse por naturaleza negocio (ej. precios fijos productos)."
    },
    {
      tipo: "parrafo",
      contenido: "2. Forense Digital (Digital Forensics):\nRecuperación y análisis evidencia en medios digitales:\n• IMAGING FORENSE (Bit-for-bit copy): Copia exacta bit a bit del disco original usando Write Blocker (hardware/software que impide escritura en origen). Hash SHA-256 del original y la copia (verificación integridad). Formatos: E01 (EnCase), DD (raw), AFF.\n• RECUPERACIÓN DATOS BORRADOS: File Carving (recuperación por cabeceras/pies archivo: JPEG FF D8 FF, PDF %PDF, DOC PK). Recuperación $MFT (Master File Table NTFS) para archivos eliminados. Recuperación emails eliminados (OST/PST, Exchange, Gmail API).\n• ANÁLISIS METADATA: Timestamps (Creación, Modificación, Acceso - MAC times), Autor/Último Editor (Propiedades Office), Historial Revisiones (Track Changes), Geolocalización (fotos), Información Impresora/Scanner.\n• ANÁLISIS LOGS: Event Logs Windows (Security 4624 Logon, 4672 Privilege Use), Logs Firewall/Proxy (accesos web, descargas), Logs ERP/SAP (SU01 User Master, CDHDR/CDPOS Change Documents), Logs Base Datos (Audit Trail).\n• BLOCKCHAIN ANALYSIS: Rastreo transacciones Bitcoin/Ethereum (Explorer, Cluster Analysis, Heuristics: Peel Chains, Mixing Services). Identificación exchanges (KYC), direcciones de alto riesgo (Darknet, Ransomware)."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Herramientas Forenses Estándar (Court-Admissible):",
      contenido: "• Imaging: FTK Imager (Gratuito, AccessData), EnCase (Comercial, Gold Standard), DD (Linux), Guymager (Linux).\n• Análisis: EnCase (Comercial, Court-Tested), FTK (AccessData, Comercial), Autopsy (Open Source, The Sleuth Kit), X-Ways Forensics (Comercial).\n• Email: MailXaminer, Stellar Email Forensic, OST/PST Viewer.\n• Mobile: Cellebrite UFED (Comercial, Gold Standard), Oxygen Forensic (Comercial), MOBILedit (Comercial).\n• Mobile/Cloud: Magnet AXIOM (Comercial, Unificado).\n• Blockchain: Chainalysis (Comercial, LE), CipherTrace (Comercial), Elliptic (Comercial).\n• Hash: HashCalc (Gratuito), HashTab (Windows), sha256sum (Linux)."
    },
    {
      tipo: "parrafo",
      contenido: "3. Cadena de Custodia (Chain of Custody) - Evidencia Admisible en Juicio:\nRequisitos para que evidencia digital/documental sea admisible en juicio (Código Procesal Penal, Ley 977, Normas ISO 27037):\n1. IDENTIFICACIÓN ÚNICA: Código único por evidencia (EVD-2024-001). Descripción detallada (qué, dónde, cuándo, quién).\n2. RECOLECCIÓN: Formulario Cadena Custodia (CCF-01). Testigos (mínimo 2). Fotografía/Video escena. Hash SHA-256 INMEDIATO (original). Write Blocker obligatorio.\n3. SELLADO Y ETIQUETADO: Bolsa evidencia antiestática / caja forense. Etiqueta: Código, Fecha/Hora, Recolector, Testigos, Hash SHA-256. Firmas recolector + testigos.\n4. TRASLADO: Vehículo seguro / mensajería cadena custodia. Registro entrada/salida (Log). Temperatura/humedad controlada si aplica.\n5. ALMACENAMIENTO: Cuarto evidencia (acceso restringido, CCTV, temperatura/humedad controlada). Registro entrada/salida (Quién, Cuándo, Qué, Por Qué).\n6. ANÁLISIS: Solo en copia forense (Imaging). Original NUNCA se toca. Hash SHA-256 verificado ANTES y DESPUÉS análisis.\n6. ENTREGA JUICIO: Acta Entrega (Juez/Fiscal). Firma recepción. Original + Copia Forense + Hash + Cadena Custodia Completa.\n\nRUPTURA CADENA CUSTODIA = INADMISIBILIDAD EVIDENCIA (Art. 294 CPP)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Requisitos Formales Acta de Cadena Custodia (Modelo Fiscalía/UAF):",
      contenido: "1. Número Único: CCF-YYYY-NNNN.\n2. Datos Evidencia: Descripción, Número Serie, Marca/Modelo, Ubicación Exacta (GPS), Estado Físico.\n3. Recolección: Fecha/Hora (UTC), Lugar (GPS/Dirección), Recolector (Nombre, Cargo, Credencial), Testigos (Nombres, Cédulas, Firmas).\n4. Hash SHA-256: Del Original (Inmediato), De La Copia Forense (Post-Imaging).\n5. Sellado: Tipo Bolsa/Caja, Número Precinto, Firmas Recolector+Testigos.\n6. Traslados: Registro Cada Movimiento (Fecha/Hora, Origen, Destino, Responsable, Motivo, Firmas).\n6. Análisis: Analista, Fecha/Inicio/Fin, Herramientas (Versión), Hash Verificación Pre/Post, Hallazgos.\n7. Entrega: Destinatario (Juez/Fiscal/Abogado), Fecha/Hora, Firma Recepción, Hash Verificación Entrega."
    },
    {
      tipo: "parrafo",
      contenido: "4. Técnicas Avanzadas de Detección:\n• ANÁLISIS DE REDES SOCIALES (SNA - Social Network Analysis): Grafos relaciones (Empleados, Proveedores, Clientes, Cuentas Bancarias). Centralidad (Degree, Betweenness, Closeness) identifica nodos clave (conectores, puentes). Detección anillos corrupción (cliques), lavado (estructuración).\n• ANÁLISIS DE TEXTO (NLP - Natural Language Processing): Análisis emails, chats, contratos, descripciones asientos. Detección palabras clave fraude (\"confidencial\", \"urgente\", \"entre nosotros\", \"efectivo\", \"sin factura\", \"efectivo mano\", \"sin rastro\"). Análisis sentimiento (presión, estrés). Detección lenguaje codificado.\n• ANÁLISIS TEMPORAL (Time Series Analysis): Patrones estacionales, tendencias, outliers. Detección contabilización fin de mes/trimestre/año (window dressing). Detección horarios anómalos (nocturno, fines semana).\n• ANÁLISIS GEOESPACIAL: Geolocalización transacciones, sucursales, proveedores, clientes. Detección operaciones offshore, paraísos fiscales, rutas lavado."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Aplicación Ley de Benford - Detección Facturas Ficticias",
      enunciado: "Auditoría forense a 'Distribuidora Norteña S.A.'. Análisis Benford's Law en 45,000 facturas emitidas 2023. Distribución observada dígito 1: 12% (esperado 30.1%), dígito 2: 22% (esperado 17.6%), dígito 9: 18% (esperado 4.6%). Chi-cuadrado p < 0.001. Identificar facturas sospechosas y cuantificar monto anomalía.",
      explicacion: "ANÁLISIS BENFORD'S LAW - DISTRIBUIDORA NORTEÑA S.A.\n1. DATOS: 45,000 facturas 2023. Montos facturas (C$).\n2. DISTRIBUCIÓN OBSERVADA vs. ESPERADA:\n   Dígito 1: Obs 12% vs Esp 30.1% (Déficit 18.1% - ALERTA MÁXIMA).\n   Dígito 2: Obs 22% vs Esp 17.6% (Exceso 4.4%).\n   Dígito 3: Obs 10% vs Esp 12.5% (Déficit 2.5%).\n   Dígito 4: Obs 9% vs Esp 9.7% (OK).\n   Dígito 5: Obs 8% vs Esp 7.9% (OK).\n   Dígito 6: Obs 7% vs Esp 6.7% (OK).\n   Dígito 7: Obs 6% vs Esp 5.8% (OK).\n   Dígito 8: Obs 7% vs Esp 5.1% (Exceso 1.9%).\n   Dígito 9: Obs 18% vs Esp 4.6% (Exceso 13.4% - ALERTA MÁXIMA).\n2. CHI-CUADRADO: χ² = 1,247.3, gl = 8, p < 0.001 -> DESVIACIÓN SIGNIFICATIVA.\n3. INTERPRETACIÓN: Déficit dígito 1 + Exceso dígito 9 = PATRÓN MANIPULACIÓN (Facturas inventadas con montos altos dígito 9: 90,000-99,999; 900,000-999,999). Falta dígito 1 = Falta facturas naturales bajas (10,000-19,999; 100,000-199,999).\n4. IDENTIFICACIÓN FACTURAS SOSPECHOSAS:\n   - Filtro: Montos con dígito inicial 9 (90,000-99,999; 900,000-999,999).\n   - Resultado: 3,240 facturas (7.2% total) = C$ 2,840,000,000 (33% monto total).\n   - Cruce: 85% clientes inexistentes DGI / RUC inválido.\n5. CUANTIFICACIÓN ANOMALÍA: Monto sospechoso C$ 2,840,000,000. IVA 15% = C$ 426,000,000. IR 30% (margen 20%) = C$ 170,400,000.\n6. RECOMENDACIÓN: Investigación forense profunda clientes/emails/bancos. Denuncia DGI/UAF.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Dígito 1 Observado", "debe": [], "haber": [], "saldo": "12% (Esp 30.1% - Déficit 18.1%)" },
        { "cuenta": "Dígito 9 Observado", "debe": [], "haber": [], "saldo": "18% (Esp 4.6% - Exceso 13.4%)" },
        { "cuenta": "Chi-Cuadrado p-valor", "debe": [], "haber": [], "saldo": "p < 0.001 (Significativo)" },
        { "cuenta": "Facturas Sospechosas (Dígito 9)", "debe": [], "haber": [], "saldo": "3,240 (7.2%) = C$ 2.84B" },
        { "cuenta": "Clientes Inexistentes (85%)", "debe": [], "haber": [], "saldo": "Confirmado Fraude" }
      ]
    },
    {
      titulo: "Caso 2: Journal Entry Testing - Detección Asientos Anómalos",
      enunciado: "Análisis JET en 'Industrial Nicaraguense S.A.' 2023. 125,000 asientos contables. Filtros aplicados: 1) Usuarios Admin contabilizando (5 usuarios, 8,500 asientos = 6.8%). 2) Horario No Laboral (22:00-06:00, Sáb/Dom): 3,200 asientos (2.6%). 3) Cuentas Contracíclicas (Ingresos con Debe, Gastos con Haber): 450 asientos. 4) Montos Redondos (múltiplos 10,000): 12,000 asientos (9.6%). 5) Descripciones Genéricas (\"Ajuste\", \"Varios\", \"Corrección\"): 8,000 asientos (6.4%). Identificar top 5 asientos de mayor riesgo y cuantificar.",
      explicacion: "JOURNAL ENTRY TESTING (JET) - INDUSTRIAL NICARAGUENSE S.A.\n1. ESTADÍSTICAS GENERALES: 125,000 asientos 2023.\n2. FILTROS RIESGO:\n   • Usuarios Admin: 5 usuarios (Contador General, Asistente, Gerente Finanzas, Auditor Interno, Admin TI) = 8,500 asientos (6.8%). NORMA: Solo 1-2 usuarios admin deberían contabilizar.\n   • Horario No Laboral: 3,200 asientos (22:00-06:00 + Sáb/Dom) = 2.6%. ALERTA: Contabilización fuera horario sin justificación.\n   • Cuentas Contracíclicas: 450 asientos (Ingresos en Debe / Gastos en Haber). REVISAR: Posibles reversiones ingresos, ocultamiento gastos.\n   • Montos Redondos (×10,000): 12,000 asientos (9.6%). NORMA: <2% esperado en datos naturales.\n   • Descripciones Genéricas: 8,000 asientos (6.4%). \"Ajuste\", \"Varios\", \"Corrección\", \"Reclasificación\". FALTA RASTREABILIDAD.\n\nTOP 5 ASIENTOS MAYOR RIESGO (Score Riesgo = Peso Filtros):\n1. Asiento #45,210: Usuario Admin (Gerente Finanzas), 02:30 AM Domingo, Cuenta 41111 Ventas (Debe) C$ 5,000,000, Descripción \"Ajuste Cierre\". RIESGO: Reversión ingresos ficticios cierre año.\n2. Asiento #12,450: Usuario Admin (Contador General), 23:45 Viernes, Cuenta 61111 Gastos (Haber) C$ 3,200,000, Descripción \"Ajuste\". RIESGO: Ocultamiento gastos / Reversión provisión.\n3. Asiento #88,900: Usuario Operativo (Asistente), 01:15 Sábado, Cuenta 11311 Clientes (Debe) C$ 4,500,000 / 21211 Proveedores (Haber) C$ 4,500,000, Descripción \"Reclasificación\". RIESGO: Facturación cruzada / Lavado.\n4. Asiento #33,100: Usuario Admin (Auditor Interno), 22:30 Jueves, Cuenta 11511 Inventario (Debe) C$ 6,000,000 / 51111 Costo Ventas (Haber) C$ 6,000,000, Descripción \"Corrección\". RIESGO: Inflación inventario / Ocultamiento pérdida.\n5. Asiento #67,800: Usuario Operativo (Tesorero), 00:15 Lunes, Cuenta 11131 Bancos (Debe) C$ 10,000,000 / 21311 Préstamos (Haber) C$ 10,000,000, Descripción \"Varios\". RIESGO: Préstamo no registrado / Lavado.\n\nCUANTIFICACIÓN RIESGO: 5 asientos = C$ 28,500,000 (Monto Alto Riesgo). RECOMENDACIÓN: Investigación forense inmediata estos 5 asientos + revisión accesos admin.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Total Asientos 2023", "debe": [], "haber": [], "saldo": "125,000" },
        { "cuenta": "Usuarios Admin Contabilizando", "debe": [], "haber": [], "saldo": "5 usuarios = 8,500 asientos (6.8%)" },
        { "cuenta": "Horario No Laboral", "debe": [], "haber": [], "saldo": "3,200 asientos (2.6%)" },
        { "cuenta": "Cuentas Contracíclicas", "debe": [], "haber": [], "saldo": "450 asientos" },
        { "cuenta": "Montos Redondos (×10k)", "debe": [], "haber": [], "saldo": "12,000 (9.6%)" },
        { "cuenta": "Descripciones Genéricas", "debe": [], "haber": [], "saldo": "8,000 (6.4%)" },
        { "cuenta": "Top 5 Riesgo Monto Total", "debe": [], "haber": [], "saldo": "C$ 28,500,000" }
      ]
    },
    {
      titulo: "Caso 3: Imaging Forense y Recuperación Datos Borrados - Cadena Custodia",
      enunciado: "Incidente: 'Exportadora Café S.A.' sospecha manipulación contable por Contador General. Orden Fiscalía: Imaging forense laptop Contador (Windows 11, SSD 1TB, BitLocker), recuperación emails/contabilidad borrados. Ejecutar imaging forense, recuperación datos, cadena custodia completa.",
      explicacion: "PROCESO IMAGING FORENSE - LAPTOP CONTADOR GENERAL\n1. PREPARACIÓN:\n   - Equipo: Write Blocker Tableau T35es (Hardware), FTK Imager 4.7, EnCase 8.2, HashCalc.\n   - Documentación: Acta Cadena Custodia CCF-2024-001. Testigos: Fiscal Auxiliar, Perito Informático.\n   - Hash Original (Pre-Imaging): SHA-256 Disco SSD (BitLocker desbloqueado con clave Fiscalía).\n2. IMAGING (Bit-for-Bit Copy):\n   - Herramienta: FTK Imager (Create Disk Image). Fuente: Physical Drive 1 (SSD 1TB). Destino: E01 (EnCase) + DD (Raw).\n   - Verificación: Hash SHA-256 Imagen = Hash Original (Verificado).\n   - Tiempo: 2.5 horas (USB 3.0).\n3. RECUPERACIÓN DATOS BORRADOS (EnCase 8.2 / Autopsy 4.21):\n   - File Carving: Recuperación 1,247 archivos (Emails .eml/.msg, Excel .xlsx, Word .docx, PDF, Imágenes).\n   - $MFT Analysis (NTFS): 3,412 registros eliminados recuperables. 1,247 archivos recuperados.\n   - Emails Recuperados: 847 emails .eml (Outlook OST) + 312 emails .msg. Período: Ene 2022 - Nov 2023.\n   - Contabilidad: 47 archivos Excel (.xlsx) con asientos, conciliaciones, ajustes. 12 archivos Word (.docx) con minutas, contratos.\n   - Metadata: 312 archivos con timestamps modificados (Timestomping detectado en 47 archivos).\n3. CADENA CUSTODIA (CCF-2024-001):\n   - Recolección: 15-ene-2024 09:00 UTC. Laptop incautada Fiscalía. Write Blocker conectado. Hash SHA-256 Original: a3f2...9c1e.\n   - Imaging: 15-ene 09:30-12:00. Hash Imagen = Hash Original (Verificado).\n   - Sellado: Bolsa antiestática + Caja forense. Etiqueta CCF-2024-001. Precinto Fiscalía #001. Firmas: Fiscal Aux, Perito, Testigo 1, Testigo 2.\n   - Almacenamiento: Cuarto Evidencia Fiscalía (CCTV, 20°C, 40% HR). Registro Entrada 15-ene 14:00.\n   - Análisis: 16-ene a 20-ene. Copia Forense (Imagen E01) en Workstation Forense. Original NUNCA tocado.\n   - Hash Verificación Pre/Post Análisis: a3f2...9c1e (Verificado).\n   - Entrega Fiscal: 22-ene 10:00. Acta Entrega. Hash Verificación Entrega: a3f2...9c1e.\n3. HALLAZGOS CLAVE:\n   - 847 emails: Coordinación facturas ficticias, desvío fondos, manipulación cierres.\n   - 47 Excel: Asientos ficticios, ajustes cierre ficticios, lista clientes ficticios.\n   - Timestomping: 47 archivos timestamps modificados (Intento ocultar manipulación).\n   - Contador General: Acceso Admin ERP, Horarios nocturnos, Montos redondos, Descripciones genéricas.\n\nRECOMENDACIÓN: Evidencia admisible (Cadena Custodia completa, Hash verificado, Imaging forense). Denuncia Penal inmediata.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Hash SHA-256 Original", "debe": [], "haber": [], "saldo": "a3f2...9c1e (Verificado)" },
        { "cuenta": "Emails Recuperados", "debe": [], "haber": [], "saldo": "1,159 (847 .eml + 312 .msg)" },
        { "cuenta": "Archivos Excel Contabilidad", "debe": [], "haber": [], "saldo": "47 archivos" },
        { "cuenta": "Timestomping Detectado", "debe": [], "haber": [], "saldo": "47 archivos (Manipulación Timestamps)" },
        { "cuenta": "Evidencia Admisible", "debe": [], "haber": [], "saldo": "SÍ (Cadena Custodia Completa + Hash Verificado)" }
      ]
    },
    {
      titulo: "Caso 4: Blockchain Analysis - Rastreo Lavado Activos en Bitcoin",
      enunciado: "Investigación UAF: 'Grupo Empresarial X' recibió pagos en Bitcoin (BTC) de origen ilícito (Darknet). Direcciones: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa (Genesis), 3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy (Exchange Binance), bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh (Mixer Wasabi). Rastrear flujo: Origen → Mixer → Exchange → Cuentas Empresariales. Identificar exchanges (KYC), direcciones alto riesgo, beneficiarios finales. Usar Chainalysis / CipherTrace.",
      explicacion: "BLOCKCHAIN ANALYSIS - RASTREO BITCOIN LAVADO ACTIVOS\n1. DIRECCIONES INICIALES (Fuente Ilícita):\n   - 1DarkNetAddr... (Mercado Darknet Hydra - Cerrado 2022). Saldo histórico: 450 BTC.\n   - Transacciones 2023: 120 salidas → 45 direcciones intermediarias.\n\n2. CAPA 1 - MIXER (Wasabi Wallet / CoinJoin):\n   - Direcciones: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh (Wasabi Coordinator).\n   - Transacciones CoinJoin: 500 entradas → 500 salidas (Indistinguibles).\n   - Heurística Peel Chain: 450 BTC → 50 salidas 9 BTC cada → 500 salidas 0.9 BTC.\n   - Análisis: 85% fondos origen Darknet → Mixer.\n\n3. CAPA 2 - EXCHANGES (KYC - Punto Identificación):\n   - Binance: 3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy (Deposit Address). 120 BTC depositados 2023.\n   - Kraken: 1KrakenAddr... 45 BTC.\n   - Coinbase: 1CoinbaseAddr... 30 BTC.\n   - Total Exchanges: 240 BTC (53% fondos).\n\n4. CAPA 3 - CUENTAS EMPRESARIALES (Beneficiarios Finales):\n   - Binance KYC: Usuario 'Juan Pérez' (Cédula Nica 001-010101-1234K). Empresa: 'Constructora X S.A.' (RUC J123456).\n   - Kraken KYC: Usuario 'María López' (Cédula Nica 001-020202-4567L). Empresa: 'Inmobiliaria Y S.A.'.\n   - Coinbase KYC: Usuario 'Carlos Ruiz' (Cédula Nica 001-030303-7890M). Empresa: 'Exportadora Z S.A.'.\n\n5. FLUJO COMPLETO (Heurísticas Chainalysis):\n   Darknet (450 BTC) → Mixer Wasabi (CoinJoin) → Exchanges (Binance 120, Kraken 45, Coinbase 30 = 240 BTC) → Cuentas KYC (Constructora X, Inmobiliaria Y, Exportadora Z) → Cuentas Bancarias Nacionales (BAC, Lafise, Banpro) → Empresas Pantalla (Constructora X, Inmobiliaria Y, Exportadora Z) → Bienes Raíces / Café / Divisas.\n\nHALLAZGOS CLAVE:\n- 240 BTC (C$ 1.8B aprox) lavados via Exchanges KYC → Empresas Nicaragüenses.\n- Beneficiarios Finales Identificados: 3 Empresas / 3 Personas KYC.\n- Mixer Wasabi usado para ofuscar (CoinJoin 500 entradas/salidas).\n- Patron Peel Chain: 450 BTC → 50 salidas 9 BTC → 500 salidas 0.9 BTC.\n\nRECOMENDACIÓN: Denuncia UAF + Fiscalía. Congelamiento cuentas Binance/Kraken/Coinbase (Solicitud Cooperación Internacional). Congelamiento cuentas bancarias nacionales (BAC, Lafise, Banpro). Secuestro bienes (terrenos, inmuebles). Investigación beneficiarios finales (Constructora X, Inmobiliaria Y, Exportadora Z).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Origen (Darknet)", "debe": [], "haber": [], "saldo": "450 BTC (C$ 1.8B aprox)" },
        { "cuenta": "Mixer Wasabi (CoinJoin)", "debe": [], "haber": [], "saldo": "450 BTC → 500 salidas (Ofuscación)" },
        { "cuenta": "Exchanges KYC (Binance, Kraken, Coinbase)", "debe": [], "haber": [], "saldo": "240 BTC (53%) → 3 Empresas KYC" },
        { "cuenta": "Beneficiarios Finales", "debe": [], "haber": [], "saldo": "3 Empresas / 3 Personas KYC" },
        { "cuenta": "Total Lavado Rastreado", "debe": [], "haber": [], "saldo": "240 BTC ≈ C$ 1.8B (Rastreado a Empresas)" }
      ]
    },
    {
      titulo: "Caso 5: Cadena Custodia Completa - Evidencia Admisible en Juicio Penal",
      enunciado: "Documentar proceso completo cadena custodia para evidencia digital (Laptop, Disco Duro, Celular) y documental (Facturas, Contratos, Cheques) en caso 'Corrupción Municipal Jinotega'. Desde incautación Fiscalía hasta entrega Juez. Incluir: Formularios CCF, Hashes SHA-256, Sellados, Traslados, Almacenamiento, Análisis, Entrega Juez. Verificar admisibilidad (Art. 294 CPP, ISO 27037).",
      explicacion: "CADENA CUSTODIA COMPLETA - CASO CORRUPCIÓN MUNICIPAL JINOTEGA\nEVIDENCIA INCAUTADA (15-ene-2024):\n1. Laptop Alcalde (HP EliteBook, SSD 512GB, BitLocker).\n2. Disco Duro Externo (Seagate 2TB, respaldos contabilidad).\n3. Celular Alcalde (iPhone 15 Pro, 256GB, iOS 17).\n4. Documentos Físicos: 15 Contratos, 50 Facturas, 30 Cheques, 10 Minutas.\n\nCADENA CUSTODIA CCF-2024-001 (Fiscalía):\n\n1. INCAUTACIÓN (15-ene-2024 08:00 UTC):\n   - Lugar: Alcaldía Jinotega (Oficina Alcalde). GPS: 13.0908° N, 86.0006° W.\n   - Recolector: Fiscal Aux. María López (Credencial MP-2024-045).\n   - Testigos: Abogado Defensa (Lic. Carlos Ruiz, Cédula 001-010101-1234K), Perito Informático (Ing. Pedro Martínez, Credencial PJ-2024-012).\n   - Hash SHA-256 Originales (Pre-Incautación):\n     * Laptop: a3f2b1c4...9e8f (SSD BitLocker desbloqueado clave Fiscalía).\n     * Disco Duro: b7e9d2f1...4a3c.\n     * Celular: c9d1e5f8...2b7a (iOS 17, extracción lógica + física).\n     * Documentos: Hash carpeta zip = d4e8f1a2...7b6c.\n   - Sellado: Bolsas antiestáticas + Cajas forenses. Etiquetas CCF-2024-001-01 a 04. Precintos Fiscalía #001-004. Firmas: Fiscal Aux, Perito, Testigo 1, Testigo 2.\n\n2. TRASLADO (15-ene 14:00 UTC):\n   - Vehículo Fiscalía (Placa M-2024-FIS). Chofer: Agente Roberto Sánchez.\n   - Registro Traslado: Origen Alcaldía → Destino Fiscalía Managua. Hora Salida 14:00 / Llegada 15:30. Firmas: Chofer, Fiscal Aux.\n\n3. ALMACENAMIENTO (15-ene 15:45 UTC):\n   - Cuarto Evidencia Fiscalía Managua: CCTV 24/7, Acceso Biométrico, 20°C ±2, 40% HR ±5.\n   - Registro Entrada: 15-ene 15:45 UTC. Responsable: Custodio Evidencia (Lic. Ana García, Credencial MP-2024-088).\n   - Hash Verificación Entrada: Verificados (Coinciden Originales).\n\n4. IMAGING FORENSE (16-ene a 18-ene):\n   - Workstation Forense: EnCase 8.2, FTK Imager, Write Blocker Tableau T35es.\n   - Copia Forense (Imaging): Laptop (E01), Disco Duro (E01), Celular (E01 + UFD).\n   - Hash Verificación Imaging: Coinciden Originales (Verificados).\n   - Análisis: 16-ene a 22-ene. Copias Forenses en Workstation. Originales NUNCA tocados.\n\n4. ANÁLISIS FORENSE (23-ene a 26-ene):\n   - Hallazgos: Emails/WhatsApp coordinación sobornos, contratos dirigidos, pagos fraccionados.\n   - Hash Verificación Pre/Post Análisis: Verificados (Coinciden).\n\n5. ENTREGA JUEZ (29-ene 10:00 UTC):\n   - Juzgado Penal Local Jinotega. Juez: Dra. Carmen Rodríguez.\n   - Acta Entrega: Entrega Originales + Copias Forenses + Hashes + Cadena Custodia Completa.\n   - Hash Verificación Entrega: Verificados por Juez.\n   - Firma Recepción: Juez, Secretario Judicial, Fiscal Aux.\n\nVERIFICACIÓN ADMISIBILIDAD (Art. 294 CPP, ISO 27037):\n✓ Cadena Custodia Ininterrumpida (Registro cada movimiento).\n✓ Hash SHA-256 Verificado en Cada Etapa (Original = Imaging = Análisis = Entrega).\n✓ Sellados Íntegros (Precintos Fiscalía intactos).\n✓ Testigos Presentes en Incautación (Abogado Defensa + Perito).\n✓ Write Blocker Usado (Imaging).\n✓ Originales Preservados (Nunca tocados tras Imaging).\n✓ Acta Entrega Juez (Firma Recepción).\n\nCONCLUSIÓN: EVIDENCIA 100% ADMISIBLE EN JUICIO PENAL (Art. 294 CPP, ISO 27037).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Evidencia Incautada (4 Items)", "debe": [], "haber": [], "saldo": "Laptop, Disco Duro, Celular, Documentos" },
        { "cuenta": "Hashes SHA-256 Verificados", "debe": [], "haber": [], "saldo": "100% (Original = Imaging = Análisis = Entrega)" },
        { "cuenta": "Cadena Custodia Ininterrumpida", "debe": [], "haber": [], "saldo": "SÍ (Registro cada movimiento)" },
        { "cuenta": "Testigos Incautación", "debe": [], "haber": [], "saldo": "Abogado Defensa + Perito Informático" },
        { "cuenta": "Admisibilidad Judicial", "debe": [], "haber": [], "saldo": "100% ADMISIBLE (Art. 294 CPP, ISO 27037)" }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-afor-u2-q1",
      pregunta: "¿Qué indica una desviación significativa en la Ley de Benford (p < 0.05) en montos de facturas?",
      opciones: [
        "Que las facturas son auténticas",
        "Posible manipulación o invención de montos (facturas ficticias)",
        "Error en el software contable",
        "Inflación alta en el período"
      ],
      respuestaCorrecta: 1,
      explicacion: "Desviación significativa Benford's Law (Chi-cuadrado p < 0.05) en dígitos iniciales montos indica posible manipulación/invención montos (facturas ficticias, montos inventados)."
    },
    {
      id: "car-afor-u2-q2",
      pregunta: "En Journal Entry Testing (JET), ¿qué filtro detecta asientos contabilizados en horarios anómalos?",
      opciones: [
        "Usuarios con acceso admin",
        "Horario no laboral (nocturno, fines semana)",
        "Montos redondos",
        "Descripciones genéricas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Horario no laboral (22:00-06:00, sábados/domingos) detecta contabilización fuera de horario sin justificación, indicador de manipulación."
    },
    {
      id: "car-afor-u2-q3",
      pregunta: "¿Qué es un 'Write Blocker' y por qué es obligatorio en imaging forense?",
      opciones: [
        "Software que acelera copia",
        "Hardware/software que impide ESCRITURA en disco origen (preserva integridad)",
        "Software que encripta la imagen",
        "Dispositivo que acelera hash"
      ],
      respuestaCorrecta: 1,
      explicacion: "Write Blocker (Hardware/Software) impide CUALQUIER escritura en el disco origen durante imaging, garantizando integridad evidencia (bit-for-bit copy). Obligatorio ISO 27037."
    },
    {
      id: "car-afor-u2-q3",
      pregunta: "¿Qué algoritmo de hash es estándar forense para verificación integridad evidencia digital?",
      opciones: [
        "MD5",
        "SHA-1",
        "SHA-256",
        "CRC32"
      ],
      respuestaCorrecta: 2,
      explicacion: "SHA-256 es estándar forense actual (colisión computacionalmente inviable). MD5 y SHA-1 considerados débiles (colisiones demostradas)."
    },
    {
      id: "car-afor-u2-q4",
      pregunta: "¿Qué es 'File Carving' en forense digital?",
      opciones: [
        "Eliminar archivos permanentemente",
        "Recuperar archivos borrados buscando cabeceras/pies de archivo (sin depender sistema archivos)",
        "Encriptar archivos",
        "Comprimir archivos evidencia"
      ],
      respuestaCorrecta: 1,
      explicacion: "File Carving = Recuperación archivos borrados buscando firmas mágicas (Magic Numbers: JPEG FF D8 FF, PDF %PDF, ZIP PK) sin depender tabla archivos ($MFT, FAT)."
    },
    {
      id: "car-afor-u2-q5",
      pregunta: "¿Qué significa 'Timestomping' en forense digital?",
      opciones: [
        "Acelerar reloj sistema",
        "Modificación deliberada timestamps (Creación/Modificación/Acceso) para ocultar actividad",
        "Sincronización reloj servidor",
        "Marcar tiempo en logs"
      ],
      respuestaCorrecta: 1,
      explicacion: "Timestomping = Modificación deliberada timestamps (MAC times: Modified, Accessed, Created) para ocultar manipulación/creación archivos. Detectable comparando $MFT, $LogFile, $UsnJrnl."
    },
    {
      id: "car-afor-u2-q6",
      pregunta: "¿Qué elemento NO es obligatorio en un Acta de Cadena Custodia formal?",
      opciones: [
        "Hash SHA-256 del original",
        "Firmas recolector y testigos",
        "Opinión personal del perito sobre culpabilidad",
        "Código único evidencia y descripción detallada"
      ],
      respuestaCorrecta: 2,
      explicacion: "Opinión personal sobre culpabilidad NO va en acta cadena custodia. Acta debe ser objetiva: identificación, hash, firmas, sellado, traslados, análisis técnico."
    },
    {
      id: "car-afor-u2-q7",
      pregunta: "¿Qué indica 'Peel Chain' en análisis Blockchain?",
      patrón: [
        "Transacciones normales",
        "Lavado: Grandes cantidades fragmentadas en muchas salidas pequeñas sucesivas (peeling)",
        "Transacciones legítimas exchange",
        "Transacciones fallidas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Peel Chain = Patrón lavado: Gran cantidad → Múltiples salidas pequeñas sucesivas (pelando capas) para ofuscar rastro. Común en lavado Bitcoin."
    },
    {
      id: "car-afor-u2-q7",
      pregunta: "¿Qué heurística identifica direcciones de 'Mixer' (CoinJoin) en Bitcoin?",
      opciones: [
        "Transacciones con 1 entrada y 1 salida",
        "Transacciones con MUCHAS entradas Y MUCHAS salidas (ej. 500 entradas → 500 salidas)",
        "Transacciones con 1 entrada y muchas salidas",
        "Transacciones con valor 0"
      ],
      respuestaCorrecta: 1,
      explicacion: "CoinJoin/Mixer = Transacciones con MUCHAS entradas Y MUCHAS salidas (ej. 500 entradas → 500 salidas). Ofuscan rastro mezclando fondos múltiples usuarios."
    },
    {
      id: "car-afor-u2-q8",
      pregunta: "¿Qué prueba indica 'Timestomping' en forense digital?",
      opciones: [
        "Archivo creado ayer, modificado mañana",
        "Timestamps modificados: $MFT, $LogFile, $UsnJrnl muestran inconsistencias",
        "Archivo sin timestamps",
        "Archivo con timestamp 1970"
      ],
      respuestaCorrecta: 1,
      explicacion: "Timestomping detectable comparando timestamps en $MFT (Master File Table), $LogFile (Transaction Log), $UsnJrnl (Update Sequence Number Journal) - inconsistencias revelan manipulación."
    },
    {
      id: "car-afor-u2-q9",
      pregunta: "¿Qué elemento rompe la cadena de custodia y hace evidencia INADMISIBLE?",
      opciones: [
        "Falta de testigo en incautación",
        "Hash SHA-256 no verificado en alguna etapa (Original ≠ Imaging ≠ Análisis ≠ Entrega)",
        "Falta de foto evidencia",
        "Etiqueta mal escrita"
      ],
      respuestaCorrecta: 1,
      explicacion: "Ruptura cadena custodia = Hash SHA-256 no verificado en alguna etapa (Original ≠ Imaging ≠ Análisis ≠ Entrega) = INADMISIBILIDAD (Art. 294 CPP, ISO 27037)."
    },
    {
      id: "car-afor-u2-q10",
      pregunta: "¿Qué patrón en Blockchain identifica un 'Mixer' (CoinJoin/Wasabi)?",
      opciones: [
        "1 entrada → 1 salida",
        "Muchas entradas → Muchas salidas (ej. 500 entradas → 500 salidas)",
        "1 entrada → Muchas salidas",
        "Valor 0 BTC"
      ],
      respuestaCorrecta: 1,
      explicacion: "CoinJoin/Mixer = Transacciones con MUCHAS entradas Y MUCHAS salidas (ej. 500 entradas → 500 salidas). Ofuscan rastro mezclando fondos múltiples usuarios."
    },
    {
      id: "car-afor-u2-q10",
      pregunta: "¿Qué indica 'Peel Chain' en análisis Blockchain?",
      opciones: [
        "Transacciones normales",
        "Lavado: Grandes cantidades fragmentadas en muchas salidas pequeñas sucesivas (peeling)",
        "Transacciones legítimas exchange",
        "Transacciones fallidas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Peel Chain = Patrón lavado: Gran cantidad → Múltiples salidas pequeñas sucesivas (pelando capas) para ofuscar rastro. Común en lavado Bitcoin."
    },
    {
      id: "car-afor-u2-q11",
      pregunta: "¿Qué se requiere para que evidencia digital sea admisible en juicio (ISO 27037, Art. 294 CPP)?",
      opciones: [
        "Solo hash SHA-256",
        "Cadena custodia ininterrumpida + Hash verificado cada etapa + Write Blocker + Testigos + Sellados + Acta entrega juez",
        "Solo acta de incautación",
        "Solo hash del archivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "Evidencia admisible = Cadena custodia ininterrumpida + Hash verificado CADA etapa (Original = Imaging = Análisis = Entrega) + Write Blocker + Testigos + Sellados + Acta entrega Juez."
    },
    {
      id: "car-afor-u2-q12",
      pregunta: "¿Qué es 'Peel Chain' en análisis Blockchain?",
      opciones: [
        "Transacciones normales",
        "Lavado: Grandes cantidades fragmentadas en muchas salidas pequeñas sucesivas (peeling)",
        "Transacciones legítimas exchange",
        "Transacciones fallidas"
      ],
      respuestaCorrecta: 1,
      explicacion: "Peel Chain = Patrón lavado: Gran cantidad → Múltiples salidas pequeñas sucesivas (pelando capas) para ofuscar rastro. Común en lavado Bitcoin."
    }
  ]
};