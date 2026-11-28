"use client";

import React from "react";
import { History as HistoryIcon, Sparkles, Star } from "lucide-react";
import { NightRecord } from "@/pages/Index";

interface HistoryTabProps {
  history: NightRecord[];
}

export function HistoryTab({ history }: HistoryTabProps) {
  return (
    <div className="space-y-4 pb-6">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-black text-white flex items-center gap-2">
          <HistoryIcon className="w-5 h-5 text-pink-400" /> Histórico & Jornada Épica
        </h2>
        <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/20 px-2.5 py-1 rounded-lg border border-cyan-400/40">📅 Últimos 7 dias</span>
      </div>

      <div className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-5 rounded-3xl space-y-4 shadow-xl">
        <div className="space-y-0.5">
          <h3 className="text-sm font-black text-white flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Gráfico de Snore Score</h3>
          <p className="text-xs text-indigo-200/90 font-medium">Quanto mais alta a barra, mais silenciosa e mágica foi a noite.</p>
        </div>
          
        <div className="h-44 flex items-end justify-between gap-3 pt-6 px-3 bg-black/30 backdrop-blur-[2px] rounded-2xl border border-indigo-400/30">
          {history.slice(0, 5).reverse().map((h) => (
            <div key={h.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[11px] font-mono font-black text-cyan-300">{h.snoreScore}</span>
              <div
                className={`w-full rounded-t-xl transition-all shadow-lg ${
                  h.snoreScore >= 80 ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-emerald-500/50' : h.snoreScore >= 60 ? 'bg-gradient-to-t from-indigo-600 to-cyan-400 shadow-cyan-500/50' : 'bg-gradient-to-t from-amber-600 to-pink-500 shadow-pink-500/50'
                }`}
                style={{ height: `${h.snoreScore}%` }}
              ></div>
              <span className="text-[11px] font-bold text-zinc-300 truncate max-w-[45px]">{h.date}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-2">
          <p className="text-xs font-black text-pink-300 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Registo Detalhado por Noite</p>
          {history.map(item => (
            <div key={item.id} className="bg-black/30 backdrop-blur-[2px] p-4 rounded-2xl border border-indigo-400/30 flex items-center justify-between shadow">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-white">{item.date}</span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-lg bg-black/50 text-cyan-300 font-mono font-bold border border-cyan-400/30">
                    ⏳ {Math.floor(item.durationMinutes / 60)}h {item.durationMinutes % 60}m
                  </span>
                </div>
                {item.factors.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap">
                    {item.factors.map(f => (
                      <span key={f} className="text-[10px] text-pink-200 bg-black/40 px-2 py-0.5 rounded-md border border-pink-400/30 font-bold">{f}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-right">
                <span className={`text-sm font-black font-mono px-3 py-1.5 rounded-xl border shadow flex items-center gap-1 ${
                  item.snoreScore >= 80
                    ? 'bg-emerald-500/25 text-emerald-300 border-emerald-400/50'
                    : 'bg-indigo-500/25 text-cyan-300 border-cyan-400/50'
                }`}>
                  ⭐ {item.snoreScore} / 100
                </span>
                <p className="text-[10px] font-bold text-zinc-300 mt-1">🛡️ {item.snoreCount} alertas</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}