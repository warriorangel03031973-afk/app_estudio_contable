// src/components/study/LegalModal.jsx
// Modal / Drawer de consulta rápida para artículos y leyes nicaragüenses

import React from 'react';
import { X, Scale, BookOpen, AlertTriangle, Bookmark, Check } from 'lucide-react';
import { getNormaById } from '../../data/normativa';
import { getBookmarks, toggleBookmark } from '../../utils/storage';

export default function LegalModal({ normaId, isOpen, onClose }) {
  if (!isOpen || !normaId) return null;

  const norma = getNormaById(normaId);
  const [bookmarked, setBookmarked] = React.useState(() => {
    return getBookmarks().includes(normaId);
  });

  const handleToggleBookmark = () => {
    const updated = toggleBookmark(normaId);
    setBookmarked(updated.includes(normaId));
  };

  if (!norma) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-surface rounded-2xl max-w-md w-full p-6 text-center border border-surface-border shadow-book">
          <p className="text-ink-light">Referencia normativa no encontrada ({normaId}).</p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium"
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="bg-surface w-full sm:max-w-xl max-h-[88vh] rounded-t-3xl sm:rounded-2xl border border-surface-border shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300"
        role="dialog"
        aria-modal="true"
      >
        {/* Header del Modal */}
        <div className="p-4 sm:p-5 border-b border-surface-border bg-paper/70 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center flex-shrink-0">
              <Scale size={18} />
            </span>
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-terracotta">
                {norma.categoria}
              </span>
              <h3 className="font-serif font-bold text-ink text-base sm:text-lg line-clamp-1">
                {norma.titulo}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleToggleBookmark}
              aria-label={bookmarked ? "Guardado" : "Guardar en favoritos"}
              className={`p-2 rounded-xl transition-colors ${
                bookmarked 
                  ? 'bg-gold-soft text-amber-700' 
                  : 'text-ink-muted hover:bg-paper hover:text-ink'
              }`}
            >
              <Bookmark size={18} className={bookmarked ? "fill-amber-600" : ""} />
            </button>
            <button
              onClick={onClose}
              aria-label="Cerrar modal"
              className="p-2 rounded-xl text-ink-muted hover:bg-paper hover:text-ink transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Contenido con scroll */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-ink">
          {/* Referencia oficial */}
          <div className="flex items-center gap-2 text-xs text-ink-muted font-medium bg-surface-muted px-3 py-1.5 rounded-lg border border-surface-border">
            <BookOpen size={14} className="text-primary" />
            <span>Fuente oficial: {norma.referencia}</span>
          </div>

          {/* Resumen ejecutivo */}
          <div className="bg-paper p-4 rounded-xl border-l-4 border-primary">
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
              Síntesis Normativa
            </h4>
            <p className="text-sm text-ink-light leading-relaxed">
              {norma.resumen}
            </p>
          </div>

          {/* Texto de la ley */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
              Texto Legal / Articulado
            </h4>
            <div className="bg-surface-muted/40 p-4 rounded-xl border border-surface-border text-sm font-sans text-ink leading-relaxed whitespace-pre-line">
              {norma.texto}
            </div>
          </div>

          {/* Aplicación práctica en Nicaragua */}
          {norma.aplicacionNica && (
            <div className="bg-forest-soft/60 p-4 rounded-xl border border-forest/20">
              <div className="flex items-center gap-2 text-forest-dark font-bold text-xs uppercase tracking-wide mb-1.5">
                <AlertTriangle size={15} />
                <span>Aplicación Práctica en Nicaragua</span>
              </div>
              <p className="text-sm text-ink leading-relaxed">
                {norma.aplicacionNica}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-surface-border bg-paper/50 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-primary text-white font-medium text-sm rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
