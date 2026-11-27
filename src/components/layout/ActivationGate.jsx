// src/components/layout/ActivationGate.jsx
// Pantalla de bloqueo oficial · Pinolero Learning
// Se muestra SOLO cuando la app no ha sido activada en este dispositivo.

import React, { useState, useEffect, useCallback } from 'react';
import { ShieldCheck, Copy, KeyRound, Lock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { getOrCreateDeviceId, tryActivate, isActivated } from '../../utils/activation';

export default function ActivationGate({ children }) {
  // Inicialización síncrona segura para evitar estados intermedios en blanco
  const [activated, setActivated] = useState(() => {
    try {
      return isActivated();
    } catch (e) {
      console.warn('Error leyendo estado de activación:', e);
      return false;
    }
  });

  const [deviceId, setDeviceId] = useState(() => {
    try {
      return getOrCreateDeviceId();
    } catch (e) {
      console.warn('Error obteniendo ID de dispositivo:', e);
      return 'PL-0000-00';
    }
  });

  const [codeInput,  setCodeInput]  = useState('');
  const [status,     setStatus]     = useState('idle'); // idle | loading | success | error
  const [copied,     setCopied]     = useState(false);
  const [attempts,   setAttempts]   = useState(0);

  // Asegurar que el ID esté sincronizado al montar
  useEffect(() => {
    try {
      if (!isActivated()) {
        const id = getOrCreateDeviceId();
        if (id) setDeviceId(id);
      }
    } catch (e) {
      console.warn('Sync activation check failed:', e);
    }
  }, []);

  // Copiar ID al portapapeles
  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(deviceId);
      } else {
        throw new Error('Clipboard API no disponible');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback para entornos móviles o sin permisos de clipboard
      try {
        const el = document.createElement('textarea');
        el.value = deviceId;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.focus();
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch (err) {
        console.warn('Fallback copy falló:', err);
      }
    }
  }, [deviceId]);

  // Intentar activación
  const handleActivate = useCallback(() => {
    if (codeInput.trim().length < 8 || status === 'loading') return;
    setStatus('loading');
    
    // Breve pausa visual para retroalimentación de usuario
    setTimeout(() => {
      try {
        const ok = tryActivate(deviceId, codeInput.trim());
        if (ok) {
          setStatus('success');
          setTimeout(() => setActivated(true), 800);
        } else {
          setAttempts(a => a + 1);
          setStatus('error');
          setTimeout(() => setStatus('idle'), 2800);
        }
      } catch (e) {
        console.error('Error al intentar activar:', e);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 2800);
      }
    }, 400);
  }, [codeInput, deviceId, status]);

  // App desbloqueada → renderizar normalmente
  if (activated) {
    return <>{children}</>;
  }

  // ── PANTALLA DE BLOQUEO EDITORIAL ─────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10 select-none"
         style={{ background: 'linear-gradient(145deg, #0E213D 0%, #1A365D 55%, #12294A 100%)' }}>

      {/* Fondo decorativo: círculos sutiles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div style={{
          position: 'absolute', width: 520, height: 520, borderRadius: '50%',
          background: 'radial-gradient(circle, #3B82F620 0%, transparent 70%)',
          top: -120, right: -100
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, #ECC94B10 0%, transparent 70%)',
          bottom: -80, left: -80
        }} />
      </div>

      {/* Tarjeta principal */}
      <div className="relative w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden"
           style={{ background: '#F9F7F2', border: '1px solid #C0562130' }}>

        {/* Cabecera azul marino */}
        <div className="flex flex-col items-center gap-3 px-6 pt-8 pb-6"
             style={{ background: 'linear-gradient(135deg, #1A365D 0%, #1E3E6B 100%)' }}>
          <div className="flex items-center justify-center rounded-2xl w-16 h-16 shadow-lg"
               style={{ background: '#ECC94B20', border: '2px solid #ECC94B60' }}>
            <Lock size={30} style={{ color: '#ECC94B' }} />
          </div>
          <div className="text-center">
            <p className="font-bold text-lg tracking-wide" style={{ color: '#F9F7F2' }}>
              Pinolero Learning
            </p>
            <p className="text-xs mt-0.5 font-medium tracking-widest uppercase opacity-70"
               style={{ color: '#93C5FD' }}>
              Activación Requerida
            </p>
          </div>
        </div>

        {/* Cuerpo */}
        <div className="px-6 pt-6 pb-8 space-y-5">

          {/* Mensaje instructivo */}
          <p className="text-sm text-center leading-relaxed" style={{ color: '#4A5568' }}>
            Esta app está protegida. Comparte tu <span className="font-semibold" style={{ color: '#1A365D' }}>ID de Solicitud</span> con el desarrollador para recibir tu código de activación.
          </p>

          {/* ID de Solicitud */}
          <div className="rounded-2xl p-4 space-y-2"
               style={{ background: '#1A365D0D', border: '1.5px solid #1A365D30' }}>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#718096' }}>
              ID de Solicitud de este Dispositivo
            </p>
            <div className="flex items-center gap-3">
              <span className="flex-1 font-mono text-xl font-bold tracking-widest text-center"
                    style={{ color: '#1A365D', letterSpacing: '0.15em' }}>
                {deviceId}
              </span>
              <button
                onClick={handleCopy}
                type="button"
                title="Copiar ID"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: copied ? '#276749' : '#1A365D',
                  color: '#F9F7F2',
                  transform: copied ? 'scale(0.96)' : 'scale(1)'
                }}>
                {copied
                  ? <><CheckCircle2 size={13} /> Copiado</>
                  : <><Copy size={13} /> Copiar</>}
              </button>
            </div>
          </div>

          {/* Campo de código */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider block"
                   style={{ color: '#718096' }}>
              Código de Activación (8 dígitos)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={codeInput}
              onChange={e => setCodeInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
              onKeyDown={e => e.key === 'Enter' && handleActivate()}
              placeholder="12345678"
              className="w-full text-center font-mono text-2xl font-bold tracking-[0.3em] rounded-xl px-4 py-3 outline-none transition-all"
              style={{
                background: '#FFFFFF',
                border: status === 'error'
                  ? '2px solid #E53E3E'
                  : status === 'success'
                  ? '2px solid #276749'
                  : '2px solid #CBD5E0',
                color: '#1A365D',
              }}
            />

            {/* Feedback de estado */}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-xs font-medium px-1"
                   style={{ color: '#C53030' }}>
                <AlertCircle size={13} />
                Código incorrecto{attempts > 1 ? ` (intento ${attempts})` : ''}. Verifica e inténtalo de nuevo.
              </div>
            )}
            {status === 'success' && (
              <div className="flex items-center gap-2 text-xs font-semibold px-1"
                   style={{ color: '#276749' }}>
                <CheckCircle2 size={13} />
                ¡Activación exitosa! Cargando…
              </div>
            )}
          </div>

          {/* Botón Activar */}
          <button
            onClick={handleActivate}
            type="button"
            disabled={codeInput.length < 8 || status === 'loading' || status === 'success'}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm tracking-wide transition-all shadow-md"
            style={{
              background: (codeInput.length < 8 || status === 'loading' || status === 'success')
                ? '#A0AEC0'
                : 'linear-gradient(135deg, #1A365D 0%, #2A4A7F 100%)',
              color: '#F9F7F2',
              cursor: (codeInput.length < 8 || status === 'loading') ? 'not-allowed' : 'pointer'
            }}>
            {status === 'loading'
              ? <><Loader2 size={16} className="animate-spin" /> Verificando…</>
              : status === 'success'
              ? <><ShieldCheck size={16} /> Activado</>
              : <><KeyRound size={16} /> Activar App</>}
          </button>

          {/* Pie legal */}
          <p className="text-center text-xs" style={{ color: '#A0AEC0' }}>
            Activación permanente · Sin conexión a internet · Un dispositivo por licencia
          </p>
        </div>
      </div>

      {/* Marca inferior */}
      <p className="mt-8 text-xs font-medium tracking-widest uppercase"
         style={{ color: '#60A5FA', opacity: 0.6 }}>
        © 2026 Pinolero Learning · Nicaragua
      </p>
    </div>
  );
}
