"use client";

import React, { useState } from "react";
import { Trophy, Sparkles, Award, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserStats, Mission, BadgeItem, CoupleDuel } from "@/pages/Index";

interface ChallengesTabProps {
  stats: UserStats;
  missions: Mission[];
  badges: BadgeItem[];
  couple: CoupleDuel;
  handleConnectCouple: (e: React.FormEvent) => void;
  coupleCodeInput: string;
  setCoupleCodeInput: (val: string) => void;
}

export function ChallengesTab({
  stats,
  missions,
  badges,
  couple,
  handleConnectCouple,
  coupleCodeInput,
  setCoupleCodeInput,
}: ChallengesTabProps) {
  const [coupleTab, setCoupleTab] = useState<"individual" | "couple">("individual");

  return (
    <div className="space-y-4 pb-6">
      <div className="grid grid-cols-2 bg-black/40 backdrop-blur-[2px] p-1 rounded-xl border border-white/15">
        <button
          onClick={() => setCoupleTab("individual")}
          className={`py-2 text-xs font-semibold rounded-lg transition-all ${
            coupleTab === "individual"
              ? 'bg-[#6366f1] text-white shadow-md'
              : 'text-indigo-200/70 hover:text-white'
          }`}
        >
          Solo & Missões
        </button>
        <button
          onClick={() => setCoupleTab("couple")}
          className={`py-2 text-xs font-semibold rounded-lg transition-all ${
            coupleTab === "couple"
              ? 'bg-[#6366f1] text-white shadow-md'
              : 'text-indigo-200/70 hover:text-white'
          }`}
        >
          Duelo de Casal 💑
        </button>
      </div>

      {coupleTab === "individual" ? (
        <div className="space-y-4">
          <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-2xl relative overflow-hidden space-y-3">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Trophy className="w-24 h-24 text-amber-400" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-medium text-indigo-300 uppercase tracking-wider">Nível do Utilizador</p>
                <h2 className="text-2xl font-bold text-white mt-1">{stats.level}</h2>
              </div>
              <Badge variant="outline" className="border-amber-500/40 text-amber-400 bg-amber-500/20">
                Nível {stats.levelNumber}
              </Badge>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-indigo-200/70">Progresso XP</span>
                <span className="font-mono font-semibold text-white">{stats.xp} / 2000 XP</span>
              </div>
              <Progress value={(stats.xp % 1000) / 10} className="h-2 bg-black/40" />
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-white">Missões Semanais</h2>
            </div>
            <div className="space-y-3">
              {missions.map(m => (
                <div key={m.id} className="bg-black/30 backdrop-blur-[2px] p-3.5 rounded-xl border border-white/10 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-semibold text-white">{m.title}</p>
                      <p className="text-xs text-indigo-200/80 mt-0.5">{m.description}</p>
                    </div>
                    <span className="text-xs font-bold font-mono text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded-md border border-indigo-400/40">
                      +{m.rewardXp} XP
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-indigo-200/70">
                      <span>Progresso</span>
                      <span className="font-mono">{m.progress} / {m.target}</span>
                    </div>
                    <Progress value={(m.progress / m.target) * 100} className="h-1.5 bg-black/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold text-white">Galeria de Conquistas</h2>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {badges.map(b => (
                <div
                  key={b.id}
                  className={`p-3 rounded-xl border flex items-center space-x-3 transition-all ${
                    b.unlocked
                      ? 'bg-black/30 backdrop-blur-[2px] border-white/10 text-white shadow-sm'
                      : 'bg-black/20 backdrop-blur-[2px] border-white/5 opacity-50 text-zinc-500'
                  }`}
                >
                  <div className="text-2xl p-2 rounded-lg bg-black/30 border border-white/10 shrink-0">
                    {b.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{b.title}</p>
                    <p className="text-[10px] text-indigo-200/70 truncate mt-0.5">{b.description}</p>
                    {b.unlockedDate && (
                      <span className="inline-block text-[9px] text-emerald-400 mt-1">✓ {b.unlockedDate}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-5 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <h2 className="text-base font-bold text-white">Duelo do Casal Silencioso</h2>
            </div>
            <p className="text-xs text-indigo-200/80">
              Compare o Snore Score com o seu parceiro(a) e conquiste o título de Guardião do Silêncio.
            </p>
              
            {couple.active ? (
              <div className="space-y-4">
                <div className="bg-black/30 backdrop-blur-[2px] p-4 rounded-xl border border-white/10 space-y-3">
                  <div className="flex justify-between items-center text-xs text-indigo-200/90">
                    <span>Código de Conexão</span>
                    <span className="font-mono text-white font-bold bg-black/40 px-2.5 py-1 rounded border border-white/10">{couple.code}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-black/35 backdrop-blur-[2px] p-3 rounded-lg border border-indigo-500/40 text-center">
                      <p className="text-xs text-indigo-300 font-medium">Tu</p>
                      <p className="text-3xl font-mono font-bold text-white mt-1">{couple.myScore}</p>
                      <p className="text-[10px] text-indigo-200/70 mt-0.5">Snore Score Médio</p>
                    </div>
                    <div className="bg-black/30 backdrop-blur-[2px] p-3 rounded-lg border border-white/10 text-center">
                      <p className="text-xs text-indigo-200/70 font-medium">{couple.partnerName}</p>
                      <p className="text-3xl font-mono font-bold text-white mt-1">{couple.partnerScore}</p>
                      <p className="text-[10px] text-indigo-200/70 mt-0.5">Snore Score Médio</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-amber-500/40 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
                    <Trophy className="w-4 h-4 shrink-0" /> Guardião do Silêncio (Última Noite)
                  </div>
                  <p className="text-sm font-medium text-white">{couple.guardianTitle}</p>
                  <div className="pt-2 border-t border-amber-500/30 text-xs text-indigo-200/90 flex items-center justify-between">
                    <span>Aposta Leve da Semana:</span>
                    <span className="font-medium text-amber-300">{couple.prizeSuggestion}</span>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConnectCouple} className="space-y-3">
                <p className="text-xs text-indigo-200/90">Introduza o código do seu parceiro(a) para iniciar o duelo:</p>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ex: NOCTRA-4821"
                    value={coupleCodeInput}
                    onChange={(e) => setCoupleCodeInput(e.target.value)}
                    className="bg-black/30 backdrop-blur-[2px] border-white/20 text-white font-mono uppercase"
                  />
                  <Button type="submit" className="bg-[#6366f1] hover:bg-[#5859e8] text-white">Ligar</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}