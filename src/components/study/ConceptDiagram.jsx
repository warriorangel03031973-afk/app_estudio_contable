// src/components/study/ConceptDiagram.jsx
// Diagramas esquemáticos SVG limpios con estética editorial de libro contable

import React from 'react';
import { Layers, TrendingUp, GitMerge, BarChart3, HelpCircle } from 'lucide-react';

export default function ConceptDiagram({ tipo, tituloCustom, subtituloCustom }) {
  switch (tipo) {
    case 'cuenta-t':
      return <CuentaTDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'flujo-contable':
      return <FlujoContableDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'flujo-costos':
      return <FlujoCostosDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'ciclo-documental-costos':
      return <CicloDocumentalCostosDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'grafica-cvu':
      return <GraficaCvuDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'presupuesto-maestro':
      return <PresupuestoMaestroDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'costos-estandar':
      return <CostosEstandarDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    case 'curva-tir':
      return <CurvaTirDiagram titulo={tituloCustom} subtitulo={subtituloCustom} />;
    default:
      return null;
  }
}

/* =========================================================================
   1. FLUJO CONTABLE: VIAJE DE LA INFORMACIÓN EN NICARAGUA
   ========================================================================= */
function FlujoContableDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          Diagrama 1 • Flujo de Proceso
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "El Viaje de la Información Contable Oficial en Nicaragua"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "Desde el documento timbrado por la DGI hasta los Estados Financieros bajo NIIF para PYMES"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 920 280" className="w-full min-w-[760px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#1A365D" />
            </marker>
            <filter id="card-shadow" x="-5%" y="-5%" width="110%" height="115%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.06" />
            </filter>
          </defs>

          {/* NODO 1: Documentos Fuente */}
          <g transform="translate(10, 30)">
            <rect width="135" height="190" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#card-shadow)" />
            <rect width="135" height="32" rx="12" fill="#C05621" fillOpacity="0.1" />
            <text x="67" y="21" textAnchor="middle" fill="#C05621" fontSize="11" fontWeight="bold">1. SOPORTES DGI</text>
            <circle cx="67" cy="65" r="20" fill="#FDF2F0" stroke="#C05621" strokeWidth="1.5" />
            <text x="67" y="70" textAnchor="middle" fill="#C05621" fontSize="18">📄</text>
            <text x="67" y="105" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Doc. Fuente</text>
            <text x="67" y="125" textAnchor="middle" fill="#718096" fontSize="9.5">• Facturas DGI</text>
            <text x="67" y="142" textAnchor="middle" fill="#718096" fontSize="9.5">• Recibos de Caja</text>
            <text x="67" y="159" textAnchor="middle" fill="#718096" fontSize="9.5">• Minutas / Cheques</text>
            <text x="67" y="176" textAnchor="middle" fill="#718096" fontSize="9.5">• Planillas INSS</text>
            <rect x="15" y="195" width="105" height="16" rx="4" fill="#C05621" fillOpacity="0.12" />
            <text x="67" y="206" textAnchor="middle" fill="#C05621" fontSize="8" fontWeight="bold">Validez Legal</text>
          </g>

          {/* FLECHA 1 */}
          <line x1="147" y1="125" x2="168" y2="125" stroke="#1A365D" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* NODO 2: Comprobantes de Diario */}
          <g transform="translate(170, 30)">
            <rect width="135" height="190" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#card-shadow)" />
            <rect width="135" height="32" rx="12" fill="#1A365D" fillOpacity="0.08" />
            <text x="67" y="21" textAnchor="middle" fill="#1A365D" fontSize="11" fontWeight="bold">2. COMPROBANTES</text>
            <circle cx="67" cy="65" r="20" fill="#EDF2F7" stroke="#1A365D" strokeWidth="1.5" />
            <text x="67" y="70" textAnchor="middle" fill="#1A365D" fontSize="18">📝</text>
            <text x="67" y="105" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Pólizas Internas</text>
            <text x="67" y="125" textAnchor="middle" fill="#718096" fontSize="9.5">• Ingresos (Caja/Bco)</text>
            <text x="67" y="142" textAnchor="middle" fill="#718096" fontSize="9.5">• Egresos (Cheques)</text>
            <text x="67" y="159" textAnchor="middle" fill="#718096" fontSize="9.5">• Diario (Operaciones)</text>
            <text x="67" y="176" textAnchor="middle" fill="#718096" fontSize="9.5">• Asientos analíticos</text>
            <rect x="15" y="195" width="105" height="16" rx="4" fill="#1A365D" fillOpacity="0.1" />
            <text x="67" y="206" textAnchor="middle" fill="#1A365D" fontSize="8" fontWeight="bold">Soporte Grapado</text>
          </g>

          {/* FLECHA 2 */}
          <line x1="307" y1="125" x2="328" y2="125" stroke="#1A365D" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* NODO 3: Libro Diario Oficial */}
          <g transform="translate(330, 20)">
            <rect width="145" height="210" rx="12" fill="#F8FAFC" stroke="#1A365D" strokeWidth="2" filter="url(#card-shadow)" />
            <rect width="145" height="34" rx="12" fill="#1A365D" />
            <text x="72" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">3. LIBRO DIARIO</text>
            <circle cx="72" cy="70" r="22" fill="#FFFFFF" stroke="#1A365D" strokeWidth="1.5" />
            <text x="72" y="76" textAnchor="middle" fill="#1A365D" fontSize="20">📖</text>
            <text x="72" y="112" textAnchor="middle" fill="#1A365D" fontSize="11.5" fontWeight="bold">Libro Oficial</text>
            <text x="72" y="132" textAnchor="middle" fill="#4A5568" fontSize="9.5">Sellado Registro</text>
            <text x="72" y="150" textAnchor="middle" fill="#C05621" fontSize="9.5" fontWeight="bold">Resumen Mensual</text>
            <text x="72" y="167" textAnchor="middle" fill="#718096" fontSize="9.5">A nivel Cuenta Mayor</text>
            <text x="72" y="184" textAnchor="middle" fill="#718096" fontSize="9">Folio oficial numerado</text>
            <rect x="15" y="197" width="115" height="18" rx="4" fill="#E2E8F0" />
            <text x="72" y="210" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">Prohibido Tachaduras</text>
          </g>

          {/* FLECHA 3 */}
          <line x1="477" y1="125" x2="498" y2="125" stroke="#1A365D" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* NODO 4: Libro Mayor Oficial */}
          <g transform="translate(500, 20)">
            <rect width="145" height="210" rx="12" fill="#F8FAFC" stroke="#1A365D" strokeWidth="2" filter="url(#card-shadow)" />
            <rect width="145" height="34" rx="12" fill="#1A365D" />
            <text x="72" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">4. LIBRO MAYOR</text>
            <circle cx="72" cy="70" r="22" fill="#FFFFFF" stroke="#1A365D" strokeWidth="1.5" />
            <text x="72" y="76" textAnchor="middle" fill="#1A365D" fontSize="20">🏛️</text>
            <text x="72" y="112" textAnchor="middle" fill="#1A365D" fontSize="11.5" fontWeight="bold">Cuentas Mayores</text>
            <text x="72" y="132" textAnchor="middle" fill="#4A5568" fontSize="9.5">Un folio por cuenta</text>
            <text x="72" y="150" textAnchor="middle" fill="#276749" fontSize="9.5" fontWeight="bold">Referencias Cruzadas</text>
            <text x="72" y="167" textAnchor="middle" fill="#718096" fontSize="9.5">Ref. Folio de Diario</text>
            <text x="72" y="184" textAnchor="middle" fill="#718096" fontSize="9">Debe, Haber y Saldos</text>
            <rect x="15" y="197" width="115" height="18" rx="4" fill="#E2E8F0" />
            <text x="72" y="210" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">Art. 33 Cód. Comercio</text>
          </g>

          {/* FLECHA 4 */}
          <line x1="647" y1="125" x2="668" y2="125" stroke="#1A365D" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* NODO 5: Balanza de Comprobación */}
          <g transform="translate(670, 30)">
            <rect width="110" height="190" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#card-shadow)" />
            <rect width="110" height="32" rx="12" fill="#276749" fillOpacity="0.1" />
            <text x="55" y="21" textAnchor="middle" fill="#276749" fontSize="10.5" fontWeight="bold">5. BALANZA</text>
            <circle cx="55" cy="65" r="18" fill="#F0FDF4" stroke="#276749" strokeWidth="1.5" />
            <text x="55" y="70" textAnchor="middle" fill="#276749" fontSize="16">⚖️</text>
            <text x="55" y="105" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Balanza 4 Col.</text>
            <text x="55" y="125" textAnchor="middle" fill="#718096" fontSize="9">• Mov. Deudor</text>
            <text x="55" y="142" textAnchor="middle" fill="#718096" fontSize="9">• Mov. Acreedor</text>
            <text x="55" y="159" textAnchor="middle" fill="#718096" fontSize="9">• Saldo Deudor</text>
            <text x="55" y="176" textAnchor="middle" fill="#718096" fontSize="9">• Saldo Acreedor</text>
            <rect x="10" y="195" width="90" height="16" rx="4" fill="#276749" fillOpacity="0.12" />
            <text x="55" y="206" textAnchor="middle" fill="#276749" fontSize="8" fontWeight="bold">Cuadre Exacto</text>
          </g>

          {/* FLECHA 5 */}
          <line x1="782" y1="125" x2="798" y2="125" stroke="#1A365D" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* NODO 6: Estados Financieros */}
          <g transform="translate(800, 30)">
            <rect width="110" height="190" rx="12" fill="#FFFFFF" stroke="#276749" strokeWidth="1.5" filter="url(#card-shadow)" />
            <rect width="110" height="32" rx="12" fill="#276749" />
            <text x="55" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">6. EE.FF. NIIF</text>
            <circle cx="55" cy="65" r="18" fill="#F0FDF4" stroke="#276749" strokeWidth="1.5" />
            <text x="55" y="70" textAnchor="middle" fill="#276749" fontSize="16">📊</text>
            <text x="55" y="105" textAnchor="middle" fill="#2D3748" fontSize="10.5" fontWeight="bold">NIIF PYMES</text>
            <text x="55" y="125" textAnchor="middle" fill="#718096" fontSize="8.5">• Sit. Financiera</text>
            <text x="55" y="142" textAnchor="middle" fill="#718096" fontSize="8.5">• Resultados</text>
            <text x="55" y="159" textAnchor="middle" fill="#718096" fontSize="8.5">• Flujos Efectivo</text>
            <text x="55" y="176" textAnchor="middle" fill="#718096" fontSize="8.5">• Cambios Patr.</text>
            <rect x="10" y="195" width="90" height="16" rx="4" fill="#276749" fillOpacity="0.15" />
            <text x="55" y="206" textAnchor="middle" fill="#276749" fontSize="8" fontWeight="bold">Declaración DGI</text>
          </g>

          {/* Línea de Base Legal Inferior */}
          <rect x="10" y="248" width="900" height="24" rx="6" fill="#EDF2F7" />
          <text x="460" y="264" textAnchor="middle" fill="#4A5568" fontSize="10" fontWeight="500">
            Marco Regulatorio: Código de Comercio de Nicaragua (Arts. 28 al 44) • Ley 822 (LCT) • NIIF para PYMES (Secciones 3 a 8)
          </text>
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Pauta Práctica en Nicaragua:</strong> Las empresas comerciales no transcriben miles de facturas diarias al Libro Diario Oficial empastado; agrupan las operaciones auxiliares del mes en <em>Comprobantes de Diario</em> y asientan un único <em>Asiento de Resumen Mensual</em> a nivel de Cuenta Mayor, manteniendo los libros al día y limpios de tachaduras.
      </div>
    </div>
  );
}

