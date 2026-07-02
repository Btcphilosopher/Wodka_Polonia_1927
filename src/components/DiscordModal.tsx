import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Users, MessagesSquare, Send, ShieldAlert, Sparkles, Check } from 'lucide-react';

interface DiscordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  role: 'Vanguard' | 'Alchemist' | 'Zenith' | 'Citizen';
  roleColor: string;
  content: string;
  timestamp: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm_1',
    user: 'Krzysztof_PL',
    avatar: '🥃',
    role: 'Vanguard',
    roleColor: 'text-amber-400',
    content: 'Unbelievable aesthetic on the Constructivist Zenith NFT! Reminds me of avant-garde museum exhibitions in Lodz.',
    timestamp: '12:04 PM'
  },
  {
    id: 'm_2',
    user: '0xCygnus',
    avatar: '🪐',
    role: 'Alchemist',
    roleColor: 'text-purple-400',
    content: 'Just locked 5,000 $POLONIA in the 365-day smart vault. That 14.5% APY is exceptional for compounding voting power!',
    timestamp: '12:05 PM'
  },
  {
    id: 'm_3',
    user: 'Hana_M',
    avatar: '🎨',
    role: 'Zenith',
    roleColor: 'text-red-400',
    content: 'Will there be physical bottles shipped for the Legendary owners? I heard rumors about a private tasting event in Warsaw.',
    timestamp: '12:06 PM'
  },
  {
    id: 'm_4',
    user: 'Web3_Sovereign',
    avatar: '⚡',
    role: 'Citizen',
    roleColor: 'text-gray-400',
    content: 'Indeed! Yes Hana, physical redemptions for Legendary tiers are gated. It will be authenticated using smart contract signatures in real life.',
    timestamp: '12:08 PM'
  }
];

const STREAMING_COMPANIES = [
  "Does anyone know if the DAO proposal #4 for botanical infusion is passing?",
  "Love the dark constructivist design of this page, matches the liquid spirit.",
  "Distilled five times is no joke, the physical bottle must be extremely smooth.",
  "Just joined! Claimed my Futurist Citizen role in seconds, extremely clean authentication flow.",
  "Greetings from Krakow! Staked some $POLONIA and minted my cybernetic bottle.",
  "Web3 done right. Fully on-chain heritage combined with traditional distiller secrets."
];

const USERS_POOL = [
  { name: "Szymon_Distill", avatar: "🌾", role: "Alchemist", roleColor: "text-purple-400" },
  { name: "Luna_0x", avatar: "🌙", role: "Citizen", roleColor: "text-gray-400" },
  { name: "Jan_1927", avatar: "⌛", role: "Vanguard", roleColor: "text-amber-400" },
  { name: "Astral_Spirit", avatar: "✨", role: "Zenith", roleColor: "text-red-400" }
];

