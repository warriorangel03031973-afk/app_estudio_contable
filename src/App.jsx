// src/App.jsx
// Enrutador maestro y gestor de estado offline de la aplicación

import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { App as CapApp } from '@capacitor/app';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import SubmoduleView from './pages/SubmoduleView';
import AboutModal from './components/layout/AboutModal';
import OnboardingWelcome from './components/layout/OnboardingWelcome';
import { getActiveLevel, setActiveLevel, getAllProgress } from './utils/storage';
import { getAllUnitsFlat } from './data';

const UnitReader = lazy(() => import('./pages/UnitReader'));
const LegalLibrary = lazy(() => import('./pages/LegalLibrary'));
const CalculatorsPage = lazy(() => import('./pages/CalculatorsPage'));
const ProgressDashboard = lazy(() => import('./pages/ProgressDashboard'));

function EditorialLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#F9F7F2] rounded-3xl border border-surface-border">
      <div className="w-8 h-8 rounded-full border-2 border-[#1A365D]/20 border-t-[#1A365D] animate-spin mb-3" />
      <p className="text-xs font-serif font-semibold text-[#1A365D] tracking-wide">
        Cargando módulo...
      </p>
    </div>
  );
}

export default function App() {
  // Estado de navegación
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'library' | 'progress'
  const [selectedSubmodule, setSelectedSubmodule] = useState(null); // id del submódulo seleccionado o null
  const [selectedUnitId, setSelectedUnitId] = useState(null); // id de la unidad o null
  const [activeLevel, setActiveLevelState] = useState(() => getActiveLevel());
  const [userProgress, setUserProgress] = useState(() => getAllProgress());
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(() => {
    try {
      return localStorage.getItem('pinolero_onboarding_visto') !== 'true';
    } catch {
      return false;
    }
  });

  // Refrescar el progreso de localStorage
  const refreshProgress = () => {
    setUserProgress(getAllProgress());
  };

  const handleToggleLevel = () => {
    const levels = ['basico', 'avanzado', 'carrera'];
    const currentIndex = levels.indexOf(activeLevel);
    const nextLevel = levels[(currentIndex + 1) % levels.length];
    setActiveLevelState(nextLevel);
    setActiveLevel(nextLevel);
    setSelectedSubmodule(null);
    setSelectedUnitId(null);
  };

  const handleChangeLevelDirect = (level) => {
    setActiveLevelState(level);
    setActiveLevel(level);
    setSelectedSubmodule(null);
    setSelectedUnitId(null);
  };

  // Calcular porcentaje de avance global
  const globalProgressPct = useMemo(() => {
    const allUnits = getAllUnitsFlat();
    if (!allUnits || allUnits.length === 0) return 0;
    let completed = 0;
    allUnits.forEach(({ unidad }) => {
      if (userProgress[unidad.id]?.completed) completed++;
    });
    return Math.round((completed / allUnits.length) * 100);
  }, [userProgress]);

  // Manejadores de navegación interna
  const handleSelectSubmodule = (subId) => {
    setSelectedSubmodule(subId);
    setSelectedUnitId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnit = (unitId) => {
    setSelectedUnitId(unitId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToSubmodules = () => {
    setSelectedUnitId(null);
    refreshProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedSubmodule(null);
    setSelectedUnitId(null);
    refreshProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Listen for search result navigation
  useEffect(() => {
    const handleNavigateToUnit = (e) => {
      const { unitId } = e.detail;
      if (unitId) {
        setActiveTab('home');
        setSelectedUnitId(unitId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('navigate-to-unit', handleNavigateToUnit);
    return () => window.removeEventListener('navigate-to-unit', handleNavigateToUnit);
  }, []);

  // Manejo del botón físico "Atrás" en Android (Capacitor)
  useEffect(() => {
    let listenerPromise;
    try {
      listenerPromise = CapApp.addListener('backButton', () => {
        if (isOnboardingOpen) {
          setIsOnboardingOpen(false);
        } else if (isAboutOpen) {
          setIsAboutOpen(false);
        } else if (activeTab === 'home' && selectedUnitId) {
          setSelectedUnitId(null);
          refreshProgress();
        } else if (activeTab === 'home' && selectedSubmodule) {
          setSelectedSubmodule(null);
          refreshProgress();
        } else if (activeTab !== 'home') {
          setActiveTab('home');
          setSelectedSubmodule(null);
          setSelectedUnitId(null);
        } else {
          CapApp.exitApp();
        }
      });
    } catch {
      // Ignorar en entorno web puro
    }
    return () => {
      if (listenerPromise && typeof listenerPromise.then === 'function') {
        listenerPromise.then((handle) => handle.remove()).catch(() => {});
      }
    };
  }, [isOnboardingOpen, isAboutOpen, activeTab, selectedUnitId, selectedSubmodule]);

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    setSelectedSubmodule(null);
    setSelectedUnitId(null);
    refreshProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col font-sans text-ink selection:bg-primary-soft">
      {/* Barra Superior */}
      <Header
        activeLevel={activeLevel}
        onToggleLevel={handleToggleLevel}
        globalProgressPct={globalProgressPct}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenGuide={() => setIsOnboardingOpen(true)}
      />

      {/* Contenedor Principal Responsive */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-4 sm:py-6">
        <Suspense fallback={<EditorialLoader />}>
          {/* Vista según pestaña activa y estado de navegación */}
          {activeTab === 'home' && (
            <>
              {selectedUnitId ? (
                <UnitReader
                  unitId={selectedUnitId}
                  onBack={handleBackToSubmodules}
                  onNavigateUnit={handleSelectUnit}
                />
              ) : selectedSubmodule ? (
                <SubmoduleView
                  activeLevel={activeLevel}
                  submoduleId={selectedSubmodule}
                  onBack={handleBackToHome}
                  onSelectUnit={handleSelectUnit}
                  userProgress={userProgress}
                />
              ) : (
                <Home
                  activeLevel={activeLevel}
                  onChangeLevel={handleChangeLevelDirect}
                  onSelectSubmodule={handleSelectSubmodule}
                  userProgress={userProgress}
                />
              )}
            </>
          )}

          {activeTab === 'library' && (
            <LegalLibrary />
          )}

          {activeTab === 'calculators' && (
            <CalculatorsPage />
          )}

          {activeTab === 'progress' && (
            <ProgressDashboard
              onResetProgress={() => {
                refreshProgress();
              }}
              onOpenAbout={() => setIsAboutOpen(true)}
            />
          )}
        </Suspense>
      </main>

      {/* Navegación Inferior Móvil */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleTabChange}
      />

      {/* Modal Oficial de Identidad y Autoría */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Pantalla de bienvenida / onboarding (primera vez) */}
      <OnboardingWelcome
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />
    </div>
  );
}
