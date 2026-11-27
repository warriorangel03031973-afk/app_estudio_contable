// src/components/quiz/ProgressRing.jsx
// Anillo circular SVG para porcentaje de dominio o progreso

import React from 'react';

export default function ProgressRing({
  percentage = 0,
  size = 56,
  strokeWidth = 5,
  color = '#276749', // Verde Bosque por defecto
  trackColor = '#E6E1D6', // Borde sutil libro
  showLabel = true,
  labelSize = "text-xs font-bold font-mono"
}) {
  const validPercentage = Math.min(100, Math.max(0, Math.round(percentage)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (validPercentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Track de fondo */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Anillo de progreso activo */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {showLabel && (
        <span className={`absolute tabular-nums ${labelSize} text-ink font-semibold`}>
          {validPercentage}%
        </span>
      )}
    </div>
  );
}
