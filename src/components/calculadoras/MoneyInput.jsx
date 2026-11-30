// src/components/calculadoras/MoneyInput.jsx
// Componente reutilizable para inputs monetarios inteligentes en móvil
// - Selección total al enfocar (onFocus + setTimeout para Android/iOS)
// - Formato con separación de miles al perder foco (onBlur)
// - Teclado móvil optimizado: type="text" + inputMode="decimal"

import React, { useState, useRef, useEffect } from 'react';

/**
 * Formatea un número con separadores de miles (es-NI)
 * @param {string|number} value - Valor numérico
 * @param {number} decimals - Decimales a mostrar (default 2)
 * @returns {string} Valor formateado ej. "10,000.00"
 */
function formatWithCommas(value, decimals = 2) {
  const num = Number(value);
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('es-NI', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

/**
 * Limpia el formato y devuelve el número crudo como string
 * @param {string} formatted - Valor con comas ej. "10,000.00"
 * @returns {string} Valor limpio ej. "10000" o "10000.50"
 */
function parseRaw(formatted) {
  if (!formatted) return '';
  // Quitar comas y espacios
  const cleaned = formatted.replace(/,/g, '').trim();
  // Si termina en punto decimal, mantenerlo para que el usuario pueda escribir decimales
  return cleaned;
}

export default function MoneyInput({
  value,                    // string: valor actual (formateado o crudo según estado)
  onChange,                 // function: callback con valor crudo (sin comas)
  placeholder = '',
  decimals = 2,             // decimales a mostrar en formato (default 2)
  min = 0,
  max,
  step = 'any',
  disabled = false,
  className = '',
  label,
  currencySymbol = 'C$',    // símbolo de moneda para mostrar al lado
  id,
  inputRef,
  ...rest
}) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRefInternal = useRef(null);
  const ref = inputRef || inputRefInternal;

  // Determinar qué mostrar: crudo al enfocar, formateado al desenfocar
  const displayValue = isFocused
    ? (value === '' || value === null ? '' : parseRaw(String(value)))
    : (value === '' || value === null ? '' : formatWithCommas(value, decimals));

  const handleFocus = (e) => {
    setIsFocused(true);
    // Seleccionar todo el contenido tras un microtask (necesario en Android/iOS)
    setTimeout(() => {
      if (ref.current) {
        ref.current.select();
      }
    }, 0);
  };

  const handleBlur = (e) => {
    const raw = parseRaw(e.target.value);
    setIsFocused(false);
    // Emitir valor crudo al padre
    if (onChange) {
      onChange(raw);
    }
  };

  const handleChange = (e) => {
    // Permitir solo dígitos, punto decimal, coma (se ignorará), y signo menos si min < 0
    const input = e.target.value;
    // Filtrar caracteres no permitidos
    const allowed = input.replace(/[^0-9.,-]/g, '');
    // Solo un punto decimal
    const parts = allowed.split('.');
    const sanitized = parts.length > 2
      ? parts[0] + '.' + parts.slice(1).join('')
      : allowed;
    // Actualizar valor visual inmediato (crudo mientras enfocado)
    if (onChange) {
      onChange(parseRaw(sanitized));
    }
  };

  const handleKeyDown = (e) => {
    // Permitir teclas de navegación y edición
    const allowedKeys = [
      'Backspace', 'Delete', 'Tab', 'Enter', 'Escape',
      'ArrowLeft', 'ArrowRight', 'Home', 'End',
      'Control', 'Meta', 'Alt', 'Shift'
    ];
    if (allowedKeys.includes(e.key)) return;
    // Permitir Ctrl/Cmd + A, C, V, X
    if ((e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) return;
    // Permitir solo dígitos, punto, coma, menos
    if (!/^[0-9.,-]$/.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className={`relative ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-ink flex items-center justify-between mb-1">
          <span>{label}</span>
          {currencySymbol && (
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded border bg-primary/10 text-primary border-primary/30">
              {currencySymbol}
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {currencySymbol && !label && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-xs font-mono font-bold pointer-events-none">
            {currencySymbol}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          type="text"
          inputMode="decimal"
          value={displayValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          autoComplete="off"
          className={`
            w-full
            ${currencySymbol && !label ? 'pl-10' : 'pl-4'}
            pr-4 py-2.5
            bg-paper rounded-xl
            border border-surface-border
            font-mono text-sm text-ink
            focus:outline-none
            focus:ring-2 focus:ring-primary/20
            disabled:opacity-50 disabled:pointer-events-none
            transition-all
          `}
          {...rest}
        />
      </div>
    </div>
  );
}