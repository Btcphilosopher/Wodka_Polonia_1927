import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, X, CheckCircle2, Loader2, Info, Copy, LogOut, Check } from 'lucide-react';
import { WalletState } from '../types';

interface WalletModalProps {
  walletState: WalletState;
  onConnect: (address: string, provider: string) => void;
  onDisconnect: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const WALLET_PROVIDERS = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect using your MetaMask browser extension or mobile app.',
    popular: true,
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    icon: '🛡️',
    description: 'Secure custody and Web3 exploration using Coinbase.',
    popular: false,
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '⚡',
    description: 'Scan a QR code with any mobile Web3 wallet to connect.',
    popular: true,
  },
  {
    id: 'ledger',
    name: 'Ledger Live',
    icon: '🔒',
    description: 'Connect directly to your Ledger hardware security device.',
    popular: false,
  },
];

export default function WalletModal({
  walletState,
  onConnect,
  onDisconnect,
  isOpen,
  onClose,
}: WalletModalProps) {
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [customAddress, setCustomAddress] = useState('');
  const [step, setStep] = useState<'select' | 'custom' | 'connecting'>('select');
  const [copied, setCopied] = useState(false);

  const handleSelectProvider = (providerId: string) => {
    setConnectingId(providerId);
    setStep('connecting');

    // Simulate connecting sequence
    setTimeout(() => {
      // Generate a realistic random Ethereum address
      const randomHex = Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      const mockAddress = `0x${randomHex.substring(0, 4)}...${randomHex.substring(36)}`;
      const providerName = WALLET_PROVIDERS.find(p => p.id === providerId)?.name || 'Web3';
      
      onConnect(`0x${randomHex}`, providerName);
      setConnectingId(null);
      setStep('select');
      onClose();
    }, 1800);
  };

  const handleConnectCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAddress.startsWith('0x') || customAddress.length < 10) {
      alert('Please enter a valid Ethereum address starting with 0x');
      return;
    }
    onConnect(customAddress, 'Custom Address');
    setStep('select');
    setCustomAddress('');
    onClose();
  };

  const handleCopyAddress = () => {
    if (walletState.address) {
      navigator.clipboard.writeText(walletState.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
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
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-md overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray">
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-brand-red animate-pulse" />
              <h2 className="font-display font-medium tracking-wide text-lg">
                {walletState.status === 'connected' ? 'WALLET ACTIVE' : 'CONNECT WALLET'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            {/* Connected State */}
            {walletState.status === 'connected' && walletState.address && (
              <div className="space-y-6">
                <div className="rounded-none bg-brand-gray border border-brand-border p-4 flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-brand-red-glow border border-brand-red flex items-center justify-center text-brand-red">
                    <CheckCircle2 className="h-7 w-7 animate-bounce" />
                  </div>
                  <div>
                    <p className="text-xs text-[#1C1C1C]/60 font-mono font-bold">CONNECTED PROVIDER</p>
                    <p className="font-display font-medium text-[#1C1C1C]">{walletState.provider}</p>
                  </div>

                  <div className="w-full pt-2 flex items-center justify-between bg-white rounded-none px-3 py-2 border border-brand-border">
                    <span className="text-xs text-[#1C1C1C]/60 font-mono font-bold">ADDRESS</span>
                    <div className="flex items-center gap-1">
                      <span className="font-mono text-xs text-[#1C1C1C]/80">
                        {`${walletState.address.substring(0, 6)}...${walletState.address.substring(walletState.address.length - 4)}`}
                      </span>
                      <button
                        onClick={handleCopyAddress}
                        className="p-1 hover:bg-[#1C1C1C]/5 rounded-none text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-all"
                        title="Copy Address"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Balances */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-brand-border rounded-none p-3">
                    <p className="text-[10px] text-[#1C1C1C]/60 font-mono font-bold">WALLET ETH</p>
                    <p className="font-display font-semibold text-lg text-[#1C1C1C]">
                      {walletState.balanceEth.toFixed(4)} <span className="text-xs font-normal text-[#1C1C1C]/60">ETH</span>
                    </p>
                  </div>
                  <div className="bg-brand-red-glow border border-brand-red/30 rounded-none p-3">
                    <p className="text-[10px] text-brand-red font-mono font-bold">STAKED POLONIA</p>
                    <p className="font-display font-semibold text-lg text-brand-red">
                      {walletState.balancePolonia.toLocaleString()} <span className="text-xs font-normal text-brand-red/80">$PLN</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onDisconnect();
                    onClose();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-brand-border hover:border-brand-red text-brand-red rounded-none font-display text-sm tracking-widest hover:bg-brand-red hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  DISCONNECT WALLET
                </button>
              </div>
            )}

            {/* Selection State */}
            {walletState.status !== 'connected' && step === 'select' && (
              <div className="space-y-4">
                <p className="text-xs text-[#1C1C1C]/70 font-sans leading-relaxed">
                  Select your preferred Web3 wallet connection standard. Connecting your wallet authorizes you to view token-gated drops, mint NFTs, and explore staking utilities.
                </p>

                <div className="space-y-2">
                  {WALLET_PROVIDERS.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => handleSelectProvider(provider.id)}
                      className="w-full flex items-center justify-between p-3 bg-white hover:bg-brand-gray border border-brand-border hover:border-[#1C1C1C]/50 rounded-none group transition-all duration-200 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{provider.icon}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-medium text-sm text-[#1C1C1C]/80 group-hover:text-[#1C1C1C]">
                              {provider.name}
                            </span>
                            {provider.popular && (
                              <span className="text-[9px] bg-brand-red/10 border border-brand-red/20 text-brand-red px-1.5 py-0.5 rounded-none uppercase font-mono tracking-widest font-bold">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#1C1C1C]/60 mt-0.5 max-w-[280px] line-clamp-1 font-sans">
                            {provider.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-[#1C1C1C]/40 group-hover:text-brand-red transition-colors font-mono text-xs">➔</span>
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setStep('custom')}
                    className="w-full text-center text-xs text-[#1C1C1C]/70 hover:text-brand-red font-mono transition-colors cursor-pointer"
                  >
                    — OR ENTER CUSTOM PUBLIC KEY —
                  </button>
                </div>
              </div>
            )}

            {/* Custom Key State */}
            {walletState.status !== 'connected' && step === 'custom' && (
              <form onSubmit={handleConnectCustom} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#1C1C1C]/70 mb-2 uppercase tracking-wider font-bold">
                    Ethereum Public Address
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    className="w-full bg-white border border-brand-border focus:border-brand-red text-[#1C1C1C] text-sm font-mono p-3 rounded-none outline-none transition-colors"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('select')}
                    className="flex-1 py-3 bg-white border border-brand-border text-[#1C1C1C]/80 rounded-none font-display text-xs tracking-wider hover:bg-brand-gray transition-colors cursor-pointer"
                  >
                    BACK
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-brand-red text-white rounded-none font-display text-xs tracking-wider hover:bg-[#1C1C1C] transition-colors shadow-md cursor-pointer"
                  >
                    CONNECT
                  </button>
                </div>
              </form>
            )}

            {/* Connecting Screen */}
            {walletState.status !== 'connected' && step === 'connecting' && (
              <div className="flex flex-col items-center justify-center py-10 space-y-4">
                <div className="relative flex items-center justify-center">
                  <Loader2 className="h-16 w-16 text-brand-red animate-spin" />
                  <Wallet className="h-6 w-6 text-[#1C1C1C] absolute" />
                </div>
                <div className="text-center">
                  <h3 className="font-display font-medium text-[#1C1C1C] tracking-widest text-sm uppercase">
                    Authorizing Connection
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/60 mt-1 font-mono">
                    Awaiting signatures from {WALLET_PROVIDERS.find(p => p.id === connectingId)?.name || 'wallet'}...
                  </p>
                </div>
                <div className="bg-brand-gray border border-brand-border rounded-none px-3 py-2 flex items-center gap-2 max-w-xs text-center">
                  <Info className="h-3.5 w-3.5 text-brand-red flex-shrink-0" />
                  <span className="text-[10px] text-[#1C1C1C]/70 leading-tight">
                    Confirm the connection dialog in your external app. Wódka Polonia will never ask for keys.
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
