// src/utils/calculadoras/fiscalNicaragua.js
// Motores de cálculo fiscal y aduanero 100% offline para Pinolero Learning (Nicaragua).
// Funciones puras sin dependencias de UI ni estado de React.
// Ley 822 (LCT), IR 30%, PMD, IVA 15%, Retenciones, IMI 1%, DUCA-D / DGA.

const round2 = (v) => Math.round((Number(v) || 0) * 100) / 100;

export { round2 };

export const RETENCIONES_IR = [
  { valor: '0', etiqueta: '0% (No aplica)' },
  { valor: '1', etiqueta: '1% (Compra agrícola / bolsa)' },
  { valor: '2', etiqueta: '2% (Bienes y servicios generales)' },
  { valor: '10', etiqueta: '10% (Servicios profesionales)' },
  { valor: '20', etiqueta: '20% (No residentes)' },
];

export const PMD_ALIQUOTAS = [
  { valor: '1', etiqueta: '1%' },
  { valor: '2', etiqueta: '2%' },
  { valor: '3', etiqueta: '3%' },
];

// =========================================================================
// SUB-PESTAÑA 1: Facturación, IVA 15%, Retenciones IR e IMI 1% (Ley 822)
// =========================================================================

export function calcularFacturacionIVA({
  tipoOperacion, // 'compra' | 'venta'
  subtotal,
  regimenIva, // 'gravado' | 'exento'
  retencionIr, // '0' | '1' | '2' | '10' | '20'
  imi = false,
}) {
  const S = Math.max(0, Number(subtotal) || 0);
  const esGravado = regimenIva === 'gravado';
  const iva = esGravado ? round2(S * 0.15) : 0;
  const totalFacturado = round2(S + iva);
  const pctIr = Math.max(0, Number(retencionIr) || 0);
  const montoRetencionIr = esGravado || pctIr > 0 ? round2(S * (pctIr / 100)) : 0;
  const retencionImi = imi ? round2(S * 0.01) : 0;
  const neto = round2(totalFacturado - montoRetencionIr - retencionImi);

  const debeCompra = round2(S + iva);
  const haberCompra = round2(montoRetencionIr + retencionImi + neto);

  const debeVenta = round2(neto + montoRetencionIr + retencionImi);
  const haberVenta = round2(S + iva);

  return {
    tipoOperacion,
    subtotal: round2(S),
    regimenIva,
    iva,
    totalFacturado,
    retencionIr: montoRetencionIr,
    pctIr,
    retencionImi,
    imi,
    neto,
    debeCompra,
    haberCompra,
    debeVenta,
    haberVenta,
    cuadradoCompra: round2(debeCompra - haberCompra) === 0,
    cuadradoVenta: round2(debeVenta - haberVenta) === 0,
  };
}

// =========================================================================
// SUB-PESTAÑA 2: Conciliación IR Anual (IR 30% vs. PMD)
// =========================================================================

export function calcularIRAnual({
  ingresosBrutos,
  gastosContables,
  gastosNoDeducibles,
  anticiposIr,
  pmdAlicuota, // '1' | '2' | '3'
}) {
  const IB = Math.max(0, Number(ingresosBrutos) || 0);
  const GC = Math.max(0, Number(gastosContables) || 0);
  const GND = Math.max(0, Number(gastosNoDeducibles) || 0);
  const Ant = Math.max(0, Number(anticiposIr) || 0);
  const pctPMD = Math.max(0, Number(pmdAlicuota) || 0);

  const rentaNetaGravable = round2(Math.max(0, IB - GC + GND));
  const irCausado = round2(rentaNetaGravable * 0.30);
  const pmd = round2(IB * (pctPMD / 100));
  const impuestoDefinitivo = round2(Math.max(irCausado, pmd));
  const prevalece = irCausado >= pmd ? 'ir30' : 'pmd';
  const saldoNeto = round2(impuestoDefinitivo - Ant);

  return {
    ingresosBrutos: round2(IB),
    gastosContables: round2(GC),
    gastosNoDeducibles: round2(GND),
    anticiposIr: round2(Ant),
    pmdAlicuota: pctPMD,
    rentaNetaGravable,
    irCausado,
    pmd,
    impuestoDefinitivo,
    prevalece,
    saldoNeto,
  };
}

// =========================================================================
// SUB-PESTAÑA 3: Liquidación de Póliza de Importación (DUCA-D / DGA)
// =========================================================================

export function calcularDUCA_D({
  fob,
  flete,
  seguro,
  tipoCambio,
  tasaDai, // %
  tasaIsc, // %
  tsim, // US$
  exonerarDai = false,
  exonerarIsc = false,
  exonerarIva = false,
}) {
  const FOB = Math.max(0, Number(fob) || 0);
  const Flete = Math.max(0, Number(flete) || 0);
  const Seguro = Math.max(0, Number(seguro) || 0);
  const TC = Math.max(0, Number(tipoCambio) || 0);
  const pctDai = Math.max(0, Number(tasaDai) || 0);
  const pctIsc = Math.max(0, Number(tasaIsc) || 0);
  const TSIM_US = Math.max(0, Number(tsim) || 0);

  const cifUs = round2(FOB + Flete + Seguro);
  const cifCs = round2(cifUs * TC);
  const tsimCs = round2(TSIM_US * TC);

  // Cálculo sin exoneraciones (para determinar el ahorro fiscal)
  const daiSinExon = round2(cifCs * (pctDai / 100));
  const iscSinExon = round2((cifCs + daiSinExon) * (pctIsc / 100));
  const baseIvaSinExon = round2(cifCs + daiSinExon + iscSinExon + tsimCs);
  const ivaSinExon = round2(baseIvaSinExon * 0.15);
  const totalSinExoneracion = round2(daiSinExon + iscSinExon + tsimCs + ivaSinExon);

  // Cálculo aplicando exoneraciones / franquicias
  const daiCs = exonerarDai ? 0 : daiSinExon;
  const iscCs = exonerarIsc ? 0 : round2((cifCs + daiCs) * (pctIsc / 100));
  const baseImponibleIva = round2(cifCs + daiCs + iscCs + tsimCs);
  const ivaImportacion = exonerarIva ? 0 : round2(baseImponibleIva * 0.15);

  const costoCapitalizable = round2(cifCs + daiCs + iscCs + tsimCs);
  const impuestoRecuperable = ivaImportacion;
  const totalImpuestosDGA = round2(daiCs + iscCs + tsimCs + ivaImportacion);
  const ahorroFiscal = round2(Math.max(0, totalSinExoneracion - totalImpuestosDGA));

  const debe = round2(costoCapitalizable + impuestoRecuperable);
  const haber = round2(cifCs + totalImpuestosDGA);

  return {
    fob: round2(FOB),
    flete: round2(Flete),
    seguro: round2(Seguro),
    tipoCambio: round2(TC),
    tasaDai: pctDai,
    tasaIsc: pctIsc,
    tsim: round2(TSIM_US),
    exonerarDai,
    exonerarIsc,
    exonerarIva,
    cifUs,
    cifCs,
    daiCs,
    iscCs,
    tsimCs,
    baseImponibleIva,
    ivaImportacion,
    costoCapitalizable,
    impuestoRecuperable,
    totalImpuestosDGA,
    totalSinExoneracion,
    ahorroFiscal,
    debe,
    haber,
    cuadrado: round2(debe - haber) === 0,
  };
}
