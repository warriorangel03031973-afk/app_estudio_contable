// src/components/study/CalloutBox.jsx
// Cuadros destacados editoriales: "Base Legal Nica" y "Ojo Contable"

import React from 'react';
import { Scale, Lightbulb, AlertCircle } from 'lucide-react';
import LegalBadge from './LegalBadge';

export default function CalloutBox({ variante = "legal", titulo, texto, citas = [] }) {
  const isLegal = variante === "legal";

  return (
    <div
      className={`my-4 p-4 sm:p-5 rounded-2xl border transition-all ${
        isLegal
          ? 'bg-amber-50/70 border-amber-200/80 shadow-xs'
          : 'bg-emerald-50/70 border-emerald-200/80 shadow-xs'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
            isLegal
              ? 'bg-amber-100 text-amber-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {isLegal ? <Scale size={18} /> : <Lightbulb size={18} />}
        </span>

        <div className="flex-1">
          <h4
            className={`font-serif font-bold text-sm sm:text-base mb-1.5 flex items-center gap-2 ${
              isLegal ? 'text-amber-900' : 'text-emerald-950'
            }`}
          >
            {titulo || (isLegal ? "Base Legal en Nicaragua" : "Ojo Contable Nica")}
          </h4>

          <p className="text-xs sm:text-sm text-ink-light leading-relaxed whitespace-pre-line">
            {texto}
          </p>

          {/* Citas y Leyes tocables */}
          {citas && citas.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-amber-200/60 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Leyes Vinculadas:
              </span>
              {citas.map((citaId) => (
                <LegalBadge key={citaId} normaId={citaId} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
