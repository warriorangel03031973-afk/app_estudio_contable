// src/data/salariosMinimos.js
// Tabla Oficial de Salarios Mínimos de Nicaragua emitida por el MITRAB y la Comisión Nacional de Salario Mínimo (CNSM)
// Instrumento Legal: Acuerdo Ministerial No. 02-2026 (La Gaceta No. 43)
// Vigencia: 1 de marzo de 2026 al 28 de febrero de 2027 (Zona Franca desde el 1 de enero de 2026)

export const SALARIOS_MINIMOS_DATA = {
  instrumentoLegal: "Acuerdo Ministerial No. 02-2026 (MITRAB) • Acta No. 1 CNSM",
  publicacionGaceta: "La Gaceta, Diario Oficial No. 43",
  vigencia: "1 de marzo de 2026 al 28 de febrero de 2027",
  ajusteGeneral: "4.0% (Sector general) • 6.7% (Régimen de Zona Franca)",
  sectores: [
    {
      id: "agropecuario",
      sector: "Agropecuario",
      monto2025: 5950.02,
      monto2026: 6188.02,
      ajuste: "4.0%",
      nota: "Salario más alimentación por cuenta del empleador (en especie o compensación estipulada)."
    },
    {
      id: "micro-pequena-industria",
      sector: "Micro y pequeña industria artesanal y turística nacional",
      monto2025: 6268.83,
      monto2026: 6519.58,
      ajuste: "4.0%",
      nota: "Aplica a talleres artesanales, panaderías locales y hospedajes turísticos familiares categorizados por INTUR/MIFIC."
    },
    {
      id: "gobierno-municipal",
      sector: "Gobierno Central y Municipal",
      monto2025: 7419.90,
      monto2026: 7716.70,
      ajuste: "4.0%",
      nota: "Aplica a servidores públicos de ministerios, entes autónomos y municipalidades del país."
    },
    {
      id: "manufactura",
      sector: "Industrias Manufactureras",
      monto2025: 8000.46,
      monto2026: 8320.48,
      ajuste: "4.0%",
      nota: "Plantas procesadoras de alimentos, bebidas, tabacaleras e industrias de transformación bajo régimen fiscal ordinario."
    },
    {
      id: "servicios-comunales",
      sector: "Servicios comunales, sociales y personales",
      monto2025: 8341.29,
      monto2026: 8674.94,
      ajuste: "4.0%",
      nota: "Clínicas privadas, farmacias, seguridad física privada, limpieza y servicios de mantenimiento."
    },
    {
      id: "pesca",
      sector: "Pesca",
      monto2025: 9047.20,
      monto2026: 9409.09,
      ajuste: "4.0%",
      nota: "Faenas pesqueras industriales y artesanales en el Caribe y Pacífico de Nicaragua."
    },
    {
      id: "zona-franca",
      sector: "Industria sujeta a régimen especial (Zona Franca)",
      monto2025: 9359.46,
      monto2026: 9986.46,
      ajuste: "6.7%",
      nota: "Vigente desde el 1 de enero de 2026 conforme acuerdo tripartito multianual de Zonas Francas."
    },
    {
      id: "minas-canteras",
      sector: "Minas y Canteras",
      monto2025: 10686.02,
      monto2026: 11113.46,
      ajuste: "4.0%",
      nota: "Extracción minera de oro, plata y canteras de materiales pétreos en Bonanza, Siuna, La Libertad."
    },
    {
      id: "comercio-transporte-servicios",
      sector: "Electricidad, gas y agua; comercio, restaurantes y hoteles; transporte, almacenamiento y comunicaciones",
      monto2025: 10913.54,
      monto2026: 11350.08,
      ajuste: "4.0%",
      nota: "Sector comercial mayorista y minorista, supermercados, telecomunicaciones (Claro/Tigo) y distribución de energía."
    },
    {
      id: "construccion-financiero",
      sector: "Construcción, establecimientos financieros y seguros",
      monto2025: 13315.61,
      monto2026: 13848.23,
      ajuste: "4.0%",
      nota: "Banca comercial supervisada por SIBOIF, aseguradoras, sociedades financieras y proyectos de construcción."
    }
  ]
};

/**
 * Función utilitaria para consultar salarios mínimos por ID o sector
 */
export function getSalarioMinimoById(id) {
  return SALARIOS_MINIMOS_DATA.sectores.find(s => s.id === id) || null;
}
