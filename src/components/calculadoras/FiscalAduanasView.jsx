// src/components/calculadoras/FiscalAduanasView.jsx
// Módulo Fiscal y Aduanas (DGI/DGA): IVA 15%, Retenciones IR, IMI, IR Anual y DUCA-D.
// Estética editorial Pinolero Learning.

import React, { useState } from 'react';
import {
  FileText,
  DollarSign,
  Percent,
  RefreshCw,
  Truck,
  Scale,
  Calculator,
  Info,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import {
  round2,
  RETENCIONES_IR,
  PMD_ALIQUOTAS,
  calcularFacturacionIVA,
  calcularIRAnual,
  calcularDUCA_D,
} from '../../utils/calculadoras/fiscalNicaragua';

const round2Local = (v) => Math.round((Number(v) || 0) * 100) / 100;

const SUBTABS = [
  { id: 'facturacion', label: '1. Facturación, IVA y Retenciones', desc: 'Ley 822 • IVA 15% • Retención IR • IMI 1%' },
  { id: 'irAnual', label: '2. Conciliación IR Anual', desc: 'IR 30% vs. Pago Mínimo Definitivo (PMD)' },
  { id: 'ducaD', label: '3. Liquidación DUCA-D (DGA)', desc: 'Póliza de Importación • DAI • ISC • TSIM • IVA' },
];

const MONEDA_C = 'C$';
const MONEDA_US = 'US$';

const formatoMonedaC = (v) => {
  const num = Number(v) || 0;
  return new Intl.NumberFormat('es-NI', {
    style: 'currency',
    currency: 'NIO',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num).replace('NIO', MONEDA_C);
};

const formatoMonedaUS = (v) => {
  const num = Number(v) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num).replace('USD', MONEDA_US);
};

const formatoNumero = (v, d = 2) =>
  new Intl.NumberFormat('es-NI', { minimumFractionDigits: d, maximumFractionDigits: d }).format(
    Number(v) || 0,
  );

const formatoPorcentaje = (v) => `${formatoNumero(Number(v) || 0)}%`;

export default function FiscalAduanasView() {
  const [activeSub, setActiveSub] = useState('facturacion');

  // =========================================================================
  // SUB-TAB 1: FACTURACIÓN, IVA 15%, RETENCIONES IR E IMI 1%
  // =========================================================================
  const [tipoOperacion, setTipoOperacion] = useState('compra'); // 'compra' | 'venta'
  const [subtotal, setSubtotal] = useState('10000');
  const [regimenIva, setRegimenIva] = useState('gravado'); // 'gravado' | 'exento'
  const [retencionIr, setRetencionIr] = useState('2');
  const [imi, setImi] = useState(false);

  const fact = calcularFacturacionIVA({
    tipoOperacion,
    subtotal,
    regimenIva,
    retencionIr,
    imi,
  });

  // =========================================================================
  // SUB-TAB 2: CONCILIACIÓN IR ANUAL
  // =========================================================================
  const [ingresosBrutos, setIngresosBrutos] = useState('500000');
  const [gastosContables, setGastosContables] = useState('200000');
  const [gastosNoDeducibles, setGastosNoDeducibles] = useState('0');
  const [anticiposIr, setAnticiposIr] = useState('0');
  const [pmdAlicuota, setPmdAlicuota] = useState('1');

  const ir = calcularIRAnual({
    ingresosBrutos,
    gastosContables,
    gastosNoDeducibles,
    anticiposIr,
    pmdAlicuota,
  });

  // =========================================================================
  // SUB-TAB 3: DUCA-D / DGA
  // =========================================================================
  const [fob, setFob] = useState('10000');
  const [flete, setFlete] = useState('1000');
  const [seguro, setSeguro] = useState('500');
  const [tipoCambio, setTipoCambio] = useState('36.50');
  const [tasaDai, setTasaDai] = useState('5');
  const [tasaIsc, setTasaIsc] = useState('0');
  const [tsim, setTsim] = useState('0');

  const duca = calcularDUCA_D({
    fob,
    flete,
    seguro,
    tipoCambio,
    tasaDai,
    tasaIsc,
    tsim,
  });

  return (
    <div className="space-y-6 pb-24">
      {/* Encabezado de categoría */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-terracotta-soft text-terracotta-dark flex items-center justify-center">
            <FileText size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-dark">
            Fiscal y Aduanas • DGI / DGA • Nicaragua
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink">
          Liquidación Fiscal y Aduanera
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Calcula IVA 15%, retenciones en la fuente del IR, IMI municipal, conciliación de renta anual
          (IR 30% vs. PMD) y liquidación de pólizas de importación DUCA-D. 100% offline, bajo la
          normativa tributaria y aduanera de Nicaragua.
        </p>
      </div>

      {/* Selector de sub-pestañas */}
      <div className="bg-surface p-1.5 rounded-2xl border border-surface-border shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-1">
        {SUBTABS.map((st) => (
          <button
            key={st.id}
            onClick={() => setActiveSub(st.id)}
            type="button"
            className={`p-2.5 rounded-xl text-center transition-all ${
              activeSub === st.id
                ? 'bg-terracotta text-white font-bold shadow-xs'
                : 'text-ink-muted hover:text-ink font-semibold'
            }`}
          >
            <div className="text-xs sm:text-sm font-serif truncate">{st.label}</div>
            <div className={`text-[10px] sm:text-[11px] truncate ${activeSub === st.id ? 'text-slate-200' : 'text-ink-muted'}`}>
              {st.desc}
            </div>
          </button>
        ))}
      </div>

      {/* =================================================================== */}
      {/* SUB-TAB 1: FACTURACIÓN, IVA Y RETENCIONES */}
      {/* =================================================================== */}
      {activeSub === 'facturacion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Entradas */}
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <DollarSign size={18} className="text-terracotta" />
                <span>Datos de la Factura</span>
              </h3>
            </div>

            {/* Tipo de operación */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-ink block">Tipo de Operación:</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setTipoOperacion('compra')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    tipoOperacion === 'compra'
                      ? 'border-terracotta bg-terracotta-soft text-terracotta-dark font-bold shadow-xs'
                      : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-xs">Compra (Adquisición)</div>
                  <div className="text-[11px] text-ink-muted">Crédito fiscal IVA</div>
                </button>
                <button
                  type="button"
                  onClick={() => setTipoOperacion('venta')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    tipoOperacion === 'venta'
                      ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                      : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-xs">Venta (Ingresos)</div>
                  <div className="text-[11px] text-ink-muted">Débito fiscal IVA</div>
                </button>
              </div>
            </div>

            {/* Subtotal */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Monto Subtotal sin IVA:</span>
                <span className="text-[11px] text-ink-muted font-normal">Base imponible</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={subtotal}
                  onChange={(e) => setSubtotal(e.target.value)}
                  placeholder="Ej. 10,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            {/* Régimen IVA */}
            <div className="space-y-1.5 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">Régimen de IVA:</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setRegimenIva('gravado')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    regimenIva === 'gravado'
                      ? 'border-forest bg-forest-soft text-forest-dark font-bold shadow-xs'
                      : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-xs">Gravado 15%</div>
                  <div className="text-[11px] text-ink-muted">Crédito / Débito fiscal</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRegimenIva('exento')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    regimenIva === 'exento'
                      ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                      : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-xs">Exento / Tasa 0%</div>
                  <div className="text-[11px] text-ink-muted">Sin IVA</div>
                </button>
              </div>
            </div>

            {/* Retención IR */}
            <div className="space-y-1.5 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">Retención IR en la Fuente:</label>
              <p className="text-[11px] text-ink-muted">
                Se calcula sobre el <strong className="font-serif text-ink">Subtotal sin IVA</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {RETENCIONES_IR.map((r) => (
                  <button
                    key={r.valor}
                    type="button"
                    onClick={() => setRetencionIr(r.valor)}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      retencionIr === r.valor
                        ? 'border-terracotta bg-terracotta-soft text-terracotta-dark font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    {r.etiqueta}
                  </button>
                ))}
              </div>
            </div>

            {/* IMI */}
            <div className="pt-2 border-t border-surface-border space-y-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={imi}
                  onChange={(e) => setImi(e.target.checked)}
                  className="rounded border-surface-border text-terracotta focus:ring-terracotta"
                />
                <span>Aplicar Retención IMI Municipal (1%)</span>
              </label>
              {imi && (
                <p className="text-[11px] text-ink-muted">
                  Se calcula sobre el <strong className="font-serif text-ink">Subtotal sin IVA</strong>.
                </p>
              )}
            </div>
          </div>

          {/* Resultados y Asiento */}
          <div className="lg:col-span-7 space-y-4">
            {/* Tarjeta de resultados */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink">Resultado de la Facturación</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Subtotal
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoMonedaC(fact.subtotal)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    IVA 15%
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                    {fact.iva > 0 ? formatoMonedaC(fact.iva) : 'Exento'}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Total Facturado
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary">
                    {formatoMonedaC(fact.totalFacturado)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Retención IR ({formatoPorcentaje(fact.pctIr)})
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    - {formatoMonedaC(fact.retencionIr)}
                  </div>
                </div>
                {imi && (
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Retención IMI (1%)
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                      - {formatoMonedaC(fact.retencionImi)}
                    </div>
                  </div>
                )}
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-forest-soft border border-forest/20 space-y-2">
                  <span className="text-[11px] text-forest-dark uppercase tracking-wider font-bold">
                    Neto a {tipoOperacion === 'compra' ? 'Pagar' : 'Cobrar'}
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                    {formatoMonedaC(fact.neto)}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-border space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Regla fiscal:</span>
                  <span className="text-terracotta-dark">
                    Retención IR y IMI se calculan sobre el Subtotal sin IVA (jamás sobre el Total Facturado).
                  </span>
                </div>
              </div>
            </div>

            {/* Asiento Contable */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
                  <Scale size={16} className="text-amber-dark" />
                  <span>Asiento Contable (Catálogo NIC)</span>
                </h4>
                <span className={`text-[10px] font-bold ${fact.tipoOperacion === 'compra' ? 'text-forest-dark bg-forest-soft' : 'text-primary bg-primary-soft'} px-2 py-0.5 rounded`}>
                  {fact.tipoOperacion === 'compra' ? 'Compra' : 'Venta'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-ink border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                      <th className="text-left py-1 px-2">Cuenta</th>
                      <th className="text-right py-1 px-2">Nombre</th>
                      <th className="text-right py-1 px-2">Debe</th>
                      <th className="text-right py-1 px-2">Haber</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fact.tipoOperacion === 'compra' ? (
                      <>
                        <tr className="border-b border-surface-border/50">
                          <td className="py-1 px-2 font-mono text-ink font-bold">11511</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Inventarios / Compras</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Subtotal sin IVA)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">
                            {formatoMonedaC(fact.subtotal)}
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                        </tr>
                        {fact.iva > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">11411</td>
                            <td className="py-1 px-2 text-ink">
                              <div>IVA Acreditable</div>
                              <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Crédito fiscal 15%)</div>
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">
                              {formatoMonedaC(fact.iva)}
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                          </tr>
                        )}
                        {fact.retencionIr > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">21421</td>
                            <td className="py-1 px-2 text-ink">Retenciones IR por Pagar</td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">
                              {formatoMonedaC(fact.retencionIr)}
                            </td>
                          </tr>
                        )}
                        {fact.retencionImi > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">21422</td>
                            <td className="py-1 px-2 text-ink">Retención IMI por Pagar</td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">
                              {formatoMonedaC(fact.retencionImi)}
                            </td>
                          </tr>
                        )}
                        <tr className="border-b border-surface-border/50">
                          <td className="py-1 px-2 font-mono text-ink font-bold">11131</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Bancos / Proveedores</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Neto a pagar)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">
                            {formatoMonedaC(fact.neto)}
                          </td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr className="border-b border-surface-border/50">
                          <td className="py-1 px-2 font-mono text-ink font-bold">11131</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Bancos / Clientes</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Neto a cobrar)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">
                            {formatoMonedaC(fact.neto)}
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                        </tr>
                        {fact.retencionIr > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">11421</td>
                            <td className="py-1 px-2 text-ink">Anticipo IR Retenido</td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">
                              {formatoMonedaC(fact.retencionIr)}
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                          </tr>
                        )}
                        {fact.retencionImi > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">11422</td>
                            <td className="py-1 px-2 text-ink">Anticipo IMI Retenido</td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">
                              {formatoMonedaC(fact.retencionImi)}
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                          </tr>
                        )}
                        <tr className="border-b border-surface-border/50">
                          <td className="py-1 px-2 font-mono text-ink font-bold">41111</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Ingresos por Ventas</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Subtotal sin IVA)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">
                            {formatoMonedaC(fact.subtotal)}
                          </td>
                        </tr>
                        {fact.iva > 0 && (
                          <tr className="border-b border-surface-border/50">
                            <td className="py-1 px-2 font-mono text-ink font-bold">21411</td>
                            <td className="py-1 px-2 text-ink">IVA Débito Fiscal por Pagar</td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                            <td className="py-1 px-2 text-right font-mono text-terracotta">
                              {formatoMonedaC(fact.iva)}
                            </td>
                          </tr>
                        )}
                      </>
                    )}
                    <tr className="pt-2 font-bold border-t border-surface-border">
                      <td className="py-1 px-2" colSpan={2}>
                        Total ({MONEDA_C})
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(
                          fact.tipoOperacion === 'compra' ? fact.debeCompra : fact.debeVenta,
                        )}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(
                          fact.tipoOperacion === 'compra' ? fact.haberCompra : fact.haberVenta,
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-3 border-t border-surface-border space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Debe total:</span>
                  <span className="text-forest-dark font-bold">
                    {formatoMonedaC(fact.tipoOperacion === 'compra' ? fact.debeCompra : fact.debeVenta)}
                  </span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Haber total:</span>
                  <span className="text-terracotta-dark font-bold">
                    {formatoMonedaC(fact.tipoOperacion === 'compra' ? fact.haberCompra : fact.haberVenta)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                  <span className="text-[10px] text-forest-dark font-bold">
                    Asiento cuadrado (Debe = Haber)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: CONCILIACIÓN IR ANUAL */}
      {/* =================================================================== */}
      {activeSub === 'irAnual' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <RefreshCw size={18} className="text-terracotta" />
                <span>Supuestos del Ejercicio</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Ingresos Brutos Anuales:</span>
                <span className="text-[11px] text-ink-muted font-normal">C$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={ingresosBrutos}
                  onChange={(e) => setIngresosBrutos(e.target.value)}
                  placeholder="Ej. 500,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Costos y Gastos Contables:</span>
                <span className="text-[11px] text-ink-muted font-normal">Deducibles contablemente</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={gastosContables}
                  onChange={(e) => setGastosContables(e.target.value)}
                  placeholder="Ej. 200,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Gastos No Deducibles (Art. 43 LCT):</span>
                <span className="text-[11px] text-ink-muted font-normal">Gastos no deducibles fiscalmente</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={gastosNoDeducibles}
                  onChange={(e) => setGastosNoDeducibles(e.target.value)}
                  placeholder="Ej. 0"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">Anticipos / Retenciones IR del año:</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={anticiposIr}
                  onChange={(e) => setAnticiposIr(e.target.value)}
                  placeholder="Ej. 0"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">Alícuota PMD:</label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {PMD_ALIQUOTAS.map((p) => (
                  <button
                    key={p.valor}
                    type="button"
                    onClick={() => setPmdAlicuota(p.valor)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      pmdAlicuota === p.valor
                        ? 'border-terracotta bg-terracotta-soft text-terracotta-dark font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    {p.etiqueta}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Resultados */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink">Resultado de la Conciliación</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Renta Neta Gravable
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoMonedaC(ir.rentaNetaGravable)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    IR Causado (30%)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary">
                    {formatoMonedaC(ir.irCausado)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Pago Mínimo Definitivo
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary">
                    {formatoMonedaC(ir.pmd)}
                  </div>
                  <span className="text-[11px] text-ink-muted">Ingresos × {formatoPorcentaje(ir.pmdAlicuota)}</span>
                </div>
                <div className={`min-w-0 overflow-hidden p-4 rounded-2xl ${
                  ir.prevalece === 'ir30'
                    ? 'bg-forest-soft border border-forest/20'
                    : 'bg-terracotta-soft border border-terracotta/20'
                } space-y-2`}>
                  <span className={`text-[11px] uppercase tracking-wider font-bold ${
                    ir.prevalece === 'ir30' ? 'text-forest-dark' : 'text-terracotta-dark'
                  }`}>
                    Impuesto Definitivo
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words">
                    {ir.prevalece === 'ir30'
                      ? formatoMonedaC(ir.impuestoDefinitivo)
                      : formatoMonedaC(ir.impuestoDefinitivo)}
                  </div>
                  <span className="text-[11px] text-ink-muted">
                    Prevalece:{' '}
                    <span className={`font-bold ${ir.prevalece === 'ir30' ? 'text-forest-dark' : 'text-terracotta-dark'}`}>
                      {ir.prevalece === 'ir30' ? 'IR 30% sobre Renta Neta' : 'PMD sobre Ingresos Brutos'}
                    </span>
                  </span>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Saldo Neto a Pagar / a Favor
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    {ir.saldoNeto >= 0 ? '+ ' : '- '}{formatoMonedaC(Math.abs(ir.saldoNeto))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-border space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Fórmula:</span>
                  <span className="text-terracotta-dark">
                    Renta Neta = Máx(0, Ingresos − Gastos + No Deducibles) · IR = Renta × 30% · Definitivo = Máx(IR, PMD)
                  </span>
                </div>
              </div>
            </div>

            {/* Asiento de Provisión */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
                  <FileText size={16} className="text-amber-dark" />
                  <span>Asiento de Provisión del IR Anual</span>
                </h4>
              </div>
              <p className="text-[11px] text-ink-muted">
                Se reconoce el gasto por impuesto sobre la renta y la obligación por pagar al cierre del ejercicio.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-ink border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                      <th className="text-left py-1 px-2">Cuenta</th>
                      <th className="text-right py-1 px-2">Nombre</th>
                      <th className="text-right py-1 px-2">Debe</th>
                      <th className="text-right py-1 px-2">Haber</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">64111</td>
                      <td className="py-1 px-2 text-ink">Gasto por Impuesto sobre la Renta</td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(ir.impuestoDefinitivo)}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                    </tr>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">21431</td>
                      <td className="py-1 px-2 text-ink">Impuesto sobre la Renta por Pagar</td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(ir.impuestoDefinitivo)}
                      </td>
                    </tr>
                    <tr className="pt-2 font-bold border-t border-surface-border">
                      <td className="py-1 px-2" colSpan={2}>
                        Total ({MONEDA_C})
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(ir.impuestoDefinitivo)}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(ir.impuestoDefinitivo)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                <span className="text-[10px] text-forest-dark font-bold">Asiento cuadrado al centavo</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 3: DUCA-D / DGA */}
      {/* =================================================================== */}
      {activeSub === 'ducaD' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <Truck size={18} className="text-terracotta" />
                <span>Datos de la Póliza de Importación</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Valor FOB:</span>
                <span className="text-[11px] text-ink-muted font-normal">US$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  US$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={fob}
                  onChange={(e) => setFob(e.target.value)}
                  placeholder="Ej. 10,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Flete:</span>
                <span className="text-[11px] text-ink-muted font-normal">US$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  US$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={flete}
                  onChange={(e) => setFlete(e.target.value)}
                  placeholder="Ej. 1,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Seguro:</span>
                <span className="text-[11px] text-ink-muted font-normal">US$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  US$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={seguro}
                  onChange={(e) => setSeguro(e.target.value)}
                  placeholder="Ej. 500"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tipo de Cambio Oficial BCN:</span>
                <span className="text-[11px] text-ink-muted font-normal">C$ por US$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tipoCambio}
                  onChange={(e) => setTipoCambio(e.target.value)}
                  placeholder="Ej. 36.50"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tasa DAI:</span>
                <span className="text-[11px] text-ink-muted font-normal">%</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tasaDai}
                  onChange={(e) => setTasaDai(e.target.value)}
                  placeholder="Ej. 5"
                  className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  %
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tasa ISC:</span>
                <span className="text-[11px] text-ink-muted font-normal">%</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tasaIsc}
                  onChange={(e) => setTasaIsc(e.target.value)}
                  placeholder="Ej. 0"
                  className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  %
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>TSIM:</span>
                <span className="text-[11px] text-ink-muted font-normal">US$</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  US$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={tsim}
                  onChange={(e) => setTsim(e.target.value)}
                  placeholder="Ej. 0.50"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Resultados */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink">Resultado en Cascada Aduanera</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    CIF (US$)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoMonedaUS(duca.cifUs)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    CIF (C$)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoMonedaC(duca.cifCs)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    DAI (C$)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    {formatoMonedaC(duca.daiCs)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    ISC (C$)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    {formatoMonedaC(duca.iscCs)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    TSIM (C$)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    {formatoMonedaC(duca.tsimCs)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    IVA Importación (15%)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                    {formatoMonedaC(duca.ivaImportacion)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-forest-soft border border-forest/20 space-y-2">
                  <span className="text-[11px] text-forest-dark uppercase tracking-wider font-bold">
                    Costo Capitalizable al Inventario
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                    {formatoMonedaC(duca.costoCapitalizable)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Impuesto Recuperable (IVA)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                    {formatoMonedaC(duca.impuestoRecuperable)}
                  </div>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-terracotta-soft border border-terracotta/20 space-y-2">
                  <span className="text-[11px] text-terracotta-dark uppercase tracking-wider font-bold">
                    Total Impuestos a Pagar (DGA)
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark">
                    {formatoMonedaC(duca.totalImpuestosDGA)}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-border space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Base Imponible IVA:</span>
                  <span className="text-terracotta-dark">
                    CIF + DAI + ISC + TSIM = {formatoMonedaC(duca.baseImponibleIva)}
                  </span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Regla NIIF Sección 13:</span>
                  <span className="text-forest-dark">
                    DAI, ISC y TSIM se capitalizan en el costo del inventario; el IVA va a 11411 (recuperable).
                  </span>
                </div>
              </div>
            </div>

            {/* Asiento de Liquidación de Póliza */}
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
                  <FileText size={16} className="text-amber-dark" />
                  <span>Asiento de Liquidación de Póliza DUCA-D</span>
                </h4>
                <span className="text-[10px] font-bold text-forest-dark bg-forest-soft px-2 py-0.5 rounded">
                  Sección 13 NIIF PYMES
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-ink border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                      <th className="text-left py-1 px-2">Cuenta</th>
                      <th className="text-right py-1 px-2">Nombre</th>
                      <th className="text-right py-1 px-2">Debe</th>
                      <th className="text-right py-1 px-2">Haber</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">11541</td>
                      <td className="py-1 px-2 text-ink">
                        <div>Mercancías en Tránsito / Proveedor Exterior</div>
                        <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Valor CIF en C$)</div>
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(duca.cifCs)}
                      </td>
                    </tr>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">11131</td>
                      <td className="py-1 px-2 text-ink">
                        <div>Bancos - Pago DGA</div>
                        <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Total impuestos aduaneros)</div>
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(duca.totalImpuestosDGA)}
                      </td>
                    </tr>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">11511</td>
                      <td className="py-1 px-2 text-ink">
                        <div>Inventarios</div>
                        <div className="text-[9px] text-ink-muted font-mono mt-0.5">(CIF + DAI + ISC + TSIM)</div>
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(duca.costoCapitalizable)}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                    </tr>
                    <tr className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">11411</td>
                      <td className="py-1 px-2 text-ink">
                        <div>IVA Acreditable</div>
                        <div className="text-[9px] text-ink-muted font-mono mt-0.5">(IVA Importación 15% - recuperable)</div>
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(duca.impuestoRecuperable)}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                    </tr>
                    <tr className="pt-2 font-bold border-t border-surface-border">
                      <td className="py-1 px-2" colSpan={2}>
                        Total ({MONEDA_C})
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {formatoMonedaC(duca.debe)}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {formatoMonedaC(duca.haber)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-3 border-t border-surface-border space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Debe total:</span>
                  <span className="text-forest-dark font-bold">{formatoMonedaC(duca.debe)}</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-ink-muted">Haber total:</span>
                  <span className="text-terracotta-dark font-bold">{formatoMonedaC(duca.haber)}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${duca.cuadrado ? 'bg-forest' : 'bg-terracotta'}`}
                  />
                  <span className={`text-[10px] ${duca.cuadrado ? 'text-forest-dark' : 'text-terracotta-dark'} font-bold`}>
                    Asiento cuadrado al centavo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
