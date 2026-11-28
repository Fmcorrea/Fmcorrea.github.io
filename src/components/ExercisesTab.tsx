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
          
          // Dispatch custom or state update for XP (triggered via localStorage or parent)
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
    <div className="space-y-4 pb-6">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-black text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-pink-400" /> Terapia Miofuncional Épica
        </h2>
        <span className="text-xs text-amber-300 font-mono font-black bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-400/40">⏱️ 60s por treino</span>
      </div>
      <p className="text-xs text-indigo-200/90 font-medium">
        Fortaleça a musculatura da garganta, palato mole e língua com os mini-jogos guiados pelo Nocty!
      </p>

      {selectedExercise ? (
        <div className="bg-black/40 backdrop-blur-[2px] border-2 border-pink-500/60 p-5 rounded-3xl shadow-2xl relative overflow-hidden space-y-5">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400"></div>
          <div className="text-center space-y-1.5">
            <Badge variant="outline" className="border-pink-400/60 text-pink-300 bg-pink-500/20 font-black px-3 py-1 mb-1 text-xs">
              🔥 {selectedExercise.category}
            </Badge>
            <h3 className="text-2xl font-black text-white tracking-wide">{selectedExercise.title}</h3>
            <p className="text-indigo-200 text-xs font-medium max-w-xs mx-auto">{selectedExercise.description}</p>
          </div>
            
          <div className="w-36 h-36 mx-auto rounded-full bg-black/50 border-4 border-pink-400/60 flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.5)] transform">
            <span className="text-4xl font-mono font-black text-amber-300 drop-shadow">{timeLeft}s</span>
          </div>

          <div className="bg-black/35 backdrop-blur-[2px] p-4 rounded-2xl border border-indigo-400/40 text-left space-y-2 shadow-inner">
            <p className="text-xs font-black text-pink-300 flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Instruções do Treinador Nocty:</p>
            <ul className="text-xs text-indigo-200 space-y-2 list-disc pl-4 font-medium">
              {selectedExercise.instructions.map((ins, idx) => (
                <li key={idx} className="leading-relaxed">{ins}</li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2">
            {!isRunning ? (
              <Button
                onClick={startTimer}
                className="flex-1 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-black py-6 rounded-2xl shadow-lg shadow-pink-500/40 flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 fill-current text-amber-300" /> Iniciar Cronómetro
              </Button>
            ) : (
              <Button
                onClick={stopTimer}
                variant="destructive"
                className="flex-1 font-black py-6 rounded-2xl"
              >
                Pausar / Voltar
              </Button>
            )}
            <Button
              onClick={stopTimer}
              variant="outline"
              className="bg-black/40 backdrop-blur-[2px] border-white/25 text-white font-black py-6 px-4 rounded-2xl hover:bg-white/10"
            >
              Fechar
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {exercisesList.map(ex => (
            <div key={ex.id} className="bg-black/40 backdrop-blur-[2px] border-2 border-indigo-500/40 p-4 rounded-3xl flex items-center justify-between hover:border-pink-400/60 transition-all shadow-xl group">
              <div className="space-y-1.5 pr-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2.5 py-0.5 rounded-lg bg-pink-500/20 text-pink-300 border border-pink-400/40 font-black tracking-wider">
                    ⚡ {ex.category}
                  </span>
                  <span className="text-[11px] text-cyan-300 font-mono font-bold">⏳ {ex.durationSec}s</span>
                </div>
                <h3 className="text-sm font-black text-white tracking-wide group-hover:text-pink-300 transition-colors">{ex.title}</h3>
                <p className="text-xs text-indigo-200/90 font-medium line-clamp-1">{ex.description}</p>
              </div>
              <Button
                onClick={() => openInstructions(ex)}
                size="sm"
                className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-400 hover:to-indigo-500 text-white font-black shrink-0 shadow-lg shadow-pink-500/40 px-4 py-5 rounded-2xl border border-pink-300/50 flex items-center gap-1.5"
              >
                <Play className="w-4 h-4 fill-current text-amber-300" /> <span className="text-amber-300 font-mono font-black">+{ex.xpReward} XP</span>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}