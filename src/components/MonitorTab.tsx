"use client";

import React from "react";
import { Mic, Radio, EyeOff, Play, Square, ShieldCheck, Sparkles, Volume2, MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { NightRecord } from "@/pages/Index";

interface MonitorTabProps {
  isMonitoring: boolean;
  sessionSeconds: number;
  currentDb: number;
  sensitivityDb: number;
  setSensitivityDb: (val: number) => void;
  snoreEventsCount: number;
  nightFactors: string[];
  toggleFactor: (factor: string) => void;
  startMonitoringSession: () => void;
  stopMonitoringSession: () => void;
  setIsDimmed: (val: boolean) => void;
  history: NightRecord[];
}

export function MonitorTab({
  isMonitoring,
  sessionSeconds,
  currentDb,
  sensitivityDb,
  setSensitivityDb,
  snoreEventsCount,
  nightFactors,
  toggleFactor,
  startMonitoringSession,
  stopMonitoringSession,
  setIsDimmed,
  history,
}: MonitorTabProps) {
  return (
    <div className="space-y-6 pb-8">
      {isMonitoring ? (
        <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-400/60 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 animate-pulse"></div>
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="border-pink-400/60 text-pink-300 bg-pink-500/20 font-black animate-pulse px-4 py-2 text-sm sm:text-base">
              <Radio className="w-5 h-5 mr-2 animate-spin text-pink-400" /> 🎮 Sessão Mágica Ativa
            </Badge>
            <Button
              size="sm"
              variant="ghost"
              className="text-indigo-200 hover:text-white hover:bg-white/10 text-sm sm:text-base font-bold py-2 px-3"
              onClick={() => setIsDimmed(true)}
            >
              <EyeOff className="w-5 h-5 mr-1.5 text-purple-300" /> 🌙 Modo Cabeceira
            </Button>
          </div>
          <div className="text-center py-3">
            <p className="text-sm sm:text-base uppercase tracking-wider text-pink-300 font-extrabold">Tempo de Missão Noturna</p>
            <h2 className="text-5xl sm:text-6xl font-mono font-black tracking-wider text-white mt-2 drop-shadow-[0_0_20px_rgba(99,102,241,0.8)]">
              {Math.floor(sessionSeconds / 3600).toString().padStart(2, '0')}:
              {Math.floor((sessionSeconds % 3600) / 60).toString().padStart(2, '0')}:
              {(sessionSeconds % 60).toString().padStart(2, '0')}
            </h2>
            <p className="text-sm sm:text-base text-indigo-200/90 font-medium mt-2">✨ O Nocty está a vigiar os ruídos graves (80Hz - 500Hz)</p>
          </div>
            
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-indigo-400/40 space-y-4">
            <div className="flex justify-between items-center text-sm sm:text-base text-indigo-200 font-black">
              <span className="flex items-center gap-2"><Volume2 className="w-5 h-5 text-cyan-300" /> Intensidade Sonora</span>
              <span className="font-mono font-black text-cyan-300 text-base sm:text-lg bg-cyan-500/25 px-3 py-1 rounded-md border border-cyan-400/50">{currentDb} dB</span>
            </div>
            <div className="w-full bg-black/60 h-5 rounded-full overflow-hidden p-0.5 border border-white/20">
              <div
                className={`h-full rounded-full transition-all duration-150 ${
                  currentDb > sensitivityDb ? 'bg-gradient-to-r from-amber-400 to-pink-500 shadow-lg shadow-pink-500/60 animate-pulse' : 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                }`}
                style={{ width: `${Math.min(100, (currentDb / 90) * 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm font-bold text-indigo-100">
              <span>💤 Silêncio (30dB)</span>
              <span>🎯 Limiar ({sensitivityDb}dB)</span>
              <span>⚡ Alerta (80dB+)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-indigo-400/40 text-center">
              <p className="text-sm font-bold text-pink-300">🛡️ Alertas Defendidos</p>
              <p className="text-4xl sm:text-5xl font-black font-mono text-white mt-1.5 drop-shadow">{snoreEventsCount}</p>
            </div>
            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-indigo-400/40 text-center">
              <p className="text-sm font-bold text-emerald-300">⚡ Cooldown Acústico</p>
              <p className="text-3xl sm:text-4xl font-black font-mono text-emerald-400 mt-1.5">20s Ativo</p>
            </div>
          </div>

          <Button
            onClick={stopMonitoringSession}
            variant="destructive"
            className="w-full py-7 text-lg sm:text-xl font-black tracking-wide shadow-xl shadow-red-500/40 rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 border border-red-400/50 whitespace-normal h-auto leading-tight"
          >
            <Square className="w-6 h-6 mr-2.5 fill-current shrink-0" /> 🏁 Terminar Missão & Recolher XP
          </Button>

        </div>
      ) : (
        <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="text-center space-y-3 pt-2">
            <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-pink-500/40 mb-3 border border-white/40 transform hover:rotate-6 transition-transform">
              <Mic className="w-10 h-10 text-white drop-shadow" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-wide">🏰 Arena Acústica de Sono</h2>
            <p className="text-sm sm:text-base text-indigo-100 max-w-sm mx-auto font-medium leading-relaxed">
              Transforme as suas noites numa aventura com biofeedback inteligente contra o ressonar!
            </p>
          </div>
            
          <div className="space-y-3">
            <label className="text-sm sm:text-base font-black text-pink-300 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Fatores Mágicos de Hoje:</label>
            <div className="flex flex-wrap gap-2.5">
              {["🍕 Jantar tardio", "🍷 Bebida alcoólica", "🛌 Dormir de costas", "🤧 Nariz entupido", "🌪️ Stress"].map(factor => {
                const isSelected = nightFactors.includes(factor.slice(2));
                const factorName = factor.slice(2);
                return (
                  <button
                    key={factorName}
                    type="button"
                    onClick={() => toggleFactor(factorName)}
                    className={`text-sm sm:text-base px-4 py-2.5 rounded-full font-bold transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 border-2 border-pink-300 scale-105'
                        : 'bg-black/40 backdrop-blur-md text-indigo-100 border border-white/25 hover:border-pink-400'
                    }`}
                  >
                    {factor}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 bg-black/40 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-indigo-400/40">
            <div className="flex justify-between items-center text-sm sm:text-base">
              <span className="text-indigo-100 font-black flex items-center gap-2"><MoonStar className="w-5 h-5 text-cyan-300" /> Sensibilidade do Limiar (dB)</span>
              <span className="font-mono text-cyan-300 font-black text-base sm:text-lg bg-cyan-500/25 px-3 py-1 rounded border border-cyan-400/40">{sensitivityDb} dB</span>
            </div>
            <Slider
              value={[sensitivityDb]}
              onValueChange={(val) => setSensitivityDb(val[0])}
              min={40}
              max={75}
              step={1}
              className="py-4 cursor-pointer"
            />
            <div className="flex justify-between text-sm font-bold text-indigo-100">
              <span>🐱 Sensível (40)</span>
              <span>🦊 Equilibrado (55)</span>
              <span>🦁 Rígido (75)</span>
            </div>
          </div>

          <div className="bg-black/45 backdrop-blur-md border border-cyan-500/50 rounded-2xl p-5 flex items-start space-x-4 text-sm sm:text-base text-indigo-100">
            <ShieldCheck className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="leading-relaxed">
              <span className="font-black text-cyan-300 block mb-1">🔒 Cofre de Privacidade Absoluta</span>
              Todo o processamento bioacústico é feito localmente no seu dispositivo. Nenhum som é gravado ou transmitido!
            </div>
          </div>

          <Button
            onClick={startMonitoringSession}
            className="w-full py-7 px-5 text-lg sm:text-xl font-black tracking-wide bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white shadow-2xl shadow-pink-500/50 rounded-2xl transition-all transform active:scale-95 border-2 border-pink-300/60 flex items-center justify-center gap-3 whitespace-normal h-auto leading-tight text-center"
          >
            <Play className="w-6 h-6 fill-current text-amber-300 animate-bounce shrink-0" /> <span>🚀 Iniciar Missão de Sono Noturna</span>
          </Button>

        </div>
      )}

      {history.length > 0 && !isMonitoring && (
        <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-400/40 p-6 rounded-2xl space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <span className="text-sm sm:text-base font-black text-indigo-100 flex items-center gap-2"><Sparkles className="w-5 h-5 text-amber-400" /> Resumo da Última Missão</span>
            <Badge variant="secondary" className="bg-emerald-500/25 text-emerald-300 border border-emerald-400/50 font-black px-3.5 py-1.5 text-sm">
              🌟 Score {history[0].snoreScore}/100
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <p className="text-xs sm:text-sm font-bold text-indigo-300">⏳ Duração</p>
              <p className="text-lg sm:text-xl font-black font-mono text-white mt-1">
                {Math.floor(history[0].durationMinutes / 60)}h {history[0].durationMinutes % 60}m
              </p>
            </div>
            <div className="bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <p className="text-xs sm:text-sm font-bold text-indigo-300">🛡️ Alertas</p>
              <p className="text-lg sm:text-xl font-black font-mono text-white mt-1">{history[0].snoreCount}</p>
            </div>
            <div className="bg-black/40 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
              <p className="text-xs sm:text-sm font-bold text-indigo-300">⚡ XP Ganho</p>
              <p className="text-lg sm:text-xl font-black font-mono text-amber-300 mt-1">+{history[0].xpEarned}</p>
            </div>
          </div>
          {history[0].factors.length > 0 && (
            <div className="text-sm sm:text-base text-indigo-100 pt-2 flex items-center gap-2 flex-wrap">
              <span className="font-bold text-indigo-200">Fatores:</span>
              {history[0].factors.map(f => (
                <span key={f} className="px-3 py-1.5 bg-black/45 backdrop-blur-md border border-pink-400/40 rounded-lg text-pink-200 font-black text-sm">{f}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}