/* =========================================================================
   2. FLUJO DE COSTOS EN EMPRESA INDUSTRIAL
   ========================================================================= */
function FlujoCostosDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2 py-0.5 rounded">
          Diagrama 2 • Contabilidad de Costos
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Flujo de Acumulación y Transformación de los 3 Elementos del Costo"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "De los insumos y cargas laborales (INSS/INATEC) al Costo de Ventas en el Estado de Resultados"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 880 260" className="w-full min-w-[720px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="cost-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#276749" />
            </marker>
          </defs>

          {/* COLUMNA 1: LOS 3 ELEMENTOS DEL COSTO */}
          {/* 1.1 Materia Prima */}
          <g transform="translate(10, 15)">
            <rect width="180" height="65" rx="8" fill="#FFFFFF" stroke="#CBD5E0" strokeWidth="1.5" />
            <text x="15" y="24" fill="#1A365D" fontSize="11" fontWeight="bold">1. MATERIA PRIMA (MP)</text>
            <text x="15" y="42" fill="#718096" fontSize="9.5">Almacén de Materiales</text>
            <text x="15" y="56" fill="#C05621" fontSize="9">Cuenta 1153 (Bodega MP)</text>
          </g>

          {/* 1.2 Mano de Obra Directa */}
          <g transform="translate(10, 95)">
            <rect width="180" height="75" rx="8" fill="#FFFFFF" stroke="#CBD5E0" strokeWidth="1.5" />
            <text x="15" y="24" fill="#1A365D" fontSize="11" fontWeight="bold">2. MANO DE OBRA (MOD)</text>
            <text x="15" y="42" fill="#718096" fontSize="9.5">Salario Obreros de Fábrica</text>
            <text x="15" y="56" fill="#276749" fontSize="9" fontWeight="bold">+ INSS 21.5% + INATEC 2%</text>
            <text x="15" y="69" fill="#718096" fontSize="8.5">+ Provisión Aguinaldo / Vac.</text>
          </g>

          {/* 1.3 Costos Indirectos de Fabricación */}
          <g transform="translate(10, 185)">
            <rect width="180" height="65" rx="8" fill="#FFFFFF" stroke="#CBD5E0" strokeWidth="1.5" />
            <text x="15" y="24" fill="#1A365D" fontSize="11" fontWeight="bold">3. CIF (INDIRECTOS)</text>
            <text x="15" y="42" fill="#718096" fontSize="9.5">Material Indirecto, Energía,</text>
            <text x="15" y="56" fill="#718096" fontSize="9">Deprec. Maquinaria, Mant.</text>
          </g>

          {/* FLECHAS CONVERGENTES HACIA PRODUCCIÓN EN PROCESO */}
          <path d="M 190 48 L 240 48 L 255 125" fill="none" stroke="#276749" strokeWidth="2" />
          <line x1="190" y1="132" x2="255" y2="132" stroke="#276749" strokeWidth="2" />
          <path d="M 190 218 L 240 218 L 255 140" fill="none" stroke="#276749" strokeWidth="2" />
          <line x1="255" y1="132" x2="278" y2="132" stroke="#276749" strokeWidth="2" markerEnd="url(#cost-arrow)" />

          {/* COLUMNA 2: PRODUCCIÓN EN PROCESO */}
          <g transform="translate(280, 50)">
            <rect width="180" height="160" rx="12" fill="#F0FDF4" stroke="#276749" strokeWidth="2" />
            <rect width="180" height="32" rx="12" fill="#276749" />
            <text x="90" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">PRODUCCIÓN EN PROCESO</text>
            <text x="90" y="55" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Cuenta 1152</text>
            <text x="90" y="75" textAnchor="middle" fill="#4A5568" fontSize="9.5">Costo Incurrido en Planta</text>
            <line x1="20" y1="88" x2="160" y2="88" stroke="#CBD5E0" strokeWidth="1" />
            <text x="25" y="105" fill="#718096" fontSize="9">• (+) Inv. Inicial Proceso</text>
            <text x="25" y="122" fill="#718096" fontSize="9">• (+) MP + MOD + CIF</text>
            <text x="25" y="139" fill="#718096" fontSize="9">• (-) Inv. Final Proceso</text>
          </g>

          {/* FLECHA 2 */}
          <line x1="462" y1="132" x2="498" y2="132" stroke="#276749" strokeWidth="2" markerEnd="url(#cost-arrow)" />

          {/* COLUMNA 3: PRODUCTO TERMINADO */}
          <g transform="translate(500, 50)">
            <rect width="170" height="160" rx="12" fill="#FFFFFF" stroke="#1A365D" strokeWidth="1.8" />
            <rect width="170" height="32" rx="12" fill="#1A365D" />
            <text x="85" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">PRODUCTO TERMINADO</text>
            <text x="85" y="55" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Cuenta 1151</text>
            <text x="85" y="75" textAnchor="middle" fill="#4A5568" fontSize="9.5">Bodega de Venta</text>
            <line x1="20" y1="88" x2="150" y2="88" stroke="#CBD5E0" strokeWidth="1" />
            <text x="20" y="105" fill="#718096" fontSize="9">• Artículos Manufacturados</text>
            <text x="20" y="122" fill="#718096" fontSize="9">• Valuación PEPS / Promedio</text>
            <text x="20" y="139" fill="#718096" fontSize="9">• Listo para distribución</text>
          </g>

          {/* FLECHA 3 */}
          <line x1="672" y1="132" x2="708" y2="132" stroke="#276749" strokeWidth="2" markerEnd="url(#cost-arrow)" />

          {/* COLUMNA 4: COSTO DE VENTAS */}
          <g transform="translate(710, 50)">
            <rect width="160" height="160" rx="12" fill="#FFF5F5" stroke="#C05621" strokeWidth="1.8" />
            <rect width="160" height="32" rx="12" fill="#C05621" />
            <text x="80" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">COSTO DE VENTAS</text>
            <text x="80" y="55" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Cuenta 5111</text>
            <text x="80" y="75" textAnchor="middle" fill="#C05621" fontSize="9.5" fontWeight="bold">Estado de Resultados</text>
            <line x1="15" y1="88" x2="145" y2="88" stroke="#CBD5E0" strokeWidth="1" />
            <text x="15" y="105" fill="#718096" fontSize="8.5">• Se reconoce al facturar</text>
            <text x="15" y="122" fill="#718096" fontSize="8.5">• Enfrenta al Ingreso</text>
            <text x="15" y="139" fill="#276749" fontSize="8.5" fontWeight="bold">= Determina Utilidad Bruta</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Punto Clave en Nicaragua:</strong> La Mano de Obra Directa (MOD) no es solo el salario líquido del operario; incluye obligatoriamente el 21.5% de INSS patronal, el 2% de INATEC y la provisión mensual del Treceavo Mes (Art. 93 CT) y Vacaciones (Art. 76 CT), los cuales se capitalizan en el inventario del producto.
      </div>
    </div>
  );
}

