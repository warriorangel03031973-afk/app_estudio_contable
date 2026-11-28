export const unidad3 = {
  id: "car-afor-u3",
  numero: 3,
  titulo: "Auditoría de Sistemas / TI: Controles Generales y de Aplicación en ERP Contables",
  subtitulo: "COBIT, ISO 27001, Controles Generales (Acceso, Cambios, Operaciones, Respaldo), Controles de Aplicación (Entrada, Procesamiento, Salida), Segregación Funciones en ERP, Logs de Auditoría, Continuidad Negocio",
  tiempoLectura: "42 min",
  teoria: [
    {
      tipo: "parrafo",
      contenido: "1. Marco de Control de TI - COBIT 2019 / ISO 27001:\nLa auditoría de sistemas (IT Audit) evalúa la efectividad de controles de tecnología de la información que aseguran Confidencialidad, Integridad, Disponibilidad (Triada CIA) de la información financiera. Marcos de referencia:\n• COBIT 2019 (ISACA): 40 objetivos control (Governance, Management) organizados en 5 dominios: Evaluate, Direct, Monitor (EDM); Align, Plan, Organize (APO); Build, Acquire, Implement (BAI); Deliver, Service, Support (DSS); Monitor, Evaluate, Assess (MEA).\n• ISO 27001:2022: Sistema Gestión Seguridad Información (SGSI). 93 controles Anexo A (4 temas: Organizacional, Personas, Físicos, Tecnológicos). Certificable.\n• NIST Cybersecurity Framework: Identify, Protect, Detect, Respond, Recover.\n• En Nicaragua: SIBOIF (Bancos) exige certificación ISO 27001 o equivalentes. DGI requiere controles facturación electrónica (VET)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Controles Generales de TI (IT General Controls - ITGCs) - Base para Confiabilidad ERP:",
      contenido: "Los ITGCs son controles que aplican a TODOS los sistemas (ERP, Contabilidad, Nómina, Bancos). Si ITGCs fallan, NO se puede confiar en controles de aplicación ni en datos. 4 Pilares:\n1. CONTROL DE ACCESO (Access Control):\n   - Provisioning/Deprovisioning: Alta/Baja usuarios (RRHH → TI → Aprobación Gerente).\n   - Principio Menor Privilegio (Least Privilege): Solo accesos necesarios para función.\n   - Segregación Funciones (SoD): Matriz SoD (Contabilizar ≠ Aprobar ≠ Conciliar). Matriz crítica ERP: Contabilizar ≠ Aprobar Pagos ≠ Maestro Proveedores/Clientes ≠ Conciliar Bancos.\n   - Autenticación Fuerte: MFA obligatorio (Token, App, SMS). Contraseñas complejas (12+ chars, rotación 90 días). Bloqueo 5 intentos.\n   - Acceso Remoto: VPN + MFA. Sin acceso directo BD.\n   - Cuentas Genéricas/Compartidas: PROHIBIDAS. Cuentas servicio documentadas, contraseñas rotadas, monitoreo.\n   - Revisiones Periódicas: Recertificación accesos trimestral (Gerentes validan). Usuarios inactivos >30 días -> Bloqueo.\n2. GESTIÓN DE CAMBIOS (Change Management):\n   - Solicitud Cambio (RFC): Formulario estandarizado (Qué, Por Qué, Impacto, Riesgo, Rollback, Aprobador).\n   - Ambientes Separados: Desarrollo → Pruebas (QA) → Producción (PRD). NO desarrollo directo en PRD.\n   - Pruebas: Unitarias, Integración, Regresión, Usuario (UAT). Evidencia documentada.\n   - Aprobación: Comité Cambios (TI + Negocio + Seguridad). Cambios Emergencia: Proceso abreviado + Post-Aprobación 48h.\n   - Rollback Plan: Obligatorio. Prueba rollback en QA.\n   - Versionado: Git/SVN. Ramas feature/release/hotfix. Tagging releases.\n3. OPERACIONES (Operations):\n   - Job Scheduling: Automatizado (Control-M, Autosys, Windows Task Scheduler). Monitoreo fallos (Alertas email/SMS). Reintentos automáticos. Logs centralizados (Splunk, ELK, Graylog).\n   - Respaldo (Backup): Regla 3-2-1 (3 copias, 2 medios distintos, 1 offsite/cloud). Frecuencia: Diaria incremental, Semanal completa, Mensual anual. Prueba Restauración (Trimestral obligatoria). RPO/RTO definidos (ej. RPO 4h, RTO 8h).\n   - Gestión Incidentes: ServiceNow/Jira. SLA: Crítico 1h, Alto 4h, Medio 8h, Bajo 24h. Análisis Causa Raíz (RCA) incidentes críticos.\n   - Capacidad/Desempeño: Monitoreo CPU, RAM, Disco, Red, BD. Alertas umbrales (80% capacidad). Plan Capacidad Anual.\n4. RESPALDO Y RECUPERACIÓN (Backup & Recovery):\n   - Política: 3-2-1 (3 copias, 2 medios, 1 offsite). Cifrado AES-256 en tránsito/reposo.\n   - Prueba Restauración: Trimestral (Completa + Puntual). Documentada (Evidencia). RTO/RPO validados.\n   - DRP (Disaster Recovery Plan): Sitio Alterno (Hot/Warm/Cold). Prueba Anual (Simulacro). RTO/RPO críticos definidos por sistema (ERP: RTO 4h, RPO 1h)."
    },
    {
      tipo: "callout",
      estilo: "legal",
      titulo: "Segregación de Funciones (SoD) Crítica en ERP Contables (Matriz Riesgo):",
      contenido: "Conflictos SoD CRÍTICOS en ERP (SAP, Oracle, Microsoft Dynamics, Odoo, Contabilidad Local):\n1. Contabilizar (Crear Asiento) ≠ Aprobar (Postear) Asiento.\n2. Crear/Modificar Maestro Proveedores ≠ Aprobar Pagos / Contabilizar Facturas.\n3. Crear/Modificar Maestro Clientes ≠ Aprobar Notas Crédito / Contabilizar Ventas.\n4. Contabilizar ≠ Conciliar Bancos.\n5. Crear/Modificar Cuentas Contables (Chart of Accounts) ≠ Contabilizar.\n6. Configurar Parámetros IVA/Retenciones ≠ Declarar IVA/Retenciones.\n7. Acceso Admin BD (DBA) ≠ Acceso Aplicación (Contabilizar).\n8. Acceso Admin SO (Root/Administrator) ≠ Acceso Aplicación.\n• Mitigación: Controles Compensatorios (Revisión Gerencial, Logs Auditoría, Alertas Automáticas) si SoD no viable (empresa pequeña). Documentar justificación y aprobación Gerencia."
    },
    {
      tipo: "parrafo",
      contenido: "2. Controles de Aplicación (Application Controls) - Específicos por Proceso Contable:\nControles que aseguran integridad datos EN CADA PROCESO del ERP:\n1. CONTROLES DE ENTRADA (Input Controls):\n   - Validación Formato: Tipos datos (Numérico, Fecha, Alfanumérico), Longitud, Rango (ej. Monto > 0, Fecha ≤ Hoy).\n   - Validación Cruce: Existencia Maestro (Proveedor existe, Cliente existe, Cuenta Contable existe, Centro Costo existe).\n   - Completitud: Campos Obligatorios (NIT, Fecha, Cuenta, Centro Costo, Descripción).\n   - Duplicados: Detección facturas duplicadas (Mismo Proveedor + Fecha + Monto + N° Factura).\n   - Autorización: Límites Monto (Aprobación > C$ 50,000 Gerente, > C$ 500,000 Director).\n   - Interfaz: Validación API (Schema JSON, Firma Digital, Rate Limiting).\n2. CONTROLES DE PROCESAMIENTO (Processing Controls):\n   - Integridad Referencial: FK Constraints BD (Cuenta Contable existe, Centro Costo existe).\n   - Cálculos Automáticos: IVA (15%), Retenciones (Tablas DGI), Intereses (Tasa × Saldo × Días/360).\n   - Consistencia: Partida Doble (Debe = Haber). Balance Cero en Asiento.\n   - Secuencialidad: Numeración Correlativa Asientos (Sin huecos, sin duplicados).\n   - Corte: Fecha Contabilización ≤ Fecha Proceso (No contabilizar futuro).\n   - Reversiones: Solo usuarios autorizados. Log inmutable (Quién, Cuándo, Qué, Por Qué).\n3. CONTROLES DE SALIDA (Output Controls):\n   - Conciliación Automática: Subdiario vs. Mayor (Diario). Diferencias → Alerta.\n   - Reportes Críticos: Balance Comprobación (Debe = Haber), Mayores Auxiliares (CxC, CxP, Bancos, Inventarios).\n   - Distribución Segura: Reportes PDF firmados digitalmente / Portal Seguro (HTTPS, MFA).\n   - Archivo: Retención 10 años (Ley 562 Art. 36). Formato PDF/A (Archivo).\n3. Logs de Auditoría (Audit Trail) - Evidencia Inmutable:\nRequisitos mínimos logs ERP (Inmutables, Inalterables, Acceso Solo Lectura Auditoría):\n• Qué: Acción (Crear, Modificar, Eliminar, Consultar, Imprimir, Exportar).\n• Qué Objeto: Tabla, Registro, Campo, Reporte, Parámetro.\n• Quién: Usuario (ID, Nombre, Rol), IP, Dispositivo, Sesión.\n• Cuándo: Timestamp (UTC, milisegundos).\n• Qué Cambió: Valor Anterior, Valor Nuevo (Before/After).\n• Contexto: Módulo (Contabilidad, CxC, CxP, Nómina, Bancos, Inventarios), Transacción ID.\n• Inmutabilidad: Write-Once (Append Only). Storage WORM (Write Once Read Many) / Blockchain Anchoring (Hash en Blockchain público/privado).\n• Retención: Mínimo 7 años (Ley 562 Art. 36) / 10 años (Código Comercio Art. 48).\n• Acceso: Solo Auditoría Interna/Externa, Compliance, Fiscalía (Orden Judicial).\n• Alertas Automáticas: Acceso Admin BD, Cambio Parámetros Críticos, Acceso Fuera Horario, Fallo Login 5x, Exportación Masiva Datos."
    },
    {
      tipo: "callout",
      estilo: "consejo",
      titulo: "Matriz SoD Crítica ERP - Ejemplo Práctico (Usuario vs. Roles):",
      contenido: "Usuario: Contador General\nRol Contabilizar: SÍ\nRol Aprobar: NO\nRol Maestro Proveedores: NO\nRol Aprobar Pagos: NO\nRol Conciliar Bancos: NO\nRol Admin BD: NO\n\nUsuario: Gerente Finanzas\nRol Contabilizar: NO\nRol Aprobar: SÍ\nRol Maestro Proveedores: NO\nRol Aprobar Pagos: SÍ\nRol Conciliar Bancos: NO\nRol Admin BD: NO\n\nUsuario: Tesorero\nRol Contabilizar: NO\nRol Aprobar: NO\nRol Maestro Proveedores: NO\nRol Aprobar Pagos: NO\nRol Conciliar Bancos: SÍ\nRol Admin BD: NO\n\nUsuario: Admin TI / DBA\nRol Contabilizar: NO\nRol Aprobar: NO\nRol Maestro Proveedores: NO\nRol Aprobar Pagos: NO\nRol Conciliar Bancos: NO\nRol Admin BD: SÍ (Solo BD, NO App)"
    },
    {
      tipo: "parrafo",
      contenido: "4. Continuidad de Negocio y Recuperación ante Desastres (BCP/DRP):\n• BIA (Business Impact Analysis): Identificar Procesos Críticos (Contabilidad, Facturación, Nómina, Tesorería, Bancos). RTO (Tiempo Objetivo Recuperación) / RPO (Punto Objetivo Recuperación) por proceso:\n   - ERP Contable: RTO 4h, RPO 1h.\n   - Facturación VET: RTO 2h, RPO 0 (Tiempo Real).\n   - Nómina: RTO 8h, RPO 24h.\n   - Tesorería/Bancos: RTO 2h, RPO 0.\n• Sitio Alterno: Hot Site (Tiempo Real, Costoso), Warm Site (Datos Replicados, Servidores Configurados), Cold Site (Solo Espacio/Energía).\n• Replicación Datos: Síncrona (RPO 0, Distancia <100km), Asíncrona (RPO Minutos/Horas, Distancia >100km).\n• Prueba DRP: Anual (Simulacro Completo). Documentación: Plan, Procedimientos, Contactos, Inventario Activos, Proveedores Críticos.\n• Comunicación Crisis: Plan Comunicación (Internos, Clientes, Proveedores, Reguladores, Medios). Portavoz Designado.\n5. Auditoría de Cumplimiento Normativo TI (Compliance):\n• Ley 562 (Código Tributario): Controles Facturación Electrónica VET (Integridad, Autenticidad, Trazabilidad).\n• Ley 977 (PLAFT): Controles Lavado Activos (Monitoreo Transacciones, KYC, Reportes UAF).\n• Ley 822 (LCT): Controles Retenciones, IVA, IR (Cálculos Automáticos, Declaraciones Oportunas).\n• Ley 737 (Contrataciones Públicas): Controles Portal Contrataciones, Firmas Digitales, Trazabilidad.\n• SIBOIF (Bancos): Circulares SIBOIF (Gobierno TI, Seguridad Información, Continuidad, Outsourcing).\n• ISO 27001: Certificación SGSI (Alcance: Sistemas Críticos Financieros).\n• PCI DSS (Si procesa tarjetas): Nivel 1 (Audit Externo Anual), Nivel 2-4 (SAQ)."
    }
  ],
  ejemplos: [
    {
      titulo: "Caso 1: Matriz SoD - Detección Conflicto Crítico en ERP",
      enunciado: "Revisión SoD en 'Industrial Nicaraguense S.A.' (ERP: SAP Business One). Usuario 'Contador General' tiene roles: Contabilizar Asientos (SÍ), Aprobar Asientos (SÍ), Crear Proveedores (SÍ), Aprobar Pagos (SÍ), Conciliar Bancos (SÍ). Identificar conflictos SoD críticos, cuantificar riesgo y proponer remediación.",
      explicacion: "ANÁLISIS SoD - USUARIO CONTADOR GENERAL:\nCONFLICTOS SoD CRÍTICOS DETECTADOS:\n1. Contabilizar (SÍ) ≠ Aprobar (SÍ): MISMO USUARIO CREA Y APRUEBA ASIENTOS. RIESGO: Asientos ficticios, reversiones indebidas, ocultamiento errores.\n2. Crear Proveedores (SÍ) ≠ Aprobar Pagos (SÍ): MISMO USUARIO CREA PROVEEDOR FANTASMA Y APRUEBA SU PAGO. RIESGO: Proveedores fantasmas, pagos ficticios, desvío fondos.\n3. Crear Proveedores (SÍ) ≠ Contabilizar Facturas (SÍ): MISMO USUARIO CREA PROVEEDOR Y CONTABILIZA SUS FACTURAS.\n4. Aprobar Pagos (SÍ) ≠ Conciliar Bancos (SÍ): MISMO USUARIO APRUEBA PAGO Y CONCILIA BANCO. RIESGO: Pagos ficticios no detectados en conciliación.\n5. Contabilizar (SÍ) ≠ Conciliar Bancos (SÍ): MISMO USUARIO CONTABILIZA Y CONCILIA. RIESGO: Errores/Manipulación no detectados.\n\nCUANTIFICACIÓN RIESGO:\n- Acceso Contabilizar + Aprobar: ALTO (Permite crear/ocultar asientos ficticios).\n- Acceso Proveedores + Pagos: CRÍTICO (Permite crear proveedor fantasma y pagarse a sí mismo).\n- Acceso Conciliación + Contabilizar/Pagos: ALTO (Oculta manipulación en conciliación).\n\nREMEDIACIÓN (Matriz SoD Corregida):\nUsuario CONTADOR GENERAL:\n  - Contabilizar: SÍ\n  - Aprobar: NO\n  - Crear Proveedores: NO\n  - Aprobar Pagos: NO\n  - Conciliar Bancos: NO\n\nUsuario GERENTE FINANZAS:\n  - Contabilizar: NO\n  - Aprobar: SÍ\n  - Crear Proveedores: NO\n  - Aprobar Pagos: SÍ\n  - Conciliar Bancos: NO\n\nUsuario TESORERO:\n  - Contabilizar: NO\n  - Aprobar: NO\n  - Crear Proveedores: NO\n  - Aprobar Pagos: NO\n  - Conciliar Bancos: SÍ\n\nUsuario ADMIN TI / DBA:\n  - Contabilizar: NO\n  - Aprobar: NO\n  - Crear Proveedores: NO\n  - Aprobar Pagos: NO\n  - Conciliar Bancos: NO\n  - Admin BD: SÍ (Solo BD, NO App)\n\nCONTROLES COMPENSATORIOS (Si empresa pequeña no puede segregar):\n1. Revisión Gerencial Mensual: Gerente Finanzas revisa TODOS los asientos contabilizados por Contador (Firma revisión).\n2. Logs Auditoría Inmutables: Alertas automáticas (Asientos usuario Contador, Montos > C$ 100k, Horario no laboral).\n3. Revisión Trimensual Externa: Auditor Externo revisa muestras asientos Contador.\n4. Rotación Anual: Rotar Contador General a otra función (max 3 años mismo puesto).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Conflicto Contabilizar ≠ Aprobar", "debe": [], "haber": [], "saldo": "CRÍTICO (Mismo usuario crea y aprueba)" },
        { "cuenta": "Conflicto Proveedores ≠ Pagos", "debe": [], "haber": [], "saldo": "CRÍTICO (Proveedor fantasma + Pago ficticio)" },
        { "cuenta": "Conflicto Conciliar ≠ Contabilizar", "debe": [], "haber": [], "saldo": "ALTO (Oculta manipulación)" },
        { "cuenta": "Remediación: Matriz SoD Corregida", "debe": [], "haber": [], "saldo": "Separación completa funciones" },
        { "cuenta": "Controles Compensatorios", "debe": [], "haber": [], "saldo": "Revisión Gerencial, Logs Inmutables, Rotación Anual" }
      ]
    },
    {
      titulo: "Caso 2: Deficiencia Control Cambios - Desarrollo Directo en Producción",
      enunciado: "Auditoría TI a 'Exportadora Café S.A.' (ERP Odoo 16). Hallazgo: Desarrollador modificó código cálculo IVA en módulo Facturación DIRECTAMENTE en Producción (PRD) sin pasar por QA, sin RFC, sin aprobación, sin rollback. Cambio: Redondeo IVA de 4 decimales a 2 decimales (afecta centavos). En 2 meses: Diferencia IVA acumulada C$ 150,000 (IVA Débito menor). No hay evidencia prueba, ni rollback, ni aprobación. Evaluar deficiencia, impacto y remediación.",
      explicacion: "DEFICIENCIA CONTROL CAMBIOS - DESARROLLO DIRECTO EN PRD:\n1. HECHO: Desarrollador modificó código cálculo IVA (redondeo 4→2 decimales) DIRECTAMENTE EN PRODUCCIÓN (PRD).\n2. VIOLACIONES:\n   - Sin RFC (Request for Change): No solicitud formal, sin impacto, sin riesgo, sin rollback, sin aprobador.\n   - Sin QA: No pasó por ambiente Pruebas (QA). No pruebas unitarias, integración, regresión, UAT.\n   - Sin Aprobación: Sin Comité Cambios (TI + Negocio + Seguridad).\n   - Sin Rollback: Sin plan contingencia. Si error -> imposible revertir rápido.\n   - Sin Versionado: Cambio directo código PRD (Git no usado / commit directo main sin PR).\n2. IMPACTO FINANCIERO:\n   - Redondeo 4→2 decimales: Truncamiento centavos IVA cada factura.\n   - 50,000 facturas/mes × 2 meses = 100,000 facturas.\n   - Promedio truncamiento C$ 0.75/factura = C$ 75,000/mes.\n   - 2 meses = C$ 150,000 IVA Débito MENOR (IVA pagado en exceso por clientes, IVA Crédito mayor para empresa).\n   - Impacto IR: Menor IVA Débito → Mayor Utilidad Gravable → Mayor IR (30% × Diferencia).\n3. DEFICIENCIA CLASIFICACIÓN: DEFICIENCIA SIGNIFICATIVA (Material Weakness si afecta EEFF).\n   - Control Cambios INEFICAZ.\n   - Riesgo: Cambios no autorizados, errores no detectados, imposibilidad rollback.\n3. REMEDIACIÓN:\n1. Reversión Inmediata: Restablecer redondeo 4 decimales (Hotfix con RFC Emergencia + Aprobación Director TI + Prueba QA 2h + Deploy PRD con Rollback Plan).\n2. Conciliación IVA: Recalcular IVA 2 meses afectados. Rectificativa IVA (Diferencia C$ 150,000).\n3. Implementar Control Cambios Formal:\n   - RFC Obligatorio (Jira Service Management / ServiceNow).\n   - Ambientes: DESARROLLO → QA (Pruebas: Unitarias, Integración, Regresión, UAT) → PRD.\n   - Aprobación: Comité Cambios (TI + Negocio + Seguridad). Cambios Emergencia: RFC Emergencia + Aprobación Director TI + Post-Aprobación 48h.\n   - Rollback Plan Obligatorio (Script Rollback probado en QA).\n   - Versionado Git Obligatorio: Rama feature → PR → Code Review → Merge → Deploy CI/CD.\n   - Separación Ambientes: DESARROLLO (Dev) → QA (Test) → STAGING (Pre-PRD) → PRD. NO desarrollo en PRD.\n4. Monitoreo: Alertas Automáticas (Deploy PRD sin RFC, Commit directo main, Cambio parámetros críticos).\n5. Capacitación: Desarrolladores (Proceso Cambios, Git Flow, RFC).",
      asiento: [
        { "cuenta": "21541 - IVA Débito por Pagar (Rectificativa IVA 2 meses)", "debe": 150000.00, "haber": 0 },
        { "cuenta": "11711 - IVA Crédito Fiscal (Ajuste Diferencia)", "debe": 0, "haber": 150000.00 },
        { "cuenta": "61111 - Gastos de Administración (Multas/Intereses No Deducibles Art. 43 LCT)", "debe": 45000.00, "haber": 0 },
        { "cuenta": "21551 - Sanciones y Recargos Fiscales por Pagar (DGI)", "debe": 0, "haber": 45000.00 }
      ],
      cuentasT: [
        { "cuenta": "Impacto IVA (2 meses)", "debe": [], "haber": [], "saldo": "C$ 150,000.00 (IVA Débito Menor)" },
        { "cuenta": "Deficiencia Control Cambios", "debe": [], "haber": [], "saldo": "SIGNIFICATIVA (Material Weakness)" },
        { "cuenta": "Remediación: RFC Obligatorio + QA + Aprobación + Rollback", "debe": [], "haber": [], "saldo": "Implementación Inmediata" }
      ]
    },
    {
      titulo: "Caso 3: Deficiencia Control Accesos - Cuenta Admin Compartida y Sin Recertificación",
      enunciado: "Auditoría TI a 'Banco del Pacífico S.A.' (Core Bancario Temenos T24). Hallazgos: 1) Cuenta 'admin' (Root BD Oracle) compartida entre 3 DBAs (contraseña en Excel compartido). 2) 15 usuarios con acceso Admin Aplicación (deberían ser 2). 3) 45 usuarios inactivos >90 días sin bloqueo. 4) Recertificación accesos: Última hace 18 meses (debería ser trimestral). 4. MFA no implementado en VPN (solo usuario/contraseña). Evaluar deficiencias y proponer remediación.",
      explicacion: "DEFICIENCIAS CONTROL ACCESOS - BANCO DEL PACÍFICO S.A.:\n1. CUENTA ADMIN COMPARTIDA (Root BD Oracle):\n   - 3 DBAs comparten contraseña 'Admin2024!' en Excel compartido OneDrive.\n   - NO hay trazabilidad individual (Quién hizo qué).\n   - Violación Principio Menor Privilegio / Trazabilidad.\n2. EXCESO USUARIOS ADMIN APLICACIÓN (Temenos T24):\n   - 15 usuarios con Rol 'Supervisor/Administrador' (Deberían ser 2: Admin Principal + Backup).\n   - Incluye: 3 Desarrolladores, 2 Analistas, 1 Auditor Interno, 1 Gerente TI, 6 Operadores.\n   - Violación Principio Menor Privilegio.\n3. USUARIOS INACTIVOS SIN BLOQUEO:\n   - 45 usuarios sin login >90 días (Política: Bloqueo 30 días, Eliminación 90 días).\n   - Incluye: 5 ex-empleados (baja RRHH no notificada a TI), 10 usuarios servicio obsoletos.\n   - Riesgo: Cuentas huérfanas = vectores ataque.\n4. RECERTIFICACIÓN ACCESOS ATRASADA:\n   - Última recertificación: 18 meses atrás (Política: Trimestral).\n   - Gerentes NO han validado accesos equipos.\n   - Riesgo: Accesos obsoletos, excesivos, separaciones no reflejas.\n4. MFA NO IMPLEMENTADO EN VPN:\n   - Acceso Remoto: Solo Usuario/Contraseña (Active Directory).\n   - Sin MFA (Token, App, SMS).\n   - Riesgo: Credenciales robadas (Phishing, Keylogger) = Acceso Total Red Bancaria.\n\nCLASIFICACIÓN DEFICIENCIAS:\n- Cuenta Admin Compartida: DEFICIENCIA SIGNIFICATIVA (Material Weakness - Trazabilidad nula).\n- Exceso Admin App: DEFICIENCIA SIGNIFICATIVA (Exceso privilegios).\n- Usuarios Inactivos: DEFICIENCIA (Control ineficaz).\n- Recertificación Atrasada: DEFICIENCIA SIGNIFICATIVA (Control ineficaz prolongado).\n- MFA Ausente VPN: DEFICIENCIA CRÍTICA (Riesgo Alto - Acceso Remoto Sin MFA).\n\nREMEDIACIÓN INMEDIATA:\n1. Cuenta Admin: Crear cuentas individuales DBA (admin1, admin2, admin3). Contraseñas complejas + Rotación 30 días + Vault (HashiCorp Vault / CyberArk). Auditoria sesiones admin (Oracle Audit Vault).\n2. Reducir Admin App: Solo 2 usuarios (Admin Principal + Backup). Revocar 13 usuarios. Roles basados en funciones (RBAC).\n3. Bloqueo Inactivos: Script automático diario (Bloqueo 30 días, Eliminación 90 días). Integración RRHH → TI (API Baja Empleado → Bloqueo Inmediato).\n4. Recertificación Trimestral: Workflow automatizado (Power Automate / ServiceNow). Gerentes validan accesos equipo (Aprobar/Revocar/Modificar). Reporte Auditoría Interna.\n5. MFA VPN: Implementar MFA (Microsoft Authenticator / Duo / Google Authenticator) + Conditional Access (Ubicación, Dispositivo Confiable).\n\nCRONOGRAMA REMEDIACIÓN (30 DÍAS):\nSemana 1: Cuentas Admin Individuales + Vault + MFA VPN.\nSemana 2: Reducción Admin App + Bloqueo Inactivos Script.\nSemana 3: Recertificación Trimestral Workflow + Integración RRHH-TI.\nSemana 4: Pruebas Penetración (Pen Test) Validación + Reporte Auditoría Interna.",
      asiento: [],
      cuentasT: [
        { "cuenta": "Cuenta Admin Compartida (3 DBAs)", "debe": [], "haber": [], "saldo": "DEFICIENCIA SIGNIFICATIVA (Material Weakness)" },
        { "cuenta": "Exceso Usuarios Admin App (15 vs 2)", "debe": [], "haber": [], "saldo": "DEFICIENCIA SIGNIFICATIVA" },
        { "cuenta": "Usuarios Inactivos >90 días (45)", "debe": [], "haber": [], "saldo": "DEFICIENCIA" },
        { "cuenta": "Recertificación Atrasada (18 meses)", "debe": [], "haber": [], "saldo": "DEFICIENCIA SIGNIFICATIVA" },
        { "cuenta": "MFA VPN Ausente", "debe": [], "haber": [], "saldo": "DEFICIENCIA CRÍTICA (Riesgo Alto)" },
        { "cuenta": "Remediación 30 Días", "debe": [], "haber": [], "saldo": "Cuentas Individuales + Vault + MFA + Recertificación Auto + Pen Test" }
      ]
    },
    {
      titulo: "Caso 4: Prueba Restauración Backup - Fallo Recuperación Ante Ransomware",
      enunciado: "Simulacro DRP (Disaster Recovery Plan) en 'Exportadora Café S.A.' (ERP Odoo, BD PostgreSQL 1.2TB). Escenario: Ransomware cifra BD y Backups locales. Objetivo: Restaurar en Sitio Alterno (Warm Site) en RTO 4h, RPO 1h. Resultado Simulacro: Restauración Fallida. Backup Completo (Domingo) + Incrementales (Diarios) corruptos (ransomware cifró repositorio backup local). Backup Offsite (AWS S3 Glacier) disponible pero restauración 8 horas (excede RTO 4h). Sin prueba restauración previa (última hace 14 meses). Evaluar fallo y proponer DRP robusto.",
      explicacion: "FALLO DRP - SIMULACRO RANSOMWARE:\n1. ESCENARIO: Ransomware cifra BD PostgreSQL 1.2TB + Backups Locales (Repositorio Veeam local cifrado).\n2. BACKUPS DISPONIBLES:\n   - Local (Cifrado por Ransomware): INUTILIZABLE.\n   - Offsite AWS S3 Glacier: Disponible (Inmutable, Versionado, Cifrado AES-256).\n3. RESTAURACIÓN INTENTADA:\n   - Descarga AWS S3 Glacier (1.2TB): 6 horas (Ancho banda 50 Mbps).\n   - Restauración PostgreSQL (pg_restore): 2 horas.\n   - Total: 8 HORAS (EXCEDE RTO 4 HORAS).\n3. CAUSAS RAÍZ:\n   1. Backup Local Único Punto Fallo: Ransomware cifró repositorio local (Sin inmutabilidad / Sin offsite inmediato).\n   2. Sin Inmutabilidad Backups: Ransomware pudo cifrar backups locales (Veeam sin 'Immutability' / Sin 'Object Lock' S3).\n   3. RPO 1h No Cumplido: Backup Incremental Diario (Último 23:00) -> Pérdida 23h datos (RPO real 23h vs Objetivo 1h).\n   4. Sin Prueba Restauración: Última prueba 14 meses atrás (Política: Trimestral).\n   5. Offsite Lento: AWS Glacier (Recuperación Standard 6-12h) vs RTO 4h.\n   6. Sin Sitio Alterno Listo: Warm Site no configurado (Solo Cold Site: Espacio/Energía).\n3. IMPACTO NEGOCIO: Pérdida 23h datos contables/facturación. Downtime 8h > RTO 4h. Pérdida estimada C$ 5M (Ventas no facturadas, Nómina atrasada, Multas DGI).\n4. REMEDIACIÓN DRP ROBUSTO:\n1. BACKUP INMUTABLE (Regla 3-2-1 Mejorada):\n   - 3 Copias: Producción + Local Inmutable (Veeam Hardened Repository + Object Lock) + Offsite Inmutable (AWS S3 Object Lock / Wasabi / Backblaze B2).\n   - Inmutabilidad: Mínimo 7 días (No borrado/modificación posible ni por Admin).\n2. RPO 1h REAL: Replicación Síncrona (Streaming Replication PostgreSQL) a Sitio Alterno (Warm Site) + Snapshots Cada Hora (ZFS/Btrfs Snapshots).\n3. RTO 4h REAL: Warm Site Configurado (Servidores Réplica Encendidos, BD Réplica Streaming, App Servidores Listos). Failover Automatizado (Patroni/Repmgr + HAProxy).\n4. PRUEBAS TRIMESTRALES OBLIGATORIAS:\n   - Trimestral: Restauración Completa (Completa + Puntual) en Warm Site. Documentada (Evidencia). RTO/RPO Validados.\n   - Mensual: Restauración Puntual (Tabla/Esquema).\n   - Anual: Simulacro Completo Ransomware (Failover + Failback).\n4. OFFSITE RÁPIDO: AWS S3 Express One Zone / Wasabi / Backblaze B2 (Recuperación <30 min).\n5. DRP DOCUMENTADO: Plan Escrito (Roles, Contactos, Inventario, Proveedores, Procedimientos Paso a Paso, Comunicación Crisis).\n6. CAPACITACIÓN: Equipo TI entrenado (Failover Manual, Comunicación Crisis).\n\nCRONOGRAMA IMPLEMENTACIÓN (60 DÍAS):\nSemana 1-2: Backup Inmutable (Local Object Lock + Offsite Object Lock) + Replicación Síncrona Warm Site.\nSemana 3-4: Configuración Warm Site (Patroni/Repmgr + HAProxy) + Snapshots Horarios.\nSemana 5-6: Failover Automatizado (Patroni + HAProxy + Scripts) + Pruebas Failover/Failback.\nSemana 7-8: Pruebas Restauración Trimestral (Calendario Anual) + Documentación DRP + Capacitación Equipo.\n\nKPIs DRP:\n- RTO Real ≤ 4h (Objetivo).\n- RPO Real ≤ 1h (Objetivo).\n- Prueba Trimestral Exitosa = 100%.\n- Tiempo Recuperación Offsite < 30 min.\n- Simulacro Anual Exitoso = 100%.",
      asiento: [],
      cuentasT: [
        { "cuenta": "RTO Objetivo vs Real", "debe": [], "haber": [], "saldo": "4h vs 8h (EXCEDE)" },
        { "cuenta": "RPO Objetivo vs Real", "debe": [], "haber": [], "saldo": "1h vs 23h (EXCEDE)" },
        { "cuenta": "Causa Raíz Principal", "debe": [], "haber": [], "saldo": "Backup Local Único Punto Fallo + Sin Inmutabilidad" },
        { "cuenta": "Remediación: Backup Inmutable + Replicación Síncrona + Warm Site + Pruebas Trimestrales", "debe": [], "haber": [], "saldo": "DRP Robusto Implementado" }
      ]
    },
    {
      titulo: "Caso 5: Cumplimiento Normativo TI - Ley 562 (VET), Ley 977 (PLAFT), SIBOIF Circulares",
      enunciado: "Auditoría Cumplimiento TI en 'Banco del Pacífico S.A.' (Core Temenos T24, Facturación VET, PLAFT). Evaluar: 1) Controles Facturación Electrónica VET (Ley 562 Art. 33-34, DGI): Integridad, Autenticidad, Trazabilidad, Almacenamiento 10 años. 2) Controles PLAFT (Ley 977): Monitoreo Transacciones Sospechosas (Reglas: Structuring >C$ 1M/día, Offshore, PEP), KYC Digital, Reportes UAF (ROS, DDC). 3) SIBOIF Circulares: Gobierno TI (Políticas, Roles, Comités), Seguridad Información (Cifrado, MFA, Logs, Parcheo), Continuidad (DRP, BCP), Outsourcing (Contratos, SLAs, Auditoría Proveedores). Evaluar cumplimiento y hallazgos.",
      explicacion: "AUDITORÍA CUMPLIMIENTO NORMATIVO TI - BANCO DEL PACÍFICO S.A.\n\n1. LEY 562 / DGI - FACTURACIÓN ELECTRÓNICA VET:\n   REQUISITOS (Art. 33-34 Ley 562, Normas DGI VET):\n   • Integridad: Factura XML firmada digitalmente (Certificado DGI), Hash SHA-256 inmutable.\n   • Autenticidad: Certificado Digital DGI (Emisor/Receptor), Sello Tiempo.\n   • Trazabilidad: Numeración Correlativa (Sin huecos), Código Único (UUID), Enlace DGI (Código QR).\n   • Almacenamiento: 10 AÑOS (XML Original + PDF Representación Gráfica). Formato PDF/A-1b.\n   • Contingencia: Esquema Contingencia DGI (Factura Contingencia 48h max).\n   HALLAZGOS:\n   ✓ Cumple: Firma Digital, Sello Tiempo, Numeración, Almacenamiento 10 años (AWS S3 Glacier Object Lock).\n   ✗ NO CUMPLE: Facturas Contingencia >48h (3 casos detectados >72h).\n   ✗ NO CUMPLE: PDF Representación Gráfica NO en PDF/A-1b (Formato PDF 1.7).\n\n2. LEY 977 (PLAFT) - CONTROLES ANTILAVADO:\n   REQUISITOS (Ley 977, Circulares UAF):\n   • Monitoreo Transacciones Sospechosas (Reglas Motor):\n     - Structuring: Depósitos >C$ 1M/día fraccionados (Regla: >3 depósitos C$ 500k/24h).\n     - Offshore: Transferencias >C$ 500k a paraísos fiscales (Lista GAFI).\n     - PEP: Transacciones >C$ 100k PEP (Lista UAF).\n     - Inconsistencia: Ingresos vs. Perfil Cliente (>300% ingreso declarado).\n   • KYC Digital: Onboarding Digital (Biometría, OCR Cédula, Validación RUC/DGI, PEP Check, Listas Sanciones OFAC/ONU).\n   • ROS (Reporte Operación Sospechosa): Envío UAF <24h detección. Sin Tipping-Off.\n   • DDC (Debida Diligencia Cliente): Revisión Anual (Alto Riesgo), Bienal (Medio), Trienal (Bajo).\n   HALLAZGOS:\n   ✓ Cumple: Motor Reglas Activo (Alertas Diarias). KYC Digital Implementado (Biometría + OCR + PEP Check). ROS Automatizado (<24h).\n   ✗ NO CUMPLE: Regla Structuring: Umbral C$ 1M/día (DGI requiere >3 depósitos C$ 500k/24h). Banco usa >C$ 2M/día -> FALSOS NEGATIVOS.\n   ✗ NO CUMPLE: DDC Revisión Anual Alto Riesgo: 15 clientes Alto Riesgo sin revisión >14 meses.\n\n3. SIBOIF CIRCULARES - GOBIERNO TI / SEGURIDAD / CONTINUIDAD / OUTSOURCING:\n   REQUISITOS (Circulares SIBOIF: Gobierno TI, Seguridad Información, Continuidad, Outsourcing):\n   • Gobierno TI: Políticas Aprobadas (Seguridad, Accesos, Cambios, Continuidad). Comité TI (Reuniones Trimestrales, Actas). CISO Designado (Reporte Directo Gerencia).\n   • Seguridad Información: Cifrado AES-256 (Reposo/Tránsito). MFA Obligatorio (VPN, Admin, Banca Digital). Logs Auditoría Inmutables (7 Años). Parcheo Crítico ≤30 Días (CVE Critical/High).\n   • Continuidad: DRP/BCP Aprobados (RTO/RPO Definidos). Pruebas Trimestrales (Restauración). Sitio Alterno (Warm Site).\n   • Outsourcing: Contratos con SLAs (Disponibilidad 99.9%, Seguridad, Confidencialidad, Auditoría Derecha, Subcontratación Controlada). Auditoría Proveedores Anual (SOC 2 Type II / ISO 27001).\n   HALLAZGOS:\n   ✓ Cumple: Políticas Aprobadas, Comité TI Trimestral, CISO Designado, Cifrado AES-256, MFA Banca Digital.\n   ✗ NO CUMPLE: Parcheo Crítico: 3 Servidores Windows Server 2016 (EOL 2022) sin parche >90 días (CVE-2023-XXXX Critical).\n   ✗ NO CUMPLE: DRP: Pruebas Restauración >14 Meses (Política Trimestral). RTO/RPO No Validados.\n   ✗ NO CUMPLE: Outsourcing: Proveedor Core Bancario (Temenos) - Contrato SIN Cláusula Auditoría Derecha / SOC 2 Type II Vencido 2022.\n\nPLAN ACCIÓN CORRECTIVA (Priorizado):\n1. CRÍTICO (Inmediato): Parcheo Servidores Críticos (3 servidores Windows 2016). Aislamiento Red / Mitigación Temporal.\n2. ALTO (1 Semana): Reglas Structuring Ajustadas (Umbral C$ 500k/3 depósitos/24h). DDC Revisión 15 Clientes Alto Riesgo.\n3. ALTO (2 Semanas): DRP - Configuración Warm Site + Prueba Restauración Trimestral + Documentación DRP.\n4. MEDIO (1 Mes): Outsourcing - Renegociación Contrato Temenos (Cláusula Auditoría Derecha, SOC 2 Type II Actual).\n5. MEDIO (2 Meses): Certificación ISO 27001 (Alcance: Sistemas Críticos Financieros).",
      asiento: [],
      cuentasT: [
        { "cuenta": "Ley 562 VET - Cumplimiento", "debe": [], "haber": [], "saldo": "Parcial (2 No Cumple: Contingencia >48h, PDF no PDF/A)" },
        { "cuenta": "Ley 977 PLAFT - Cumplimiento", "debe": [], "haber": [], "saldo": "Parcial (2 No Cumple: Structuring Umbral, DDC Atrasado)" },
        { "cuenta": "SIBOIF - Cumplimiento", "debe": [], "haber": [], "saldo": "Parcial (3 No Cumple: Parcheo Crítico, DRP Atrasado, Outsourcing Sin Auditoría)" },
        { "cuenta": "Hallazgos Críticos", "debe": [], "haber": [], "saldo": "3 (Parcheo Servidores EOL, DRP Sin Pruebas, Outsourcing Sin Auditoría)" },
        { "cuenta": "Plan Acción Priorizado", "debe": [], "haber": [], "saldo": "Inmediato: Parcheo. 1 Sem: Structuring/DDC. 2 Sem: DRP. 1 Mes: Outsourcing. 2 Meses: ISO 27001." }
      ]
    }
  ],
  evaluacion: [
    {
      id: "car-afor-u3-q1",
      pregunta: "¿Cuáles son los 4 pilares de los Controles Generales de TI (ITGCs) según COBIT/ISO 27001?",
      opciones: [
        "Acceso, Cambios, Operaciones, Respaldo",
        "Planificación, Desarrollo, Pruebas, Implementación",
        "Gobernanza, Riesgo, Cumplimiento, Auditoría",
        "Entrada, Procesamiento, Salida, Almacenamiento"
      ],
      respuestaCorrecta: 0,
      explicacion: "Los 4 pilares de ITGCs: 1) Control de Acceso, 2) Gestión de Cambios, 3) Operaciones, 4) Respaldo y Recuperación. Son la base para confiar en controles de aplicación."
    },
    {
      id: "car-afor-u3-q2",
      pregunta: "En la Segregación de Funciones (SoD) crítica para ERP Contables, ¿cuál de los siguientes pares NO debe ser realizado por el mismo usuario?",
      opciones: [
        "Crear Cliente / Aprobar Nota Crédito",
        "Contabilizar Asiento / Aprobar Asiento",
        "Crear Proveedor / Consultar Reporte",
        "Conciliar Banco / Imprimir Reporte"
      ],
      respuestaCorrecta: 1,
      explicacion: "Contabilizar ≠ Aprobar es conflicto SoD CRÍTICO. Mismo usuario crea y aprueba asientos permite asientos ficticios, reversiones indebidas, ocultamiento errores."
    },
    {
      id: "car-afor-u3-q3",
      pregunta: "En Gestión de Cambios (Change Management), ¿qué ambiente NO debe recibir cambios directos?",
      opciones: [
        "Desarrollo (Dev)",
        "Pruebas (QA)",
        "Producción (PRD)",
        "Staging (Pre-PRD)"
      ],
      respuestaCorrecta: 2,
      explicacion: "Producción (PRD) NUNCA debe recibir cambios directos. Flujo obligatorio: Desarrollo → QA (Pruebas) → Staging/Pre-PRD → PRD. Cambios en PRD solo vía proceso formal con RFC, QA, Aprobación, Rollback."
    },
    {
      id: "car-afor-u3-q4",
      pregunta: "¿Qué principio rige la asignación de accesos en Control de Acceso (ITGC)?",
      opciones: [
        "Máximo Privilegio",
        "Menor Privilegio (Least Privilege)",
        "Privilegios por Antigüedad",
        "Acceso Total para TI"
      ],
      respuestaCorrecta: 1,
      explicacion: "Principio Menor Privilegio (Least Privilege): Solo accesos estrictamente necesarios para función. Reduce superficie ataque y riesgo fraude/error."
    },
    {
      id: "car-afor-u3-q5",
      pregunta: "En Controles de Aplicación (Application Controls), ¿qué control valida que una factura de proveedor exista en el maestro antes de contabilizar?",
      opciones: [
        "Validación Formato",
        "Validación Cruce (Existencia Maestro)",
        "Completitud",
        "Duplicados"
      ],
      respuestaCorrecta: 1,
      explicacion: "Validación Cruce (Existencia Maestro): Verifica que Proveedor, Cliente, Cuenta Contable, Centro Costo existan en maestros antes de permitir contabilización."
    },
    {
      id: "car-afor-u3-q6",
      pregunta: "¿Qué requisito debe cumplir el Log de Auditoría (Audit Trail) para ser evidencia admisible?",
      opciones: [
        "Solo registrar usuario y fecha",
        "Inmutabilidad (Write-Once / Append Only / WORM / Blockchain Anchoring)",
        "Acceso público",
        "Borrado automático a 30 días"
      ],
      respuestaCorrecta: 1,
      explicacion: "Audit Trail debe ser INMUTABLE (Write-Once / Append Only / WORM / Blockchain Anchoring). No se puede modificar ni eliminar. Retención mínima 7-10 años."
    },
    {
      id: "car-afor-u3-q7",
      pregunta: "¿Cuál es el RTO (Recovery Time Objective) típico para un ERP Contable crítico?",
      opciones: [
        "24 horas",
        "8 horas",
        "4 horas",
        "1 hora"
      ],
      respuestaCorrecta: 2,
      explicacion: "ERP Contable Crítico: RTO típico 4 horas. Facturación VET: 2h. Tesorería/Bancos: 2h. Nómina: 8h."
    },
    {
      id: "car-afor-u3-q7",
      pregunta: "¿Qué significa RPO (Recovery Point Objective) en un DRP?",
      opciones: [
        "Tiempo máximo para recuperar sistemas",
        "Máxima cantidad de datos que se puede perder (medida en tiempo)",
        "Tiempo para notificar a usuarios",
        "Tiempo para activar sitio alterno"
      ],
      respuestaCorrecta: 1,
      explicacion: "RPO = Punto Objetivo Recuperación = Máxima pérdida de datos tolerable (medida en tiempo). Ej: RPO 1h = Máximo 1 hora de datos perdidos."
    },
    {
      id: "car-afor-u3-q8",
      pregunta: "En DRP, ¿qué sitio alterno ofrece recuperación más rápida (RTO menor)?",
      opciones: [
        "Cold Site",
        "Warm Site",
        "Hot Site",
        "No Site"
      ],
      respuestaCorrecta: 2,
      explicacion: "Hot Site = Tiempo Real (Servidores réplica encendidos, sincronismo tiempo real). RTO minutos. Warm Site = Horas. Cold Site = Días."
    },
    {
      id: "car-afor-u3-q9",
      pregunta: "Según SIBOIF, ¿con qué frecuencia deben realizarse pruebas de restauración de backups (DRP)?",
      opciones: [
        "Anual",
        "Semestral",
        "Trimestral",
        "Mensual"
      ],
      respuestaCorrecta: 2,
      explicacion: "Circulares SIBOIF exigen pruebas de restauración TRIMESTRALES (Restauración Completa + Puntual). Mensual: Restauración Puntual. Anual: Simulacro Completo."
    },
    {
      id: "car-afor-u3-q10",
      pregunta: "En Ley 562 / DGI, ¿qué formato debe tener la representación gráfica de factura electrónica (PDF) para almacenamiento 10 años?",
      opciones: [
        "PDF 1.7",
        "PDF/A-1b",
        "PDF/X-3",
        "Cualquier PDF"
      ],
      respuestaCorrecta: 1,
      explicacion: "DGI requiere PDF/A-1b (ISO 19005-1) para representación gráfica de factura electrónica almacenada 10 años. Formato de archivo para preservación a largo plazo."
    },
    {
      id: "car-afor-u3-q11",
      pregunta: "Según SIBOIF, ¿con qué frecuencia debe parchearse una vulnerabilidad Crítica (CVE Critical/High)?",
      opciones: [
        "90 días",
        "60 días",
        "30 días",
        "7 días"
      ],
      respuestaCorrecta: 2,
      explicacion: "Circulares SIBOIF: Parcheo Crítico (CVE Critical/High) ≤ 30 DÍAS. High ≤ 60 días. Medium ≤ 90 días. Low ≤ 180 días."
    },
    {
      id: "car-afor-u3-q12",
      pregunta: "En Outsourcing TI (SIBOIF), ¿qué cláusula es OBLIGATORIA en contratos con proveedores críticos?",
      opciones: [
        "Cláusula de Confidencialidad",
        "Cláusula de Auditoría Derecha (Derecho a Auditar Proveedor)",
        "Cláusula de Penalización",
        "Cláusula de Exclusividad"
      ],
      respuestaCorrecta: 1,
      explicacion: "SIBOIF Outsourcing: Contratos DEBEN incluir Cláusula de Auditoría Derecha (Derecho a Auditar Proveedor), SLAs, Seguridad, Confidencialidad, Subcontratación Controlada. Auditoría Proveedor Anual (SOC 2 Type II / ISO 27001)."
    }
  ]
};