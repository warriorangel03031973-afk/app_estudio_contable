// src/components/layout/Header.jsx
// Barra superior con título institucional "Pinolero Learning", botón Acerca de, selector de nivel y progreso global

import React from 'react';
import { BookOpen, Layers, Info } from 'lucide-react';
import ProgressRing from '../quiz/ProgressRing';

export default function Header({ activeLevel, onToggleLevel, globalProgressPct = 0, onOpenAbout, onOpenGuide }) {
  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-border transition-all">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
        {/* Logo y Nombre del Producto */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-xs flex-shrink-0">
            <BookOpen size={20} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary-soft px-2 py-0.5 rounded-md truncate">
                Nicaragua • Offline
              </span>
            </div>
            <h1 className="font-serif font-bold text-ink text-base sm:text-lg leading-tight truncate">
              Pinolero Learning
            </h1>
            <p className="text-[10px] text-ink-muted truncate hidden sm:block">
              Compendio Contable, Tributario, Laboral y NIIF • Nicaragua
            </p>
          </div>
        </div>

        {/* Acciones: Botón Acerca de, Selector de Nivel y Progreso */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Botón Acerca de */}
          <button
            onClick={onOpenAbout}
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-surface-border bg-paper hover:bg-surface-muted text-xs font-semibold text-ink transition-all active:scale-95 shadow-xs"
            title="Acerca de Pinolero Learning • Créditos de Autoría"
          >
            <Info size={14} className="text-primary" />
            <span className="hidden sm:inline">Acerca de</span>
          </button>

          {/* Botón Guía de uso (onboarding) */}
          <button
            onClick={() => onOpenGuide?.()}
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-surface-border bg-paper hover:bg-surface-muted text-xs font-semibold text-ink transition-all active:scale-95 shadow-xs"
            title="Guía de uso • Bienvenida interactiva"
          >
            <Info size={14} className="text-primary" />
            <span className="hidden sm:inline">Guía de uso</span>
          </button>

          {/* Selector de Nivel Básico / Avanzado / Avanzado II */}
          <button
            onClick={onToggleLevel}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-border bg-paper hover:bg-surface-muted text-xs font-semibold text-ink transition-all active:scale-95 shadow-xs"
            title="Cambiar nivel de estudio (Básico / Avanzado / Avanzado II)"
          >
            <Layers size={14} className="text-primary" />
            <span className="capitalize">
              {activeLevel === 'basico' ? 'Básico' : activeLevel === 'avanzado' ? 'Avanzado' : 'Avanzado II'}
            </span>
          </button>

          {/* Anillo de Progreso Global */}
          <div className="flex items-center gap-2" title={`Progreso Global: ${globalProgressPct}%`}>
            <ProgressRing
              percentage={globalProgressPct}
              size={36}
              strokeWidth={3.5}
              color="#276749"
              labelSize="text-[10px] font-bold font-mono"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
