// src/components/study/FinancialStatementTable.jsx
// Renderizador tabular profesional para Estados Financieros en casos prácticos

import React from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import { formatAccountingNumber } from '../../utils/accountingEngine';

export default function FinancialStatementTable({ estado }) {
  if (!estado) return null;

  const {
    empresa,
    titulo,
    periodo,
    moneda = 'Expresado en Córdobas - C$',
    col3Label = 'Parcial / Subtotal (C$)',
    col4Label = 'Total (C$)',
    filas = [],
    notas = [],
    verificacionCuadre = null,
  } = estado;

  const fmt = (val) => {
    if (val === null || val === undefined || val === '') return '';
    return formatAccountingNumber(val);
  };

  return (
    <div className="my-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Encabezado Formal del Estado Financiero */}
      <div className="px-5 py-4 border-b border-slate-200 text-center space-y-0.5 bg-white">
        <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900 uppercase tracking-wide">
          {empresa}
        </h4>
        <p className="font-serif font-bold text-xs sm:text-sm text-[#1A365D] uppercase">
          {titulo}
        </p>
        <p className="text-[11px] text-slate-600 font-medium">{periodo}</p>
        <p className="text-[10px] text-slate-500 italic">{moneda}</p>
      </div>

      {/* Tabla Contable Profesional */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs font-sans">
          <thead>
            <tr className="bg-[#1A365D] text-white font-serif text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-4 text-left">Cuenta / Concepto</th>
              <th className="py-2.5 px-3 text-center w-20">Nota</th>
              <th className="py-2.5 px-4 text-right w-32 sm:w-36">{col3Label}</th>
              <th className="py-2.5 px-4 text-right w-32 sm:w-36">{col4Label}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, idx) => {
              const { tipo = 'detalle', cuenta, nota, parcial, total } = fila;

              if (tipo === 'rubro') {
                return (
                  <tr
                    key={idx}
                    className="bg-[#F8FAFC] border-b border-slate-200 font-bold uppercase text-slate-800 tracking-wide"
                  >
                    <td colSpan={4} className="py-2 px-4 text-[11px]">
                      {cuenta}
                    </td>
                  </tr>
                );
              }

              if (tipo === 'subgrupo') {
                return (
                  <tr key={idx} className="font-bold text-slate-800">
                    <td colSpan={4} className="pt-2.5 pb-1 pr-4 pl-4">
                      {cuenta}
                    </td>
                  </tr>
                );
              }

              if (tipo === 'subtotal') {
                return (
                  <tr key={idx} className="font-bold text-slate-900 bg-slate-50/40">
                    <td className="py-2 pr-4 pl-4">{cuenta}</td>
                    <td className="py-2 px-3 text-center text-[11px] font-normal text-slate-500">
                      {nota || ''}
                    </td>
                    <td
                      className={`py-2 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                        parcial !== undefined && parcial !== null && parcial !== ''
                          ? 'border-t border-slate-400'
                          : ''
                      } ${Number(parcial) < 0 ? 'text-terracotta' : ''}`}
                    >
                      {fmt(parcial)}
                    </td>
                    <td
                      className={`py-2 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                        total !== undefined && total !== null && total !== ''
                          ? 'border-t border-slate-400'
                          : ''
                      } ${Number(total) < 0 ? 'text-terracotta' : ''}`}
                    >
                      {fmt(total)}
                    </td>
                  </tr>
                );
              }

              if (tipo === 'total') {
                return (
                  <tr key={idx} className="font-bold text-slate-900 bg-slate-100/70">
                    <td className="py-2.5 px-4 font-serif uppercase text-xs">{cuenta}</td>
                    <td className="py-2.5 px-3 text-center text-[11px] font-normal text-slate-500">
                      {nota || ''}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      {fmt(parcial)}
                    </td>
                    <td
                      className={`py-2.5 px-4 text-right font-mono tabular-nums border-t border-slate-400 border-b-4 border-double border-slate-800 ${
                        Number(total) < 0 ? 'text-terracotta' : 'text-slate-900'
                      }`}
                    >
                      {fmt(total)}
                    </td>
                  </tr>
                );
              }

              // 'detalle'
              return (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors text-slate-700">
                  <td className="py-1.5 pr-4 pl-8">{cuenta}</td>
                  <td className="py-1.5 px-3 text-center text-[11px] text-[#1A365D] font-medium">
                    {nota || ''}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                      Number(parcial) < 0 ? 'text-terracotta' : ''
                    }`}
                  >
                    {fmt(parcial)}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                      Number(total) < 0 ? 'text-terracotta' : ''
                    }`}
                  >
                    {fmt(total)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Badge de Verificación de Cuadre Exacto (Balance General) */}
      {verificacionCuadre && (
        <div className="mx-4 my-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-emerald-900">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span>VERIFICACIÓN DE CUADRE EXACTO</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums text-[11px] whitespace-nowrap">
            <span>
              Activo Total: <strong>C$ {fmt(verificacionCuadre.activoTotal)}</strong>
            </span>
            <span className="text-emerald-400">|</span>
            <span>
              Pasivo + Patrimonio: <strong>C$ {fmt(verificacionCuadre.pasivoPatrimonio)}</strong>
            </span>
            <span className="text-emerald-400">|</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-sans font-bold">
              Diferencia: C$ {fmt(verificacionCuadre.diferencia)} (Cuadrado)
            </span>
          </div>
        </div>
      )}

      {/* Bloque de Notas a los Estados Financieros */}
      {notas && notas.length > 0 && (
        <div className="px-5 py-4 bg-[#F8FAFC] border-t border-slate-200 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#1A365D] uppercase tracking-wide">
            <FileText size={14} />
            <span>Notas a los Estados Financieros</span>
          </div>
          <ul className="space-y-1 text-[11px] text-slate-600 leading-relaxed">
            {notas.map((n, i) => (
              <li key={i}>
                <strong className="text-slate-800">{n.numero}:</strong> {n.detalle}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
