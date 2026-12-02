// src/components/calculadoras/EvaluacionProyectosView.jsx
// Módulo de Evaluación de Proyectos: VAN, TIR (Newton-Raphson/bisección), Payback y Relación B/C.

import React, { useState } from 'react';
import {
  BarChart3,
  DollarSign,
  Plus,
  Minus,
  TrendingUp,
  Info,
  AlertTriangle,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  MONEDAS,
  obtenerMoneda,
  formatoMoneda,
  formatoNumero,
  formatoPorcentaje,
  calcularVAN,
  calcularTIR,
  calcularPayback,
  calcularRelacionBC,
  veredictoProyecto,
} from '../../utils/calculadoras/financiera';
import MoneyInput from './MoneyInput';

const MAX_ANIOS = 10;
const ANIOS_INICIALES = 4;

export default function EvaluacionProyectosView() {
  const [moneda, setMoneda] = useState('C$');
  const [inversion, setInversion] = useState('100000');
  const [wacc, setWacc] = useState('12');
  const [flujos, setFlujos] = useState(
    Array.from({ length: ANIOS_INICIALES }, (_, i) => ({ anio: i + 1, monto: '' }))
  );

  const m = obtenerMoneda(moneda);
  const invNum = Number(inversion) || 0;
  const waccNum = Number(wacc) || 0;
  const flujosNumericos = flujos.map((f) => ({ anio: f.anio, monto: Number(f.monto) || 0 }));

  const van = calcularVAN({ inversion: invNum, wacc: waccNum, flujos: flujosNumericos });
  const tir = calcularTIR({ inversion: invNum, flujos: flujosNumericos });
  const payback = calcularPayback({ inversion: invNum, flujos: flujosNumericos });
  const bc = calcularRelacionBC({ inversion: invNum, wacc: waccNum, flujos: flujosNumericos });
  const veredicto = veredictoProyecto({ van, tir, wacc: waccNum });

  const addAnio = () => {
    if (flujos.length >= MAX_ANIOS) return;
    setFlujos([...flujos, { anio: flujos.length + 1, monto: '' }]);
  };

  const removeAnio = (index) => {
    setFlujos((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((item, idx) => ({ ...item, anio: idx + 1 }))
    );
  };

  const updateMonto = (index, value) => {
    const next = [...flujos];
    next[index].monto = value;
    setFlujos(next);
  };

  const monedaBadge = (codigo) => (
    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${codigo === 'C$' ? 'text-primary border-primary/30 bg-primary/10' : 'text-forest border-forest/30 bg-forest/10'}`}>
      {codigo}
    </span>
  );

  return (
    <div className="space-y-6 pb-24">
      {/* Encabezado de categoría */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-slate-soft text-slate-dark flex items-center justify-center">
            <BarChart3 size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-dark">
            Inversión y Finanza Corporativa • Nicaragua
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink">
          Evaluación de Proyectos (VAN / TIR)
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Evalúa la viabilidad de una inversión comparando el Valor Actual Neto, la Tasa Interna de
          Retorno, el periodo de recuperación y la relación beneficio/costo. Ingresa flujos de caja por
          año hasta {MAX_ANIOS} años, todo en {m.simbolo}, 100% offline.
        </p>
      </div>

      {/* Moneda */}
      <div className="flex bg-paper p-1 rounded-xl border border-surface-border text-xs font-semibold">
        {MONEDAS.map((mon) => (
          <button
            key={mon.codigo}
            onClick={() => setMoneda(mon.codigo)}
            type="button"
            className={`px-4 py-1.5 rounded-lg transition-all ${
              moneda === mon.codigo
                ? `${mon.codigo === 'C$' ? 'bg-primary' : 'bg-forest'} text-white shadow-xs font-bold`
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {mon.simbolo} {mon.nombre.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* Entradas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-5">
          {/* Inversión y WACC */}
          <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <DollarSign size={18} className="text-slate-dark" />
                <span>Supuestos del Proyecto</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Inversión Inicial (Año 0):</span>
                {monedaBadge(moneda)}
              </label>
              <MoneyInput
                value={inversion}
                onChange={setInversion}
                placeholder="Ej. 100,000"
                currencySymbol={m.simbolo}
                decimals={2}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tasa de Descuento / WACC:</span>
                <span className="text-[11px] text-ink-muted font-normal">Costo de oportunidad del capital</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={wacc}
                  onChange={(e) => setWacc(e.target.value)}
                  placeholder="Ej. 12"
                  className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-slate/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  %
                </span>
              </div>
              <p className="text-[11px] text-ink-muted">
                Se utiliza para descontar los flujos futuros al valor presente.
              </p>
            </div>
          </div>

          {/* Flujos de Caja */}
          <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <TrendingUp size={18} className="text-slate-dark" />
                <span>Flujos de Caja por Año</span>
              </h3>
              <span className="text-[10px] font-mono text-ink-muted">
                Máx. {MAX_ANIOS} años
              </span>
            </div>

            <div className="space-y-2">
              {flujos.map((f, index) => (
                <div key={f.anio} className="flex items-center gap-3">
                  <span className="w-10 text-[11px] font-mono font-bold text-ink-muted text-center">
                    Año {f.anio}
                  </span>
                  <div className="flex-1">
                    <MoneyInput
                      value={f.monto}
                      onChange={(val) => updateMonto(index, val)}
                      placeholder="0"
                      currencySymbol={m.simbolo}
                      decimals={2}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAnio(index)}
                    disabled={flujos.length <= 2}
                    className="p-1.5 rounded-lg text-ink-muted hover:text-terracotta hover:bg-terracotta-soft transition-all disabled:opacity-30"
                  >
                    <Minus size={16} />
                  </button>
                </div>
              ))}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={addAnio}
                  disabled={flujos.length >= MAX_ANIOS}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-border bg-paper text-xs font-semibold text-ink disabled:opacity-40 disabled:pointer-events-none hover:bg-surface-muted transition-all"
                >
                  <Plus size={14} className="text-forest" />
                  <span>Agregar Año</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="lg:col-span-7 space-y-4">
          {/* Tarjetas de resultados */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ResultCard
              titulo="VAN"
              valor={`${m.simbolo} ${formatoNumero(van)}`}
              subtitulo="Valor Actual Neto"
              clase="forest"
              icono={<TrendingUp size={16} className="text-forest-dark" />}
              nota={van > 0 ? 'Proyecto genera valor' : 'Proyecto destruye valor'}
            />
            <ResultCard
              titulo="TIR"
              valor={tir != null ? formatoPorcentaje(tir * 100) : '—'}
              subtitulo="Tasa Interna de Retorno"
              clase="slate"
              icono={<TrendingUp size={16} className="text-slate-dark" />}
              nota={tir != null ? `vs WACC ${formatoPorcentaje(waccNum)}` : 'No hallada en rango'}
            />
            <ResultCard
              titulo="Payback"
              valor={payback.recuperado ? `${payback.anos} a. ${payback.meses} m.` : '—'}
              subtitulo="Periodo de Recuperación"
              clase="terracotta"
              icono={<ClockIcon /> }
              nota={payback.recuperado ? `${formatoNumero(payback.anosDecimales)} años` : 'No recuperado'}
            />
            <ResultCard
              titulo="B/C"
              valor={formatoNumero(bc.bc)}
              subtitulo="Relación Beneficio/Costo"
              clase="amber"
              icono={<ShieldCheck size={16} className="text-amber-dark" />}
              nota={bc.bc >= 1 ? 'Beneficios superan costos' : 'Costos superan beneficios'}
            />
          </div>

          {/* Veredicto educativo */}
          <div className={`p-4 sm:p-5 rounded-3xl border space-y-3 ${
            veredicto.clase === 'forest'
              ? 'border-forest/20 bg-forest-soft'
              : veredicto.clase === 'terracotta'
              ? 'border-terracotta/20 bg-terracotta-soft'
              : 'border-amber/20 bg-amber-soft'
          }`}>
            <div className="flex items-start gap-2">
              <span className={`mt-0.5 ${veredicto.clase === 'forest' ? 'text-forest-dark' : veredicto.clase === 'terracotta' ? 'text-terracotta-dark' : 'text-amber-dark'}`}>
                <ShieldCheck size={18} />
              </span>
              <div>
                <div className="font-serif font-bold text-sm text-ink uppercase tracking-wider">
                  {veredicto.etiqueta}
                </div>
                <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                  {veredicto.mensaje}
                </p>
              </div>
            </div>
          </div>

          {/* Análisis de Sensibilidad */}
          <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-surface-border pb-2">
              <h5 className="font-serif font-bold text-xs text-ink">
                Análisis de Sensibilidad (Variación de Flujos)
              </h5>
              <span className="text-[10px] font-mono text-ink-muted">Escenarios ±10% / ±20%</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                    <th className="text-left py-2 px-3">Escenario</th>
                    <th className="text-right py-2 px-3">VAN ({m.simbolo})</th>
                    <th className="text-right py-2 px-3">TIR (%)</th>
                    <th className="text-center py-2 px-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-border">
                  {[-0.2, -0.1, 0, 0.1, 0.2].map((delta) => {
                    const flujosEsc = flujosNumericos.map((f) => ({
                      anio: f.anio,
                      monto: f.monto * (1 + delta),
                    }));
                    const vanEsc = calcularVAN({ inversion: invNum, wacc: waccNum, flujos: flujosEsc });
                    const tirEsc = calcularTIR({ inversion: invNum, flujos: flujosEsc });
                    const esBase = delta === 0;
                    const esViable = vanEsc > 0 && tirEsc != null && tirEsc * 100 > waccNum;
                    return (
                      <tr key={delta} className={esBase ? 'bg-paper font-bold' : ''}>
                        <td className="py-2 px-3 text-ink font-sans">
                          {delta === 0 ? 'Base (0%)' : `${delta > 0 ? '+' : ''}${Math.round(delta * 100)}%`}
                        </td>
                        <td className={`py-2 px-3 text-right whitespace-nowrap ${vanEsc >= 0 ? 'text-forest-dark' : 'text-terracotta-dark'}`}>
                          {m.simbolo} {formatoNumero(vanEsc)}
                        </td>
                        <td className="py-2 px-3 text-right text-ink">
                          {tirEsc != null ? formatoPorcentaje(tirEsc * 100) : '—'}
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-sans font-semibold ${
                            esViable ? 'bg-forest-soft text-forest-dark' : 'bg-terracotta-soft text-terracotta-dark'
                          }`}>
                            {esViable ? 'Viable' : 'No viable'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabla de flujos resumen */}
          <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-surface-border pb-2">
              <h5 className="font-serif font-bold text-xs text-ink">Resumen de Flujos de Caja Ingresados</h5>
              <span className="text-[10px] font-mono text-ink-muted">{flujos.length} periodo{flujos.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                    <th className="text-left py-2.5 px-4">Año</th>
                    <th className="text-right py-2.5 px-4">Flujo de Caja ({m.simbolo})</th>
                    <th className="text-right py-2.5 px-4">Factor de Descuento</th>
                    <th className="text-right py-2.5 px-4">Valor Presente</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-border">
                  {flujosNumericos.map((f) => {
                    const tasaDesc = Math.max(-0.99, waccNum / 100);
                    const factor = 1 / Math.pow(1 + tasaDesc, f.anio);
                    const vp = f.monto * factor;
                    return (
                      <tr key={f.anio}>
                        <td className="py-2 px-4 text-ink font-bold">Año {f.anio}</td>
                        <td className="py-2 px-4 text-right">{f.monto >= 0 ? '+' : ''}{formatoNumero(f.monto)}</td>
                        <td className="py-2 px-4 text-right text-ink-muted">{formatoNumero(factor, 4)}</td>
                        <td className="py-2 px-4 text-right text-forest-dark">{formatoNumero(vp)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-paper border border-surface-border space-y-1">
            <div className="flex items-start gap-2">
              <Info size={14} className="text-ink-muted mt-0.5" />
              <span className="text-[11px] text-ink-muted leading-relaxed">
                <strong className="font-serif text-ink">Regla de decisión:</strong> el proyecto es financieramente viable si{' '}
                <span className="text-forest-dark">VAN &gt; 0</span> y{' '}
                <span className="text-forest-dark">TIR &gt; WACC</span> (equivalente a Relación B/C &gt; 1).
                La TIR se calcula numéricamente por bisección hasta hallar la tasa que iguala el VAN en cero.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function monedaBadge(codigo) {
  return (
    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${codigo === 'C$' ? 'text-primary border-primary/30 bg-primary/10' : 'text-forest border-forest/30 bg-forest/10'}`}>
      {codigo}
    </span>
  );
}

function ResultCard({ titulo, valor, subtitulo, clase, icono, nota }) {
  const colorMap = {
    forest: 'bg-forest-soft text-forest-dark border-forest/20',
    slate: 'bg-slate-soft text-slate-dark border-slate/20',
    terracotta: 'bg-terracotta-soft text-terracotta-dark border-terracotta/20',
    amber: 'bg-amber-soft text-amber-dark border-amber/20',
  };
  return (
    <div className={`min-w-0 overflow-hidden p-4 rounded-2xl border space-y-2 ${colorMap[clase]}`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider">{subtitulo}</span>
        {icono}
      </div>
      <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink whitespace-nowrap">{valor}</div>
      <span className="text-[10px] text-ink-muted">{nota}</span>
    </div>
  );
}

function ClockIcon({ size = 16 }) {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
