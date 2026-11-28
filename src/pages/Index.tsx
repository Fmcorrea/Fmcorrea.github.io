import React, { useState, useEffect, useRef } from "react";
import {
  Moon, Flame, Trophy, History as HistoryIcon,
  Activity, Wand2
} from "lucide-react";
import { MascotSticker } from "@/components/MascotSticker";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { MonitorTab } from "@/components/MonitorTab";
import { ChallengesTab } from "@/components/ChallengesTab";
import { HistoryTab } from "@/components/HistoryTab";
import { ExercisesTab } from "@/components/ExercisesTab";
import { NightSummaryModal } from "@/components/NightSummaryModal";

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

const BG_SCENARIOS = [
  { id: "bg1", name: "Cenário 1", url: "/cartoon-bg-1.jpg" },
  { id: "bg2", name: "Cenário 2", url: "/cartoon-bg-2.jpg" },
  { id: "bg3", name: "Cenário 3", url: "/cartoon-bg-3.jpg" },
  { id: "bg4", name: "Cenário 4", url: "/cartoon-bg-4.jpg" }
];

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

  const [currentBg, setCurrentBg] = useState(BG_SCENARIOS[0]);

  useEffect(() => {
    const randomScenario = BG_SCENARIOS[Math.floor(Math.random() * BG_SCENARIOS.length)];
    setCurrentBg(randomScenario);
  }, [activeTab]);

  const shuffleBackground = () => {
    let newBg;
    do {
      newBg = BG_SCENARIOS[Math.floor(Math.random() * BG_SCENARIOS.length)];
    } while (newBg.id === currentBg.id);
    setCurrentBg(newBg);
  };

  const tabQuotes: Record<string, string[]> = {
    monitor: [
      "Pronto para uma noite silenciosa? Inicia a sessão e eu vigio o teu sono!",
      "Lembra-te: evitar jantares pesados ajuda a manter as vias aéreas livres de ressonar.",
      "Se o ruído aumentar à noite, dou um toque suave para ajustares a postura.",
      "Um quarto fresco e escuro é o paraíso para um sono profundo sem ressonar."
    ],
    challenges: [
      "O teu Streak está incrível! Completa as missões semanais para ganhar mais XP.",
      "Desafia alguém no Duelo de Casal e mostra quem é o mestre do silêncio!",
      "Conquista novos emblemas mantendo a consistência todas as noites."
    ],
    history: [
      "Vê o teu progresso ao longo dos dias! Cada noite conta para a tua evolução.",
      "Manter o Snore Score acima de 80 é o objetivo de um verdadeiro Guardião!",
      "Analisa quais os fatores noturnos que mais afetam o teu descanso."
    ],
    exercises: [
      "Já fizeste os teus exercícios miofuncionais hoje? Fortalece a garganta!",
      "60 segundos por exercício são suficientes para tonificar os músculos do palato.",
      "A prática diária de exercícios reduz drasticamente a vibração ao dormir!"
    ]
  };

  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    setQuoteIndex(0);
  }, [activeTab]);

  const cycleQuote = () => {
    const currentList = tabQuotes[activeTab] || tabQuotes.monitor;
    setQuoteIndex((prev) => (prev + 1) % currentList.length);
  };

  const currentQuotesList = tabQuotes[activeTab] || tabQuotes.monitor;
  const currentQuoteText = currentQuotesList[quoteIndex] || currentQuotesList[0];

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
  const [minDurationSec] = useState<number>(3);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [currentDb, setCurrentDb] = useState<number>(32);
  const [snoreEventsCount, setSnoreEventsCount] = useState<number>(0);
  const [isDimmed, setIsDimmed] = useState<boolean>(false);
  const [nightFactors, setNightFactors] = useState<string[]>([]);
  const [lastNightSummary, setLastNightSummary] = useState<NightRecord | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const mascotMood = isMonitoring 
    ? (currentDb > sensitivityDb ? 'alert' : 'snoring') 
    : 'sleepy';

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
  const exerciseTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startExercise = (ex: ExerciseItem) => {
    setActiveExercise(ex);
    setExerciseTimeLeft(ex.durationSec);

    if (exerciseTimerRef.current) clearInterval(exerciseTimerRef.current);
    exerciseTimerRef.current = setInterval(() => {
      setExerciseTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(exerciseTimerRef.current!);
          setActiveExercise(null);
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
    setActiveExercise(null);
  };

  const toggleFactor = (factor: string) => {
    setNightFactors(prev => 
      prev.includes(factor) ? prev.filter(f => f !== factor) : [...prev, factor]
    );
  };

  return (
    <div className="min-h-screen relative text-white pb-28 font-sans antialiased selection:bg-[#6366f1]/30 selection:text-white">
      
      {/* Background Image - Adjusted to fit mobile screen proportions */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 transform scale-100 sm:scale-105"
          style={{ backgroundImage: `url(${currentBg.url})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/90 backdrop-blur-[1px]"></div>
      </div>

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
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-violet-700 flex items-center justify-center shadow-lg shadow-[#6366f1]/30">
              <Moon className="w-5 h-5 text-white fill-white/20" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                Noctra <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#6366f1]/35 text-indigo-200 font-medium border border-indigo-400/40">Game</span>
              </h1>
              <p className="text-xs text-indigo-200/70 font-medium">Snore, no more.</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={shuffleBackground}
              title="Mudar cenário noturno"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-indigo-200 transition-all flex items-center gap-1 text-xs"
            >
              <Wand2 className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">{currentBg.name}</span>
            </button>
            <div className="flex items-center space-x-1 bg-black/50 border border-white/15 px-2.5 py-1.5 rounded-full text-xs font-semibold text-amber-400 shadow-sm">
              <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{stats.streak}</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-md mx-auto px-4 pt-2 space-y-4 relative z-10">
        
        {activeTab === "monitor" && (
          <MonitorTab
            isMonitoring={isMonitoring}
            sessionSeconds={sessionSeconds}
            currentDb={currentDb}
            sensitivityDb={sensitivityDb}
            setSensitivityDb={setSensitivityDb}
            snoreEventsCount={snoreEventsCount}
            nightFactors={nightFactors}
            toggleFactor={toggleFactor}
            startMonitoringSession={startMonitoringSession}
            stopMonitoringSession={stopMonitoringSession}
            setIsDimmed={setIsDimmed}
            history={history}
          />
        )}

        {activeTab === "challenges" && (
          <ChallengesTab
            stats={stats}
            missions={missions}
            badges={badges}
            couple={couple}
            handleConnectCouple={handleConnectCouple}
            coupleCodeInput={coupleCodeInput}
            setCoupleCodeInput={setCoupleCodeInput}
          />
        )}

        {activeTab === "history" && (
          <HistoryTab history={history} />
        )}

        {activeTab === "exercises" && (
          <ExercisesTab
            exercisesList={EXERCISES_LIST}
            activeExercise={activeExercise}
            exerciseTimeLeft={exerciseTimeLeft}
            startExercise={startExercise}
            stopExercise={stopExercise}
          />
        )}

        {/* LEGAL DISCLAIMER FOOTER */}
        <div className="mt-8 pt-4 border-t border-white/10 text-center text-[11px] text-zinc-400 space-y-1">
          <p className="font-medium text-indigo-200/80">Aviso Legal Noctra</p>
          <p>O Noctra é uma ferramenta de bem-estar e gamificação do sono. Não substitui diagnóstico ou avaliação médica para apneia do sono.</p>
        </div>

      </main>

      <NightSummaryModal
        showSummaryModal={showSummaryModal}
        setShowSummaryModal={setShowSummaryModal}
        lastNightSummary={lastNightSummary}
        onCopySummary={() => {
          const text = `🌙 Noctra Night Card\nSnore Score: ${lastNightSummary?.snoreScore}/100\nAlertas: ${lastNightSummary?.snoreCount}\nXP Ganho: +${lastNightSummary?.xpEarned}\nSnore, no more!`;
          navigator.clipboard.writeText(text);
          toast({ title: "Copiado para a área de transferência! 📋" });
        }}
      />

      {/* BOTTOM MOBILE NAVIGATION BAR WITH WIDER SPEECH BUBBLE & MASCOT STICKER */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/15 z-40 py-2 px-4">
        <div className="max-w-md mx-auto flex justify-between items-center pr-32">
          
          <button
            onClick={() => setActiveTab("monitor")}
            className={`flex flex-col items-center space-y-0.5 transition-colors ${
              activeTab === "monitor" ? 'text-[#6366f1]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span className="text-[9px] font-medium">Monitor</span>
          </button>

          <button
            onClick={() => setActiveTab("challenges")}
            className={`flex flex-col items-center space-y-0.5 transition-colors ${
              activeTab === "challenges" ? 'text-[#6366f1]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span className="text-[9px] font-medium">Desafios</span>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center space-y-0.5 transition-colors ${
              activeTab === "history" ? 'text-[#6366f1]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <HistoryIcon className="w-4 h-4" />
            <span className="text-[9px] font-medium">Histórico</span>
          </button>

          <button
            onClick={() => setActiveTab("exercises")}
            className={`flex flex-col items-center space-y-0.5 transition-colors ${
              activeTab === "exercises" ? 'text-[#6366f1]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-[9px] font-medium">Exercícios</span>
          </button>

        </div>

        {/* WIDER SPEECH BUBBLE & MASCOT STICKER */}
        <div className="absolute right-3 bottom-1 z-50 flex items-end pointer-events-auto">
          
          <div
            onClick={cycleQuote}
            className="absolute -top-20 right-14 bg-white text-zinc-900 p-3 rounded-2xl shadow-2xl w-[200px] cursor-pointer hover:bg-amber-50 transform -rotate-1 border-2 border-indigo-400 transition-all animate-in fade-in zoom-in-95 duration-200"
            title="Toque para nova dica"
          >
            <p className="text-[11px] font-bold text-zinc-900 leading-tight">
              "{currentQuoteText}"
            </p>
            {/* Speech bubble pointer pointing towards the mascot */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r-2 border-b-2 border-indigo-400 transform rotate-45"></div>
          </div>

          <div
            onClick={cycleQuote}
            className="cursor-pointer transform hover:scale-105 transition-transform group"
            title="Toque no Nocty!"
          >
            <MascotSticker size="normal" />

            {mascotMood === 'snoring' && (
              <div className="absolute -top-3 right-2 z-50 flex space-x-1 pointer-events-none">
                <span className="text-[10px] font-black text-amber-300 animate-bounce bg-black/80 px-1.5 py-0.5 rounded-full border border-amber-400">z</span>
                <span className="text-xs font-black text-amber-200 animate-bounce delay-150 bg-black/80 px-1.5 py-0.5 rounded-full border border-amber-400">Z</span>
              </div>
            )}
          </div>
        </div>

      </nav>

    </div>
  );
}