// src/pages/Home.jsx
// Selector de Nivel (Básico / Avanzado / Avanzado II) y tarjetas de Submódulos

import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  FileSpreadsheet,
  Calculator,
  Building2,
  PieChart,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Bookmark,
  Sparkles,
  Scale,
  Search,
  X
} from 'lucide-react';
import { NIVELES, SUBMODULOS_INFO, MATERIAS_DATA } from '../data';
import ProgressRing from '../components/quiz/ProgressRing';
import LegalBadge from '../components/study/LegalBadge';

export default function Home({
  activeLevel,
  onChangeLevel,
  onSelectSubmodule,
  userProgress = {},
  onOpenNorma
}) {
  const currentLevelInfo = NIVELES.find(n => n.id === activeLevel) || NIVELES[0];
  const submodulosData = MATERIAS_DATA[activeLevel] || {};
  const submodulosKeys = Object.keys(submodulosData);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Build searchable index of all units across all levels
  const allUnitsIndex = useMemo(() => {
    const index = [];
    Object.entries(MATERIAS_DATA).forEach(([levelKey, levelData]) => {
      Object.entries(levelData).forEach(([subKey, subData]) => {
        (subData.unidades || []).forEach(unidad => {
          index.push({
            id: unidad.id,
            level: levelKey,
            submodule: subKey,
            submoduleTitle: subData.titulo,
            unitNumber: unidad.numero,
            title: unidad.titulo,
            subtitle: unidad.subtitulo,
            descripcion: subData.descripcion,
          });
        });
      });
    });
    return index;
  }, []);

  // Filter units based on search query
  const filteredUnits = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return allUnitsIndex.filter(u =>
      u.title.toLowerCase().includes(query) ||
      u.subtitle.toLowerCase().includes(query) ||
      u.submoduleTitle.toLowerCase().includes(query) ||
      u.level.toLowerCase().includes(query) ||
      u.descripcion?.toLowerCase().includes(query)
    );
  }, [searchQuery, allUnitsIndex]);

  // Función para obtener icono dinámico
  const getSubIcon = (iconoName) => {
    switch (iconoName) {
      case 'BookOpen': return BookOpen;
      case 'FileSpreadsheet': return FileSpreadsheet;
      case 'Calculator': return Calculator;
      case 'Building2': return Building2;
      case 'PieChart': return PieChart;
      case 'TrendingUp': return TrendingUp;
      case 'ShieldCheck': return ShieldCheck;
      default: return BookOpen;
    }
  };

  // Calcular progreso específico de un submódulo
  const getSubmoduleStats = (subId) => {
    const sub = submodulosData[subId];
    if (!sub || !sub.unidades || sub.unidades.length === 0) {
      return { total: 0, completed: 0, pct: 0 };
    }
    const total = sub.unidades.length;
    let completedCount = 0;
    sub.unidades.forEach(u => {
      if (userProgress[u.id]?.completed) {
        completedCount++;
      }
    });
    const pct = Math.round((completedCount / total) * 100);
    return { total, completed: completedCount, pct };
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-200">
      {/* Banner Editorial de Bienvenida */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-dark to-[#0B1727] text-white p-6 sm:p-8 shadow-book">
        {/* Adorno de fondo estilo encuadernación */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 rounded-full bg-white/5 pointer-events-none blur-2xl" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-amber-200">
            <Sparkles size={14} />
            <span>Guía Oficial de Consulta y Estudio 100% Offline</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Pinolero Learning
          </h2>

          <p className="font-serif text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
            Compendio Contable, Tributario, Laboral y NIIF • Nicaragua
          </p>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Aprende paso a paso con catálogo a 5 dígitos, Ley 822 (LCT), Código del Trabajo, reformas del INSS, NIIF para PYMES y NIIF Full (incluyendo NIIF 18), SIBOIF, NIA y NAGUN.
          </p>
        </div>
      </div>

      {/* Selector de Nivel Segmentado (Básico vs Avanzado vs Avanzado II) */}
      <div className="bg-surface p-1.5 rounded-2xl border border-surface-border shadow-xs grid grid-cols-3 gap-1">
        {NIVELES.map((nivel) => {
          const isActive = activeLevel === nivel.id;
          return (
            <button
              key={nivel.id}
              onClick={() => onChangeLevel(nivel.id)}
              className={`py-2.5 px-2 rounded-xl text-center transition-all ${
                isActive
                  ? 'bg-primary text-white font-bold shadow-xs'
                  : 'text-ink-muted hover:text-ink font-semibold'
              }`}
            >
              <div className="text-xs sm:text-sm font-serif truncate">{nivel.nombre}</div>
              <div className={`text-[10px] sm:text-[11px] font-sans truncate ${isActive ? 'text-slate-200' : 'text-ink-muted'}`}>
                {nivel.id === 'carrera' ? 'Especialización' : nivel.id === 'avanzado' ? 'Cierre & NIIF' : 'Fundamentos'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Descripción del Nivel Activo */}
      <div className="px-1">
        <p className="text-xs sm:text-sm text-ink-light italic">
          {currentLevelInfo.descripcion}
        </p>
      </div>

      {/* Búsqueda Global de Temas, Conceptos y Normas */}
      <div className="relative my-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted text-lg" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(e.target.value.trim().length > 0);
            }}
            onFocus={() => setShowSearchResults(searchQuery.trim().length > 0)}
            onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
            placeholder="Buscar temas, conceptos, normas... (ej: Mercado de Valores, Cooperativas, Retención, DUCA, Depreciación)"
            className="w-full pl-10 pr-10 py-2.5 bg-surface border border-surface-border rounded-xl text-sm text-ink placeholder-ink-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setShowSearchResults(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors p-1"
              aria-label="Limpiar búsqueda"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Resultados de búsqueda */}
        {showSearchResults && filteredUnits.length > 0 && (
          <div className="absolute z-50 w-full mt-1 bg-surface border border-surface-border rounded-xl shadow-book overflow-hidden max-h-96 overflow-y-auto">
            <div className="px-3 py-2 border-b border-surface-border text-xs font-semibold text-ink-muted flex items-center justify-between">
              <span>{filteredUnits.length} resultado{filteredUnits.length !== 1 ? 's' : ''} encontrado{filteredUnits.length !== 1 ? 's' : ''}</span>
              <button
                onClick={() => setShowSearchResults(false)}
                className="text-ink-muted hover:text-ink text-xs"
              >
                Cerrar
              </button>
            </div>
            <div className="py-2 max-h-80 overflow-y-auto">
              {filteredUnits.map((unit, idx) => (
                <button
                  key={unit.id}
                  onClick={() => {
                    onSelectSubmodule(unit.submodule);
                    setTimeout(() => {
                      // Find the unit in the submodule and navigate
                      // We'll use a custom event to navigate to the unit
                      window.dispatchEvent(new CustomEvent('navigate-to-unit', { detail: { unitId: unit.id } }));
                    }, 50);
                    setSearchQuery('');
                    setShowSearchResults(false);
                  }}
                  className="w-full px-3 py-2.5 text-left hover:bg-paper/50 transition-colors border-b border-surface-border/50 last:border-0 group"
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-lg bg-primary-soft text-primary flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      {unit.unitNumber}
                    </span>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="font-semibold text-ink group-hover:text-primary truncate">{unit.title}</p>
                      <p className="text-[10px] text-ink-muted truncate">{unit.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-ink-muted ml-2">
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-primary-soft text-primary font-medium">
                      {unit.level === 'basico' ? 'Básico' : unit.level === 'avanzado' ? 'Avanzado' : 'Carrera'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-soft text-amber-700 font-medium">
                      {unit.submoduleTitle}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tarjetas de Submódulos del Nivel Activo */}
      <div className="space-y-4">
        <h3 className="font-serif font-bold text-lg text-ink px-1 flex items-center justify-between">
          <span>Materias de Estudio ({currentLevelInfo.nombre})</span>
          <span className="text-xs font-sans text-ink-muted font-normal">
            {submodulosKeys.length} {submodulosKeys.length === 1 ? 'Módulo' : 'Módulos Clave'}
          </span>
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {submodulosKeys.map((subKey) => {
            const moduloDetalle = submodulosData[subKey] || {};
            const subMeta = SUBMODULOS_INFO.find(s => s.id === subKey) || {
              id: subKey,
              titulo: moduloDetalle.titulo,
              subtitulo: moduloDetalle.descripcion,
              icono: 'BookOpen',
              bgClass: 'bg-primary-soft text-primary',
              borderClass: 'border-primary/20',
              badgeClass: 'bg-primary text-white'
            };
            const Icon = getSubIcon(subMeta.icono);
            const stats = getSubmoduleStats(subKey);

            return (
              <div
                key={subKey}
                onClick={() => onSelectSubmodule(subKey)}
                className="group relative bg-surface p-5 sm:p-6 rounded-2xl border border-surface-border hover:border-primary/40 hover:shadow-book-hover transition-all cursor-pointer active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <span className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${subMeta.bgClass}`}>
                      <Icon size={24} />
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-base sm:text-lg text-ink group-hover:text-primary transition-colors">
                        {moduloDetalle.titulo || subMeta.titulo}
                      </h4>
                      <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                        {moduloDetalle.descripcion || subMeta.subtitulo}
                      </p>
                      <div className="flex items-center gap-3 pt-2 text-xs text-ink-muted">
                        <span className="font-medium">
                          {stats.completed} de {stats.total} unidades completadas
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Anillo de progreso del submódulo */}
                  <div className="flex flex-col items-center justify-center">
                    <ProgressRing
                      percentage={stats.pct}
                      size={48}
                      strokeWidth={4.5}
                      color={stats.pct === 100 ? '#276749' : '#1A365D'}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-surface-border flex items-center justify-between text-xs font-semibold text-primary">
                  <span>Explorar {stats.total} Unidades Didácticas</span>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Entrar</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accesos Rápidos a Artículos Frecuentes de Nicaragua */}
      <div className="bg-surface-muted/50 p-5 rounded-2xl border border-surface-border space-y-3">
        <div className="flex items-center gap-2">
          <Scale size={18} className="text-terracotta" />
          <h4 className="font-serif font-bold text-sm text-ink">
            Normas de Consulta Rápida (Nicaragua)
          </h4>
        </div>
        <p className="text-xs text-ink-light">
          Toca cualquier artículo para consultar su base legal exacta sin salir de la app:
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <LegalBadge normaId="LCT-ART107" label="IVA 15% (Art. 107 LCT)" />
          <LegalBadge normaId="LCT-ART87" label="Retenciones 2% (Art. 87 LCT)" />
          <LegalBadge normaId="CT-ART45" label="Indemnización (Art. 45 CT)" />
          <LegalBadge normaId="CT-ART93" label="Aguinaldo (Art. 93 CT)" />
          <LegalBadge normaId="INSS-LABORAL" label="INSS 7% Laboral" />
          <LegalBadge normaId="SIBOIF-MUC" label="SIBOIF (Bancaria)" />
          <LegalBadge normaId="NIA-DICTAMEN" label="NIA (Dictámenes)" />
          <LegalBadge normaId="NAGUN-CGR" label="NAGUN (CGR)" />
        </div>
      </div>
    </div>
  );
}
