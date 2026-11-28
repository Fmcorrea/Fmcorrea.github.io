"use client";

import React from "react";
import { History as HistoryIcon } from "lucide-react";
import { NightRecord } from "@/pages/Index";

interface HistoryTabProps {
  history: NightRecord[];
}

export function HistoryTab({ history }: HistoryTabProps) {
  return (
    <div className="space-y-4 pb-6">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <HistoryIcon className="w-4 h-4 text-indigo-400" /> Histórico & Evolução
        </h2>
        <span className="text-xs text-indigo-200/70 font-mono">Últimos 7 dias</span>
      </div>

      <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-2xl space-y-4">
        <div className="space-y-0.5">
          <h3 className="text-sm font-semibold text-white">Média de Snore Score</h3>
          <p className="text-xs text-indigo-200/70">Quanto mais alto, mais silenciosa foi a noite.</p>
        </div>
          
        <div className="h-40 flex items-end justify-between gap-2 pt-6 px-2 bg-black/30 backdrop-blur-[2px] rounded-xl border border-white/10">
          {history.slice(0, 5).reverse().map((h) => (
            <div key={h.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[10px] font-mono text-indigo-200/90">{h.snoreScore}</span>
              <div
                className={`w-full rounded-t-md transition-all ${
                  h.snoreScore >= 80 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/40' : h.snoreScore >= 60 ? 'bg-indigo-500' : 'bg-amber-500'
                }`}
                style={{ height: `${h.snoreScore}%` }}
              ></div>
              <span className="text-[10px] text-zinc-300 truncate max-w-[40px]">{h.date}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2">
          <p className="text-xs font-semibold text-indigo-200">Registo Detalhado por Noite</p>
          {history.map(item => (
            <div key={item.id} className="bg-black/30 backdrop-blur-[2px] p-3.5 rounded-xl border border-white/10 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">{item.date}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 text-indigo-200 font-mono border border-white/10">
                    {Math.floor(item.durationMinutes / 60)}h {item.durationMinutes % 60}m
                  </span>
                </div>
                {item.factors.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {item.factors.map(f => (
                      <span key={f} className="text-[10px] text-indigo-200/70 bg-black/35 px-1.5 py-0.5 rounded border border-white/5">{f}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-right">
                <span className={`text-sm font-bold font-mono px-2.5 py-1 rounded-lg border ${
                  item.snoreScore >= 80
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                    : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                }`}>
                  {item.snoreScore} / 100
                </span>
                <p className="text-[10px] text-zinc-300 mt-1">{item.snoreCount} alertas</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}