/* =========================================================================
   8. CICLO DOCUMENTAL DE MATERIAS PRIMAS Y PRODUCCIÓN (COSTOS)
   ========================================================================= */
function CicloDocumentalCostosDiagram({ titulo, subtitulo }) {
  const etapas = [
    { n: 1, head: "1. SOLICITUD DE COMPRA", resp: "Producción", doc: ["Requisición de compra"], color: "#1A365D", icon: "📋" },
    { n: 2, head: "2. PROFORMAS /", head2: "COTIZACIONES", resp: "Compras", doc: ["3 proveedores", "solicitados"], color: "#C05621", icon: "📄" },
    { n: 3, head: "3. COMPARATIVO", head2: "Y SELECCIÓN", resp: "Comité / Gerencia", doc: ["Cuadro", "comparativo"], color: "#276749", icon: "🤝" },
    { n: 4, head: "4. ORDEN DE", head2: "COMPRA", resp: "Compras → Proveedor", doc: ["OC firmada", "al proveedor"], color: "#1A365D", icon: "🧾" },
    { n: 5, head: "5. INFORME DE", head2: "RECEPCIÓN", resp: "Bodega", doc: ["Entrada de", "mercadería"], color: "#276749", icon: "📦" },
    { n: 6, head: "6. REGISTRO EN", head2: "KARDEX", resp: "Contabilidad /", resp2: "Bodega", doc: ["Kardex de", "inventario"], color: "#C05621", icon: "📒" },
    { n: 7, head: "7. REQUISICIÓN", head2: "A PLANTA", resp: "Producción", doc: ["Materiales a", "planta"], color: "#1A365D", icon: "🏭" },
    { n: 8, head: "8. ENTRADA A", head2: "BODEGA PT", resp: "Almacén PT", doc: ["Producto", "terminado"], color: "#276749", icon: "📥" },
  ];

  const pasoX = 130;
  const nodoY = 40;
  const nodoW = 120;
  const nodoH = 160;
  const flechaY = nodoY + nodoH / 2;

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2 py-0.5 rounded">
          Diagrama • Ciclo Documental de Costos
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Flujo Gráfico del Ciclo Documental de Materiales y Producción"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "8 etapas conectadas con flechas, documentos y responsables por área"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox={`0 0 ${8 + etapas.length * pasoX + nodoW} 260`} className="w-full min-w-[980px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="cycle-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#276749" />
            </marker>
            <filter id="cycle-shadow" x="-5%" y="-5%" width="110%" height="115%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.06" />
            </filter>
          </defs>

          {/* ETAPAS */}
          {etapas.map((e, i) => {
            const x = 8 + i * pasoX;
            return (
              <g key={e.n} transform={`translate(${x}, ${nodoY})`}>
                <rect width={nodoW} height={nodoH} rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" filter="url(#cycle-shadow)" />
                <rect width={nodoW} height="32" rx="10" fill={e.color} />
                <text x={nodoW / 2} y="18" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">{e.head}</text>
                {e.head2 && <text x={nodoW / 2} y="30" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">{e.head2}</text>}
                <circle cx={nodoW / 2} cy="56" r="17" fill={`${e.color}1A`} stroke={e.color} strokeWidth="1.5" />
                <text x={nodoW / 2} y="61" textAnchor="middle" fontSize="16">{e.icon}</text>
                <text x={nodoW / 2} y="86" textAnchor="middle" fill={e.color} fontSize="8.5" fontWeight="bold">{e.resp}</text>
                {e.resp2 && <text x={nodoW / 2} y="98" textAnchor="middle" fill={e.color} fontSize="8.5" fontWeight="bold">{e.resp2}</text>}
                {e.doc.map((d, j) => (
                  <text key={j} x={nodoW / 2} y={116 + j * 13} textAnchor="middle" fill="#4A5568" fontSize="7.8">
                    {d}
                  </text>
                ))}
              </g>
            );
          })}

          {/* FLECHAS ENTRE ETAPAS */}
          {etapas.map((_, i) => {
            if (i === etapas.length - 1) return null;
            const x1 = 8 + i * pasoX + nodoW;
            const x2 = 8 + (i + 1) * pasoX;
            return (
              <line key={i} x1={x1} y1={flechaY} x2={x2} y2={flechaY} stroke="#276749" strokeWidth="2" markerEnd="url(#cycle-arrow)" />
            );
          })}
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Cierre del ciclo:</strong> El producto terminado ingresa al almacén de productos terminados y su costo se valúa en el kardex, listo para ser absorbido por el Costo de Ventas al facturar la venta.
      </div>
    </div>
  );
}

/* =========================================================================
   3. GRÁFICA CVU: PUNTO DE EQUILIBRIO
   ========================================================================= */
function GraficaCvuDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta bg-terracotta-soft text-terracotta-dark px-2 py-0.5 rounded">
          Diagrama 3 • Modelo Cartesiano
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Gráfica del Modelo Costo - Volumen - Utilidad (Punto de Equilibrio)"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "Intersección entre Ingreso Total y Costo Total: Zonas de Pérdida vs. Utilidad Operativa"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 680 340" className="w-full min-w-[560px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          {/* Ejes */}
          <line x1="70" y1="280" x2="630" y2="280" stroke="#2D3748" strokeWidth="2" />
          <line x1="70" y1="30" x2="70" y2="280" stroke="#2D3748" strokeWidth="2" />
          <text x="640" y="285" fill="#2D3748" fontSize="11" fontWeight="bold">Q (Unidades)</text>
          <text x="70" y="20" fill="#2D3748" fontSize="11" fontWeight="bold">Córdobas (C$)</text>

          {/* Zona de Pérdida (Polígono) */}
          <polygon points="70,280 70,200 320,130" fill="#C05621" fillOpacity="0.15" />
          <text x="140" y="210" fill="#C05621" fontSize="11" fontWeight="bold">ZONA DE PÉRDIDA</text>
          <text x="140" y="225" fill="#C05621" fontSize="9">(Margen no cubre CF)</text>

          {/* Zona de Utilidad (Polígono) */}
          <polygon points="320,130 580,40 580,75" fill="#276749" fillOpacity="0.18" />
          <text x="440" y="85" fill="#276749" fontSize="11" fontWeight="bold">ZONA DE UTILIDAD</text>
          <text x="440" y="100" fill="#276749" fontSize="9">(Excedente Neto)</text>

          {/* Línea de Costo Fijo (Horizontal) */}
          <line x1="70" y1="200" x2="590" y2="200" stroke="#718096" strokeWidth="2" strokeDasharray="5,4" />
          <text x="600" y="204" fill="#718096" fontSize="10" fontWeight="bold">Costo Fijo (CF)</text>
          <text x="15" y="204" fill="#718096" fontSize="10">C$ 50k</text>

          {/* Línea de Costo Total (CT = CF + CV) */}
          <line x1="70" y1="200" x2="580" y2="75" stroke="#C05621" strokeWidth="2.5" />
          <text x="590" y="78" fill="#C05621" fontSize="11" fontWeight="bold">Costo Total (CT)</text>

          {/* Línea de Ingreso Total (IT = P * Q) */}
          <line x1="70" y1="280" x2="580" y2="40" stroke="#276749" strokeWidth="2.5" />
          <text x="590" y="44" fill="#276749" fontSize="11" fontWeight="bold">Ingreso Total (IT)</text>

          {/* Punto de Equilibrio (Intersección en 320, 130) */}
          <circle cx="320" cy="130" r="6" fill="#1A365D" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="320" y1="130" x2="320" y2="280" stroke="#1A365D" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="70" y1="130" x2="320" y2="130" stroke="#1A365D" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Etiquetas del Punto de Equilibrio */}
          <text x="320" y="298" textAnchor="middle" fill="#1A365D" fontSize="11" fontWeight="bold">Qe = 1,000 u.</text>
          <text x="15" y="134" fill="#1A365D" fontSize="10" fontWeight="bold">C$e</text>

          {/* Callout del Punto de Equilibrio */}
          <g transform="translate(240, 60)">
            <rect width="160" height="42" rx="8" fill="#1A365D" />
            <text x="80" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">PUNTO DE EQUILIBRIO</text>
            <text x="80" y="32" textAnchor="middle" fill="#E2E8F0" fontSize="9">IT = CT (Utilidad = 0)</text>
          </g>
        </svg>
      </div>

      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-ink-muted">
        <div className="bg-surface p-2.5 rounded-xl border border-surface-border">
          <span className="font-bold text-ink">Fórmula en Unidades Físicas:</span>
          <div className="font-mono text-primary font-bold text-xs mt-0.5">Qe = CF / (Precio - Costo Variable Unitario)</div>
        </div>
        <div className="bg-surface p-2.5 rounded-xl border border-surface-border">
          <span className="font-bold text-ink">Fórmula en Córdobas Monetarios:</span>
          <div className="font-mono text-primary font-bold text-xs mt-0.5">Ve = CF / (1 - (CV / Ventas)) = CF / Razón MC</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. PRESUPUESTO MAESTRO: MAPA JERÁRQUICO
   ========================================================================= */
function PresupuestoMaestroDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          Diagrama 4 • Estructura Presupuestaria
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Estructura y Secuencia Lógica del Presupuesto Maestro"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "Punto de partida comercial, articulación operativa y consolidación financiera proyectada"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 860 330" className="w-full min-w-[700px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="pm-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#1A365D" />
            </marker>
          </defs>

          {/* NIVEL 1: VENTAS (Punto de partida) */}
          <g transform="translate(10, 120)">
            <rect width="150" height="70" rx="10" fill="#1A365D" stroke="#0F172A" strokeWidth="1.5" />
            <text x="75" y="26" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold">1. PUNTO DE PARTIDA</text>
            <text x="75" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="bold">Presupuesto</text>
            <text x="75" y="58" textAnchor="middle" fill="#93C5FD" fontSize="11.5" fontWeight="bold">de Ventas</text>
          </g>

          {/* Flecha a Producción y Flecha a Gastos Operativos */}
          <path d="M 160 140 L 195 140 L 195 70 L 220 70" fill="none" stroke="#1A365D" strokeWidth="2" markerEnd="url(#pm-arrow)" />
          <path d="M 160 170 L 195 170 L 195 240 L 220 240" fill="none" stroke="#1A365D" strokeWidth="2" markerEnd="url(#pm-arrow)" />

          {/* NIVEL 2A: Presupuesto de Producción */}
          <g transform="translate(225, 35)">
            <rect width="160" height="70" rx="8" fill="#F0FDF4" stroke="#276749" strokeWidth="1.5" />
            <text x="80" y="24" textAnchor="middle" fill="#276749" fontSize="10" fontWeight="bold">OPERATIVO FABRIL</text>
            <text x="80" y="42" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Presupuesto de</text>
            <text x="80" y="56" textAnchor="middle" fill="#276749" fontSize="11" fontWeight="bold">Producción (Unid.)</text>
          </g>

          {/* Sub-bloques fabriles */}
          <path d="M 385 50 L 415 50 L 415 30 L 430 30" fill="none" stroke="#276749" strokeWidth="1.5" markerEnd="url(#pm-arrow)" />
          <path d="M 385 70 L 430 70" fill="none" stroke="#276749" strokeWidth="1.5" markerEnd="url(#pm-arrow)" />
          <path d="M 385 90 L 415 90 L 415 110 L 430 110" fill="none" stroke="#276749" strokeWidth="1.5" markerEnd="url(#pm-arrow)" />

          <g transform="translate(435, 15)">
            <rect width="130" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E0" />
            <text x="65" y="20" textAnchor="middle" fill="#4A5568" fontSize="9.5" fontWeight="bold">• Mat. Directos (Compras)</text>
          </g>
          <g transform="translate(435, 55)">
            <rect width="130" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E0" />
            <text x="65" y="20" textAnchor="middle" fill="#4A5568" fontSize="9.5" fontWeight="bold">• Mano Obra (Nómina)</text>
          </g>
          <g transform="translate(435, 95)">
            <rect width="130" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E0" />
            <text x="65" y="20" textAnchor="middle" fill="#4A5568" fontSize="9.5" fontWeight="bold">• CIF (Deprec/Servicios)</text>
          </g>

          {/* NIVEL 2B: Gastos de Operación */}
          <g transform="translate(225, 215)">
            <rect width="160" height="60" rx="8" fill="#FFF5F5" stroke="#C05621" strokeWidth="1.5" />
            <text x="80" y="24" textAnchor="middle" fill="#C05621" fontSize="10" fontWeight="bold">GASTOS OPERATIVOS</text>
            <text x="80" y="42" textAnchor="middle" fill="#2D3748" fontSize="11" fontWeight="bold">Venta y Administración</text>
          </g>

          {/* Convergencia a Presupuesto de Efectivo */}
          <path d="M 565 70 L 595 70 L 595 140 L 610 140" fill="none" stroke="#1A365D" strokeWidth="1.8" markerEnd="url(#pm-arrow)" />
          <path d="M 385 245 L 595 245 L 595 170 L 610 170" fill="none" stroke="#1A365D" strokeWidth="1.8" markerEnd="url(#pm-arrow)" />

          {/* NIVEL 3: PRESUPUESTO DE EFECTIVO (CASH FLOW) */}
          <g transform="translate(615, 115)">
            <rect width="125" height="85" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="62" y="22" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="bold">LIQUIDEZ</text>
            <text x="62" y="38" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="bold">Presupuesto</text>
            <text x="62" y="52" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="bold">de Efectivo</text>
            <text x="62" y="70" textAnchor="middle" fill="#78350F" fontSize="8.5">(Flujo de Caja)</text>
          </g>

          {/* Flechas a Estados Financieros Proyectados */}
          <path d="M 740 140 L 760 140 L 760 90 L 775 90" fill="none" stroke="#1A365D" strokeWidth="1.5" markerEnd="url(#pm-arrow)" />
          <path d="M 740 170 L 760 170 L 760 220 L 775 220" fill="none" stroke="#1A365D" strokeWidth="1.5" markerEnd="url(#pm-arrow)" />

          {/* NIVEL 4: ESTADOS FINANCIEROS PROYECTADOS */}
          <g transform="translate(775, 65)">
            <rect width="75" height="55" rx="6" fill="#F8FAFC" stroke="#1A365D" strokeWidth="1.5" />
            <text x="37" y="22" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">Estado de</text>
            <text x="37" y="34" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">Resultados</text>
            <text x="37" y="46" textAnchor="middle" fill="#718096" fontSize="7.5">Proyectado</text>
          </g>

          <g transform="translate(775, 195)">
            <rect width="75" height="55" rx="6" fill="#F8FAFC" stroke="#1A365D" strokeWidth="1.5" />
            <text x="37" y="22" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">Balance</text>
            <text x="37" y="34" textAnchor="middle" fill="#1A365D" fontSize="8.5" fontWeight="bold">General</text>
            <text x="37" y="46" textAnchor="middle" fill="#718096" fontSize="7.5">Proyectado</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Conexión Vital:</strong> Sin el Presupuesto de Ventas es imposible calcular cuántas unidades producir; y sin el Presupuesto de Efectivo es imposible saber si la empresa requerirá un crédito bancario de corto plazo para pagar la nómina e insumos antes de recuperar la cobranza.
      </div>
    </div>
  );
}

