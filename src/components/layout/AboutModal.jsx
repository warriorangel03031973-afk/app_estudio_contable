// src/components/layout/AboutModal.jsx
// Ficha oficial de identidad, autoría institucional y aviso legal de Pinolero Learning

import React from 'react';
import { X, BookOpen, GraduationCap, ShieldCheck, Scale, Award, Heart, Sparkles, ExternalLink, Lock } from 'lucide-react';

export default function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-paper w-full max-w-lg rounded-3xl border border-surface-border shadow-book overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Cabecera con degradado editorial */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-primary via-primary-dark to-[#0B1727] text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95"
            aria-label="Cerrar modal"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-amber-300 shadow-xs border border-white/20">
              <BookOpen size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/30">
                  Edición Oficial • 100% Offline
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-white mt-0.5">
                Pinolero Learning
              </h2>
              <p className="text-xs text-slate-300 font-sans">
                Compendio Contable, Tributario, Laboral y NIIF • Nicaragua
              </p>
            </div>
          </div>
        </div>

        {/* Cuerpo del Modal con scroll */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto text-xs sm:text-sm text-ink leading-relaxed">
          {/* Tarjeta de Autoría */}
          <div className="bg-surface p-4 rounded-2xl border border-surface-border shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-primary font-serif font-bold text-sm">
              <GraduationCap size={18} />
              <span>Autoría y Dirección Académica</span>
            </div>
            <div className="pl-6 border-l-2 border-primary/30 space-y-1">
              <h3 className="font-serif font-bold text-base text-ink">
                Ernesto José Ulloa López
              </h3>
            </div>
          </div>

          {/* Propósito Académico */}
          <div className="space-y-2 bg-surface p-4 rounded-2xl border border-surface-border">
            <div className="flex items-center gap-2 text-forest font-serif font-bold text-xs uppercase tracking-wider">
              <Sparkles size={16} />
              <span>Propósito del Proyecto</span>
            </div>
            <p className="text-xs text-ink-light">
              <strong>Pinolero Learning</strong> es una herramienta portátil de estudio y consulta continua, desarrollada con arquitectura progresiva para funcionar de forma <strong>100% offline</strong> en dispositivos móviles y ordenadores.
            </p>
            <p className="text-xs text-ink-light">
              Integra de manera rigurosa y didáctica la legislación fiscal y laboral nicaragüense con los estándares técnicos internacionales:
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-ink">
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                ⚖️ <strong>Ley 822 (LCT):</strong> IR, IVA, PMD, Retenciones y Reformas.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                👷 <strong>Código del Trabajo:</strong> Salarios, Prestaciones y Art. 45.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🏥 <strong>Seguridad Social:</strong> INSS (21.5%/22.5%) e INATEC (2%).
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                📊 <strong>NIIF & NIIF 18:</strong> Estados Financieros y Catálogo 5 dígitos.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🏦 <strong>SIBOIF/MUC:</strong> Banca, Encaje Legal, Carteras.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🛡️ <strong>Seguros Ley 733:</strong> Reservas Técnicas, Reaseguros.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🏛️ <strong>NAGUN/CGR:</strong> Auditoría Gubernamental, 3E.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🕵️ <strong>PLAFT/UAF:</strong> Ley 977, ROS, DDC, Tipping-Off.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                📘 <strong>Leyes Especiales:</strong> Ley 499 Cooperativas, Ley 917 Zonas Francas, Ley 550 MHCP, Ley 587 BVN.
              </div>
              <div className="p-2 rounded-xl bg-paper border border-surface-border">
                🕵️ <strong>NIA 230 / 700 / 705:</strong> Documentación, Opinión Limpia, Opiniones Modificadas.
              </div>
            </div>
          </div>

          {/* Características Técnicas */}
          <div className="bg-surface p-3.5 rounded-2xl border border-surface-border text-xs text-ink-muted space-y-1.5">
            <div className="flex items-center justify-between font-bold text-ink">
              <span>Especificaciones de la Aplicación:</span>
              <span className="font-mono text-[11px] text-primary bg-primary-soft px-2 py-0.5 rounded-md">
                Versión 2.5.0
              </span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <li>• 3 Niveles y 17 Materias académicas (Básico 6, Avanzado 4, Avanzado II 7)</li>
              <li>• 74 Unidades didácticas (Básico 28, Avanzado 18, Avanzado II 28)</li>
              <li>• 73 Cuestionarios (877 preguntas) y 348 casos prácticos (291 asientos verificados al centavo)</li>
              <li>• Suite de 6 Calculadoras 100% offline (Laboral, Matemática Financiera con Anualidades y Equivalencia, Préstamos, Proyectos con Sensibilidad, Fiscal/DUCA-D con Exoneraciones, Costos/Depreciación NIIF vs. Art. 44 RLCT)</li>
              <li>• Biblioteca Legal con 129 normas referenciadas (NIIF, NIA, Ley 822, CT, PLAFT)</li>
              <li>• Catálogo a 5 dígitos NIIF con instructivo DGI dinámico y modelos EEFF (incl. NIIF 18)</li>
              <li>• Persistencia local 100% offline (localStorage)</li>
            </ul>
          </div>

          {/* Aviso Legal / Disclaimer y Cumplimiento Google Play */}
          <div className="bg-amber-500/10 border border-amber-600/30 p-3.5 rounded-2xl space-y-2 text-[11px] text-amber-950">
            <div className="flex items-center gap-1.5 font-bold font-serif text-amber-900">
              <Scale size={14} />
              <span>Aviso Legal, Independencia Institucional y Descargo:</span>
            </div>
            <p className="italic leading-relaxed text-amber-900/90">
              "Material de carácter estrictamente educativo y de consulta académica. Para trámites oficiales, litigios o declaraciones formales ante la Dirección General de Ingresos (DGI), Instituto Nicaragüense de Seguridad Social (INSS), Ministerio del Trabajo (MITRAB) o SIBOIF, verifique siempre las publicaciones oficiales y reformas vigentes en <strong>La Gaceta, Diario Oficial de la República de Nicaragua</strong>."
            </p>
            <p className="leading-relaxed text-amber-950 font-medium">
              Esta aplicación es una iniciativa educativa independiente y <strong>no representa ni está afiliada a ninguna entidad gubernamental de la República de Nicaragua</strong>.
            </p>
            <div className="pt-1 border-t border-amber-600/20 space-y-1">
              <span className="font-bold text-amber-900 block">Fuentes Oficiales Públicas de Referencia:</span>
              <ul className="grid grid-cols-2 gap-1 text-[11px]">
                <li>
                  <a href="https://www.lagaceta.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    La Gaceta <ExternalLink size={10} />
                  </a>
                </li>
                <li>
                  <a href="https://www.dgi.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    DGI Nicaragua <ExternalLink size={10} />
                  </a>
                </li>
                <li>
                  <a href="https://www.inss.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    INSS Nicaragua <ExternalLink size={10} />
                  </a>
                </li>
                <li>
                  <a href="https://www.mitrab.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    MITRAB <ExternalLink size={10} />
                  </a>
                </li>
                <li>
                  <a href="https://www.siboif.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    SIBOIF <ExternalLink size={10} />
                  </a>
                </li>
                <li>
                  <a href="https://www.bcn.gob.ni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                    Banco Central (BCN) <ExternalLink size={10} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Política de Privacidad y Uso Offline */}
          <div className="bg-surface p-3.5 rounded-2xl border border-surface-border text-[11px] text-ink-light space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold font-serif text-primary">
              <Lock size={14} />
              <span>Política de Privacidad y Datos</span>
            </div>
            <p className="leading-relaxed">
              Esta aplicación funciona <strong>100% offline</strong> y <strong>no recopila, almacena en la nube ni transmite datos personales a servidores externos</strong>. Todo tu progreso de lectura, puntajes y favoritos permanecen únicamente en tu dispositivo.
            </p>
            <a
              href="https://warriorangel03031973-afk.github.io/pinolero-learning-privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"
            >
              <span>Consultar Política de Privacidad completa</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        {/* Pie del modal */}
        <div className="p-4 bg-surface border-t border-surface-border flex items-center justify-between">
          <span className="text-[11px] text-ink-muted flex items-center gap-1">
            Hecho con <Heart size={12} className="text-terracotta fill-terracotta" /> en Managua, Nicaragua
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-semibold shadow-xs transition-all active:scale-95"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}