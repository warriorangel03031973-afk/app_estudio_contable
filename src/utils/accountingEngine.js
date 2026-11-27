// src/utils/accountingEngine.js
// Motor de validación contable (Partida Doble) y cálculo dinámico de Estados Financieros

/**
 * Formatea un número bajo estándar contable estricto:
 * - Separador de miles y 2 decimales (ej. 1,250.00)
 * - Valores negativos entre paréntesis (ej. (1,250.00)), nunca con signo menos adelante.
 */
export function formatAccountingNumber(value, { showZero = true } = {}) {
  const num = Number(value) || 0;
  if (Math.abs(num) < 0.005) {
    return showZero ? '0.00' : '-';
  }
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(num));
  return num < 0 ? `(${formatted})` : formatted;
}

/**
 * Regla 1: Auditoría y Cuadre de Registros.
 * Ningún asiento debe procesarse o validarse si ABS(SUM(debe) - SUM(haber)) > 0.01.
 */
export function validateJournalEntry(asiento = []) {
  if (!Array.isArray(asiento) || asiento.length === 0) {
    return {
      valid: false,
      totalDebe: 0,
      totalHaber: 0,
      diferencia: 0,
      error: 'El asiento contable no contiene líneas de movimiento.',
    };
  }

  const totalDebe = asiento.reduce((sum, item) => sum + (Number(item.debe) || 0), 0);
  const totalHaber = asiento.reduce((sum, item) => sum + (Number(item.haber) || 0), 0);
  const diferencia = Math.abs(totalDebe - totalHaber);
  const valid = diferencia <= 0.01;

  return {
    valid,
    totalDebe,
    totalHaber,
    diferencia,
    error: valid
      ? null
      : `Asiento descuadrado: la diferencia entre Debe (${formatAccountingNumber(totalDebe)}) y Haber (${formatAccountingNumber(totalHaber)}) es de C$ ${formatAccountingNumber(diferencia)} (supera la tolerancia de C$ 0.01).`,
  };
}

/**
 * Calcula dinámicamente el Estado de Costo de Producción y Ventas (ECPV).
 */
export function calcularEstadoCostos(datos) {
  const {
    mpInicial = 0,
    comprasNetasMP = 0,
    mpFinal = 0,
    salariosMOD = 0,
    cargasPatronalesMOD = 0,
    prestacionesMOD = 0,
    cifItems = [],
    peInicial = 0,
    peFinal = 0,
    variacionCIF = 0,
    ptInicial = 0,
    ptFinal = 0,
  } = datos;

  const mpDisponible = mpInicial + comprasNetasMP;
  const mpUtilizada = mpDisponible - Math.abs(mpFinal);
  const totalMOD = salariosMOD + cargasPatronalesMOD + prestacionesMOD;
  const totalCIF = cifItems.reduce((sum, item) => sum + (Number(item.monto) || 0), 0);

  const costoProduccionIncurrido = mpUtilizada + totalMOD + totalCIF;
  const costoArticulosProducidos = costoProduccionIncurrido + peInicial - Math.abs(peFinal) + variacionCIF;
  const costoVentas = costoArticulosProducidos + ptInicial - Math.abs(ptFinal);

  return {
    mpDisponible,
    mpUtilizada,
    totalMOD,
    totalCIF,
    costoProduccionIncurrido,
    costoArticulosProducidos,
    costoVentas,
  };
}

/**
 * Calcula dinámicamente el Estado de Resultados Integral (NIIF 18 / Función y Naturaleza)
 * integrando el Costo de Producción y Ventas + Variaciones en Costos en la columna Parcial.
 */