/* =========================================================================
   5. COSTOS ESTÁNDAR: ESQUEMA DE 3 COLUMNAS PARA VARIACIONES
   ========================================================================= */
function CostosEstandarDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          Diagrama 5 • Análisis de Desviaciones
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Modelo de 3 Columnas para Descomposición de Variaciones Estándar"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "Aislamiento de la Variación en Precio (Tarifa) vs. Variación en Cantidad (Eficiencia)"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 760 220" className="w-full min-w-[620px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          {/* COLUMNA 1 */}
          <g transform="translate(20, 20)">
            <rect width="200" height="95" rx="10" fill="#FFFFFF" stroke="#CBD5E0" strokeWidth="2" />
            <rect width="200" height="26" rx="10" fill="#1A365D" />
            <text x="100" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="bold">COLUMNA 1 • REAL TOTAL</text>
            <text x="100" y="52" textAnchor="middle" fill="#1A365D" fontSize="14" fontWeight="bold">CR × PR</text>
            <text x="100" y="70" textAnchor="middle" fill="#718096" fontSize="9.5">Cantidad Real Incurrida</text>
            <text x="100" y="85" textAnchor="middle" fill="#718096" fontSize="9.5">× Precio Real Pagado</text>
          </g>

          {/* COLUMNA 2 */}
          <g transform="translate(280, 20)">
            <rect width="200" height="95" rx="10" fill="#F8FAFC" stroke="#1A365D" strokeWidth="2" />
            <rect width="200" height="26" rx="10" fill="#1A365D" />
            <text x="100" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="bold">COLUMNA 2 • HÍBRIDA</text>
            <text x="100" y="52" textAnchor="middle" fill="#1A365D" fontSize="14" fontWeight="bold">CR × PE</text>
            <text x="100" y="70" textAnchor="middle" fill="#718096" fontSize="9.5">Cantidad Real Incurrida</text>
            <text x="100" y="85" textAnchor="middle" fill="#276749" fontSize="9.5" fontWeight="bold">× Precio Estándar</text>
          </g>

          {/* COLUMNA 3 */}
          <g transform="translate(540, 20)">
            <rect width="200" height="95" rx="10" fill="#FFFFFF" stroke="#CBD5E0" strokeWidth="2" />
            <rect width="200" height="26" rx="10" fill="#1A365D" />
            <text x="100" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="bold">COLUMNA 3 • ESTÁNDAR</text>
            <text x="100" y="52" textAnchor="middle" fill="#1A365D" fontSize="14" fontWeight="bold">CE × PE</text>
            <text x="100" y="70" textAnchor="middle" fill="#718096" fontSize="9.5">Cantidad Estándar Permitida</text>
            <text x="100" y="85" textAnchor="middle" fill="#718096" fontSize="9.5">× Precio Estándar</text>
          </g>

          {/* CORCHETE VARIACIÓN EN PRECIO (Col 1 vs Col 2) */}
          <path d="M 120 120 L 120 150 L 380 150 L 380 120" fill="none" stroke="#C05621" strokeWidth="2" />
          <circle cx="250" cy="150" r="4" fill="#C05621" />
          <g transform="translate(140, 160)">
            <rect width="220" height="45" rx="6" fill="#FDF2F0" stroke="#C05621" strokeWidth="1" />
            <text x="110" y="18" textAnchor="middle" fill="#C05621" fontSize="10.5" fontWeight="bold">VARIACIÓN EN PRECIO</text>
            <text x="110" y="34" textAnchor="middle" fill="#4A5568" fontSize="9.5">CR × (PR - PE) • Responsable: Compras</text>
          </g>

          {/* CORCHETE VARIACIÓN EN CANTIDAD (Col 2 vs Col 3) */}
          <path d="M 380 120 L 380 150 L 640 150 L 640 120" fill="none" stroke="#276749" strokeWidth="2" />
          <circle cx="510" cy="150" r="4" fill="#276749" />
          <g transform="translate(400, 160)">
            <rect width="220" height="45" rx="6" fill="#F0FDF4" stroke="#276749" strokeWidth="1" />
            <text x="110" y="18" textAnchor="middle" fill="#276749" fontSize="10.5" fontWeight="bold">VARIACIÓN EN CANTIDAD</text>
            <text x="110" y="34" textAnchor="middle" fill="#4A5568" fontSize="9.5">PE × (CR - CE) • Responsable: Producción</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Regla de Decisión:</strong> Si el Costo Real es mayor al Estándar, la variación es <strong>Desfavorable (D)</strong> y reduce la utilidad bruta; si el Costo Real es menor al Estándar, la variación es <strong>Favorable (F)</strong> y aumenta el margen operativo.
      </div>
    </div>
  );
}

