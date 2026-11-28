"use client";

import React from "react";
import { Activity, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExerciseItem } from "@/pages/Index";

interface ExercisesTabProps {
  exercisesList: ExerciseItem[];
  activeExercise: ExerciseItem | null;
  exerciseTimeLeft: number;
  startExercise: (ex: ExerciseItem) => void;
  stopExercise: () => void;
}

export function ExercisesTab({
  exercisesList,
  activeExercise,
  exerciseTimeLeft,
  startExercise,
  stopExercise,
}: ExercisesTabProps) {
  return (
    <div className="space-y-4 pb-6">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400" /> Terapia Miofuncional
        </h2>
        <span className="text-xs text-indigo-300 font-mono">60s por exercício</span>
      </div>
      <p className="text-xs text-indigo-200/80">
        Exercícios guiados pelo Nocty para tonificar a musculatura da garganta, palato mole e língua.
      </p>

      {activeExercise ? (
        <div className="bg-black/40 backdrop-blur-[2px] border border-indigo-500/50 p-5 rounded-2xl shadow-2xl relative overflow-hidden space-y-5">
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#6366f1] animate-pulse"></div>
          <div className="text-center space-y-1">
            <Badge variant="outline" className="border-indigo-400/50 text-indigo-300 bg-indigo-500/20 mb-1">
              {activeExercise.category}
            </Badge>
            <h3 className="text-xl font-bold text-white">{activeExercise.title}</h3>
            <p className="text-indigo-200/70 text-xs">{activeExercise.description}</p>
          </div>
            
          <div className="w-32 h-32 mx-auto rounded-full bg-black/40 border-4 border-indigo-400/40 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
            <span className="text-4xl font-mono font-bold text-white">{exerciseTimeLeft}s</span>
          </div>

          <div className="bg-black/35 backdrop-blur-[2px] p-4 rounded-xl border border-white/10 text-left space-y-2">
            <p className="text-xs font-semibold text-indigo-300">Instruções do Nocty:</p>
            <ul className="text-xs text-indigo-200/90 space-y-1.5 list-disc pl-4">
              {activeExercise.instructions.map((ins, idx) => (
                <li key={idx}>{ins}</li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={stopExercise}
              variant="outline"
              className="w-full bg-black/30 backdrop-blur-[2px] border-white/20 text-indigo-200 hover:text-white"
            >
              Terminar
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {exercisesList.map(ex => (
            <div key={ex.id} className="bg-black/40 backdrop-blur-[2px] border border-white/15 p-4 rounded-2xl flex items-center justify-between hover:border-indigo-400/50 transition-all">
              <div className="space-y-1 pr-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 font-medium">
                    {ex.category}
                  </span>
                  <span className="text-[10px] text-zinc-300 font-mono">⏱️ {ex.durationSec}s</span>
                </div>
                <h3 className="text-sm font-bold text-white">{ex.title}</h3>
                <p className="text-xs text-indigo-200/70 line-clamp-1">{ex.description}</p>
              </div>
              <Button
                onClick={() => startExercise(ex)}
                size="sm"
                className="bg-[#6366f1] hover:bg-[#5859e8] text-white shrink-0 shadow-md shadow-[#6366f1]/40"
              >
                <Play className="w-3.5 h-3.5 fill-current mr-1" /> +{ex.xpReward} XP
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}