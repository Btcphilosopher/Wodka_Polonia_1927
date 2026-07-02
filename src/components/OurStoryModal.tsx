import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Compass, Shield, Award } from 'lucide-react';

interface OurStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OurStoryModal({ isOpen, onClose }: OurStoryModalProps) {
  if (!isOpen) return null;

  const timeline = [
    { year: '1927', title: 'The Founding', desc: 'Wódka Polonia is born during Warsaw\'s golden avant-garde era, creating a signature spirit for Europe\'s cultural visionaries.' },
    { year: '1945', title: 'Resilience & Fire', desc: 'The original distillery undergoes subterranean preservation during wartime, protecting our century-old rye strain from decay.' },
    { year: '1989', title: 'The Crystal Sourcing', desc: 'Geologists discover our deep-seated limestone artesian reserves, securing pure, mineral-weighted blending water.' },
    { year: '2026', title: 'The Futurist Convergence', desc: 'Wódka Polonia 1927 integrates digital smart contracts, marrying pristine traditional distilling with cryptographic authenticity.' },
  ];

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
          className="relative w-full max-w-4xl h-[85vh] md:h-[80vh] overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray z-10">
            <div className="flex items-center gap-2">
              <Compass className="h-4.5 w-4.5 text-brand-red animate-pulse" />
              <h2 className="font-display font-medium tracking-widest text-sm uppercase">
                POLONIA HERITAGE ARCHIVES
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
            {/* Top Row: Story intro */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-[9px] bg-brand-red/10 border border-brand-red/30 text-brand-red px-2 py-0.5 rounded-none font-mono uppercase tracking-widest font-bold">
                  Est. 1927 Warsaw
                </span>
                <h3 className="font-serif italic text-2xl text-[#1C1C1C] mt-3 leading-tight">
                  Polish by Heritage, <br /> Futuristic by Vision.
                </h3>
                <div className="h-0.5 bg-brand-red w-12 my-4" />
                <p className="text-xs text-[#1C1C1C]/80 leading-relaxed font-sans">
                  The year is 1927. The streets of Warsaw hum with architectural progress and artistic revolt. In this creative crucible, Wódka Polonia is founded—a spirit engineered not merely to satisfy, but to elevate Polish distilling into pure liquid sculpture.
                </p>
                <p className="text-xs text-[#1C1C1C]/80 leading-relaxed font-sans mt-3">
                  Today, we honor that timeless standard while taking a fearless leap forward. We believe true luxury is sovereign. By integrating cryptographic verification into each bottle, we protect our lineage and secure our collectors—merging classical heritage with a bold, decentralized مستقبل.
                </p>
              </div>

              {/* Decorative side quote */}
              <div className="bg-brand-gray border border-brand-border p-6 rounded-none text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-1 text-[8px] font-mono text-brand-red/20 uppercase select-none">SYSTEM ARCHIVE</div>
                <blockquote className="font-serif italic text-lg text-[#1C1C1C]">
                  "Tradition is not the worship of ashes, but the preservation of fire."
                </blockquote>
                <p className="text-[10px] text-brand-red font-mono uppercase mt-3 tracking-widest font-bold">— GUSTAV MAHLER</p>
                
                {/* Visual certifications */}
                <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-brand-border/40">
                  <div className="text-center">
                    <Shield className="h-4 w-4 text-brand-red mx-auto mb-1 animate-pulse" />
                    <span className="text-[9px] font-mono text-[#1C1C1C]/70 block uppercase">SECURE PROVENANCE</span>
                  </div>
                  <div className="text-center">
                    <Award className="h-4 w-4 text-brand-red mx-auto mb-1 animate-pulse" />
                    <span className="text-[9px] font-mono text-[#1C1C1C]/70 block uppercase">100% MAZURIAN RYE</span>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-4 w-4 text-brand-red mx-auto mb-1 animate-pulse" />
                    <span className="text-[9px] font-mono text-[#1C1C1C]/70 block uppercase">Est. 1927 STANDARD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Row */}
            <div className="border-t border-brand-border/40 pt-8">
              <h4 className="font-display font-medium text-xs text-[#1C1C1C] uppercase tracking-widest mb-6 text-center">CHRONICLES OF AUTHENTICITY</h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
                {timeline.map((item, index) => (
                  <div key={index} className="bg-white border border-brand-border hover:border-brand-red/40 transition-all p-4 rounded-none flex flex-col justify-between">
                    <div>
                      <span className="font-serif italic text-xl font-bold text-brand-red">{item.year}</span>
                      <h5 className="font-display font-medium text-xs text-[#1C1C1C] mt-1 uppercase tracking-wide">{item.title}</h5>
                      <p className="text-[11px] text-[#1C1C1C]/70 mt-2 leading-relaxed font-sans">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
