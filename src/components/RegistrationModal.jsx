import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Sparkles, X } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function RegistrationModal({ isOpen, onClose }) {
  const registrationUrl = eventConfig.links.registrationUrl?.trim();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-[#1B5E3A] bg-[#0A0F0D]/95 p-7 shadow-[0_0_55px_rgba(27,94,58,0.5)] sm:p-9"
          >
            <button
              type="button"
              aria-label="Close registration modal"
              onClick={onClose}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#4ade80]/40 bg-[#1B5E3A]/30 px-3.5 py-1 font-orbitron text-[10px] tracking-[0.2em] text-[#4ade80] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              MULTIVERSE REGISTRATION
            </div>

            <h3 className="mt-4 font-cinzel text-2xl font-black tracking-wider text-doom-silver uppercase">
              INCURSION 2027
            </h3>

            {registrationUrl ? (
              <>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Proceed to the official INCURSION 2027 registration portal organised by the Innovation and DIY Club, MITS Gwalior.
                </p>
                <div className="mt-7 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/15 px-5 py-2.5 font-orbitron text-xs font-semibold tracking-wider text-slate-300 uppercase cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <a
                    href={registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#4ade80]/60 bg-gradient-to-r from-[#1B5E3A] to-[#0f3d24] px-6 py-2.5 font-orbitron text-xs font-bold tracking-[0.16em] text-white uppercase"
                  >
                    <span>OPEN PORTAL</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Registrations will open soon! Configure the live registration link in{' '}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#4ade80]">
                    src/data/eventConfig.js
                  </code>{' '}
                  under <code className="text-xs text-[#4ade80]">links.registrationUrl</code>.
                </p>
                <div className="mt-7 flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-[#4ade80]/60 bg-gradient-to-r from-[#1B5E3A] to-[#0f3d24] px-6 py-2.5 font-orbitron text-xs font-bold tracking-[0.16em] text-white uppercase cursor-pointer"
                  >
                    UNDERSTOOD
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
