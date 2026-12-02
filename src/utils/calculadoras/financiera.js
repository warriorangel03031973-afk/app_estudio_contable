// src/utils/calculadoras/financiera.js
// Motores de cálculo financiero 100% offline para Pinolero Learning (Nicaragua).
// Funciones puras sin dependencias de UI ni estado de React.

import { CATALOGO_CUENTAS } from '../../data/catalogoCuentas.js';

export const MONEDAS = [
  { codigo: 'C$', nombre: 'Córdoba Oro (C$)', simbolo: 'C$', locale: 'es-NI', currency: 'NIO' },
  { codigo: 'US$', nombre: 'Dólar Estadounidense (US$)', simbolo: 'US$', locale: 'en-US', currency: 'USD' },
];

export const FRECUENCIAS_CAPITALIZACION = [
  { valor: 'mensual', etiqueta: 'Mensual', n: 12 },
  { valor: 'trimestral', etiqueta: 'Trimestral', n: 4 },
  { valor: 'semestral', etiqueta: 'Semestral', n: 2 },
  { valor: 'anual', etiqueta: 'Anual', n: 1 },
];

export const SISTEMA_AMORTIZACION = [
  { valor: 'frances', etiqueta: 'Cuota Nivelada (Sistema Francés)' },
  { valor: 'aleman', etiqueta: 'Saldos Insolutos / Cuota Decreciente (Sistema Alemán)' },
];

export const PLAZO_UNIDADES = [
  { valor: 'meses', etiqueta: 'Meses' },
  { valor: 'anios', etiqueta: 'Años' },
];

export const round2 = (v) => Math.round((Number(v) || 0) * 100) / 100;

export function obtenerMoneda(codigo) {
  return MONEDAS.find((m) => m.codigo === codigo) || MONEDAS[0];
}

