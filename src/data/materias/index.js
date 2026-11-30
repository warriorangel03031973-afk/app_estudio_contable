// src/data/materias/index.js
// Central export of all materia modules

import { unidadesContableBasico } from './basico/contable.js';
import { unidadesFiscalBasico } from './basico/fiscal.js';
import { unidadesCostosLaboralBasico } from './basico/costosLaboral.js';
import { unidadesContabilidadCostosBasico } from './basico/contabilidadCostos.js';
import { unidadesMatematicaFinancieraBasico } from './basico/matematicaFinanciera.js';
import { unidadesContabilidadIntermediaBasico } from './basico/contabilidadIntermedia.js';

import { unidadesContableAvanzado } from './avanzado/contable.js';
import { unidadesFiscalAvanzado } from './avanzado/fiscal.js';
import { unidadesCostosLaboralAvanzado } from './avanzado/costosLaboral.js';
import { unidadesContabilidadSuperiorAvanzado } from './avanzado/contabilidadSuperior.js';

import { unidadesEspecializadaCarrera } from './carrera/especializada.js';
import { unidadesCostosPresupuestoCarrera } from './carrera/costosPresupuesto.js';
import { unidadesFinanzasCarrera } from './carrera/finanzas.js';
import { unidadesAuditoriaEticaCarrera } from './carrera/auditoriaEtica.js';
import { unidadesDerechoTributarioCarrera } from './carrera/derechoTributario.js';
import { unidadesAuditoriaForenseCarrera } from './carrera/auditoriaForense.js';
import { unidadesContabilidadesEspecialesCarrera } from './carrera/contabilidadesEspeciales.js';

