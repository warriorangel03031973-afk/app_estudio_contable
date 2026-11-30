// src/components/study/AccountingEntry.jsx
// Visualizador de Asientos de Diario de Partida Doble y Cuentas T

import React, { useState } from 'react';
import { BookMarked, CheckCircle2, AlertTriangle, SplitSquareVertical } from 'lucide-react';
import { validateJournalEntry, formatAccountingNumber } from '../../utils/accountingEngine';

export default function AccountingEntry({ asiento = [], cuentasT = [], fecha = "01/Ene/2026", referencia = "Comprobante Diario" }) {
  const [verCuentasT, setVerCuentasT] = useState(false);

  // Regla 1: Validación estricta de Partida Doble (ABS(SUM(debe) - SUM(haber)) <= 0.01)
  const validacion = validateJournalEntry(asiento);
  const { valid: sumasIguales, totalDebe, totalHaber, diferencia, error: errorCuadre } = validacion;

  // Formateador contable estricto (miles, 2 decimales, negativos entre paréntesis)
  const formatCordobas = (val) => formatAccountingNumber(val, { showZero: false });

  return (
    <div className="my-4 rounded-2xl overflow-hidden border border-surface-border bg-surface shadow-book">
      {/* Barra superior del Asiento */}
      <div className="bg-primary/5 px-4 py-2.5 border-b border-surface-border flex items-center justify-between text-xs font-medium text-ink-light">
        <div className="flex items-center gap-2">
          <BookMarked size={14} className="text-primary" />
          <span className="font-semibold text-primary">{referencia}</span>
          <span className="text-ink-muted">• {fecha}</span>
        </div>

        {cuentasT && cuentasT.length > 0 && (
          <button
            onClick={() => setVerCuentasT(!verCuentasT)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-surface-border text-primary hover:bg-primary-soft transition-colors text-xs font-semibold"
          >
            <SplitSquareVertical size={13} />
            <span>{verCuentasT ? "Ver Asiento" : "Ver Cuentas T"}</span>
          </button>
        )}
      </div>

      {!verCuentasT ? (
        /* Vista Asiento de Diario Tabular */
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-paper border-b border-surface-border text-[11px] uppercase tracking-wider text-ink-muted">
                <th className="py-2.5 px-3 sm:px-4 font-bold text-ink">Código y Cuenta Contable</th>
                <th className="py-2.5 px-3 sm:px-4 text-right font-bold text-ink w-28 sm:w-36">Debe (C$)</th>
                <th className="py-2.5 px-3 sm:px-4 text-right font-bold text-ink w-28 sm:w-36">Haber (C$)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border/60">
              {asiento.map((fila, idx) => {
                const esAbono = Number(fila.haber) > 0;
                return (
                  <tr key={idx} className="hover:bg-paper/40 transition-colors">
                    <td className={`py-2 px-3 sm:px-4 text-ink font-medium ${esAbono ? 'pl-6 sm:pl-8 text-ink-light' : ''}`}>
                      {fila.cuenta}
                    </td>
                    <td className="py-2 px-3 sm:px-4 text-right tabular-nums font-mono text-xs sm:text-sm text-ink whitespace-nowrap">
                      {formatCordobas(fila.debe)}
                    </td>
                    <td className="py-2 px-3 sm:px-4 text-right tabular-nums font-mono text-xs sm:text-sm text-ink whitespace-nowrap">
                      {formatCordobas(fila.haber)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            {/* Pie de Sumas Iguales */}
            <tfoot>
              <tr className={`border-t-2 font-bold text-xs sm:text-sm ${sumasIguales ? 'bg-surface-muted/60 border-primary/20' : 'bg-terracotta-soft/40 border-terracotta'}`}>
                <td className={`py-2.5 px-3 sm:px-4 flex items-center gap-1.5 ${sumasIguales ? 'text-primary' : 'text-terracotta'}`}>
                  {sumasIguales ? (
                    <CheckCircle2 size={15} className="text-forest shrink-0" />
                  ) : (
                    <AlertTriangle size={15} className="text-terracotta shrink-0" />
                  )}
                  <span>
                    {sumasIguales
                      ? 'Sumas Iguales (Partida Doble)'
                      : `DESCUADRE DETECTADO (Dif: C$ ${formatAccountingNumber(diferencia)})`}
                  </span>
                </td>
                <td className={`py-2.5 px-3 sm:px-4 text-right tabular-nums font-mono font-bold whitespace-nowrap ${sumasIguales ? 'text-primary' : 'text-terracotta'}`}>
                  C$ {formatAccountingNumber(totalDebe)}
                </td>
                <td className={`py-2.5 px-3 sm:px-4 text-right tabular-nums font-mono font-bold whitespace-nowrap ${sumasIguales ? 'text-primary' : 'text-terracotta'}`}>
                  C$ {formatAccountingNumber(totalHaber)}
                </td>
              </tr>
              {!sumasIguales && errorCuadre && (
                <tr className="bg-terracotta-soft/20">
                  <td colSpan={3} className="py-2 px-3 sm:px-4 text-[11px] font-medium text-terracotta">
                    {errorCuadre}
                  </td>
                </tr>
              )}
            </tfoot>
          </table>
        </div>
      ) : (
        /* Vista Cuentas T Interactivas */
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-paper/40">
          {cuentasT.map((t, idx) => (
            <div key={idx} className="bg-surface rounded-xl border border-surface-border p-3 shadow-xs">
              <div className="text-center font-serif font-bold text-xs sm:text-sm text-primary pb-2 border-b-2 border-primary">
                {t.cuenta}
              </div>
              <div className="grid grid-cols-2 text-xs divide-x divide-surface-border min-h-[90px] pt-1">
                {/* Columna Debe */}
                <div className="pr-2 space-y-1">
                  <span className="block text-[10px] text-center text-ink-muted font-bold uppercase">Debe</span>
                  {t.debe && t.debe.map((val, i) => (
                    <div key={i} className="text-right font-mono tabular-nums text-ink whitespace-nowrap">
                      C$ {val}
                    </div>
                  ))}
                </div>
                {/* Columna Haber */}
                <div className="pl-2 space-y-1">
                  <span className="block text-[10px] text-center text-ink-muted font-bold uppercase">Haber</span>
                  {t.haber && t.haber.map((val, i) => (
                    <div key={i} className="text-right font-mono tabular-nums text-ink whitespace-nowrap">
                      C$ {val}
                    </div>
                  ))}
                </div>
              </div>
              {t.saldo && (
                <div className="mt-2 pt-2 border-t border-dashed border-surface-border text-center text-[11px] font-bold text-forest">
                  Saldo {t.saldo}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
