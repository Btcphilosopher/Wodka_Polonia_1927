import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Flame, Loader2, Sparkles, Check, ChevronRight, HelpCircle } from 'lucide-react';
import { WalletState, NFTItem } from '../types';

interface NFTModalProps {
  walletState: WalletState;
  onUpdateBalance: (ethCost: number, poloniaEarned: number) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpenWallet: () => void;
}

const NFT_COLLECTION: NFTItem[] = [
  {
    id: 'nft_1',
    name: 'The Constructivist Zenith',
    edition: '043 / 127',
    rarity: 'Legendary',
    priceEth: 0.1927,
    pricePolonia: 1927,
    image: '/src/assets/images/nft_constructivist_zenith_1783003490094.jpg',
    description: 'An exquisite digital monument celebrating the avant-garde constructivist heritage. Melds dynamic angular structures, raw concrete texturing, and sharp crimson light vectors into an elite architectural vessel.',
    mintedCount: 43,
    totalLimit: 127,
    attributes: [
      { trait_type: 'Vessel Style', value: 'Constructivist Vitrine' },
      { trait_type: 'Red Sun Gradient', value: 'Crimson Radiant' },
      { trait_type: 'Liquid Purity', value: '99.9% Quantum Filtered' },
      { trait_type: 'DAO Voting Power', value: '500 Votes' },
    ]
  },
  {
    id: 'nft_2',
    name: 'The Cybernetic Alchemist',
    edition: '189 / 500',
    rarity: 'Epic',
    priceEth: 0.0800,
    pricePolonia: 800,
    image: '/src/assets/images/nft_cybernetic_alchemist_1783003505239.jpg',
    description: 'An obsidian masterpiece inscribed with glowing superconducting circuits. Represents the synthesis of modern algorithmic luxury, smart contracts, and deep, dark molecular refinement.',
    mintedCount: 189,
    totalLimit: 500,
    attributes: [
      { trait_type: 'Vessel Style', value: 'Obsidian Smart Bottle' },
      { trait_type: 'Circuits Color', value: 'Neon Super-Red' },
      { trait_type: 'Liquid Purity', value: '98.5% Distilled' },
      { trait_type: 'DAO Voting Power', value: '200 Votes' },
    ]
  },
  {
    id: 'nft_3',
    name: 'The Heritage Vanguard',
    edition: '612 / 1000',
    rarity: 'Rare',
    priceEth: 0.0400,
    pricePolonia: 400,
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=600&auto=format&fit=crop', // Elegant crystal aesthetics
    description: 'A tribute to the original 1927 distillation house. Features classical luxury glass geometry combined with modern liquid-gated smart contracts.',
    mintedCount: 612,
    totalLimit: 1000,
    attributes: [
      { trait_type: 'Vessel Style', value: 'Classical Polish Decanter' },
      { trait_type: 'Sun Accent', value: 'Brushed Platinum' },
      { trait_type: 'Liquid Purity', value: '96.2% Traditional' },
      { trait_type: 'DAO Voting Power', value: '100 Votes' },
    ]
  }
];

