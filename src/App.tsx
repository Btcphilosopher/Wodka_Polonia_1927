import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Volume2, VolumeX, Shield, Users, TrendingUp, Lock, ArrowUpRight, Play, Globe } from 'lucide-react';
import { WalletState, ActiveModal } from './types';

// Modal imports
import WalletModal from './components/WalletModal';
import NFTModal from './components/NFTModal';
import TokenUtilityModal from './components/TokenUtilityModal';
import WatchFilmModal from './components/WatchFilmModal';
import DiscordModal from './components/DiscordModal';
import OurStoryModal from './components/OurStoryModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Audio state
  const [isMuted, setIsMuted] = useState(true);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);
  const [gainNode, setGainNode] = useState<GainNode | null>(null);

  // Web3 state
  const [wallet, setWallet] = useState<WalletState>({
    status: 'disconnected',
    address: null,
    balanceEth: 1.45, // realistic mock starting balance
    balancePolonia: 1927,
    provider: null
  });

  const handleConnectWallet = (address: string, provider: string) => {
    setWallet({
      status: 'connected',
      address,
      balanceEth: Math.random() * 2 + 1.2, // dynamic mock balance
      balancePolonia: 1927,
      provider
    });
  };

  const handleDisconnectWallet = () => {
    setWallet({
      status: 'disconnected',
      address: null,
      balanceEth: 0,
      balancePolonia: 0,
      provider: null
    });
  };

  const handleUpdateBalance = (ethCost: number, poloniaEarned: number) => {
    setWallet(prev => ({
      ...prev,
      balanceEth: Math.max(0, prev.balanceEth - ethCost),
      balancePolonia: prev.balancePolonia + poloniaEarned
    }));
  };

  const handleStakeTokens = (amount: number) => {
    setWallet(prev => ({
      ...prev,
      balancePolonia: Math.max(0, prev.balancePolonia - amount)
    }));
  };

  const toggleSound = () => {
    if (isMuted) {
      try {
        let ctx = audioCtx;
        if (!ctx) {
          ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          setAudioCtx(ctx);
        }
        
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        // Low elegant drone at 110Hz (A2 note)
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        
        // Very soft gain so it's not intrusive (0.02 volume)
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 1.5);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        
        setOscillator(osc);
        setGainNode(gain);
        setIsMuted(false);
      } catch (err) {
        console.warn('Audio context initialization failed', err);
        setIsMuted(false); // Fallback to let animation play
      }
    } else {
      if (oscillator && gainNode && audioCtx) {
        try {
          gainNode.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
          gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
          setTimeout(() => {
            oscillator.stop();
            oscillator.disconnect();
            gainNode.disconnect();
          }, 500);
        } catch (e) {}
      }
      setIsMuted(true);
    }
  };

  const truncateAddress = (addr: string) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <div className="min-h-screen bg-brand-dark text-[#1C1C1C] font-sans flex flex-col relative border-8 border-white">
      
      {/* GLOW EFFECT IN CENTER BACKDROP */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-red-glow filter blur-[150px] pointer-events-none opacity-40" />

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex flex-col select-none">
          <span className="font-mono text-[8px] tracking-[0.3em] text-[#1C1C1C]/60 font-medium">WÓDKA</span>
          <span className="font-serif font-bold tracking-[0.15em] text-lg text-[#1C1C1C] leading-none mt-0.5">POLONIA</span>
          <span className="font-mono text-[8px] tracking-[0.4em] text-brand-red font-semibold mt-0.5">1927</span>
        </div>

        {/* NAVIGATION DESKTOP */}
        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: 'HOME', action: () => setActiveModal('none') },
            { label: 'OUR STORY', action: () => setActiveModal('our_story') },
            { label: 'COLLECTION', action: () => setActiveModal('nfts') },
            { label: 'EXPERIENCE', action: () => setActiveModal('token_utility') },
            { label: 'JOURNAL', action: () => setActiveModal('discord') },
            { label: 'CONTACT', action: () => setActiveModal('contact') },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="text-xs font-display tracking-[0.2em] text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors relative py-1.5 group font-medium"
            >
              {item.label}
              {item.label === 'HOME' && activeModal === 'none' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red rounded-full" />
              )}
              {item.label !== 'HOME' && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* CONNECT WALLET OR PROFILE BUTTON */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveModal('wallet')}
            className={`hidden sm:flex items-center gap-2 py-2 px-5 rounded-none font-display text-[10px] tracking-[0.2em] uppercase font-bold transition-all duration-300 border ${
              wallet.status === 'connected'
                ? 'bg-brand-red/10 border-brand-red text-brand-red hover:bg-brand-red hover:text-white'
                : 'bg-white border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${wallet.status === 'connected' ? 'bg-green-500 animate-pulse' : 'bg-brand-red'}`} />
            {wallet.status === 'connected' && wallet.address ? truncateAddress(wallet.address) : 'CONNECT WALLET'}
          </button>

          {/* HAMBURGER FOR MOBILE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-brand-gray rounded-none border border-brand-border transition-all"
            aria-label="Toggle Mobile Menu"
          >
            <Menu className="h-5 w-5 text-[#1C1C1C]" />
          </button>
        </div>
      </header>

      {/* MOBILE DROP-DOWN MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-[75px] left-0 right-0 z-30 bg-brand-gray border-b border-brand-border p-6 flex flex-col gap-4 lg:hidden shadow-2xl"
          >
            {[
              { label: 'HOME', action: () => { setActiveModal('none'); setMobileMenuOpen(false); } },
              { label: 'OUR STORY', action: () => { setActiveModal('our_story'); setMobileMenuOpen(false); } },
              { label: 'COLLECTION', action: () => { setActiveModal('nfts'); setMobileMenuOpen(false); } },
              { label: 'EXPERIENCE', action: () => { setActiveModal('token_utility'); setMobileMenuOpen(false); } },
              { label: 'JOURNAL', action: () => { setActiveModal('discord'); setMobileMenuOpen(false); } },
              { label: 'CONTACT', action: () => { setActiveModal('contact'); setMobileMenuOpen(false); } },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="text-left font-display text-sm tracking-widest text-gray-300 hover:text-white py-2 border-b border-brand-border/30 last:border-none"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setActiveModal('wallet'); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-brand-red text-white text-xs font-display tracking-widest rounded-lg"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${wallet.status === 'connected' ? 'bg-green-400 animate-pulse' : 'bg-white'}`} />
              {wallet.status === 'connected' && wallet.address ? truncateAddress(wallet.address) : 'CONNECT WALLET'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER: HERO & BENTO GRID */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10 flex flex-col gap-12 relative">
        
        {/* DESKTOP SIDEBARS */}
        {/* Left Sidebar */}
        <div className="hidden xl:flex flex-col items-center justify-between absolute left-[-40px] top-10 bottom-10 py-12 select-none w-10">
          <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-[#1C1C1C]/50 origin-left -rotate-90 whitespace-nowrap">
            PREMIUM POLISH VODKA
          </span>
          <div className="h-20 w-[1px] bg-brand-border" />
          <div className="h-2 w-2 rounded-full border border-brand-red flex items-center justify-center">
            <div className="h-0.5 w-0.5 bg-brand-red rounded-full" />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden xl:flex flex-col items-center justify-between absolute right-[-40px] top-10 bottom-10 py-12 select-none w-10 font-mono text-[9px] text-[#1C1C1C]/50">
          <div className="flex flex-col gap-2 items-center">
            <span className="h-1 w-1 rounded-full bg-brand-red" />
            <span className="h-1 w-1 rounded-full bg-gray-400" />
            <span className="h-1 w-1 rounded-full bg-gray-400" />
          </div>
          <div className="flex flex-col gap-8 items-center origin-right rotate-90 whitespace-nowrap translate-y-12">
            <a href="#twitter" className="hover:text-[#1C1C1C] transition-colors tracking-widest uppercase">TWITTER</a>
            <a href="#discord" className="hover:text-[#1C1C1C] transition-colors tracking-widest uppercase">DISCORD</a>
            <a href="#instagram" className="hover:text-[#1C1C1C] transition-colors tracking-widest uppercase">INSTAGRAM</a>
          </div>
          <div className="flex flex-col items-center gap-1.5 mt-8">
            <span className="tracking-[0.2em] uppercase">SCROLL</span>
            <div className="h-4 w-[1px] bg-brand-red animate-bounce" />
          </div>
        </div>

        {/* MAIN HERO CONTAINER WITH CONSTRUCTIVIST ART */}
        <section className="w-full aspect-[21/9] rounded-xl overflow-hidden border border-brand-border bg-black/50 relative flex flex-col md:flex-row shadow-2xl glow-box-red">
          
          {/* BACKGROUND HERO ART BANNER (from generate_image) */}
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/polonia_hero_banner_1783003431556.jpg"
              alt="Wódka Polonia 1927 Hero Banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85 hover:scale-[1.01] transition-transform duration-1000"
            />
            {/* Dark film and vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
          </div>

          {/* HERO TEXT OVERLAYS (Responsive alignment) */}
          <div className="relative z-10 inset-0 w-full h-full flex flex-col md:flex-row items-stretch justify-between p-6 md:p-10 lg:p-12 gap-6 select-text">
            
            {/* Left Overlay Content */}
            <div className="flex-1 flex flex-col justify-between max-w-lg md:pr-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-gray-300 tracking-[0.2em] uppercase">EST.</span>
                  <div className="w-8 h-[1px] bg-brand-red/60" />
                  <span className="font-mono text-[10px] text-brand-red tracking-[0.2em] uppercase">1927</span>
                </div>
                
                <h1 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.0] -ml-1">
                  Polish by <br /> <span className="not-italic font-bold tracking-tighter text-brand-red">Heritage</span> <br />
                  Futuristic by <br /> <span className="not-italic font-bold tracking-tighter text-brand-red">Vision</span>
                </h1>
              </div>

              <div className="mt-8 space-y-4">
                <p className="font-mono text-xs text-gray-300 tracking-widest uppercase">
                  ULTRA PREMIUM VODKA • CRAFTED IN POLAND
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setActiveModal('our_story')}
                    className="group bg-white border border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white font-display text-[10px] tracking-[0.2em] uppercase font-bold px-5 py-3.5 transition-all duration-300 flex items-center gap-3"
                  >
                    DISCOVER OUR STORY
                    <span className="h-4 w-4 rounded bg-brand-red flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                      ‣
                    </span>
                  </button>
                  <button
                    onClick={() => setActiveModal('watch_film')}
                    className="flex items-center gap-2 hover:text-brand-red transition-all group py-2"
                  >
                    <div className="h-8 w-8 rounded-full border border-brand-border group-hover:border-brand-red flex items-center justify-center text-brand-red relative overflow-hidden bg-black/20">
                      <Play className="h-3 w-3 fill-brand-red translate-x-0.5" />
                      <div className="absolute inset-0 border border-brand-red rounded-full scale-100 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    </div>
                    <span className="font-display text-[10px] tracking-widest uppercase font-semibold text-white">
                      WATCH FILM
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Overlay Content */}
            <div className="flex-1 flex flex-col justify-between max-w-sm md:text-right md:items-end self-end md:self-auto mt-6 md:mt-0">
              <div className="hidden md:block space-y-3">
                <h2 className="font-display font-medium text-sm lg:text-base tracking-[0.15em] text-white uppercase max-w-xs ml-auto">
                  A VISION OF TRADITION AND INNOVATION
                </h2>
                <div className="w-12 h-[2px] bg-brand-red ml-auto" />
              </div>

              <div className="space-y-4 md:mt-12">
                <p className="text-xs text-gray-300 leading-relaxed max-w-xs md:ml-auto uppercase tracking-wide font-sans md:text-right">
                  Polonia 1927 is a celebration of Polish heritage and a bold step into the future. Crafted from the finest ingredients and distilled with precision.
                </p>
                
                <button
                  onClick={() => setActiveModal('nfts')}
                  className="group bg-brand-red hover:bg-[#1C1C1C] text-white font-display text-[10px] tracking-[0.2em] uppercase font-bold px-6 py-3.5 transition-all duration-300 flex items-center gap-3 md:ml-auto shadow-md"
                >
                  VIEW COLLECTION
                  <span className="group-hover:translate-x-1 transition-transform">‣</span>
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* SUB-HERO "A WEB3.0 EXPERIENCE" */}
        <section className="space-y-8 select-text">
          <div className="flex flex-col items-center text-center space-y-2">
            <h2 className="font-display font-medium tracking-[0.4em] text-xs sm:text-sm text-[#1C1C1C] uppercase">
              A WEB3.0 EXPERIENCE
            </h2>
            <div className="h-[2px] w-14 bg-brand-red" />
          </div>

          {/* BENTO GRID: 4 COLUMNS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: NFT Collection */}
            <div className="bg-brand-gray border border-brand-border hover:border-[#1C1C1C]/40 rounded-none p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:transform hover:-translate-y-1 group glow-box-red-hover">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-none bg-brand-red-glow border border-brand-red/25 flex items-center justify-center text-brand-red shadow-inner">
                  <Shield className="h-5 w-5 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-xs tracking-[0.15em] text-[#1C1C1C] uppercase">
                    OWN A PIECE OF HISTORY
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-sans">
                    Collect limited edition NFT bottles and unlock exclusive physical rewards and allocations.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('nfts')}
                className="font-display text-[10px] tracking-[0.2em] font-bold text-brand-red hover:text-[#1C1C1C] transition-colors flex items-center gap-1.5 uppercase mt-2 text-left cursor-pointer"
              >
                EXPLORE NFTS
                <span className="group-hover:translate-x-1 transition-transform">‣</span>
              </button>
            </div>

            {/* Card 2: Discord Community */}
            <div className="bg-brand-gray border border-brand-border hover:border-[#1C1C1C]/40 rounded-none p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:transform hover:-translate-y-1 group glow-box-red-hover">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-none bg-brand-red-glow border border-brand-red/25 flex items-center justify-center text-brand-red shadow-inner">
                  <Users className="h-5 w-5 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-xs tracking-[0.15em] text-[#1C1C1C] uppercase">
                    JOIN THE COMMUNITY
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-sans">
                    Become part of a global community of visionaries, distillers, and elite Web3 collectors.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('discord')}
                className="font-display text-[10px] tracking-[0.2em] font-bold text-brand-red hover:text-[#1C1C1C] transition-colors flex items-center gap-1.5 uppercase mt-2 text-left cursor-pointer"
              >
                JOIN DISCORD
                <span className="group-hover:translate-x-1 transition-transform">‣</span>
              </button>
            </div>

            {/* Card 3: Token Utility */}
            <div className="bg-brand-gray border border-brand-border hover:border-[#1C1C1C]/40 rounded-none p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:transform hover:-translate-y-1 group glow-box-red-hover">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-none bg-brand-red-glow border border-brand-red/25 flex items-center justify-center text-brand-red shadow-inner">
                  <TrendingUp className="h-5 w-5 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-xs tracking-[0.15em] text-[#1C1C1C] uppercase">
                    TOKEN UTILITY
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-sans">
                    $POLONIA token holders enjoy exclusive access to smart vault staking yields and voting power.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('token_utility')}
                className="font-display text-[10px] tracking-[0.2em] font-bold text-brand-red hover:text-[#1C1C1C] transition-colors flex items-center gap-1.5 uppercase mt-2 text-left cursor-pointer"
              >
                LEARN MORE
                <span className="group-hover:translate-x-1 transition-transform">‣</span>
              </button>
            </div>

            {/* Card 4: Exclusive Access */}
            <div className="bg-brand-gray border border-brand-border hover:border-[#1C1C1C]/40 rounded-none p-6 flex flex-col justify-between gap-6 transition-all duration-300 hover:transform hover:-translate-y-1 group glow-box-red-hover">
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-none bg-brand-red-glow border border-brand-red/25 flex items-center justify-center text-brand-red shadow-inner">
                  <Lock className="h-5 w-5 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-xs tracking-[0.15em] text-[#1C1C1C] uppercase">
                    EXCLUSIVE ACCESS
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-sans">
                    Token-gated physical events, private reserve releases, and sovereign sensory experiences.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('wallet')}
                className="font-display text-[10px] tracking-[0.2em] font-bold text-brand-red hover:text-[#1C1C1C] transition-colors flex items-center gap-1.5 uppercase mt-2 text-left cursor-pointer"
              >
                {wallet.status === 'connected' ? 'MANAGE WALLET' : 'CONNECT WALLET'}
                <span className="group-hover:translate-x-1 transition-transform">‣</span>
              </button>
            </div>

          </div>
        </section>
      </main>

      {/* FOOTER BAR */}
      <footer className="border-t border-[#1C1C1C] bg-[#1C1C1C] text-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
        {/* Left footer: sound waves & language dropdown */}
        <div className="flex items-center gap-4 select-none">
          <div className="flex items-center gap-1 cursor-pointer group" onClick={() => setActiveModal('contact')}>
            <Globe className="h-3.5 w-3.5 text-white/60 group-hover:text-brand-red transition-colors" />
            <span className="font-display text-[10px] tracking-widest text-white/80 font-bold group-hover:text-white transition-colors">EN</span>
            <span className="text-[8px] text-white/40">▼</span>
          </div>
          
          {/* Animated sound waves */}
          <div className="flex items-end gap-[3px] h-3.5 w-8 px-1" title={isMuted ? 'Ambient Synth Muted' : 'Ambient Synth Playing'}>
            {[1, 2, 3, 4, 5].map((bar) => (
              <span
                key={bar}
                className="w-[2.5px] bg-brand-red rounded-full origin-bottom"
                style={{
                  height: '100%',
                  animation: isMuted ? 'none' : 'soundwave 1.2s ease-in-out infinite alternate',
                  animationDelay: `${bar * 0.15}s`,
                  transform: isMuted ? 'scaleY(0.2)' : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Center footer: mock copyright/developer note hidden or aesthetic only */}
        <span className="font-mono text-[8px] text-white/40 tracking-widest select-none">
          POLONIA SECURE SOVEREIGN NETWORK • © 1927 - 2026
        </span>

        {/* Right footer: Sound toggler */}
        <button
          onClick={toggleSound}
          className="flex items-center gap-2 text-[10px] font-display tracking-[0.2em] text-white/70 hover:text-white transition-colors font-bold select-none py-1.5 px-4 border border-white/20 hover:border-brand-red rounded-none bg-white/5"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-white/50" />
              SOUND OFF
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-brand-red animate-pulse" />
              SOUND ON
            </>
          )}
        </button>
      </footer>

      {/* WEB3 & STORY SUB-MODAL SWITCHES */}
      <WalletModal
        walletState={wallet}
        onConnect={handleConnectWallet}
        onDisconnect={handleDisconnectWallet}
        isOpen={activeModal === 'wallet'}
        onClose={() => setActiveModal('none')}
      />

      <NFTModal
        walletState={wallet}
        onUpdateBalance={handleUpdateBalance}
        isOpen={activeModal === 'nfts'}
        onClose={() => setActiveModal('none')}
        onOpenWallet={() => setActiveModal('wallet')}
      />

      <TokenUtilityModal
        walletState={wallet}
        onStakeTokens={handleStakeTokens}
        isOpen={activeModal === 'token_utility'}
        onClose={() => setActiveModal('none')}
        onOpenWallet={() => setActiveModal('wallet')}
      />

      <WatchFilmModal
        isOpen={activeModal === 'watch_film'}
        onClose={() => setActiveModal('none')}
        isMuted={isMuted}
        onToggleMute={toggleSound}
      />

      <DiscordModal
        isOpen={activeModal === 'discord'}
        onClose={() => setActiveModal('none')}
      />

      <OurStoryModal
        isOpen={activeModal === 'our_story'}
        onClose={() => setActiveModal('none')}
      />

      <ContactModal
        isOpen={activeModal === 'contact'}
        onClose={() => setActiveModal('none')}
      />

    </div>
  );
}
