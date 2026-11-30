// src/utils/calculadoras/costosDepreciacion.js
// Motores de cálculo de costos y depreciación 100% offline para Pinolero Learning (Nicaragua).
// Funciones puras sin dependencias de UI ni estado de React.
// NIIF para PYMES Sección 17 (Propiedad, Planta y Equipo) y Sección 5 (Modelo CVU).

export const round2 = (v) => Math.round((Number(v) || 0) * 100) / 100;

// =========================================================================
// SUB-PESTAÑA 1: PUNTO DE EQUILIBRIO (MODELO COSTO-VOLUMEN-UTILIDAD / CVU)
// =========================================================================

/**
 * Calcula el punto de equilibrio bajo el modelo CVU.
 */
export function calcularPuntoEquilibrio({
  precioVentaUnitario,
  costoVariableUnitario,
  costosFijosTotales,
  utilidadDeseada = 0,
}) {
  const PV = Number(precioVentaUnitario) || 0;
  const CV = Number(costoVariableUnitario) || 0;
  const CF = Number(costosFijosTotales) || 0;
  const U = Number(utilidadDeseada) || 0;

  const margenUnitario = round2(PV - CV);
  const razonMargen = PV > 0 ? round2((margenUnitario / PV) * 100) : 0;

  const esValido = PV > CV;

  let puntoEquilibrioUnidadesDecimal = 0;
  let puntoEquilibrioUnidadesEnteras = 0;
  let puntoEquilibrioCordobas = 0;
  let metaUtilidadUnidadesDecimal = 0;
  let metaUtilidadUnidadesEnteras = 0;
  let metaUtilidadCordobas = 0;

  if (esValido) {
    puntoEquilibrioUnidadesDecimal = round2(CF / margenUnitario);
    puntoEquilibrioUnidadesEnteras = Math.ceil(CF / margenUnitario);
    puntoEquilibrioCordobas = round2(CF / (margenUnitario / PV));

    metaUtilidadUnidadesDecimal = round2((CF + U) / margenUnitario);
    metaUtilidadUnidadesEnteras = Math.ceil((CF + U) / margenUnitario);
    metaUtilidadCordobas = round2(metaUtilidadUnidadesDecimal * PV);
  }

  return {
    precioVentaUnitario: round2(PV),
    costoVariableUnitario: round2(CV),
    costosFijosTotales: round2(CF),
    utilidadDeseada: round2(U),
    margenUnitario,
    razonMargen,
    esValido,
    puntoEquilibrioUnidadesDecimal,
    puntoEquilibrioUnidadesEnteras,
    puntoEquilibrioCordobas,
    metaUtilidadUnidadesDecimal,
    metaUtilidadUnidadesEnteras,
    metaUtilidadCordobas,
  };
}

// =========================================================================
// SUB-PESTAÑA 2: DEPRECIACIÓN DE P.P.E. (NIIF PYMES SECCIÓN 17)
// =========================================================================

export const METODOS_DEPRECIACION = [
  { valor: 'linea_recta', etiqueta: 'Línea Recta' },
  { valor: 'suma_digitos', etiqueta: 'Suma de Dígitos de los Años' },
  { valor: 'unidades_producidas', etiqueta: 'Unidades Producidas / Horas / Kilómetros' },
];

/**
 * Calcula la tabla de depreciación completa.
 */
export function calcularDepreciacion({
  nombreActivo,
  costoAdquisicion,
  valorResidual,
  vidaUtil,
  metodo,
  capacidadTotal = 0,
  produccionPeriodo = 0,
}) {
  const C = Number(costoAdquisicion) || 0;
  const VR = Number(valorResidual) || 0;
  const N = Number(vidaUtil) || 0;
  const importeDepreciable = round2(C - VR);
  const esValido = C > VR && N > 0;

  const tabla = [];
  let depreciacionAcumulada = 0;

  if (esValido) {
    if (metodo === 'linea_recta') {
      const depreciacionAnual = round2(importeDepreciable / N);
      for (let anio = 1; anio <= N; anio++) {
        // Último año: ajustar para que coincida exactamente con el valor residual
        let dep = depreciacionAnual;
        if (anio === N) {
          const acumuladoProyectado = depreciacionAcumulada + dep;
          const restante = round2(importeDepreciable - acumuladoProyectado);
          if (restante !== 0) {
            dep = round2(dep + restante);
          }
        }
        depreciacionAcumulada = round2(depreciacionAcumulada + dep);
        const valorLibros = round2(C - depreciacionAcumulada);
        tabla.push({
          anio,
          depreciacionAnual: dep,
          depreciacionAcumulada,
          valorLibros,
        });
      }
    } else if (metodo === 'suma_digitos') {
      const sumaDigitos = (N * (N + 1)) / 2;
      for (let anio = 1; anio <= N; anio++) {
        const añosRestantes = N - anio + 1;
        let dep = round2(importeDepreciable * (añosRestantes / sumaDigitos));
        // Último año: ajustar para que coincida exactamente con el valor residual
        if (anio === N) {
          const acumuladoProyectado = depreciacionAcumulada + dep;
          const restante = round2(importeDepreciable - acumuladoProyectado);
          if (restante !== 0) {
            dep = round2(dep + restante);
          }
        }
        depreciacionAcumulada = round2(depreciacionAcumulada + dep);
        const valorLibros = round2(C - depreciacionAcumulada);
        tabla.push({
          anio,
          depreciacionAnual: dep,
          depreciacionAcumulada,
          valorLibros,
        });
      }
    } else if (metodo === 'unidades_producidas') {
      const CT = Number(capacidadTotal) || 0;
      const PP = Number(produccionPeriodo) || 0;
      const costoPorUnidad = CT > 0 ? round2(importeDepreciable / CT) : 0;
      const depreciacionPeriodo = round2(costoPorUnidad * PP);
      tabla.push({
        anio: 1,
        depreciacionAnual: depreciacionPeriodo,
        depreciacionAcumulada: depreciacionPeriodo,
        valorLibros: round2(C - depreciacionPeriodo),
      });
    }
  }

  const depreciacionAño1 = tabla.length > 0 ? tabla[0].depreciacionAnual : 0;
  const cuotaMensualPromedio = round2(depreciacionAño1 / 12);
  const valorLibrosFinal = tabla.length > 0 ? tabla[tabla.length - 1].valorLibros : C;

  return {
    nombreActivo,
    costoAdquisicion: round2(C),
    valorResidual: round2(VR),
    vidaUtil: N,
    metodo,
    importeDepreciable,
    depreciacionAño1: round2(depreciacionAño1),
    cuotaMensualPromedio,
    tabla,
    valorLibrosFinal: round2(valorLibrosFinal),
    esValido,
    capacidadTotal: round2(capacidadTotal),
    produccionPeriodo: round2(produccionPeriodo),
  };
}
