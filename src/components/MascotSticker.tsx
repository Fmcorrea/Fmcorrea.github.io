"use client";

import React from "react";

export function MascotSticker({ 
  className = "", 
  size = "normal", 
  mood = "normal" 
}: { 
  className?: string; 
  size?: "normal" | "large";
  mood?: "normal" | "sleepy" | "snoring" | "alert";
}) {
  const dimensionClass = size === "large" ? "w-36 h-40" : "w-28 h-32";

  // When mood is sleepy/snoring (during session), use mascot-sticker_sleeping.png. Otherwise use mascot-sticker.png.
  const imageSrc = (mood === "sleepy" || mood === "snoring") 
    ? "/mascot-sticker_sleeping.png" 
    : "/mascot-sticker.png";

  return (
    <div className={`relative ${dimensionClass} ${className} flex items-center justify-center select-none`}>
      <img
        src={imageSrc}
        alt="Nocty Bear Sticker"
        className="w-full h-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.9)]"
      />
    </div>
  );
}