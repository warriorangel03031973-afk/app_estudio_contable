// src/components/study/FinancialReportTemplate.jsx
// Modelos y formatos reales de Estados Financieros y Libros Oficiales en Nicaragua

import React, { useState } from 'react';
import { FileText, ShieldAlert, CheckCircle, Scale, Building, AlertTriangle } from 'lucide-react';
import {
  formatAccountingNumber,
  calcularEstadoCostos,
  calcularEstadoResultados,
  calcularBalanceGeneral,
} from '../../utils/accountingEngine';

// Datos maestros integrados para Distribuidora / Industrias de Nicaragua, S.A.
const DATOS_COSTO_PRODUCCION = {
  mpInicial: 450000,
  comprasNetasMP: 1850000,
  mpFinal: 500000,
  salariosMOD: 1000000,
  cargasPatronalesMOD: 235000,
  prestacionesMOD: 166666.67,
  cifItems: [
    { cuenta: 'Materia Prima Indirecta y Suministros de Taller', monto: 210000 },
    { cuenta: 'Mano de Obra Indirecta (Supervisores y Mantenimiento)', monto: 340000 },
    { cuenta: 'Energía Eléctrica de Planta, Agua y Combustibles', monto: 285000 },
    { cuenta: 'Depreciación de Maquinaria y Edificio de Planta', monto: 160000 },
  ],
  peInicial: 280000,
  peFinal: 320000,
  variacionCIF: 0,
  ptInicial: 620000,
  ptFinal: 550000,
};

const DATOS_ESTADO_RESULTADOS = {
  ventasBrutas: 8320000,
  rebajasDescuentosVentas: 120000,
  // Variación en costos (Nota: ajuste por variación de inventarios/estándar respecto al ECPV)
  variacionesCostos: 973333.33,
  gastosVenta: 820000,
  gastosAdmin: 630000,
  gastosNaturaleza: [
    { cuenta: 'Variación y Consumo de Inventarios y Materias Primas', monto: 4190000 },
    { cuenta: 'Beneficios a Empleados y Cargas Sociales (Sueldos, INSS 21.5%, INATEC 2%)', monto: 1640000 },
    { cuenta: 'Gasto por Depreciación de Propiedad, Planta y Equipo y Amortizaciones', monto: 490000 },
    { cuenta: 'Servicios Básicos, Alquileres, Fletes y Suministros Operativos', monto: 330000 },
  ],
  ingresosInversion: [
    { cuenta: 'Rendimientos e Intereses de Inversiones en Depósitos y Bonos', monto: 15000 },
    { cuenta: 'Dividendos Recibidos de Entidades Asociadas', monto: 35000 },
  ],
  costosFinanciacion: [
    { cuenta: 'Gastos por Intereses Financieros (Préstamos Bancarios y Líneas de Crédito)', monto: -180000 },
    { cuenta: 'Diferencial Cambiario Neto sobre Deudas en Moneda Extranjera (Art. 39 LCT)', monto: -45000 },
  ],
  tasaIR: 0.30,
};

const DATOS_BALANCE_GENERAL = {
  activoCorriente: [
    { cuenta: 'Efectivo y Equivalentes de Efectivo (Nota 4)', monto: 1180000 },
    { cuenta: 'Deudores Comerciales y Cuentas por Cobrar', monto: 800000 },
    { cuenta: 'Menos: Deterioro de Cartera (Límite 2% LCT)', monto: 16000, esReguladora: true },
    { cuenta: 'Inventarios de Mercaderías (Nota 5)', monto: 1500000 },
    { cuenta: 'Impuestos Fiscales Pagados por Anticipado (IVA / PMD)', monto: 145000 },
  ],
  activoNoCorriente: [
    { cuenta: 'Propiedad, Planta y Equipo (Nota 6)', monto: 3300000 },
    { cuenta: 'Menos: Depreciación Acumulada', monto: 600000, esReguladora: true },
    { cuenta: 'Activos por Derecho de Uso (NIIF 16)', monto: 862500 },
    { cuenta: 'Activo por Impuesto sobre la Renta Diferido (Nota 12)', monto: 35000 },
  ],
  pasivoCorriente: [
    { cuenta: 'Acreedores Comerciales (Proveedores)', monto: 950000 },
    { cuenta: 'Préstamos Bancarios (Porción Corriente)', monto: 400000 },
    { cuenta: 'Impuestos Fiscales por Pagar (Retenciones DGI / IVA)', monto: 130000 },
    { cuenta: 'Nómina e INSS por Pagar (Laboral 7% y Patronal 21.5%)', monto: 94000 },
  ],
  pasivoNoCorriente: [
    { cuenta: 'Préstamos Bancarios a Largo Plazo', monto: 1100000 },
    { cuenta: 'Obligaciones por Arrendamiento Financiero', monto: 180000 },
  ],
  patrimonioBase: [
    { cuenta: 'Capital Social Autorizado y Pagado', monto: 3000000 },
    { cuenta: 'Reserva Legal (10% según Código Comercio)', monto: 250000 },
    { cuenta: 'Utilidades Acumuladas de Años Anteriores', monto: 140000 },
  ],
};

export default function FinancialReportTemplate({ modelo }) {
  switch (modelo) {
    case 'libros-diario-mayor':
      return <LibrosDiarioMayorModel />;
    case 'balanza-comprobacion':
      return <BalanzaComprobacionModel />;
    case 'estado-situacion':
      return <EstadoSituacionModel />;
    case 'estado-resultados':
      return <EstadoResultadosModel />;
    case 'flujo-efectivo-dual':
      return <FlujoEfectivoDualModel />;
    case 'cambios-patrimonio':
      return <CambiosPatrimonioModel />;
    case 'costo-produccion':
      return <CostoProduccionModel />;
    default:
      return null;
  }
}

/* =========================================================================
   1. LIBROS OFICIALES: DIARIO Y MAYOR (LLENADO OFICIAL EN NICARAGUA)
   ========================================================================= */