export function formatoMoneda(valor, codigoMoneda = 'C$') {
  const moneda = obtenerMoneda(codigoMoneda);
  const num = Number(valor) || 0;
  return new Intl.NumberFormat(moneda.locale, {
    style: 'currency',
    currency: moneda.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num).replace(moneda.currency === 'NIO' ? 'NIO' : 'USD', moneda.simbolo);
}

export function formatoNumero(valor, decimales = 2) {
  return new Intl.NumberFormat('es-NI', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(Number(valor) || 0);
}

export function formatoPorcentaje(valor, decimales = 2) {
  return `${formatoNumero(Number(valor) || 0, decimales)}%`;
}

// =========================================================================
// A) MATEMÁTICA FINANCIERA
// =========================================================================

/**
 * Interés Simple: I = P × r × t ; M = P + I
 */
export function calcularInteresSimple({ capital, tasaAnual, anos }) {
  const P = Number(capital) || 0;
  const r = Number(tasaAnual) / 100 || 0;
  const t = Number(anos) || 0;
  const interes = P * r * t;
  const montoFinal = P + interes;
  return {
    capital: round2(P),
    tasaAnual: round2(r * 100),
    anos: round2(t),
    interes: round2(interes),
    montoFinal: round2(montoFinal),
    descripcion: 'Interés Simple: I = C × i × t',
    tipo: 'simple',
  };
}

/**
 * Interés Compuesto: M = P × (1 + i/n)^(n×t)
 */
export function calcularInteresCompuesto({ capital, tasaAnual, anos, capitalizacion = 'mensual' }) {
  const P = Number(capital) || 0;
  const r = Number(tasaAnual) / 100 || 0;
  const t = Number(anos) || 0;
  const freq = FRECUENCIAS_CAPITALIZACION.find((f) => f.valor === capitalizacion) || FRECUENCIAS_CAPITALIZACION[0];
  const n = freq.n;
  const montoFinal = P * Math.pow(1 + r / n, n * t);
  const interes = montoFinal - P;
  const tasaEfectivaAnual = Math.pow(1 + r / n, n) - 1;
  const tasaPeriodica = r / n;
  return {
    capital: round2(P),
    tasaAnual: round2(r * 100),
    anos: round2(t),
    capitalizacion: freq.valor,
    n,
    interes: round2(interes),
    montoFinal: round2(montoFinal),
    tasaEfectivaAnual: round2(tasaEfectivaAnual * 100),
    tasaPeriodica: round2(tasaPeriodica * 100),
    descripcion: 'Interés Compuesto: M = C × (1 + i/n)^(n×t)',
    tipo: 'compuesto',
  };
}

/**
 * Mantenimiento de Valor (deslizamiento cambiario anual % tipo BCN):
 * Ajuste del monto futuro por erosión del poder adquisitivo / devaluación.
 */
export function calcularMantenimientoDeValor({ monto, tasaDeslizamientoAnual, anos }) {
  const M = Number(monto) || 0;
  const d = Number(tasaDeslizamientoAnual) / 100 || 0;
  const t = Number(anos) || 0;
  const factor = Math.pow(1 + d, t);
  const montoAjustado = M * factor;
  const ajuste = montoAjustado - M;
  return {
    monto: round2(M),
    tasaDeslizamientoAnual: round2(d * 100),
    anos: round2(t),
    factor: round2(factor),
    ajuste: round2(ajuste),
    montoAjustado: round2(montoAjustado),
    descripcion: 'Mantenimiento de Valor: M_aj = M × (1 + d)^t',
  };
}

/**
 * Conversor de Tasas: Nominal Anual → Efectiva Anual y periódica (nominal y efectiva).
 */
export function convertirTasa({ tasaNominalAnual, frecuencia = 'mensual' }) {
  const iNom = Number(tasaNominalAnual) / 100 || 0;
  const freq = FRECUENCIAS_CAPITALIZACION.find((f) => f.valor === frecuencia) || FRECUENCIAS_CAPITALIZACION[0];
  const n = freq.n;
  const tasaPeriodicaNominal = iNom / n;
  const tasaEfectivaAnual = Math.pow(1 + iNom / n, n) - 1;
  const tasaEfectivaPeriodica = tasaPeriodicaNominal;
  return {
    tasaNominalAnual: round2(iNom * 100),
    frecuencia: freq.valor,
    n,
    tasaPeriodicaNominal: round2(tasaPeriodicaNominal * 100),
    tasaEfectivaAnual: round2(tasaEfectivaAnual * 100),
    tasaEfectivaPeriodica: round2(tasaEfectivaPeriodica * 100),
    equivalencia: `${round2(iNom * 100)}% nominal anual = ${round2(tasaEfectivaAnual * 100)}% efectiva anual`,
  };
}

/**
 * Anualidades (Vencidas, Anticipadas y Diferidas con periodos de gracia).
 * Maneja tasa 0% sin división por cero.
 */
export function calcularAnualidad({
  renta,
  tasaPeriodica,
  periodos,
  tipo = 'vencida', // 'vencida' | 'anticipada' | 'diferida'
  periodosGracia = 0,
}) {
  const R = Math.max(0, Number(renta) || 0);
  const i = Math.max(0, Number(tasaPeriodica) || 0) / 100;
  const n = Math.max(0, Math.floor(Number(periodos) || 0));
  const k = tipo === 'diferida' ? Math.max(0, Math.floor(Number(periodosGracia) || 0)) : 0;

  if (n === 0 || R === 0) {
    return {
      renta: round2(R),
      tasaPeriodica: round2(i * 100),
      periodos: n,
      periodosGracia: k,
      tipo,
      valorPresente: 0,
      valorFuturo: 0,
      totalPagos: 0,
      interesTotal: 0,
    };
  }

  let vpBase;
  let vfBase;

  if (i === 0) {
    vpBase = R * n;
    vfBase = R * n;
  } else {
    vpBase = R * ((1 - Math.pow(1 + i, -n)) / i);
    vfBase = R * ((Math.pow(1 + i, n) - 1) / i);
  }

  let valorPresente = vpBase;
  let valorFuturo = vfBase;

  if (tipo === 'anticipada') {
    valorPresente = vpBase * (1 + i);
    valorFuturo = vfBase * (1 + i);
  } else if (tipo === 'diferida' && k > 0 && i > 0) {
    valorPresente = vpBase * Math.pow(1 + i, -k);
  }

  const totalPagos = round2(R * n);
  return {
    renta: round2(R),
    tasaPeriodica: round2(i * 100),
    periodos: n,
    periodosGracia: k,
    tipo,
    valorPresente: round2(valorPresente),
    valorFuturo: round2(valorFuturo),
    totalPagos,
    interesTotal: round2(Math.max(0, valorFuturo - totalPagos)),
  };
}

/**
 * Equivalencia de Capitales (Ecuación de Valor en fecha focal).
 * Calcula el pago único equivalente en la fecha focal dada una tasa anual y capitalización.
 */
export function calcularEquivalenciaCapitales({
  deudas = [], // [{ monto, plazoAnos }]
  tasaAnual,
  capitalizacion = 'mensual',
  fechaFocalAnos,
}) {
  const r = Math.max(0, Number(tasaAnual) || 0) / 100;
  const freq = FRECUENCIAS_CAPITALIZACION.find((f) => f.valor === capitalizacion) || FRECUENCIAS_CAPITALIZACION[0];
  const n = freq.n;
  const ff = Math.max(0, Number(fechaFocalAnos) || 0);

  const detalle = (deudas || []).map((d, idx) => {
    const monto = Math.max(0, Number(d.monto) || 0);
    const plazo = Math.max(0, Number(d.plazoAnos) || 0);
    const diffAnos = ff - plazo;
    const factor = r === 0 ? 1 : Math.pow(1 + r / n, n * diffAnos);
    const valorEnFechaFocal = round2(monto * factor);
    return {
      id: idx + 1,
      monto: round2(monto),
      plazoAnos: round2(plazo),
      diffAnos: round2(diffAnos),
      operacion: diffAnos >= 0 ? 'Capitaliza' : 'Descuenta',
      factor: Math.round(factor * 10000) / 10000,
      valorEnFechaFocal,
    };
  });

  const pagoUnicoEquivalente = round2(
    detalle.reduce((sum, item) => sum + item.valorEnFechaFocal, 0)
  );
  const sumaNominal = round2(
    detalle.reduce((sum, item) => sum + item.monto, 0)
  );

  return {
    tasaAnual: round2(r * 100),
    capitalizacion: freq.valor,
    n,
    fechaFocalAnos: round2(ff),
    detalle,
    sumaNominal,
    pagoUnicoEquivalente,
  };
}

// =========================================================================
// B) PRÉSTAMOS Y AMORTIZACIÓN
// =========================================================================

/**
 * Tabla de amortización completa.
 * Cuota Nivelada (Francés): cuota fija, interés decreciente, abono creciente.
 * Saldos Insolutos (Alemán): abono a capital fijo, cuota decreciente.
 */
export function calcularAmortizacion({ monto, tasaAnual, plazo, unidadPlazo = 'meses', sistema = 'frances' }) {
  const P = Math.max(0, Number(monto) || 0);
  const rAnual = Math.max(0, Number(tasaAnual) || 0) / 100;
  const rawN = unidadPlazo === 'anios' ? (Number(plazo) || 0) * 12 : (Number(plazo) || 0);
  const n = Math.max(0, Math.round(rawN)); // periodos mensuales enteros
  const i = rAnual / 12; // tasa periódica mensual

  if (P === 0 || n === 0) {
    return {
      monto: round2(P),
      tasaAnual: round2(rAnual * 100),
      plazo: n,
      unidadPlazo,
      sistema,
      cuotaInicial: 0,
      cuotaFinal: 0,
      totalInteres: 0,
      totalAbono: 0,
      costoTotal: round2(P),
      tabla: [],
    };
  }

  const tabla = [];
  let saldo = round2(P);
  let totalInteres = 0;
  let totalAbono = 0;
  const cuotaFija =
    sistema === 'frances'
      ? (i === 0 ? P / n : (P * i) / (1 - Math.pow(1 + i, -n)))
      : 0;
  const abonoFijo = sistema === 'aleman' ? P / n : 0;

  for (let per = 1; per <= n; per++) {
    const interes = round2(saldo * i);
    let abono;
    let cuota;

    if (sistema === 'frances') {
      if (per === n) {
        abono = round2(saldo);
        cuota = round2(abono + interes);
      } else {
        cuota = round2(cuotaFija);
        abono = round2(cuota - interes);
      }
    } else {
      // Alemán: abono a capital fijo
      abono = per === n ? round2(saldo) : round2(abonoFijo);
      cuota = round2(abono + interes);
    }

    const saldoFinal = per === n ? 0 : round2(saldo - abono);
    tabla.push({
      periodo: per,
      cuota,
      interes,
      abono,
      saldo: saldoFinal,
    });
    totalInteres = round2(totalInteres + interes);
    totalAbono = round2(totalAbono + abono);
    saldo = saldoFinal;
  }

  const primera = tabla[0] || {};
  const cuotaInicial = sistema === 'frances' ? tabla[0]?.cuota ?? 0 : primera.cuota;
  const cuotaFinal = sistema === 'frances' ? cuotaInicial : tabla[tabla.length - 1]?.cuota ?? 0;

  return {
    monto: round2(P),
    tasaAnual: round2(rAnual * 100),
    plazo: n,
    unidadPlazo,
    sistema,
    cuotaInicial: round2(cuotaInicial),
    cuotaFinal: round2(cuotaFinal),
    totalInteres,
    totalAbono,
    costoTotal: round2(totalAbono + totalInteres),
    tabla,
  };
}

/**
 * Asientos contables sugeridos (catálogo nicaragüense de 5 dígitos).
 * Desembolso compuesto (corriente / no corriente bajo NIIF Sección 4 / NIC 1)
 * y pago de la primera cuota.
 */
export function asientosContablesPrestamo({
  moneda,
  monto,
  porcionCorriente = 0,
  porcionNoCorriente = 0,
  cuotaInicial,
  interesPrimeraCuota,
  abonoCapitalPrimera,
}) {
  const cuentaBanco =
    moneda === 'US$'
      ? { codigo: '11132', nombre: 'Bancos Cuentas Corrientes Moneda Extranjera (US$)' }
      : { codigo: '11131', nombre: 'Bancos Cuentas Corrientes Moneda Nacional (C$)' };
  const cuentaCreditoCorto = CATALOGO_CUENTAS.find((c) => c.codigo === '21311');
  const cuentaCreditoLargo = CATALOGO_CUENTAS.find((c) => c.codigo === '22111');
  const cuentaInteres = CATALOGO_CUENTAS.find((c) => c.codigo === '61311');

  const desembolso = [
    { codigo: cuentaBanco.codigo, nombre: cuentaBanco.nombre, debe: round2(monto), haber: 0 },
  ];

  if (porcionCorriente > 0) {
    desembolso.push({
      codigo: '21311',
      nombre: cuentaCreditoCorto ? cuentaCreditoCorto.nombre : 'Préstamos Bancarios Corto Plazo (Porción Corriente)',
      debe: 0,
      haber: round2(porcionCorriente),
    });
  }

  if (porcionNoCorriente > 0) {
    desembolso.push({
      codigo: '22111',
      nombre: cuentaCreditoLargo ? cuentaCreditoLargo.nombre : 'Préstamos Bancarios a Largo Plazo (Porción No Corriente)',
      debe: 0,
      haber: round2(porcionNoCorriente),
    });
  }

  const primeraCuota = [
    {
      codigo: '21311',
      nombre: cuentaCreditoCorto ? cuentaCreditoCorto.nombre : 'Préstamos Bancarios Corto Plazo (Porción Corriente)',
      debe: round2(abonoCapitalPrimera),
      haber: 0,
    },
    {
      codigo: '61311',
      nombre: cuentaInteres ? cuentaInteres.nombre : 'Intereses Bancarios y Pérdida Cambiaria',
      debe: round2(interesPrimeraCuota),
      haber: 0,
    },
    { codigo: cuentaBanco.codigo, nombre: cuentaBanco.nombre, debe: 0, haber: round2(cuotaInicial) },
  ];

  return { desembolso, primeraCuota };
}

// =========================================================================
// C) EVALUACIÓN DE PROYECTOS (VAN / TIR)
// =========================================================================

export function calcularVAN({ inversion, wacc, flujos }) {
  const r = Number(wacc) / 100 || 0;
  if (r <= -1) return 0;
  const inv = Number(inversion) || 0;
  const van =
    -inv +
    (flujos || []).reduce((sum, f) => sum + (Number(f.monto) || 0) / Math.pow(1 + r, Number(f.anio) || 0), 0);
  return round2(van);
}

export function calcularTIR({ inversion, flujos }) {
  const inv = Number(inversion) || 0;
  const flows = (flujos || []).filter((f) => Number(f.monto) !== 0);
  const npv = (rate) =>
    -inv +
    flows.reduce((sum, f) => sum + (Number(f.monto) || 0) / Math.pow(1 + rate, Number(f.anio) || 0), 0);

  // Buscar límite superior donde NPV < 0
  let hi = 0.0001;
  while (hi < 1e6 && npv(hi) > 0) hi *= 2;
  if (hi >= 1e6 || !isFinite(npv(hi)) || npv(hi) > 0) {
    return null; // TIR no hallada en rango razonable
  }

  // Buscar límite inferior donde NPV > 0 (r se acerca a -1)
  let lo = -0.5;
  while (lo > -0.99999 && npv(lo) <= 0) lo = (lo - 1) / 2;
  if (lo <= -0.99999 || npv(lo) <= 0) {
    return null;
  }

  // Bisección
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid;
    else hi = mid;
  }
  return Math.round(((lo + hi) / 2) * 10000) / 10000;
}

export function calcularPayback({ inversion, flujos }) {
  const inv = Number(inversion) || 0;
  const ordered = [...(flujos || [])]
    .filter((f) => Number(f.anio) > 0)
    .sort((a, b) => Number(a.anio) - Number(b.anio));

  let acumulado = 0;
  const resultado = { anos: null, meses: null, anosDecimales: null, recuperado: false };

  for (const f of ordered) {
    const cf = Number(f.monto) || 0;
    const anio = Number(f.anio) || 0;
    if (acumulado < inv && acumulado + cf >= inv && cf > 0) {
      const fraccion = (inv - acumulado) / cf;
      const totalAnios = (anio - 1) + fraccion;
      resultado.anosDecimales = round2(totalAnios);
      resultado.anos = Math.floor(totalAnios);
      resultado.meses = Math.round((totalAnios - resultado.anos) * 12);
      if (resultado.meses === 12) {
        resultado.anos += 1;
        resultado.meses = 0;
      }
      resultado.recuperado = true;
      break;
    }
    acumulado += cf;
  }
  return resultado;
}

export function calcularRelacionBC({ inversion, wacc, flujos }) {
  const r = Number(wacc) / 100 || 0;
  if (r <= -1) return { bc: 0, pvIngresos: 0, pvEgresos: round2(Number(inversion) || 0) };
  const inv = Number(inversion) || 0;
  const pvIngresos = (flujos || [])
    .filter((f) => Number(f.monto) > 0)
    .reduce((sum, f) => sum + Number(f.monto) / Math.pow(1 + r, Number(f.anio) || 0), 0);
  const pvEgresos =
    inv +
    (flujos || [])
      .filter((f) => Number(f.monto) < 0)
      .reduce((sum, f) => sum + Math.abs(Number(f.monto)) / Math.pow(1 + r, Number(f.anio) || 0), 0);
  const bc = pvEgresos > 0 ? round2(pvIngresos / pvEgresos) : 0;
  return { bc, pvIngresos: round2(pvIngresos), pvEgresos: round2(pvEgresos) };
}

export function veredictoProyecto({ van, tir, wacc }) {
  const waccDecimal = Number(wacc) / 100 || 0;
  const vanPositivo = Number(van) > 0;
  const tirSuperaWACC = tir != null && tir > waccDecimal;
  const viable = vanPositivo && tirSuperaWACC;

  if (viable) {
    return {
      viable: true,
      clase: 'forest',
      etiqueta: 'PROYECTO VIABLE',
      mensaje:
        'El proyecto genera valor: VAN positivo y TIR superior al costo de oportunidad (WACC). Recomendado aceptar bajo criterio financiero.',
    };
  }
  if (!vanPositivo && !tirSuperaWACC) {
    return {
      viable: false,
      clase: 'terracotta',
      etiqueta: 'PROYECTO NO VIABLE',
      mensaje:
        'El proyecto destruye valor: VAN negativo y TIR inferior al WACC. No se recomienda aceptar.',
    };
  }
  return {
    viable: null,
    clase: 'amber',
    etiqueta: 'RESULTADO MIXTO',
    mensaje:
      'Señales contrapuestas entre VAN y TIR. Revisar supuestos de flujos de caja y tasa de descuento antes de decidir.',
  };
}