export default function NFTModal({
  walletState,
  onUpdateBalance,
  isOpen,
  onClose,
  onOpenWallet,
}: NFTModalProps) {
  const [selectedNft, setSelectedNft] = useState<NFTItem | null>(null);
  const [mintState, setMintState] = useState<'idle' | 'approving' | 'minting' | 'success'>('idle');
  const [txHash, setTxHash] = useState('');
  const [mintedList, setMintedList] = useState<string[]>([]);

  const handleSelectNft = (nft: NFTItem) => {
    setSelectedNft(nft);
    setMintState('idle');
  };

  const handleMint = () => {
    if (walletState.status !== 'connected') {
      onOpenWallet();
      return;
    }

    if (!selectedNft) return;

    if (walletState.balanceEth < selectedNft.priceEth) {
      alert(`Insufficient funds. This NFT costs ${selectedNft.priceEth} ETH. Your balance is ${walletState.balanceEth.toFixed(4)} ETH.`);
      return;
    }

    // Step 1: Approving
    setMintState('approving');

    setTimeout(() => {
      // Step 2: Minting in blockchain
      setMintState('minting');
      
      // Generate transaction hash
      const randomHex = Array.from({ length: 64 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      setTxHash(`0x${randomHex.substring(0, 10)}...${randomHex.substring(58)}`);

      setTimeout(() => {
        // Step 3: Success
        setMintState('success');
        setMintedList(prev => [...prev, selectedNft.id]);
        
        // Update user balance in parent
        onUpdateBalance(selectedNft.priceEth, selectedNft.pricePolonia);
      }, 2000);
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
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="relative w-full max-w-5xl h-[85vh] md:h-[80vh] overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-brand-red animate-pulse" />
              <div>
                <h2 className="font-display font-medium tracking-widest text-lg text-[#1C1C1C]">
                  POLONIA COVETED COLLECTIBLES
                </h2>
                <p className="text-[10px] text-[#1C1C1C]/60 font-mono tracking-wide mt-0.5 font-bold">
                  EXCLUSIVE CRYPTO ART BOTTLES • ERC-721 DIGITAL HERITAGE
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

          {/* Main Body Grid */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-8">
            {/* Left Column: List or Detail */}
            <div className="w-full md:w-3/5 flex flex-col h-full justify-between">
              {!selectedNft ? (
                // Catalog View
                <div className="space-y-6">
                  <div className="bg-brand-gray border border-brand-border rounded-none p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="max-w-md">
                      <span className="text-[9px] bg-brand-red/10 border border-brand-red/30 text-brand-red px-2 py-0.5 rounded-none uppercase font-mono tracking-widest font-bold">
                        Web3 Gated Drops
                      </span>
                      <h3 className="font-display font-medium text-base text-[#1C1C1C] mt-2">
                        Collect Premium Liquid Tokens
                      </h3>
                      <p className="text-xs text-[#1C1C1C]/70 mt-1 font-sans">
                        Each Polonia NFT is backed by unique smart contract attributes, granting holder-only access to physical distillations, sensory events, and the $POLONIA DAO.
                      </p>
                    </div>
                    {walletState.status === 'connected' ? (
                      <div className="bg-white border border-brand-border rounded-none px-3 py-2 text-right">
                        <p className="text-[9px] text-[#1C1C1C]/50 font-mono font-bold">CONNECTED WALLET</p>
                        <p className="font-mono text-xs text-brand-red font-medium">
                          {walletState.address ? `${walletState.address.substring(0, 6)}...${walletState.address.substring(walletState.address.length - 4)}` : ''}
                        </p>
                      </div>
                    ) : (
                      <button
                        onClick={onOpenWallet}
                        className="py-2.5 px-4 bg-brand-red hover:bg-[#1C1C1C] text-white font-display text-xs tracking-widest rounded-none transition-colors cursor-pointer"
                      >
                        CONNECT WALLET
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {NFT_COLLECTION.map((nft) => {
                      const isMinted = mintedList.includes(nft.id);
                      return (
                        <div
                          key={nft.id}
                          onClick={() => handleSelectNft(nft)}
                          className="group cursor-pointer rounded-none overflow-hidden border border-brand-border bg-white hover:border-[#1C1C1C] transition-all duration-300 flex flex-col hover:transform hover:-translate-y-1"
                        >
                          <div className="aspect-square relative overflow-hidden bg-brand-gray flex items-center justify-center">
                            <img
                              src={nft.image}
                              alt={nft.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-2 left-2">
                              <span className={`text-[8px] uppercase tracking-widest font-mono font-bold px-2 py-0.5 rounded-none border ${
                                nft.rarity === 'Legendary' 
                                  ? 'bg-amber-950/40 text-amber-400 border-amber-500/30'
                                  : nft.rarity === 'Epic'
                                  ? 'bg-purple-950/40 text-purple-400 border-purple-500/30'
                                  : 'bg-blue-950/40 text-blue-400 border-blue-500/30'
                              }`}>
                                {nft.rarity}
                              </span>
                            </div>
                            {isMinted && (
                              <div className="absolute inset-0 bg-[#1C1C1C]/70 backdrop-blur-xs flex items-center justify-center">
                                <span className="bg-brand-red text-white text-[10px] font-display tracking-widest px-3 py-1 rounded-none">
                                  MINTED
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="p-3.5 flex-1 flex flex-col justify-between">
                            <div>
                              <p className="text-[10px] text-[#1C1C1C]/60 font-mono">EDITION {nft.edition}</p>
                              <h4 className="font-display font-medium text-xs text-[#1C1C1C] group-hover:text-brand-red transition-colors mt-1 line-clamp-1">
                                {nft.name}
                              </h4>
                            </div>
                            <div className="flex items-center justify-between pt-3 border-t border-brand-border/30 mt-3">
                              <span className="text-[10px] font-mono text-[#1C1C1C]/60 font-bold">PRICE</span>
                              <span className="text-xs font-display font-semibold text-brand-red">
                                {nft.priceEth} ETH
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                // NFT Detail View
                <div className="space-y-6 flex flex-col justify-between h-full">
                  <div>
                    <button
                      onClick={() => setSelectedNft(null)}
                      className="text-xs text-[#1C1C1C]/60 hover:text-brand-red font-mono flex items-center gap-1.5 transition-colors mb-4 cursor-pointer"
                    >
                      ← RETURN TO COLLECTIBLES CATALOG
                    </button>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] uppercase tracking-widest font-mono font-medium px-2.5 py-0.5 rounded-none border ${
                            selectedNft.rarity === 'Legendary' 
                              ? 'bg-amber-950/40 text-amber-400 border-amber-500/30'
                              : selectedNft.rarity === 'Epic'
                              ? 'bg-purple-950/40 text-purple-400 border-purple-500/30'
                              : 'bg-blue-950/40 text-blue-400 border-blue-500/30'
                          }`}>
                            {selectedNft.rarity}
                          </span>
                          <span className="text-[10px] text-[#1C1C1C]/60 font-mono font-bold">
                            MINTED {selectedNft.mintedCount} / {selectedNft.totalLimit}
                          </span>
                        </div>
                        <h3 className="font-serif italic text-2xl text-[#1C1C1C] mt-2 font-bold leading-tight">
                          {selectedNft.name}
                        </h3>
                        <p className="text-xs text-[#1C1C1C]/80 mt-2 leading-relaxed font-sans">
                          {selectedNft.description}
                        </p>
                      </div>
                    </div>

                    {/* Metadata attributes */}
                    <div className="mt-5">
                      <h4 className="text-[10px] font-mono text-[#1C1C1C]/60 uppercase tracking-widest mb-2 font-bold">Cryptographic Attributes</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedNft.attributes.map((attr, index) => (
                          <div key={index} className="bg-white border border-brand-border rounded-none p-2.5">
                            <p className="text-[9px] text-[#1C1C1C]/60 font-mono uppercase font-bold">{attr.trait_type}</p>
                            <p className="text-xs font-display font-semibold text-[#1C1C1C] mt-0.5">{attr.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Minting Box */}
                  <div className="bg-brand-gray border border-brand-border rounded-none p-4 mt-4">
                    <div className="flex items-center justify-between border-b border-brand-border/30 pb-3 mb-3">
                      <div>
                        <p className="text-[10px] text-[#1C1C1C]/60 font-mono font-bold">LIQUID ASSET COST</p>
                        <p className="text-lg font-display font-bold text-[#1C1C1C] mt-0.5">
                          {selectedNft.priceEth} ETH
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-[#1C1C1C]/60 font-mono font-bold">TOKEN REWARD</p>
                        <p className="text-sm font-display font-semibold text-brand-red mt-0.5">
                          + {selectedNft.pricePolonia} $PLN
                        </p>
                      </div>
                    </div>

                    {/* Action button */}
                    {mintedList.includes(selectedNft.id) ? (
                      <div className="w-full py-3 bg-white text-[#1C1C1C]/60 border border-brand-border rounded-none text-center font-display text-xs tracking-widest uppercase font-bold">
                        ✓ YOU ALREADY OWN THIS LIQUID NFT
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {mintState === 'idle' && (
                          <button
                            onClick={handleMint}
                            className="w-full py-3 bg-brand-red hover:bg-[#1C1C1C] text-white rounded-none font-display text-xs tracking-widest uppercase transition-all duration-300 shadow-md cursor-pointer"
                          >
                            {walletState.status === 'connected' ? 'MINT LIQUID NFT BOTTLE' : 'CONNECT WALLET TO MINT'}
                          </button>
                        )}

                        {mintState === 'approving' && (
                          <div className="w-full py-3 bg-white border border-brand-border rounded-none text-center flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 text-brand-red animate-spin" />
                            <span className="font-mono text-xs text-[#1C1C1C]/80 font-bold">AWAITING SMART CONTRACT APPROVAL...</span>
                          </div>
                        )}

                        {mintState === 'minting' && (
                          <div className="w-full py-3 bg-white border border-brand-border rounded-none text-center flex flex-col items-center justify-center p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Loader2 className="h-4 w-4 text-brand-red animate-spin" />
                              <span className="font-mono text-xs text-brand-red font-semibold">BROADCASTING TRANSACTION...</span>
                            </div>
                            <span className="font-mono text-[9px] text-[#1C1C1C]/50">TX: {txHash}</span>
                          </div>
                        )}

                        {mintState === 'success' && (
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-full py-4 bg-brand-red-glow border border-brand-red/40 rounded-none text-center flex flex-col items-center justify-center p-4 text-[#1C1C1C]"
                          >
                            <div className="h-8 w-8 rounded-full bg-brand-red flex items-center justify-center text-white mb-2">
                              <Check className="h-5 w-5" />
                            </div>
                            <span className="font-display font-medium text-xs tracking-widest text-[#1C1C1C]">TRANSACTION CONFIRMED</span>
                            <span className="text-[10px] text-[#1C1C1C]/70 font-mono mt-1">Successfully minted token inside block!</span>
                            <button
                              onClick={() => setMintState('idle')}
                              className="text-[10px] text-brand-red font-mono mt-3 underline hover:text-[#1C1C1C] font-bold cursor-pointer"
                            >
                              Mint Another Variant
                            </button>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Visualizer */}
            <div className="w-full md:w-2/5 border-t md:border-t-0 md:border-l border-brand-border pt-6 md:pt-0 md:pl-8 flex flex-col justify-center items-center">
              <div className="relative w-full max-w-[280px] aspect-square rounded-none bg-brand-gray border border-brand-border flex items-center justify-center p-4 overflow-hidden shadow-md group">
                {/* Visualizer Frame */}
                <div className="absolute inset-0 border-4 border-[#1C1C1C]/10 pointer-events-none z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-red/10 via-transparent to-transparent pointer-events-none" />

                <AnimatePresence mode="wait">
                  {selectedNft ? (
                    <motion.div
                      key={selectedNft.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full flex flex-col items-center justify-center relative"
                    >
                      <img
                        src={selectedNft.image}
                        alt={selectedNft.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain rounded-none animate-float drop-shadow-[0_15px_15px_rgba(229,26,26,0.2)]"
                      />
                      <div className="absolute bottom-2 left-2 bg-[#1C1C1C]/85 px-2 py-0.5 rounded-none border border-brand-border flex items-center gap-1.5">
                        <Flame className="h-3 w-3 text-brand-red animate-pulse" />
                        <span className="text-[8px] font-mono tracking-widest text-white font-bold">VERIFIED GENUINE</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center p-6 space-y-4"
                    >
                      <div className="h-14 w-14 rounded-full bg-brand-red-glow border border-brand-red/25 flex items-center justify-center text-brand-red mx-auto animate-pulse">
                        <ShieldCheck className="h-8 w-8" />
                      </div>
                      <div>
                        <h4 className="font-display font-medium text-xs tracking-wider uppercase text-[#1C1C1C]/80 font-bold">Select Token</h4>
                        <p className="text-[10px] text-[#1C1C1C]/60 mt-1 leading-relaxed font-sans">
                          Hover or select an item from the collection directory to visualize the holographic 3D render.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {selectedNft && (
                <div className="w-full max-w-[280px] mt-4 space-y-2 bg-white border border-brand-border p-3.5 rounded-none text-xs">
                  <div className="flex justify-between text-[#1C1C1C]/60 font-mono text-[10px] font-bold">
                    <span>BLOCK CHAIN</span>
                    <span className="text-[#1C1C1C]">Ethereum Mainnet</span>
                  </div>
                  <div className="flex justify-between text-[#1C1C1C]/60 font-mono text-[10px] font-bold">
                    <span>TOKEN STANDARD</span>
                    <span className="text-[#1C1C1C]">ERC-721</span>
                  </div>
                  <div className="flex justify-between text-[#1C1C1C]/60 font-mono text-[10px] font-bold">
                    <span>METADATA STATUS</span>
                    <span className="text-green-600 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                      Frozen & Decentralized
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
