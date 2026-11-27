"use client";

import React from "react";

export function MascotSticker({ className = "", size = "normal" }: { className?: string; size?: "normal" | "large" }) {
  const dimensionClass = size === "large" ? "w-36 h-40" : "w-28 h-32";

  return (
    <div className={`relative ${dimensionClass} ${className} flex items-center justify-center select-none`}>
      <svg
        viewBox="0 0 200 220"
        className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] filter"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sticker White Border Outline */}
        <path
          d="M100 10 C145 10, 185 40, 185 95 C185 140, 175 170, 155 195 C135 215, 115 210, 100 210 C85 210, 65 215, 45 195 C25 170, 15 140, 15 95 C15 40, 55 10, 100 10 Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="6"
        />

        {/* Cute Blue Bear Body */}
        <circle cx="100" cy="115" r="65" fill="#6366F1" />
        
        {/* Ears */}
        <circle cx="55" cy="65" r="22" fill="#6366F1" />
        <circle cx="55" cy="65" r="12" fill="#A5B4FC" />
        
        <circle cx="145" cy="65" r="22" fill="#6366F1" />
        <circle cx="145" cy="65" r="12" fill="#A5B4FC" />

        {/* Sleeping Cap (Night Cap) */}
        <path d="M60 55 Q 100 15, 155 35 Q 130 50, 115 65 Z" fill="#818CF8" />
        <path d="M140 28 Q 160 15, 175 25 Q 170 40, 155 35 Z" fill="#FBBF24" />
        <circle cx="178" cy="28" r="8" fill="#FBBF24" />

        {/* Cap Base Trim */}
        <path d="M55 52 Q 100 68, 148 50 Q 148 58, 100 75 Q 55 58, 55 52 Z" fill="#4F46E5" />

        {/* Belly Patch */}
        <ellipse cx="100" cy="135" rx="38" ry="32" fill="#E0E7FF" />

        {/* Closed Sleeping Eyes (Arcs) */}
        <path d="M75 105 Q 85 115, 95 105" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
        <path d="M105 105 Q 115 115, 125 105" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />

        {/* Cute Rosy Cheeks */}
        <circle cx="68" cy="118" r="8" fill="#F472B6" opacity="0.6" />
        <circle cx="132" cy="118" r="8" fill="#F472B6" opacity="0.6" />

        {/* Snout & Nose */}
        <ellipse cx="100" cy="116" rx="14" ry="10" fill="#F1F5F9" />
        <ellipse cx="100" cy="113" rx="6" ry="4" fill="#1E1B4B" />

        {/* Happy Sleeping Smile */}
        <path d="M96 122 Q 100 126, 104 122" fill="none" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}