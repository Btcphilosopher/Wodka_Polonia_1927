import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, RefreshCw, Volume2, VolumeX, Eye, BookOpen } from 'lucide-react';

interface WatchFilmModalProps {
  isOpen: boolean;
  onClose: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

interface Chapter {
  id: string;
  title: string;
  duration: string;
  narration: string;
  subTitle: string;
  visualTheme: 'terroir' | 'steel' | 'spring' | 'avant_garde';
}

const STORY_CHAPTERS: Chapter[] = [
  {
    id: 'ch_1',
    title: 'THE POLISH TERROIR',
    subTitle: 'FROZEN WINTER SOILS',
    duration: '0:45',
    visualTheme: 'terroir',
    narration: 'From the frozen winter plains of Mazovia, we harvest single-estate Dankowskie diamond rye. Tempered by icy winds and deep frost, the grains accumulate rich, delicate starches, yielding a liquid profile of unmatched complexity and smooth resilience.'
  },
  {
    id: 'ch_2',
    title: 'THE FIRE & STEEL',
    subTitle: 'THE FIVE-COLUMN COLUMN distillation',
    duration: '1:15',
    visualTheme: 'steel',
    narration: 'Our copper columns stand tall as modern monoliths. Distilled five times with scientific precision, we strip away all impurities while preserving the rich, earthy soul of the cereal rye. Heat and copper react to refine the spirit into absolute crystalline perfection.'
  },
  {
    id: 'ch_3',
    title: 'THE CRYSTAL SPRING',
    subTitle: 'GLACIAL ARTESIAN AQUiFERS',
    duration: '0:50',
    visualTheme: 'spring',
    narration: 'Deep beneath the ancient Polish forests lie untouched artesian spring reserves. Naturally filtered through limestone bedrock for millennia, this water contains a unique mineral balance. We blend it raw, without chemical softening, ensuring pure, crisp structural weight.'
  },
  {
    id: 'ch_4',
    title: 'THE AVANT-GARDE',
    subTitle: 'TRADITION MEETS FUTURISM',
    duration: '1:30',
    visualTheme: 'avant_garde',
    narration: 'Wódka Polonia 1927 merges timeless luxury with digital sovereign systems. Each bottle stands as a futuristic monument—combining century-old distillation secrets with a cryptographic core, creating a liquid experience made for the visionaries of tomorrow.'
  }
];

export default function WatchFilmModal({
  isOpen,
  onClose,
  isMuted,
  onToggleMute,
}: WatchFilmModalProps) {
  const [activeCh, setActiveCh] = useState<Chapter>(STORY_CHAPTERS[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playProgress, setPlayProgress] = useState(0);

  // Simulate video playback progress
  useEffect(() => {
    let interval: any;
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setPlayProgress((prev) => {
          if (prev >= 100) {
            // Auto transition to next chapter or loop
            const currentIndex = STORY_CHAPTERS.findIndex(ch => ch.id === activeCh.id);
            const nextIndex = (currentIndex + 1) % STORY_CHAPTERS.length;
            setActiveCh(STORY_CHAPTERS[nextIndex]);
            return 0;
          }
          return prev + 1;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeCh, isOpen]);

  const handleChapterSelect = (ch: Chapter) => {
    setActiveCh(ch);
    setPlayProgress(0);
    setIsPlaying(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-lg"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-5xl overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red md:h-[80vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray z-10">
            <div className="flex items-center gap-2">
              <Eye className="h-4.5 w-4.5 text-brand-red animate-pulse" />
              <h2 className="font-display font-medium tracking-widest text-sm uppercase text-[#1C1C1C] font-bold">
                POLONIA CINEMA LABS
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Interactive Screen Layout */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
            
            {/* Left side: Simulated Video Canvas with dynamic CSS visualizations */}
            <div className="flex-1 bg-white flex flex-col relative justify-center items-center p-6 border-b md:border-b-0 md:border-r border-brand-border overflow-hidden group">
              
              {/* BACKLIGHT AMBIENCE GLOW based on visual chapter theme */}
              <div className={`absolute inset-0 opacity-10 filter blur-3xl transition-all duration-1000 ${
                activeCh.visualTheme === 'terroir' ? 'bg-amber-900' :
                activeCh.visualTheme === 'steel' ? 'bg-slate-700' :
                activeCh.visualTheme === 'spring' ? 'bg-cyan-900' : 'bg-brand-red'
              }`} />

              {/* Dynamic Animated Geometric CSS Artwork representing video loop */}
              <div className="w-full max-w-sm aspect-video rounded-none relative overflow-hidden bg-brand-gray border border-brand-border flex items-center justify-center z-10 shadow-md">
                
                {/* Horizontal scanning light grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

                {/* Simulated playback visual based on visual chapter theme */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCh.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {activeCh.visualTheme === 'terroir' && (
                      /* Mazovian winter field visualization */
                      <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-24 h-24 rounded-full border border-amber-600/20 bg-gradient-to-tr from-amber-700/10 to-transparent animate-pulse" />
                        <div className="absolute w-36 h-36 rounded-full border border-amber-600/10 bg-gradient-to-bl from-amber-700/5 to-transparent animate-pulse-slow" />
                        {/* Dynamic falling wheat spikes or linear wind lines */}
                        <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-amber-600/45 to-transparent rotate-12 absolute animate-pulse" />
                        <div className="w-40 h-0.5 bg-gradient-to-r from-transparent via-amber-700/35 to-transparent -rotate-12 absolute translate-y-4" />
                        <div className="font-mono text-[8px] text-amber-700/60 uppercase absolute bottom-2 font-bold">TERROIR SCANNER • ONLINE</div>
                      </div>
                    )}

                    {activeCh.visualTheme === 'steel' && (
                      /* Copper column / steel distillation towers */
                      <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-20 h-32 border-l border-r border-zinc-300 bg-gradient-to-b from-zinc-200 via-zinc-100 to-zinc-300 flex flex-col justify-around py-4 shadow-sm">
                          <div className="h-0.5 bg-brand-red/40 w-full animate-pulse" />
                          <div className="h-0.5 bg-zinc-400/30 w-full" />
                          <div className="h-0.5 bg-brand-red/50 w-full animate-pulse-slow" />
                        </div>
                        <div className="absolute w-28 h-28 rounded-full border border-zinc-400/20 bg-gradient-to-tr from-zinc-400/15 to-transparent animate-spin [animation-duration:15s]" />
                        <div className="font-mono text-[8px] text-zinc-500/80 uppercase absolute bottom-2 font-bold">DISTILLATION COLUMNS ACTIVE</div>
                      </div>
                    )}

                    {activeCh.visualTheme === 'spring' && (
                      /* Glacial spring limestone aquifer */
                      <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-28 h-28 rounded-full border border-cyan-500/30 bg-gradient-to-tr from-cyan-100 via-cyan-50 to-transparent animate-pulse" />
                        {/* Circular expanding waves representing artesian water ripples */}
                        <motion.div
                          animate={{ scale: [0.8, 1.4], opacity: [0.6, 0] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                          className="absolute w-16 h-16 rounded-full border border-cyan-400/40"
                        />
                        <motion.div
                          animate={{ scale: [0.6, 1.2], opacity: [0.8, 0] }}
                          transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut", delay: 0.8 }}
                          className="absolute w-12 h-12 rounded-full border border-cyan-500/30"
                        />
                        <div className="font-mono text-[8px] text-cyan-600/70 uppercase absolute bottom-2 font-bold">HYDRO STATS: CRySTAL GRADE 1A</div>
                      </div>
                    )}

                    {activeCh.visualTheme === 'avant_garde' && (
                      /* Russian constructivism red sun and bottle geometry */
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* Giant Red Sun */}
                        <div className="absolute w-24 h-24 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-brand-red/15 border border-brand-red/30 animate-pulse" />
                        </div>
                        {/* Sharp intersecting speed planes */}
                        <div className="w-40 h-2 bg-gradient-to-r from-transparent via-brand-red/30 to-transparent rotate-[35deg] absolute" />
                        <div className="w-48 h-1 bg-gradient-to-r from-transparent via-brand-red/20 to-transparent -rotate-[25deg] absolute" />
                        <div className="font-mono text-[8px] text-brand-red/70 uppercase absolute bottom-2 font-bold">CONSTRUCTIVIST AVANT-GARDE ACTIVE</div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Progress bar overlay at bottom of simulated screen */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-border">
                  <motion.div
                    className="h-full bg-brand-red"
                    style={{ width: `${playProgress}%` }}
                  />
                </div>

                {/* Hover Play/Pause button */}
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity z-20">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="h-12 w-12 rounded-none bg-brand-red text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
                  </button>
                </div>
              </div>

              {/* Video Player Controls Bar */}
              <div className="w-full max-w-sm flex items-center justify-between mt-4 bg-white border border-brand-border rounded-none p-3 z-10 text-xs text-[#1C1C1C]/70 font-mono shadow-sm">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-[#1C1C1C] transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-4 w-4 text-brand-red" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => setPlayProgress(0)}
                    className="hover:text-[#1C1C1C] transition-colors cursor-pointer"
                    title="Restart Sequence"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-[10px] text-[#1C1C1C]/50 font-bold">
                    {Math.floor((playProgress / 100) * 45)}s / {activeCh.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onToggleMute}
                    className="hover:text-[#1C1C1C] transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-brand-red" />}
                  </button>
                  <span className="text-[9px] uppercase tracking-widest text-brand-red font-bold animate-pulse">
                    {isPlaying ? '• STREAMING STORY' : 'PAUSED'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right side: Chapters index & Narration text */}
            <div className="w-full md:w-[360px] p-6 md:p-8 overflow-y-auto flex flex-col justify-between h-full bg-brand-gray">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-brand-red uppercase tracking-widest font-bold">
                    <BookOpen className="h-3 w-3" />
                    <span>STORY CHAPTERS</span>
                  </div>
                  <h3 className="font-serif italic text-2xl text-[#1C1C1C] font-bold leading-tight mt-2">
                    {activeCh.title}
                  </h3>
                  <p className="text-[10px] text-[#1C1C1C]/50 font-mono tracking-widest uppercase mt-1 font-bold">
                    {activeCh.subTitle}
                  </p>
                </div>

                {/* Chapters list */}
                <div className="space-y-2">
                  {STORY_CHAPTERS.map((ch, index) => {
                    const isActive = ch.id === activeCh.id;
                    return (
                      <button
                        key={ch.id}
                        onClick={() => handleChapterSelect(ch)}
                        className={`w-full flex items-center justify-between p-3 rounded-none border text-left transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-white border-brand-red text-[#1C1C1C] font-bold shadow-sm'
                            : 'bg-white/40 border-brand-border/60 hover:border-[#1C1C1C] text-[#1C1C1C]/60 hover:text-[#1C1C1C]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`font-mono text-[10px] font-bold ${isActive ? 'text-brand-red' : 'text-[#1C1C1C]/40'}`}>
                            0{index + 1}
                          </span>
                          <span className="font-display text-xs uppercase tracking-wider font-semibold">
                            {ch.title}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-[#1C1C1C]/40 font-bold">{ch.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Prose Narration box at bottom */}
              <div className="mt-8 border-t border-brand-border/40 pt-6">
                <blockquote className="text-xs text-[#1C1C1C]/80 italic leading-relaxed font-sans relative pl-3.5 border-l border-brand-red/40">
                  "{activeCh.narration}"
                </blockquote>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
