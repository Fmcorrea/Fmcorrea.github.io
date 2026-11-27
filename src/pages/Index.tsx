import React, { useState, useEffect, useRef } from "react";
import { 
  Moon, Mic, MicOff, Flame, Award, Trophy, Users, History as HistoryIcon, 
  Activity, Play, Square, Settings, ShieldCheck, Heart, Sparkles, 
  ChevronRight, Share2, Copy, Check, AlertTriangle, Info, Volume2, 
  Smile, RefreshCw, Plus, ArrowUpRight, FlameKindling, Zap, Lock, Unlock,
  HelpCircle, EyeOff, Radio, Smartphone, Clock, CheckCircle2, Star,
  CloudMoon, Stars, Wand2, VolumeX, Volume1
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

type SleepTheme = "starry" | "aurora" | "midnight" | "nebula";

const THEMES: Record<SleepTheme, { name: string; bgImage: string; overlay: string }> = {
  starry: {
    name: "Céu Estrelado",
    bgImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1920&auto=format&fit=crop",
    overlay: "bg-[#060511]/85"
  },
  aurora: {
    name: "Aurora Boreal",
    bgImage: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?q=80&w=1920&auto=format&fit=crop",
    overlay: "bg-[#031114]/85"
  },
  midnight: {
    name: "Nuvens da Madrugada",
    bgImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop",
    overlay: "bg-[#09090b]/85"
  },
  nebula: {
    name: "Lua & Névoa",
    bgImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1920&auto=format&fit=crop",
    overlay: "bg-[#100818]/85"
  }
};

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

// --- CUTE SLEEPING BEAR MASCOT COMPONENT ---
function SleepyBearMascot({ mood, message, onNextQuote }: { mood: 'sleepy' | 'snoring' | 'alert' | 'celebrate' | 'workout', message: string, onNextQuote: () => void }) {
  return (
    <div className="relative flex items-center space-x-3 bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-indigo-950/60 p-3.5 rounded-2xl border border-indigo-500/30 shadow-xl shadow-indigo-500/10">
      
      {/* Animated SVG Bear Mascot */}
      <div className="relative shrink-0 w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 bg-indigo-500/15 rounded-full blur-md animate-pulse"></div>
        <svg viewBox="0 0 100 100" className="w-14 h-14 drop-shadow-md z-10 overflow-visible">
          {/* Bear Head Base */}
          <circle cx="50" cy="55" r="30" fill="#b45309" />
          {/* Ears */}
          <circle cx="30" cy="36" r="11" fill="#92400e" />
          <circle cx="30" cy="36" r="6" fill="#fde68a" />
          <circle cx="70" cy="36" r="11" fill="#92400e" />
          <circle cx="70" cy="36" r="6" fill="#fde68a" />
          
          {/* Sleeping Nightcap */}
          <path d="M 35 32 Q 50 10 75 18 Q 65 30 50 35 Z" fill="#6366f1" />
          <circle cx="78" cy="19" r="6" fill="#fde68a" />
          <path d="M 30 36 Q 50 42 70 36" fill="none" stroke="#e0e7ff" strokeWidth="4" strokeLinecap="round" />

          {/* Muzzle */}
          <ellipse cx="50" cy="63" rx="14" ry="10" fill="#fde68a" />
          <ellipse cx="50" cy="59" rx="5" ry="3" fill="#451a03" />
          <path d="M 46 67 Q 50 71 54 67" fill="none" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />

          {/* Eyes based on mood */}
          {mood === 'sleepy' && (
            <>
              <path d="M 36 53 Q 41 57 46 53" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
              <path d="M 54 53 Q 59 57 64 53" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {mood === 'snoring' && (
            <>
              <text x="34" y="55" fontSize="12" fill="#fde68a" fontFamily="monospace" fontWeight="bold">◡</text>
              <text x="54" y="55" fontSize="12" fill="#fde68a" fontFamily="monospace" fontWeight="bold">◡</text>
              {/* Floating zZz */}
              <text x="75" y="28" fontSize="11" fill="#a5b4fc" fontFamily="sans-serif" fontWeight="bold" className="animate-bounce">z</text>
              <text x="83" y="18" fontSize="13" fill="#818cf8" fontFamily="sans-serif" fontWeight="bold">Z</text>
            </>
          )}
          {mood === 'alert' && (
            <>
              <circle cx="41" cy="53" r="4" fill="#451a03" />
              <circle cx="59" cy="53" r="4" fill="#451a03" />
              {/* Hands covering ears */}
              <circle cx="24" cy="55" r="7" fill="#b45309" />
              <circle cx="76" cy="55" r="7" fill="#b45309" />
            </>
          )}
          {mood === 'celebrate' && (
            <>
              <path d="M 36 51 Q 41 47 46 51" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
              <path d="M 54 51 Q 59 47 64 51" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
              <text x="75" y="25" fontSize="16" fill="#fbbf24">✨</text>
            </>
          )}
          {mood === 'workout' && (
            <>
              <circle cx="41" cy="53" r="4" fill="#451a03" />
              <circle cx="59" cy="53" r="4" fill="#451a03" />
              <text x="75" y="30" fontSize="14" fill="#34d399">💪</text>
            </>
          )}
        </svg>
      </div>

      {/* Speech Bubble */}
      <div className="flex-1 min-w-0 cursor-pointer" onClick={onNextQuote}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" /> Nocty (Mascote)
          </span>
          <span className="text-[9px] text-zinc-500 hover:text-zinc-300 transition-colors">(Toque para dica)</span>
        </div>
        <p className="text-xs text-zinc-200 mt-0.5 leading-snug font-medium line-clamp-2">
          "{message}"
        </p>
      </div>

    </div>
  );
}

export default function Index() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("monitor");
  const [currentTheme, setCurrentTheme] = useState<SleepTheme>("starry");

  // Mascot quotes & moods
  const quotes = [
    "Dormir bem é a chave para conquistar o dia seguinte! Estou a vigiar o teu sono.",
    "Lembra-te: evitar jantares pesados ajuda a manter as vias aéreas livres de ressonar.",
    "Já fizeste os teus exercícios miofuncionais hoje? Ganha XP extra!",
    "Se o ruído aumentar à noite, dou um toque suave para ajustares a postura.",
    "O teu Streak está incrível! Continua assim, mestre do silêncio.",
    "Um quarto fresco e escuro é o paraíso para um sono profundo sem ressonar."
  ];
  const [quoteIndex, setQuoteIndex] = useState(0);

  const cycleQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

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
  const [sensitivityDb, setSensitivityDb] = useState<number>(55);
  const [minDurationSec, setMinDurationSec] = useState<number>(3);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [currentDb, setCurrentDb] = useState<number>(32);
  const [snoreEventsCount, setSnoreEventsCount] = useState<number>(0);
  const [isDimmed, setIsDimmed] = useState<boolean>(false);
  const [nightFactors, setNightFactors] = useState<string[]>([]);
  const [lastNightSummary, setLastNightSummary] = useState<NightRecord | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // Mascot dynamic mood during monitor
  const mascotMood = isMonitoring 
    ? (currentDb > sensitivityDb ? 'alert' : 'snoring') 
    : 'sleepy';

  // Audio refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const consecutiveSnoreTimeRef = useRef<number>(0);
  const lastAlertTimeRef = useRef<number>(0);
  const wakeLockRef = useRef<any>(null);

  useEffect(() => {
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

  const playGentleNudge = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch {
      // Audio fallback
    }
  };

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

      sessionTimerRef.current = setInterval(() => {
        setSessionSeconds(s => s + 1);
      }, 1000);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const analyzeAudio = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        let sum = 0;
        const startBin = 1;
        const endBin = Math.min(6, bufferLength);
        for (let i = startBin; i <= endBin; i++) {
          sum += dataArray[i];
        }
        const avg = sum / (endBin - startBin + 1);
        const estimatedDb = Math.min(90, Math.max(25, Math.round(avg * 0.5 + 25)));
        setCurrentDb(estimatedDb);

        if (estimatedDb >= sensitivityDb) {
          consecutiveSnoreTimeRef.current += 0.25;
          if (consecutiveSnoreTimeRef.current >= minDurationSec) {
            const now = Date.now();
            if (now - lastAlertTimeRef.current > 20000) {
              lastAlertTimeRef.current = now;
              setSnoreEventsCount(c => c + 1);
              playGentleNudge();
            }
            consecutiveSnoreTimeRef.current = 0;
          }
        } else {
          consecutiveSnoreTimeRef.current = Math.max(0, consecutiveSnoreTimeRef.current - 0.1);
        }

        animFrameRef.current = requestAnimationFrame(analyzeAudio);
      };

      analyzeAudio();

      toast({
        title: "Sessão Noctra iniciada",
        description: "O Nocty está a monitorizar o sono e frequências graves.",
      });

    } catch (err) {
      console.error("Mic access denied:", err);
      setIsMonitoring(true);
      setSessionSeconds(0);
      setSnoreEventsCount(0);
      
      sessionTimerRef.current = setInterval(() => {
        setSessionSeconds(s => s + 1);
        setCurrentDb(Math.floor(Math.random() * 25) + 30);
      }, 1000);

      toast({
        title: "Modo Simulação Ativo",
        description: "Microfone indisponível. Simulação bioacústica ativada com sucesso.",
      });
    }
  };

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

    const durationMin = Math.max(1, Math.round(sessionSeconds / 60));
    const eventsPerHour = (snoreEventsCount / (durationMin / 60));
    let score = Math.max(10, Math.min(100, Math.round(100 - eventsPerHour * 4)));
    if (durationMin < 1) score = 88;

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
      title: "Noite registada com sucesso! 🌙",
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
      title: "Duelo de Casal Ativado!",
      description: `Conectado com sucesso via código ${coupleCodeInput.toUpperCase()}`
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
            description: `Parabéns! Ganhou +${ex.xpReward} XP na terapia miofuncional.`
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

  const currentThemeConfig = THEMES[currentTheme];

  // Random theme on tab change
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const themeKeys = Object.keys(THEMES) as SleepTheme[];
    const randomKey = themeKeys[Math.floor(Math.random() * themeKeys.length)];
    setCurrentTheme(randomKey);
  };

  return (
    <div className="min-h-screen text-[#f4f4f5] pb-24 font-sans antialiased selection:bg-[#6366f1]/30 selection:text-[#f4f4f5] relative overflow-hidden">
      
      {/* Background Image with Night Theme Overlay */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center transition-all duration-700 pointer-events-none scale-105"
        style={{ backgroundImage: `url('${currentThemeConfig.bgImage}')` }}
      />
      <div className={`fixed inset-0 z-0 ${currentThemeConfig.overlay} backdrop-blur-md transition-colors duration-700`} />
      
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
      <header className="sticky top-0 z-40 bg-[#060511]/85 backdrop-blur-xl border-b border-indigo-500/20 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-violet-700 flex items-center justify-center shadow-lg shadow-[#6366f1]/30">
              <Moon className="w-5 h-5 text-white fill-white/20" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                Noctra <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#6366f1]/25 text-indigo-300 font-medium border border-[#6366f1]/40">Game</span>
              </h1>
              <p className="text-xs text-indigo-200/70 font-medium">Snore, no more.</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-[#161827] border border-indigo-500/20 px-2.5 py-1.5 rounded-full text-xs font-semibold text-amber-400 shadow-sm">
              <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{stats.streak} noites</span>
            </div>
            <div className="flex items-center space-x-1 bg-[#161827] border border-indigo-500/20 px-2.5 py-1.5 rounded-full text-xs font-semibold text-indigo-300 shadow-sm">
              <Zap className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
              <span>Nv. {stats.levelNumber}</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        
        {/* THEME SELECTOR & MASCOT CARD */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-medium text-indigo-200/80 flex items-center gap-1">
            <CloudMoon className="w-3.5 h-3.5 text-indigo-400" /> Atmosfera:
          </span>
          <div className="flex gap-1.5">
            {(Object.keys(THEMES) as SleepTheme[]).map((tKey) => (
              <button
                key={tKey}
                onClick={() => setCurrentTheme(tKey)}
                className={`text-[10px] px-2.5 py-1 rounded-full font-medium transition-all ${
                  currentTheme === tKey 
                    ? 'bg-[#6366f1] text-white shadow-md shadow-[#6366f1]/30 border border-indigo-400' 
                    : 'bg-[#161827]/80 text-zinc-400 border border-indigo-500/20 hover:text-white'
                }`}
              >
                {THEMES[tKey].name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Mascot Ursinho Dorminhoco */}
        <SleepyBearMascot 
          mood={mascotMood} 
          message={quotes[quoteIndex]} 
          onNextQuote={cycleQuote} 
        />

        {/* ==================== TAB 1: MONITORIZAR ==================== */}
        {activeTab === "monitor" && (
          <div className="space-y-4 pb-6">
            
            {isMonitoring ? (
              <Card className={`${currentThemeConfig.cardBg} border-indigo-500/50 shadow-2xl shadow-indigo-500/15 relative overflow-hidden`}>
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-pulse"></div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/15 animate-pulse">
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
                  <CardTitle className="text-3xl font-mono font-bold tracking-tight text-white mt-2">
                    {Math.floor(sessionSeconds / 3600).toString().padStart(2, '0')}:
                    {Math.floor((sessionSeconds % 3600) / 60).toString().padStart(2, '0')}:
                    {(sessionSeconds % 60).toString().padStart(2, '0')}
                  </CardTitle>
                  <CardDescription className="text-indigo-200/70">
                    Modo Cabeceira • Bioacústica 80Hz - 500Hz
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div className="bg-black/40 rounded-2xl p-4 border border-indigo-500/20 space-y-3">
                    <div className="flex justify-between items-center text-xs text-indigo-200/80">
                      <span>Nível Sonoro Atual</span>
                      <span className="font-mono font-bold text-indigo-300 text-sm">{currentDb} dB</span>
                    </div>
                    <div className="w-full bg-black/60 h-3 rounded-full overflow-hidden p-0.5 border border-indigo-500/20">
                      <div 
                        className={`h-full rounded-full transition-all duration-150 ${
                          currentDb > sensitivityDb ? 'bg-amber-400 shadow-lg shadow-amber-400/50' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${Math.min(100, (currentDb / 90) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Silêncio (30dB)</span>
                      <span>Limiar ({sensitivityDb}dB)</span>
                      <span>Alto (80dB+)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-black/30 p-3 rounded-xl border border-indigo-500/20 text-center">
                      <p className="text-xs text-indigo-200/70">Alertas Disparados</p>
                      <p className="text-2xl font-bold font-mono text-white mt-1">{snoreEventsCount}</p>
                    </div>
                    <div className="bg-black/30 p-3 rounded-xl border border-indigo-500/20 text-center">
                      <p className="text-xs text-indigo-200/70">Cooldown Sonoro</p>
                      <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">Ativo (20s)</p>
                    </div>
                  </div>

                  <Button 
                    onClick={stopMonitoringSession}
                    variant="destructive"
                    className="w-full py-6 text-base font-semibold shadow-xl shadow-red-500/25 rounded-xl bg-red-600 hover:bg-red-700"
                  >
                    <Square className="w-5 h-5 mr-2 fill-current" /> Parar Sessão & Guardar
                  </Button>

                </CardContent>
              </Card>
            ) : (
              <Card className={`${currentThemeConfig.cardBg} border-indigo-500/30 shadow-2xl overflow-hidden relative`}>
                <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <CardHeader className="text-center pb-4 pt-6">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6366f1] to-violet-600 flex items-center justify-center shadow-xl shadow-[#6366f1]/30 mb-3">
                    <Mic className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white">Arena Acústica de Sono</CardTitle>
                  <CardDescription className="text-indigo-200/70 text-sm max-w-xs mx-auto">
                    Monitorize o sono em tempo real com biofeedback inteligente de frequências graves.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  
                  {/* Factor Selector */}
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
                                : 'bg-black/30 text-indigo-200/80 border border-indigo-500/20 hover:border-indigo-400'
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}{factor}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sensitivity Slider */}
                  <div className="space-y-2 bg-black/40 p-4 rounded-xl border border-indigo-500/20">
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
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Sensível (40dB)</span>
                      <span>Equilibrado (55dB)</span>
                      <span>Rigidez (75dB)</span>
                    </div>
                  </div>

                  <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-3 flex items-start space-x-3 text-xs text-indigo-200">
                    <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block mb-0.5">Privacidade Total Garantida</span>
                      O microfone é processado localmente no seu dispositivo via Web Audio API. Nenhum som é gravado.
                    </div>
                  </div>

                  <Button 
                    onClick={startMonitoringSession}
                    className="w-full py-6 text-base font-semibold bg-gradient-to-r from-[#6366f1] to-violet-600 hover:from-[#5859e8] hover:to-violet-700 text-white shadow-xl shadow-[#6366f1]/30 rounded-xl transition-all transform active:scale-95"
                  >
                    <Play className="w-5 h-5 mr-2 fill-current" /> Iniciar Sessão Noturna
                  </Button>

                </CardContent>
              </Card>
            )}

            {history.length > 0 && !isMonitoring && (
              <Card className={`${currentThemeConfig.cardBg} border-indigo-500/20`}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-semibold text-indigo-200">Resumo da Última Noite</CardTitle>
                    <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Score {history[0].snoreScore}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                      <p className="text-[10px] text-indigo-200/70">Duração</p>
                      <p className="text-sm font-bold font-mono text-white mt-0.5">
                        {Math.floor(history[0].durationMinutes / 60)}h {history[0].durationMinutes % 60}m
                      </p>
                    </div>
                    <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                      <p className="text-[10px] text-indigo-200/70">Alertas</p>
                      <p className="text-sm font-bold font-mono text-white mt-0.5">{history[0].snoreCount}</p>
                    </div>
                    <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                      <p className="text-[10px] text-indigo-200/70">XP Ganho</p>
                      <p className="text-sm font-bold font-mono text-indigo-300 mt-0.5">+{history[0].xpEarned}</p>
                    </div>
                  </div>
                  {history[0].factors.length > 0 && (
                    <div className="text-xs text-indigo-200/70 pt-1 flex items-center gap-1.5 flex-wrap">
                      <span className="text-zinc-500">Fatores:</span>
                      {history[0].factors.map(f => (
                        <span key={f} className="px-2 py-0.5 bg-black/40 border border-indigo-500/20 rounded-md text-indigo-200">{f}</span>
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
            
            <div className="grid grid-cols-2 bg-[#161827] p-1 rounded-xl border border-indigo-500/20">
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
                
                {/* Level Card */}
                <Card className={`${currentThemeConfig.cardBg} border-indigo-500/30 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Trophy className="w-24 h-24 text-amber-400" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-medium text-indigo-400 uppercase tracking-wider">Nível do Utilizador</p>
                        <CardTitle className="text-2xl font-bold text-white mt-1">{stats.level}</CardTitle>
                      </div>
                      <Badge variant="outline" className="border-amber-500/40 text-amber-400 bg-amber-500/15">
                        Nível {stats.levelNumber}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-indigo-200/70">Progresso XP</span>
                        <span className="font-mono font-semibold text-white">{stats.xp} / 2000 XP</span>
                      </div>
                      <Progress value={(stats.xp % 1000) / 10} className="h-2 bg-black/40" />
                    </div>
                  </CardContent>
                </Card>

                {/* Weekly Missions */}
                <Card className={`${currentThemeConfig.cardBg} border-indigo-500/20`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" /> Missões Semanais
                    </CardTitle>
                    <CardDescription className="text-xs text-indigo-200/70">Complete missões para acumular XP e subir de nível.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {missions.map(m => (
                      <div key={m.id} className="bg-black/30 p-3.5 rounded-xl border border-indigo-500/20 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-semibold text-white">{m.title}</p>
                            <p className="text-xs text-indigo-200/70 mt-0.5">{m.description}</p>
                          </div>
                          <span className="text-xs font-bold font-mono text-indigo-300 bg-indigo-500/15 px-2 py-0.5 rounded-md border border-indigo-500/30">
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
                  </CardContent>
                </Card>

                {/* Badges Gallery */}
                <Card className={`${currentThemeConfig.cardBg} border-indigo-500/20`}>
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
                              ? 'bg-black/40 border-indigo-500/30 text-white shadow-sm' 
                              : 'bg-black/20 border-indigo-500/10 opacity-50 text-zinc-500'
                          }`}
                        >
                          <div className="text-2xl p-2 rounded-lg bg-black/50 border border-indigo-500/20 shrink-0">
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
                  </CardContent>
                </Card>

              </div>
            ) : (
              <div className="space-y-4">
                
                <Card className={`${currentThemeConfig.cardBg} border-indigo-500/20`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-indigo-400" /> Duelo do Casal Silencioso
                    </CardTitle>
                    <CardDescription className="text-xs text-indigo-200/70">
                      Compare o Snore Score com o seu parceiro(a) e conquiste o título de Guardião do Silêncio.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    
                    {couple.active ? (
                      <div className="space-y-4">
                        <div className="bg-black/40 p-4 rounded-xl border border-indigo-500/20 space-y-3">
                          <div className="flex justify-between items-center text-xs text-indigo-200/80">
                            <span>Código de Conexão</span>
                            <span className="font-mono text-white font-bold bg-black/60 px-2.5 py-1 rounded border border-indigo-500/30">{couple.code}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="bg-indigo-950/50 p-3 rounded-lg border border-indigo-500/30 text-center">
                              <p className="text-xs text-indigo-300 font-medium">Tu</p>
                              <p className="text-3xl font-mono font-bold text-white mt-1">{couple.myScore}</p>
                              <p className="text-[10px] text-indigo-200/70 mt-0.5">Snore Score Médio</p>
                            </div>
                            <div className="bg-black/30 p-3 rounded-lg border border-indigo-500/20 text-center">
                              <p className="text-xs text-indigo-200/70 font-medium">{couple.partnerName}</p>
                              <p className="text-3xl font-mono font-bold text-white mt-1">{couple.partnerScore}</p>
                              <p className="text-[10px] text-indigo-200/70 mt-0.5">Snore Score Médio</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-amber-500/15 to-purple-500/15 border border-amber-500/30 rounded-xl p-4 space-y-2">
                          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
                            <Trophy className="w-4 h-4 shrink-0" /> Guardião do Silêncio (Última Noite)
                          </div>
                          <p className="text-sm font-medium text-white">{couple.guardianTitle}</p>
                          <div className="pt-2 border-t border-amber-500/20 text-xs text-indigo-200/80 flex items-center justify-between">
                            <span>Aposta Leve da Semana:</span>
                            <span className="font-medium text-amber-300">{couple.prizeSuggestion}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleConnectCouple} className="space-y-3">
                        <p className="text-xs text-indigo-200/80">Introduza o código do seu parceiro(a) para iniciar o duelo:</p>
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Ex: NOCTRA-4821"
                            value={coupleCodeInput}
                            onChange={(e) => setCoupleCodeInput(e.target.value)}
                            className="bg-black/50 border-indigo-500/30 text-white font-mono uppercase"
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
              <span className="text-xs text-indigo-200/70 font-mono">Últimos 7 dias</span>
            </div>

            <Card className={`${currentThemeConfig.cardBg} border-indigo-500/20`}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-white">Média de Snore Score</CardTitle>
                <CardDescription className="text-xs text-indigo-200/70">Quanto mais alto, mais silenciosa foi a noite.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                
                <div className="h-40 flex items-end justify-between gap-2 pt-6 px-2 bg-black/40 rounded-xl border border-indigo-500/20">
                  {history.slice(0, 5).reverse().map((h) => (
                    <div key={h.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] font-mono text-indigo-200/80">{h.snoreScore}</span>
                      <div 
                        className={`w-full rounded-t-md transition-all ${
                          h.snoreScore >= 80 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' : h.snoreScore >= 60 ? 'bg-indigo-500' : 'bg-amber-500'
                        }`}
                        style={{ height: `${h.snoreScore}%` }}
                      ></div>
                      <span className="text-[10px] text-zinc-500 truncate max-w-[40px]">{h.date}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-indigo-200">Registo Detalhado por Noite</p>
                  {history.map(item => (
                    <div key={item.id} className="bg-black/30 p-3.5 rounded-xl border border-indigo-500/20 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{item.date}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-black/50 text-indigo-200 font-mono border border-indigo-500/20">
                            {Math.floor(item.durationMinutes / 60)}h {item.durationMinutes % 60}m
                          </span>
                        </div>
                        {item.factors.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {item.factors.map(f => (
                              <span key={f} className="text-[10px] text-indigo-200/70 bg-black/50 px-1.5 py-0.5 rounded border border-indigo-500/10">{f}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <span className={`text-sm font-bold font-mono px-2.5 py-1 rounded-lg border ${
                          item.snoreScore >= 80 
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' 
                            : 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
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
            <p className="text-xs text-indigo-200/70">
              Exercícios guiados pelo Nocty para tonificar a musculatura da garganta, palato mole e língua.
            </p>

            {activeExercise ? (
              <Card className={`${currentThemeConfig.cardBg} border-indigo-500/50 shadow-2xl relative overflow-hidden`}>
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#6366f1] animate-pulse"></div>
                <CardHeader className="text-center pb-2">
                  <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 bg-indigo-500/15 w-fit mx-auto mb-2">
                    {activeExercise.category}
                  </Badge>
                  <CardTitle className="text-xl font-bold text-white">{activeExercise.title}</CardTitle>
                  <CardDescription className="text-indigo-200/70 text-xs">{activeExercise.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 text-center">
                  
                  <div className="w-32 h-32 mx-auto rounded-full bg-indigo-950/60 border-4 border-indigo-500/40 flex items-center justify-center shadow-xl shadow-indigo-500/20">
                    <span className="text-4xl font-mono font-bold text-white">{exerciseTimeLeft}s</span>
                  </div>

                  <div className="bg-black/40 p-4 rounded-xl border border-indigo-500/20 text-left space-y-2">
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
                      className="flex-1 bg-black/40 border-indigo-500/30 text-indigo-200 hover:text-white"
                    >
                      Terminar
                    </Button>
                  </div>

                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {EXERCISES_LIST.map(ex => (
                  <Card key={ex.id} className={`${currentThemeConfig.cardBg} border-indigo-500/20 hover:border-indigo-500/40 transition-all`}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="space-y-1 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 font-medium">
                            {ex.category}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono">⏱️ {ex.durationSec}s</span>
                        </div>
                        <h3 className="text-sm font-bold text-white">{ex.title}</h3>
                        <p className="text-xs text-indigo-200/70 line-clamp-1">{ex.description}</p>
                      </div>
                      <Button 
                        onClick={() => startExercise(ex)}
                        size="sm"
                        className="bg-[#6366f1] hover:bg-[#5859e8] text-white shrink-0 shadow-md shadow-[#6366f1]/30"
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
        <div className="mt-8 pt-4 border-t border-indigo-500/10 text-center text-[11px] text-zinc-500 space-y-1">
          <p className="font-medium text-indigo-200/60">Aviso Legal Noctra</p>
          <p>O Noctra é uma ferramenta de bem-estar e gamificação do sono. Não substitui diagnóstico ou avaliação médica para apneia do sono.</p>
        </div>

      </main>

      {/* SUMMARY MODAL */}
      <Dialog open={showSummaryModal} onOpenChange={setShowSummaryModal}>
        <DialogContent className="bg-[#111322] border-indigo-500/30 text-white max-w-sm rounded-2xl shadow-2xl">
          <DialogHeader className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-2 shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold">Noctra Night Card</DialogTitle>
            <DialogDescription className="text-indigo-200/70 text-xs">
              Resumo oficial da sua sessão bioacústica
            </DialogDescription>
          </DialogHeader>

          {lastNightSummary && (
            <div className="space-y-4 py-2">
              <div className="bg-black/40 p-4 rounded-xl border border-indigo-500/20 text-center space-y-1">
                <p className="text-xs text-indigo-200/70">Snore Score Geral</p>
                <p className="text-4xl font-mono font-bold text-emerald-400">{lastNightSummary.snoreScore} <span className="text-xs text-zinc-500">/ 100</span></p>
                <p className="text-[11px] text-indigo-200/80 pt-1">
                  {lastNightSummary.snoreScore >= 80 ? "✨ Noite excelente e tranquila!" : "💤 Bom descanso, continue os exercícios miofuncionais."}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                  <p className="text-[10px] text-indigo-200/70">Duração</p>
                  <p className="text-xs font-bold font-mono text-white mt-0.5">
                    {Math.floor(lastNightSummary.durationMinutes / 60)}h {lastNightSummary.durationMinutes % 60}m
                  </p>
                </div>
                <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                  <p className="text-[10px] text-indigo-200/70">Alertas</p>
                  <p className="text-xs font-bold font-mono text-white mt-0.5">{lastNightSummary.snoreCount}</p>
                </div>
                <div className="bg-black/30 p-2.5 rounded-lg border border-indigo-500/20">
                  <p className="text-[10px] text-indigo-200/70">XP Ganho</p>
                  <p className="text-xs font-bold font-mono text-indigo-300 mt-0.5">+{lastNightSummary.xpEarned}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex gap-2 sm:justify-between">
            <Button 
              variant="outline" 
              className="flex-1 bg-black/40 border-indigo-500/30 text-indigo-200 hover:text-white"
              onClick={() => {
                const text = `🌙 Noctra Night Card\nSnore Score: ${lastNightSummary?.snoreScore}/100\nAlertas: ${lastNightSummary?.snoreCount}\nXP Ganho: +${lastNightSummary?.xpEarned}\nSnore, no more!`;
                navigator.clipboard.writeText(text);
                toast({ title: "Copiado para a área de transferência! 📋" });
              }}
            >
              <Copy className="w-4 h-4 mr-2" /> Copiar Resumo
            </Button>
            <Button 
              className="flex-1 bg-[#6366f1] hover:bg-[#5859e8] text-white shadow-lg shadow-[#6366f1]/30"
              onClick={() => setShowSummaryModal(false)}
            >
              Concluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* BOTTOM MOBILE NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#060511]/90 backdrop-blur-xl border-t border-indigo-500/20 z-40 py-2 px-6">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          <button
            onClick={() => handleTabChange("monitor")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "monitor" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-indigo-200/70'
            }`}
          >
            <Moon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Monitorizar</span>
          </button>

          <button
            onClick={() => handleTabChange("challenges")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "challenges" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-indigo-200/70'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="text-[10px] font-medium">Desafios</span>
          </button>

          <button
            onClick={() => handleTabChange("history")}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === "history" ? 'text-[#6366f1]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <HistoryIcon className="w-5 h-5" />
            <span className="text-[10px] font-medium">Histórico</span>
          </button>

          <button
            onClick={() => handleTabChange("exercises")}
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
