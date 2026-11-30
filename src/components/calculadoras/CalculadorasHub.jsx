// src/components/calculadoras/CalculadorasHub.jsx
// Selector visual de categorías (hub) de la pestaña Calculadoras.
// Estética editorial Pinolero Learning: fondo papel marfil, tarjetas blancas,
// bordes suaves, sombras sutiles, tipografía serif en títulos y colores institucionales.

import React from 'react';
import {
  Briefcase,
  TrendingUp,
  Calculator,
  BarChart3,
  FileSpreadsheet,
  PieChart,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';

const CATEGORIAS = [
  {
    id: 'laboral',
    title: 'Laboral y Nómina',
    subtitulo:
      'Salario Neto, INSS, IR Ley 822, Liquidación Art. 45 y Salarios Mínimos MITRAB.',
    icono: Briefcase,
    color: 'primary',
    herramientas: 5,
    activo: true,
  },
  {
    id: 'matematica',
    title: 'Matemática Financiera',
    subtitulo:
      'Interés Simple y Compuesto, Mantenimiento de Valor BCN y Conversión de Tasas.',
    icono: TrendingUp,
    color: 'forest',
    herramientas: 3,
    activo: true,
  },
  {
    id: 'prestamos',
    title: 'Préstamos y Amortización',
    subtitulo:
      'Tablas de amortización en C$ y US$, Cuota Nivelada vs. Saldos Insolutos.',
    icono: Calculator,
    color: 'terracotta',
    herramientas: 2,
    activo: true,
  },
  {
    id: 'proyectos',
    title: 'Evaluación de Proyectos',
    subtitulo:
      'VAN, TIR, Periodo de Recuperación (Payback) y Relación Beneficio/Costo.',
    icono: BarChart3,
    color: 'slate',
    herramientas: 4,
    activo: true,
  },
  {
    id: 'fiscal',
    title: 'Fiscal y Aduanas (DGI/DGA)',
    subtitulo: 'IVA 15%, Retenciones IR, PMD vs. IR 30% y Pólizas DUCA-D.',
    icono: FileSpreadsheet,
    color: 'amber',
    herramientas: 4,
    activo: true,
  },
  {
    id: 'costos',
    title: 'Costos y Depreciación',
    subtitulo: 'Punto de Equilibrio (CVU) y Métodos de Depreciación NIIF.',
    icono: PieChart,
    color: 'purple',
    herramientas: 2,
    activo: true,
  },
];

const COLOR_CLASSES = {
  primary: {
    bg: 'bg-primary-soft text-primary dark:text-primary',
    ring: 'ring-1 ring-primary/20',
    border: 'border-primary/20',
  },
  forest: {
    bg: 'bg-forest-soft text-forest-dark',
    ring: 'ring-1 ring-forest/20',
    border: 'border-forest/20',
  },
  terracotta: {
    bg: 'bg-terracotta-soft text-terracotta-dark',
    ring: 'ring-1 ring-terracotta/20',
    border: 'border-terracotta/20',
  },
  slate: {
    bg: 'bg-slate-soft text-slate-dark',
    ring: 'ring-1 ring-slate/20',
    border: 'border-slate/20',
  },
  amber: {
    bg: 'bg-amber-soft text-amber-dark',
    ring: 'ring-1 ring-amber/20',
    border: 'border-amber/20',
  },
  purple: {
    bg: 'bg-purple-soft text-purple-dark',
    ring: 'ring-1 ring-purple/20',
    border: 'border-purple/20',
  },
};

export default function CalculadorasHub({ onSelect }) {
  return (
    <div className="space-y-8">
      {/* Encabezado Editorial Compacto */}
      <div className="bg-surface p-5 sm:p-7 rounded-3xl border border-surface-border shadow-book space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
            <Calculator size={16} />
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-forest-dark">
            HERRAMIENTAS PRÁCTICAS • NICARAGUA
          </span>
        </div>

        <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink tracking-tight leading-snug">
          Suite de Calculadoras Contables y Financieras
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
          Selecciona la categoría de herramienta que necesites. Cada una incluye fórmulas aplicadas,
          desglose educativo y resultados en Córdobas (C$) o Dólares (US$), 100% offline.
        </p>

        <div className="pt-2 flex items-center gap-3 text-[10px] font-mono text-ink-muted border-t border-surface-border">
          <span className="w-2 h-2 rounded-full bg-forest" />
          <span>Disponible ahora</span>
          <span className="w-2 h-2 rounded-full bg-terracotta/40" />
          <span>Próximamente</span>
        </div>
      </div>

      {/* Cuadrícula de Tarjetas: 2 columnas móvil, 3 columnas escritorio */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIAS.map((cat) => {
          const Icono = cat.icono;
          const cls = COLOR_CLASSES[cat.color];
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => cat.activo && onSelect(cat.id)}
              disabled={!cat.activo}
              className={`relative flex flex-col gap-3 p-5 sm:p-6 rounded-3xl border border-surface-border bg-surface transition-all duration-200 hover:shadow-book-hover ${
                !cat.activo ? 'opacity-65 pointer-events-none' : 'cursor-pointer hover:border-primary/40'
              } ${!cat.activo ? 'border-dashed' : ''}`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${cls.bg} ${cls.ring}`}
              >
                <Icono size={24} />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif font-bold text-base sm:text-lg text-ink leading-snug">
                  {cat.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-ink-light leading-relaxed line-clamp-2">
                  {cat.subtitulo}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-[10px] font-bold font-mono text-ink-muted tracking-tight">
                  {cat.herramientas} herramientas
                </span>
                {cat.activo ? (
                  <ChevronRight size={14} className="text-ink-muted transition-transform" />
                ) : (
                  <AlertTriangle size={14} className="text-amber-dark" />
                )}
              </div>

              {!cat.activo && (
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-white/80 backdrop-blur-sm border border-surface-border/50 pointer-events-none">
                  <span className="px-3 py-1 rounded-xl border border-amber/30 bg-amber-soft text-amber-dark text-[10px] font-bold uppercase tracking-tighter shadow-xs">
                    Próximamente
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
