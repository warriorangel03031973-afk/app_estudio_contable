// src/components/calculadoras/LaboralYNominaView.jsx
// Sub-vista del módulo existente: Calculadoras Laborales y Salarios Mínimos.
// Lógica y cálculos mantenidos 100% iguales al módulo original de Pinolero Learning.

import React, { useState } from 'react';
import {
  Calculator,
  DollarSign,
  Briefcase,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Building,
  RotateCcw,
  Sparkles,
  Info,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { SALARIOS_MINIMOS_DATA } from '../../data/salariosMinimos';
import MoneyInput from './MoneyInput';

export default function LaboralYNominaView() {
  // Pestaña activa del módulo: 'salario-neto' | 'liquidacion' | 'salarios-minimos'
  const [activeTab, setActiveTab] = useState('salario-neto');

  // =========================================================================
  // ESTADO TAB 1: CALCULADORA DE SALARIO NETO, INSS E IR
  // =========================================================================
  const [salarioBasico, setSalarioBasico] = useState(15000);
  const [comisiones, setComisiones] = useState(0);
  const [horasExtras, setHorasExtras] = useState(0);
  const [tamanoEmpresa, setTamanoEmpresa] = useState('pequena'); // 'pequena' (<50, 21.5%) | 'grande' (>=50, 22.5%)

  // =========================================================================
  // ESTADO TAB 2: CALCULADORA DE LIQUIDACIÓN LABORAL (ART. 45 CT)
  // =========================================================================
  const [motivoSalida, setMotivoSalida] = useState('despido'); // 'despido' | 'renuncia'
  const [tipoSalarioLiq, setTipoSalarioLiq] = useState('fijo'); // 'fijo' | 'variable'
  const [salarioLiquidacion, setSalarioLiquidacion] = useState(18000);
  const [modoTiempo, setModoTiempo] = useState('manual'); // 'manual' | 'fechas'
  const [fechaIngreso, setFechaIngreso] = useState('2023-01-15');
  const [fechaSalida, setFechaSalida] = useState('2026-03-01');
  const [aniosManual, setAniosManual] = useState(3);
  const [mesesManual, setMesesManual] = useState(1);
  const [diasManual, setDiasManual] = useState(15);
  const [diasVacacionesPendientes, setDiasVacacionesPendientes] = useState(10);
  const [mesesAguinaldoPendientes, setMesesAguinaldoPendientes] = useState(3);
  const [diasAguinaldoPendientes, setDiasAguinaldoPendientes] = useState(0);

  // =========================================================================
  // ESTADO TAB 3: SALARIOS MÍNIMOS
  // =========================================================================
  const [periodoSalarios, setPeriodoSalarios] = useState('2026'); // '2026' | '2025'

  // =========================================================================
  // UTILIDADES DE PRECISIÓN Y FECHAS LOCALES
  // =========================================================================
  const round2 = (v) => Math.round(((Number(v) || 0) + Number.EPSILON) * 100) / 100;

  const parseLocalDate = (isoStr) => {
    if (!isoStr || typeof isoStr !== 'string') return null;
    const parts = isoStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  };

  // =========================================================================
  // CÁLCULOS TAB 1: SALARIO NETO
  // =========================================================================
  const baseSalario = Math.max(0, Number(salarioBasico) || 0);
  const comisionesMonto = Math.max(0, Number(comisiones) || 0);
  const horasExtrasCant = Math.max(0, Number(horasExtras) || 0);

  // Valor hora ordinaria = Salario / 240 hrs. Horas extras se pagan al 100% de recargo (doble)
  const montoHorasExtras = round2((baseSalario / 240) * 2 * horasExtrasCant);
  const totalDevengado = round2(baseSalario + comisionesMonto + montoHorasExtras);

  // Deducción INSS Laboral (7.0%)
  const inssLaboral = round2(totalDevengado * 0.07);
  const netoAntesIR = round2(totalDevengado - inssLaboral);

  // Proyección Anual para tabla Art. 23 Ley 822 (LCT)
  const proyeccionAnual = round2(netoAntesIR * 12);

  // Cálculo de IR Laboral Anual según Art. 23 LCT
  let irAnual = 0;
  if (proyeccionAnual > 500000) {
    irAnual = round2(82500 + (proyeccionAnual - 500000) * 0.30);
  } else if (proyeccionAnual > 350000) {
    irAnual = round2(45000 + (proyeccionAnual - 350000) * 0.25);
  } else if (proyeccionAnual > 200000) {
    irAnual = round2(15000 + (proyeccionAnual - 200000) * 0.20);
  } else if (proyeccionAnual > 100000) {
    irAnual = round2((proyeccionAnual - 100000) * 0.15);
  }

  const irMensual = round2(irAnual / 12);
  const irQuincenal = round2(irMensual / 2);
  const salarioNetoMensual = round2(totalDevengado - inssLaboral - irMensual);
  const salarioNetoQuincenal = round2(salarioNetoMensual / 2);

  // Costo Patronal
  const tasaInssPatronal = tamanoEmpresa === 'grande' ? 0.225 : 0.215;
  const inssPatronal = round2(totalDevengado * tasaInssPatronal);
  const inatec = round2(totalDevengado * 0.02);
  const provVacaciones = round2(totalDevengado / 12);    // 8.33%
  const provAguinaldo = round2(totalDevengado / 12);     // 8.33%
  const provIndemnizacion = round2(totalDevengado / 12); // 8.33% Art. 45 CT
  const totalCargasPatronales = round2(inssPatronal + inatec + provVacaciones + provAguinaldo + provIndemnizacion);
  const costoTotalEmpresa = round2(totalDevengado + totalCargasPatronales);

  // =========================================================================
  // CÁLCULOS TAB 2: LIQUIDACIÓN LABORAL
  // =========================================================================
  // Cálculo de tiempo laborado
  let aniosLiq = Math.max(0, Number(aniosManual) || 0);
  let mesesLiq = Math.max(0, Math.min(11, Number(mesesManual) || 0));
  let diasLiq = Math.max(0, Math.min(29, Number(diasManual) || 0));

  if (modoTiempo === 'fechas') {
    const dIngreso = parseLocalDate(fechaIngreso);
    const dSalida = parseLocalDate(fechaSalida);
    if (dIngreso && dSalida && dSalida >= dIngreso) {
      let y = dSalida.getFullYear() - dIngreso.getFullYear();
      let m = dSalida.getMonth() - dIngreso.getMonth();
      let d = dSalida.getDate() - dIngreso.getDate();
      if (d < 0) {
        m -= 1;
        d += 30; // convención contable
      }
      if (m < 0) {
        y -= 1;
        m += 12;
      }
      aniosLiq = Math.max(0, y);
      mesesLiq = Math.max(0, m);
      diasLiq = Math.max(0, d);
    } else {
      aniosLiq = 0;
      mesesLiq = 0;
      diasLiq = 0;
    }
  }

  const sueldoBaseLiq = Math.max(0, Number(salarioLiquidacion) || 0);
  const tiempoTotalAnios = aniosLiq + (mesesLiq / 12) + (diasLiq / 360);

  // Indemnización por Antigüedad Art. 45 CT:
  // 1 mes por cada uno de los primeros 3 años (máximo 3 meses) + 20 días por año a partir del 4to año
  // Tope legal estricto: 5 meses de salario.
  let mesesIndemnizacion = 0;
  if (motivoSalida === 'despido') {
    if (tiempoTotalAnios <= 3) {
      mesesIndemnizacion = tiempoTotalAnios * 1;
    } else {
      mesesIndemnizacion = 3 + (tiempoTotalAnios - 3) * (20 / 30);
    }
    // Aplicar tope máximo de 5 meses
    mesesIndemnizacion = Math.min(mesesIndemnizacion, 5);
  }

  const montoIndemnizacion = round2(mesesIndemnizacion * sueldoBaseLiq);

  // Vacaciones no gozadas
  const diasVac = Math.max(0, Number(diasVacacionesPendientes) || 0);
  const montoVacacionesBruto = round2((sueldoBaseLiq / 30) * diasVac);
  const inssVacaciones = round2(montoVacacionesBruto * 0.07);

  // IR sobre vacaciones liquidadas (proyección mensual estimada)
  const netoVacaciones = round2(montoVacacionesBruto - inssVacaciones);
  let irVacaciones = 0;
  const proyeccionVac = round2(netoVacaciones * 12);
  if (proyeccionVac > 500000) {
    irVacaciones = round2(((proyeccionVac - 500000) * 0.30 + 82500) / 12);
  } else if (proyeccionVac > 350000) {
    irVacaciones = round2(((proyeccionVac - 350000) * 0.25 + 45000) / 12);
  } else if (proyeccionVac > 200000) {
    irVacaciones = round2(((proyeccionVac - 200000) * 0.20 + 15000) / 12);
  } else if (proyeccionVac > 100000) {
    irVacaciones = round2(((proyeccionVac - 100000) * 0.15) / 12);
  }

  const montoVacacionesNeto = round2(Math.max(0, montoVacacionesBruto - inssVacaciones - irVacaciones));

  // Aguinaldo proporcional (1/12) - 100% Exento de INSS e IR (Art. 97 CT)
  const mesesAguinaldo = Math.max(0, Math.min(12, Number(mesesAguinaldoPendientes) || 0));
  const diasAguinaldo = Math.max(0, Math.min(29, Number(diasAguinaldoPendientes) || 0));
  const tiempoAguinaldoMeses = mesesAguinaldo + (diasAguinaldo / 30);
  const montoAguinaldo = round2((sueldoBaseLiq / 12) * tiempoAguinaldoMeses);

  // Totales de Liquidación
  const totalBrutoLiq = round2(montoIndemnizacion + montoVacacionesBruto + montoAguinaldo);
  const totalDeduccionesLiq = round2(inssVacaciones + irVacaciones);
  const totalNetoLiquidacion = round2(totalBrutoLiq - totalDeduccionesLiq);

  // Handler para cargar salario mínimo a la calculadora
  const handleUsarSalarioMinimo = (monto) => {
    setSalarioBasico(monto);
    setActiveTab('salario-neto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-200">
      {/* Encabezado Editorial de la Sección */}
      <div className="bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
            <Calculator size={18} />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-forest-dark">
            Herramientas Prácticas • Nicaragua
          </span>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
          Calculadoras Laborales y Salarios Mínimos
        </h2>

        <p className="text-xs sm:text-sm text-ink-light leading-relaxed max-w-2xl">
          Calcula en tiempo real salarios netos, retenciones del INSS e IR (Ley 822), liquidaciones por despido (Art. 45 CT) y consulta las tarifas salariales del MITRAB 100% offline.
        </p>
      </div>

      {/* Selector de Pestañas Superiores */}
      <div className="bg-surface p-1.5 rounded-2xl border border-surface-border shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-1">
        <button
          onClick={() => setActiveTab('salario-neto')}
          className={`py-2.5 px-2 rounded-xl text-center transition-all ${
            activeTab === 'salario-neto'
              ? 'bg-primary text-white font-bold shadow-xs'
              : 'text-ink-muted hover:text-ink font-semibold'
          }`}
        >
          <div className="text-xs sm:text-sm font-serif truncate">1. Salario Neto & IR</div>
          <div className={`text-[10px] sm:text-[11px] truncate ${activeTab === 'salario-neto' ? 'text-slate-200' : 'text-ink-muted'}`}>
            Ley 822 • INSS 7%
          </div>
        </button>

        <button
          onClick={() => setActiveTab('liquidacion')}
          className={`py-2.5 px-2 rounded-xl text-center transition-all ${
            activeTab === 'liquidacion'
              ? 'bg-primary text-white font-bold shadow-xs'
              : 'text-ink-muted hover:text-ink font-semibold'
          }`}
        >
          <div className="text-xs sm:text-sm font-serif truncate">2. Liquidación</div>
          <div className={`text-[10px] sm:text-[11px] truncate ${activeTab === 'liquidacion' ? 'text-slate-200' : 'text-ink-muted'}`}>
            Art. 45 • Finiquito
          </div>
        </button>

        <button
          onClick={() => setActiveTab('salarios-minimos')}
          className={`py-2.5 px-2 rounded-xl text-center transition-all ${
            activeTab === 'salarios-minimos'
              ? 'bg-primary text-white font-bold shadow-xs'
              : 'text-ink-muted hover:text-ink font-semibold'
          }`}
        >
          <div className="text-xs sm:text-sm font-serif truncate">3. Salarios Mínimos</div>
          <div className={`text-[10px] sm:text-[11px] truncate ${activeTab === 'salarios-minimos' ? 'text-slate-200' : 'text-ink-muted'}`}>
            MITRAB 2026-2027
          </div>
        </button>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: CALCULADORA DE SALARIO NETO, INSS, IR Y CARGAS PATRONALES */}
      {/* =================================================================== */}
      {activeTab === 'salario-neto' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Columna Izquierda: Formulario de Entradas */}
            <div className="lg:col-span-6 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                  <DollarSign size={18} className="text-primary" />
                  <span>Datos de la Nómina (C$)</span>
                </h3>
                <span className="text-[10px] font-mono text-ink-muted bg-paper px-2 py-0.5 rounded border border-surface-border">
                  Nicaragua
                </span>
              </div>

              {/* Salario Básico */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Salario Básico Mensual (C$):</span>
                  <span className="text-[11px] text-ink-muted font-normal">Pactado en contrato</span>
                </label>
                <MoneyInput
                  value={salarioBasico}
                  onChange={setSalarioBasico}
                  placeholder="Ej. 15,000"
                  currencySymbol="C$"
                  decimals={2}
                  step="100"
                />
              </div>

              {/* Comisiones y Bonos */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Comisiones / Bonos Variables del Mes (C$):</span>
                  <span className="text-[11px] text-ink-muted font-normal">Sujeto a INSS e IR</span>
                </label>
                <MoneyInput
                  value={comisiones}
                  onChange={setComisiones}
                  placeholder="Ej. 0"
                  currencySymbol="C$"
                  decimals={2}
                  step="50"
                />
              </div>

              {/* Horas Extras */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Horas Extras en el Mes:</span>
                  <span className="text-[11px] text-forest font-medium">Recargo 100% (Doble)</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={horasExtras}
                    onChange={(e) => setHorasExtras(e.target.value)}
                    className="w-full px-3.5 py-2 bg-paper rounded-xl border border-surface-border font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Cantidad de horas"
                  />
                </div>
                {horasExtrasCant > 0 && (
                  <p className="text-[11px] text-ink-muted">
                    Equivalente a: <strong className="font-mono text-ink">C$ {montoHorasExtras.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                  </p>
                )}
              </div>

              {/* Tamaño de la Empresa para INSS Patronal */}
              <div className="space-y-1.5 pt-2 border-t border-surface-border">
                <label className="text-xs font-semibold text-ink block">
                  Aporte INSS Patronal (Tamaño de Empresa):
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setTamanoEmpresa('pequena')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      tamanoEmpresa === 'pequena'
                        ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">Menos de 50 trab.</div>
                    <div className="text-[11px] text-forest font-mono">INSS: 21.5%</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTamanoEmpresa('grande')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      tamanoEmpresa === 'grande'
                        ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">50 o más trab.</div>
                    <div className="text-[11px] text-forest font-mono">INSS: 22.5%</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta de Salario Neto y Desglose */}
            <div className="lg:col-span-6 space-y-4">
              {/* Tarjeta Destacada Salario Neto */}
              <div className="bg-gradient-to-br from-[#1A365D] to-[#0B1727] text-white p-5 sm:p-6 rounded-3xl shadow-book space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                    Nómina Líquida a Pagar
                  </span>
                  <span className="text-xs text-slate-300 font-mono">
                    Ley 822 Nicaragua
                  </span>
                </div>

                <div>
                  <span className="text-xs text-slate-300 block">Salario Neto Mensual:</span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-white tracking-tight mt-0.5 whitespace-nowrap">
                    C$ {salarioNetoMensual.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>Pago Quincenal Estimado:</span>
                  <span className="font-mono font-bold text-amber-200 whitespace-nowrap">
                    C$ {salarioNetoQuincenal.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Tabla de Deducciones de Ley */}
              <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-ink border-b border-surface-border pb-2">
                  Desglose de Deducciones de Ley (Trabajador)
                </h4>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center py-1 whitespace-nowrap">
                    <span className="text-ink">Total Ingresos Brutos Devengados:</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">
                      C$ {totalDevengado.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 text-terracotta whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                      INSS Laboral (7.0%):
                    </span>
                    <span className="font-mono font-semibold whitespace-nowrap">
                      - C$ {inssLaboral.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 text-terracotta whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                      IR Laboral (Art. 23 Ley 822):
                    </span>
                    <span className="font-mono font-semibold whitespace-nowrap">
                      - C$ {irMensual.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-surface-border flex justify-between items-center font-bold text-forest text-sm whitespace-nowrap">
                    <span>Salario Neto a Recibir:</span>
                    <span className="font-mono whitespace-nowrap">
                      C$ {salarioNetoMensual.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {irMensual === 0 ? (
                  <p className="text-[11px] text-forest bg-forest-soft p-2 rounded-xl">
                    ✓ <strong>Exento de IR:</strong> La proyección anual (C$ {proyeccionAnual.toLocaleString('es-NI', { maximumFractionDigits: 0 })}) no supera la base exenta de C$ 100,000.00 anuales.
                  </p>
                ) : (
                  <p className="text-[11px] text-ink-muted bg-paper p-2 rounded-xl">
                    ℹ️ Base gravable proyectada anual: <strong className="font-mono text-ink">C$ {proyeccionAnual.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                  </p>
                )}
              </div>

              {/* Tarjeta de Costo Patronal */}
              <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-primary">
                    Cargas Patronales y Costo Total Empresa
                  </h4>
                  <span className="text-[10px] text-forest font-mono font-bold bg-forest-soft px-2 py-0.5 rounded">
                    +{(tasaInssPatronal * 100 + 2 + 8.33 + 8.33 + 8.33).toFixed(1)}% Adicional
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-xl bg-paper border border-surface-border">
                    <span className="text-[11px] text-ink-muted block">INSS Patronal ({(tasaInssPatronal * 100).toFixed(1)}%):</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">C$ {inssPatronal.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-paper border border-surface-border">
                    <span className="text-[11px] text-ink-muted block">INATEC (2.0%):</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">C$ {inatec.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-paper border border-surface-border">
                    <span className="text-[11px] text-ink-muted block">Provisión Vacaciones (8.33%):</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">C$ {provVacaciones.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-paper border border-surface-border">
                    <span className="text-[11px] text-ink-muted block">Provisión Aguinaldo (8.33%):</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">C$ {provAguinaldo.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-paper border border-surface-border col-span-2">
                    <span className="text-[11px] text-ink-muted block">Provisión Indemnización Art. 45 CT (8.33%):</span>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">C$ {provIndemnizacion.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-surface-border flex justify-between items-center text-xs whitespace-nowrap">
                  <span className="font-bold text-ink">Costo Laboral Total Empleador:</span>
                  <span className="font-mono font-bold text-primary text-sm whitespace-nowrap">
                    C$ {costoTotalEmpresa.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: CALCULADORA DE LIQUIDACIÓN LABORAL (ART. 45 CT) */}
      {/* =================================================================== */}
      {activeTab === 'liquidacion' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Columna Izquierda: Entradas de Liquidación */}
            <div className="lg:col-span-6 bg-surface p-5 sm:p-6 rounded-3xl border border-surface-border shadow-book space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <h3 className="font-serif font-bold text-base text-ink flex items-center gap-2">
                  <Briefcase size={18} className="text-primary" />
                  <span>Cálculo de Finiquito y Prestaciones</span>
                </h3>
                <span className="text-[10px] font-mono text-ink-muted bg-paper px-2 py-0.5 rounded border border-surface-border">
                  Código del Trabajo
                </span>
              </div>

              {/* Motivo de Salida */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-ink block">
                  Causa de Terminación de Contrato:
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setMotivoSalida('despido')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      motivoSalida === 'despido'
                        ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">Despido Injustificado</div>
                    <div className="text-[10px] text-forest font-medium">Con Art. 45 CT (Hasta 5 meses)</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMotivoSalida('renuncia')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      motivoSalida === 'renuncia'
                        ? 'border-primary bg-primary-soft text-primary font-bold shadow-xs'
                        : 'border-surface-border bg-paper text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="font-semibold text-xs">Renuncia Voluntaria</div>
                    <div className="text-[10px] text-ink-muted font-medium">Sin indemnización Art. 45</div>
                  </button>
                </div>
              </div>

              {/* Salario Mensual / Promedio */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Salario Mensual Ordinario (C$):</span>
                  <span className="text-[11px] text-ink-muted font-normal">Fijo o promedio últimos 6 meses</span>
                </label>
                <MoneyInput
                  value={salarioLiquidacion}
                  onChange={setSalarioLiquidacion}
                  placeholder="Ej. 18,000"
                  currencySymbol="C$"
                  decimals={2}
                  step="100"
                />
              </div>

              {/* Modo de Entrada del Tiempo Laborado */}
              <div className="space-y-2 pt-2 border-t border-surface-border">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-ink">
                    Tiempo Laborado en la Empresa:
                  </label>
                  <div className="flex bg-paper p-0.5 rounded-lg border border-surface-border text-[11px]">
                    <button
                      type="button"
                      onClick={() => setModoTiempo('manual')}
                      className={`px-2 py-0.5 rounded-md transition-all ${
                        modoTiempo === 'manual' ? 'bg-primary text-white font-bold' : 'text-ink-muted'
                      }`}
                    >
                      Años/Meses
                    </button>
                    <button
                      type="button"
                      onClick={() => setModoTiempo('fechas')}
                      className={`px-2 py-0.5 rounded-md transition-all ${
                        modoTiempo === 'fechas' ? 'bg-primary text-white font-bold' : 'text-ink-muted'
                      }`}
                    >
                      Por Fechas
                    </button>
                  </div>
                </div>

                {modoTiempo === 'manual' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    <div>
                      <span className="text-[11px] text-ink-muted block">Años:</span>
                      <input
                        type="number"
                        min="0"
                        max="40"
                        value={aniosManual}
                        onChange={(e) => setAniosManual(e.target.value)}
                        className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-ink-muted block">Meses:</span>
                      <input
                        type="number"
                        min="0"
                        max="11"
                        value={mesesManual}
                        onChange={(e) => setMesesManual(e.target.value)}
                        className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-ink-muted block">Días:</span>
                      <input
                        type="number"
                        min="0"
                        max="29"
                        value={diasManual}
                        onChange={(e) => setDiasManual(e.target.value)}
                        className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[11px] text-ink-muted block">Fecha Ingreso:</span>
                      <input
                        type="date"
                        value={fechaIngreso}
                        onChange={(e) => setFechaIngreso(e.target.value)}
                        className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-ink-muted block">Fecha Salida:</span>
                      <input
                        type="date"
                        value={fechaSalida}
                        onChange={(e) => setFechaSalida(e.target.value)}
                        className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                      />
                    </div>
                  </div>
                )}
                <div className="text-[11px] text-forest font-medium bg-forest-soft p-2 rounded-xl">
                  Antigüedad total calculada: <strong>{aniosLiq} años, {mesesLiq} meses y {diasLiq} días</strong>
                </div>
              </div>

              {/* Vacaciones Acumuladas */}
              <div className="space-y-1 pt-2 border-t border-surface-border">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Días de Vacaciones Pendientes de Goce:</span>
                  <span className="text-[11px] text-ink-muted font-normal">2.5 días por mes</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={diasVacacionesPendientes}
                  onChange={(e) => setDiasVacacionesPendientes(e.target.value)}
                  className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                  placeholder="Ej. 10 días"
                />
              </div>

              {/* Aguinaldo Acumulado */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink flex items-center justify-between">
                  <span>Meses Acumulados para Aguinaldo:</span>
                  <span className="text-[11px] text-ink-muted font-normal">Desde 1 de Dic. (máx 12)</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min="0"
                    max="12"
                    value={mesesAguinaldoPendientes}
                    onChange={(e) => setMesesAguinaldoPendientes(e.target.value)}
                    className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                    placeholder="Meses"
                  />
                  <input
                    type="number"
                    min="0"
                    max="29"
                    value={diasAguinaldoPendientes}
                    onChange={(e) => setDiasAguinaldoPendientes(e.target.value)}
                    className="w-full p-2 bg-paper rounded-xl border border-surface-border font-mono text-xs text-ink"
                    placeholder="Días adicionales"
                  />
                </div>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta de Liquidación Neta */}
            <div className="lg:col-span-6 space-y-4">
              {/* Tarjeta Destacada Total Liquidación */}
              <div className="bg-gradient-to-br from-[#1A365D] to-[#0B1727] text-white p-5 sm:p-6 rounded-3xl shadow-book space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                    Finiquito Laboral Neto
                  </span>
                  <span className="text-xs text-slate-300 font-mono">
                    Art. 45 / Código del Trabajo
                  </span>
                </div>

                <div>
                  <span className="text-xs text-slate-300 block">Total Neto a Recibir:</span>
                  <div className="font-mono text-lg sm:text-xl xl:text-2xl font-bold tabular-nums tracking-tight leading-tight break-all sm:break-words text-white tracking-tight mt-0.5 whitespace-nowrap">
                    C$ {totalNetoLiquidacion.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>Equivalente en Meses Art. 45:</span>
                  <span className="font-mono font-bold text-amber-200">
                    {mesesIndemnizacion.toFixed(2)} meses de salario
                  </span>
                </div>
              </div>

              {/* Desglose de Rubros de Liquidación */}
              <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs space-y-3">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-ink border-b border-surface-border pb-2">
                  Desglose de Prestaciones Sociales y Retenciones
                </h4>

                <div className="space-y-2 text-xs">
                  {/* Indemnización Art. 45 */}
                  <div className="flex justify-between items-start py-1">
                    <div>
                      <span className="font-semibold text-ink block">
                        1. Indemnización por Antigüedad (Art. 45 CT):
                      </span>
                      <span className="text-[11px] text-forest font-medium">
                        100% Exenta de INSS e IR (Tope: 5 meses)
                      </span>
                    </div>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">
                      C$ {montoIndemnizacion.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Vacaciones No Gozadas */}
                  <div className="flex justify-between items-start py-1 border-t border-surface-border pt-2">
                    <div>
                      <span className="font-semibold text-ink block">
                        2. Vacaciones No Gozadas ({diasVac} días):
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        Bruto: C$ {montoVacacionesBruto.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (Sujeto a INSS e IR)
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-ink block whitespace-nowrap">
                        C$ {montoVacacionesNeto.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-[10px] text-terracotta font-mono">
                        -(INSS C$ {inssVacaciones.toFixed(0)} + IR C$ {irVacaciones.toFixed(0)})
                      </span>
                    </div>
                  </div>

                  {/* Décimo Tercer Mes (Aguinaldo) */}
                  <div className="flex justify-between items-start py-1 border-t border-surface-border pt-2">
                    <div>
                      <span className="font-semibold text-ink block">
                        3. Aguinaldo Proporcional ({tiempoAguinaldoMeses.toFixed(2)} meses):
                      </span>
                      <span className="text-[11px] text-forest font-medium">
                        100% Inembargable y Exento de INSS e IR (Art. 97 CT)
                      </span>
                    </div>
                    <span className="font-mono font-bold text-ink whitespace-nowrap">
                      C$ {montoAguinaldo.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Totales */}
                  <div className="pt-3 border-t-2 border-surface-border space-y-1">
                    <div className="flex justify-between text-ink-muted text-[11px] whitespace-nowrap">
                      <span>Total Ingresos Brutos Finiquito:</span>
                      <span className="font-mono whitespace-nowrap">C$ {totalBrutoLiq.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-terracotta text-[11px] whitespace-nowrap">
                      <span>Menos Deducciones Totales (INSS/IR Vacaciones):</span>
                      <span className="font-mono whitespace-nowrap">- C$ {totalDeduccionesLiq.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-forest font-bold text-sm pt-1 whitespace-nowrap">
                      <span>Total Líquido a Pagar en Finiquito:</span>
                      <span className="font-mono whitespace-nowrap">C$ {totalNetoLiquidacion.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                  </div>
                </div>

                {motivoSalida === 'renuncia' && (
                  <p className="text-[11px] text-amber-900 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                    ⚠️ <strong>Nota Art. 45 CT:</strong> En caso de renuncia voluntaria ordinaria, el Código del Trabajo no contempla pago de indemnización por antigüedad; solo se liquidan vacaciones y décimo tercer mes proporcional.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: TABLA OFICIAL DE SALARIOS MÍNIMOS (MITRAB 2026-2027) */}
      {/* =================================================================== */}
      {activeTab === 'salarios-minimos' && (
        <div className="space-y-5 animate-in fade-in duration-150">
          {/* Tarjeta de Base Legal */}
          <div className="bg-surface p-4 sm:p-5 rounded-3xl border border-surface-border shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded-md">
                  MITRAB • CNSM Nicaragua
                </span>
                <span className="text-[10px] text-forest font-mono font-bold bg-forest-soft px-2 py-0.5 rounded-md">
                  Vigente 2026 - 2027
                </span>
              </div>
              <h3 className="font-serif font-bold text-sm sm:text-base text-ink">
                {SALARIOS_MINIMOS_DATA.instrumentoLegal}
              </h3>
              <p className="text-xs text-ink-muted">
                Publicado en {SALARIOS_MINIMOS_DATA.publicacionGaceta} • Vigencia: {SALARIOS_MINIMOS_DATA.vigencia}
              </p>
            </div>

            {/* Selector de Período */}
            <div className="flex bg-paper p-1 rounded-xl border border-surface-border text-xs font-semibold self-start sm:self-auto">
              <button
                onClick={() => setPeriodoSalarios('2026')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  periodoSalarios === '2026'
                    ? 'bg-primary text-white shadow-xs font-bold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                2026 - 2027 (Vigente)
              </button>
              <button
                onClick={() => setPeriodoSalarios('2025')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  periodoSalarios === '2025'
                    ? 'bg-primary text-white shadow-xs font-bold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                2025 - 2026 (Histórico)
              </button>
            </div>
          </div>

          {/* Grilla de los 10 Sectores Económicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SALARIOS_MINIMOS_DATA.sectores.map((sec, index) => {
              const montoActual = periodoSalarios === '2026' ? sec.monto2026 : sec.monto2025;
              const diario = montoActual / 30;
              const quincenal = montoActual / 2;

              return (
                <div
                  key={sec.id}
                  className="bg-surface p-4 sm:p-5 rounded-2xl border border-surface-border shadow-xs hover:border-primary/40 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-primary font-bold bg-primary-soft px-2 py-0.5 rounded">
                        Sector #{index + 1}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-forest bg-forest-soft px-2 py-0.5 rounded">
                        +{sec.ajuste}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-xs sm:text-sm text-ink leading-snug">
                      {sec.sector}
                    </h4>

                    {sec.nota && (
                      <p className="text-[11px] text-ink-muted italic">
                        * {sec.nota}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-surface-border flex items-end justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-ink-muted uppercase block">Salario Mensual:</span>
                      <div className="font-mono text-base sm:text-lg font-bold text-ink">
                        C$ {montoActual.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <span className="text-[10px] text-ink-muted block mt-0.5">
                        Diario: C$ {diario.toFixed(2)} • Quincenal: C$ {quincenal.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleUsarSalarioMinimo(montoActual)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-paper hover:bg-primary hover:text-white border border-surface-border rounded-xl text-xs font-semibold text-primary transition-all active:scale-95 shadow-xs flex-shrink-0"
                      title="Usar este monto en la Calculadora de Salario Neto"
                    >
                      <span>Calcular</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
