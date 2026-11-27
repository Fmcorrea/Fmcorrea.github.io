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
          d="M100 8 C152 8, 192 38, 192 95 C192 145, 180 178, 155 202 C135 222, 112 216, 100 216 C88 216, 65 222, 45 202 C20 178, 8 145, 8 95 C8 38, 48 8, 100 8 Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="6"
        />

        {/* Brown Bear Body & Head */}
        <circle cx="100" cy="115" r="60" fill="#A76F44" />
        
        {/* Ears */}
        <circle cx="54" cy="66" r="20" fill="#A76F44" />
        <circle cx="54" cy="66" r="11" fill="#E8C5A8" />
        
        <circle cx="146" cy="66" r="20" fill="#A76F44" />
        <circle cx="146" cy="66" r="11" fill="#E8C5A8" />

        {/* Blue Nightcap with Polka Dots & Letter N */}
        <path d="M58 58 Q 100 15, 160 40 Q 135 52, 116 68 Z" fill="#3B82F6" />
        <circle cx="165" cy="40" r="8" fill="#FBBF24" />
        
        {/* White Polka Dots on Hat */}
        <circle cx="85" cy="45" r="3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="110" cy="35" r="3.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="135" cy="42" r="2.5" fill="#FFFFFF" opacity="0.8" />

        {/* Letter N on Hat */}
        <text x="95" y="55" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">N</text>

        {/* Cap Base Hem */}
        <path d="M54 52 Q 100 70, 150 48 Q 150 56, 100 74 Q 54 56, 54 52 Z" fill="#1D4ED8" />

        {/* Snout Area */}
        <ellipse cx="100" cy="122" rx="26" ry="20" fill="#E8C5A8" />

        {/* Sleeping Eyes (Closed Arcs) */}
        <path d="M72 104 Q 82 112, 92 104" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
        <path d="M108 104 Q 118 112, 128 104" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />

        {/* Rosy Cheeks */}
        <circle cx="65" cy="118" r="8" fill="#F472B6" opacity="0.6" />
        <circle cx="135" cy="118" r="8" fill="#F472B6" opacity="0.6" />

        {/* Nose & Smile */}
        <ellipse cx="100" cy="116" rx="6" ry="4" fill="#451A03" />
        <path d="M96 124 Q 100 128, 104 124" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />

        {/* Star Pillow held by bear */}
        <g transform="translate(100, 165) scale(0.8)">
          <path d="M 0 -22 L 6 -6 L 22 -6 L 9 4 L 14 20 L 0 10 L -14 20 L -9 4 L -22 -6 L -6 -6 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}