export function calcularEstadoResultados(datos, costoProduccionVentas) {
  const {
    ventasBrutas = 0,
    rebajasDescuentosVentas = 0, // positivo en entrada, se resta
    variacionesCostos = 0,       // (+/-) Variaciones en Costos (positivo aumenta costo, negativo lo reduce)
    gastosVenta = 0,
    gastosAdmin = 0,
    gastosNaturaleza = [],
    ingresosInversion = [],
    costosFinanciacion = [],
    tasaIR = 0.30,
  } = datos;

  const ventasNetas = ventasBrutas - Math.abs(rebajasDescuentosVentas);

  // Desglose de Costo de Ventas en columna Parcial:
  // Costo de Producción y Ventas (Estado de Costos) + (+/-) Variaciones en Costos = Total Costo de Ventas
  const totalCostoVentas = costoProduccionVentas + variacionesCostos;
  const utilidadBruta = ventasNetas - totalCostoVentas;

  const totalGastosFuncion = Math.abs(gastosVenta) + Math.abs(gastosAdmin);
  const totalGastosNaturaleza = gastosNaturaleza.reduce(
    (sum, item) => sum + Math.abs(Number(item.monto) || 0),
    0
  );

  // Resultado de Operación (debe coincidir por función y por naturaleza)
  const resultadoOperacionFuncion = utilidadBruta - totalGastosFuncion;
  const resultadoOperacionNaturaleza = ventasNetas - totalGastosNaturaleza;

  const totalInversion = ingresosInversion.reduce(
    (sum, item) => sum + (Number(item.monto) || 0),
    0
  );
  const resultadoAntesFinanciacion = resultadoOperacionFuncion + totalInversion;

  const totalFinanciacion = costosFinanciacion.reduce(
    (sum, item) => sum + (Number(item.monto) || 0), // negativos si son gastos
    0
  );
  const utilidadAntesImpuestos = resultadoAntesFinanciacion + totalFinanciacion;

  const irCorriente = utilidadAntesImpuestos > 0 ? utilidadAntesImpuestos * tasaIR : 0;
  const utilidadNeta = utilidadAntesImpuestos - irCorriente;

  return {
    ventasNetas,
    costoProduccionVentas,
    variacionesCostos,
    totalCostoVentas,
    utilidadBruta,
    totalGastosFuncion,
    totalGastosNaturaleza,
    resultadoOperacionFuncion,
    resultadoOperacionNaturaleza,
    totalInversion,
    resultadoAntesFinanciacion,
    totalFinanciacion,
    utilidadAntesImpuestos,
    irCorriente,
    utilidadNeta,
  };
}

/**
 * Calcula dinámicamente el Balance General (Estado de Situación Financiera),
 * aplicando la naturaleza de las cuentas (restando cuentas reguladoras [CR])
 * e integrando automáticamente la Utilidad Neta del Estado de Resultados en Patrimonio.
 */
export function calcularBalanceGeneral(datos, utilidadNetaDinamica) {
  const sumarGrupo = (cuentas = []) =>
    cuentas.reduce((sum, c) => {
      const monto = Number(c.monto) || 0;
      // Si es cuenta reguladora (esReguladora: true), resta aunque venga positiva
      return sum + (c.esReguladora ? -Math.abs(monto) : monto);
    }, 0);

  const totalActivoCorriente = sumarGrupo(datos.activoCorriente);
  const totalActivoNoCorriente = sumarGrupo(datos.activoNoCorriente);
  const totalActivo = totalActivoCorriente + totalActivoNoCorriente;

  const totalPasivoCorriente = sumarGrupo(datos.pasivoCorriente);
  const totalPasivoNoCorriente = sumarGrupo(datos.pasivoNoCorriente);
  const totalPasivo = totalPasivoCorriente + totalPasivoNoCorriente;

  // Integrar automáticamente la Utilidad/Pérdida Neta en Patrimonio
  const patrimonioBase = sumarGrupo(datos.patrimonioBase);
  const totalPatrimonio = patrimonioBase + (Number(utilidadNetaDinamica) || 0);

  const totalPasivoPatrimonio = totalPasivo + totalPatrimonio;
  const diferenciaCuadre = Math.abs(totalActivo - totalPasivoPatrimonio);
  const estaCuadrado = diferenciaCuadre <= 0.01;

  return {
    totalActivoCorriente,
    totalActivoNoCorriente,
    totalActivo,
    totalPasivoCorriente,
    totalPasivoNoCorriente,
    totalPasivo,
    patrimonioBase,
    utilidadNeta: Number(utilidadNetaDinamica) || 0,
    totalPatrimonio,
    totalPasivoPatrimonio,
    diferenciaCuadre,
    estaCuadrado,
  };
}
