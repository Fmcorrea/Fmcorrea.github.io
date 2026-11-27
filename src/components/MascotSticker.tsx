"use client";

import React from "react";

export function MascotSticker({ className = "", size = "normal" }: { className?: string; size?: "normal" | "large" }) {
  const dimensionClass = size === "large" ? "w-36 h-40" : "w-28 h-32";

  return (
    <div className={`relative ${dimensionClass} ${className} flex items-center justify-center select-none`}>
      <img
        src="/mascot-sticker.png"
        alt="Nocty Mascot Sticker"
        className="w-full h-full object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)]"
      />
    </div>
  );
}