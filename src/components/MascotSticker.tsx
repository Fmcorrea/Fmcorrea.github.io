"use client";

import React from "react";

export function MascotSticker({ className = "", size = "normal" }: { className?: string; size?: "normal" | "large" }) {
  const dimensionClass = size === "large" ? "w-32 h-36" : "w-24.5 h-28";

  return (
    <div className={`relative ${dimensionClass} ${className} filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)] select-none`}>
      <svg viewBox="0 0 160 180" className="w-full h-full overflow-visible">
        <defs>
          <filter id="sticker-white-border" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="outer" />
            <feFlood floodColor="#ffffff" result="white" />
            <feComposite in="white" in2="outer" operator="in" result="outline" />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#sticker-white-border)">
          {/* Corpo do Ursinho Azul/Roxo aconchegado */}
          <path d="M 60 95 Q 45 130 55 155 Q 80 160 105 155 Q 115 130 100 95 Z" fill="#4f46e5" />
          
          {/* Gorro de Dormir Azul com Pompom amarelo */}
          <path d="M 45 65 Q 80 20 135 45 Q 110 75 75 80 Z" fill="#6366f1" />
          <circle cx="138" cy="48" r="10" fill="#fde047" />

          {/* Orelhas */}
          <circle cx="55" cy="55" r="16" fill="#1e1b4b" />
          <circle cx="55" cy="55" r="9" fill="#fde047" />
          <circle cx="105" cy="55" r="16" fill="#1e1b4b" />
          <circle cx="105" cy="55" r="9" fill="#fde047" />

          {/* Cabeça do Ursinho Fofo */}
          <circle cx="80" cy="80" r="34" fill="#312e81" />

          {/* Bochechas Coradas */}
          <circle cx="60" cy="88" r="7" fill="#f43f5e" opacity="0.6" />
          <circle cx="100" cy="88" r="7" fill="#f43f5e" opacity="0.6" />

          {/* Focinho Amarelo Claro */}
          <ellipse cx="80" cy="92" rx="16" ry="12" fill="#fef08a" />
          <ellipse cx="80" cy="88" rx="6" ry="4" fill="#1e1b4b" />
          <path d="M 74 96 Q 80 102 86 96" fill="none" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />

          {/* Olhos Fechados a Dormir (Sorriso feliz) */}
          <path d="M 62 76 Q 68 82 74 76" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 86 76 Q 92 82 98 76" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />

          {/* Patinhas segurando Estrela Dourada */}
          <circle cx="65" cy="120" r="10" fill="#312e81" />
          <circle cx="95" cy="120" r="10" fill="#312e81" />

          {/* Estrela Amarela Brilhante na Mão */}
          <polygon points="80,105 84,116 96,116 86,123 90,134 80,127 70,134 74,123 64,116 76,116" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}