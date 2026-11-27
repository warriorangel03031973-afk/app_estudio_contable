// src/components/study/LegalBadge.jsx
// Etiqueta tocable interactiva que abre el Drawer/Modal con la ley exacta

import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { getNormaById } from '../../data/normativa';
import LegalModal from './LegalModal';

export default function LegalBadge({ normaId, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const norma = getNormaById(normaId);

  // Formato compacto de etiqueta si no se especifica
  const displayLabel = label || (norma ? norma.id.replace('-', ' ') : normaId);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        title={norma ? norma.titulo : "Ver base legal"}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 my-0.5 rounded-lg bg-terracotta-soft text-terracotta-dark hover:bg-terracotta/20 border border-terracotta/20 text-xs font-semibold tracking-wide cursor-pointer active:scale-95 transition-all shadow-xs"
      >
        <Scale size={13} className="text-terracotta flex-shrink-0" />
        <span className="font-sans">[{displayLabel}]</span>
      </button>

      <LegalModal
        normaId={normaId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