export default function DiscordModal({ isOpen, onClose }: DiscordModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [roleClaimed, setRoleClaimed] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Simulate community chat messages coming in periodically
  useEffect(() => {
    let interval: any;
    if (isOpen) {
      interval = setInterval(() => {
        const randomUser = USERS_POOL[Math.floor(Math.random() * USERS_POOL.length)];
        const randomText = STREAMING_COMPANIES[Math.floor(Math.random() * STREAMING_COMPANIES.length)];
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const newMessage: ChatMessage = {
          id: `m_${Date.now()}`,
          user: randomUser.name,
          avatar: randomUser.avatar,
          role: randomUser.role as any,
          roleColor: randomUser.roleColor,
          content: randomText,
          timestamp: timeNow
        };
        
        setMessages(prev => [...prev, newMessage]);
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = {
      id: `m_user_${Date.now()}`,
      user: 'You (Futurist)',
      avatar: '👑',
      role: roleClaimed ? 'Zenith' : 'Citizen',
      roleColor: roleClaimed ? 'text-red-400' : 'text-gray-400',
      content: inputText,
      timestamp: timeNow
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
  };

  const handleClaimRole = () => {
    setIsClaiming(true);
    setTimeout(() => {
      setIsClaiming(false);
      setRoleClaimed(true);
    }, 1500);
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
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl h-[85vh] md:h-[75vh] overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray z-10">
            <div className="flex items-center gap-3">
              <MessagesSquare className="h-5 w-5 text-brand-red animate-pulse" />
              <div>
                <h2 className="font-display font-medium tracking-widest text-base uppercase text-[#1C1C1C]">
                  WÓDKA POLONIA COMM-UNIT
                </h2>
                <p className="text-[10px] text-[#1C1C1C]/60 font-mono tracking-widest uppercase mt-0.5 font-bold">
                  DECENTRALIZED CHAT LABORATORY • ENCRYPTED COMMUNITY
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Left Column: Stats & Role Claim */}
            <div className="w-full md:w-[280px] p-6 border-b md:border-b-0 md:border-r border-brand-border/60 bg-brand-gray flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <h3 className="font-display font-medium text-xs text-[#1C1C1C]/70 tracking-wider uppercase font-bold">COMMUNITY INTEL</h3>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="bg-white border border-brand-border p-2.5 rounded-none">
                      <p className="text-[9px] text-[#1C1C1C]/60 font-mono font-bold">ONLINE CITIZENS</p>
                      <p className="font-display font-semibold text-sm text-green-600 flex items-center gap-1.5 mt-0.5">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        1,927
                      </p>
                    </div>
                    <div className="bg-white border border-brand-border p-2.5 rounded-none">
                      <p className="text-[9px] text-[#1C1C1C]/60 font-mono font-bold">TOTAL WALLETS</p>
                      <p className="font-display font-semibold text-sm text-[#1C1C1C] mt-0.5">12,403</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="font-display font-medium text-[10px] text-[#1C1C1C]/70 tracking-wider uppercase font-bold">VERIFIED CITIZENS</h4>
                  <p className="text-xs text-[#1C1C1C]/70 leading-relaxed font-sans">
                    Unlock exclusive channels inside the Discord community. Verification maps your smart contract holdings to secure cryptographic roles.
                  </p>
                </div>
              </div>

              {/* Role Claim Box */}
              <div className="mt-6 bg-white border border-brand-border p-4 rounded-none space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brand-red animate-pulse" />
                  <span className="font-display font-medium text-xs text-[#1C1C1C] font-bold">CITIZENSHIP CARD</span>
                </div>
                
                {roleClaimed ? (
                  <div className="bg-brand-red-glow border border-brand-red/30 p-2.5 rounded-none text-center">
                    <Check className="h-5 w-5 text-brand-red mx-auto mb-1 animate-bounce" />
                    <p className="font-display font-semibold text-[11px] text-[#1C1C1C] tracking-wider">FUTURIST CITIZEN ROLE ACTIVE</p>
                    <p className="text-[9px] text-[#1C1C1C]/60 font-mono mt-0.5">Verified on-chain signature.</p>
                  </div>
                ) : (
                  <button
                    onClick={handleClaimRole}
                    disabled={isClaiming}
                    className="w-full py-2.5 bg-brand-red hover:bg-[#1C1C1C] text-white font-display text-[10px] font-bold tracking-widest rounded-none transition-all duration-300 shadow-md cursor-pointer"
                  >
                    {isClaiming ? 'VERIFYING...' : 'CLAIM CITIZEN ROLE'}
                  </button>
                )}
                
                <span className="text-[9px] text-[#1C1C1C]/60 font-mono block text-center font-bold">
                  Requires 1+ $POLONIA balance
                </span>
              </div>
            </div>

            {/* Right Column: Encrypted Chat Stream */}
            <div className="flex-1 flex flex-col bg-brand-dark">
              {/* Chat messages viewport */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((m) => (
                  <div key={m.id} className="flex items-start gap-3 border-b border-brand-border/10 pb-3 group hover:bg-black/[0.01] px-2 rounded-none transition-colors">
                    <span className="text-xl bg-brand-gray h-8 w-8 rounded-none flex items-center justify-center border border-brand-border">{m.avatar}</span>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-semibold text-xs text-[#1C1C1C]">{m.user}</span>
                        <span className={`text-[8px] uppercase tracking-widest font-mono font-bold border border-brand-border px-1.5 py-0.5 rounded-none bg-brand-gray text-[#1C1C1C]/60`}>
                          {m.role}
                        </span>
                        <span className="text-[9px] text-[#1C1C1C]/40 font-mono">{m.timestamp}</span>
                      </div>
                      <p className="text-xs text-[#1C1C1C]/80 mt-1 leading-relaxed font-sans select-text">
                        {m.content}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} className="border-t border-brand-border/60 p-4 bg-brand-gray flex gap-2">
                <input
                  type="text"
                  placeholder="Inscribe a message onto the community ledger..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-white border border-brand-border/80 focus:border-brand-red text-xs text-[#1C1C1C] p-3.5 rounded-none outline-none transition-colors font-sans"
                />
                <button
                  type="submit"
                  className="px-4 bg-brand-red hover:bg-[#1C1C1C] text-white rounded-none flex items-center justify-center transition-colors shadow-md cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
