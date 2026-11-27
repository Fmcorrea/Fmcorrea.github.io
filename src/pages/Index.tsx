import React, { useState, useEffect, useRef } from "react";
import { 
  Moon, Mic, MicOff, Flame, Award, Trophy, Users, History as HistoryIcon, 
  Activity, Play, Square, Settings, ShieldCheck, Heart, Sparkles, 
  ChevronRight, Share2, Copy, Check, AlertTriangle, Info, Volume2, 
  Smile, RefreshCw, Plus, ArrowUpRight, FlameKindling, Zap, Lock, Unlock,
  HelpCircle, EyeOff, Radio, Smartphone, Clock, CheckCircle2, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// --- TYPES & INTERFACES ---
export interface NightRecord {
  id: string;
  date: string;
  durationMinutes: number;
  snoreScore: number;
  snoreCount: number;
  avgVolumeDb: number;
  xpEarned: number;
  factors: string[];
}

export interface UserStats {
  streak: number;
  xp: number;
  level: string;
  levelNumber: number;
  lastActiveDate: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  rewardXp: number;
  target: number;
  progress: number;
  completed: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface CoupleDuel {
  code: string;
  partnerName: string;
  myScore: number;
  partnerScore: number;
  active: boolean;
  guardianTitle: string;
  prizeSuggestion: string;
}

export interface ExerciseItem {
  id: string;
  title: string;
  category: string;
  durationSec: number;
  description: string;
  instructions: string[];
  xpReward: number;
}

const INITIAL_MISSIONS: Mission[] = [
  { id: "m1", title: "Completar 3 sessões de exercícios", description: "Fortaleça os músculos da garganta e palato mole.", rewardXp: 150, target: 3, progress: 1, completed: false },
  { id: "m2", title: "Dormir com Snore Score > 75", description: "Mantenha a noite silenciosa e tranquila.", rewardXp: 200, target: 3, progress: 2, completed: false },
  { id: "m3", title: "Registar fatores noturnos", description: "Anote hábitos antes de dormir por 5 noites.", rewardXp: 100, target: 5, progress: 3, completed: false },
];

const INITIAL_BADGES: BadgeItem[] = [
  { id: "b1", title: "Primeira Noite", description: "Completou a primeira monitorização no Noctra.", icon: "🌙", unlocked: true, unlockedDate: "Ontem" },
  { id: "b2", title: "Guardião do Silêncio", description: "Alcançou um Snore Score de 90+ numa noite.", icon: "🛡️", unlocked: true, unlockedDate: "Há 2 dias" },
  { id: "b3", title: "Fogo Sagrado", description: "Manteve um streak de 7 noites seguidas.", icon: "🔥", unlocked: false },
  { id: "b4", title: "Miofuncional Pro", description: "Completou 15 exercícios de garganta.", icon: "⚡", unlocked: false },
];

const EXERCISES_LIST: ExerciseItem[] = [
  {
    id: "ex1",
    title: "Deslizamento da Língua",
    category: "Língua",
    durationSec: 60,
    description: "Pressione a ponta da língua contra o céu da boca e deslize-a para trás.",
    instructions: [
      "Coloque a ponta da língua contra o palato (céu da boca), logo atrás dos dentes incisivos superiores.",
      "Deslize a língua para trás ao longo do palato o máximo que conseguir.",
      "Repita este movimento de forma suave e contínua durante todo o tempo.",
      "Ajuda a tonificar os músculos da língua, prevenindo que recaia sobre as vias aéreas."
    ],
    xpReward: 50
  },
  {
    id: "ex2",
    title: "Elevação do Palato (Vogal 'A')",
    category: "Palato Mole",
    durationSec: 60,
    description: "Emita o som prolongado da vogal 'A' elevando o véu palatino.",
    instructions: [
      "Abra a boca confortavelmente e diga 'Aaaaa' de forma sustentada.",
      "Concentre-se em levantar a parte de trás do céu da boca (úvula/palato mole).",
      "Faça pequenas pausas para respirar e repita.",
      "Fortalece o palato mole, reduzindo a vibração causadora do ressonar."
    ],
    xpReward: 50
  },
  {
    id: "ex3",
    title: "Pressão Mandibular com Lábios",
    category: "Lábios",
    durationSec: 60,
    description: "Feche os lábios firmemente e pressione com resistência.",
    instructions: [
      "Pressione os lábios um contra o outro firmemente como se estivesse a segurar um papel.",
      "Mantenha a pressão por 5 segundos, relaxe por 2 segundos.",
      "Repita ciclicamente até o temporizador terminar.",
      "Melhora o tônus labial e incentiva a respiração nasal durante o sono."
    ],
    xpReward: 40
  },
  {
    id: "ex4",
    title: "Mastigação Exagerada",
    category: "Mandíbula",
    durationSec: 60,
    description: "Movimentos simulados de mastigação ampla para exercitar a faringe.",
    instructions: [
      "Simule que está a mastigar um bocado grande de comida de boca aberta, com movimentos amplos da mandíbula.",
      "Acompanhe com o som suave 'Ñham-ñham'.",
      "Relaxa e fortalece os músculos adjacentes à garganta.",
      "Excelente para aliviar a tensão mandibular noturna."
    ],
    xpReward: 60
  }
];

const INITIAL_HISTORY: NightRecord[] = [
  { id: "h1", date: "Ontem", durationMinutes: 440, snoreScore: 88, snoreCount: 4, avgVolumeDb: 38, xpEarned: 180, factors: ["Jantar tardio"] },
  { id: "h2", date: "Há 2 dias", durationMinutes: 420, snoreScore: 74, snoreCount: 14, avgVolumeDb: 46, xpEarned: 140, factors: ["Álcool", "Dormir de costas"] },
  { id: "h3", date: "Há 3 dias", durationMinutes: 460, snoreScore: 92, snoreCount: 2, avgVolumeDb: 35, xpEarned: 210, factors: [] },
  { id: "h4", date: "Há 4 dias", durationMinutes: 390, snoreScore: 68, snoreCount: 22, avgVolumeDb: 51, xpEarned: 110, factors: ["Congestão nasal", "Jantar tardio"] },
  { id: "h5", date: "Há 5 dias", durationMinutes: 450, snoreScore: 82, snoreCount: 8, avgVolumeDb: 41, xpEarned: 160, factors: [] },
];

export default function Index() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("monitor");

  // User Stats & Persistence
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("noctra_stats");
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return { streak: 5, xp: 1250, level: "Sound Tamer", levelNumber: 3, lastActiveDate: new Date().toISOString() };
  });

  useEffect(() => {
    localStorage.setItem("noctra_stats", JSON.stringify(stats));
  }, [stats]);

  // History & Persistence
  const [history, setHistory] = useState<NightRecord[]>(() => {
    const saved = localStorage.getItem("noctra_history");
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return INITIAL_HISTORY;
  });

  useEffect(() => {
    localStorage.setItem("noctra_history", JSON.stringify(history));
  }, [history]);

  // Missions & Badges
  const [missions, setMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem("noctra_missions");
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return INITIAL_MISSIONS;
  });

  useEffect(() => {
    localStorage.setItem("noctra_missions", JSON.stringify(missions));
  }, [missions]);

  const [badges, setBadges] = useState<BadgeItem[]>(() => {
    const saved = localStorage.getItem("noctra_badges");
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return INITIAL_BADGES;
  });

  useEffect(() => {
    localStorage.setItem("noctra_badges", JSON.stringify(badges));
  }, [badges]);

  // --- MONITOR STATE ---
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [sensitivityDb, setSensitivityDb] = useState<number>(55); // dB threshold
  const [minDurationSec, setMinDurationSec] = useState<number>(3); // 3 seconds continuous
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [currentDb, setCurrentDb] = useState<number>(32);
  const [snoreEventsCount, setSnoreEventsCount] = useState<number>(0);
  const [isDimmed, setIsDimmed] = useState<boolean>(false);
  const [nightFactors, setNightFactors] = useState<string[]>([]);
  const [lastNightSummary, setLastNightSummary] = useState<NightRecord | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // Audio refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const consecutiveSnoreTimeRef = useRef<number>(0);
  const lastAlertTimeRef = useRef<number>(0);

  // Wake Lock Ref
  const wakeLockRef = useRef<any>(null);

  useEffect(() => {
    // Request Wake Lock if supported
    async function requestWakeLock() {
      if (isMonitoring && 'wakeLock' in navigator) {
        try {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
        } catch (err) {
          console.log('Wake Lock error:', err);
        }
      }
    }
    if (isMonitoring) {
      requestWakeLock();
    } else {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    }
    return () => {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
      }
    };
  }, [isMonitoring]);

  // Play gentle soft audio feedback via Web Audio API (anti-snore nudge simulation)
  const playGentleNudge = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(120, ctx.currentTime); // Low frequency gentle hum
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch {
      // Audio playback blocked or not supported
    }
  };

  // Start Session
  const startMonitoringSession = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      mediaStreamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      setIsMonitoring(true);
      setSessionSeconds(0);
      setSnoreEventsCount(0);
      consecutiveSnoreTimeRef.current = 0;

      // Timer
      sessionTimerRef.current = setInterval(() => {
        setSessionSeconds(s => s + 1);
      }, 1000);

      // Audio analysis loop
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const analyzeAudio = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // Focus on 80Hz - 500Hz (snoring frequencies)
        let sum = 0;
        const startBin = 1;
        const endBin = Math.min(6, bufferLength);
        for (let i = startBin; i <= endBin; i++) {
          sum += dataArray[i];
        }
        const avg = sum / (endBin - startBin + 1);
        
        // Convert to simulated dB scale (approx 20 to 90 dB)
        const estimatedDb = Math.min(90, Math.max(25, Math.round(avg * 0.5 + 25)));
        setCurrentDb(estimatedDb);

        // Check against threshold
        if (estimatedDb >= sensitivityDb) {
          consecutiveSnoreTimeRef.current += 0.25; // checked approx 4 times/sec via rAF
          if (consecutiveSnoreTimeRef.current >= minDurationSec) {
            const now = Date.now();
            if (now - lastAlertTimeRef.current > 20000) { // 20s cooldown
              lastAlertTimeRef.current = now;
              setSnoreEventsCount(c => c + 1);
              playGentleNudge();
            }
            consecutiveSnoreTimeRef.current = 0; // reset
          }
        } else {
          consecutiveSnoreTimeRef.current = Math.max(0, consecutiveSnoreTimeRef.current - 0.1);
        }

        animFrameRef.current = requestAnimationFrame(analyzeAudio);
      };

      analyzeAudio();

      toast({
        title: "Sessão Noctra iniciada",
        description: "Microfone a monitorizar frequências de ressonar em segundo plano.",
      });

    } catch (err) {
      console.error("Mic access denied or error:", err);
      // Fallback simulation mode if mic is not available
      setIsMonitoring(true);
      setSessionSeconds(0);
      setSnoreEventsCount(0);
      
      sessionTimerRef.current = setInterval(() => {
        setSessionSeconds(s => s + 1);
        setCurrentDb(Math.floor(Math.random() * 25) + 30);
      }, 1000);

      toast({
        title: "Modo Simulação Ativo",
        description: "Não foi possível aceder ao microfone. A simulação bioacústica está ativa.",
      });
    }
  };

  // Stop Session
  const stopMonitoringSession = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }

    setIsMonitoring(false);
    setIsDimmed(false);

    // Calculate Snore Score (0-100) based on duration & snore events
    const durationMin = Math.max(1, Math.round(sessionSeconds / 60));
    const eventsPerHour = (snoreEventsCount / (durationMin / 60));
    let score = Math.max(10, Math.min(100, Math.round(100 - eventsPerHour * 4)));
    if (durationMin < 1) score = 85;

    const xpGained = Math.round(durationMin * 2 + (score > 80 ? 100 : 50));

    const newRecord: NightRecord = {
      id: "night_" + Date.now(),
      date: "Hoje",
      durationMinutes: durationMin,
      snoreScore: score,
      snoreCount: snoreEventsCount,
      avgVolumeDb: Math.round(35 + (snoreEventsCount * 1.5)),
      xpEarned: xpGained,
      factors: nightFactors
    };

    setLastNightSummary(newRecord);
    setShowSummaryModal(true);

    // Update User Stats
    setStats(prev => {
      const newXp = prev.xp + xpGained;
      let newLevelNum = prev.levelNumber;
      let newLevelTitle = prev.level;
      if (newXp >= 3000) { newLevelNum = 5; newLevelTitle = "Quiet Master"; }
      else if (newXp >= 2000) { newLevelNum = 4; newLevelTitle = "Sound Tamer"; }
      else if (newXp >= 1000) { newLevelNum = 3; newLevelTitle = "Night Scout"; }

      return {
        ...prev,
        xp: newXp,
        streak: prev.streak + 1,
        level: newLevelTitle,
        levelNumber: newLevelNum,
        lastActiveDate: new Date().toISOString()
      };
    });

    setHistory(prev => [newRecord, ...prev]);

    toast({
      title: "Sessão concluída com sucesso! 🌙",
      description: `Ganhou +${xpGained} XP. Snore Score: ${score}/100`,
    });
  };

  // --- COUPLE DUEL STATE ---
  const [coupleTab, setCoupleTab] = useState<"individual" | "couple">("individual");
  const [coupleCodeInput, setCoupleCodeInput] = useState("");
  const [couple, setCouple] = useState<CoupleDuel>(() => {
    const saved = localStorage.getItem("noctra_couple");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return {
      code: "NOCTRA-4821",
      partnerName: "Margarida",
      myScore: 84,
      partnerScore: 79,
      active: true,
      guardianTitle: "Tu (Menos ressonar na última noite!)",
      prizeSuggestion: "O vencedor escolhe o filme de sexta-feira 🍿"
    };
  });

  useEffect(() => {
    localStorage.setItem("noctra_couple", JSON.stringify(couple));
  }, [couple]);

  const handleConnectCouple = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coupleCodeInput.trim()) return;
    setCouple(prev => ({
      ...prev,
      code: coupleCodeInput.toUpperCase(),
      partnerName: "Parceiro(a) Conectado(a)",
      active: true
    }));
    toast({
      title: "Casal conectado com sucesso!",
      description: `Duelo ativado com o código ${coupleCodeInput.toUpperCase()}`
    });
    setCoupleCodeInput("");
  };

  // --- EXERCISES STATE ---
  const [activeExercise, setActiveExercise] = useState<ExerciseItem | null>(null);
  const [exerciseTimeLeft, setExerciseTimeLeft] = useState<number>(60);
  const [isExerciseRunning, setIsExerciseRunning] = useState<boolean>(false);
  const exerciseTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startExercise = (ex: ExerciseItem) => {
    setActiveExercise(ex);
    setExerciseTimeLeft(ex.durationSec);
    setIsExerciseRunning(true);

    if (exerciseTimerRef.current) clearInterval(exerciseTimerRef.current);
    exerciseTimerRef.current = setInterval(() => {
      setExerciseTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(exerciseTimerRef.current!);
          setIsExerciseRunning(false);
          setStats(s => ({ ...s, xp: s.xp + ex.xpReward }));
          toast({
            title: "Exercício Concluído! ⚡",
            description: `Parabéns! Ganhou +${ex.xpReward} XP pela terapia miofuncional.`
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopExercise = () => {
    if (exerciseTimerRef.current) clearInterval(exerciseTimerRef.current);
    setIsExerciseRunning(false);
    setActiveExercise(null);
  };

  const toggleFactor = (factor: string) => {
    setNightFactors(prev => 
      prev.includes(factor) ? prev.filter(f => f !== factor) : [...prev, factor]
    );
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pb-24 font-sans antialiased selection:bg-[#6366f1]/30 selection:text-[#f4f4f5]">
      
      {/* Dimmed Nightscreen Overlay */}
      {isDimmed && (
        <div 
          onClick={() => setIsDimmed(false)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center cursor-pointer select-none"
          title="Toque duas vezes para sair do modo escuro"
        >
          <div className="text-center space-y-4 opacity-30 hover:opacity-100 transition-opacity">
            <div className="text-6xl font-mono font-bold tracking-widest text-[#6366f1]">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <p className="text-sm text-zinc-400">Noctra • Modo Cabeceira Ativo</p>
            <p className="text-xs text-zinc-600">(Toque em qualquer lugar para acender o ecrã)</p>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-xl border-b border-zinc-800/60 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-violet-700 flex items-center justify-center shadow-lg shadow-[#6366f1]/20">
              <Moon className="w-5 h-5 text-white fill-white/20" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                Noctra <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#6366f1]/20 text-[#6366f1] font-medium border border-[#6366f1]/30">Pro</span>
              </h1>
              <p className="text-xs text-zinc-400 font-medium">Snore, no more.</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-[#18181b] border border-zinc-800 px-2.5 py-1.5 rounded-full text-xs font-semibold text-amber-400 shadow-sm">
              <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{stats.streak} noites</span>
            </div>
            <div className="flex items-center space-x-1 bg-[#18181b] border border-zinc-800 px-2.5 py-1.5 rounded-full text-xs font-semibold text-indigo-300 shadow-sm">
              <Zap className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
              <span>Nv. {stats.levelNumber}</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-md mx-auto px-4 pt-4">
        
        {/* ==================== TAB 1: MONITORIZAR ==================== */}
        {activeTab === "monitor" && (
          <div className="space-y-4 pb-6">
            
            {/* Active Session Bedside Mode Card */}
            {isMonitoring ? (
              <Card className="bg-[#18181b] border-indigo-500/40 shadow-2xl shadow-indigo-500/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-pulse"></div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/10 animate-pulse">
                      <Radio className="w-3 h-3 mr-1.5 animate-spin" /> Sessão Ativa
                    </Badge>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                      onClick={() => setIsDimmed(true)}
                    >
                      <EyeOff className="w-4 h-4 mr-1" /> Dim Ecrã
                    </Button>
                  </div>
                  <CardTitle className="text-3xl font-mono font-bold tracking-tight text-white mt-2">
                    {Math.floor(sessionSeconds / 3600).toString().padStart(2, '0')}:
                    {Math.floor((sessionSeconds % 3600) / 60).toString().padStart(2, '0')}:
                    {(sessionSeconds % 60).toString().padStart(2, '0')}
                  </CardTitle>
                  <CardDescription className="text-zinc-400">
                    Modo Cabeceira & Biofeedback de Frequências Graves
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Live DB Visualizer */}
                  <div className="bg-zinc-900/80 rounded-xl p-4 border border-zinc-800 space-y-3">
                    <div className="flex justify-between items-center text-xs text-zinc-400">
                      <span>Nível Sonoro Atual</span>
                      <span className="font-mono font-bold text-indigo-300 text-sm">{currentDb} dB</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden p-0.5">
                      <div 
                        className={`h-full rounded-full transition-all duration-150 ${
                          currentDb > sensitivityDb ? 'bg-amber-400' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${Math.min(100, (currentDb / 90) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-zinc-500">
                      <span>Silêncio (30dB)</span>
                      <span>Limiar ({sensitivityDb}dB)</span>
                      <span>Alto (80dB+)</span>
                    </div>
                  </div>

                  {/* Stats Live */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 text-center">
                      <p className="text-xs text-zinc-400">Alertas Disparados</p>
                      <p className="text-2xl font-bold font-mono text-white mt-1">{snoreEventsCount}</p>
                    </div>
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 text-center">
                      <p className="text-xs text-zinc-400">Cooldown Sonoro</p>
                      <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">Ativo (20s)</p>
                    </div>
                  </div>

                  <Button 
                    onClick={stopMonitoringSession}
                    variant="destructive"
                    className="w-full py-6 text-base font-semibold shadow-lg shadow-red-500/20 rounded-xl"
                  >
                    <Square className="w-5 h-5 mr-2 fill-current" /> Parar Sessão & Guardar
                  </Button>

                </CardContent>
              </Card>
            ) : (
              <Card className="bg-[#18181b] border-zinc-800 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
                <CardHeader className="text-center pb-4 pt-6">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6366f1] to-violet-600 flex items-center justify-center shadow-xl shadow-[#6366f1]/25 mb-3">
                    <Mic className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white">Monitor de Sono Bioacústico</CardTitle>
                  <CardDescription className="text-zinc-400 text-sm max-w-xs mx-auto">
                    Captura o microfone em tempo real focando nas frequências de ressonar (80Hz - 500Hz).
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  
                  {/* Factor Selector before sleep */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-300 block">Fatores noturnos de hoje:</label>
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
                                ? 'bg-[#6366f1] text-white shadow-md shadow-[#6366f1]/30' 
                                : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}{factor}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sensitivity Slider */}
                  <div className="space-y-2 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-300 font-medium">Sensibilidade do Limiar (dB)</span>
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
                    <div className="flex justify-between text-[10px] text-zinc-500">
                      <span>Sensível (40dB)</span>
                      <span>Equilibrado (55dB)</span>
                      <span>Rigidez (75dB)</span>
                    </div>
                  </div>

                  <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-xl p-3 flex items-start space-x-3 text-xs text-indigo-200">
                    <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block mb-0.5">Privacidade Garantida</span>
                      O áudio é processado localmente no seu navegador via Web Audio API. Nenhum som é gravado ou enviado para servidores.
                    </div>
                  </div>

                  <Button 
                    onClick={startMonitoringSession}
                    className="w-full py-6 text-base font-semibold bg-gradient-to-r from-[#6366f1] to-violet-600 hover:from-[#5859e8] hover:to-violet-700 text-white shadow-xl shadow-[#6366f1]/25 rounded-xl transition-all transform active:scale-95"
                  >
                    <Play className="w-5 h-5 mr-2 fill-current" /> Iniciar Sessão Noturna
                  </Button>

                </CardContent>
              </Card>
            )}

            {/* Quick Summary Preview of Last Night if available */}
            {history.length > 0 && !isMonitoring && (
              <Card className="bg-[#18181b] border-zinc-800">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-semibold text-zinc-300">Resumo da Última Noite</CardTitle>
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Score {history[0].snoreScore}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-400">Duração</p>
                      <p className="text-sm font-bold font-mono text-white mt-0.5">
                        {Math.floor(history[0].durationMinutes / 60)}h {history[0].durationMinutes % 60}m
                      </p>
                    </div>
                    <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-400">Alertas</p>
                      <p className="text-sm font-bold font-mono text-white mt-0.5">{history[0].snoreCount}</p>
                    </div>
                    <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                      <p className="text-[10px] text-zinc-400">XP Ganho</p>
                      <p className="text-sm font-bold font-mono text-indigo-300 mt-0.5">+{history[0].xpEarned}</p>
                    </div>
                  </div>
                  {history[0].factors.length > 0 && (
                    <div className="text-xs text-zinc-400 pt-1 flex items-center gap-1.5 flex-wrap">
                      <span className="text-zinc-500">Fatores:</span>
                      {history[0].factors.map(f => (
                        <span key={f} className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-300">{f}</span>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

          </div>
        )}

        {/* ==================== TAB 2: DESAFIOS ==================== */}
        {activeTab === "challenges" && (
          <div className="space-y-4 pb-6">
            
            {/* Mode Selector */}
            <div className="grid grid-cols-2 bg-[#18181b] p-1 rounded-xl border border-zinc-800">
              <button
                onClick={() => setCoupleTab("individual")}
                className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                  coupleTab === "individual" 
                    ? 'bg-[#6366f1] text-white shadow-md' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Individual & Gamificação
              </button>
              <button
                onClick={() => setCoupleTab("couple")}
                className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                  coupleTab === "couple" 
                    ? 'bg-[#6366f1] text-white shadow-md' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Modo Dupla / Casal 💑
              </button>
            </div>

            {coupleTab === "individual" ? (
              <div className="space-y-4">
                
                {/* Level Card */}
                <Card className="bg-[#18181b] border-zinc-800 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Trophy className="w-24 h-24 text-amber-400" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-medium text-indigo-400 uppercase tracking-wider">Nível Atual</p>
                        <CardTitle className="text-2xl font-bold text-white mt-1">{stats.level}</CardTitle>
                      </div>
                      <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10">
                        Nível {stats.levelNumber}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">Progresso XP</span>
                        <span className="font-mono font-semibold text-white">{stats.xp} / 2000 XP</span>
                      </div>
                      <Progress value={(stats.xp % 1000) / 10} className="h-2 bg-zinc-800" />
                    </div>
                  </CardContent>
                </Card>

                {/* Weekly Missions */}
                <Card className="bg-[#18181b] border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" /> Missões Semanais
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">Complete missões para ganhar XP extra.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {missions.map(m => (
                      <div key={m.id} className="bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800/80 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-semibold text-white">{m.title}</p>
                            <p className="text-xs text-zinc-400 mt-0.5">{m.description}</p>
                          </div>
                          <span className="text-xs font-bold font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                            +{m.rewardXp} XP
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-zinc-400">
                            <span>Progresso</span>
                            <span className="font-mono">{m.progress} / {m.target}</span>
                          </div>
                          <Progress value={(m.progress / m.target) * 100} className="h-1.5 bg-zinc-800" />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Badges Gallery */}
                <Card className="bg-[#18181b] border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-400" /> Galeria de Conquistas
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2.5">
                      {badges.map(b => (
                        <div 
                          key={b.id} 
                          className={`p-3 rounded-xl border flex items-center space-x-3 transition-all ${
                            b.unlocked 
                              ? 'bg-zinc-900/80 border-zinc-800 text-white shadow-sm' 
                              : 'bg-zinc-950/40 border-zinc-900/60 opacity-50 text-zinc-500'
                          }`}
                        >
                          <div className="text-2xl p-2 rounded-lg bg-zinc-900/80 border border-zinc-800 shrink-0">
                            {b.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{b.title}</p>
                            <p className="text-[10px] text-zinc-400 truncate mt-0.5">{b.description}</p>
                            {b.unlockedDate && (
                              <span className="inline-block text-[9px] text-emerald-400 mt-1">✓ {b.unlockedDate}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Couple Connection & Status Card */}
                <Card className="bg-[#18181b] border-zinc-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-indigo-400" /> Duelo do Casal Silencioso
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Compare o seu Snore Score com o do seu parceiro(a) e conquiste o título de Guardião do Silêncio.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    
                    {couple.active ? (
                      <div className="space-y-4">
                        <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 space-y-3">
                          <div className="flex justify-between items-center text-xs text-zinc-400">
                            <span>Código de Conexão</span>
                            <span className="font-mono text-white font-bold bg-zinc-800 px-2 py-1 rounded">{couple.code}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="bg-indigo-950/30 p-3 rounded-lg border border-indigo-500/30 text-center">
                              <p className="text-xs text-indigo-300 font-medium">Tu</p>
                              <p className="text-3xl font-mono font-bold text-white mt-1">{couple.myScore}</p>
                              <p className="text-[10px] text-zinc-400 mt-0.5">Snore Score Médio</p>
                            </div>
                            <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 text-center">
                              <p className="text-xs text-zinc-400 font-medium">{couple.partnerName}</p>
                              <p className="text-3xl font-mono font-bold text-white mt-1">{couple.partnerScore}</p>
                              <p className="text-[10px] text-zinc-400 mt-0.5">Snore Score Médio</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-amber-500/15 to-purple-500/15 border border-amber-500/30 rounded-xl p-4 space-y-2">
                          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
                            <Trophy className="w-4 h-4 shrink-0" /> Guardião do Silêncio (Última Noite)
                          </div>
                          <p className="text-sm font-medium text-white">{couple.guardianTitle}</p>
                          <div className="pt-2 border-t border-amber-500/20 text-xs text-zinc-300 flex items-center justify-between">
                            <span>Aposta Leve da Semana:</span>
                            <span className="font-medium text-amber-300">{couple.prizeSuggestion}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleConnectCouple} className="space-y-3">
                        <p className="text-xs text-zinc-300">Introduza o código do seu parceiro(a) para iniciar o duelo:</p>
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Ex: NOCTRA-4821"
                            value={coupleCodeInput}
                            onChange={(e) => setCoupleCodeInput(e.target.value)}
                            className="bg-zinc-900 border-zinc-800 text-white font-mono uppercase"
                          />
                          <Button type="submit" className="bg-[#6366f1] hover:bg-[#5859e8] text-white">Ligar</Button>
                        </div>
                      </form>
                    )}

                  </CardContent>
                </Card>

              </div>
            )}

          </div>
        )}

        {/* ==================== TAB 3: HISTÓRICO ==================== */}
        {activeTab === "history" && (
          <div className="space-y-4 pb-6">
            
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <HistoryIcon className="w-4 h-4 text-indigo-400" /> Histórico & Evolução
              </h2>
              <span className="text-xs text-zinc-400 font-mono">Últimos 7 dias</span>
            </div>

            {/* Weekly Chart Simulation / Cards */}
            <Card className="bg-[#18181b] border-zinc-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-white">Média de Snore Score</CardTitle>
                <CardDescription className="text-xs text-zinc-400">Quanto mais alto, mais silenciosa foi a noite.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                
                {/* Visual Bar Graph */}
                <div className="h-40 flex items-end justify-between gap-2 pt-6 px-2 bg-zinc-900/60 rounded-xl border border-zinc-800">
                  {history.slice(0, 5).reverse().map((h) => (
                    <div key={h.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] font-mono text-zinc-400">{h.snoreScore}</span>
                      <div 
                        className={`w-full rounded-t-md transition-all ${
                          h.snoreScore >= 80 ? 'bg-emerald-500' : h.snoreScore >= 60 ? 'bg-indigo-500' : 'bg-amber-500'
                        }`}
                        style={{ height: `${h.snoreScore}%` }}
                      ></div>
                      <span className="text-[10px] text-zinc-500 truncate max-w-[40px]">{h.date}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-zinc-300">Registo Detalhado por Noite</p>
                  {history.map(item => (
                    <div key={item.id} className="bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{item.date}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono">
                            {Math.floor(item.durationMinutes / 60)}h {item.durationMinutes % 60}m
                          </span>
                        </div>
                        {item.factors.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {item.factors.map(f => (
                              <span key={f} className="text-[10px] text-zinc-400 bg-zinc-800/80 px-1.5 py-0.5 rounded">{f}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <span className={`text-sm font-bold font-mono px-2.5 py-1 rounded-lg border ${
                          item.snoreScore >= 80 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
                        }`}>
                          {item.snoreScore} / 100
                        </span>
                        <p className="text-[10px] text-zinc-500 mt-1">{item.snoreCount} alertas</p>
                      </div>
                    </div>
                  ))}
                </div>

              </CardContent>
            </Card>

          </div>
        )}

        {/* ==================== TAB 4: EXERCÍCIOS ==================== */}
        {activeTab === "exercises" && (
          <div className="space-y-4 pb-6">
            
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-400" /> Terapia Miofuncional
              </h2>
              <span className="text-xs text-indigo-300 font-mono">60s por exercício</span>
            </div>
            <p className="text-xs text-zinc-400">
              Exercícios diários recomendados por especialistas para tonificar a musculatura da garganta e reduzir o ressonar.
            </p>

            {/* Active Exercise Modal/Card Player */}
            {activeExercise ? (
              <Card className="bg-[#18181b] border-indigo-500/40 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#6366f1] animate-pulse"></div>
                <CardHeader className="text-center pb-2">
                  <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/10 w-fit mx-auto mb-2">
                    {activeExercise.category}
                  </Badge>
                  <CardTitle className="text-xl font-bold text-white">{activeExercise.title}</CardTitle>
                  <CardDescription className="text-zinc-400 text-xs">{activeExercise.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 text-center">
                  
                  <div className="w-32 h-32 mx-auto rounded-full bg-indigo-950/40 border-4 border-indigo-500/30 flex items-center justify-center shadow-xl shadow-indigo-500/10">
                    <span className="text-4xl font-mono font-bold text-white">{exerciseTimeLeft}s</span>
                  </div>

                  <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 text-left space-y-2">
                    <p className="text-xs font-semibold text-indigo-300">Instruções:</p>
                    <ul className="text-xs text-zinc-300 space-y-1.5 list-disc pl-4">
                      {activeExercise.instructions.map((ins, idx) => (
                        <li key={idx}>{ins}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      onClick={stopExercise}
                      variant="outline"
                      className="flex-1 bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white"
                    >
                      Terminar
                    </Button>
                  </div>

                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {EXERCISES_LIST.map(ex => (
                  <Card key={ex.id} className="bg-[#18181b] border-zinc-800 hover:border-zinc-700 transition-all">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="space-y-1 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium">
                            {ex.category}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-mono">⏱️ {ex.durationSec}s</span>
                        </div>
                        <h3 className="text-sm font-bold text-white">{ex.title}</h3>
                        <p className="text-xs text-zinc-400 line-clamp-1">{ex.description}</p>
                      </div>
                      <Button 
                        onClick={() => startExercise(ex)}
                        size="sm"
                        className="bg-[#6366f1] hover:bg-[#5859e8] text-white shrink-0 shadow-md shadow-[#6366f1]/20"
                      >
                        <Play className="w-3.5 h-3.5 fill-current mr-1" /> +{ex.xpReward} XP
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

          </div>
        )}

        {/* LEGAL DISCLAIMER FOOTER */}
        <div className="mt-8 pt-4 border-t border-zinc-900 text-center text-[11px] text-zinc-600 space-y-1">
          <p className="font-medium text-zinc-500">Aviso Legal Noctra</p>
          <p>O Noctra é uma ferramenta de bem-estar e gamificação do sono. Não substitui avaliação médica para apneia do sono ou condições clínicas.</p>
        </div>

      </main>

      {/* SUMMARY MODAL ON NIGHT END */}
      <Dialog open={showSummaryModal} onOpenChange={setShowSummaryModal}>
        <DialogContent className="bg-[#18181b] border-zinc-800 text-white max-w-sm rounded-2xl">
          <DialogHeader className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold">Noctra Night Card</DialogTitle>
            <DialogDescription className="text-zinc-400 text-xs">
              Resumo da sua sessão de sono bioacústica
            </DialogDescription>
          </DialogHeader>

          {lastNightSummary && (
            <div className="space-y-4 py-2">
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-center space-y-1">
                <p className="text-xs text-zinc-400">Snore Score Geral</p>
                <p className="text-4xl font-mono font-bold text-emerald-400">{lastNightSummary.snoreScore} <span className="text-xs text-zinc-500">/ 100</span></p>
                <p className="text-[11px] text-zinc-400 pt-1">
                  {lastNightSummary.snoreScore >= 80 ? "✨ Noite excelente e tranquila!" : "💤 Bom descanso, continue os exercícios."}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-400">Duração</p>
                  <p className="text-xs font-bold font-mono text-white mt-0.5">
                    {Math.floor(lastNightSummary.durationMinutes / 60)}h {lastNightSummary.durationMinutes % 60}m
                  </p>
                </div>
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-400">Alertas</p>
                  <p className="text-xs font-bold font-mono text-white mt-0.5">{lastNightSummary.snoreCount}</p>
                </div>
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                  <p className="text-[10px] text-zinc-400">XP Ganho</p>
                  <p className="text-xs font-bold font-mono text-indigo-300 mt-0.5">+{lastNightSummary.xpEarned}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex gap-2 sm:justify-between">
            <Button 
              variant="outline" 
              className="flex-1 bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white"
              onClick={() => {
                const text = `🌙 Noctra Night Card\nSnore Score: ${lastNightSummary?.snoreScore}/100\nAlertas: ${lastNightSummary?.snoreCount}\nXP Ganho: +${lastNightSummary?.xpEarned}\nSnore, no more!`;
                navigator.clipboard.writeText(text);
                toast({ title: "Copiado para a área de transferência! 📋" });
              }}
            >
              <Copy className="w-4 h-4 mr-2" /> Copiar Resumo
            </Button>
            <Button 
              className="flex-1 bg-[#6366f1] hover:bg-[#5859e8] text-white"
              onClick={() => setShowSummaryModal(false)}
            >
              Concluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* BOTTOM MOBILE NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#09090b]/90 backdrop-blur-xl border-t border-zinc-800/80 z-40 py-2 px-6">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          <button 
            onClick={() => setActiveTab("monitor")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "monitor" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Moon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Monitorizar</span>
          </button>

          <button 
            onClick={() => setActiveTab("challenges")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "challenges" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="text-[10px] font-medium">Desafios</span>
          </button>

          <button 
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "history" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <HistoryIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Histórico</span>
          </button>

          <button 
            onClick={() => setActiveTab("exercises")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "exercises" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span className="text-[10px] font-medium">Exercícios</span>
          </button>

        </div>
      </nav>

    </div>
  );
}