export const MATERIAS_DATA = {
  basico: {
    contable: {
      id: "contable",
      titulo: "Contabilidad General y NIIF PYMES",
      descripcion: "Fundamentos patrimoniales, catálogo nicaragüense, técnica de partida doble y ciclo contable.",
      unidades: unidadesContableBasico
    },
    contabilidadCostos: {
      id: "contabilidadCostos",
      titulo: "Contabilidad de Costos I",
      descripcion: "Fundamentos, control de materiales, mano de obra, CIF y sistema por órdenes específicas en Nicaragua",
      unidades: unidadesContabilidadCostosBasico
    },
    fiscal: {
      id: "fiscal",
      titulo: "Legislación Tributaria (Ley 822)",
      descripcion: "IVA del 15%, régimen de retenciones en la fuente (1% - 20%), impuestos municipales (IMI), proceso aduanero de importación (DUCA-D, DGA y franquicias) y formularios de declaración, carga masiva en VET y declaración municipal ALMA.",
      unidades: unidadesFiscalBasico
    },
    costosLaboral: {
      id: "costosLaboral",
      titulo: "Laboral, Nómina y Seguridad Social",
      descripcion: "Cálculo de nómina en Nicaragua con INSS (7%), IR progresivo (Art. 23 LCT), horas extras (100%), cargas patronales diferenciadas INSS (21.5%/22.5%), INATEC (2%) y provisiones 8.33% (Aguinaldo, Vacaciones, Indemnización Art. 45 CT).",
      unidades: unidadesCostosLaboralBasico
    },
    matematicaFinanciera: {
      id: "matematicaFinanciera",
      titulo: "Matemática Financiera Aplicada (Nicaragua)",
      descripcion: "Interés simple, compuesto, anualidades, amortización, equivalencia de capitales y ecuaciones de valor en Córdoba (C$).",
      unidades: unidadesMatematicaFinancieraBasico
    },
    contabilidadIntermedia: {
      id: "contabilidadIntermedia",
      titulo: "Contabilidad Intermedia (Control de Activos)",
      descripcion: "Control de efectivo, cuentas por cobrar, propiedad planta y equipo, activos intangibles, pasivos y provisiones (NIIF PYMES).",
      unidades: unidadesContabilidadIntermediaBasico
    }
  },
  avanzado: {
    contable: {
      id: "contable",
      titulo: "Estados Financieros NIIF y Cierre",
      descripcion: "Presentación integral de estados financieros, flujo de efectivo y gestión del diferencial cambiario.",
      unidades: unidadesContableAvanzado
    },
    fiscal: {
      id: "fiscal",
      titulo: "IR Corporativo y Fiscalidad Avanzada",
      descripcion: "Comparación de IR 30% vs. PMD, conciliación fiscal del resultado y técnica de retención asumida.",
      unidades: unidadesFiscalAvanzado
    },
    costosLaboral: {
      id: "costosLaboral",
      titulo: "Nómina Avanzada y Liquidaciones Laborales",
      descripcion: "Salarios variables, séptimo día, proyección de IR, subsidios INSS, maternidad y riesgos laborales, liquidación completa por Art. 45 CT y cuentas por cobrar al INSS en Nicaragua.",
      unidades: unidadesCostosLaboralAvanzado
    },
    contabilidadSuperior: {
      id: "contabilidadSuperior",
      titulo: "Contabilidad Superior (Grupos Económicos)",
      descripcion: "Auditoría de agencias/sucursales, combinaciones de negocios, consolidación, conversión moneda extranjera, fusiones y liquidaciones.",
      unidades: unidadesContabilidadSuperiorAvanzado
    }
  },
  carrera: {
    especializada: {
      id: "especializada",
      titulo: "Contabilidad Especializada",
      descripcion: "Contabilidad bancaria SIBOIF/MUC, constitución y reservas de sociedades mercantiles y seguros (Ley 733).",
      unidades: unidadesEspecializadaCarrera
    },
    costosPresupuesto: {
      id: "costosPresupuesto",
      titulo: "Costos Avanzados y Presupuestos",
      descripcion: "Costeo por procesos continuos y estándar, presupuesto maestro y análisis costo-volumen-utilidad (CVU).",
      unidades: unidadesCostosPresupuestoCarrera
    },
    finanzas: {
      id: "finanzas",
      titulo: "Gestión Financiera Corporativa y NIIF 18",
      descripcion: "Análisis financiero, capital de trabajo, VAN, TIR, WACC, apalancamiento y presentación bajo NIIF 18",
      unidades: unidadesFinanzasCarrera
    },
    auditoriaEtica: {
      id: "auditoriaEtica",
      titulo: "Auditoría Integral y Ética Profesional",
      descripcion: "Código de Ética IFAC/CCPN, control interno COSO, auditoría financiera con dictámenes NIA y auditoría gubernamental NAGUN/CGR.",
      unidades: unidadesAuditoriaEticaCarrera
    },
    derechoTributario: {
      id: "derechoTributario",
      titulo: "Derecho Tributario y Defensa Fiscal (Ley 562)",
      descripcion: "Código Tributario, fiscalización DGI, recursos administrativos, prescripción, solvencia fiscal, auditoría preventiva VET.",
      unidades: unidadesDerechoTributarioCarrera
    },
    auditoriaForense: {
      id: "auditoriaForense",
      titulo: "Auditoría Forense, de Sistemas y Proyectos",
      descripcion: "Auditoría forense, técnicas de investigación, auditoría de sistemas/ERP, formulación y evaluación de proyectos, análisis financiero forense.",
      unidades: unidadesAuditoriaForenseCarrera
    },
    contabilidadesEspeciales: {
      id: "contabilidadesEspeciales",
      titulo: "Contabilidades Especiales: Agropecuaria, Cooperativas y Construcción",
      descripcion: "Contabilidad agropecuaria y activos biológicos (NIC 41 / Sección 34 NIIF PYMES), cooperativas (Ley 499 / CONACOOP) y empresas constructoras (NIIF 15 / Sección 23 NIIF PYMES) con casos prácticos, asientos contables y cuentas T.",
      unidades: unidadesContabilidadesEspecialesCarrera
    }
  }
};
