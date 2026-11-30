// src/components/calculadoras/MatematicaFinancieraView.jsx
// Módulo de Matemática Financiera: Interés Simple/Compuesto, Mantenimiento de Valor BCN y Conversor de Tasas.

import React, { useState } from 'react';
import {
  TrendingUp,
  Percent,
  DollarSign,
  RotateCcw,
  Sparkles,
  Info,
  ChevronRight,
} from 'lucide-react';
import {
  MONEDAS,
  obtenerMoneda,
  formatoMoneda,
  formatoNumero,
  formatoPorcentaje,
  calcularInteresSimple,
  calcularInteresCompuesto,
  calcularMantenimientoDeValor,
  convertirTasa,
  FRECUENCIAS_CAPITALIZACION,
} from '../../utils/calculadoras/financiera';
import MoneyInput from './MoneyInput';

const SUBTABS = [
  { id: 'interes', label: '1. Interés Simple y Compuesto', desc: 'Capital, tasa, plazo y capitalización' },
  { id: 'tasas', label: '2. Conversor de Tasas', desc: 'Nominal anual → Efectiva anual y periódica' },
];

export default function MatematicaFinancieraView() {
  const [activeSub, setActiveSub] = useState('interes');
  const [moneda, setMoneda] = useState('C$');

  // Tab 1: Interés Simple y Compuesto
  const [capital, setCapital] = useState('10000');
  const [tasaAnual, setTasaAnual] = useState('12');
  const [anos, setAnos] = useState('2');
  const [capitalizacion, setCapitalizacion] = useState('mensual');
  const [mantenimientoValor, setMantenimientoValor] = useState(false);
  const [tasaDeslizamiento, setTasaDeslizamiento] = useState('6.5');

  // Tab 2: Conversor de Tasas
  const [tasaNominal, setTasaNominal] = useState('12');
  const [frecuenciaTasa, setFrecuenciaTasa] = useState('mensual');

  const m = obtenerMoneda(moneda);

  // Cálculos Tab 1
  const simple = calcularInteresSimple({ capital, tasaAnual, anos });
  const compuesto = calcularInteresCompuesto({ capital, tasaAnual, anos, capitalizacion });
  const mv = mantenimientoValor
    ? calcularMantenimientoDeValor({ monto: compuesto.montoFinal, tasaDeslizamientoAnual: tasaDeslizamiento, anos })
    : null;

  // Cálculos Tab 2
  const conversion = convertirTasa({ tasaNominalAnual: tasaNominal, frecuencia: frecuenciaTasa });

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
          <span className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
            <TrendingUp size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
            Matemática Financiera • Nicaragua
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink">
          Interés, Tasas y Mantenimiento de Valor
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Calcula el crecimiento de tu capital bajo interés simple o compuesto, aplica el
          Mantenimiento de Valor del BCN (deslizamiento cambiario anual) y convierte tasas nominales
          en efectivas. Todo en {m.simbolo}, 100% offline.
        </p>
      </div>

      {/* Selector de moneda */}
      <div className="flex bg-paper p-1 rounded-xl border border-surface-border text-xs font-semibold">
        {MONEDAS.map((mon) => (
          <button
            key={mon.codigo}
            onClick={() => setMoneda(mon.codigo)}
            type="button"
            className={`px-4 py-1.5 rounded-lg transition-all ${
              moneda === mon.codigo
                ? `bg-${mon.codigo === 'C$' ? 'primary' : 'forest'} text-white shadow-xs font-bold`
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {mon.simbolo} {mon.nombre.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* Selector de sub-pestañas */}
      <div className="bg-surface p-1.5 rounded-2xl border border-surface-border shadow-xs grid grid-cols-2 gap-1">
        {SUBTABS.map((st) => (
          <button
            key={st.id}
            onClick={() => setActiveSub(st.id)}
            type="button"
            className={`p-2.5 rounded-xl text-center transition-all ${
              activeSub === st.id
                ? 'bg-primary text-white font-bold shadow-xs'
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
      {/* SUB-TAB 1: INTERÉS SIMPLE Y COMPUESTO */}
      {/* =================================================================== */}
      {activeSub === 'interes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Entradas */}
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <DollarSign size={18} className="text-forest" />
                <span>Parámetros del Capital</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Capital Inicial:</span>
                {monedaBadge(moneda)}
              </label>
              <MoneyInput
                value={capital}
                onChange={setCapital}
                placeholder="Ej. 10,000"
                currencySymbol={m.simbolo}
                decimals={2}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tasa de Interés Anual:</span>
                <span className="text-[11px] text-ink-muted font-normal">Nominal (ej. 12 = 12%)</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tasaAnual}
                  onChange={(e) => setTasaAnual(e.target.value)}
                  placeholder="Ej. 12"
                  className="w-full pl-4 pr-10 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  %
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Plazo:</span>
                <span className="text-[11px] text-ink-muted font-normal">En años (decimales permitidos)</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={anos}
                  onChange={(e) => setAnos(e.target.value)}
                  placeholder="Ej. 2"
                  className="w-full pl-4 pr-10 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  años
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink block">
                Frecuencia de Capitalización:
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {FRECUENCIAS_CAPITALIZACION.map((f) => (
                  <button
                    key={f.valor}
                    type="button"
                    onClick={() => setCapitalizacion(f.valor)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      capitalizacion === f.valor
                        ? 'border-forest bg-forest-soft text-forest-dark font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">{f.etiqueta}</div>
                    <div className="text-[11px] text-ink-muted font-mono">{f.n} veces/año</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-surface-border space-y-3">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={mantenimientoValor}
                  onChange={(e) => setMantenimientoValor(e.target.checked)}
                  className="rounded border-surface-border text-forest focus:ring-forest"
                />
                <span>Aplicar Mantenimiento de Valor (BCN)</span>
              </label>
              {mantenimientoValor && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink flex items-center justify-between">
                    <span>Deslizamiento Cambiario Anual:</span>
                    <span className="text-[11px] text-ink-muted font-normal">% anual (ej. 6.5)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={tasaDeslizamiento}
                      onChange={(e) => setTasaDeslizamiento(e.target.value)}
                      placeholder="Ej. 6.5"
                      className="w-full pl-4 pr-10 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                      %
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-muted italic">
                    Ajusta el monto final por erosión del poder adquisitivo / devaluación del córdoba.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-gradient-to-br from-forest to-[#14452e] text-white p-5 sm:p-6 rounded-3xl shadow-book space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                  Monto Final Obtenido
                </span>
                <span className="text-xs text-slate-300 font-mono">
                  Interés Compuesto • {m.simbolo}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-300 block">
                  Capital {formatoMoneda(simple.capital, moneda)} + Interés Ganado
                </span>
                <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-white tracking-tight mt-0.5 whitespace-nowrap">
                  {m.simbolo} {formatoNumero(compuesto.montoFinal)}
                </div>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span>Interés Total Ganado:</span>
                <span className="font-mono font-bold text-amber-200 whitespace-nowrap">
                  {m.simbolo} {formatoNumero(compuesto.interes)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-ink border-b border-surface-border pb-2">
                  Desglose por Método
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="p-3 rounded-xl bg-paper border border-surface-border">
                    <div className="text-[11px] text-ink-muted uppercase tracking-wider font-bold mb-1">
                      Interés Simple
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Interés ganado:</span>
                      <span className="font-mono font-bold text-ink whitespace-nowrap">{m.simbolo} {formatoNumero(simple.interes)}</span>
                    </div>
                    <div className="flex justify-between mt-1 text-xs">
                      <span className="text-ink-muted">Monto final:</span>
                      <span className="font-mono text-ink whitespace-nowrap">{m.simbolo} {formatoNumero(simple.montoFinal)}</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-forest-soft border border-forest/20">
                    <div className="text-[11px] text-forest-dark uppercase tracking-wider font-bold mb-1">
                      Interés Compuesto ({capitalizacion.charAt(0).toUpperCase() + capitalizacion.slice(1)})
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Interés ganado:</span>
                      <span className="font-mono font-bold text-forest-dark whitespace-nowrap">{m.simbolo} {formatoNumero(compuesto.interes)}</span>
                    </div>
                    <div className="flex justify-between mt-1 text-xs">
                      <span className="text-ink-muted">Tasa efectiva anual:</span>
                      <span className="font-mono text-forest-dark">{formatoPorcentaje(compuesto.tasaEfectivaAnual)}</span>
                    </div>
                    <div className="flex justify-between mt-1 text-xs">
                      <span className="text-ink-muted">Tasa periódica:</span>
                      <span className="font-mono text-forest-dark">{formatoPorcentaje(compuesto.tasaPeriodica)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {mantenimientoValor && mv && (
                <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-amber/20 shadow-xs space-y-3">
                  <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-amber-dark border-b border-amber/30 pb-2">
                    Mantenimiento de Valor (BCN)
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="p-3 rounded-xl bg-amber-soft border border-amber/30">
                      <div className="flex justify-between text-xs">
                        <span className="text-ink-muted">Deslizamiento anual:</span>
                        <span className="font-mono font-bold text-amber-dark">{formatoPorcentaje(mv.tasaDeslizamientoAnual)}</span>
                      </div>
                      <div className="flex justify-between text-xs mt-1">
                        <span className="text-ink-muted">Factor (1 + d)^t:</span>
                        <span className="font-mono text-ink">{formatoNumero(mv.factor)}</span>
                      </div>
                      <div className="flex justify-between text-xs mt-1">
                        <span className="text-ink-muted">Ajuste aplicado:</span>
                        <span className="font-mono font-bold text-amber-dark whitespace-nowrap">{m.simbolo} {formatoNumero(mv.ajuste)}</span>
                      </div>
                      <div className="pt-2 border-t border-amber/20 flex justify-between text-sm font-bold">
                        <span className="text-ink">Monto Ajustado:</span>
                        <span className="font-mono text-amber-dark whitespace-nowrap">{m.simbolo} {formatoNumero(mv.montoAjustado)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-muted italic">
                    El Moneda Final ajustada refleja el poder adquisitivo equivalente tras {formatoNumero(mv.anos)} años.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-ink border-b border-surface-border pb-2">
                Fórmulas Aplicadas
              </h4>
              <div className="space-y-3 text-xs text-ink-light font-serif italic leading-relaxed">
                <div className="p-3 rounded-xl bg-paper border border-surface-border">
                  <span className="text-[10px] text-ink-muted block mb-1">Interés Simple:</span>
                  <span className="font-mono text-ink">I = C × i × t</span>
                  <span className="text-[11px] text-ink-muted block mt-1">
                    M = C + I → {m.simbolo} {formatoNumero(simple.montoFinal)}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-paper border border-surface-border">
                  <span className="text-[10px] text-ink-muted block mb-1">Interés Compuesto:</span>
                  <span className="font-mono text-ink">M = C × (1 + i/n)^(n×t)</span>
                  <span className="text-[11px] text-ink-muted block mt-1">
                    n = {compuesto.n} capitalizaciones/año → {m.simbolo} {formatoNumero(compuesto.montoFinal)}
                  </span>
                </div>
                {mantenimientoValor && mv && (
                  <div className="p-3 rounded-xl bg-amber-soft border border-amber/30">
                    <span className="text-[10px] text-amber-dark block mb-1">Mantenimiento de Valor:</span>
                    <span className="font-mono text-amber-dark">Mₐ = M × (1 + d)^t</span>
                    <span className="text-[11px] text-ink-muted block mt-1">
                      → {m.simbolo} {formatoNumero(mv.montoAjustado)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: CONVERSOR DE TASAS */}
      {/* =================================================================== */}
      {activeSub === 'tasas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <Percent size={18} className="text-terracotta" />
                <span>Conversor de Tasas de Interés</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Tasa Nominal Anual:</span>
                {monedaBadge(moneda)}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tasaNominal}
                  onChange={(e) => setTasaNominal(e.target.value)}
                  placeholder="Ej. 12"
                  className="w-full pl-4 pr-10 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  %
                </span>
              </div>
              <p className="text-[11px] text-ink-muted">
                Tasa pactada en contrato (nominal) antes de efectos de capitalización.
              </p>
            </div>

            <div className="space-y-1 pt-3 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">
                Frecuencia de Capitalización:
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {FRECUENCIAS_CAPITALIZACION.map((f) => (
                  <button
                    key={f.valor}
                    type="button"
                    onClick={() => setFrecuenciaTasa(f.valor)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      frecuenciaTasa === f.valor
                        ? 'border-terracotta bg-terracotta-soft text-terracotta-dark font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">{f.etiqueta}</div>
                    <div className="text-[11px] text-ink-muted font-mono">{f.n} veces/año</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-surface-border">
              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                <Info size={14} className="text-terracotta" />
                <span>Equivalencia financiera</span>
              </div>
              <p className="text-[11px] text-ink-muted italic mt-1">
                {conversion.equivalencia}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
              <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-ink border-b border-surface-border pb-3">
                Resultados del Conversor
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Tasa Efectiva Anual
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoPorcentaje(conversion.tasaEfectivaAnual)}
                  </div>
                  <span className="text-[11px] text-ink-muted">
                    Rendimiento real anual tras capitalización
                  </span>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Tasa Periódica Nominal
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoPorcentaje(conversion.tasaPeriodicaNominal)}
                  </div>
                  <span className="text-[11px] text-ink-muted">
                    {tasaNominal}% ÷ {conversion.n} periodos
                  </span>
                </div>
                <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                  <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                    Tasa Efectiva Periódica
                  </span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                    {formatoPorcentaje(conversion.tasaEfectivaPeriodica)}
                  </div>
                  <span className="text-[11px] text-ink-muted">
                    Equivalente efectiva por periodo
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-terracotta-soft border border-terracotta/20 space-y-3">
                <div className="flex items-start gap-2">
                  <Sparkles size={14} className="text-terracotta-dark mt-0.5" />
                  <span className="text-xs text-terracotta-dark leading-relaxed">
                    A igual nominal, mayor frecuencia de capitalización implica una <strong className="font-serif">tasa efectiva anual más alta</strong>: el interés sobre interés se aplica más seguido.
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
