"use client";

import React, { useState } from "react";
import { Trophy, Sparkles, Award, Users, Zap, ShieldAlert, Star } from "lucide-react";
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
    <div className="space-y-4 pb-6 overflow-hidden">
      <div className="grid grid-cols-2 bg-black/40 backdrop-blur-[2px] p-1.5 rounded-2xl border-2 border-indigo-400/40">
        <button
          onClick={() => setCoupleTab("individual")}
          className={`py-2.5 text-xs font-black tracking-wider rounded-xl transition-all ${
            coupleTab === "individual"
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 border border-pink-300'
              : 'text-indigo-200 hover:text-white'
          }`}
        >
          🏆 Solo & Missões
        </button>
        <button
          onClick={() => setCoupleTab("couple")}
          className={`py-2.5 text-xs font-black tracking-wider rounded-xl transition-all ${
            coupleTab === "couple"
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 border border-pink-300'
              : 'text-indigo-200 hover:text-white'
          }`}
        >
          💑 Duelo de Casal
        </button>
      </div>

      {coupleTab === "individual" ? (
        <div className="space-y-4">
          <div className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-5 rounded-3xl relative overflow-hidden space-y-3 shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-15 pointer-events-none transform rotate-12">
              <Trophy className="w-28 h-28 text-amber-400 animate-pulse" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-extrabold text-pink-300 uppercase tracking-widest flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-pink-300" /> Nível do Guardião</p>
                <h2 className="text-2xl font-black text-white mt-1 tracking-wide">{stats.level}</h2>
              </div>
              <Badge variant="outline" className="border-amber-400/60 text-amber-300 bg-amber-500/20 font-black px-3 py-1 text-xs shadow">
                ⭐ Nível {stats.levelNumber}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-indigo-200">Experiência de Sono</span>
                <span className="font-mono text-amber-300">{stats.xp} / 2000 XP</span>
              </div>
              <Progress value={(stats.xp % 1000) / 10} className="h-3 bg-black/50 border border-white/10" />
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-5 rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400 animate-spin" />
              <h2 className="text-base font-black text-white tracking-wide">Missões Mágicas Semanais</h2>
            </div>
            <div className="space-y-3">
              {missions.map(m => (
                <div key={m.id} className="bg-black/30 backdrop-blur-[2px] p-4 rounded-2xl border border-indigo-400/30 space-y-2.5 shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-black text-white">{m.title}</p>
                      <p className="text-xs text-indigo-200/90 mt-0.5 font-medium">{m.description}</p>
                    </div>
                    <span className="text-xs font-black font-mono text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-400/50 shadow flex items-center gap-1 shrink-0 ml-2">
                      <Zap className="w-3.5 h-3.5 fill-amber-300" /> +{m.rewardXp} XP
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold text-indigo-200">
                      <span>Progresso da Missão</span>
                      <span className="font-mono text-cyan-300">{m.progress} / {m.target}</span>
                    </div>
                    <Progress value={(m.progress / m.target) * 100} className="h-2 bg-black/50 border border-white/10" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-4 sm:p-5 rounded-3xl space-y-3 shadow-xl overflow-hidden">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400 shrink-0" />
              <h2 className="text-base font-black text-white tracking-wide truncate">Galeria de Troféus & Emblemas</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map(b => (
                <div
                  key={b.id}
                  className={`p-3 rounded-2xl border-2 flex items-center space-x-3 transition-all min-w-0 ${
                    b.unlocked
                      ? 'bg-black/35 backdrop-blur-[2px] border-amber-400/50 text-white shadow-lg shadow-amber-500/20'
                      : 'bg-black/20 backdrop-blur-[2px] border-white/10 opacity-50 text-zinc-400'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl p-2 rounded-xl bg-black/40 border border-white/20 shrink-0 flex items-center justify-center w-12 h-12">
                    {b.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-black truncate">{b.title}</p>
                    <p className="text-[10px] text-indigo-200/80 line-clamp-2 mt-0.5 font-medium leading-tight">{b.description}</p>
                    {b.unlockedDate && (
                      <span className="inline-block text-[9px] font-bold text-emerald-400 mt-1 truncate">✨ Conquistado</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-5 rounded-3xl space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-400" />
              <h2 className="text-base font-black text-white tracking-wide">Duelo do Casal Silencioso 💑</h2>
            </div>
            <p className="text-xs text-indigo-200/90 font-medium">
              Conecte-se com o seu parceiro(a), comparem os Snore Scores e ganhem bónus épicos de descanso!
            </p>
              
            {couple.active ? (
              <div className="space-y-4">
                <div className="bg-black/30 backdrop-blur-[2px] p-4 rounded-2xl border border-indigo-400/30 space-y-3">
                  <div className="flex justify-between items-center text-xs text-indigo-200">
                    <span className="font-bold">🔑 Código de Vínculo</span>
                    <span className="font-mono text-cyan-300 font-black bg-black/50 px-3 py-1 rounded-lg border border-cyan-400/40">{couple.code}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-black/40 backdrop-blur-[2px] p-3.5 rounded-2xl border-2 border-pink-500/50 text-center shadow-lg">
                      <p className="text-xs font-black text-pink-300">🛡️ Tu</p>
                      <p className="text-3xl font-mono font-black text-white mt-1">{couple.myScore}</p>
                      <p className="text-[10px] font-bold text-indigo-200/80 mt-0.5">Score Médio</p>
                    </div>
                    <div className="bg-black/35 backdrop-blur-[2px] p-3.5 rounded-2xl border border-indigo-400/40 text-center">
                      <p className="text-xs font-black text-cyan-300 truncate">👑 {couple.partnerName}</p>
                      <p className="text-3xl font-mono font-black text-white mt-1">{couple.partnerScore}</p>
                      <p className="text-[10px] font-bold text-indigo-200/80 mt-0.5">Score Médio</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-500/25 via-purple-500/25 to-pink-500/25 border-2 border-amber-400/60 rounded-2xl p-4 space-y-2 shadow-xl">
                  <div className="flex items-center gap-2 text-amber-300 font-black text-xs">
                    <Trophy className="w-4 h-4 shrink-0 text-amber-400" /> 🏆 Guardião do Silêncio (Última Noite)
                  </div>
                  <p className="text-sm font-black text-white">{couple.guardianTitle}</p>
                  <div className="pt-2 border-t border-amber-400/30 text-xs text-indigo-200 flex items-center justify-between font-bold gap-2">
                    <span>🎁 Recompensa:</span>
                    <span className="font-black text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40 text-right truncate">{couple.prizeSuggestion}</span>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConnectCouple} className="space-y-3">
                <p className="text-xs text-indigo-200 font-bold">Insira o código do seu parceiro(a) para entrar na arena conjunta:</p>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ex: NOCTRA-4821"
                    value={coupleCodeInput}
                    onChange={(e) => setCoupleCodeInput(e.target.value)}
                    className="bg-black/30 backdrop-blur-[2px] border-white/25 text-white font-mono font-bold uppercase rounded-xl"
                  />
                  <Button type="submit" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-black px-6 rounded-xl shadow-lg">Ligar</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}