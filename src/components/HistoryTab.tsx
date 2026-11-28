"use client";

import React from "react";
import { History as HistoryIcon, Sparkles, Star } from "lucide-react";
import { NightRecord } from "@/pages/Index";

interface HistoryTabProps {
  history: NightRecord[];
}

export function HistoryTab({ history }: HistoryTabProps) {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex justify-between items-center">
        <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 pr-2">
          <HistoryIcon className="w-5 h-5 text-pink-400 shrink-0" /> Histórico & Jornada Épica
        </h2>
        <span className="text-xs sm:text-sm font-mono font-black text-cyan-300 bg-cyan-500/25 px-3 py-1 rounded-xl border border-cyan-400/50 shrink-0">📅 Últimos 7 dias</span>
      </div>

      <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl space-y-5 shadow-2xl">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2"><Star className="w-5 h-5 text-amber-400 fill-amber-400" /> Gráfico de Snore Score</h3>
          <p className="text-sm sm:text-base text-indigo-100 font-medium leading-relaxed">Quanto mais alta a barra, mais silenciosa e mágica foi a noite.</p>
        </div>
          
        <div className="h-52 flex items-end justify-between gap-3 sm:gap-4 pt-6 px-3 bg-black/40 backdrop-blur-md rounded-2xl border border-indigo-400/40 overflow-hidden">
          {history.slice(0, 5).reverse().map((h) => (
            <div key={h.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end min-w-0">
              <span className="text-xs sm:text-sm font-mono font-black text-cyan-300 truncate">{h.snoreScore}</span>
              <div
                className={`w-full rounded-t-xl transition-all shadow-lg ${
                  h.snoreScore >= 80 ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-emerald-500/50' : h.snoreScore >= 60 ? 'bg-gradient-to-t from-indigo-600 to-cyan-400 shadow-cyan-500/50' : 'bg-gradient-to-t from-amber-600 to-pink-500 shadow-pink-500/50'
                }`}
                style={{ height: `${h.snoreScore}%` }}
              ></div>
              <span className="text-xs sm:text-sm font-bold text-indigo-100 truncate w-full text-center">{h.date}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-3">
          <p className="text-sm sm:text-base font-black text-pink-300 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Registo Detalhado por Noite</p>
          {history.map(item => (
            <div key={item.id} className="bg-black/40 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-indigo-400/40 flex items-center justify-between gap-3 shadow-lg">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm sm:text-base font-black text-white shrink-0">{item.date}</span>
                  <span className="text-xs sm:text-sm px-2.5 py-1 rounded-xl bg-black/60 text-cyan-300 font-mono font-black border border-cyan-400/40 shrink-0">
                    ⏳ {Math.floor(item.durationMinutes / 60)}h {item.durationMinutes % 60}m
                  </span>
                </div>
                {item.factors.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap">
                    {item.factors.map(f => (
                      <span key={f} className="text-xs sm:text-sm text-pink-200 bg-black/50 px-2.5 py-1 rounded-lg border border-pink-400/40 font-black truncate max-w-[150px]">{f}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-right shrink-0">
                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-black font-mono px-3.5 py-2 rounded-2xl border shadow-xl bg-emerald-500/30 text-emerald-300 border-emerald-400/60 whitespace-nowrap">
                  ⭐ {item.snoreScore} / 100
                </span>
                <p className="text-xs sm:text-sm font-bold text-indigo-200/90 mt-1.5 truncate">🛡️ {item.snoreCount} alertas</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}