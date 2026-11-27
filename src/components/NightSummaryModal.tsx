"use client";

import React from "react";
import { CheckCircle2, Copy } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { NightRecord } from "@/pages/Index";

interface NightSummaryModalProps {
  showSummaryModal: boolean;
  setShowSummaryModal: (val: boolean) => void;
  lastNightSummary: NightRecord | null;
  onCopySummary: () => void;
}

export function NightSummaryModal({
  showSummaryModal,
  setShowSummaryModal,
  lastNightSummary,
  onCopySummary,
}: NightSummaryModalProps) {
  return (
    <Dialog open={showSummaryModal} onOpenChange={setShowSummaryModal}>
      <DialogContent className="bg-black/90 backdrop-blur-2xl border-white/20 text-white max-w-sm rounded-2xl shadow-2xl">
        <DialogHeader className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-emerald-500/40">
            <CheckCircle2 className="w-6 h-6 text-white" />
          </div>
          <DialogTitle className="text-xl font-bold">Noctra Night Card</DialogTitle>
          <DialogDescription className="text-indigo-200/80 text-xs">
            Resumo oficial da sua sessão bioacústica
          </DialogDescription>
        </DialogHeader>

        {lastNightSummary && (
          <div className="space-y-4 py-2">
            <div className="bg-black/70 p-4 rounded-xl border border-white/15 text-center space-y-1">
              <p className="text-xs text-indigo-200/80">Snore Score Geral</p>
              <p className="text-4xl font-mono font-bold text-emerald-400">{lastNightSummary.snoreScore} <span className="text-xs text-zinc-400">/ 100</span></p>
              <p className="text-[11px] text-indigo-200/90 pt-1">
                {lastNightSummary.snoreScore >= 80 ? "✨ Noite excelente e tranquila!" : "💤 Bom descanso, continue os exercícios miofuncionais."}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-black/60 p-2.5 rounded-lg border border-white/15">
                <p className="text-[10px] text-indigo-200/80">Duração</p>
                <p className="text-xs font-bold font-mono text-white mt-0.5">
                  {Math.floor(lastNightSummary.durationMinutes / 60)}h {lastNightSummary.durationMinutes % 60}m
                </p>
              </div>
              <div className="bg-black/60 p-2.5 rounded-lg border border-white/15">
                <p className="text-[10px] text-indigo-200/80">Alertas</p>
                <p className="text-xs font-bold font-mono text-white mt-0.5">{lastNightSummary.snoreCount}</p>
              </div>
              <div className="bg-black/60 p-2.5 rounded-lg border border-white/15">
                <p className="text-[10px] text-indigo-200/80">XP Ganho</p>
                <p className="text-xs font-bold font-mono text-indigo-300 mt-0.5">+{lastNightSummary.xpEarned}</p>
              </div>
            </div>
          </div>
        )}

        <DialogFooter className="flex gap-2 sm:justify-between">
          <Button 
            variant="outline" 
            className="flex-1 bg-black/70 border-white/20 text-indigo-200 hover:text-white"
            onClick={onCopySummary}
          >
            <Copy className="w-4 h-4 mr-2" /> Copiar Resumo
          </Button>
          <Button 
            className="flex-1 bg-[#6366f1] hover:bg-[#5859e8] text-white shadow-lg shadow-[#6366f1]/40"
            onClick={() => setShowSummaryModal(false)}
          >
            Concluir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}