function LibrosDiarioMayorModel() {
  const [tab, setTab] = useState('diario'); // 'diario' | 'mayor' | 'legal'

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      {/* Encabezado del Modelo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
            Documento Oficial • Práctica en Nicaragua
          </span>
          <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
            Llenado de Libros Oficiales: Diario y Mayor Principal
          </h4>
          <p className="text-xs text-ink-light">
            Técnica de asientos de resumen mensual a nivel de cuenta mayor y pases cruzados (Cód. Comercio Arts. 28-44)
          </p>
        </div>

        {/* Selector de Pestañas */}
        <div className="flex bg-surface p-1 rounded-xl border border-surface-border text-xs">
          <button
            onClick={() => setTab('diario')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              tab === 'diario' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Libro Diario
          </button>
          <button
            onClick={() => setTab('mayor')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              tab === 'mayor' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Libro Mayor
          </button>
          <button
            onClick={() => setTab('legal')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              tab === 'legal' ? 'bg-terracotta text-white shadow-xs' : 'text-terracotta hover:text-terracotta-dark'
            }`}
          >
            Evitar Multas DGI
          </button>
        </div>
      </div>

      {/* PESTAÑA 1: FOLIO DE LIBRO DIARIO */}
      {tab === 'diario' && (
        <div className="space-y-3">
          <div className="bg-surface p-3 rounded-xl border border-surface-border text-xs text-ink-light flex items-center justify-between">
            <div>
              <span className="font-bold text-ink">Empresa: </span>Distribuidora Central de Nicaragua, S.A.
              <span className="mx-2">•</span>
              <span className="font-bold text-ink">RUC: </span>J0310000123456
            </div>
            <div className="font-mono font-bold text-primary">
              LIBRO DIARIO • FOLIO 042
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-surface-border font-sans bg-surface rounded-lg">
              <thead className="bg-[#1A365D] text-white font-serif">
                <tr>
                  <th className="p-2 border-r border-slate-600 w-20 text-center">Fecha</th>
                  <th className="p-2 border-r border-slate-600">Descripción / Cuentas Mayores y Concepto</th>
                  <th className="p-2 border-r border-slate-600 w-16 text-center">Ref. M.</th>
                  <th className="p-2 border-r border-slate-600 w-28 text-right">Debe (C$)</th>
                  <th className="p-2 w-28 text-right">Haber (C$)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {/* Asiento de Resumen Mensual */}
                <tr className="bg-surface-muted/60 font-semibold text-primary">
                  <td className="p-2 text-center font-mono">31/01/26</td>
                  <td className="p-2">--- ASIENTO DE RESUMEN MENSUAL # 01 ---</td>
                  <td className="p-2 text-center">-</td>
                  <td className="p-2 text-right">-</td>
                  <td className="p-2 text-right">-</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2 font-medium">1113 - BANCOS (Moneda Nacional y Extranjera)</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-15</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">1,250,000.00</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2 font-medium">1131 - CLIENTES (Cuentas por Cobrar Comerciales)</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-18</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">450,000.00</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2 font-medium">1173 - RETENCIONES IR EN LA FUENTE QUE NOS APLICARON (2%)</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-22</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">34,000.00</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2 pl-6 font-medium text-ink-light">a: 4111 - INGRESOS POR VENTAS DE MERCADERÍAS</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-60</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">1,507,826.09</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2 pl-6 font-medium text-ink-light">a: 2154 - IVA TRASLADADO POR PAGAR (DGI 15%)</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-45</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">226,173.91</td>
                </tr>
                <tr className="bg-paper text-ink-light text-[11px] italic">
                  <td></td>
                  <td colSpan={4} className="p-2 leading-relaxed">
                    <strong>Sumario: </strong>Registro del resumen mensual de facturación y cobranzas de enero 2026, según comprobantes analíticos de diario # 01 al # 85 y registros auxiliares de ventas timbrados.
                  </td>
                </tr>
                {/* Sumas Iguales */}
                <tr className="bg-surface font-bold text-xs border-t-2 border-ink">
                  <td colSpan={3} className="p-2 text-right font-serif uppercase">VAN AL FOLIO 043 (SUMAS IGUALES):</td>
                  <td className="p-2 text-right font-mono border-b-4 border-double border-ink text-forest">C$ 1,734,000.00</td>
                  <td className="p-2 text-right font-mono border-b-4 border-double border-ink text-forest">C$ 1,734,000.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-muted">
            * <strong>Ref. M. (Referencia al Mayor):</strong> Indica el número de folio exacto del Libro Mayor Principal a donde fue trasladado el importe respectivo.
          </p>
        </div>
      )}

      {/* PESTAÑA 2: FOLIO DE LIBRO MAYOR */}
      {tab === 'mayor' && (
        <div className="space-y-3">
          <div className="bg-surface p-3 rounded-xl border border-surface-border text-xs flex items-center justify-between">
            <div>
              <span className="font-bold text-ink">CUENTA: </span>1113 - BANCOS (INSTITUCIONES FINANCIERAS)
              <span className="mx-2">•</span>
              <span className="font-bold text-ink">Naturaleza: </span>Deudora
            </div>
            <div className="font-mono font-bold text-primary">
              LIBRO MAYOR • FOLIO 015
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-surface-border font-sans bg-surface rounded-lg">
              <thead className="bg-[#1A365D] text-white font-serif">
                <tr>
                  <th className="p-2 border-r border-slate-600 w-20 text-center">Fecha</th>
                  <th className="p-2 border-r border-slate-600">Concepto / Explicación del Movimiento</th>
                  <th className="p-2 border-r border-slate-600 w-16 text-center">Ref. D.</th>
                  <th className="p-2 border-r border-slate-600 w-28 text-right">Debe (C$)</th>
                  <th className="p-2 border-r border-slate-600 w-28 text-right">Haber (C$)</th>
                  <th className="p-2 w-32 text-right">Saldo Deudor (C$)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                <tr className="bg-paper font-semibold">
                  <td className="p-2 text-center font-mono text-ink-muted">01/01/26</td>
                  <td className="p-2">Saldo Inicial del Ejercicio 2026</td>
                  <td className="p-2 text-center font-mono">-</td>
                  <td className="p-2 text-right font-mono">-</td>
                  <td className="p-2 text-right font-mono">-</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">850,000.00</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2">Resumen Mensual de Cobranzas y Depósitos de Enero</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-42</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">1,250,000.00</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">2,100,000.00</td>
                </tr>
                <tr>
                  <td className="p-2 text-center font-mono text-ink-muted">31/01/26</td>
                  <td className="p-2">Resumen Mensual de Egresos y Cheques Pagados</td>
                  <td className="p-2 text-center font-mono text-primary font-bold">F-44</td>
                  <td className="p-2 text-right font-mono text-ink-muted">-</td>
                  <td className="p-2 text-right font-mono font-bold text-ink">920,000.00</td>
                  <td className="p-2 text-right font-mono font-bold text-forest">1,180,000.00</td>
                </tr>
                {/* Fila de Totales de Movimiento */}
                <tr className="bg-surface-muted font-bold text-xs border-t border-ink">
                  <td colSpan={3} className="p-2 text-right font-serif uppercase">MOVIMIENTOS Y SALDO DEUDOR AL 31/01/26:</td>
                  <td className="p-2 text-right font-mono text-ink">1,250,000.00</td>
                  <td className="p-2 text-right font-mono text-ink">920,000.00</td>
                  <td className="p-2 text-right font-mono border-b-4 border-double border-ink text-forest">C$ 1,180,000.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-muted">
            * <strong>Ref. D. (Referencia al Diario):</strong> Permite verificar en qué folio exacto del Libro Diario Oficial se encuentra el asiento que originó el cargo o abono.
          </p>
        </div>
      )}

      {/* PESTAÑA 3: GUÍA LEGAL PARA PREVENCIÓN DE MULTAS */}
      {tab === 'legal' && (
        <div className="space-y-3 bg-surface p-4 sm:p-5 rounded-xl border border-surface-border">
          <div className="flex items-center gap-2 text-terracotta font-serif font-bold text-sm">
            <ShieldAlert size={18} />
            <span>Guía de Cuidados Legales y Prevención de Sanciones (Código de Comercio y DGI)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
            <div className="space-y-2 bg-paper p-3 rounded-lg border border-surface-border">
              <span className="font-bold text-ink flex items-center gap-1.5">
                <CheckCircle size={14} className="text-forest" />
                1. Legalización y Foliación Previa
              </span>
              <p className="text-ink-light">
                Los Libros Diario, Mayor y de Actas deben ser presentados ante el <strong>Registro Público Mercantil</strong> para su sellado y foliación correlativa <em>antes</em> de asentarse la primera partida contable (Art. 31 Cód. Comercio). Llevar contabilidad en libros no sellados carece de valor probatorio legal.
              </p>
            </div>

            <div className="space-y-2 bg-paper p-3 rounded-lg border border-surface-border">
              <span className="font-bold text-ink flex items-center gap-1.5">
                <AlertTriangle size={14} className="text-terracotta" />
                2. Prohibición Absoluta de Borrones o Tachaduras
              </span>
              <p className="text-ink-light">
                El Art. 36 del Código de Comercio prohíbe terminantemente: <strong>borrar, tachar, raspar, arrancar hojas o usar corrector líquido</strong>. Si se comete un error, jamás se enmienda físicamente: se anula mediante un <em>contra-asiento contable</em> de rectificación en el Diario en la fecha en que se detecte.
              </p>
            </div>

            <div className="space-y-2 bg-paper p-3 rounded-lg border border-surface-border">
              <span className="font-bold text-ink flex items-center gap-1.5">
                <Scale size={14} className="text-primary" />
                3. Prohibición de Espacios o Renglones en Blanco
              </span>
              <p className="text-ink-light">
                No deben dejarse renglones en blanco ni interlineaciones que permitan intercalar asientos posteriores. Si al final de la página sobran renglones, se anulan cruzando una línea en diagonal ("raya de cierre") antes de totalizar las sumas iguales del <em>VAN</em> y <em>VIENEN</em>.
              </p>
            </div>

            <div className="space-y-2 bg-paper p-3 rounded-lg border border-surface-border">
              <span className="font-bold text-ink flex items-center gap-1.5">
                <Building size={14} className="text-primary" />
                4. Plazos de Conservación Obligatoria
              </span>
              <p className="text-ink-light">
                • <strong>Código de Comercio (Art. 44):</strong> Los comerciantes deben conservar sus libros, correspondencia y comprobantes de respaldo durante <strong>10 años</strong>.<br />
                • <strong>Ley 822 (Art. 102 CTr):</strong> La DGI puede auditar y exigir soportes durante el plazo de prescripción fiscal de <strong>4 años</strong> (o 6 años si no se declaró).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   2. BALANZA DE COMPROBACIÓN DE 4 COLUMNAS
   ========================================================================= */
function BalanzaComprobacionModel() {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      <div className="border-b border-surface-border pb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2 py-0.5 rounded">
          Modelo Formal • 4 Columnas
        </span>
        <div className="text-center my-2 space-y-0.5">
          <h3 className="font-serif font-bold text-base sm:text-lg text-ink">
            DISTRIBUIDORA CENTRAL DE NICARAGUA, S.A.
          </h3>
          <p className="font-serif font-semibold text-xs sm:text-sm text-primary">
            BALANZA DE COMPROBACIÓN DE CUENTAS MAYORES
          </p>
          <p className="text-[11px] text-ink-muted">
            Al 31 de Diciembre de 2025 • (Cifras en Córdobas C$)
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-sans bg-surface rounded-lg border border-surface-border">
          <thead className="bg-[#1A365D] text-white font-serif">
            <tr>
              <th rowSpan={2} className="p-2 border-r border-slate-600 w-16 text-center">Código</th>
              <th rowSpan={2} className="p-2 border-r border-slate-600">Nombre de la Cuenta Mayor</th>
              <th colSpan={2} className="p-1.5 border-r border-slate-600 text-center border-b border-slate-600">MOVIMIENTOS</th>
              <th colSpan={2} className="p-1.5 text-center border-b border-slate-600">SALDOS FINALES</th>
            </tr>
            <tr>
              <th className="p-1.5 border-r border-slate-600 w-24 text-right">Debe (C$)</th>
              <th className="p-1.5 border-r border-slate-600 w-24 text-right">Haber (C$)</th>
              <th className="p-1.5 border-r border-slate-600 w-24 text-right">Deudor (C$)</th>
              <th className="p-1.5 w-24 text-right">Acreedor (C$)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border font-mono text-[11px]">
            <tr>
              <td className="p-1.5 text-center text-ink-muted">111</td>
              <td className="p-1.5 font-sans font-medium text-ink">Efectivo y Equivalentes de Efectivo</td>
              <td className="p-1.5 text-right">14,800,000.00</td>
              <td className="p-1.5 text-right">13,620,000.00</td>
              <td className="p-1.5 text-right font-bold text-forest">1,180,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">113</td>
              <td className="p-1.5 font-sans font-medium text-ink">Deudores Comerciales (Clientes)</td>
              <td className="p-1.5 text-right">5,400,000.00</td>
              <td className="p-1.5 text-right">4,600,000.00</td>
              <td className="p-1.5 text-right font-bold text-forest">800,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">115</td>
              <td className="p-1.5 font-sans font-medium text-ink">Inventarios de Mercaderías</td>
              <td className="p-1.5 text-right">8,200,000.00</td>
              <td className="p-1.5 text-right">6,700,000.00</td>
              <td className="p-1.5 text-right font-bold text-forest">1,500,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">123</td>
              <td className="p-1.5 font-sans font-medium text-ink">Propiedad, Planta y Equipo</td>
              <td className="p-1.5 text-right">3,500,000.00</td>
              <td className="p-1.5 text-right">200,000.00</td>
              <td className="p-1.5 text-right font-bold text-forest">3,300,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">129</td>
              <td className="p-1.5 font-sans font-medium text-ink">Depreciación Acumulada [CR]</td>
              <td className="p-1.5 text-right">50,000.00</td>
              <td className="p-1.5 text-right">650,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">600,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">211</td>
              <td className="p-1.5 font-sans font-medium text-ink">Acreedores Comerciales (Proveedores)</td>
              <td className="p-1.5 text-right">4,800,000.00</td>
              <td className="p-1.5 text-right">5,750,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">950,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">213</td>
              <td className="p-1.5 font-sans font-medium text-ink">Préstamos Bancarios de Corto Plazo</td>
              <td className="p-1.5 text-right">600,000.00</td>
              <td className="p-1.5 text-right">1,000,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">400,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">215</td>
              <td className="p-1.5 font-sans font-medium text-ink">Impuestos Fiscales por Pagar (DGI / ALMA)</td>
              <td className="p-1.5 text-right">720,000.00</td>
              <td className="p-1.5 text-right">850,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">130,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">311</td>
              <td className="p-1.5 font-sans font-medium text-ink">Capital Social Pagado</td>
              <td className="p-1.5 text-right">-</td>
              <td className="p-1.5 text-right">3,000,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">3,000,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">312</td>
              <td className="p-1.5 font-sans font-medium text-ink">Reserva Legal (10% Código Comercio)</td>
              <td className="p-1.5 text-right">-</td>
              <td className="p-1.5 text-right">250,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">250,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">411</td>
              <td className="p-1.5 font-sans font-medium text-ink">Ingresos por Ventas Netas</td>
              <td className="p-1.5 text-right">120,000.00</td>
              <td className="p-1.5 text-right">8,320,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
              <td className="p-1.5 text-right font-bold text-primary">8,200,000.00</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">511</td>
              <td className="p-1.5 font-sans font-medium text-ink">Costo de Ventas</td>
              <td className="p-1.5 text-right">5,200,000.00</td>
              <td className="p-1.5 text-right">-</td>
              <td className="p-1.5 text-right font-bold text-forest">5,200,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            <tr>
              <td className="p-1.5 text-center text-ink-muted">512</td>
              <td className="p-1.5 font-sans font-medium text-ink">Gastos de Operación (Venta y Admin.)</td>
              <td className="p-1.5 text-right">1,450,000.00</td>
              <td className="p-1.5 text-right">-</td>
              <td className="p-1.5 text-right font-bold text-forest">1,450,000.00</td>
              <td className="p-1.5 text-right text-ink-muted">-</td>
            </tr>
            {/* Sumas Iguales Cuadradas */}
            <tr className="bg-paper font-bold text-xs border-t-2 border-ink">
              <td colSpan={2} className="p-2 text-right font-serif uppercase">SUMAS TOTALES CUADRADAS:</td>
              <td className="p-2 text-right text-primary font-mono border-b-2 border-ink">44,740,000.00</td>
              <td className="p-2 text-right text-primary font-mono border-b-2 border-ink">44,740,000.00</td>
              <td className="p-2 text-right text-forest font-mono border-b-4 border-double border-ink">C$ 13,530,000.00</td>
              <td className="p-2 text-right text-forest font-mono border-b-4 border-double border-ink">C$ 13,530,000.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-ink-muted italic text-center">
        Certificación: Las sumas de movimientos y saldos concuerdan fielmente con los libros Diario y Mayor al cierre del ejercicio.
      </p>
    </div>
  );
}

/* =========================================================================
   3. ESTADO DE SITUACIÓN FINANCIERA (NIIF PYMES - SECCIÓN 4)
   ========================================================================= */
function EstadoSituacionModel() {
  const ecpv = calcularEstadoCostos(DATOS_COSTO_PRODUCCION);
  const resultados = calcularEstadoResultados(DATOS_ESTADO_RESULTADOS, ecpv.costoVentas);
  const balance = calcularBalanceGeneral(DATOS_BALANCE_GENERAL, resultados.utilidadNeta);
  const fmt = (val) => formatAccountingNumber(val);

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      <div className="border-b border-surface-border pb-3 text-center space-y-0.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          NIIF para PYMES • Sección 4
        </span>
        <h3 className="font-serif font-bold text-base sm:text-lg text-ink">
          DISTRIBUIDORA CENTRAL DE NICARAGUA, S.A.
        </h3>
        <p className="font-serif font-semibold text-xs sm:text-sm text-primary">
          ESTADO DE SITUACIÓN FINANCIERA
        </p>
        <p className="text-[11px] text-ink-muted">
          Al 31 de Diciembre de 2025 • (Cifras expresadas en Córdobas C$)
        </p>
      </div>

      {/* Indicador de Cuadre Contable Dinámico */}
      <div
        className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-semibold ${
          balance.estaCuadrado
            ? 'bg-forest-soft/30 border-forest/30 text-forest-dark'
            : 'bg-terracotta-soft/40 border-terracotta text-terracotta'
        }`}
      >
        <span className="flex items-center gap-1.5">
          {balance.estaCuadrado ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
          {balance.estaCuadrado
            ? 'Ecuación Patrimonial Verificada (Activo = Pasivo + Patrimonio)'
            : 'DESCUADRE EN BALANCE GENERAL'}
        </span>
        <span className="font-mono">
          Diferencia: C$ {fmt(balance.diferenciaCuadre)}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LADO IZQUIERDO: ACTIVOS */}
        <div className="bg-surface rounded-xl border border-surface-border overflow-hidden">
          <table className="eeff-table">
            <thead>
              <tr className="bg-[#1A365D] text-white font-serif text-xs">
                <th className="py-2 px-3 text-left">ACTIVO</th>
                <th className="py-2 px-3 text-right w-32">Total (C$)</th>
              </tr>
            </thead>
            <tbody>
              {/* Nivel 1 */}
              <tr className="eeff-nivel-1">
                <td colSpan={2} className="py-1.5 px-3">ACTIVO</td>
              </tr>

              {/* Nivel 2: Activo Corriente */}
              <tr className="eeff-nivel-2">
                <td colSpan={2} className="py-1.5 pr-3 eeff-nivel-2-label">Activo Corriente</td>
              </tr>
              {DATOS_BALANCE_GENERAL.activoCorriente.map((item, idx) => {
                const valor = item.esReguladora ? -Math.abs(item.monto) : item.monto;
                return (
                  <tr key={idx} className="hover:bg-paper/40">
                    <td className={`py-1.5 pr-3 eeff-nivel-3-label ${item.esReguladora ? 'italic text-ink-muted' : ''}`}>
                      {item.cuenta}
                    </td>
                    <td className={`py-1.5 px-3 eeff-monto ${item.esReguladora ? 'text-terracotta' : 'text-ink'}`}>
                      {fmt(valor)}
                    </td>
                  </tr>
                );
              })}
              <tr className="eeff-subtotal">
                <td className="py-2 pr-3 eeff-nivel-2-label">Total Activo Corriente</td>
                <td className="py-2 px-3 eeff-monto">{fmt(balance.totalActivoCorriente)}</td>
              </tr>

              {/* Nivel 2: Activo No Corriente */}
              <tr className="eeff-nivel-2">
                <td colSpan={2} className="pt-3 pb-1.5 pr-3 eeff-nivel-2-label">Activo No Corriente</td>
              </tr>
              {DATOS_BALANCE_GENERAL.activoNoCorriente.map((item, idx) => {
                const valor = item.esReguladora ? -Math.abs(item.monto) : item.monto;
                return (
                  <tr key={idx} className="hover:bg-paper/40">
                    <td className={`py-1.5 pr-3 eeff-nivel-3-label ${item.esReguladora ? 'italic text-ink-muted' : ''}`}>
                      {item.cuenta}
                    </td>
                    <td className={`py-1.5 px-3 eeff-monto ${item.esReguladora ? 'text-terracotta' : 'text-ink'}`}>
                      {fmt(valor)}
                    </td>
                  </tr>
                );
              })}
              <tr className="eeff-subtotal">
                <td className="py-2 pr-3 eeff-nivel-2-label">Total Activo No Corriente</td>
                <td className="py-2 px-3 eeff-monto">{fmt(balance.totalActivoNoCorriente)}</td>
              </tr>

              {/* TOTAL ACTIVO */}
              <tr className="eeff-total-final font-serif text-xs sm:text-sm">
                <td className="py-2.5 px-3">TOTAL ACTIVO</td>
                <td className="py-2.5 px-3 eeff-monto">C$ {fmt(balance.totalActivo)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* LADO DERECHO: PASIVOS Y PATRIMONIO */}
        <div className="bg-surface rounded-xl border border-surface-border overflow-hidden">
          <table className="eeff-table">
            <thead>
              <tr className="bg-[#1A365D] text-white font-serif text-xs">
                <th className="py-2 px-3 text-left">PASIVO Y PATRIMONIO</th>
                <th className="py-2 px-3 text-right w-32">Total (C$)</th>
              </tr>
            </thead>
            <tbody>
              {/* Nivel 1: PASIVO */}
              <tr className="eeff-nivel-1">
                <td colSpan={2} className="py-1.5 px-3">PASIVO</td>
              </tr>

              {/* Nivel 2: Pasivo Corriente */}
              <tr className="eeff-nivel-2">
                <td colSpan={2} className="py-1.5 pr-3 eeff-nivel-2-label">Pasivo Corriente</td>
              </tr>
              {DATOS_BALANCE_GENERAL.pasivoCorriente.map((item, idx) => (
                <tr key={idx} className="hover:bg-paper/40">
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">{item.cuenta}</td>
                  <td className="py-1.5 px-3 eeff-monto text-ink">{fmt(item.monto)}</td>
                </tr>
              ))}
              <tr className="eeff-subtotal">
                <td className="py-2 pr-3 eeff-nivel-2-label">Total Pasivo Corriente</td>
                <td className="py-2 px-3 eeff-monto">{fmt(balance.totalPasivoCorriente)}</td>
              </tr>

              {/* Nivel 2: Pasivo No Corriente */}
              <tr className="eeff-nivel-2">
                <td colSpan={2} className="pt-3 pb-1.5 pr-3 eeff-nivel-2-label">Pasivo No Corriente</td>
              </tr>
              {DATOS_BALANCE_GENERAL.pasivoNoCorriente.map((item, idx) => (
                <tr key={idx} className="hover:bg-paper/40">
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">{item.cuenta}</td>
                  <td className="py-1.5 px-3 eeff-monto text-ink">{fmt(item.monto)}</td>
                </tr>
              ))}
              <tr className="eeff-subtotal">
                <td className="py-2 pr-3 eeff-nivel-2-label">Total Pasivo No Corriente</td>
                <td className="py-2 px-3 eeff-monto">{fmt(balance.totalPasivoNoCorriente)}</td>
              </tr>

              {/* Nivel 1: PATRIMONIO */}
              <tr className="eeff-nivel-1">
                <td colSpan={2} className="py-1.5 px-3">PATRIMONIO</td>
              </tr>
              <tr className="eeff-nivel-2">
                <td colSpan={2} className="py-1.5 pr-3 eeff-nivel-2-label">Patrimonio de los Accionistas</td>
              </tr>
              {DATOS_BALANCE_GENERAL.patrimonioBase.map((item, idx) => (
                <tr key={idx} className="hover:bg-paper/40">
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">{item.cuenta}</td>
                  <td className="py-1.5 px-3 eeff-monto text-ink">{fmt(item.monto)}</td>
                </tr>
              ))}
              <tr className="hover:bg-paper/40 font-medium">
                <td className="py-1.5 pr-3 eeff-nivel-3-label text-forest font-semibold">
                  Utilidad Neta del Ejercicio 2025 (Integrada del E.R.)
                </td>
                <td className={`py-1.5 px-3 eeff-monto font-semibold ${balance.utilidadNeta < 0 ? 'text-terracotta' : 'text-forest'}`}>
                  {fmt(balance.utilidadNeta)}
                </td>
              </tr>
              <tr className="eeff-subtotal">
                <td className="py-2 pr-3 eeff-nivel-2-label">Total Patrimonio Neto</td>
                <td className="py-2 px-3 eeff-monto">{fmt(balance.totalPatrimonio)}</td>
              </tr>

              {/* TOTAL PASIVO + PATRIMONIO */}
              <tr className="eeff-total-final font-serif text-xs sm:text-sm">
                <td className="py-2.5 px-3">TOTAL PASIVO Y PATRIMONIO</td>
                <td className="py-2.5 px-3 eeff-monto">C$ {fmt(balance.totalPasivoPatrimonio)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bloque de Firmas Oficiales */}
      <div className="pt-6 border-t border-surface-border grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-xs">
        <div className="space-y-1">
          <div className="border-b border-ink/40 pb-6"></div>
          <p className="font-bold text-ink">Lic. Carlos Morales O.</p>
          <p className="text-ink-muted">Contador General (CPA # 1452)</p>
        </div>
        <div className="space-y-1">
          <div className="border-b border-ink/40 pb-6"></div>
          <p className="font-bold text-ink">Ing. Roberto Lacayo G.</p>
          <p className="text-ink-muted">Gerente General</p>
        </div>
        <div className="space-y-1">
          <div className="border-b border-ink/40 pb-6"></div>
          <p className="font-bold text-ink">Lic. Marlene Zapata S.</p>
          <p className="text-ink-muted">Auditora Externa Independiente</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. ESTADO DE RESULTADOS INTEGRAL (NIIF 18 / COLUMNA PARCIAL + TOTAL)
   ========================================================================= */
function EstadoResultadosModel() {
  const [clasificacion, setClasificacion] = useState('funcion'); // 'naturaleza' | 'funcion'
  const ecpv = calcularEstadoCostos(DATOS_COSTO_PRODUCCION);
  const er = calcularEstadoResultados(DATOS_ESTADO_RESULTADOS, ecpv.costoVentas);
  const fmt = (val) => formatAccountingNumber(val);

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      {/* Header con Badge NIIF 18 y selector interactivo de vista */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
            NIIF 18 (Vigencia 2027) • Reemplaza a NIC 1
          </span>
          <h3 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
            DISTRIBUIDORA CENTRAL DE NICARAGUA, S.A.
          </h3>
          <p className="font-serif font-semibold text-xs sm:text-sm text-primary">
            ESTADO DE RESULTADOS (ESTRUCTURA DE 5 CATEGORÍAS)
          </p>
          <p className="text-[11px] text-ink-muted">
            Del 01 de Enero al 31 de Diciembre de 2025 • (Cifras en Córdobas C$)
          </p>
        </div>

        {/* Selector de pestañas: Naturaleza vs Función */}
        <div className="flex bg-surface-muted p-1 rounded-xl border border-surface-border self-start sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setClasificacion('naturaleza')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              clasificacion === 'naturaleza'
                ? 'bg-primary text-white shadow-xs font-bold'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            1. Por Naturaleza
          </button>
          <button
            onClick={() => setClasificacion('funcion')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              clasificacion === 'funcion'
                ? 'bg-primary text-white shadow-xs font-bold'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            2. Por Función
          </button>
        </div>
      </div>

      {/* Banner explicativo del método seleccionado */}
      <div className="bg-primary-soft/40 border-l-4 border-primary p-3 rounded-r-xl text-xs text-ink space-y-1">
        <div className="font-bold flex flex-wrap items-center justify-between gap-1">
          <span>
            {clasificacion === 'naturaleza'
              ? '📋 Vista 1: Clasificación de Gastos de Operación por Naturaleza (NIIF 18)'
              : '🏢 Vista 2: Clasificación de Gastos de Operación por Función (NIIF 18)'}
          </span>
          <span className="text-[10px] text-primary font-mono uppercase bg-surface px-1.5 py-0.5 rounded border border-primary/20">
            3 Columnas • Concepto | Parcial | Total
          </span>
        </div>
        <p className="text-ink-muted">
          {clasificacion === 'naturaleza'
            ? 'Los gastos de operación se presentan agrupados según su origen intrínseco (materiales, nómina e INSS/INATEC, depreciación, servicios) sin redistribuirlos entre departamentos.'
            : 'Los gastos de operación se asignan a funciones operativas. El Costo de Ventas se desglosa en la columna Parcial (Costo de Producción y Ventas + Variaciones en Costos) para conciliar exactamente con el Estado de Costos.'}
        </p>
      </div>

      {/* Tabla del Estado de Resultados con 3 Columnas: Concepto / Cuenta | Parcial | Total */}
      <div className="max-w-3xl mx-auto overflow-x-auto bg-surface rounded-xl border border-surface-border">
        <table className="eeff-table">
          <thead>
            <tr className="bg-[#1A365D] text-white font-serif text-xs">
              <th className="py-2.5 px-3 text-left">Concepto / Cuenta</th>
              <th className="py-2.5 px-3 text-right w-28 sm:w-32">Parcial (C$)</th>
              <th className="py-2.5 px-3 text-right w-28 sm:w-36">Total (C$)</th>
            </tr>
          </thead>
          <tbody>
            {/* 1. CATEGORÍA DE OPERACIÓN */}
            <tr className="eeff-nivel-1">
              <td colSpan={3} className="py-1.5 px-3">
                1. INGRESOS Y CATEGORÍA DE OPERACIÓN
              </td>
            </tr>

            <tr className="eeff-nivel-2">
              <td colSpan={3} className="py-1.5 pr-3 eeff-nivel-2-label">Ingresos por Actividades Ordinarias</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">Ventas Brutas</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_ESTADO_RESULTADOS.ventasBrutas)}</td>
              <td className="py-1.5 px-3 eeff-monto text-ink-muted"></td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label italic text-ink-muted">
                Menos: Rebajas y Descuentos Comerciales sobre Ventas
              </td>
              <td className="py-1.5 px-3 eeff-monto text-terracotta">
                {fmt(-DATOS_ESTADO_RESULTADOS.rebajasDescuentosVentas)}
              </td>
              <td className="py-1.5 px-3 eeff-monto"></td>
            </tr>
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">VENTAS NETAS</td>
              <td className="py-2 px-3 eeff-monto"></td>
              <td className="py-2 px-3 eeff-monto text-primary">{fmt(er.ventasNetas)}</td>
            </tr>

            {clasificacion === 'naturaleza' ? (
              <>
                <tr className="eeff-nivel-2">
                  <td colSpan={3} className="pt-2 pb-1 pr-3 eeff-nivel-2-label">
                    Gastos Operativos por Naturaleza
                  </td>
                </tr>
                {DATOS_ESTADO_RESULTADOS.gastosNaturaleza.map((g, i) => (
                  <tr key={i} className="hover:bg-paper/40">
                    <td className="py-1.5 pr-3 eeff-nivel-3-label">{g.cuenta}</td>
                    <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-g.monto)}</td>
                    <td className="py-1.5 px-3 eeff-monto"></td>
                  </tr>
                ))}
                <tr className="eeff-subtotal">
                  <td className="py-2 pr-3 eeff-nivel-2-label">Total Gastos de la Categoría de Operación</td>
                  <td className="py-2 px-3 eeff-monto"></td>
                  <td className="py-2 px-3 eeff-monto text-terracotta">{fmt(-er.totalGastosNaturaleza)}</td>
                </tr>
              </>
            ) : (
              <>
                {/* COSTO DE VENTAS DESGLOSADO EN COLUMNA PARCIAL */}
                <tr className="eeff-nivel-1">
                  <td colSpan={3} className="py-1.5 px-3">COSTOS</td>
                </tr>
                <tr className="eeff-nivel-2">
                  <td colSpan={3} className="py-1.5 pr-3 eeff-nivel-2-label">Costo de Ventas</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">
                    Costo de Producción y Ventas (según Estado de Costos)
                  </td>
                  <td className="py-1.5 px-3 eeff-monto">{fmt(er.costoProduccionVentas)}</td>
                  <td className="py-1.5 px-3 eeff-monto"></td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">
                    (+/-) Variaciones en Costos y Ajuste de Inventarios (según Nota)
                  </td>
                  <td className="py-1.5 px-3 eeff-monto">{fmt(er.variacionesCostos)}</td>
                  <td className="py-1.5 px-3 eeff-monto"></td>
                </tr>
                <tr className="eeff-subtotal">
                  <td className="py-2 pr-3 eeff-nivel-2-label">Total Costo de Ventas</td>
                  <td className="py-2 px-3 eeff-monto"></td>
                  <td className="py-2 px-3 eeff-monto text-terracotta">{fmt(-er.totalCostoVentas)}</td>
                </tr>

                {/* UTILIDAD BRUTA */}
                <tr className="eeff-subtotal bg-forest-soft/20">
                  <td className="py-2 px-3 font-serif text-forest-dark">UTILIDAD BRUTA EN VENTAS</td>
                  <td className="py-2 px-3 eeff-monto"></td>
                  <td className="py-2 px-3 eeff-monto text-forest-dark">{fmt(er.utilidadBruta)}</td>
                </tr>

                {/* GASTOS OPERATIVOS POR FUNCIÓN */}
                <tr className="eeff-nivel-2">
                  <td colSpan={3} className="pt-2 pb-1 pr-3 eeff-nivel-2-label">Gastos Operativos</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">Gastos de Comercialización, Distribución y Ventas</td>
                  <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-DATOS_ESTADO_RESULTADOS.gastosVenta)}</td>
                  <td className="py-1.5 px-3 eeff-monto"></td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 eeff-nivel-3-label">Gastos Generales y de Administración</td>
                  <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-DATOS_ESTADO_RESULTADOS.gastosAdmin)}</td>
                  <td className="py-1.5 px-3 eeff-monto"></td>
                </tr>
                <tr className="eeff-subtotal">
                  <td className="py-2 pr-3 eeff-nivel-2-label">Total Gastos de Operación</td>
                  <td className="py-2 px-3 eeff-monto"></td>
                  <td className="py-2 px-3 eeff-monto text-terracotta">{fmt(-er.totalGastosFuncion)}</td>
                </tr>
              </>
            )}

            {/* SUBTOTAL OBLIGATORIO 1 NIIF 18 */}
            <tr className="eeff-subtotal bg-[#1A365D] text-white">
              <td className="py-2.5 px-3 font-serif uppercase tracking-wide text-xs text-white">
                RESULTADO DE OPERACIÓN (SUBTOTAL 1 NIIF 18)
              </td>
              <td className="py-2.5 px-3 eeff-monto"></td>
              <td className="py-2.5 px-3 eeff-monto text-amber-300">
                {fmt(clasificacion === 'naturaleza' ? er.resultadoOperacionNaturaleza : er.resultadoOperacionFuncion)}
              </td>
            </tr>

            {/* 2. CATEGORÍA DE INVERSIÓN */}
            <tr className="eeff-nivel-1">
              <td colSpan={3} className="py-1.5 px-3">2. CATEGORÍA DE INVERSIÓN</td>
            </tr>
            {DATOS_ESTADO_RESULTADOS.ingresosInversion.map((inv, idx) => (
              <tr key={idx} className="hover:bg-paper/40">
                <td className="py-1.5 pr-3 eeff-nivel-3-label">{inv.cuenta}</td>
                <td className="py-1.5 px-3 eeff-monto">{fmt(inv.monto)}</td>
                <td className="py-1.5 px-3 eeff-monto"></td>
              </tr>
            ))}
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">Total Ingresos de Inversión</td>
              <td className="py-2 px-3 eeff-monto"></td>
              <td className="py-2 px-3 eeff-monto">{fmt(er.totalInversion)}</td>
            </tr>

            <tr className="eeff-subtotal bg-amber-500/10">
              <td className="py-2 px-3 font-serif uppercase text-[11px]">
                RESULTADO ANTES DE FINANCIACIÓN E IMPUESTOS (SUBTOTAL 2 NIIF 18)
              </td>
              <td className="py-2 px-3 eeff-monto"></td>
              <td className="py-2 px-3 eeff-monto">{fmt(er.resultadoAntesFinanciacion)}</td>
            </tr>

            {/* 3. CATEGORÍA DE FINANCIACIÓN */}
            <tr className="eeff-nivel-1">
              <td colSpan={3} className="py-1.5 px-3">3. CATEGORÍA DE FINANCIACIÓN</td>
            </tr>
            {DATOS_ESTADO_RESULTADOS.costosFinanciacion.map((fin, idx) => (
              <tr key={idx} className="hover:bg-paper/40">
                <td className="py-1.5 pr-3 eeff-nivel-3-label">{fin.cuenta}</td>
                <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(fin.monto)}</td>
                <td className="py-1.5 px-3 eeff-monto"></td>
              </tr>
            ))}
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">Resultado Integral de Financiamiento Neto</td>
              <td className="py-2 px-3 eeff-monto"></td>
              <td className="py-2 px-3 eeff-monto text-terracotta">{fmt(er.totalFinanciacion)}</td>
            </tr>

            <tr className="eeff-subtotal">
              <td className="py-2 px-3 font-serif">UTILIDAD ANTES DE IMPUESTOS A LAS GANANCIAS</td>
              <td className="py-2 px-3 eeff-monto"></td>
              <td className="py-2 px-3 eeff-monto">{fmt(er.utilidadAntesImpuestos)}</td>
            </tr>

            {/* 4. IMPUESTOS A LAS GANANCIAS */}
            <tr className="eeff-nivel-1">
              <td colSpan={3} className="py-1.5 px-3">4. IMPUESTOS A LAS GANANCIAS (LEY 822)</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label text-terracotta">
                Impuesto sobre la Renta Corriente (30% sobre Renta Imponible)
              </td>
              <td className="py-1.5 px-3 eeff-monto"></td>
              <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-er.irCorriente)}</td>
            </tr>

            {/* UTILIDAD NETA FINAL CON DOBLE LÍNEA CONTABLE */}
            <tr className="eeff-total-final font-serif text-xs sm:text-sm">
              <td className="py-2.5 px-3">UTILIDAD NETA DEL EJERCICIO</td>
              <td className="py-2.5 px-3 eeff-monto"></td>
              <td className="py-2.5 px-3 eeff-monto text-forest">C$ {fmt(er.utilidadNeta)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* NOTA REVELATORIA OBLIGATORIA POR NATURALEZA (SI SE ELIGE VISTA POR FUNCIÓN) */}
      {clasificacion === 'funcion' && (
        <div className="space-y-2 bg-surface p-4 rounded-xl border border-primary/30">
          <div className="flex items-center gap-2 text-primary font-serif font-bold text-xs">
            <CheckCircle size={15} />
            <span>Nota Revelatoria Obligatoria NIIF 18 (§78): Desglose por Naturaleza de Gastos Operativos</span>
          </div>
          <p className="text-[11px] text-ink-muted">
            La NIIF 18 establece que cuando una entidad presenta sus gastos por función en la carátula, debe revelar en una <strong>nota única</strong> la cuantía de depreciaciones, amortizaciones y beneficios a empleados incorporada en cada función:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] font-mono text-ink bg-paper rounded-lg border border-surface-border">
              <thead className="bg-[#1A365D] text-white text-[10px] font-serif">
                <tr>
                  <th className="p-1.5 text-left border-r border-slate-600">Naturaleza del Gasto</th>
                  <th className="p-1.5 text-right border-r border-slate-600">Costo Ventas</th>
                  <th className="p-1.5 text-right border-r border-slate-600">Gastos Venta</th>
                  <th className="p-1.5 text-right border-r border-slate-600">Gastos Admin</th>
                  <th className="p-1.5 text-right">Total (C$)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                <tr>
                  <td className="p-1.5 text-left font-sans">Consumo de Inventarios y Materiales</td>
                  <td className="p-1.5 text-right">4,190,000.00</td>
                  <td className="p-1.5 text-right text-ink-muted">-</td>
                  <td className="p-1.5 text-right text-ink-muted">-</td>
                  <td className="p-1.5 text-right font-bold">4,190,000.00</td>
                </tr>
                <tr>
                  <td className="p-1.5 text-left font-sans">Beneficios a Empleados (INSS/INATEC)</td>
                  <td className="p-1.5 text-right">700,000.00</td>
                  <td className="p-1.5 text-right">540,000.00</td>
                  <td className="p-1.5 text-right">400,000.00</td>
                  <td className="p-1.5 text-right font-bold">1,640,000.00</td>
                </tr>
                <tr>
                  <td className="p-1.5 text-left font-sans">Depreciación y Amortización</td>
                  <td className="p-1.5 text-right">310,000.00</td>
                  <td className="p-1.5 text-right">60,000.00</td>
                  <td className="p-1.5 text-right">120,000.00</td>
                  <td className="p-1.5 text-right font-bold">490,000.00</td>
                </tr>
                <tr>
                  <td className="p-1.5 text-left font-sans">Servicios Básicos y Alquileres</td>
                  <td className="p-1.5 text-right text-ink-muted">-</td>
                  <td className="p-1.5 text-right">220,000.00</td>
                  <td className="p-1.5 text-right">110,000.00</td>
                  <td className="p-1.5 text-right font-bold">330,000.00</td>
                </tr>
                <tr className="bg-surface-muted font-bold">
                  <td className="p-1.5 text-left font-serif">TOTALES POR FUNCIÓN (C$):</td>
                  <td className="p-1.5 text-right text-primary">5,200,000.00</td>
                  <td className="p-1.5 text-right text-primary">820,000.00</td>
                  <td className="p-1.5 text-right text-primary">630,000.00</td>
                  <td className="p-1.5 text-right text-forest border-b-2 border-forest">6,650,000.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Notas técnicas: MPM (EBITDA) y Conciliación Fiscal DGI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-ink-muted">
        <div className="bg-surface p-2.5 rounded-xl border border-surface-border space-y-1">
          <strong className="text-ink block font-serif">📊 Medidas de Desempeño de la Gerencia (MPM):</strong>
          <p>
            Bajo NIIF 18, si la gerencia divulga <strong>EBITDA</strong> (C$ 2,040,000.00 = Resultado Operativo C$ 1,550,000 + Depreciación C$ 490,000), debe conciliarlo formalmente en notas con el <em>Resultado de Operación</em> oficial.
          </p>
        </div>
        <div className="bg-surface p-2.5 rounded-xl border border-surface-border space-y-1">
          <strong className="text-ink block font-serif">🏛️ Impacto Fiscal DGI (Ley 822):</strong>
          <p>
            El 30% del IR (C$ 412,500.00) supera ampliamente el Pago Mínimo Definitivo (PMD 1% = C$ 82,000.00), liquidándose sobre utilidades netas según el Art. 52 de la LCT.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. FLUJO DE EFECTIVO DUAL (MÉTODO DIRECTO VS. INDIRECTO)
   ========================================================================= */
function FlujoEfectivoDualModel() {
  const [metodo, setMetodo] = useState('directo');

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
            NIIF para PYMES • Sección 7
          </span>
          <h4 className="font-serif font-bold text-base sm:text-lg text-ink mt-1">
            Estado de Flujos de Efectivo: Modelo Comparativo Dual
          </h4>
          <p className="text-xs text-ink-light">
            Resolución del mismo periodo por Método Directo e Indirecto, cuadrando al mismo saldo de caja
          </p>
        </div>

        <div className="flex bg-surface p-1 rounded-xl border border-surface-border text-xs">
          <button
            onClick={() => setMetodo('directo')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              metodo === 'directo' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Método Directo
          </button>
          <button
            onClick={() => setMetodo('indirecto')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              metodo === 'indirecto' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Método Indirecto
          </button>
        </div>
      </div>

      <div className="max-w-xl mx-auto overflow-x-auto text-xs font-sans">
        {metodo === 'directo' ? (
          <table className="w-full">
            <tbody className="divide-y divide-surface-border">
              <tr>
                <td colSpan={2} className="font-serif font-bold text-primary py-2 text-sm">
                  1. Actividades de Operación (Cobros y Pagos Brutos en Efectivo)
                </td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Cobros en efectivo a Clientes por ventas</td>
                <td className="py-1.5 text-right font-mono font-semibold text-forest">C$ 7,950,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Pagos en efectivo a Proveedores por mercaderías</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(4,650,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Pagos a Empleados (Sueldos y Prestaciones de Ley)</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(1,320,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Pagos de Impuestos Fiscales a la DGI y Alcaldía</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(580,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Pago de Intereses Bancarios</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(165,000.00)</td>
              </tr>
              <tr className="bg-forest-soft/30 font-bold">
                <td className="py-2">Flujo Neto de Efectivo de Actividades de Operación:</td>
                <td className="py-2 text-right font-mono text-forest">C$ 1,235,000.00</td>
              </tr>

              <tr>
                <td colSpan={2} className="font-serif font-bold text-primary pt-4 pb-2 text-sm">
                  2. Actividades de Inversión
                </td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Adquisición de Maquinaria y Equipo de Transporte</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(650,000.00)</td>
              </tr>
              <tr className="bg-surface-muted font-bold">
                <td className="py-2">Flujo Neto de Actividades de Inversión:</td>
                <td className="py-2 text-right font-mono text-terracotta">C$ (650,000.00)</td>
              </tr>

              <tr>
                <td colSpan={2} className="font-serif font-bold text-primary pt-4 pb-2 text-sm">
                  3. Actividades de Financiamiento
                </td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Desembolso de Préstamo Bancario a Largo Plazo</td>
                <td className="py-1.5 text-right font-mono text-forest">500,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Amortización de Principal de Préstamos Bancarios</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(400,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">Pago de Dividendos en efectivo a Accionistas</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(355,000.00)</td>
              </tr>
              <tr className="bg-surface-muted font-bold">
                <td className="py-2">Flujo Neto de Actividades de Financiamiento:</td>
                <td className="py-2 text-right font-mono text-terracotta">C$ (255,000.00)</td>
              </tr>

              {/* Conciliación Final */}
              <tr className="bg-primary-soft font-bold text-primary text-xs">
                <td className="py-2">AUMENTO NETO DE EFECTIVO Y EQUIVALENTES:</td>
                <td className="py-2 text-right font-mono">C$ 330,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5">Más: Efectivo y Equivalentes al Inicio del Año (01/01/25):</td>
                <td className="py-1.5 text-right font-mono font-semibold">850,000.00</td>
              </tr>
              <tr className="bg-paper font-bold text-forest text-sm">
                <td className="py-2.5 font-serif uppercase">EFECTIVO AL CIERRE DEL EJERCICIO (31/12/25):</td>
                <td className="py-2.5 text-right font-mono border-b-4 border-double border-forest">
                  C$ 1,180,000.00
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <table className="w-full">
            <tbody className="divide-y divide-surface-border">
              <tr>
                <td colSpan={2} className="font-serif font-bold text-primary py-2 text-sm">
                  1. Actividades de Operación (Partiendo de la Utilidad Neta)
                </td>
              </tr>
              <tr className="font-bold text-ink">
                <td className="py-1.5">Utilidad Neta del Ejercicio:</td>
                <td className="py-1.5 text-right font-mono text-forest">C$ 962,500.00</td>
              </tr>
              <tr>
                <td colSpan={2} className="pt-2 font-semibold text-ink-muted">
                  Ajustes por partidas virtuales que no afectaron el efectivo:
                </td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(+) Gasto por Depreciación del Ejercicio</td>
                <td className="py-1.5 text-right font-mono">180,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(+) Gasto por Deterioro de Clientes</td>
                <td className="py-1.5 text-right font-mono">16,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(-) Beneficio por Impuesto Diferido</td>
                <td className="py-1.5 text-right font-mono">(12,000.00)</td>
              </tr>

              <tr>
                <td colSpan={2} className="pt-2 font-semibold text-ink-muted">
                  Cambios en Activos y Pasivos Operativos (Capital de Trabajo):
                </td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(-) Incremento en Cuentas por Cobrar a Clientes</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(250,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(-) Incremento en Inventarios de Mercaderías</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(120,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(+) Incremento en Proveedores Nacionales</td>
                <td className="py-1.5 text-right font-mono text-forest">410,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5 pl-4">(+) Incremento en Impuestos e INSS por Pagar</td>
                <td className="py-1.5 text-right font-mono text-forest">48,500.00</td>
              </tr>
              <tr className="bg-forest-soft/30 font-bold">
                <td className="py-2">Flujo Neto de Actividades de Operación (Idéntico):</td>
                <td className="py-2 text-right font-mono text-forest">C$ 1,235,000.00</td>
              </tr>

              {/* Inversión y Financiamiento */}
              <tr>
                <td className="py-1.5">Flujo Neto de Actividades de Inversión (Ver detalle)</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(650,000.00)</td>
              </tr>
              <tr>
                <td className="py-1.5">Flujo Neto de Actividades de Financiamiento (Ver detalle)</td>
                <td className="py-1.5 text-right font-mono text-terracotta">(255,000.00)</td>
              </tr>

              {/* Conciliación Final */}
              <tr className="bg-primary-soft font-bold text-primary text-xs">
                <td className="py-2">AUMENTO NETO DE EFECTIVO Y EQUIVALENTES:</td>
                <td className="py-2 text-right font-mono">C$ 330,000.00</td>
              </tr>
              <tr>
                <td className="py-1.5">Más: Efectivo y Equivalentes al Inicio del Año (01/01/25):</td>
                <td className="py-1.5 text-right font-mono font-semibold">850,000.00</td>
              </tr>
              <tr className="bg-paper font-bold text-forest text-sm">
                <td className="py-2.5 font-serif uppercase">EFECTIVO AL CIERRE DEL EJERCICIO (31/12/25):</td>
                <td className="py-2.5 text-right font-mono border-b-4 border-double border-forest">
                  C$ 1,180,000.00
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>

      <div className="text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Conclusión Técnica NIIF:</strong> Ambos métodos conducen obligatoriamente a la misma variación de C$ 330,000.00 y al mismo saldo de cierre en bancos de C$ 1,180,000.00. El método directo muestra de dónde entró y a dónde salió físicamente el dinero; el indirecto explica por qué la utilidad contable (C$ 962.5k) difiere de la generación de caja operativa (C$ 1,235k).
      </div>
    </div>
  );
}

/* =========================================================================
   6. ESTADO DE CAMBIOS EN EL PATRIMONIO (NIIF PYMES - SECCIÓN 6)
   ========================================================================= */
function CambiosPatrimonioModel() {
  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      <div className="border-b border-surface-border pb-3 text-center space-y-0.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
          NIIF para PYMES • Sección 6 (Matricial)
        </span>
        <h3 className="font-serif font-bold text-base sm:text-lg text-ink">
          DISTRIBUIDORA CENTRAL DE NICARAGUA, S.A.
        </h3>
        <p className="font-serif font-semibold text-xs sm:text-sm text-primary">
          ESTADO DE CAMBIOS EN EL PATRIMONIO
        </p>
        <p className="text-[11px] text-ink-muted">
          Por el año terminado el 31 de Diciembre de 2025 • (Cifras en Córdobas C$)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-sans bg-surface rounded-lg border border-surface-border">
          <thead className="bg-[#1A365D] text-white font-serif">
            <tr>
              <th className="p-2 border-r border-slate-600">Concepto / Movimientos del Patrimonio</th>
              <th className="p-2 border-r border-slate-600 w-28 text-right">Capital Social</th>
              <th className="p-2 border-r border-slate-600 w-28 text-right">Reserva Legal</th>
              <th className="p-2 border-r border-slate-600 w-32 text-right">Utilidades Acum.</th>
              <th className="p-2 w-32 text-right">Total Patrimonio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border font-mono text-[11px]">
            <tr className="bg-surface font-semibold text-ink">
              <td className="p-2 font-sans">Saldo al 01 de Enero de 2025</td>
              <td className="p-2 text-right">2,500,000.00</td>
              <td className="p-2 text-right">153,740.00</td>
              <td className="p-2 text-right">495,000.00</td>
              <td className="p-2 text-right font-bold text-forest">3,148,740.00</td>
            </tr>
            <tr>
              <td className="p-2 font-sans text-ink">Aporte de Capital por nuevos socios en efectivo</td>
              <td className="p-2 text-right text-forest">+ 500,000.00</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-forest">+ 500,000.00</td>
            </tr>
            <tr>
              <td className="p-2 font-sans text-ink">Distribución de Dividendos en efectivo decretados</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-terracotta">(355,000.00)</td>
              <td className="p-2 text-right text-terracotta">(355,000.00)</td>
            </tr>
            <tr>
              <td className="p-2 font-sans text-ink">Utilidad Neta del Ejercicio 2025</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-forest">+ 962,500.00</td>
              <td className="p-2 text-right text-forest">+ 962,500.00</td>
            </tr>
            <tr>
              <td className="p-2 font-sans text-ink">Traspaso a Reserva Legal (10% según Art. 247 CC)</td>
              <td className="p-2 text-right text-ink-muted">-</td>
              <td className="p-2 text-right text-primary">+ 96,250.00</td>
              <td className="p-2 text-right text-terracotta">(96,250.00)</td>
              <td className="p-2 text-right text-ink-muted font-bold">0.00</td>
            </tr>
            {/* Saldo Final Cuadrado */}
            <tr className="bg-paper font-bold text-xs border-t-2 border-ink">
              <td className="p-2.5 font-serif uppercase">SALDO FINAL AL 31/12/2025:</td>
              <td className="p-2.5 text-right font-mono border-b-4 border-double border-ink">C$ 3,000,000.00</td>
              <td className="p-2.5 text-right font-mono border-b-4 border-double border-ink">C$ 249,990.00</td>
              <td className="p-2.5 text-right font-mono border-b-4 border-double border-ink">C$ 1,006,250.00</td>
              <td className="p-2.5 text-right font-mono border-b-4 border-double border-ink text-forest">C$ 4,256,240.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Nota Legal Mercantil:</strong> La reserva legal no se extrae en efectivo del banco; es una restricción contable dentro del patrimonio que impide a los accionistas retirar ese dinero como dividendos, fortaleciendo el patrimonio frente a eventuales pérdidas futuras.
      </div>
    </div>
  );
}

/* =========================================================================
   7. ESTADO DE COSTO DE PRODUCCIÓN Y VENTAS
   ========================================================================= */
function CostoProduccionModel() {
  const ecpv = calcularEstadoCostos(DATOS_COSTO_PRODUCCION);
  const fmt = (val) => formatAccountingNumber(val);

  return (
    <div className="my-6 rounded-2xl border border-surface-border bg-paper p-4 sm:p-6 shadow-book space-y-4">
      <div className="border-b border-surface-border pb-3 text-center space-y-0.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-soft text-forest-dark px-2 py-0.5 rounded">
          Industria de Transformación • Contabilidad Fabril
        </span>
        <h3 className="font-serif font-bold text-base sm:text-lg text-ink">
          INDUSTRIAS METÁLICAS DE NICARAGUA, S.A.
        </h3>
        <p className="font-serif font-semibold text-xs sm:text-sm text-primary">
          ESTADO DE COSTO DE PRODUCCIÓN Y COSTO DE VENTAS
        </p>
        <p className="text-[11px] text-ink-muted">
          Del 01 de Enero al 31 de Diciembre de 2025 • (Cifras en Córdobas C$)
        </p>
      </div>

      <div className="max-w-2xl mx-auto overflow-x-auto bg-surface rounded-xl border border-surface-border">
        <table className="eeff-table">
          <thead>
            <tr className="bg-[#1A365D] text-white font-serif text-xs">
              <th className="py-2.5 px-3 text-left">Concepto / Elemento del Costo</th>
              <th className="py-2.5 px-3 text-right w-32">Total (C$)</th>
            </tr>
          </thead>
          <tbody>
            {/* 1. Materia Prima */}
            <tr className="eeff-nivel-1">
              <td colSpan={2} className="py-1.5 px-3">1. MATERIA PRIMA DIRECTA UTILIZADA</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">Inventario Inicial de Materia Prima (01/01/25)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.mpInicial)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">(+) Compras Netas de Materia Prima (Facturas + Fletes)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.comprasNetasMP)}</td>
            </tr>
            <tr className="eeff-subtotal">
              <td className="py-1.5 pr-3 eeff-nivel-2-label">(=) Materia Prima Disponible para Producción</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(ecpv.mpDisponible)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label italic text-ink-muted">
                (-) Menos: Inventario Final de Materia Prima (31/12/25)
              </td>
              <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-DATOS_COSTO_PRODUCCION.mpFinal)}</td>
            </tr>
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">Total Materia Prima Directa Utilizada</td>
              <td className="py-2 px-3 eeff-monto text-primary">{fmt(ecpv.mpUtilizada)}</td>
            </tr>

            {/* 2. Mano de Obra Directa */}
            <tr className="eeff-nivel-1">
              <td colSpan={2} className="py-1.5 px-3">2. MANO DE OBRA DIRECTA (MOD)</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">Salarios devengados por operarios de fábrica</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.salariosMOD)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">(+) Cargas Patronales de Ley (INSS 21.5% + INATEC 2%)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.cargasPatronalesMOD)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">(+) Prestaciones Sociales Acumuladas (Aguinaldo y Vacaciones)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.prestacionesMOD)}</td>
            </tr>
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">Total Mano de Obra Directa Incurrida</td>
              <td className="py-2 px-3 eeff-monto text-primary">{fmt(ecpv.totalMOD)}</td>
            </tr>

            {/* 3. Costos Indirectos de Fabricación */}
            <tr className="eeff-nivel-1">
              <td colSpan={2} className="py-1.5 px-3">3. COSTOS INDIRECTOS DE FABRICACIÓN (CIF)</td>
            </tr>
            {DATOS_COSTO_PRODUCCION.cifItems.map((item, idx) => (
              <tr key={idx}>
                <td className="py-1.5 pr-3 eeff-nivel-3-label">{item.cuenta}</td>
                <td className="py-1.5 px-3 eeff-monto">{fmt(item.monto)}</td>
              </tr>
            ))}
            <tr className="eeff-subtotal">
              <td className="py-2 pr-3 eeff-nivel-2-label">Total Costos Indirectos de Fabricación</td>
              <td className="py-2 px-3 eeff-monto text-primary">{fmt(ecpv.totalCIF)}</td>
            </tr>

            {/* Costo Incurrido */}
            <tr className="eeff-subtotal bg-primary text-white">
              <td className="py-2 px-3 font-serif text-white">(=) COSTO DE PRODUCCIÓN INCURRIDO (1 + 2 + 3)</td>
              <td className="py-2 px-3 eeff-monto text-white">{fmt(ecpv.costoProduccionIncurrido)}</td>
            </tr>

            {/* Ajuste de Producción en Proceso */}
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">(+) Inventario Inicial de Producción en Proceso (01/01/25)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.peInicial)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label italic text-ink-muted">
                (-) Inventario Final de Producción en Proceso (31/12/25)
              </td>
              <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-DATOS_COSTO_PRODUCCION.peFinal)}</td>
            </tr>
            <tr className="eeff-subtotal bg-forest-soft/30">
              <td className="py-2 pr-3 eeff-nivel-2-label text-forest-dark">(=) COSTO DE ARTÍCULOS PRODUCIDOS (TERMINADOS)</td>
              <td className="py-2 px-3 eeff-monto text-forest-dark">{fmt(ecpv.costoArticulosProducidos)}</td>
            </tr>

            {/* Ajuste de Productos Terminados */}
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label">(+) Inventario Inicial de Productos Terminados (01/01/25)</td>
              <td className="py-1.5 px-3 eeff-monto">{fmt(DATOS_COSTO_PRODUCCION.ptInicial)}</td>
            </tr>
            <tr>
              <td className="py-1.5 pr-3 eeff-nivel-3-label italic text-ink-muted">
                (-) Inventario Final de Productos Terminados (31/12/25)
              </td>
              <td className="py-1.5 px-3 eeff-monto text-terracotta">{fmt(-DATOS_COSTO_PRODUCCION.ptFinal)}</td>
            </tr>

            {/* COSTO DE VENTAS FINAL CON DOBLE LÍNEA CONTABLE */}
            <tr className="eeff-total-final font-serif text-xs sm:text-sm">
              <td className="py-2.5 px-3">(=) COSTO DE PRODUCCIÓN Y VENTAS (AL ESTADO DE RESULTADOS)</td>
              <td className="py-2.5 px-3 eeff-monto text-forest">C$ {fmt(ecpv.costoVentas)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-[11px] text-ink-muted bg-surface p-2.5 rounded-xl border border-surface-border">
        <strong>Vínculo con Estados Financieros:</strong> Esta cifra final de <strong>C$ {fmt(ecpv.costoVentas)}</strong> se traslada directamente a la columna <em>Parcial</em> del rubro "Costo de Ventas" en el Estado de Resultados Integral para sumarse con las variaciones en costos y obtener el Total Costo de Ventas.
      </div>
    </div>
  );
}
