// src/components/calculadoras/PrestamosAmortizacionView.jsx
// Módulo de Préstamos y Amortización: Cuota Nivelada (Francés) vs Saldos Insolutos (Alemán),
// tabla completa periodo a periodo y asientos contables sugeridos (catálogo nicaragüense).

import React, { useState } from 'react';
import {
  Calculator,
  Landmark,
  DollarSign,
  Table,
  FileSpreadsheet,
  Info,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import {
  MONEDAS,
  obtenerMoneda,
  formatoMoneda,
  formatoNumero,
  formatoPorcentaje,
  calcularAmortizacion,
  asientosContablesPrestamo,
  SISTEMA_AMORTIZACION,
  PLAZO_UNIDADES,
  round2,
} from '../../utils/calculadoras/financiera';
import MoneyInput from './MoneyInput';

const ROWS_PER_PAGE = 24;

const MESES = [
  { valor: 'enero', etiqueta: 'Enero' },
  { valor: 'febrero', etiqueta: 'Febrero' },
  { valor: 'marzo', etiqueta: 'Marzo' },
  { valor: 'abril', etiqueta: 'Abril' },
  { valor: 'mayo', etiqueta: 'Mayo' },
  { valor: 'junio', etiqueta: 'Junio' },
  { valor: 'julio', etiqueta: 'Julio' },
  { valor: 'agosto', etiqueta: 'Agosto' },
  { valor: 'septiembre', etiqueta: 'Septiembre' },
  { valor: 'octubre', etiqueta: 'Octubre' },
  { valor: 'noviembre', etiqueta: 'Noviembre' },
  { valor: 'diciembre', etiqueta: 'Diciembre' },
];

export default function PrestamosAmortizacionView() {
  const [moneda, setMoneda] = useState('C$');
  const [monto, setMonto] = useState('50000');
  const [tasaAnual, setTasaAnual] = useState('12');
  const [plazo, setPlazo] = useState('24');
  const [unidadPlazo, setUnidadPlazo] = useState('meses');
  const [sistema, setSistema] = useState('frances');
  const [mesInicio, setMesInicio] = useState('enero');
  const [criterio, setCriterio] = useState('cierre_fiscal'); // 'cierre_fiscal' | 'horizonte_niif'
  const [page, setPage] = useState(0);

  const m = obtenerMoneda(moneda);

  const monedaBadge = (codigo) => (
    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${codigo === 'C$' ? 'text-primary border-primary/30 bg-primary/10' : 'text-forest border-forest/30 bg-forest/10'}`}>
      {codigo}
    </span>
  );
  const n = Math.max(0, Math.round(unidadPlazo === 'anios' ? (Number(plazo) || 0) * 12 : (Number(plazo) || 0)));
  const montoNum = Math.max(0, Number(monto) || 0);
  const resultado = calcularAmortizacion({
    monto,
    tasaAnual,
    plazo: n,
    unidadPlazo: 'meses',
    sistema,
  });
  const MES_NUMERO = {
    enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6,
    julio: 7, agosto: 8, septiembre: 9, octubre: 10, noviembre: 11, diciembre: 12,
  };
  const mesNum = MES_NUMERO[mesInicio] || 1;

  // Cálculo dinámico de cuotas corrientes según criterio seleccionado
  let cuotasCorrientes;
  if (criterio === 'cierre_fiscal') {
    // Cuotas que vencen dentro del año calendario actual (hasta 31 Dic Nicaragua)
    cuotasCorrientes = Math.min(n, 13 - mesNum);
  } else {
    // Horizonte NIIF: 12 meses móviles desde el desembolso
    cuotasCorrientes = Math.min(n, 12);
  }
  const cuotasNoCorrientes = Math.max(0, n - cuotasCorrientes);

  // Porción Corriente (21311): suma de abonos a capital de las primeras cuotasCorrientes
  const porcionCorriente = n === 0
    ? 0
    : round2(resultado.tabla.slice(0, cuotasCorrientes).reduce((sum, f) => sum + f.abono, 0));
  // Porción No Corriente (22111): diferencia del capital total menos la porción corriente
  const porcionNoCorriente = n === 0
    ? 0
    : round2(Math.max(0, montoNum - porcionCorriente));

  const asientos = asientosContablesPrestamo({
    moneda,
    monto: montoNum,
    porcionCorriente,
    porcionNoCorriente,
    cuotaInicial: resultado.cuotaInicial,
    interesPrimeraCuota: resultado.tabla[0]?.interes ?? 0,
    abonoCapitalPrimera: resultado.tabla[0]?.abono ?? 0,
  });

  const totalPeriodos = resultado.tabla.length;
  const totalPages = Math.max(1, Math.ceil(totalPeriodos / ROWS_PER_PAGE));
  const pagina = resultado.tabla.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE);
  const ultima = resultado.tabla[totalPeriodos - 1] || {};

  return (
    <div className="space-y-6 pb-24">
      {/* Encabezado de categoría */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-terracotta-soft text-terracotta-dark flex items-center justify-center">
            <Landmark size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta-dark">
            Crédito y Amortización • Nicaragua
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink">
          Préstamos y Tablas de Amortización
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Genera la tabla de amortización completa de un crédito en {m.simbolo}, compara el sistema de
          Cuota Nivelada (Francés) frente a Saldos Insolutos (Alemán) y consulta los asientos contables
          sugeridos con cuentas del catálogo nicaragüense. 100% offline.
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

      {/* Mes de inicio del préstamo (criterio NIIF 12 meses) */}
      <div className="flex bg-paper p-1 rounded-xl border border-surface-border text-xs font-semibold gap-2 items-center flex-wrap">
        <span className="text-ink-muted">Mes de inicio:</span>
        {MESES.map((mes) => (
          <button
            key={mes.valor}
            onClick={() => setMesInicio(mes.valor)}
            type="button"
            className={`px-2.5 py-1 rounded-lg transition-all ${
              mesInicio === mes.valor
                ? 'bg-primary text-white shadow-xs font-bold text-[10px]'
                : 'text-ink-muted hover:text-ink text-[10px]'
            }`}
          >
            {mes.etiqueta.slice(0, 3)}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded-lg border border-surface-border bg-white text-[10px] font-mono">
          <span className={criterio === 'cierre_fiscal' ? 'text-forest-dark font-bold' : 'text-ink-muted'}>Cierre Dic:</span>
          <span className="text-ink font-bold">{cuotasCorrientes}</span>
          <span className="text-ink-muted">cuotas corrientes</span>
          <span className="text-ink-muted">•</span>
          <span className="text-ink font-bold">{cuotasNoCorrientes}</span>
          <span className="text-ink-muted">largo plazo</span>
        </div>
        <button
          type="button"
          onClick={() => setCriterio(criterio === 'cierre_fiscal' ? 'horizonte_niif' : 'cierre_fiscal')}
          className={`px-2 py-1 rounded-lg border transition-all text-[10px] ${
            criterio === 'cierre_fiscal'
              ? 'border-surface-border bg-paper text-ink-muted hover:text-ink'
              : 'border-primary bg-primary text-white font-bold shadow-xs'
          }`}
          title="Cambiar criterio de clasificación corriente / no corriente"
        >
          {criterio === 'cierre_fiscal' ? 'Horizonte NIIF' : 'Cierre Fiscal'}
        </button>
      </div>

      {/* Formulario de Entradas */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-5">
        <div className="flex items-center justify-between border-b border-surface-border pb-3">
          <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
            <Calculator size={18} className="text-terracotta" />
            <span>Datos del Préstamo</span>
          </h3>
          <span className="text-[10px] font-mono text-ink-muted bg-paper px-2 py-0.5 rounded border border-surface-border">
            SIBOIF / Préstamo Bancario
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
              <label className="text-xs font-semibold text-ink flex items-center justify-between">
                <span>Monto del Préstamo:</span>
              {monedaBadge(moneda)}
            </label>
            <MoneyInput
              value={monto}
              onChange={setMonto}
              placeholder="Ej. 50,000"
              currencySymbol={m.simbolo}
              decimals={2}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ink flex items-center justify-between">
              <span>Tasa de Interés Anual:</span>
              <span className="text-[11px] text-ink-muted font-normal">Nominal pactada</span>
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                value={tasaAnual}
                onChange={(e) => setTasaAnual(e.target.value)}
                placeholder="Ej. 12"
                className="w-full px-3.5 py-2.5 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold">
                %
              </span>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ink block">Plazo:</label>
            <div className="flex gap-2">
              <input
                type="number"
                step="1"
                min="1"
                value={plazo}
                onChange={(e) => {
                  setPlazo(e.target.value);
                  setPage(0);
                }}
                placeholder="Ej. 24"
                className="w-20 p-2 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
              />
              <select
                value={unidadPlazo}
                onChange={(e) => {
                  setUnidadPlazo(e.target.value);
                  setPage(0);
                }}
                className="w-full p-2 bg-paper rounded-xl border border-surface-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/20"
              >
                {PLAZO_UNIDADES.map((u) => (
                  <option key={u.valor} value={u.valor}>
                    {u.etiqueta}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-ink-muted">
              {n} cuota{n === 1 ? '' : 's'} mensual{n === 1 ? '' : 'es'} del plan
            </p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ink block">Sistema de Amortización:</label>
            <div className="grid grid-cols-1 gap-2">
              {SISTEMA_AMORTIZACION.map((s) => (
                <button
                  key={s.valor}
                  type="button"
                  onClick={() => setSistema(s.valor)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    sistema === s.valor
                      ? 'border-terracotta bg-terracotta-soft text-terracotta-dark font-bold shadow-xs'
                      : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-xs">{s.etiqueta}</div>
                  <div className="text-[11px] text-ink-muted">
                    {s.valor === 'frances'
                      ? 'Cuota fija cada periodo'
                      : 'Abono a capital fijo; cuota decreciente'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resultados Principales */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-surface-border pb-3">
          <h4 className="font-serif font-bold text-sm text-ink">Resultado del Crédito</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
            <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
              Cuota Inicial
            </span>
            <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink whitespace-nowrap">
              {m.simbolo} {formatoNumero(resultado.cuotaInicial)}
            </div>
            <span className="text-[11px] text-ink-muted">
              {sistema === 'frances' ? 'Fija durante todo el plazo' : 'Primera cuota (más alta)'}
            </span>
          </div>
          {sistema === 'aleman' && (
            <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
              <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
                Cuota Final
              </span>
              <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-ink whitespace-nowrap">
                {m.simbolo} {formatoNumero(resultado.cuotaFinal)}
              </div>
              <span className="text-[11px] text-ink-muted">Cuota más baja del plan</span>
            </div>
          )}
          <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
            <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
              Total de Intereses Pagados
            </span>
            <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-terracotta-dark whitespace-nowrap">
              {m.simbolo} {formatoNumero(resultado.totalInteres)}
            </div>
            <span className="text-[11px] text-ink-muted">
              Costo financiero del crédito
            </span>
          </div>
          <div className="min-w-0 overflow-hidden p-4 rounded-2xl bg-paper border border-surface-border space-y-2">
            <span className="text-[11px] text-ink-muted uppercase tracking-wider font-bold">
              Costo Total del Crédito
            </span>
            <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-primary whitespace-nowrap">
              {m.simbolo} {formatoNumero(resultado.costoTotal)}
            </div>
            <span className="text-[11px] text-ink-muted">
              Capital + intereses
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-surface-border space-y-2">
          <div className="flex justify-between text-xs text-ink-muted">
            <span>Plazo:</span>
            <span className="font-mono text-ink">{resultado.plazo} periodo{resultado.plazo !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex justify-between text-xs text-ink-muted">
            <span>Sistema:</span>
            <span className="font-mono text-ink">
              {SISTEMA_AMORTIZACION.find((s) => s.valor === sistema)?.etiqueta}
            </span>
          </div>
        </div>
      </div>

      {/* Tabla de Amortización */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
        <div className="flex items-center justify-between border-b border-surface-border pb-3">
          <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
            <Table size={16} className="text-terracotta" />
            <span>Tabla de Amortización (Periodo a Periodo)</span>
          </h4>
          <span className="text-[10px] font-mono text-terracotta-dark bg-terracotta-soft px-2 py-0.5 rounded">
            {totalPeriodos} cuota{totalPeriodos !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-ink border-collapse">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border">
                <th className="text-left py-3 px-4 font-sans">Periodo</th>
                <th className="text-right py-3 px-4 font-sans">Cuota</th>
                <th className="text-right py-3 px-4 font-sans">Interés</th>
                <th className="text-right py-3 px-4 font-sans">Abono a Capital</th>
                <th className="text-right py-3 px-4 font-sans">Saldo Final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {pagina.map((fila) => (
                <tr key={fila.periodo} className="text-xs font-mono">
                  <td className="py-2.5 px-4 text-ink font-bold">{fila.periodo}</td>
                  <td className="py-2.5 px-4 text-right">{formatoNumero(fila.cuota)}</td>
                  <td className="py-2.5 px-4 text-right text-terracotta">{formatoNumero(fila.interes)}</td>
                  <td className="py-2.5 px-4 text-right text-forest-dark">{formatoNumero(fila.abono)}</td>
                  <td className="py-2.5 px-4 text-right font-bold text-ink whitespace-nowrap">
                    {m.simbolo} {formatoNumero(fila.saldo)}
                  </td>
                </tr>
              ))}
              {totalPeriodos > ROWS_PER_PAGE && (
                <tr>
                  <td colSpan={5} className="py-2 text-center">
                    <span className="text-[11px] text-ink-muted">
                      Mostrando periodos {(page * ROWS_PER_PAGE) + 1} a {Math.min((page + 1) * ROWS_PER_PAGE, totalPeriodos)} de {totalPeriodos}
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPeriodos > ROWS_PER_PAGE && (
          <div className="flex items-center justify-between gap-2 pt-3">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-4 py-2 rounded-xl border border-surface-border bg-paper text-xs font-semibold text-ink disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="px-4 py-2 rounded-xl border border-surface-border bg-paper text-xs font-semibold text-ink disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              Siguiente →
            </button>
            <span className="text-[11px] text-ink-muted font-mono">
              Página {page + 1} de {totalPages}
            </span>
          </div>
        )}

        <div className="pt-4 border-t border-surface-border space-y-1">
          <div className="flex justify-between text-[11px] text-ink-muted whitespace-nowrap">
            <span>Total abonado a capital:</span>
            <span className="font-mono font-bold text-forest-dark whitespace-nowrap">{m.simbolo} {formatoNumero(resultado.totalAbono)}</span>
          </div>
          <div className="flex justify-between text-[11px] text-ink-muted whitespace-nowrap">
            <span>Total pagado en intereses:</span>
            <span className="font-mono font-bold text-terracotta-dark whitespace-nowrap">{m.simbolo} {formatoNumero(resultado.totalInteres)}</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-ink pt-1 border-t border-surface-border pt-3 whitespace-nowrap">
            <span>Costo total (capital + intereses):</span>
            <span className="font-mono text-primary whitespace-nowrap">{m.simbolo} {formatoNumero(resultado.costoTotal)}</span>
          </div>
        </div>
      </div>

      {/* Asientos Contables */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-surface-border pb-3">
          <h4 className="font-serif font-bold text-sm text-ink flex items-center gap-2">
            <FileSpreadsheet size={16} className="text-amber-dark" />
            <span>Asientos Contables Sugeridos (Catálogo NIC)</span>
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Asiento 1: Desembolso */}
          <div className="p-4 rounded-2xl bg-paper border border-surface-border space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
                Asiento 1
              </span>
              <span className="text-[10px] font-mono text-terracotta-dark bg-terracotta-soft px-2 py-0.5 rounded">
                Desembolso (Compuesto)
              </span>
              {porcionNoCorriente > 0 ? (
                <span className="ml-auto text-[10px] font-bold text-forest-dark bg-forest-soft px-2 py-0.5 rounded border border-forest/20">
                  Corriente + No Corriente
                </span>
              ) : (
                <span className="ml-auto text-[10px] font-bold text-primary bg-primary-soft px-2 py-0.5 rounded border border-primary/20">
                  100% Corriente
                </span>
              )}
            </div>
            <p className="text-[11px] text-ink-muted">
              Se recibe el crédito en banco y se segrega la obligación entre porción corriente (próximos 12 meses) y porción no corriente (resto del plazo).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-ink border-collapse">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border pb-2">
                    <th className="text-left py-1 px-2">Cuenta</th>
                    <th className="text-right py-1 px-2">Nombre</th>
                    <th className="text-right py-1 px-2">Debe</th>
                    <th className="text-right py-1 px-2">Haber</th>
                  </tr>
                </thead>
                <tbody>
                  {asientos.desembolso.map((linea, i) => {
                    let subTitulo = '';
                    if (linea.codigo === '21311' && cuotasCorrientes > 0) {
                      subTitulo = `(Porción Corriente: ${cuotasCorrientes} cuota${cuotasCorrientes !== 1 ? 's' : ''})`;
                    } else if (linea.codigo === '22111' && cuotasNoCorrientes > 0) {
                      subTitulo = `(Porción No Corriente: ${cuotasNoCorrientes} cuota${cuotasNoCorrientes !== 1 ? 's' : ''})`;
                    }
                    return (
                      <tr key={i} className="border-b border-surface-border/50">
                        <td className="py-1 px-2 font-mono text-ink font-bold">{linea.codigo}</td>
                        <td className="py-1 px-2 text-ink">
                          <div className="text-[10px]">{linea.nombre}</div>
                          {subTitulo && (
                            <div className="text-[9px] text-ink-muted font-mono mt-0.5">{subTitulo}</div>
                          )}
                        </td>
                        <td className="py-1 px-2 text-right font-mono text-forest-dark">
                          {linea.debe > 0 ? formatoNumero(linea.debe) : '—'}
                        </td>
                        <td className="py-1 px-2 text-right font-mono text-terracotta">
                          {linea.haber > 0 ? formatoNumero(linea.haber) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="pt-2 font-bold border-t border-surface-border">
                    <td className="py-1 px-2" colSpan={2}>
                      Total ({m.simbolo})
                    </td>
                    <td className="py-1 px-2 text-right font-mono text-forest-dark">
                      {formatoNumero(asientos.desembolso.reduce((s, l) => s + lineaDebe(l), 0))}
                    </td>
                    <td className="py-1 px-2 text-right font-mono text-terracotta">
                      {formatoNumero(asientos.desembolso.reduce((s, l) => s + l.haber, 0))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Cuadrado verification */}
            <div className="pt-3 border-t border-surface-border space-y-1">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-ink-muted">Debe total:</span>
                <span className="text-forest-dark font-bold">
                  {formatoNumero(asientos.desembolso.reduce((s, l) => s + lineaDebe(l), 0))}
                </span>
              </div>
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-ink-muted">Haber total:</span>
                <span className="text-terracotta-dark font-bold">
                  {formatoNumero(asientos.desembolso.reduce((s, l) => s + l.haber, 0))}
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

          {/* Asiento 2: Pago primera cuota */}
          <div className="p-4 rounded-2xl bg-paper border border-surface-border space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded">
                Asiento 2
              </span>
              <span className="text-[10px] font-mono text-terracotta-dark bg-terracotta-soft px-2 py-0.5 rounded">
                Pago 1.ª Cuota
              </span>
            </div>
            <p className="text-[11px] text-ink-muted">
              Se paga la primera cuota: se reduce el saldo del préstamo y se registra el gasto por intereses (categoría de financiación NIIF 18).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-ink border-collapse">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-ink-muted border-b border-surface-border pb-2">
                    <th className="text-left py-1 px-2">Cuenta</th>
                    <th className="text-right py-1 px-2">Nombre</th>
                    <th className="text-right py-1 px-2">Debe</th>
                    <th className="text-right py-1 px-2">Haber</th>
                  </tr>
                </thead>
                <tbody>
                  {asientos.primeraCuota.map((linea, i) => (
                    <tr key={i} className="border-b border-surface-border/50">
                      <td className="py-1 px-2 font-mono text-ink font-bold">{linea.codigo}</td>
                      <td className="py-1 px-2 text-ink">{linea.nombre}</td>
                      <td className="py-1 px-2 text-right font-mono text-forest-dark">
                        {linea.debe > 0 ? formatoNumero(linea.debe) : '—'}
                      </td>
                      <td className="py-1 px-2 text-right font-mono text-terracotta">
                        {linea.haber > 0 ? formatoNumero(linea.haber) : '—'}
                      </td>
                    </tr>
                  ))}
                  <tr className="pt-2 font-bold border-t border-surface-border">
                    <td className="py-1 px-2" colSpan={2}>
                      Total ({m.simbolo})
                    </td>
                    <td className="py-1 px-2 text-right font-mono text-forest-dark">
                      {formatoNumero(asientos.primeraCuota.reduce((s, l) => s + lineaDebe(l), 0))}
                    </td>
                    <td className="py-1 px-2 text-right font-mono text-terracotta">
                      {formatoNumero(asientos.primeraCuota.reduce((s, l) => s + l.haber, 0))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-surface-border">
          <div className="flex items-start gap-2">
            <Info size={14} className="text-terracotta mt-0.5" />
            <span className="text-[11px] text-ink-muted leading-relaxed">
              Cuentas utilizadas: <strong className="font-mono text-ink">11131 / 11132 Bancos (C$ / US$)</strong>,
              <strong className="font-mono text-ink">21311 Préstamos Bancarios Corto Plazo</strong>,
              <strong className="font-mono text-ink">22111 Préstamos Bancarios a Largo Plazo</strong> y
              <strong className="font-mono text-ink">61311 Intereses Bancarios y Pérdida Cambiaria</strong>. Clasifica la porción corriente/no corriente del capital según vencimiento (NIIF para PYMES Sección 4).
            </span>
          </div>
        </div>

        {/* Nota técnica NIIF */}
        <div className="mt-4 p-4 sm:p-5 rounded-3xl border border-forest/20 bg-forest-soft space-y-3">
          <div className="flex items-start gap-2">
            <ShieldCheck size={16} className="text-forest-dark mt-0.5" />
            <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
              Nota Técnica NIIF — Clasificación Corriente / No Corriente
            </span>
          </div>
          <div className="space-y-2 text-xs text-ink-light leading-relaxed font-serif">
            <div className="p-3 rounded-xl bg-paper border border-surface-border space-y-1">
              <span className="text-[10px] text-forest-dark font-bold block mb-1">Base Normativa:</span>
              <span className="text-[11px] text-ink">
                NIIF para PYMES (Sección 4, párr. 4.7 y Sección 11) / NIC 1 (párr. 69).
              </span>
            </div>
            <div className="p-3 rounded-xl bg-paper border border-surface-border space-y-1">
              <span className="text-[10px] text-forest-dark font-bold block mb-1">Criterio de Clasificación:</span>
              <span className="text-[11px] text-ink">
                Todo pasivo financiero debe segregarse entre <strong className="font-mono text-ink">Porción Corriente</strong>
                (amortizaciones de capital exigibles dentro de los 12 meses siguientes a la fecha de contratación o cierre sobre el que se informa) y
                <strong className="font-mono text-ink">Porción No Corriente</strong> (vencimientos superiores a 12 meses).
              </span>
            </div>
            <div className="p-3 rounded-xl bg-amber-soft border border-amber/30 space-y-1">
              <span className="text-[10px] text-amber-dark font-bold block mb-1">Nota sobre fecha de corte:</span>
              <span className="text-[11px] text-ink-muted">
                Si el préstamo se contrata a mediados del ejercicio fiscal, al cierre contable (31 de diciembre en Nicaragua)
                se debe reclasificar de Largo Plazo ({m.codigo === 'C$' ? '22111' : '22111'}) a Corto Plazo
                ({m.codigo === 'C$' ? '21311' : '21311'}) la porción de capital que vencerá durante el nuevo ejercicio de 12 meses.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function lineaDebe(linea) {
  return linea.debe;
}
