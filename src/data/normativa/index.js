// src/data/normativa/index.js
// Exporta un mapa unificado NORMATIVA_DB consultable por ID para badges, drawers y glosario legal

import { niifPymesNicaragua } from './niifNic.js';
import { lctNicaragua } from './lctNicaragua.js';
import { laboralNicaragua } from './laboralNicaragua.js';
import { carreraNormas } from './carreraNormas.js';
import { plaftNicaragua } from './plaftNicaragua.js';
import { codigoTributarioNicaragua } from './codigoTributarioNicaragua.js';

export const NORMATIVA_DB = {
  ...niifPymesNicaragua,
  ...lctNicaragua,
  ...laboralNicaragua,
  ...carreraNormas,
  ...plaftNicaragua,
  ...codigoTributarioNicaragua,
};

/**
 * Función utilitaria para buscar un artículo o norma por ID
 * @param {string} id - Código identificador (ej. "CT-ART45", "LCT-ART107", "SIBOIF-MUC")
 * @returns {object|null}
 */
export function getNormaById(id) {
  if (!id) return null;
  return NORMATIVA_DB[id] || null;
}

/**
 * Retorna la lista completa de normas agrupadas por categoría
 */
export function getNormasAgrupadas() {
  const agrupadas = {
    "NIIF para PYMES": [],
    "NIIF Full / Actualización 2027": [],
    "Ley de Concertación Tributaria (Ley 822)": [],
    "Código del Trabajo (Ley 185)": [],
    "Seguridad Social e INATEC": [],
    "Regulación Bancaria y Seguros": [],
    "Auditoría y Ética Profesional": [],
    "Derecho Cooperativo y Economía Social": [],
    "Régimen Aduanero y Fiscal Especial": [],
    "Contabilidad Gubernamental y Finanzas Públicas": [],
    "Mercado de Valores y Bursátil": [],
    "Derecho Societario y Mercantil": [],
    "Regulación de Seguros y Reaseguros": [],
    "Ética Profesional y Deontología": [],
    "Auditoría Financiera y Aseguramiento": [],
    "Auditoría Gubernamental y Control Estatal": [],
    "Auditoría y Control Interno": [],
    "Otros": []
  };

  Object.values(NORMATIVA_DB).forEach(norma => {
    if (agrupadas[norma.categoria]) {
      agrupadas[norma.categoria].push(norma);
    } else if (norma.categoria.includes("Bancaria") || norma.categoria.includes("Seguros")) {
      agrupadas["Regulación Bancaria y Seguros"].push(norma);
    } else if (norma.categoria.includes("Auditoría") || norma.categoria.includes("Ética")) {
      agrupadas["Auditoría y Ética Profesional"].push(norma);
    } else if (norma.categoria.includes("Seguridad Social") || norma.categoria.includes("INATEC")) {
      agrupadas["Seguridad Social e INATEC"].push(norma);
    } else if (norma.categoria.includes("Código del Trabajo")) {
      agrupadas["Código del Trabajo (Ley 185)"].push(norma);
    } else if (norma.categoria.includes("Tributaria") || norma.categoria.includes("Arbitrios")) {
      agrupadas["Ley de Concertación Tributaria (Ley 822)"].push(norma);
    } else if (norma.categoria.includes("NIIF") || norma.categoria.includes("Financiera")) {
      agrupadas["NIIF para PYMES"].push(norma);
    } else if (norma.categoria.includes("Societario") || norma.categoria.includes("Mercantil")) {
      agrupadas["Derecho Societario y Mercantil"].push(norma);
    } else if (norma.categoria.includes("Seguros") || norma.categoria.includes("Reaseguros")) {
      agrupadas["Regulación de Seguros y Reaseguros"].push(norma);
    } else if (norma.categoria.includes("Deontología")) {
      agrupadas["Ética Profesional y Deontología"].push(norma);
    } else if (norma.categoria.includes("Aseguramiento")) {
      agrupadas["Auditoría Financiera y Aseguramiento"].push(norma);
    } else if (norma.categoria.includes("Gubernamental") || norma.categoria.includes("Control Estatal")) {
      agrupadas["Auditoría Gubernamental y Control Estatal"].push(norma);
    } else if (norma.categoria.includes("Control Interno")) {
      agrupadas["Auditoría y Control Interno"].push(norma);
    } else {
      agrupadas["Otros"].push(norma);
    }
  });

  return agrupadas;
}
