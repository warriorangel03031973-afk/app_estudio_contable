// src/components/quiz/UnitQuiz.jsx
// Evaluador interactivo de selección múltiple con explicación inmediata y persistencia

import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';
import ProgressRing from './ProgressRing';
import { getUnitProgress, saveQuizScore } from '../../utils/storage';

export default function UnitQuiz({ unitId, preguntas = [], onQuizFinished }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState({}); // { [qIdx]: selectedOption }
  const [isFinished, setIsFinished] = useState(false);
  const [scorePercentage, setScorePercentage] = useState(0);

  // Cargar progreso previo si ya se había resuelto
  useEffect(() => {
    const saved = getUnitProgress(unitId);
    if (saved && saved.score !== null && saved.score !== undefined) {
      setScorePercentage(saved.score);
    }
  }, [unitId]);

  if (!preguntas || preguntas.length === 0) {
    return (
      <div className="p-8 text-center text-ink-muted bg-surface rounded-2xl border border-surface-border">
        <HelpCircle size={36} className="mx-auto mb-2 text-primary/40" />
        <p>No hay preguntas configuradas para esta unidad por el momento.</p>
      </div>
    );
  }

  const currentQ = preguntas[currentIdx];

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    const updatedAnswers = { ...userAnswers, [currentIdx]: selectedOption };
    setUserAnswers(updatedAnswers);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < preguntas.length) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Calcular puntaje final
      let correctCount = 0;
      preguntas.forEach((q, idx) => {
        if (userAnswers[idx] === q.respuestaCorrecta) {
          correctCount++;
        }
      });
      const pct = Math.round((correctCount / preguntas.length) * 100);
      setScorePercentage(pct);
      setIsFinished(true);
      saveQuizScore(unitId, pct);
      if (onQuizFinished) onQuizFinished(pct);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setUserAnswers({});
    setIsFinished(false);
  };

  // Pantalla de Resultados Finales
  if (isFinished) {
    const isApproved = scorePercentage >= 70;
    return (
      <div className="p-6 sm:p-8 bg-surface rounded-2xl border border-surface-border shadow-book text-center space-y-6 animate-in fade-in duration-300">
        <div className="flex justify-center">
          <ProgressRing
            percentage={scorePercentage}
            size={110}
            strokeWidth={9}
            color={isApproved ? '#276749' : '#C05621'}
            labelSize="text-xl font-bold font-mono"
          />
        </div>

        <div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${
            isApproved ? 'bg-forest-soft text-forest-dark' : 'bg-terracotta-soft text-terracotta-dark'
          }`}>
            {isApproved ? 'Unidad Aprobada' : 'Requiere Refuerzo'}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink">
            {isApproved ? '¡Excelente Dominio Técnico!' : '¡Sigue Practicando!'}
          </h3>
          <p className="text-sm text-ink-light max-w-md mx-auto mt-2">
            {isApproved
              ? 'Has demostrado un entendimiento sólido de los fundamentos contables y la base legal nicaragüense.'
              : 'Te recomendamos repasar la teoría y los asientos prácticos antes de volver a intentar la evaluación.'}
          </p>
        </div>

        <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={handleRestart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-surface-border bg-paper hover:bg-surface-muted text-ink font-semibold text-sm transition-colors active:scale-95"
          >
            <RotateCcw size={16} />
            <span>Reintentar Evaluación</span>
          </button>
        </div>
      </div>
    );
  }

  // Pantalla de Pregunta Activa
  const isCorrect = selectedOption === currentQ.respuestaCorrecta;

  return (
    <div className="bg-surface rounded-2xl border border-surface-border shadow-book overflow-hidden">
      {/* Cabecera del Quiz */}
      <div className="p-4 sm:p-5 bg-paper/60 border-b border-surface-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award size={18} className="text-primary" />
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Pregunta {currentIdx + 1} de {preguntas.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-muted font-medium">
          <span>Progreso:</span>
          <div className="w-20 bg-surface-border h-2 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / preguntas.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Cuerpo de la pregunta */}
      <div className="p-5 sm:p-7 space-y-5">
        <h3 className="font-serif font-bold text-base sm:text-lg text-ink leading-snug">
          {currentQ.pregunta}
        </h3>

        {/* Lista de Opciones */}
        <div className="space-y-2.5">
          {currentQ.opciones.map((opcion, idx) => {
            let optionStyles = "bg-paper/40 hover:bg-paper border-surface-border text-ink";
            let indicator = String.fromCharCode(65 + idx); // A, B, C, D

            if (selectedOption === idx) {
              optionStyles = "bg-primary-soft border-primary text-primary font-medium shadow-xs";
            }

            if (isAnswered) {
              if (idx === currentQ.respuestaCorrecta) {
                optionStyles = "bg-emerald-50 border-forest text-forest-dark font-medium";
              } else if (selectedOption === idx) {
                optionStyles = "bg-rose-50 border-terracotta text-terracotta-dark";
              } else {
                optionStyles = "opacity-50 border-surface-border text-ink-muted";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3 active:scale-[0.99] ${optionStyles}`}
              >
                <span className="w-6 h-6 rounded-lg bg-surface border border-surface-border flex items-center justify-center text-xs font-bold text-ink-light flex-shrink-0 mt-0.5">
                  {indicator}
                </span>
                <span className="text-xs sm:text-sm flex-1 leading-relaxed">
                  {opcion}
                </span>
                {isAnswered && idx === currentQ.respuestaCorrecta && (
                  <CheckCircle2 size={18} className="text-forest flex-shrink-0 mt-0.5" />
                )}
                {isAnswered && selectedOption === idx && idx !== currentQ.respuestaCorrecta && (
                  <XCircle size={18} className="text-terracotta flex-shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explicación Didáctica Inmediata */}
        {isAnswered && (
          <div className={`p-4 rounded-xl border animate-in fade-in duration-200 ${
            isCorrect ? 'bg-emerald-50/80 border-emerald-200 text-forest-dark' : 'bg-amber-50/80 border-amber-200 text-amber-950'
          }`}>
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wide mb-1">
              {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span>{isCorrect ? '¡Respuesta Correcta!' : 'Fundamento Teórico:'}</span>
            </div>
            <p className="text-xs sm:text-sm text-ink leading-relaxed">
              {currentQ.explicacion}
            </p>
          </div>
        )}

        {/* Acciones del Quiz */}
        <div className="pt-4 border-t border-surface-border flex justify-end">
          {!isAnswered ? (
            <button
              onClick={handleConfirmAnswer}
              disabled={selectedOption === null}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                selectedOption !== null
                  ? 'bg-primary text-white hover:bg-primary-dark shadow-xs'
                  : 'bg-surface-border text-ink-muted cursor-not-allowed'
              }`}
            >
              Comprobar Respuesta
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white hover:bg-forest-dark font-medium text-sm shadow-xs transition-all active:scale-95"
            >
              <span>{currentIdx + 1 < preguntas.length ? "Siguiente Pregunta" : "Ver Calificación"}</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
