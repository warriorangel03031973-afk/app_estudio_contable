// src/pages/SubmoduleView.jsx
// Lista de Unidades del submódulo con indicador de progreso individual

import React from 'react';
import { ArrowLeft, BookOpen, Clock, CheckCircle2, Award, ChevronRight } from 'lucide-react';
import { MATERIAS_DATA, SUBMODULOS_INFO } from '../data';
import ProgressRing from '../components/quiz/ProgressRing';

export default function SubmoduleView({
  activeLevel,
  submoduleId,
  onBack,
  onSelectUnit,
  userProgress = {}
}) {
  const currentSubInfo = SUBMODULOS_INFO.find(s => s.id === submoduleId) || SUBMODULOS_INFO[0];
  const modulo = MATERIAS_DATA[activeLevel]?.[submoduleId];

  if (!modulo) {
    return (
      <div className="p-8 text-center bg-surface rounded-2xl border border-surface-border">
        <p className="text-ink-light">Submódulo no encontrado.</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-sm"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  const unidades = modulo.unidades || [];

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-200">
      {/* Botón de Regreso y Encabezado */}
      <div className="space-y-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary-dark transition-colors px-2 py-1 rounded-lg hover:bg-paper"
        >
          <ArrowLeft size={16} />
          <span>Volver a Materias</span>
        </button>

        <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${currentSubInfo.badgeClass}`}>
              {activeLevel === 'basico' ? 'Nivel Básico' : activeLevel === 'avanzado' ? 'Nivel Avanzado' : 'Nivel Avanzado II (Especialización)'}
            </span>
          </div>

          <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
            {modulo.titulo}
          </h2>

          <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
            {modulo.descripcion}
          </p>
        </div>
      </div>

      {/* Lista de Unidades */}
      <div className="space-y-3">
        <h3 className="font-serif font-bold text-base text-ink px-1">
          Unidades Didácticas ({unidades.length})
        </h3>

        <div className="space-y-3">
          {unidades.map((unidad, index) => {
            const progress = userProgress[unidad.id] || {};
            const isCompleted = progress.completed;
            const hasScore = progress.score !== null && progress.score !== undefined;

            return (
              <div
                key={unidad.id}
                onClick={() => onSelectUnit(unidad.id)}
                className="group bg-surface p-4 sm:p-5 rounded-2xl border border-surface-border hover:border-primary/40 hover:shadow-book-hover transition-all cursor-pointer active:scale-[0.99] flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 flex-1">
                  {/* Número de Unidad */}
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif font-bold text-sm flex-shrink-0 mt-0.5 ${
                    isCompleted
                      ? 'bg-forest-soft text-forest-dark border border-forest/20'
                      : 'bg-paper text-ink-light border border-surface-border'
                  }`}>
                    {unidad.numero || index + 1}
                  </span>

                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-sm sm:text-base text-ink group-hover:text-primary transition-colors">
                      {unidad.titulo}
                    </h4>
                    <p className="text-xs text-ink-light line-clamp-2">
                      {unidad.subtitulo}
                    </p>

                    <div className="flex items-center gap-3 pt-1 text-[11px] text-ink-muted">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{unidad.tiempoLectura || '12 min'}</span>
                      </span>
                      <span>•</span>
                      <span>{unidad.evaluacion ? `${unidad.evaluacion.length} preguntas` : 'Evaluación'}</span>
                    </div>
                  </div>
                </div>

                {/* Estado de Progreso / Calificación */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {hasScore ? (
                    <div className="flex flex-col items-center">
                      <ProgressRing
                        percentage={progress.score}
                        size={40}
                        strokeWidth={4}
                        color={progress.score >= 70 ? '#276749' : '#C05621'}
                        labelSize="text-[10px] font-bold font-mono"
                      />
                    </div>
                  ) : isCompleted ? (
                    <span className="w-8 h-8 rounded-full bg-forest-soft text-forest flex items-center justify-center" title="Leída">
                      <CheckCircle2 size={18} />
                    </span>
                  ) : (
                    <ChevronRight size={18} className="text-ink-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
