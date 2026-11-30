// src/components/calculadoras/CostosDepreciacionView.jsx
// Módulo de Costos y Depreciación: Punto de Equilibrio (CVU) y Depreciación NIIF PYMES Sección 17.
// Estética editorial Pinolero Learning.

import React, { useState } from 'react';
import {
  DollarSign,
  Percent,
  BarChart3,
  Truck,
  RefreshCw,
  Scale,
  Info,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import {
  round2,
  METODOS_DEPRECIACION,
  calcularPuntoEquilibrio,
  calcularDepreciacion,
} from '../../utils/calculadoras/costosDepreciacion';

const round2Local = (v) => Math.round((Number(v) || 0) * 100) / 100;

const SUBTABS = [
  { id: 'cvp', label: '1. Punto de Equilibrio (CVU)', desc: 'Costo-Volumen-Utilidad' },
  { id: 'depreciacion', label: '2. Depreciación P.P.E.', desc: 'NIIF PYMES Sección 17' },
];

const formatoMonedaC = (v) => {
  const num = Number(v) || 0;
  return new Intl.NumberFormat('es-NI', {
    style: 'currency',
    currency: 'NIO',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num).replace('NIO', 'C$');
};

const formatoNumero = (v, d = 2) =>
  new Intl.NumberFormat('es-NI', { minimumFractionDigits: d, maximumFractionDigits: d }).format(
    Number(v) || 0,
  );

const formatoPorcentaje = (v) => `${formatoNumero(Number(v) || 0)}%`;

export default function CostosDepreciacionView() {
  const [activeSub, setActiveSub] = useState('cvp');

  // =========================================================================
  // SUB-TAB 1: PUNTO DE EQUILIBRIO (CVU)
  // =========================================================================
  const [precioVenta, setPrecioVenta] = useState('100');
  const [costoVariable, setCostoVariable] = useState('40');
  const [costosFijos, setCostosFijos] = useState('60000');
  const [utilidadDeseada, setUtilidadDeseada] = useState('0');

  const cvp = calcularPuntoEquilibrio({
    precioVentaUnitario: precioVenta,
    costoVariableUnitario: costoVariable,
    costosFijosTotales: costosFijos,
    utilidadDeseada,
  });

  // =========================================================================
  // SUB-TAB 2: DEPRECIACIÓN
  // =========================================================================
  const [nombreActivo, setNombreActivo] = useState('Camión de reparto');
  const [costoAdquisicion, setCostoAdquisicion] = useState('500000');
  const [valorResidual, setValorResidual] = useState('50000');
  const [vidaUtil, setVidaUtil] = useState('5');
  const [metodo, setMetodo] = useState('linea_recta');
  const [capacidadTotal, setCapacidadTotal] = useState('100000');
  const [produccionPeriodo, setProduccionPeriodo] = useState('22000');

  const dep = calcularDepreciacion({
    nombreActivo,
    costoAdquisicion,
    valorResidual,
    vidaUtil,
    metodo,
    capacidadTotal,
    produccionPeriodo,
  });

  return (
    <div className="space-y-6 pb-24">
      {/* Encabezado de categoría */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-forest-soft text-forest-dark flex items-center justify-center">
            <BarChart3 size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
            Costos y Depreciación • Nicaragua
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink">
          Modelo CVU y Depreciación P.P.E.
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Calcula el punto de equilibrio (unidades y córdobas) bajo el modelo Costo-Volumen-Utilidad
          y genera tablas de depreciación de Propiedad, Planta y Equipo bajo NIIF para PYMES
          Sección 17 (Línea Recta, Suma de Dígitos, Unidades Producidas). 100% offline.
        </p>
      </div>

      {/* Selector de sub-pestañas */}
      <div className="bg-surface p-1.5 rounded-2xl border border-surface-border shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-1">
        {SUBTABS.map((st) => (
          <button
            key={st.id}
            onClick={() => setActiveSub(st.id)}
            type="button"
            className={`p-2.5 rounded-xl text-center transition-all ${
              activeSub === st.id
                ? 'bg-forest text-white font-bold shadow-xs'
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
      {/* SUB-TAB 1: PUNTO DE EQUILIBRIO (CVU) */}
      {/* =================================================================== */}
      {activeSub === 'cvp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Entradas */}
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <DollarSign size={18} className="text-forest-dark" />
                <span>Datos del Modelo CVU</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Precio de Venta Unitario:</span>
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
                  value={precioVenta}
                  onChange={(e) => setPrecioVenta(e.target.value)}
                  placeholder="Ej. 100"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Costo Variable Unitario:</span>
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
                  value={costoVariable}
                  onChange={(e) => setCostoVariable(e.target.value)}
                  placeholder="Ej. 40"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Costos Fijos Totales del Periodo:</span>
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
                  value={costosFijos}
                  onChange={(e) => setCostosFijos(e.target.value)}
                  placeholder="Ej. 60,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Utilidad Operativa Deseada:</span>
                <span className="text-[11px] text-ink-muted font-normal">C$ (opcional)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  C$
                </span>
                <input
                  type="number"
                  step="any"
                  min="0"
                  value={utilidadDeseada}
                  onChange={(e) => setUtilidadDeseada(e.target.value)}
                  placeholder="Ej. 0"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
              <p className="text-[11px] text-ink-muted">
                Deja en 0 para calcular solo el punto de equilibrio sin utilidad objetivo.
              </p>
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-7 space-y-4">
            {/* Alerta de validación */}
            {!cvp.esValido && (
              <div className="p-4 rounded-2xl border border-terracotta/30 bg-terracotta-soft space-y-3">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 text-terracotta-dark">⚠️</span>
                  <div>
                    <div className="font-serif font-bold text-sm text-terracotta-dark uppercase tracking-wider">
                      Margen de Contribución Negativo o Cero
                    </div>
                    <p className="text-xs text-terracotta-dark leading-relaxed">
                      El Precio de Venta Unitario ({formatoMonedaC(
                        cvp.precioVentaUnitario,
                      )}) es menor o igual al Costo Variable Unitario ({formatoMonedaC(
                        cvp.costoVariableUnitario,
                      )}). El margen de contribución es {formatoMonedaC(
                        cvp.margenUnitario,
                      )}, por lo tanto <strong className="font-serif text-ink">no es posible alcanzar el punto de equilibrio</strong>. Cada unidad vendida aumenta la pérdida.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {cvp.esValido && (
              <>
                {/* Tarjetas de resultados */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Margen de Contribución Unitario
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                      {formatoMonedaC(cvp.margenUnitario)}
                    </div>
                  </div>
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Razón de Margen de Contribución
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary">
                      {formatoPorcentaje(cvp.razonMargen)}
                    </div>
                  </div>
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-forest-soft border border-forest/20 space-y-2">
                    <span className="text-[11px] text-forest-dark uppercase tracking-wider font-bold">
                      Punto de Equilibrio (Unidades)
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                      {formatoNumero(cvp.puntoEquilibrioUnidadesEnteras, 0)}
                    </div>
                    <span className="text-[11px] text-ink-muted">
                      Exacto: {formatoNumero(cvp.puntoEquilibrioUnidadesDecimal)} unidades
                    </span>
                  </div>
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-forest-soft border border-forest/20 space-y-2">
                    <span className="text-[11px] text-forest-dark uppercase tracking-wider font-bold">
                      Punto de Equilibrio (C$)
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                      {formatoMonedaC(cvp.puntoEquilibrioCordobas)}
                    </div>
                  </div>
                </div>

                {/* Meta con utilidad deseada */}
                <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-surface-border pb-2">
                    <h5 className="font-serif font-bold text-xs text-ink">
                      Meta con Utilidad Deseada
                    </h5>
                    <span className="text-[10px] font-mono text-ink-muted">
                      Utilidad objetivo: {formatoMonedaC(cvp.utilidadDeseada)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0 overflow-hidden p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                      <span className="text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                        Unidades Necesarias
                      </span>
                      <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                        {formatoNumero(cvp.metaUtilidadUnidadesEnteras, 0)}
                      </div>
                    </div>
                    <div className="min-w-0 overflow-hidden p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                      <span className="text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                        Ventas en C$ Necesarias
                      </span>
                      <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                        {formatoMonedaC(cvp.metaUtilidadCordobas)}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-muted">
                    Para lograr una utilidad de {formatoMonedaC(cvp.utilidadDeseada)}, se requieren{' '}
                    {formatoNumero(cvp.metaUtilidadUnidadesEnteras, 0)} unidades y ventas de{' '}
                    {formatoMonedaC(cvp.metaUtilidadCordobas)}.
                  </p>
                </div>

                {/* Estado de Resultados de Comprobación */}
                <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-surface-border pb-2">
                    <h5 className="font-serif font-bold text-xs text-ink">
                      Estado de Resultados de Comprobación
                    </h5>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono border-collapse">
                      <thead>
                        <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                          <th className="text-left py-2 px-4">Concepto</th>
                          <th className="text-right py-2 px-4">Unidades</th>
                          <th className="text-right py-2 px-4">C$</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-border">
                        <tr>
                          <td className="py-2 px-4 text-ink">Ventas</td>
                          <td className="py-2 px-4 text-right font-bold text-ink">
                            {formatoNumero(cvp.puntoEquilibrioUnidadesEnteras, 0)}
                          </td>
                          <td className="py-2 px-4 text-right font-bold text-ink">
                            {formatoMonedaC(
                              cvp.puntoEquilibrioUnidadesEnteras * cvp.precioVentaUnitario,
                            )}
                          </td>
                        </tr>
                        <tr className="text-terracotta">
                          <td className="py-2 px-4 text-ink">(-) Costos Variables Totales</td>
                          <td className="py-2 px-4 text-right font-bold text-terracotta">
                            {formatoNumero(cvp.puntoEquilibrioUnidadesEnteras, 0)}
                          </td>
                          <td className="py-2 px-4 text-right font-bold text-terracotta">
                            {formatoMonedaC(
                              cvp.puntoEquilibrioUnidadesEnteras * cvp.costoVariableUnitario,
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 px-4 text-ink font-bold">= Margen de Contribución Total</td>
                          <td className="py-2 px-4 text-right"></td>
                          <td className="py-2 px-4 text-right font-bold text-forest-dark">
                            {formatoMonedaC(
                              cvp.puntoEquilibrioUnidadesEnteras * cvp.margenUnitario,
                            )}
                          </td>
                        </tr>
                        <tr className="text-terracotta">
                          <td className="py-2 px-4 text-ink">(-) Costos Fijos Totales</td>
                          <td className="py-2 px-4 text-right"></td>
                          <td className="py-2 px-4 text-right font-bold text-terracotta">
                            {formatoMonedaC(cvp.costosFijosTotales)}
                          </td>
                        </tr>
                        <tr className="text-forest-dark">
                          <td className="py-2 px-4 text-ink font-bold">= Utilidad Operativa</td>
                          <td className="py-2 px-4 text-right"></td>
                          <td className="py-2 px-4 text-right font-bold text-forest-dark">
                            {formatoMonedaC(
                              cvp.puntoEquilibrioUnidadesEnteras * cvp.margenUnitario -
                                cvp.costosFijosTotales,
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-ink-muted italic">
                    En el punto de equilibrio: Ventas − Costos Variables − Costos Fijos = C$ 0.00.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: DEPRECIACIÓN P.P.E. */}
      {/* =================================================================== */}
      {activeSub === 'depreciacion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Entradas */}
          <div className="lg:col-span-5 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                <Truck size={18} className="text-forest-dark" />
                <span>Datos del Activo Fijo</span>
              </h3>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink block">Nombre o Descripción del Activo:</label>
              <input
                type="text"
                value={nombreActivo}
                onChange={(e) => setNombreActivo(e.target.value)}
                placeholder="Ej. Camión de reparto"
                className="w-full pl-4 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Costo de Adquisición:</span>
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
                  value={costoAdquisicion}
                  onChange={(e) => setCostoAdquisicion(e.target.value)}
                  placeholder="Ej. 500,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Valor Residual / Salvamento:</span>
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
                  value={valorResidual}
                  onChange={(e) => setValorResidual(e.target.value)}
                  placeholder="Ej. 50,000"
                  className="w-full pl-10 pr-4 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Vida Útil (años):</span>
                <span className="text-[11px] text-ink-muted font-normal">ej. 5 años</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="1"
                  min="1"
                  value={vidaUtil}
                  onChange={(e) => setVidaUtil(e.target.value)}
                  placeholder="Ej. 5"
                  className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                  años
                </span>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-surface-border">
              <label className="text-xs font-semibold text-ink block">Método de Depreciación NIIF:</label>
              <div className="grid grid-cols-1 gap-2 text-xs">
                {METODOS_DEPRECIACION.map((m) => (
                  <button
                    key={m.valor}
                    type="button"
                    onClick={() => setMetodo(m.valor)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      metodo === m.valor
                        ? 'border-forest bg-forest-soft text-forest-dark font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">{m.etiqueta}</div>
                  </button>
                ))}
              </div>
            </div>

            {metodo === 'unidades_producidas' && (
              <>
                <div className="space-y-1 pt-2 border-t border-surface-border">
                  <label className="text-xs font-semibold text-ink flex items-center justify-between">
                    <span>Capacidad Total Estimada:</span>
                    <span className="text-[11px] text-ink-muted font-normal">unidades / km / horas</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={capacidadTotal}
                      onChange={(e) => setCapacidadTotal(e.target.value)}
                      placeholder="Ej. 100,000"
                      className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink flex items-center justify-between">
                    <span>Producción del Periodo Actual:</span>
                    <span className="text-[11px] text-ink-muted font-normal">unidades / km / horas</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={produccionPeriodo}
                      onChange={(e) => setProduccionPeriodo(e.target.value)}
                      placeholder="Ej. 22,000"
                      className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/20"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Resultados y Tabla */}
          <div className="lg:col-span-7 space-y-4">
            {!dep.esValido && (
              <div className="p-4 rounded-2xl border border-terracotta/30 bg-terracotta-soft space-y-3">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 text-terracotta-dark">⚠️</span>
                  <div>
                    <div className="font-serif font-bold text-sm text-terracotta-dark uppercase tracking-wider">
                      Datos Inválidos
                    </div>
                    <p className="text-xs text-terracotta-dark leading-relaxed">
                      El Costo de Adquisición debe ser mayor al Valor Residual y la Vida Útil debe ser mayor a 0 años.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {dep.esValido && (
              <>
                {/* Tarjetas de resultados */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Importe Depreciable
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                      {formatoMonedaC(dep.importeDepreciable)}
                    </div>
                  </div>
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Depreciación Año 1
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                      {formatoMonedaC(dep.depreciacionAño1)}
                    </div>
                  </div>
                  <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
                    <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                      Cuota Mensual Promedio
                    </span>
                    <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary">
                      {formatoMonedaC(dep.cuotaMensualPromedio)}
                    </div>
                  </div>
                </div>

                {/* Tabla de Depreciación */}
                {metodo !== 'unidades_producidas' && (
                  <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                    <div className="flex items-center justify-between border-b border-surface-border pb-2">
                      <h5 className="font-serif font-bold text-xs text-ink">
                        Tabla de Depreciación ({dep.metodo === 'linea_recta' ? 'Línea Recta' : 'Suma de Dígitos'})
                      </h5>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs font-mono border-collapse">
                        <thead>
                          <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                            <th className="text-left py-2 px-4">Año</th>
                            <th className="text-right py-2 px-4">Depreciación Anual</th>
                            <th className="text-right py-2 px-4">Depreciación Acumulada</th>
                            <th className="text-right py-2 px-4">Valor en Libros Neto</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-border">
                          {dep.tabla.map((fila) => (
                            <tr key={fila.anio}>
                              <td className="py-2 px-4 text-ink font-bold">Año {fila.anio}</td>
                              <td className="py-2 px-4 text-right">{formatoMonedaC(fila.depreciacionAnual)}</td>
                              <td className="py-2 px-4 text-right">{formatoMonedaC(fila.depreciacionAcumulada)}</td>
                              <td className="py-2 px-4 text-right font-bold text-ink">
                                {formatoMonedaC(fila.valorLibros)}
                              </td>
                            </tr>
                          ))}
                          <tr className="pt-2 font-bold border-t border-surface-border">
                            <td className="py-1 px-2" colSpan={2}>
                              Total
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">
                              {formatoMonedaC(dep.importeDepreciable)}
                            </td>
                            <td className="py-1 px-2 text-right font-mono text-forest-dark">
                              {formatoMonedaC(dep.valorResidual)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      Al final de la vida útil, el Valor en Libros Neto coincide exactamente con el Valor Residual ({formatoMonedaC(dep.valorResidual)}).
                    </p>
                  </div>
                )}

                {metodo === 'unidades_producidas' && (
                  <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                    <div className="flex items-center justify-between border-b border-surface-border pb-2">
                      <h5 className="font-serif font-bold text-xs text-ink">
                        Depreciación por Unidades Producidas
                      </h5>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="min-w-0 overflow-hidden p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                        <span className="text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                          Costo por Unidad / km
                        </span>
                        <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                          {dep.tabla.length > 0
                            ? formatoMonedaC(dep.tabla[0].depreciacionAnual / dep.produccionPeriodo)
                            : formatoMonedaC(0)}
                        </div>
                      </div>
                      <div className="min-w-0 overflow-hidden p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                        <span className="text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                          Depreciación del Periodo
                        </span>
                        <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-forest-dark">
                          {formatoMonedaC(dep.depreciacionAño1)}
                        </div>
                      </div>
                      <div className="min-w-0 overflow-hidden p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                        <span className="text-[10px] text-ink-muted uppercase tracking-wider font-bold">
                          Valor en Libros Neto
                        </span>
                        <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink">
                          {formatoMonedaC(dep.valorLibrosFinal)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Asiento Contable */}
                <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
                  <div className="flex items-center justify-between border-b border-surface-border pb-3">
                    <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
                      <Scale size={16} className="text-amber-dark" />
                      <span>Asiento Contable Sugerido (Catálogo NIC)</span>
                    </h4>
                    <span className="text-[10px] font-bold text-forest-dark bg-forest-soft px-2 py-0.5 rounded">
                      Depreciación del Periodo
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-muted">
                    Se registra el gasto por depreciación del periodo contra la depreciación acumulada del activo fijo.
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
                          <td className="py-1 px-2 font-mono text-ink font-bold">52161</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Gasto por Depreciación de P.P.E.</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Gasto del periodo)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">
                            {formatoMonedaC(dep.depreciacionAño1)}
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">—</td>
                        </tr>
                        <tr className="border-b border-surface-border/50">
                          <td className="py-1 px-2 font-mono text-ink font-bold">12191</td>
                          <td className="py-1 px-2 text-ink">
                            <div>Depreciación Acumulada de P.P.E.</div>
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">(Contra cuenta del activo)</div>
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">—</td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">
                            {formatoMonedaC(dep.depreciacionAño1)}
                          </td>
                        </tr>
                        <tr className="pt-2 font-bold border-t border-surface-border">
                          <td className="py-1 px-2" colSpan={2}>
                            Total (C$)
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-forest-dark">
                            {formatoMonedaC(dep.depreciacionAño1)}
                          </td>
                          <td className="py-1 px-2 text-right font-mono text-terracotta">
                            {formatoMonedaC(dep.depreciacionAño1)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="pt-3 border-t border-surface-border space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 text-forest-dark">📋</span>
                      <div className="space-y-1 text-xs text-ink-light leading-relaxed font-serif">
                        <div className="p-3 rounded-xl bg-paper border border-surface-border space-y-1">
                          <span className="text-[10px] text-forest-dark font-bold block mb-1">
                            Base Normativa:
                          </span>
                          <span className="text-[11px] text-ink">
                            NIIF para PYMES Sección 17 (párr. 17.16 - 17.23). La depreciación inicia cuando el
                            activo está disponible para su uso y se asigna de forma sistemática sobre su vida útil.
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-terracotta-soft border border-terracotta/30 space-y-1">
                          <span className="text-[10px] text-terracotta-dark font-bold block mb-1">
                            Nota Fiscal (Ley 822):
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            El exceso de depreciación contable sobre las tasas máximas del Art. 39 LCT y su
                            Reglamento no es deducible del IR y genera diferencia temporaria (Activo / Pasivo por Impuesto Diferido, NIC 12 / Sección 29).
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
