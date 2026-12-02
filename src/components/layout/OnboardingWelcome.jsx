// src/components/layout/OnboardingWelcome.jsx
// Pantalla de bienvenida / onboarding interactiva (3 pasos) para Pinolero Learning
// Se muestra solo la primera vez (localStorage: pinolero_onboarding_visto)

import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Compass,
  ShieldCheck,
  X,
  ArrowRight,
} from 'lucide-react';

const STORAGE_KEY = 'pinolero_onboarding_visto';

export default function OnboardingWelcome({ isOpen, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
    }
  }, [isOpen]);

  const handleFinish = (e) => {
    if (e) e.stopPropagation();
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {}
    onClose();
  };

  const handleSkip = (e) => {
    if (e) e.stopPropagation();
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {}
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida a Pinolero Learning"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface w-full max-w-md rounded-3xl border border-surface-border shadow-book overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Cabecera del modal */}
        <div className="p-4 sm:p-5 border-b border-surface-border bg-paper/50 flex items-center justify-between">
          <button
            type="button"
            onClick={handleSkip}
            className="text-[10px] sm:text-sm font-bold uppercase tracking-wider text-ink-muted hover:text-primary transition-colors"
            aria-label="Saltar bienvenida"
          >
            Saltar
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="p-2 rounded-xl bg-surface-muted hover:bg-surface-border text-ink transition-colors"
            aria-label="Cerrar bienvenida"
          >
            <X size={16} />
          </button>
        </div>

        {/* Indicador de progreso (3 pasos) */}
        <div className="p-4 sm:p-5">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ink-muted block mb-2">
            Paso {currentStep + 1} de 3
          </span>
          <div className="flex gap-2">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentStep(index);
                }}
                aria-label={`Ir al paso ${index + 1}`}
                className={`h-2 flex-1 rounded-full transition-all duration-300 cursor-pointer ${
                  index < currentStep
                    ? 'bg-primary'
                    : index === currentStep
                    ? 'bg-forest'
                    : 'bg-surface-border hover:bg-ink-muted/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Contenido de los pasos */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1">
          {/* PASO 1 */}
          {currentStep === 0 && (
            <>
              <div className="flex items-center gap-2.5 mb-3">
                <GraduationCap size={20} className="text-primary" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary">
                  BIENVENIDO A PINOLERO LEARNING
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink mb-3 leading-tight">
                Una guía práctica para tu carrera
              </h2>
              <p className="text-xs sm:text-sm text-ink-light leading-relaxed mb-5">
                Esta aplicación reúne 74 unidades temáticas en 17 materias, 348 casos prácticos,
                129 normas legales de Nicaragua y 6 calculadoras offline para ayudarte a dominar la
                Contaduría Pública y las Finanzas.
              </p>
              <div className="bg-primary-soft border border-primary/30 rounded-2xl p-4 sm:p-5 space-y-2">
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 flex-shrink-0">
                    <GraduationCap size={14} className="text-primary" />
                  </div>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">
                    <strong>Ten presente algo importante:</strong> Esta app es una herramienta
                    de apoyo; por sí sola no te convierte en profesional.{' '}
                    <strong>El docente en el aula es quien realmente enseña y guía tu
                    criterio.</strong> Úsala para prepararte antes de clase, practicar y
                    reforzar lo aprendido.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* PASO 2 */}
          {currentStep === 1 && (
            <>
              <div className="flex items-center gap-2.5 mb-3">
                <Compass size={20} className="text-forest" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-forest">
                  CÓMO SACARLE EL MÁXIMO PROVECHO
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink mb-5 leading-tight">
                Tú decides cómo avanzar
              </h2>
              <div className="space-y-3">
                <div className="bg-forest-soft border border-forest/30 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-start gap-2.5 mb-3">
                    <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-forest flex items-center justify-center text-[10px] text-white font-bold">
                      1
                    </div>
                    <span className="font-serif font-bold text-sm text-forest-dark">
                      Si estás empezando
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                    Te aconsejamos <strong>llevar el orden sugerido</strong> (Nivel Básico{' '}
                    → Nivel Avanzado → Avanzado II) y completar los cuestionarios paso a
                    paso. Dominar bien la partida doble desde el inicio hará que todo lo
                    demás sea mucho más fácil.
                  </p>
                </div>
                <div className="bg-terracotta-soft border border-terracotta/30 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-start gap-2.5 mb-3">
                    <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-terracotta flex items-center justify-center text-[10px] text-white font-bold">
                      2
                    </div>
                    <span className="font-serif font-bold text-sm text-terracotta-dark">
                      Si ya tienes base
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                    Úsala <strong>a tu propio ritmo como reforzamiento</strong> para repasar
                    temas puntuales, consultar leyes (Ley 822, CT, NIIF), verificar cuentas o
                    probar escenarios en las calculadoras.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* PASO 3 */}
          {currentStep === 2 && (
            <>
              <div className="flex items-center gap-2.5 mb-3">
                <ShieldCheck size={20} className="text-terracotta" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-terracotta-dark">
                  USO ACADÉMICO Y RESPONSABLE
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-ink mb-4 leading-tight">
                Antes de comenzar
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-terracotta flex items-center justify-center text-[9px] text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <p className="font-serif font-bold text-sm text-ink mb-1">
                      Fines 100% educativos
                    </p>
                    <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                      Los casos prácticos, asientos, modelos de informes y calculadoras están
                      diseñados para el aprendizaje universitario y la práctica académica en
                      Nicaragua.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-terracotta flex items-center justify-center text-[9px] text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <p className="font-serif font-bold text-sm text-ink mb-1">
                      Actualización normativa
                    </p>
                    <p className="text-xs sm:text-sm text-ink-light leading-relaxed">
                      Las leyes tributarias, laborales y NIIF evolucionan constantemente. Para
                      trámites reales ante la DGI, INSS, DGA o emisiones oficiales, verifica
                      siempre las disposiciones vigentes en La Gaceta o consulta con un
                      Contador Público Autorizado (CPA).
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Pie con botones de acción */}
        <div className="p-4 sm:p-5 border-t border-surface-border bg-paper/50 flex flex-row gap-3 justify-between items-center">
          <div>
            {currentStep > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentStep((prev) => prev - 1);
                }}
                className="px-4 py-2.5 rounded-xl border border-surface-border bg-surface text-xs sm:text-sm font-semibold text-ink-muted hover:bg-surface-muted transition-all flex items-center gap-1.5"
              >
                Anterior
              </button>
            )}
          </div>

          {currentStep < 2 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentStep((prev) => prev + 1);
              }}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-serif font-bold text-white shadow-xs transition-all active:scale-95 flex items-center gap-1.5 bg-primary hover:bg-primary-dark"
            >
              <span>Siguiente →</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-serif font-bold text-white shadow-xs transition-all active:scale-95 flex items-center gap-1.5 bg-forest hover:bg-forest-dark"
            >
              ¡Entendido, empezar a estudiar!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
