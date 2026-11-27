// src/pages/UnitReader.jsx
// Pantalla de estudio con 3 pestañas: [1. Teoría] [2. Ejemplos y Asientos] [3. Evaluación]

import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Layers, Award, CheckCircle2, ChevronRight, ChevronLeft, Bookmark } from 'lucide-react';
import { findUnitById } from '../data';
import CalloutBox from '../components/study/CalloutBox';
import AccountingEntry from '../components/study/AccountingEntry';
import UnitQuiz from '../components/quiz/UnitQuiz';
import ChartOfAccountsExplorer from '../components/study/ChartOfAccountsExplorer';
import ConceptDiagram from '../components/study/ConceptDiagram';
import FinancialReportTemplate from '../components/study/FinancialReportTemplate';
import FinancialStatementTable from '../components/study/FinancialStatementTable';
import { saveUnitReadingCompleted, getUnitProgress, toggleBookmark, getBookmarks } from '../utils/storage';

export default function UnitReader({
  unitId,
  onBack,
  onNavigateUnit
}) {
  const [activeTab, setActiveTab] = useState('teoria'); // 'teoria' | 'ejemplos' | 'evaluacion'
  const unitData = findUnitById(unitId);

  const [isCompleted, setIsCompleted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (unitId) {
      const progress = getUnitProgress(unitId);
      setIsCompleted(!!progress.completed);
      setIsBookmarked(getBookmarks().includes(unitId));
    }
  }, [unitId]);

  if (!unitData) {
    return (
      <div className="p-8 text-center bg-surface rounded-2xl border border-surface-border">
        <p className="text-ink-light">Unidad no encontrada.</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-sm"
        >
          Volver
        </button>
      </div>
    );
  }

  const { unidad, submodulo } = unitData;

  const handleMarkAsRead = () => {
    saveUnitReadingCompleted(unitId);
    setIsCompleted(true);
  };

  const handleToggleBookmark = () => {
    const updated = toggleBookmark(unitId);
    setIsBookmarked(updated.includes(unitId));
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {/* Barra de navegación superior con retroceso */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors px-2 py-1 rounded-lg hover:bg-paper"
        >
          <ArrowLeft size={16} />
          <span>Volver al Módulo</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleBookmark}
            className={`p-2 rounded-xl border border-surface-border transition-colors ${
              isBookmarked ? 'bg-gold-soft text-amber-700' : 'bg-surface text-ink-muted hover:text-ink'
            }`}
            title="Guardar unidad"
          >
            <Bookmark size={16} className={isBookmarked ? "fill-amber-600" : ""} />
          </button>

          {!isCompleted && (
            <button
              onClick={handleMarkAsRead}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-soft text-forest-dark border border-forest/20 text-xs font-semibold hover:bg-forest/20 transition-all active:scale-95"
            >
              <CheckCircle2 size={14} />
              <span>Marcar Leído</span>
            </button>
          )}
        </div>
      </div>

      {/* Encabezado Editorial de la Unidad */}
      <div className="bg-surface p-5 sm:p-7 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <span>Unidad {unidad.numero}</span>
          <span>•</span>
          <span className="text-ink-muted">{unidad.tiempoLectura || '12 min de lectura'}</span>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-tight">
          {unidad.titulo}
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
          {unidad.subtitulo}
        </p>
      </div>

      {/* Pestañas de Estudio Estilo Libro */}
      <div className="bg-surface p-1 rounded-2xl border border-surface-border shadow-xs flex">
        <button
          onClick={() => setActiveTab('teoria')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'teoria'
              ? 'bg-primary text-white shadow-xs font-bold'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          <BookOpen size={15} />
          <span>1. Teoría</span>
        </button>

        <button
          onClick={() => setActiveTab('ejemplos')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'ejemplos'
              ? 'bg-primary text-white shadow-xs font-bold'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          <Layers size={15} />
          <span>2. Ejemplos & Asientos</span>
        </button>

        <button
          onClick={() => setActiveTab('evaluacion')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'evaluacion'
              ? 'bg-primary text-white shadow-xs font-bold'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          <Award size={15} />
          <span>3. Evaluación</span>
        </button>
      </div>

      {/* Contenido de la Pestaña Activa */}
      <div className="space-y-4">
        {/* PESTAÑA 1: TEORÍA */}
        {activeTab === 'teoria' && (
          <div className="bg-surface p-5 sm:p-7 rounded-3xl border border-surface-border shadow-book space-y-5 leading-relaxed text-ink text-sm sm:text-base font-sans">
            {unidad.teoria && unidad.teoria.map((bloque, idx) => {
              if (bloque.tipo === 'parrafo') {
                return (
                  <p key={idx} className="whitespace-pre-line text-ink leading-relaxed">
                    {bloque.texto || bloque.contenido}
                  </p>
                );
              }
              if (bloque.tipo === 'callout') {
                return (
                  <CalloutBox
                    key={idx}
                    variante={bloque.variante || bloque.estilo}
                    titulo={bloque.titulo}
                    texto={bloque.texto || bloque.contenido}
                    citas={bloque.citas}
                  />
                );
              }
              if (bloque.tipo === 'catalogo') {
                return (
                  <ChartOfAccountsExplorer key={idx} />
                );
              }
              if (bloque.tipo === 'diagrama') {
                return <ConceptDiagram key={idx} tipo={bloque.componenteTipo} />;
              }
              if (bloque.tipo === 'modelo') {
                return <FinancialReportTemplate key={idx} modelo={bloque.componenteModelo} />;
              }
              return null;
            })}

            {/* Botón para pasar a ejemplos */}
            <div className="pt-6 border-t border-surface-border flex justify-end">
              <button
                onClick={() => {
                  setActiveTab('ejemplos');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-primary-dark transition-all active:scale-95 shadow-xs"
              >
                <span>Continuar a Ejemplos y Asientos</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* PESTAÑA 2: EJEMPLOS Y ASIENTOS */}
        {activeTab === 'ejemplos' && (
          <div className="space-y-6">
            {(!unidad.ejemplos || unidad.ejemplos.length === 0) ? (
              <div className="p-8 text-center bg-surface rounded-2xl border border-surface-border text-ink-muted text-sm">
                Esta unidad no requiere asientos contables adicionales. Pasa a la evaluación didáctica.
              </div>
            ) : (
              unidad.ejemplos.map((ejemplo, idx) => (
                <div key={idx} className="bg-surface p-5 sm:p-7 rounded-3xl border border-surface-border shadow-book space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
                    <span>Caso Práctico {idx + 1}</span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-ink">
                    {ejemplo.titulo}
                  </h3>

                  {/* Enunciado */}
                  <div className="bg-paper p-4 rounded-xl border-l-4 border-forest">
                    <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                      <strong className="text-ink">Enunciado: </strong>
                      {ejemplo.enunciado}
                    </p>
                  </div>

                  {/* Explicación didáctica o Estado Financiero Tabular */}
                  {ejemplo.estadoFinanciero ? (
                    <FinancialStatementTable estado={ejemplo.estadoFinanciero} />
                  ) : (
                    <div className="text-xs sm:text-sm text-ink leading-relaxed whitespace-pre-line">
                      <strong className="text-ink">Análisis Contable y Fiscal: </strong>
                      {ejemplo.explicacion}
                    </div>
                  )}

                  {/* Asiento de Diario si contiene cuentas */}
                  {ejemplo.asiento && ejemplo.asiento.length > 0 && (
                    <AccountingEntry
                      asiento={ejemplo.asiento}
                      cuentasT={ejemplo.cuentasT}
                      referencia={`Asiento #${idx + 1} - ${ejemplo.titulo}`}
                    />
                  )}
                </div>
              ))
            )}

            {/* Botón para pasar a Evaluación */}
            <div className="p-4 bg-surface rounded-2xl border border-surface-border flex justify-end">
              <button
                onClick={() => {
                  setActiveTab('evaluacion');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-forest-dark transition-all active:scale-95 shadow-xs"
              >
                <span>Ir al Cuestionario de Evaluación</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* PESTAÑA 3: EVALUACIÓN */}
        {activeTab === 'evaluacion' && (
          <UnitQuiz
            unitId={unitId}
            preguntas={unidad.evaluacion}
            onQuizFinished={() => {
              setIsCompleted(true);
            }}
          />
        )}
      </div>
    </div>
  );
}
