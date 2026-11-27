// src/components/study/ChartOfAccountsExplorer.jsx
// Explorador interactivo del Catálogo de Cuentas e Instructivo Contable (NIIF PYMES - Nicaragua)

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, BookOpen, Scale, ArrowDownRight, ArrowUpRight, CheckCircle2, AlertCircle, Filter, X } from 'lucide-react';
import { CATALOGO_CUENTAS, searchCatalogoCuentas } from '../../data/catalogoCuentas';

export default function ChartOfAccountsExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [grupoFilter, setGrupoFilter] = useState('Todos');
  const [expandedCode, setExpandedCode] = useState(null);

  const filterOptions = [
    'Todos',
    '1. Activos',
    '2. Pasivos',
    '3. Patrimonio',
    '4-6. Resultados'
  ];

  const cuentasFiltradas = useMemo(() => {
    return searchCatalogoCuentas(searchTerm, grupoFilter);
  }, [searchTerm, grupoFilter]);

  const toggleExpand = (codigo) => {
    setExpandedCode(prev => prev === codigo ? null : codigo);
  };

  return (
    <div className="my-6 rounded-3xl border border-surface-border bg-surface shadow-book overflow-hidden">
      {/* Cabecera del Explorador */}
      <div className="p-5 sm:p-6 bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
            <BookOpen size={20} />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
              NIIF para PYMES & NIIF Full • Nicaragua
            </span>
            <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
              Catálogo de Cuentas e Instructivo Contable (5 Dígitos)
            </h3>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
          Estructura decimal codificada a <strong>5 dígitos (Nivel 5: Subcuenta Analítica de Detalle)</strong> con dinámica de cargos, abonos y tratamiento fiscal DGI según la Ley 822 y NIIF vigentes.
        </p>
      </div>

      {/* Controles de Búsqueda y Filtros */}
      <div className="p-4 sm:p-5 bg-paper/60 border-b border-surface-border space-y-3">
        {/* Barra de Búsqueda */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por código (ej. 111, 215) o nombre (ej. IVA, Caja, Inventario)..."
            className="w-full pl-10 pr-9 py-2.5 bg-surface rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 text-xs sm:text-sm text-ink placeholder:text-ink-muted shadow-xs transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filtros por Grupo */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted flex items-center gap-1 flex-shrink-0">
            <Filter size={12} />
            <span>Filtrar:</span>
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setGrupoFilter(opt)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                grupoFilter === opt
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-surface text-ink-light border-surface-border hover:bg-surface-muted'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-ink-muted px-1">
          <span>Mostrando {cuentasFiltradas.length} cuentas registradas</span>
          <span>Toca una cuenta para ver su dinámica de cargo y abono</span>
        </div>
      </div>

      {/* Lista de Cuentas */}
      <div className="divide-y divide-surface-border max-h-[600px] overflow-y-auto">
        {cuentasFiltradas.length === 0 ? (
          <div className="p-8 text-center text-ink-muted space-y-2">
            <BookOpen size={32} className="mx-auto text-ink-muted/50" />
            <p className="text-sm font-semibold">No se encontraron cuentas con ese criterio.</p>
            <p className="text-xs">Prueba con términos como "Bancos", "IVA", "117" o "Retención".</p>
          </div>
        ) : (
          cuentasFiltradas.map((cuenta) => {
            const isExpanded = expandedCode === cuenta.codigo;
            const esDeudora = cuenta.naturaleza === "Deudora";
            const esValuacion = cuenta.clasificacion.includes("Valuación");

            return (
              <div key={cuenta.codigo} className="transition-colors hover:bg-paper/30">
                {/* Fila Encabezado de la Cuenta */}
                <button
                  type="button"
                  onClick={() => toggleExpand(cuenta.codigo)}
                  className="w-full text-left p-3.5 sm:p-4 flex items-start sm:items-center justify-between gap-3 focus:outline-none"
                >
                  <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                    {/* Código con estilo formal */}
                    <span className="font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-lg bg-surface-muted border border-surface-border text-primary flex-shrink-0">
                      {cuenta.codigo}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-ink truncate">
                          {cuenta.nombre}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-ink-muted truncate mt-0.5">
                        <span>{cuenta.cuentaMayor}</span>
                        {cuenta.cuentaDivisionaria && (
                          <>
                            <span>•</span>
                            <span className="text-primary font-medium">{cuenta.cuentaDivisionaria}</span>
                          </>
                        )}
                        <span>•</span>
                        <span>{cuenta.subgrupo}</span>
                      </div>
                    </div>
                  </div>

                  {/* Badges de Naturaleza y Acordeón */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      esValuacion
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : esDeudora
                        ? 'bg-blue-100 text-blue-900 border border-blue-200'
                        : 'bg-orange-100 text-orange-900 border border-orange-200'
                    }`}>
                      {cuenta.naturaleza}
                    </span>

                    <div className="w-7 h-7 rounded-lg bg-paper border border-surface-border flex items-center justify-center text-ink-muted">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                </button>

                {/* Contenido Desplegable: Instructivo Contable */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 bg-paper/40 border-t border-surface-border space-y-4 text-ink animate-in fade-in duration-200">
                    {/* Metadatos y Definición */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-ink-light">Clasificación:</span>
                        <span className="px-2 py-0.5 rounded-md bg-surface border border-surface-border text-ink font-medium">
                          {cuenta.clasificacion}
                        </span>
                        <span className="font-semibold text-ink-light ml-2">Grupo:</span>
                        <span className="px-2 py-0.5 rounded-md bg-surface border border-surface-border text-ink font-medium">
                          {cuenta.grupo}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-light leading-relaxed bg-surface p-3.5 rounded-xl border border-surface-border">
                        <strong className="text-ink">Definición Contable: </strong>
                        {cuenta.definicion}
                      </p>
                    </div>

                    {/* Dinámica de Cargo y Abono (2 Columnas) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Columna Verde: Se Carga (Debe) */}
                      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center gap-2 text-forest-dark font-bold text-xs uppercase tracking-wider pb-1.5 border-b border-emerald-200/80">
                          <ArrowDownRight size={16} className="text-forest" />
                          <span>Se Carga (Debe):</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-ink-light leading-relaxed">
                          {cuenta.seCarga.map((motivo, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-forest font-bold mt-0.5">•</span>
                              <span>{motivo}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Columna Terracota: Se Acredita (Haber) */}
                      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider pb-1.5 border-b border-amber-200/80">
                          <ArrowUpRight size={16} className="text-amber-800" />
                          <span>Se Acredita (Haber):</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-ink-light leading-relaxed">
                          {cuenta.seAcredita.map((motivo, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-amber-700 font-bold mt-0.5">•</span>
                              <span>{motivo}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Nota Fiscal / NIIF Nicaragua */}
                    {cuenta.notaNica && (
                      <div className="bg-surface rounded-xl border-l-4 border-primary p-3.5 border border-surface-border flex items-start gap-2.5">
                        <Scale size={16} className="text-primary flex-shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                            Nota Fiscal & NIIF en Nicaragua:
                          </span>
                          <p className="text-xs text-ink-light leading-relaxed">
                            {cuenta.notaNica}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