/* =========================================================================
   6. CURVA TIR: VAN VS. TASA DE DESCUENTO
   ========================================================================= */
function CurvaTirDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2 py-0.5 rounded">
          Diagrama 6 • Evaluación Financiera
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Curva del Perfil del VAN vs. Tasa de Descuento (Determinación de la TIR)"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "La Tasa Interna de Retorno como el punto exacto de cruce por cero del Valor Actual Neto"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 680 320" className="w-full min-w-[560px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          {/* Ejes */}
          <line x1="80" y1="180" x2="620" y2="180" stroke="#2D3748" strokeWidth="2" />
          <line x1="80" y1="30" x2="80" y2="290" stroke="#2D3748" strokeWidth="2" />
          <text x="630" y="185" fill="#2D3748" fontSize="11" fontWeight="bold">Tasa de Descuento (k %)</text>
          <text x="80" y="20" fill="#2D3748" fontSize="11" fontWeight="bold">VAN (C$)</text>

          {/* Nivel VAN = 0 */}
          <text x="35" y="184" fill="#718096" fontSize="10" fontWeight="bold">VAN = 0</text>
          <text x="35" y="60" fill="#276749" fontSize="10" fontWeight="bold">+ C$</text>
          <text x="35" y="260" fill="#C05621" fontSize="10" fontWeight="bold">- C$</text>

          {/* Zona VAN > 0 (Aceptación) */}
          <path d="M 80,60 Q 250,90 380,180 L 80,180 Z" fill="#276749" fillOpacity="0.12" />
          <text x="160" y="130" fill="#276749" fontSize="11" fontWeight="bold">ZONA DE ACEPTACIÓN (VAN &gt; 0)</text>
          <text x="160" y="146" fill="#276749" fontSize="9">El proyecto rinde más que el costo de oportunidad (k &lt; TIR)</text>

          {/* Zona VAN < 0 (Rechazo) */}
          <path d="M 380,180 Q 480,240 580,270 L 380,270 Z" fill="#C05621" fillOpacity="0.12" />
          <text x="410" y="225" fill="#C05621" fontSize="11" fontWeight="bold">ZONA DE RECHAZO (VAN &lt; 0)</text>
          <text x="410" y="240" fill="#C05621" fontSize="9">Destruye valor patrimonial (k &gt; TIR)</text>

          {/* Curva del VAN */}
          <path d="M 80,60 Q 250,90 380,180 T 580,270" fill="none" stroke="#1A365D" strokeWidth="3" />

          {/* Punto de WACC (Corte antes de TIR) */}
          <circle cx="230" cy="100" r="5" fill="#276749" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="230" y1="100" x2="230" y2="180" stroke="#276749" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="230" y="196" textAnchor="middle" fill="#276749" fontSize="10" fontWeight="bold">WACC (12%)</text>
          <line x1="80" y1="100" x2="230" y2="100" stroke="#276749" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="85" y="95" fill="#276749" fontSize="9.5" fontWeight="bold">VAN &gt; 0</text>

          {/* Punto de la TIR (Intersección con eje 0 en 380, 180) */}
          <circle cx="380" cy="180" r="7" fill="#C05621" stroke="#FFFFFF" strokeWidth="2" />
          <g transform="translate(325, 200)">
            <rect width="110" height="36" rx="6" fill="#C05621" />
            <text x="55" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">TIR = 18.5%</text>
            <text x="55" y="29" textAnchor="middle" fill="#FDF2F0" fontSize="8.5">Punto VAN = 0</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Conclusión Financiera:</strong> Si la tasa de costo de capital de la empresa (WACC) está a la izquierda de la TIR (ej. WACC 12% &lt; TIR 18.5%), el VAN siempre será positivo y el proyecto generará riqueza neta; si el WACC se encarece por encima de la TIR, el VAN pasa a terreno negativo.
      </div>
    </div>
  );
}

