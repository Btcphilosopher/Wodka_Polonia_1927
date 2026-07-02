import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, ShieldCheck, HelpCircle, ArrowRight, Wallet, Calculator, Loader2 } from 'lucide-react';
import { WalletState } from '../types';

interface TokenUtilityModalProps {
  walletState: WalletState;
  onStakeTokens: (amount: number) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpenWallet: () => void;
}

export default function TokenUtilityModal({
  walletState,
  onStakeTokens,
  isOpen,
  onClose,
  onOpenWallet,
}: TokenUtilityModalProps) {
  const [stakeAmount, setStakeAmount] = useState<number>(1000);
  const [duration, setDuration] = useState<30 | 90 | 365>(365);
  const [isStaking, setIsStaking] = useState(false);
  const [stakeSuccess, setStakeSuccess] = useState(false);

  const getAPY = (days: number) => {
    if (days === 30) return 6.5;
    if (days === 90) return 9.8;
    return 14.5;
  };

  const apy = getAPY(duration);
  const estimatedReward = (stakeAmount * (apy / 100) * (duration / 365));

  const handleStake = (e: React.FormEvent) => {
    e.preventDefault();
    if (walletState.status !== 'connected') {
      onOpenWallet();
      return;
    }

    if (stakeAmount <= 0) {
      alert('Please enter a valid amount of $POLONIA to stake.');
      return;
    }

    setIsStaking(true);

    setTimeout(() => {
      setIsStaking(false);
      setStakeSuccess(true);
      onStakeTokens(stakeAmount);
      
      setTimeout(() => {
        setStakeSuccess(false);
      }, 4000);
    }, 2000);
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
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="relative w-full max-w-4xl h-[85vh] md:h-[75vh] overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-brand-red animate-pulse" />
              <div>
                <h2 className="font-display font-medium tracking-widest text-lg text-[#1C1C1C]">
                  $POLONIA TOKENOMICS & UTILITY
                </h2>
                <p className="text-[10px] text-[#1C1C1C]/60 font-mono tracking-wide mt-0.5 font-bold">
                  DAO GOVERNANCE • YIELD GENERATION • ECOSYSTEM MEMBERSHIP
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1.5 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left side: Information and Utilities */}
            <div className="space-y-6">
              <div>
                <span className="text-[9px] bg-brand-red/10 border border-brand-red/30 text-brand-red px-2.5 py-1 rounded-none font-mono uppercase tracking-widest font-bold">
                  Active Ecosystem Token
                </span>
                <h3 className="font-serif italic text-2xl text-[#1C1C1C] mt-3 font-bold leading-tight">
                  Ecosystem Dividends & Governance
                </h3>
                <p className="text-xs text-[#1C1C1C]/70 mt-2 leading-relaxed font-sans">
                  The $POLONIA utility token coordinates active community stewardship. Built on-chain, it acts as the primary access ticket for private distillation allocations, physical merchandise claims, and active proposal voting power inside the Polonia 1927 DAO.
                </p>
              </div>

              {/* Utility Grid */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 bg-white border border-brand-border p-3.5 rounded-none">
                  <div className="h-8 w-8 rounded-none bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red font-mono font-bold text-xs flex-shrink-0">
                    Ⅰ
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-xs text-[#1C1C1C] font-bold">DAO Governance Rights</h4>
                    <p className="text-[11px] text-[#1C1C1C]/70 mt-1 font-sans">Vote on future botanical blends, glass bottle visual concepts, and allocations of the community vault.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white border border-brand-border p-3.5 rounded-none">
                  <div className="h-8 w-8 rounded-none bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red font-mono font-bold text-xs flex-shrink-0">
                    Ⅱ
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-xs text-[#1C1C1C] font-bold">Sensory Gated Drops</h4>
                    <p className="text-[11px] text-[#1C1C1C]/70 mt-1 font-sans">Claim token-gated invitations to secret physical gatherings in Warsaw, Paris, and London.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white border border-brand-border p-3.5 rounded-none">
                  <div className="h-8 w-8 rounded-none bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red font-mono font-bold text-xs flex-shrink-0">
                    Ⅲ
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-xs text-[#1C1C1C] font-bold">Compound Yield Boosts</h4>
                    <p className="text-[11px] text-[#1C1C1C]/70 mt-1 font-sans">Lock tokens inside the liquidity vault to multiply secondary rewards and trigger faster NFT whitelist qualifications.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Staking Calculator Panel */}
            <div className="bg-brand-gray border border-brand-border rounded-none p-5 md:p-6 flex flex-col justify-between glow-box-red">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4.5 w-4.5 text-brand-red animate-pulse" />
                  <h3 className="font-display font-medium text-sm tracking-widest text-[#1C1C1C] uppercase font-bold">
                    DAO STAKING COMPASS
                  </h3>
                </div>

                {/* Staking Form */}
                <form onSubmit={handleStake} className="space-y-4 pt-2">
                  <div>
                    <label className="block text-[10px] font-mono text-[#1C1C1C]/60 mb-1.5 uppercase tracking-wider font-bold">
                      Staking Principal ($POLONIA)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={stakeAmount}
                        onChange={(e) => setStakeAmount(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full bg-white border border-brand-border focus:border-brand-red text-[#1C1C1C] font-mono text-sm p-3 pr-16 rounded-none outline-none transition-colors"
                      />
                      <span className="absolute right-3 top-3 font-display font-medium text-xs text-brand-red tracking-wider font-bold">
                        $PLN
                      </span>
                    </div>
                  </div>

                  {/* Lock Duration Buttons */}
                  <div>
                    <label className="block text-[10px] font-mono text-[#1C1C1C]/60 mb-2 uppercase tracking-wider font-bold">
                      Contract Lock-Up Period
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[30, 90, 365].map((days) => (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setDuration(days as any)}
                          className={`py-2.5 rounded-none border font-mono text-xs transition-all duration-300 cursor-pointer ${
                            duration === days
                              ? 'bg-brand-red border-brand-red text-white font-bold shadow-md'
                              : 'bg-white border-brand-border text-[#1C1C1C]/70 hover:border-[#1C1C1C]'
                          }`}
                        >
                          {days === 365 ? '1 Year' : `${days} Days`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Yield Breakdown */}
                  <div className="bg-white border border-brand-border p-4 rounded-none space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#1C1C1C]/60 font-mono font-bold">Vault APY Interest</span>
                      <span className="font-mono text-brand-red font-semibold">{apy}%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#1C1C1C]/60 font-mono font-bold">Accrual Term</span>
                      <span className="font-mono text-[#1C1C1C] font-semibold">{duration} Days</span>
                    </div>
                    <div className="h-[1px] bg-brand-border my-1" />
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#1C1C1C]/70 font-mono font-bold">Est. APY Dividend</span>
                      <span className="font-mono text-brand-red font-bold text-sm">
                        + {estimatedReward.toFixed(2)} $PLN
                      </span>
                    </div>
                  </div>

                  {/* Action or Wallet Connection */}
                  <div className="pt-2">
                    {walletState.status !== 'connected' ? (
                      <button
                        type="button"
                        onClick={onOpenWallet}
                        className="w-full py-3 bg-white border border-brand-border hover:border-[#1C1C1C] text-[#1C1C1C]/80 rounded-none font-display text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-bold"
                      >
                        <Wallet className="h-4 w-4 text-brand-red" />
                        CONNECT WALLET TO LOCK LIQUIDITY
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isStaking || stakeSuccess}
                        className="w-full py-3 bg-brand-red hover:bg-[#1C1C1C] text-white rounded-none font-display text-xs tracking-widest uppercase transition-all duration-300 shadow-md cursor-pointer"
                      >
                        {isStaking ? (
                          <div className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin text-white" />
                            Locking Tokens inside Contract...
                          </div>
                        ) : stakeSuccess ? (
                          'Tokens Locked Successfully!'
                        ) : (
                          'LOCK TOKENS IN SMART VAULT'
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Status footer / Staked state info */}
              <AnimatePresence>
                {stakeSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 p-3 bg-brand-red-glow border border-brand-red/40 rounded-none flex items-center gap-2.5 text-[10px] text-[#1C1C1C]"
                  >
                    <ShieldCheck className="h-4 w-4 text-brand-red flex-shrink-0" />
                    <span className="font-sans leading-relaxed">
                      Smart vault contract confirmed transaction. Staking index updated. Staked principal will generate compounding dividends immediately.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
