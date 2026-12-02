# Pinolero Learning 🇳🇮
### Compendio Contable, Tributario, Laboral, Auditoría y NIIF de Nicaragua (App Móvil 100% Offline)

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Capacitor](https://img.shields.io/badge/Capacitor-Android_Ready-119EFF.svg)](https://capacitorjs.com/)
[![Offline](https://img.shields.io/badge/Storage-100%25_Offline_LocalStorage-success.svg)]()
[![License](https://img.shields.io/badge/Uso-Acad%C3%A9mico_y_Formativo-amber.svg)]()

---

## 📖 1. Visión y Propósito del Proyecto

**Pinolero Learning** es una aplicación progresiva de estudio y consulta profesional diseñada específicamente para estudiantes universitarios, docentes, contadores públicos y asesores tributarios en Nicaragua.

La aplicación opera **100% offline** (sin requerir conexión a internet ni servidores externos) y presenta una cuidada **estética editorial de libro clásico contemporáneo** (tonos papel marfil `#F9F7F2`, superficies `#FFFFFF`, azul institucional marino `#1A365D`, verde bosque `#276749` y terracota `#C05621`), diseñada para facilitar la lectura y el estudio intensivo durante horas.

Integra en una sola plataforma:

1. **Contabilidad General y NIIF para PYMES** (Secciones 1–35, catálogo a 5 dígitos con instructivo DGI dinámico).
2. **Normas Internacionales de Información Financiera (NIIF Plenas)**, incluyendo la nueva **NIIF 18 (vigencia obligatoria 2027)** con estructura de 5 categorías y presentación dual por *Naturaleza* y por *Función*.
3. **Legislación Tributaria Nacional (Ley 822 - LCT y sus reformas)**: IR de Actividades Económicas (30%), Pago Mínimo Definitivo (PMD 1%, 2%, 3%), IR de Rentas del Trabajo (tarifa progresiva), Impuesto al Valor Agregado (IVA 15%), Retenciones en la fuente e Impuestos Municipales (IMI 1%).
4. **Código Tributario (Ley 562)**: Prescripción, fiscalización DGI, recursos administrativos (Reposición, Revisión, Apelación ante TATA), infracciones y recargos moratorios.
5. **Legislación Laboral y Seguridad Social**: Código del Trabajo (Ley 185), cálculo de indemnización por antigüedad (Art. 45 CT), vacaciones (2.5 días/mes), décimo tercer mes (aguinaldo), cotizaciones del INSS (Laboral 7%, Patronal 21.5%/22.5%) y aporte INATEC (2%).
6. **Leyes Especiales de Régimen Económico**:
   - **Ley 499** — Ley General de Cooperativas (Certificados de Aportación, Reservas Irrepartibles, Excedentes, Retorno Cooperativo).
   - **Ley 917** — Ley de Zonas Francas Industriales de Exportación (Exenciones IR/IVA/DAI, Obligaciones de Retención, Nacionalización).
   - **Ley 550** — Ley de Administración Financiera y del Régimen Presupuestario (MHCP / SIGAF: Momentos Contables: Compromiso, Devengado, Ordenamiento, Pagado).
   - **Ley 587** — Ley de Mercado de Capitales (SIBOIF / BVN / CENIVAL: Papel Comercial, Bonos Corporativos, Reportos).
7. **Regulaciones Sectoriales de Carrera**: Contabilidad Bancaria SIBOIF (Manual Único de Cuentas - MUC), Contabilidad de Seguros (Ley 733), Normas Internacionales de Auditoría (NIA) y Normas de Auditoría Gubernamental de Nicaragua (NAGUN - CGR).
8. **Auditoría Forense y PLAFT**: Ley 977 (Prevención de Lavado de Activos), DDC, ROS, UAF, Tipping-Off.

---

## ✨ 2. Características Principales

- **📱 100% Offline con Persistencia Local:** Todo el avance de lectura, calificaciones de evaluaciones y artículos guardados en favoritos se almacenan en `localStorage` del dispositivo.
- **📚 Catálogo de Cuentas a 5 Dígitos:** Estructura decimal jerárquica hasta el **Nivel 5 (Subcuenta Analítica de Detalle)** basada en la práctica profesional nicaragüense, con instructivo dinámico de cargos, abonos y notas fiscales DGI para cada cuenta.
- **🎨 Diagramas y Modelos SVG Interactivos:** Representaciones vectoriales esquemáticas de flujo contable formal, ciclo de costos fabriles, modelo Costo-Volumen-Utilidad (CVU / Punto de Equilibrio), presupuesto maestro, desviaciones de costos estándar, curva del VAN/TIR, cuenta T, libros Diario/Mayor, balanza de comprobación, estados financieros NIIF 18 (selector Naturaleza vs. Función).
- **📑 Modelos Oficiales de Informes Financieros:** Formatos reales con cifras en Córdobas (C$) de Libros Diario y Mayor legalizados en el Registro Mercantil, Balanza de Comprobación de 4 columnas, Estado de Situación Financiera clasificado, Estado de Resultados NIIF 18 (selector interactivo Naturaleza vs. Función), Estado de Flujos de Efectivo (Método Directo vs. Indirecto), Estado de Cambios en el Patrimonio y Estado de Costo de Producción y Ventas.
- **⚖️ Biblioteca Legal Integrada (`NORMATIVA_DB`):** Buscador reactivo por artículos y normas con filtros por categoría (NIIF, NIC, NIA, LCT Ley 822, Código Tributario, Código del Trabajo, INSS, INATEC, PLAFT/UAF, Comercio y Otras) y sistema de marcadores favoritos. **129 normas referenciadas** (NIIF Plenas, NIIF PYMES, Leyes nicaragüenses, NIA, Código de Comercio, PLAFT, Leyes Especiales).
- **🧠 Evaluaciones Interactivas:** **73 cuestionarios** de selección múltiple (**877 preguntas** en total) con retroalimentación inmediata, justificación técnica y registro de puntajes.
- **📝 Casos Prácticos Resueltos:** **348 casos prácticos** con enunciado y explicación paso a paso, incluyendo **291 asientos contables completos verificados al centavo** y visualización de **Cuentas T interactivas**.
- **🧮 Suite de 6 Calculadoras Offline:**
  1. **Laboral y Nómina (3 herramientas)** — Salario Neto / INSS / IR progresivo / horas extras / provisiones 8.33%, Liquidación Art. 45 CT y Tabla de Salarios Mínimos MITRAB.
  2. **Matemática Financiera (4 herramientas)** — Interés simple y compuesto con Mantenimiento de Valor (BCN), Conversor de Tasas (Nominal anual → Efectiva), Anualidades (Vencidas, Anticipadas y Diferidas) y Equivalencia de Capitales (Ecuación de Valor).
  3. **Préstamos y Amortización (NIIF)** — Tablas en C$ y US$ (Cuota Nivelada Francés vs. Saldos Insolutos Alemán) con separación automática **Porción Corriente / No Corriente** y asientos contables.
  4. **Evaluación de Proyectos** — VAN, TIR, Periodo de Recuperación (Payback), Relación Beneficio/Costo (B/C) y Análisis de Sensibilidad (±10%, ±20%).
  5. **Fiscal y Aduanas (DGI/DGA) (3 herramientas)** — Facturación (IVA 15%, Retenciones IR e IMI 1%), Conciliación IR Anual (IR 30% vs. PMD) y Liquidación de pólizas DUCA-D (DAI, ISC, TSIM, IVA 15% y simulación de exoneraciones/franquicias).
  6. **Costos y Depreciación (2 herramientas)** — Punto de Equilibrio (Modelo CVU) y Depreciación P.P.E. NIIF (Línea Recta, Suma de Dígitos y Unidades Producidas) con comparativa frente a vidas útiles fiscales (Art. 44 Reglamento LCT).

---

## 🏛️ 3. Estructura Curricular Completa (74 Unidades Temáticas en 17 Materias y 3 Niveles)

### 🟢 Nivel Básico: Fundamentos Contables, Tributarios y Laborales (28 Unidades / 6 Materias)

**Materia 1: Contabilidad General y NIIF PYMES (5 Unidades)**
- Unidad 1: Introducción a la Contabilidad: Elementos Fundamentales, Partida Doble y Estructura Patrimonial
- Unidad 2: Estados Financieros Básicos bajo NIIF para PYMES (Resultado Integral, Situación Financiera, Flujos de Efectivo, Cambios en el Patrimonio)
- Unidad 3: Inventarios: Control, Valuación (Promedio Ponderado, PEPS) y Deterioro (VNR - Sección 13)
- Unidad 4: El Ciclo Contable, Libros Oficiales (Código de Comercio), Periodificación y Cierre Anual
- Unidad 5: Control Interno del Efectivo, Conciliación Bancaria, Cuentas por Cobrar y Deterioro de Créditos

**Materia 2: Contabilidad de Costos I (6 Unidades)**
- Unidad 1: Conceptos Fundamentales y Clasificaciones de Costos (MD, MOD, CIF, Costo Primo, Conversión)
- Unidad 2: Control y Contabilización de Materiales (Kárdex, Promedio Ponderado, PEPS, Trazabilidad Documental)
- Unidad 3: La Mano de Obra: Control, Remuneración, Cargas Sociales (INSS 7%/22.5%, INATEC 2%, IR Laboral, Horas Extras, Prestaciones)
- Unidad 4: Costos Indirectos de Fabricación: Tasas Predeterminadas (6 Bases), Sobre/Sub-aplicación, Departamentalización (Directo vs. Escalonado)
- Unidad 5: Sistema de Costos por Órdenes Específicas (Hoja de Costos, Liquidación, Ajuste CIF, Venta con IVA/Retenciones)
- Unidad 6: Costos Conjuntos y Subproductos: Métodos de Distribución (Valor Realizable Neto, Valor Físico)

**Materia 3: Legislación Tributaria (Ley 822) (5 Unidades)**
- Unidad 1: IVA 15%: Naturaleza, Débito/Crédito Fiscal, Exenciones vs. Tasa Cero, Declaración VET (DGI-01)
- Unidad 2: Retenciones en la Fuente del IR (1% al 20%): Agente Retenedor, A Cuenta vs. Definitivas, Base Imponible
- Unidad 3: Impuestos Municipales (IMI 1%, Matrícula Anual, Tasa Basura ALMA), Plan de Arbitrios Managua
- Unidad 4: Pólizas de Importación (DUCA-D), Liquidación Aduanera DGA, Cascada Impuestos (DAI, ISC, TSIM, IVA 15%), Sección 13 NIIF PYMES, Franquicias

**Materia 4: Laboral, Nómina y Seguridad Social (2 Unidades)**
- Unidad 1: Nómina Fija, Horas Extras (100%), INSS Laboral 7%, IR Laboral Progresivo (Art. 23 LCT)
- Unidad 2: Cargas Patronales Diferenciadas (INSS 21.5%/<50 vs 22.5%/≥50), INATEC 2%, 3 Provisiones 8.33% (Aguinaldo, Vacaciones, Indemnización Art. 45)

**Materia 5: Matemática Financiera Aplicada (5 Unidades)**
- Unidad 1: Interés Simple, Descuento Bancario y Mantenimiento de Valor (BCN)
- Unidad 2: Interés Compuesto, Tasas Nominales vs. Efectivas
- Unidad 3: Anualidades Vencidas, Anticipadas y Diferidas
- Unidad 4: Tablas de Amortización en Córdobas y Dólares (Cuota Nivelada vs. Saldos Insolutos)
- Unidad 5: Equivalencia de Capitales y Ecuaciones de Valor

**Materia 6: Contabilidad Intermedia: Control de Activos y Pasivos (5 Unidades)**
- Unidad 1: Control de Efectivo: Arqueos de Caja Chica y Conciliaciones Bancarias
- Unidad 2: Cuentas por Cobrar: Estimación para Incobrables y Descuento de Documentos
- Unidad 3: Propiedad, Planta y Equipo: Métodos de Depreciación (Línea Recta, Unidades Producidas, Suma de Dígitos) y Bajas
- Unidad 4: Activos Intangibles, Amortización y Gastos Pagados por Anticipado
- Unidad 5: Pasivos Corrientes, Provisiones y Contingencias (Sección 21 NIIF PYMES)

---

### 🟡 Nivel Avanzado: Estados Financieros, Cierre Fiscal y Costeo Industrial (18 Unidades / 4 Materias)

**Materia 1: Estados Financieros NIIF y Cierre (6 Unidades)**
- Unidad 1: Juego Completo EEFF NIIF, Políticas Contables, Corrección de Errores (Secc. 3, 4, 5, 8, 10 / NIC 8)
- Unidad 2: Estado de Situación Financiera y Resultado Integral (Clasificación Corriente/No Corriente, IR 30%, Reserva Legal 5%)
- Unidad 3: Estado de Flujos de Efectivo (Directo vs. Indirecto) y Cambios en el Patrimonio (Secc. 7 y 6)
- Unidad 4: Propiedades, Planta y Equipo, Intangibles, Deterioro (NIC 16, 38, 36) y Arrendamientos (NIIF 16)
- Unidad 5: Impuesto Diferido (Sección 29 / NIC 12), Conciliación Fiscal Utilidad Contable vs. Renta Imponible
- Unidad 6: Primera Adopción NIIF, Revelaciones Partes Relacionadas (Sección 33), Eventos Posteriores (Sección 32)

**Materia 2: IR Corporativo y Fiscalidad Avanzada (4 Unidades)**
- Unidad 1: Conciliación Fiscal del IR Anual (Gastos No Deducibles Art. 43, PMD 1%/2%/3%, Bancarización Obligatoria)
- Unidad 2: IR 30% vs. PMD, Retención Asumida, No Residentes (Gross-Up 20%), Precios de Transferencia
- Unidad 3: Tributación Municipal Avanzada (Arbitrios Managua/Alcaldías), Bienes Inmuebles (IBI), Fiscalización DGI
- Unidad 4: Régimen de Zonas Francas (Ley 917): Exenciones, Obligaciones, Nacionalización y Contabilidad Separada

**Materia 3: Nómina Avanzada y Liquidaciones Laborales (3 Unidades)**
- Unidad 1: Salarios Variables, 7mo Día, Proyección IR, Subsidios INSS (Maternidad, Riesgos Laborales, Enfermedad)
- Unidad 2: Liquidación Completa por Art. 45 CT (Antigüedad, Preaviso, Cesantía, Vacaciones Pendientes, 13er Mes Proporcional)
- Unidad 3: Cuentas por Cobrar al INSS (Subsidios), Demandas Laborales MITRAB, Finiquitos Complejos

**Materia 4: Contabilidad Superior: Agencias, Sucursales y Consolidación (5 Unidades)**
- Unidad 1: Contabilidad de Agencias y Sucursales (Cuentas Recíprocas y Remesas)
- Unidad 2: Combinaciones de Negocios y Plusvalía (Sección 19 NIIF PYMES)
- Unidad 3: Estados Financieros Consolidados y Eliminación de Operaciones Intercompañía (Sección 9 NIIF PYMES)
- Unidad 4: Conversión de Estados Financieros a Moneda Extranjera (Sección 30 NIIF PYMES)
- Unidad 5: Transformación, Fusión, Escisión y Liquidación de Sociedades Mercantiles

---

### 🔵 Nivel Avanzado II (Carrera): Especialización Profesional (28 Unidades / 7 Materias)

**Materia 1: Contabilidad Especializada: Banca, Seguros y Sociedades (3 Unidades)**
- Unidad 1: Contabilidad Bancaria SIBOIF/MUC: Encaje Legal BCN, Cartera Créditos (Categorías A-E), Provisiones, Diferencial Cambiario Diario
- Unidad 2: Sociedades Mercantiles: Constitución, Aumentos/Reducciones Capital, Reserva Legal (Art. 394 CC), Liquidación, Cuentas de Orden
- Unidad 3: Contabilidad de Seguros (Ley 733): Reservas Técnicas (Siniestros, Riesgo en Curso, Vidas), Reaseguros, Siniestralidad

**Materia 2: Costos Avanzados y Presupuestos (4 Unidades)**
- Unidad 1: Costos por Procesos Continuos: Producción Equivalente (Método FIFO vs. Promedio Ponderado), Unidades Dañadas/Normales/Anormales
- Unidad 2: Costos Estándar: Desviaciones (Materiales: Precio/Cantidad; Mano de Obra: Tarifa/Eficiencia; CIF: Gasto/Volumen), Análisis de Variaciones
- Unidad 3: Presupuesto Maestro: Ventas, Producción, Compras, Mano de Obra, CIF, Gastos Operativos, Flujo de Efectivo Proyectado, EEFF Proforma
- Unidad 4: Costeo Directo/Variable, Modelo Costo-Volumen-Utilidad (Punto de Equilibrio, Margen Seguridad, Apalancamiento Operativo)

**Materia 3: Gestión Financiera Corporativa y NIIF 18 (3 Unidades)**
- Unidad 1: Análisis Financiero (Vertical/Horizontal), Razones (Liquidez, Actividad, Endeudamiento, Rentabilidad, Mercado), Ciclo Conversión Efectivo (CCE)
- Unidad 2: Evaluación Inversiones: WACC, VAN, TIR, Payback, VAN Probabilístico, Opciones Reales, Decisiones Estructura Capital
- Unidad 3: NIIF Avanzadas: Impuesto Diferido (NIC 12), Arrendamientos (NIIF 16), Deterioro (NIC 36), **NIIF 18** (Estructura 5 Categorías, Presentación Dual Naturaleza/Función, MPM)
- Unidad 4: Mercado de Valores de Nicaragua (Ley 587 / SIBOIF / BVN / CENIVAL): Papel Comercial, Bonos Corporativos, Reportos, Curva de Rendimientos

**Materia 4: Auditoría Integral y Ética Profesional (5 Unidades)**
- Unidad 1: Ética Profesional (Código IESBA/CCPN): 5 Principios, Amenazas (Interés Propio, Autorrevisión, Abogacía, Familiaridad, Intimidación), Salvaguardas, Control Interno COSO
- Unidad 2: Auditoría Financiera NIA: Evidencia (NIA 500), Aseveraciones (NIA 315), Muestreo (NIA 530), **Documentación (NIA 230)**, Dictámenes (NIA 700, 701, **705**, 706)
- Unidad 3: Auditoría Gubernamental (NAGUN/CGR - Ley 681), Forense (Triángulo Cressey, Trazabilidad Documental/Digital), PLAFT (Ley 977/UAF: DDC, ROS, Tipping-Off), Dilema Ético Secreto vs. Revelación Legal
- Unidad 4: Control Interno y Comunicación de Deficiencias (NIA 265), Materialidad (NIA 320), Evaluación de Incorrecciones (NIA 450)
- Unidad 5: Resolución CCPN 001-2011: Adopción NIIF PYMES en Nicaragua, Requisitos de Presentación EEFF

**Materia 5: Derecho Tributario y Defensa Fiscal - Ley 562 (5 Unidades)**
- Unidad 1: Código Tributario (Ley 562): Principios, Relación Jurídico-Tributaria y Extinción de Obligaciones
- Unidad 2: Procedimiento de Fiscalización DGI, Determinación de Oficio y Actas de Reparo
- Unidad 3: Infracciones Tributarias, Unidades de Multa (Art. 127 CT) y Recargos Moratorios (Art. 131 CT)
- Unidad 4: Prescripción Tributaria (Art. 43 CT), Solvencia Fiscal y Acuerdos de Pago
- Unidad 5: Medios de Impugnación: Recursos de Reposición, Revisión y Apelación ante el TATA (Arts. 96-100 CT)

**Materia 6: Auditoría Forense, de Sistemas y Evaluación de Proyectos (5 Unidades)**
- Unidad 1: Auditoría Forense, Fraude Ocupacional y Lavado de Activos (Ley 977 / UAF)
- Unidad 2: Auditoría de Sistemas de Información y Seguridad TI (COBIT / NIA 315)
- Unidad 3: Formulación y Estudio Técnico-Económico de Proyectos
- Unidad 4: Evaluación Financiera de Proyectos: Flujo de Caja Libre, VAN, TIR, PRI y Relación B/C
- Unidad 5: Análisis de Sensibilidad, Escenarios, Riesgo y Reconstrucción Forense de Flujos

**Materia 7: Contabilidades Especiales: Agropecuaria, Cooperativas y Construcción (3 Unidades)**
- Unidad 1: Contabilidad Agropecuaria y **Activos Biológicos (NIC 41 / Sección 34 NIIF PYMES)**: Plantaciones café/cacao, hatos ganaderos, VR-CV
- Unidad 2: **Contabilidad de Cooperativas (Ley 499 / CONACOOP)**: Certificados de Aportación, Reservas Irrepartibles, Excedentes, Retorno Cooperativo, Régimen Fiscal Especial
- Unidad 3: Contabilidad de Construcción (NIIF 15 / Sección 23 NIIF PYMES): Contratos a largo plazo, medición del avance, facturación vs. ingresos

---

## 🛠️ 4. Stack Tecnológico

- **Frontend Core:** [React 18](https://reactjs.org/) con Vite (código modular, componentes funcionales con hooks, lazy loading de rutas).
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) configurado con paleta editorial personalizada (`#F9F7F2` papel marfil, `#1A365D` azul marino primario, `#276749` verde bosque, `#C05621` terracota), tipografía serif (editorial) + sans (UI).
- **Iconografía:** [Lucide-React](https://lucide.dev/) (iconos limpios, minimalistas, tree-shakeable).
- **Persistencia Offline:** `localStorage` nativo del navegador / WebView (lecturas, evaluaciones, favoritos, configuración).
- **Empaquetado Móvil:** [@capacitor/core](https://capacitorjs.com/) y `@capacitor/android` preparado para compilación de APK nativo de Android (firma, permisos, splash screen).
- **Arquitectura:** ESM nativo, estructura modular por niveles/materias/unidades, carga dinámica de contenido (`import()`), componentes reutilizables (CuentaT, Diagramas, Modelos EEFF, Evaluaciones).

---

## 🚀 5. Instalación y Ejecución Local

### Prerrequisitos
- [Node.js](https://nodejs.org/) v18.0.0 o superior instalado.
- Gestor de paquetes `npm` (incluido con Node.js).

### Pasos de Instalación
```bash
# 1. Clonar el repositorio o ingresar al directorio del proyecto
cd app_estudio_contable

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo local
npm run dev
```
La aplicación estará disponible de inmediato en `http://localhost:5173`.

### Compilación para Producción (Web)
```bash
npm run build
```
Genera la carpeta optimizada y minificada `dist/` lista para ser servida o empaquetada.

---

## 📱 6. Compilación a APK Móvil de Android (Capacitor)

El proyecto está configurado para empaquetarse como aplicación móvil nativa de Android:

```bash
# 1. Generar la compilación web de producción
npm run build

# 2. Inicializar Capacitor (si se configura por primera vez)
npx cap init "Pinolero Learning" "com.pinolerolearning.nicaragua" --web-dir dist

# 3. Agregar la plataforma Android
npm install @capacitor/android
npx cap add android

# 4. Sincronizar los archivos web compilados con el proyecto Android
npx cap sync android

# 5. Abrir el proyecto en Android Studio para compilar el APK
npx cap open android
```
Dentro de **Android Studio**, ve a `Build > Build Bundle(s) / APK(s) > Build APK(s)` para generar el archivo instalable `.apk`.

---

## 👤 7. Autoría y Créditos Académicos

* **Proyecto:** Pinolero Learning — Compendio Contable, Fiscal, Laboral, Auditoría y NIIF (Nicaragua)
* **Autor y Desarrollador:** Ernesto José Ulloa López
* **Ubicación:** Managua, Nicaragua
* **Versión del Software:** 2.5.0 (Edición Oficial)

---

## ⚖️ 8. Aviso Legal y Descargo de Responsabilidad

> [!IMPORTANT]
> Esta aplicación es una herramienta de consulta académica y formativa creada con fines educativos y de autoaprendizaje. La normativa fiscal, laboral, bancaria, de valores y cooperativa en Nicaragua está sujeta a reformas legislativas y disposiciones administrativas periódicas.
> 
> Para gestiones legales, litigios, fiscalizaciones formales ante la **Dirección General de Ingresos (DGI)**, **Instituto Nicaragüense de Seguridad Social (INSS)**, **Ministerio del Trabajo (MITRAB)**, **Superintendencia de Bancos (SIBOIF)**, **Bolsa de Valores de Nicaragua (BVN)**, **Unidad de Análisis Financiero (UAF)** o **Consejo Nacional de Cooperativas (CONACOOP)**, verifique siempre las publicaciones oficiales y reformas vigentes en **La Gaceta, Diario Oficial de la República de Nicaragua**.