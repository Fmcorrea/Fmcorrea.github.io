"use client";

import React from "react";

export function MascotSticker({ className = "", size = "normal" }: { className?: string; size?: "normal" | "large" }) {
  const dimensionClass = size === "large" ? "w-36 h-40" : "w-28 h-32";

  return (
    <div className={`relative ${dimensionClass} ${className} flex items-center justify-center select-none`}>
      <svg
        viewBox="0 0 200 220"
        className="w-full h-full drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)] filter"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Die-cut Sticker White Border */}
        <path
          d="M100 8 C150 8, 190 38, 190 95 C190 145, 178 175, 155 200 C135 220, 112 215, 100 215 C88 215, 65 220, 45 200 C22 175, 10 145, 10 95 C10 38, 50 8, 100 8 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="6"
        />

        {/* Soft Indigo Blue Bear Head */}
        <circle cx="100" cy="115" r="62" fill="#6366F1" />
        
        {/* Left Ear */}
        <circle cx="52" cy="64" r="22" fill="#6366F1" />
        <circle cx="52" cy="64" r="12" fill="#C7D2FE" />
        
        {/* Right Ear */}
        <circle cx="148" cy="64" r="22" fill="#6366F1" />
        <circle cx="148" cy="64" r="12" fill="#C7D2FE" />

        {/* Sleeping Nightcap */}
        <path d="M58 56 Q 100 12, 160 38 Q 135 52, 118 68 Z" fill="#818CF8" />
        <path d="M145 30 Q 165 16, 182 28 Q 175 42, 160 38 Z" fill="#FBBF24" />
        <circle cx="185" cy="28" r="9" fill="#FBBF24" />

        {/* Cap Base Hem */}
        <path d="M52 50 Q 100 68, 152 48 Q 152 56, 100 74 Q 52 56, 52 50 Z" fill="#4F46E5" />

        {/* Belly / Snout Patch Area */}
        <ellipse cx="100" cy="132" rx="36" ry="30" fill="#EEF2FF" />

        {/* Sleeping Eyes (Peaceful Arcs) */}
        <path d="M74 102 Q 84 112, 94 102" fill="none" stroke="#1E1B4B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M106 102 Q 116 112, 126 102" fill="none" stroke="#1E1B4B" strokeWidth="4.5" strokeLinecap="round" />

        {/* Rosy Cheeks */}
        <circle cx="66" cy="116" r="9" fill="#F472B6" opacity="0.65" />
        <circle cx="134" cy="116" r="9" fill="#F472B6" opacity="0.65" />

        {/* Snout & Cute Nose */}
        <ellipse cx="100" cy="114" rx="14" ry="10" fill="#FFFFFF" />
        <ellipse cx="100" cy="111" rx="6" ry="4" fill="#1E1B4B" />

        {/* Contented Sleeping Smile */}
        <path d="M95 120 Q 100 125, 105 120" fill="none" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}