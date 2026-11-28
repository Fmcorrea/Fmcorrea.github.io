"use client";

import React, { useState, useEffect, useRef } from "react";
import { Activity, Play, Zap, Sparkles, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExerciseItem } from "@/pages/Index";
import { useToast } from "@/components/ui/use-toast";

interface ExercisesTabProps {
  exercisesList: ExerciseItem[];
  activeExercise: ExerciseItem | null;
  exerciseTimeLeft: number;
  startExercise: (ex: ExerciseItem) => void;
  stopExercise: () => void;
}

export function ExercisesTab({
  exercisesList,
}: ExercisesTabProps) {
  const { toast } = useToast();
  const [selectedExercise, setSelectedExercise] = useState<ExerciseItem | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const openInstructions = (ex: ExerciseItem) => {
    setSelectedExercise(ex);
    setIsRunning(false);
    setTimeLeft(ex.durationSec);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const startTimer = () => {
    if (!selectedExercise) return;
    setIsRunning(true);
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setIsRunning(false);
          const reward = selectedExercise.xpReward;
          setSelectedExercise(null);
          
          const savedStats = localStorage.getItem("noctra_stats");
          if (savedStats) {
            try {
              const stats = JSON.parse(savedStats);
              stats.xp += reward;
              localStorage.setItem("noctra_stats", JSON.stringify(stats));
            } catch {}
          }

          toast({
            title: "Exercício Concluído! ⚡",
            description: `Parabéns! Ganhou +${reward} XP na terapia miofuncional.`
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsRunning(false);
    setSelectedExercise(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex justify-between items-center">
        <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2.5">
          <Activity className="w-6 h-6 text-pink-400" /> Terapia Miofuncional Épica
        </h2>
        <span className="text-xs sm:text-sm text-amber-300 font-mono font-black bg-amber-500/25 px-3 py-1.5 rounded-xl border border-amber-400/50">⏱️ 60s por treino</span>
      </div>
      <p className="text-sm sm:text-base text-indigo-100 font-medium leading-relaxed">
        Fortaleça a musculatura da garganta, palato mole e língua com os mini-jogos guiados pelo Nocty!
      </p>

      {selectedExercise ? (
        <div className="bg-black/50 backdrop-blur-md border-2 border-pink-500/60 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400"></div>
          <div className="text-center space-y-2">
            <Badge variant="outline" className="border-pink-400/60 text-pink-300 bg-pink-500/25 font-black px-4 py-1.5 mb-1 text-sm sm:text-base">
              🔥 {selectedExercise.category}
            </Badge>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-wide">{selectedExercise.title}</h3>
            <p className="text-indigo-100 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed">{selectedExercise.description}</p>
          </div>
            
          <div className="w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-full bg-black/60 border-4 border-pink-400/70 flex items-center justify-center shadow-[0_0_40px_rgba(236,72,153,0.6)] transform">
            <span className="text-5xl sm:text-6xl font-mono font-black text-amber-300 drop-shadow">{timeLeft}s</span>
          </div>

          <div className="bg-black/45 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-indigo-400/50 text-left space-y-3 shadow-inner">
            <p className="text-sm sm:text-base font-black text-pink-300 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Instruções do Treinador Nocty:</p>
            <ul className="text-sm sm:text-base text-indigo-100 space-y-3 list-disc pl-5 font-medium leading-relaxed">
              {selectedExercise.instructions.map((ins, idx) => (
                <li key={idx} className="leading-relaxed">{ins}</li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3">
            {!isRunning ? (
              <Button
                onClick={startTimer}
                className="flex-1 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-black py-7 text-base sm:text-lg rounded-2xl shadow-xl shadow-pink-500/40 flex items-center justify-center gap-2.5"
              >
                <Play className="w-6 h-6 fill-current text-amber-300" /> Iniciar Cronómetro
              </Button>
            ) : (
              <Button
                onClick={stopTimer}
                variant="destructive"
                className="flex-1 font-black py-7 text-base sm:text-lg rounded-2xl"
              >
                Pausar / Voltar
              </Button>
            )}
            <Button
              onClick={stopTimer}
              variant="outline"
              className="bg-black/45 backdrop-blur-md border-white/30 text-white font-black py-7 px-6 text-base rounded-2xl hover:bg-white/10"
            >
              Fechar
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {exercisesList.map(ex => (
            <div key={ex.id} className="bg-black/50 backdrop-blur-md border-2 border-indigo-500/50 p-5 sm:p-6 rounded-3xl flex items-center justify-between hover:border-pink-400/70 transition-all shadow-xl group gap-3">
              <div className="space-y-2 pr-3 min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm px-3 py-1 rounded-xl bg-pink-500/25 text-pink-300 border border-pink-400/50 font-black tracking-wider">
                    ⚡ {ex.category}
                  </span>
                  <span className="text-xs sm:text-sm text-cyan-300 font-mono font-black">⏳ {ex.durationSec}s</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white tracking-wide group-hover:text-pink-300 transition-colors">{ex.title}</h3>
                <p className="text-sm sm:text-base text-indigo-100 font-medium line-clamp-2 leading-relaxed">{ex.description}</p>
              </div>
              <Button
                onClick={() => openInstructions(ex)}
                size="sm"
                className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white font-black shrink-0 shadow-xl shadow-pink-500/40 px-5 py-6 rounded-2xl border border-pink-300/60 flex items-center gap-2 text-sm sm:text-base"
              >
                <Play className="w-5 h-5 fill-current text-amber-300" /> <span className="text-amber-300 font-mono font-black">+{ex.xpReward} XP</span>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}