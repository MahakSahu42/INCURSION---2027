import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Binary, Cpu, Sparkles, X } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Themes({ onRegisterClick }) {
  const [selectedTrack, setSelectedTrack] = useState(null);
  const { hardware, software } = eventConfig.themes;

  return (
    <section id="themes" className="relative min-h-screen pt-28 pb-24">
      <div className="relative z-20 mx-auto max-w-7xl space-y-28 px-4 sm:px-6 lg:px-8">
        {/* ===================================================================
            A. HARDWARE TRACK — SPIDER-MAN (Crimson Red #C8102E & Gold #F2A900)
           =================================================================== */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Seamlessly Blended Spider-Man (Zero Rectangular Box) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="relative lg:col-span-5"
          >
            {/* Crimson & Gold Radial Glow Behind Spider-Man */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.48)_0%,rgba(242,169,0,0.18)_48%,transparent_76%)] blur-2xl"
            />

            <div
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 46%, black 36%, rgba(0,0,0,0.68) 60%, transparent 90%)',
                maskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 46%, black 36%, rgba(0,0,0,0.68) 60%, transparent 90%)',
              }}
              className="relative overflow-hidden"
            >
              <img
                src={eventConfig.images.spidermanHardware}
                alt="Spider-Man — Hardware Track"
                className="aspect-[4/4.6] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/45" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/80 via-transparent to-[#07080D]/80" />
            </div>
          </motion.div>

          {/* Right: Hardware Track Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#F2A900]/45 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#F2A900] uppercase">
              <Cpu className="h-3.5 w-3.5 text-[#C8102E]" />
              {hardware.trackLabel}
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider uppercase sm:text-4xl lg:text-5xl">
              <span className="text-metallic-gold">{hardware.heading}</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {hardware.description}
            </p>

            {/* Frosted Glass Domains Grid */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {hardware.domains.map((domain, idx) => (
                <div
                  key={domain}
                  className="glass-panel-dark flex items-center gap-3 rounded-xl border border-[#C8102E]/35 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#F2A900]/70"
                >
                  <span className="font-orbitron text-xs font-bold text-[#F2A900]">
                    0{idx + 1}
                  </span>
                  <span>{domain}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setSelectedTrack(hardware)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#F2A900]/60 bg-gradient-to-r from-[#C8102E] to-[#9b0b22] px-7 py-3.5 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_28px_rgba(200,16,46,0.45)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(242,169,0,0.4)] cursor-pointer"
              >
                <span>EXPLORE HARDWARE TRACK</span>
                <ArrowUpRight className="h-4 w-4 text-[#F2A900]" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            B. SOFTWARE TRACK — VISION (Synthezoid Teal #00A896 & Gold #FFD166)
           =================================================================== */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Software Track Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#00A896]/45 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#FFD166] uppercase">
              <Binary className="h-3.5 w-3.5 text-[#00A896]" />
              {software.trackLabel}
            </div>

            <h2 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-[#00A896] via-[#5eead4] to-[#FFD166] bg-clip-text text-transparent">
                {software.heading}
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {software.description}
            </p>

            {/* Frosted Glass Domains Grid */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {software.domains.map((domain, idx) => (
                <div
                  key={domain}
                  className="glass-panel-dark flex items-center gap-3 rounded-xl border border-[#00A896]/35 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#FFD166]/70"
                >
                  <span className="font-orbitron text-xs font-bold text-[#FFD166]">
                    0{idx + 1}
                  </span>
                  <span>{domain}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setSelectedTrack(software)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#FFD166]/50 bg-gradient-to-r from-[#00A896] to-[#007a6d] px-7 py-3.5 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_28px_rgba(0,168,150,0.4)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(255,209,102,0.35)] cursor-pointer"
              >
                <span>EXPLORE SOFTWARE TRACK</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFD166]" />
              </button>
            </div>
          </motion.div>

          {/* Right: Seamlessly Blended New Vision Character (Zero Rectangular Box) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="relative order-1 lg:order-2 lg:col-span-5"
          >
            {/* Synthezoid Teal & Mind Stone Gold Radial Aura Behind Vision */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(0,168,150,0.48)_0%,rgba(255,209,102,0.22)_46%,transparent_76%)] blur-2xl"
            />

            {/* Feathered Oval Mask — Blends Vision Smoothly into Teal/Gold Aura */}
            <div
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 62% 84% at 50% 48%, black 38%, rgba(0,0,0,0.65) 62%, transparent 90%)',
                maskImage:
                  'radial-gradient(ellipse 62% 84% at 50% 48%, black 38%, rgba(0,0,0,0.65) 62%, transparent 90%)',
              }}
              className="relative overflow-hidden"
            >
              <img
                src={eventConfig.images.vision}
                alt="Vision — Software Track"
                className="mx-auto aspect-[3/4.2] w-full max-w-sm object-contain drop-shadow-[0_0_35px_rgba(0,168,150,0.5)]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Detailed Track Exploration Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTrack(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-panel-dark relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 sm:p-9 ${
                selectedTrack.id === 'hardware'
                  ? 'border-[#C8102E]/60'
                  : 'border-[#00A896]/60'
              }`}
            >
              <button
                type="button"
                aria-label="Close track details"
                onClick={() => setSelectedTrack(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-orbitron text-[11px] font-semibold tracking-[0.22em] text-slate-300 uppercase">
                {selectedTrack.trackLabel}
              </p>
              <h3 className="mt-2 font-cinzel text-2xl font-black tracking-wider text-white uppercase sm:text-3xl">
                {selectedTrack.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedTrack.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedTrack.domains.map((domain, idx) => (
                  <div
                    key={domain}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="font-orbitron text-xs font-bold text-[#F2A900]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{domain}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedTrack(null)}
                  className="rounded-xl border border-white/15 px-5 py-2.5 font-orbitron text-xs font-semibold tracking-wider text-slate-300 uppercase cursor-pointer"
                >
                  CLOSE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrack(null);
                    onRegisterClick();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1B5E3A] to-[#0f3d24] px-6 py-2.5 font-orbitron text-xs font-bold tracking-[0.16em] text-white uppercase cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
                  <span>REGISTER FOR TRACK</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
