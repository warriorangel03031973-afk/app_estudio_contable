// src/pages/CalculatorsPage.jsx
// Página "Calculadoras": Selector Visual de Categorías (Hub) con vistas por subcategoría.
// El módulo original "Calculadoras Laborales y Salarios Mínimos" se conserva íntegro como sub-vista.

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import CalculadorasHub from '../components/calculadoras/CalculadorasHub';
import LaboralYNominaView from '../components/calculadoras/LaboralYNominaView';
import MatematicaFinancieraView from '../components/calculadoras/MatematicaFinancieraView';
import PrestamosAmortizacionView from '../components/calculadoras/PrestamosAmortizacionView';
import EvaluacionProyectosView from '../components/calculadoras/EvaluacionProyectosView';
import FiscalAduanasView from '../components/calculadoras/FiscalAduanasView';
import CostosDepreciacionView from '../components/calculadoras/CostosDepreciacionView';

export default function CalculatorsPage() {
  const [view, setView] = useState('hub'); // 'hub' | 'laboral' | 'matematica' | 'prestamos' | 'proyectos' | 'fiscal' | 'costos'

  const goBack = () => {
    setView('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSubView = () => {
    switch (view) {
      case 'laboral':
        return <LaboralYNominaView />;
      case 'matematica':
        return <MatematicaFinancieraView />;
      case 'prestamos':
        return <PrestamosAmortizacionView />;
      case 'proyectos':
        return <EvaluacionProyectosView />;
      case 'fiscal':
        return <FiscalAduanasView />;
      case 'costos':
        return <CostosDepreciacionView />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {view === 'hub' ? (
        <CalculadorasHub onSelect={setView} />
      ) : (
        <>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-surface-border bg-paper hover:bg-primary hover:text-white text-xs font-semibold text-primary transition-all active:scale-95 shadow-xs"
            >
              <ArrowLeft size={14} />
              <span>Volver a Calculadoras</span>
            </button>
          </div>
          {renderSubView()}
        </>
      )}
    </div>
  );
}
