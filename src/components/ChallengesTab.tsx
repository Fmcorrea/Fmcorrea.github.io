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
    <div className="space-y-6 pb-8 overflow-hidden">
      <div className="grid grid-cols-2 bg-black/50 backdrop-blur-md p-2 rounded-2xl border-2 border-indigo-400/50">
        <button
          onClick={() => setCoupleTab("individual")}
          className={`py-3 text-sm sm:text-base font-black tracking-wider rounded-xl transition-all ${
            coupleTab === "individual"
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 border border-pink-300'
              : 'text-indigo-200 hover:text-white'
          }`}
        >
          🏆 Solo & Missões
        </button>
        <button
          onClick={() => setCoupleTab("couple")}
          className={`py-3 text-sm sm:text-base font-black tracking-wider rounded-xl transition-all ${
            coupleTab === "couple"
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 border border-pink-300'
              : 'text-indigo-200 hover:text-white'
          }`}
        >
          💑 Duelo de Casal
        </button>
      </div>

      {coupleTab === "individual" ? (
        <div className="space-y-6">
          <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl relative overflow-hidden space-y-4 shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-15 pointer-events-none transform rotate-12">
              <Trophy className="w-32 h-32 text-amber-400 animate-pulse" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-extrabold text-pink-300 uppercase tracking-widest flex items-center gap-1.5"><Star className="w-4 h-4 fill-pink-300" /> Nível do Guardião</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white mt-1.5 tracking-wide">{stats.level}</h2>
              </div>
              <Badge variant="outline" className="border-amber-400/60 text-amber-300 bg-amber-500/25 font-black px-4 py-1.5 text-sm shadow">
                ⭐ Nível {stats.levelNumber}
              </Badge>
            </div>
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm sm:text-base font-black">
                <span className="text-indigo-100">Experiência de Sono</span>
                <span className="font-mono text-amber-300">{stats.xp} / 2000 XP</span>
              </div>
              <Progress value={(stats.xp % 1000) / 10} className="h-4 bg-black/60 border border-white/20" />
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-pink-400 animate-spin" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide">Missões Mágicas Semanais</h2>
            </div>
            <div className="space-y-4">
              {missions.map(m => (
                <div key={m.id} className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-indigo-400/40 space-y-3 shadow-lg">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="text-base sm:text-lg font-black text-white">{m.title}</p>
                      <p className="text-sm sm:text-base text-indigo-100 mt-1 font-medium leading-relaxed">{m.description}</p>
                    </div>
                    <span className="text-xs sm:text-sm font-black font-mono text-amber-300 bg-amber-500/25 px-3 py-1.5 rounded-xl border border-amber-400/50 shadow flex items-center gap-1.5 shrink-0">
                      <Zap className="w-4 h-4 fill-amber-300" /> +{m.rewardXp} XP
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm font-bold text-indigo-200">
                      <span>Progresso da Missão</span>
                      <span className="font-mono text-cyan-300 font-black">{m.progress} / {m.target}</span>
                    </div>
                    <Progress value={(m.progress / m.target) * 100} className="h-3 bg-black/60 border border-white/20" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2.5">
              <Award className="w-6 h-6 text-emerald-400 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide truncate">Galeria de Troféus & Emblemas</h2>
            </div>
            <div className="grid grid-cols-1 gap-3.5">
              {badges.map(b => (
                <div
                  key={b.id}
                  className={`p-4 sm:p-5 rounded-2xl border-2 flex items-center space-x-4 transition-all ${
                    b.unlocked
                      ? 'bg-black/45 backdrop-blur-md border-amber-400/60 text-white shadow-xl shadow-amber-500/20'
                      : 'bg-black/30 backdrop-blur-md border-white/15 opacity-60 text-zinc-400'
                  }`}
                >
                  <div className="text-3xl sm:text-4xl p-3 rounded-2xl bg-black/50 border border-white/25 shrink-0 flex items-center justify-center w-14 h-14">
                    {b.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-base sm:text-lg font-black truncate">{b.title}</p>
                    <p className="text-xs sm:text-sm text-indigo-100 mt-1 font-medium leading-relaxed">{b.description}</p>
                    {b.unlockedDate && (
                      <span className="inline-block text-xs font-bold text-emerald-400 mt-1.5 truncate">✨ Conquistado</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-6 sm:p-8 rounded-3xl space-y-5 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <Users className="w-6 h-6 text-pink-400" />
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide">Duelo do Casal Silencioso 💑</h2>
            </div>
            <p className="text-sm sm:text-base text-indigo-100 font-medium leading-relaxed">
              Conecte-se com o seu parceiro(a), comparem os Snore Scores e ganhem bónus épicos de descanso!
            </p>
              
            {couple.active ? (
              <div className="space-y-5">
                <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-indigo-400/40 space-y-4">
                  <div className="flex justify-between items-center text-sm sm:text-base text-indigo-100">
                    <span className="font-bold">🔑 Código de Vínculo</span>
                    <span className="font-mono text-cyan-300 font-black text-base bg-black/60 px-4 py-1.5 rounded-xl border border-cyan-400/50">{couple.code}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-black/50 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-pink-500/60 text-center shadow-xl">
                      <p className="text-sm sm:text-base font-black text-pink-300">🛡️ Tu</p>
                      <p className="text-4xl sm:text-5xl font-mono font-black text-white mt-1.5">{couple.myScore}</p>
                      <p className="text-xs sm:text-sm font-bold text-indigo-200/90 mt-1">Score Médio</p>
                    </div>
                    <div className="bg-black/45 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-indigo-400/50 text-center">
                      <p className="text-sm sm:text-base font-black text-cyan-300 truncate">👑 {couple.partnerName}</p>
                      <p className="text-4xl sm:text-5xl font-mono font-black text-white mt-1.5">{couple.partnerScore}</p>
                      <p className="text-xs sm:text-sm font-bold text-indigo-200/90 mt-1">Score Médio</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-500/30 via-purple-500/30 to-pink-500/30 border-2 border-amber-400/70 rounded-2xl p-5 space-y-3 shadow-2xl">
                  <div className="flex items-center gap-2 text-amber-300 font-black text-sm sm:text-base">
                    <Trophy className="w-5 h-5 shrink-0 text-amber-400" /> 🏆 Guardião do Silêncio (Última Noite)
                  </div>
                  <p className="text-lg sm:text-xl font-black text-white">{couple.guardianTitle}</p>
                  <div className="pt-3 border-t border-amber-400/40 text-sm sm:text-base text-indigo-100 flex items-center justify-between font-bold gap-3">
                    <span>🎁 Recompensa:</span>
                    <span className="font-black text-amber-300 bg-amber-500/25 px-3 py-1 rounded-lg border border-amber-400/50 text-right truncate">{couple.prizeSuggestion}</span>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConnectCouple} className="space-y-4">
                <p className="text-sm sm:text-base text-indigo-100 font-bold">Insira o código do seu parceiro(a) para entrar na arena conjunta:</p>
                <div className="flex gap-3">
                  <Input
                    placeholder="Ex: NOCTRA-4821"
                    value={coupleCodeInput}
                    onChange={(e) => setCoupleCodeInput(e.target.value)}
                    className="bg-black/45 backdrop-blur-md border-white/30 text-white font-mono font-black text-base uppercase rounded-2xl py-6"
                  />
                  <Button type="submit" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-black px-8 text-base rounded-2xl shadow-lg">Ligar</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}