// src/pages/ProgressDashboard.jsx
// Resumen visual del avance del estudiante por nivel y materia con persistencia offline

import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle2, RotateCcw, TrendingUp, Sparkles, AlertCircle, Info, GraduationCap, Building2 } from 'lucide-react';
import ProgressRing from '../components/quiz/ProgressRing';
import { getAllUnitsFlat } from '../data';
import { getAllProgress, getBookmarks, resetAllProgress } from '../utils/storage';

export default function ProgressDashboard({ onResetProgress, onOpenAbout }) {
  const [progressData, setProgressData] = useState(() => getAllProgress());
  const [bookmarks, setBookmarks] = useState(() => getBookmarks());
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const allUnits = getAllUnitsFlat();
  const totalUnits = allUnits.length;

  // Cálculos estadísticos
  let completedUnitsCount = 0;
  let totalScoreSum = 0;
  let evaluatedUnitsCount = 0;

  allUnits.forEach(({ unidad }) => {
    const prog = progressData[unidad.id];
    if (prog?.completed) {
      completedUnitsCount++;
    }
    if (prog?.score !== null && prog?.score !== undefined) {
      evaluatedUnitsCount++;
      totalScoreSum += prog.score;
    }
  });

  const globalCompletionPct = totalUnits > 0 ? Math.round((completedUnitsCount / totalUnits) * 100) : 0;
  const averageScore = evaluatedUnitsCount > 0 ? Math.round(totalScoreSum / evaluatedUnitsCount) : 0;

  const handleReset = () => {
    resetAllProgress();
    setProgressData({});
    setBookmarks([]);
    setShowConfirmReset(false);
    if (onResetProgress) onResetProgress();
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {/* Encabezado */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
            <Award size={18} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
            Mi Panel Académico
          </span>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
          Progreso de Estudio y Evaluaciones
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
          Monitorea tu dominio en Contabilidad NIIF, Ley 822 y Derecho Laboral de Nicaragua. Toda tu información se almacena localmente en este dispositivo.
        </p>
      </div>

      {/* Tarjeta Principal de Progreso Global */}
      <div className="bg-gradient-to-br from-surface to-paper p-6 sm:p-8 rounded-3xl border border-surface-border shadow-book flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
        <div className="flex flex-col items-center">
          <ProgressRing
            percentage={globalCompletionPct}
            size={110}
            strokeWidth={9}
            color="#1A365D"
            labelSize="text-xl font-bold font-mono"
          />
          <span className="text-xs font-bold uppercase tracking-wider text-primary mt-2">
            Avance Total
          </span>
        </div>

        <div className="space-y-3 flex-1">
          <h3 className="font-serif font-bold text-lg text-ink">
            {globalCompletionPct === 100
              ? '¡Felicidades, has completado todo el manual!'
              : globalCompletionPct > 50
              ? '¡Excelente ritmo de aprendizaje!'
              : 'Comienza tu preparación profesional'}
          </h3>
          <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
            Has completado <strong>{completedUnitsCount} de {totalUnits} unidades</strong> didácticas distribuidas en los 3 niveles de formación.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-surface p-3 rounded-xl border border-surface-border text-center">
              <span className="block text-[11px] text-ink-muted uppercase font-bold">Promedio Quiz</span>
              <span className="font-mono text-base font-bold text-forest">
                {evaluatedUnitsCount > 0 ? `${averageScore}%` : 'N/A'}
              </span>
            </div>
            <div className="bg-surface p-3 rounded-xl border border-surface-border text-center">
              <span className="block text-[11px] text-ink-muted uppercase font-bold">Evaluaciones</span>
              <span className="font-mono text-base font-bold text-primary">
                {evaluatedUnitsCount} / {totalUnits}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Desglose de Unidades y Estado Detallado */}
      <div className="space-y-3">
        <h3 className="font-serif font-bold text-base text-ink px-1">
          Detalle por Unidad de Estudio
        </h3>

        <div className="space-y-2.5">
          {allUnits.map(({ nivel, submoduloTitulo, unidad }) => {
            const prog = progressData[unidad.id] || {};
            const isRead = prog.completed;
            const score = prog.score;

            return (
              <div
                key={unidad.id}
                className="bg-surface p-3.5 sm:p-4 rounded-xl border border-surface-border flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-1.5 py-0.5 rounded">
                      {nivel === 'basico' ? 'Básico' : nivel === 'avanzado' ? 'Avanzado' : 'Avanzado II'}
                    </span>
                    <span className="text-[11px] text-ink-muted font-medium truncate">
                      {submoduloTitulo}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-ink line-clamp-1">
                    U{unidad.numero}. {unidad.titulo}
                  </h4>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {score !== null && score !== undefined ? (
                    <span className={`px-2 py-1 rounded-lg text-xs font-mono font-bold ${
                      score >= 70 ? 'bg-forest-soft text-forest-dark' : 'bg-terracotta-soft text-terracotta-dark'
                    }`}>
                      {score}%
                    </span>
                  ) : isRead ? (
                    <span className="text-xs font-semibold text-forest flex items-center gap-1">
                      <CheckCircle2 size={14} />
                      <span className="hidden sm:inline">Leído</span>
                    </span>
                  ) : (
                    <span className="text-xs text-ink-muted italic">Pendiente</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ficha Institucional y Créditos de Autoría */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
              <GraduationCap size={18} />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Pinolero Learning • Edición Oficial
            </span>
          </div>
          <h3 className="font-serif font-bold text-base text-ink">
            Desarrollado por Ernesto José Ulloa López
          </h3>
          <p className="text-xs text-ink-light">
            Estudiante de Licenciatura en Contaduría Pública y Auditoría — UNCSM, Managua, Nicaragua.
          </p>
        </div>

        <button
          onClick={onOpenAbout}
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white hover:bg-primary-dark rounded-xl text-xs font-semibold shadow-xs transition-all active:scale-95 flex-shrink-0"
        >
          <Info size={15} />
          <span>Ficha Oficial y Aviso Legal</span>
        </button>
      </div>

      {/* Zona de Peligro / Reiniciar Progreso */}
      <div className="pt-6 border-t border-surface-border text-center">
        {!showConfirmReset ? (
          <button
            onClick={() => setShowConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-terracotta hover:bg-terracotta-soft transition-colors"
          >
            <RotateCcw size={14} />
            <span>Reiniciar todo mi progreso</span>
          </button>
        ) : (
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl max-w-sm mx-auto space-y-3 animate-in fade-in">
            <p className="text-xs text-rose-900 font-medium">
              ¿Estás seguro de restablecer todas tus lecturas y calificaciones? Esta acción no se puede deshacer.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700"
              >
                Sí, reiniciar
              </button>
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-4 py-1.5 bg-surface text-ink rounded-lg text-xs font-semibold border border-surface-border"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
