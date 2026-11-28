"use client";

import React from "react";
import { Mic, Radio, EyeOff, Play, Square, ShieldCheck } from "lucide-react";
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
    <div className="space-y-4 pb-6">
      {isMonitoring ? (
        <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-3xl shadow-2xl relative overflow-hidden space-y-4">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-pulse"></div>
          <div className="flex justify-between items-center">
            <Badge variant="outline" className="border-indigo-400/50 text-indigo-300 bg-indigo-500/20 animate-pulse">
              <Radio className="w-3 h-3 mr-1.5 animate-spin" /> Sessão Ativa
            </Badge>
            <Button
              size="sm"
              variant="ghost"
              className="text-zinc-300 hover:text-white hover:bg-white/10"
              onClick={() => setIsDimmed(true)}
            >
              <EyeOff className="w-4 h-4 mr-1" /> Dim Ecrã
            </Button>
          </div>
          <div>
            <h2 className="text-3xl font-mono font-bold tracking-tight text-white mt-1">
              {Math.floor(sessionSeconds / 3600).toString().padStart(2, '0')}:
              {Math.floor((sessionSeconds % 3600) / 60).toString().padStart(2, '0')}:
              {(sessionSeconds % 60).toString().padStart(2, '0')}
            </h2>
            <p className="text-xs text-indigo-200/80">Modo Cabeceira • Bioacústica 80Hz - 500Hz</p>
          </div>
            
          <div className="bg-black/30 backdrop-blur-[2px] rounded-2xl p-4 border border-white/10 space-y-3">
            <div className="flex justify-between items-center text-xs text-indigo-200/90">
              <span>Nível Sonoro Atual</span>
              <span className="font-mono font-bold text-indigo-300 text-sm">{currentDb} dB</span>
            </div>
            <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className={`h-full rounded-full transition-all duration-150 ${
                  currentDb > sensitivityDb ? 'bg-amber-400 shadow-lg shadow-amber-400/50' : 'bg-indigo-500'
                }`}
                style={{ width: `${Math.min(100, (currentDb / 90) * 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-zinc-300">
              <span>Silêncio (30dB)</span>
              <span>Limiar ({sensitivityDb}dB)</span>
              <span>Alto (80dB+)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/30 backdrop-blur-[2px] p-3 rounded-xl border border-white/10 text-center">
              <p className="text-xs text-indigo-200/80">Alertas Disparados</p>
              <p className="text-2xl font-bold font-mono text-white mt-1">{snoreEventsCount}</p>
            </div>
            <div className="bg-black/30 backdrop-blur-[2px] p-3 rounded-xl border border-white/10 text-center">
              <p className="text-xs text-indigo-200/80">Cooldown Sonoro</p>
              <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">Ativo (20s)</p>
            </div>
          </div>

          <Button
            onClick={stopMonitoringSession}
            variant="destructive"
            className="w-full py-6 text-base font-semibold shadow-xl shadow-red-500/35 rounded-xl bg-red-600 hover:bg-red-700"
          >
            <Square className="w-5 h-5 mr-2 fill-current" /> Parar Sessão & Guardar
          </Button>

        </div>
      ) : (
        <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-3xl shadow-2xl relative overflow-hidden space-y-5">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="text-center space-y-2 pt-2">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6366f1] to-violet-600 flex items-center justify-center shadow-xl shadow-[#6366f1]/40 mb-3">
              <Mic className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">Arena Acústica de Sono</h2>
            <p className="text-xs text-indigo-200/80 max-w-xs mx-auto">
              Monitorize o sono em tempo real com biofeedback inteligente de frequências graves.
            </p>
          </div>
            
          <div className="space-y-2">
            <label className="text-xs font-medium text-indigo-200/90 block">Fatores noturnos de hoje:</label>
            <div className="flex flex-wrap gap-1.5">
              {["Jantar tardio", "Álcool", "Dormir de costas", "Congestão nasal", "Stress"].map(factor => {
                const isSelected = nightFactors.includes(factor);
                return (
                  <button
                    key={factor}
                    type="button"
                    onClick={() => toggleFactor(factor)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                      isSelected
                        ? 'bg-[#6366f1] text-white shadow-md shadow-[#6366f1]/40 border border-indigo-400'
                        : 'bg-black/30 backdrop-blur-[2px] text-indigo-200/90 border border-white/10 hover:border-indigo-400'
                    }`}
                  >
                    {isSelected ? "✓ " : "+ "}{factor}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 bg-black/30 backdrop-blur-[2px] p-4 rounded-xl border border-white/10">
            <div className="flex justify-between items-center text-xs">
              <span className="text-indigo-200/90 font-medium">Sensibilidade do Limiar (dB)</span>
              <span className="font-mono text-indigo-300 font-bold">{sensitivityDb} dB</span>
            </div>
            <Slider
              value={[sensitivityDb]}
              onValueChange={(val) => setSensitivityDb(val[0])}
              min={40}
              max={75}
              step={1}
              className="py-2"
            />
            <div className="flex justify-between text-[10px] text-zinc-300">
              <span>Sensível (40dB)</span>
              <span>Equilibrado (55dB)</span>
              <span>Rigidez (75dB)</span>
            </div>
          </div>

          <div className="bg-black/35 backdrop-blur-[2px] border border-indigo-500/35 rounded-xl p-3 flex items-start space-x-3 text-xs text-indigo-200">
            <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block mb-0.5">Privacidade Total Garantida</span>
              O microfone é processado localmente no seu dispositivo via Web Audio API. Nenhum som é gravado.
            </div>
          </div>

          <Button
            onClick={startMonitoringSession}
            className="w-full py-6 text-base font-semibold bg-gradient-to-r from-[#6366f1] to-violet-600 hover:from-[#5859e8] hover:to-violet-700 text-white shadow-xl shadow-[#6366f1]/40 rounded-xl transition-all transform active:scale-95"
          >
            <Play className="w-5 h-5 mr-2 fill-current" /> Iniciar Sessão Noturna
          </Button>

        </div>
      )}

      {history.length > 0 && !isMonitoring && (
        <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-4 rounded-2xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-indigo-200">Resumo da Última Noite</span>
            <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              Score {history[0].snoreScore}/100
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-black/30 backdrop-blur-[2px] p-2.5 rounded-lg border border-white/10">
              <p className="text-[10px] text-indigo-200/70">Duração</p>
              <p className="text-sm font-bold font-mono text-white mt-0.5">
                {Math.floor(history[0].durationMinutes / 60)}h {history[0].durationMinutes % 60}m
              </p>
            </div>
            <div className="bg-black/30 backdrop-blur-[2px] p-2.5 rounded-lg border border-white/10">
              <p className="text-[10px] text-indigo-200/70">Alertas</p>
              <p className="text-sm font-bold font-mono text-white mt-0.5">{history[0].snoreCount}</p>
            </div>
            <div className="bg-black/30 backdrop-blur-[2px] p-2.5 rounded-lg border border-white/10">
              <p className="text-[10px] text-indigo-200/70">XP Ganho</p>
              <p className="text-sm font-bold font-mono text-indigo-300 mt-0.5">+{history[0].xpEarned}</p>
            </div>
          </div>
          {history[0].factors.length > 0 && (
            <div className="text-xs text-indigo-200/70 pt-1 flex items-center gap-1.5 flex-wrap">
              <span className="text-zinc-300">Fatores:</span>
              {history[0].factors.map(f => (
                <span key={f} className="px-2 py-0.5 bg-black/35 backdrop-blur-[2px] border border-white/10 rounded-md text-indigo-200">{f}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}