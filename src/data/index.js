// src/data/index.js
// Conector maestro de niveles, submódulos, unidades y normativa legal

import { NORMATIVA_DB, getNormaById, getNormasAgrupadas } from './normativa/index.js';
import { MATERIAS_DATA } from './materias/index.js';

export { NORMATIVA_DB, getNormaById, getNormasAgrupadas, MATERIAS_DATA };

export const NIVELES = [
  {
    id: "basico",
    nombre: "Nivel Básico",
    etiqueta: "Fundamentos y Operativa Diaria",
    descripcion: "Aprende los cimientos de la contabilidad nica, el catálogo NIIF PYMES, los impuestos del día a día (IVA, Retenciones) y la nómina básica con INSS e IR."
  },
  {
    id: "avanzado",
    nombre: "Nivel Avanzado",
    etiqueta: "Cierre Fiscal, NIIF y Consultoría",
    descripcion: "Domina los estados financieros NIIF PYMES, la conciliación fiscal de renta (IR 30% vs PMD), el diferencial cambiario y las liquidaciones del Art. 45 CT."
  },
  {
    id: "carrera",
    nombre: "Avanzado II",
    etiqueta: "Especialización",
    descripcion: "Contabilidad bancaria (SIBOIF), sociedades mercantiles, costos por procesos, presupuestos, evaluación de proyectos (WACC/VAN/TIR), NIIF avanzadas, auditoría NIA/COSO y gubernamental (NAGUN)."
  }
];

export const SUBMODULOS_INFO = [
  // Submódulos Nivel Básico & Avanzado
  {
    id: "contable",
    titulo: "Contabilidad & NIIF",
    subtitulo: "Patrimonio, Catálogo, Asientos y Estados Financieros",
    icono: "BookOpen",
    color: "primary",
    bgClass: "bg-primary-soft text-primary",
    borderClass: "border-primary/20",
    badgeClass: "bg-primary text-white"
  },
  {
    id: "fiscal",
    titulo: "Tributario & Ley 822",
    subtitulo: "IVA 15%, Retenciones DGI, IR Anual, PMD y Alcaldía",
    icono: "FileSpreadsheet",
    color: "terracotta",
    bgClass: "bg-terracotta-soft text-terracotta-dark",
    borderClass: "border-terracotta/20",
    badgeClass: "bg-terracotta text-white"
  },
  {
    id: "costosLaboral",
    titulo: "Laboral, Nómina e INSS",
    subtitulo: "Código del Trabajo, Liquidación Art. 45, INSS y Costos",
    icono: "Calculator",
    color: "forest",
    bgClass: "bg-forest-soft text-forest-dark",
    borderClass: "border-forest/20",
    badgeClass: "bg-forest text-white"
  },

  // Submódulos Nivel Avanzado II (Especialización)
  {
    id: "especializada",
    titulo: "Contabilidad Especializada",
    subtitulo: "Bancaria SIBOIF/MUC, Sociedades Mercantiles y Seguros Ley 733",
    icono: "Building2",
    color: "primary",
    bgClass: "bg-primary-soft text-primary",
    borderClass: "border-primary/20",
    badgeClass: "bg-primary text-white"
  },
  {
    id: "costosPresupuesto",
    titulo: "Costos y Presupuestos",
    subtitulo: "Costos por Procesos, Presupuesto Maestro y Modelo CVU",
    icono: "PieChart",
    color: "forest",
    bgClass: "bg-forest-soft text-forest-dark",
    borderClass: "border-forest/20",
    badgeClass: "bg-forest text-white"
  },
  {
    id: "finanzas",
    titulo: "Finanzas & NIIF Avanzadas",
    subtitulo: "Capital de Trabajo, WACC, VAN, TIR, Impuesto Diferido y Arrendamientos",
    icono: "TrendingUp",
    color: "terracotta",
    bgClass: "bg-terracotta-soft text-terracotta-dark",
    borderClass: "border-terracotta/20",
    badgeClass: "bg-terracotta text-white"
  },
  {
    id: "auditoriaEtica",
    titulo: "Auditoría Integral y Ética",
    subtitulo: "Código IFAC/CCPN, Control COSO, Dictámenes NIA y Gubernamental NAGUN",
    icono: "ShieldCheck",
    color: "primary",
    bgClass: "bg-primary-soft text-primary",
    borderClass: "border-primary/20",
    badgeClass: "bg-primary text-white"
  }
];

/**
 * Encuentra una unidad específica por su ID navegando en toda la estructura
 * @param {string} unitId
 * @returns {{ nivel: string, submodulo: string, unidad: object } | null}
 */
export function findUnitById(unitId) {
  for (const nivelKey of Object.keys(MATERIAS_DATA)) {
    const submodulos = MATERIAS_DATA[nivelKey];
    if (!submodulos) continue;
    for (const subKey of Object.keys(submodulos)) {
      const unidades = submodulos[subKey].unidades;
      const found = unidades.find(u => u.id === unitId);
      if (found) {
        return {
          nivel: nivelKey,
          submodulo: subKey,
          unidad: found
        };
      }
    }
  }
  return null;
}

/**
 * Retorna todas las unidades aplanadas con su metadata de nivel y submódulo
 */
export function getAllUnitsFlat() {
  const list = [];
  for (const nivelKey of Object.keys(MATERIAS_DATA)) {
    const submodulos = MATERIAS_DATA[nivelKey];
    if (!submodulos) continue;
    for (const subKey of Object.keys(submodulos)) {
      const subInfo = submodulos[subKey];
      subInfo.unidades.forEach(unidad => {
        list.push({
          nivel: nivelKey,
          submodulo: subKey,
          submoduloTitulo: subInfo.titulo,
          unidad
        });
      });
    }
  }
  return list;
}