/* =========================================================================
   7. ESQUEMA DE CUENTA T Y REGLAS DE CARGO Y ABONO (UNIDAD 1)
   ========================================================================= */
function CuentaTDiagram({ titulo, subtitulo }) {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          Diagrama 1 • Esquema de Mayor y Partida Doble
        </span>
        <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
          {titulo || "Estructura de la Cuenta T y Reglas de Cargo y Abono"}
        </h4>
        <p className="text-xs text-ink-light">
          {subtitulo || "Anatomía del registro contable y comportamiento según la naturaleza de cada elemento"}
        </p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg viewBox="0 0 880 340" className="w-full min-w-[700px] h-auto font-sans" xmlns="http://www.w3.org/2000/svg">
          {/* CUENTA T PRINCIPAL */}
          <g transform="translate(20, 15)">
            <rect width="380" height="305" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <rect width="380" height="38" rx="14" fill="#1A365D" />
            <text x="190" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">NOMBRE DE LA CUENTA (Ej. 11131 Bancos)</text>

            {/* Línea horizontal y vertical de la T */}
            <line x1="20" y1="68" x2="360" y2="68" stroke="#1A365D" strokeWidth="3" />
            <line x1="190" y1="68" x2="190" y2="265" stroke="#1A365D" strokeWidth="3" />

            {/* Encabezados DEBE y HABER */}
            <text x="105" y="58" textAnchor="middle" fill="#276749" fontSize="13" fontWeight="bold">DEBE (Izquierda)</text>
            <text x="275" y="58" textAnchor="middle" fill="#C05621" fontSize="13" fontWeight="bold">HABER (Derecha)</text>

            {/* Sinónimos y acciones */}
            <rect x="28" y="82" width="148" height="72" rx="8" fill="#F0FFF4" stroke="#9AE6B4" strokeWidth="1" />
            <text x="102" y="100" textAnchor="middle" fill="#276749" fontSize="11" fontWeight="bold">CARGAR / DEBITAR</text>
            <text x="102" y="118" textAnchor="middle" fill="#2D3748" fontSize="10">• Anotar a la izquierda</text>
            <text x="102" y="133" textAnchor="middle" fill="#2D3748" fontSize="10">• Movimiento Deudor</text>
            <text x="102" y="148" textAnchor="middle" fill="#2D3748" fontSize="10">(Suma de cargos)</text>

            <rect x="204" y="82" width="148" height="72" rx="8" fill="#FFF5F0" stroke="#FBD38D" strokeWidth="1" />
            <text x="278" y="100" textAnchor="middle" fill="#C05621" fontSize="11" fontWeight="bold">ABONAR / ACREDITAR</text>
            <text x="278" y="118" textAnchor="middle" fill="#2D3748" fontSize="10">• Anotar a la derecha</text>
            <text x="278" y="133" textAnchor="middle" fill="#2D3748" fontSize="10">• Movimiento Acreedor</text>
            <text x="278" y="148" textAnchor="middle" fill="#2D3748" fontSize="10">(Suma de abonos)</text>

            {/* Saldo */}
            <rect x="28" y="168" width="148" height="82" rx="8" fill="#EDF2F7" />
            <text x="102" y="188" textAnchor="middle" fill="#1A365D" fontSize="10.5" fontWeight="bold">SALDO DEUDOR</text>
            <text x="102" y="205" textAnchor="middle" fill="#4A5568" fontSize="9.5">Cuando Mov. Deudor</text>
            <text x="102" y="219" textAnchor="middle" fill="#4A5568" fontSize="9.5">&gt; Mov. Acreedor</text>
            <text x="102" y="238" textAnchor="middle" fill="#276749" fontSize="9.5" fontWeight="bold">(Activo, Costos, Gastos)</text>

            <rect x="204" y="168" width="148" height="82" rx="8" fill="#EDF2F7" />
            <text x="278" y="188" textAnchor="middle" fill="#1A365D" fontSize="10.5" fontWeight="bold">SALDO ACREEDOR</text>
            <text x="278" y="205" textAnchor="middle" fill="#4A5568" fontSize="9.5">Cuando Mov. Acreedor</text>
            <text x="278" y="219" textAnchor="middle" fill="#4A5568" fontSize="9.5">&gt; Mov. Deudor</text>
            <text x="278" y="238" textAnchor="middle" fill="#C05621" fontSize="9.5" fontWeight="bold">(Pasivo, Capital, Ingresos)</text>

            <text x="190" y="288" textAnchor="middle" fill="#718096" fontSize="10" fontWeight="bold">
              Si Mov. Deudor = Mov. Acreedor → Cuenta Saldada (C$ 0.00)
            </text>
          </g>

          {/* MATRIZ DE NATURALEZA (DERECHA) */}
          <g transform="translate(425, 15)">
            <rect width="435" height="305" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <rect width="435" height="38" rx="14" fill="#276749" />
            <text x="217" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="bold">REGLAS UNIVERSALES DE CARGO Y ABONO</text>

            {/* Encabezados tabla */}
            <text x="20" y="62" fill="#1A365D" fontSize="10.5" fontWeight="bold">CLASE / ELEMENTO</text>
            <text x="215" y="62" textAnchor="middle" fill="#276749" fontSize="10.5" fontWeight="bold">AUMENTA (+)</text>
            <text x="315" y="62" textAnchor="middle" fill="#C05621" fontSize="10.5" fontWeight="bold">DISMINUYE (-)</text>
            <text x="400" y="62" textAnchor="middle" fill="#1A365D" fontSize="10.5" fontWeight="bold">SALDO</text>
            <line x1="15" y1="70" x2="420" y2="70" stroke="#CBD5E0" strokeWidth="1.5" />

            {/* Fila 1: Activo */}
            <rect x="15" y="78" width="405" height="34" rx="6" fill="#F0FFF4" />
            <text x="24" y="99" fill="#1A365D" fontSize="11" fontWeight="bold">1. Activo (Bienes/Derechos)</text>
            <text x="215" y="99" textAnchor="middle" fill="#276749" fontSize="11" fontWeight="bold">DEBE (Cargo)</text>
            <text x="315" y="99" textAnchor="middle" fill="#718096" fontSize="10.5">HABER (Abono)</text>
            <text x="400" y="99" textAnchor="middle" fill="#276749" fontSize="10.5" fontWeight="bold">Deudor</text>

            {/* Fila 2: Pasivo */}
            <rect x="15" y="118" width="405" height="34" rx="6" fill="#FFF5F0" />
            <text x="24" y="139" fill="#1A365D" fontSize="11" fontWeight="bold">2. Pasivo (Obligaciones)</text>
            <text x="215" y="139" textAnchor="middle" fill="#C05621" fontSize="11" fontWeight="bold">HABER (Abono)</text>
            <text x="315" y="139" textAnchor="middle" fill="#718096" fontSize="10.5">DEBE (Cargo)</text>
            <text x="400" y="139" textAnchor="middle" fill="#C05621" fontSize="10.5" fontWeight="bold">Acreedor</text>

            {/* Fila 3: Patrimonio */}
            <rect x="15" y="158" width="405" height="34" rx="6" fill="#FFF5F0" />
            <text x="24" y="179" fill="#1A365D" fontSize="11" fontWeight="bold">3. Patrimonio / Capital</text>
            <text x="215" y="179" textAnchor="middle" fill="#C05621" fontSize="11" fontWeight="bold">HABER (Abono)</text>
            <text x="315" y="179" textAnchor="middle" fill="#718096" fontSize="10.5">DEBE (Cargo)</text>
            <text x="400" y="179" textAnchor="middle" fill="#C05621" fontSize="10.5" fontWeight="bold">Acreedor</text>

            {/* Fila 4: Ingresos */}
            <rect x="15" y="198" width="405" height="34" rx="6" fill="#FFF5F0" />
            <text x="24" y="219" fill="#1A365D" fontSize="11" fontWeight="bold">4. Ingresos (Ventas/Otros)</text>
            <text x="215" y="219" textAnchor="middle" fill="#C05621" fontSize="11" fontWeight="bold">HABER (Abono)</text>
            <text x="315" y="219" textAnchor="middle" fill="#718096" fontSize="10.5">DEBE (Cargo)</text>
            <text x="400" y="219" textAnchor="middle" fill="#C05621" fontSize="10.5" fontWeight="bold">Acreedor</text>

            {/* Fila 5 y 6: Costos y Gastos */}
            <rect x="15" y="238" width="405" height="34" rx="6" fill="#F0FFF4" />
            <text x="24" y="259" fill="#1A365D" fontSize="11" fontWeight="bold">5-6. Costos y Gastos</text>
            <text x="215" y="259" textAnchor="middle" fill="#276749" fontSize="11" fontWeight="bold">DEBE (Cargo)</text>
            <text x="315" y="259" textAnchor="middle" fill="#718096" fontSize="10.5">HABER (Abono)</text>
            <text x="400" y="259" textAnchor="middle" fill="#276749" fontSize="10.5" fontWeight="bold">Deudor</text>

            <text x="217" y="292" textAnchor="middle" fill="#718096" fontSize="9.5" fontStyle="italic">
              * Cuentas de Valuación [CR] (Depreciación/Deterioro): Aumentan en el HABER y restan al Activo.
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
