// src/pages/LegalLibrary.jsx
// Buscador rápido de artículos de la LCT, Código del Trabajo, INSS y NIIF para PYMES

import React, { useState, useMemo } from 'react';
import { Search, Scale, BookOpen, Bookmark, Filter, X } from 'lucide-react';
import { NORMATIVA_DB } from '../data/normativa';
import LegalModal from '../components/study/LegalModal';
import { getBookmarks } from '../utils/storage';

// Grupos de filtro fijos (no derivados de datos) para evitar scroll horizontal infinito en móvil
const FILTER_GROUPS = [
  "Todas",
  "NIIF",
  "NIC",
  "NIA",
  "LCT (Ley 822)",
  "Código Tributario (Ley 562)",
  "Código del Trabajo (Ley 185)",
  "INSS",
  "INATEC",
  "PLAFT / UAF",
  "Comercio y Otras",
];

function grupoPara(norma) {
  const id = (norma.id || "").toUpperCase();
  const c = (norma.categoria || "").toLowerCase();

  // PLAFT / UAF
  if (c.includes("plaft") || c.includes("uaf") || id.startsWith("PLAFT-") || id.startsWith("UAF-"))
    return "PLAFT / UAF";

  // NIIF vs NIC exacto por código
  if (id.startsWith("NIIF-")) return "NIIF";
  if (id.startsWith("NIC-")) return "NIC";

  // LCT
  if (c.includes("ley de concertación") || c.includes("ley 822")) return "LCT (Ley 822)";

  // Código Tributario Ley 562
  if (c.includes("código tributario") || c.includes("ley 562")) return "Código Tributario (Ley 562)";

  // Código del Trabajo
  if (c.includes("código del trabajo")) return "Código del Trabajo (Ley 185)";

  // INSS
  if (c.includes("inss") || c.includes("seguridad social")) return "INSS";

  // INATEC
  if (c.includes("inatec")) return "INATEC";

  // NIA - auditoría / ética
  if (c.includes("auditoría") || c.includes("ética profesional")) return "NIA";

  // NIIF por categoría/título fallback (normas cuyo id no empieza por NIIF- pero pertenecen al marco)
  if (
    c.includes("niif") ||
    c.includes("para pymes") ||
    c.includes("marco conceptual") ||
    c.includes("normas internacionales de información financiera")
  )
    return "NIIF";

  return "Comercio y Otras";
}

export default function LegalLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [activeModalId, setActiveModalId] = useState(null);
  const [filterOnlyBookmarks, setFilterOnlyBookmarks] = useState(false);

  const allNormas = useMemo(() => Object.values(NORMATIVA_DB), []);
  const bookmarkedIds = useMemo(() => getBookmarks(), [activeModalId]);

  // Filtrado reactivo en memoria
  const filteredNormas = useMemo(() => {
    return allNormas.filter((norma) => {
      const matchesSearch =
        norma.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        norma.resumen.toLowerCase().includes(searchTerm.toLowerCase()) ||
        norma.texto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        norma.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat =
        selectedCategory === 'Todas' ||
        grupoPara(norma) === selectedCategory;

      const matchesBookmark = !filterOnlyBookmarks || bookmarkedIds.includes(norma.id);

      return matchesSearch && matchesCat && matchesBookmark;
    });
  }, [allNormas, searchTerm, selectedCategory, filterOnlyBookmarks, bookmarkedIds]);

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {/* Encabezado */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center">
            <Scale size={18} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
            Biblioteca Legal Offline
          </span>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
          Compendio Jurídico y Tributario de Nicaragua
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
          Consulta artículos textuales de la Ley 822 (LCT), Código del Trabajo, resoluciones del INSS y normas contables NIIF para PYMES.
        </p>
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por artículo, tema (ej. IVA 15%, Art. 45, Retención)..."
            className="w-full pl-11 pr-10 py-3.5 bg-surface rounded-2xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 text-xs sm:text-sm text-ink placeholder:text-ink-muted shadow-xs transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-ink-muted hover:text-ink"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filtro de Guardados */}
        <button
          onClick={() => setFilterOnlyBookmarks(!filterOnlyBookmarks)}
          className={`w-full sm:w-auto flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
            filterOnlyBookmarks
              ? 'bg-amber-100 text-amber-900 border-amber-300'
              : 'bg-surface text-ink-light border-surface-border hover:bg-paper'
          }`}
        >
          <Bookmark size={13} className={filterOnlyBookmarks ? "fill-amber-600" : ""} />
          <span>Guardados ({bookmarkedIds.length})</span>
        </button>

        {/* Cuadrícula de categorías principales */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {FILTER_GROUPS.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-w-0 px-2.5 py-2 rounded-xl text-xs font-semibold text-center transition-all border leading-tight ${
                selectedCategory === cat
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-surface text-ink-light border-surface-border hover:bg-paper'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resultados de la búsqueda */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-ink-muted px-1">
          <span>{filteredNormas.length} normas encontradas</span>
          {searchTerm && <span>Filtro activo: "{searchTerm}"</span>}
        </div>

        {filteredNormas.length === 0 ? (
          <div className="p-8 text-center bg-surface rounded-2xl border border-surface-border space-y-2">
            <Scale size={32} className="mx-auto text-ink-muted" />
            <p className="text-sm font-serif font-bold text-ink">No se encontraron artículos</p>
            <p className="text-xs text-ink-light">Intenta con otro término de búsqueda o cambia de categoría.</p>
          </div>
        ) : (
          filteredNormas.map((norma) => (
            <div
              key={norma.id}
              onClick={() => setActiveModalId(norma.id)}
              className="bg-surface p-4 sm:p-5 rounded-2xl border border-surface-border hover:border-primary/40 hover:shadow-book-hover transition-all cursor-pointer active:scale-[0.99] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-paper text-terracotta border border-surface-border">
                  {norma.id}
                </span>
                <span className="text-[11px] text-ink-muted font-medium truncate max-w-[200px]">
                  {norma.categoria}
                </span>
              </div>

              <h3 className="font-serif font-bold text-sm sm:text-base text-ink hover:text-primary transition-colors">
                {norma.titulo}
              </h3>

              <p className="text-xs text-ink-light line-clamp-2 leading-relaxed">
                {norma.resumen}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-primary font-semibold">
                <span>Ver artículo completo y aplicación</span>
                <span>Leer →</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Reutilizable */}
      <LegalModal
        normaId={activeModalId}
        isOpen={!!activeModalId}
        onClose={() => setActiveModalId(null)}
      />
    </div>
  );
}
