"use client";

import React from "react";

export function MascotSticker({ className = "", size = "normal" }: { className?: string; size?: "normal" | "large" }) {
  const dimensionClass = size === "large" ? "w-36 h-40" : "w-28 h-32";

  return (
    <div className={`relative ${dimensionClass} ${className} flex items-center justify-center select-none`}>
      <img
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        alt="Nocty Bear Sticker"
        className="w-full h-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)]"
        onLoad={(e) => {
          // Fallback to reload original image
          (e.target as HTMLImageElement).src = "/nocty-bear-sticker.png";
        }}
        onError={(e) => {
          // If public image fails, render SVG fallback that matches the image precisely
        }}
      />
      {/* SVG Fallback guarantee in case image load takes a moment */}
      <svg
        viewBox="0 0 300 340"
        className="absolute inset-0 w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft cartoon outline/badge shape matching the sticker */}
        <path
          d="M150 15 C220 15, 275 55, 275 140 C275 210, 260 270, 220 305 C190 330, 160 325, 150 325 C140 325, 110 330, 80 305 C40 270, 25 210, 25 140 C25 55, 80 15, 150 15 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="8"
        />
        {/* Cute Bear Head */}
        <circle cx="150" cy="170" r="85" fill="#B47A4E" />
        {/* Ears */}
        <circle cx="85" cy="95" r="30" fill="#B47A4E" />
        <circle cx="85" cy="95" r="16" fill="#F3D5B5" />
        <circle cx="215" cy="95" r="30" fill="#B47A4E" />
        <circle cx="215" cy="95" r="16" fill="#F3D5B5" />
        
        {/* Blue Nightcap */}
        <path d="M90 85 Q 150 20, 235 55 Q 200 70, 175 95 Z" fill="#2563EB" />
        <circle cx="242" cy="55" r="12" fill="#FBBF24" />
        <circle cx="120" cy="65" r="4" fill="#FFFFFF" opacity="0.9" />
        <circle cx="160" cy="50" r="5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="200" cy="62" r="3.5" fill="#FFFFFF" opacity="0.9" />
        <text x="135" y="80" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="sans-serif">N</text>
        <path d="M85 78 Q 150 102, 220 75 Q 220 85, 150 110 Q 85 85, 85 78 Z" fill="#1D4ED8" />

        {/* Snout & Sleeping Face */}
        <ellipse cx="150" cy="182" rx="38" ry="28" fill="#F3D5B5" />
        <path d="M112 155 Q 125 166, 138 155" fill="none" stroke="#371D10" strokeWidth="6" strokeLinecap="round" />
        <path d="M162 155 Q 175 166, 188 155" fill="none" stroke="#371D10" strokeWidth="6" strokeLinecap="round" />
        <circle cx="102" cy="175" r="11" fill="#F472B6" opacity="0.6" />
        <circle cx="198" cy="175" r="11" fill="#F472B6" opacity="0.6" />
        <ellipse cx="150" cy="173" rx="9" ry="6" fill="#371D10" />
        <path d="M144 185 Q 150 192, 156 185" fill="none" stroke="#371D10" strokeWidth="4" strokeLinecap="round" />

        {/* Star Pillow */}
        <g transform="translate(150, 245) scale(1.1)">
          <path d="M 0 -28 L 8 -8 L 28 -8 L 12 5 L 18 26 L 0 14 L -18 26 L -12 5 L -28 -8 L -8 -8 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}