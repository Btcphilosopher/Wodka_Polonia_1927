import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, ShieldAlert, KeyRound, Check, Loader2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('VIP Distribution Allocations');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate cryptographic message submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setEmail('');
        setName('');
        setMessage('');
        onClose();
      }, 3000);
    }, 2000);
  };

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
          className="relative w-full max-w-lg overflow-hidden rounded-none border border-brand-border bg-brand-dark text-[#1C1C1C] shadow-2xl flex flex-col glow-box-red"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-border px-6 py-4 bg-brand-gray z-10">
            <div className="flex items-center gap-2">
              <Mail className="h-4.5 w-4.5 text-brand-red animate-pulse" />
              <h2 className="font-display font-medium tracking-widest text-sm uppercase">
                ENCRYPTED TRANSCEIVER
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#1C1C1C]/60 hover:text-[#1C1C1C] transition-colors p-1 hover:bg-[#1C1C1C]/5 rounded-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="h-12 w-12 rounded-full bg-brand-red-glow border border-brand-red flex items-center justify-center text-brand-red mx-auto animate-bounce">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-[#1C1C1C] tracking-widest text-sm uppercase">
                      MESSAGE TRANSMITTED
                    </h3>
                    <p className="text-xs text-[#1C1C1C]/70 mt-2 max-w-xs mx-auto leading-relaxed">
                      Your message has been sealed with a cryptographic signature and queued for dispatch. A Polonia agent will decrypt and reply shortly.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-[10px] font-mono text-[#1C1C1C]/70 mb-1 uppercase tracking-wider font-bold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Kazimierz Malevich"
                        className="w-full bg-white border border-brand-border focus:border-brand-red text-xs text-[#1C1C1C] p-3 rounded-none outline-none transition-colors font-sans"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] font-mono text-[#1C1C1C]/70 mb-1 uppercase tracking-wider font-bold">
                        Secure Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="kazimierz@polonia1927.eth"
                        className="w-full bg-white border border-brand-border focus:border-brand-red text-xs text-[#1C1C1C] p-3 rounded-none outline-none transition-colors font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#1C1C1C]/70 mb-1 uppercase tracking-wider font-bold">
                      Transceiver Topic
                    </label>
                    <div className="relative">
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full bg-white border border-brand-border focus:border-brand-red text-xs text-[#1C1C1C] p-3 rounded-none outline-none transition-colors font-sans appearance-none"
                      >
                        <option className="bg-white text-[#1C1C1C]">VIP Distillation Allocations</option>
                        <option className="bg-white text-[#1C1C1C]">DAO Botanical Infusion Proposal</option>
                        <option className="bg-white text-[#1C1C1C]">NFT Artwork Partnership</option>
                        <option className="bg-white text-[#1C1C1C]">Global Commercial Licensing</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#1C1C1C]/50">
                        ▼
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#1C1C1C]/70 mb-1 uppercase tracking-wider font-bold">
                      Payload Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Inscribe your inquiry with precision. Specifying wallet provenance speeds up VIP allocations."
                      className="w-full bg-white border border-brand-border focus:border-brand-red text-xs text-[#1C1C1C] p-3 rounded-none outline-none transition-colors font-sans resize-none"
                    />
                  </div>

                  {/* Warning label */}
                  <div className="bg-brand-gray border border-brand-border p-3 rounded-none flex items-center gap-2 text-[10px] text-[#1C1C1C]/70 leading-snug">
                    <KeyRound className="h-4.5 w-4.5 text-brand-red flex-shrink-0 animate-pulse" />
                    <span>
                      Symmetric end-to-end encryption is active. Your IP and physical coordinates are never stored on our server ledger.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-brand-red hover:bg-[#1C1C1C] text-white rounded-none font-display text-xs tracking-widest uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        ENCRYPTING & BROADCASTING...
                      </>
                    ) : (
                      'TRANSMIT SECURE PAYLOAD'
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
