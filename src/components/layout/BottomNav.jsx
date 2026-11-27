// src/components/layout/BottomNav.jsx
// Navegación inferior fija estilo libro/app nativa

import React from 'react';
import { BookOpen, Scale, Calculator, Award } from 'lucide-react';

export default function BottomNav({ activeTab, onSelectTab }) {
  const tabs = [
    {
      id: 'home',
      label: 'Estudio',
      icon: BookOpen
    },
    {
      id: 'library',
      label: 'Leyes & NIIF',
      icon: Scale
    },
    {
      id: 'calculators',
      label: 'Calculadoras',
      icon: Calculator
    },
    {
      id: 'progress',
      label: 'Mi Progreso',
      icon: Award
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-surface-border pb-safe">
      <div className="max-w-md mx-auto px-6 py-2 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              type="button"
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition-all ${
                isActive
                  ? 'text-primary font-bold'
                  : 'text-ink-muted hover:text-ink font-medium'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-primary-soft text-primary scale-110 shadow-xs' : 'text-ink-muted'
                }`}
              >
                <Icon size={20} />
              </div>
              <span className="text-[11px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
