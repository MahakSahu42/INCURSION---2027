import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Download, FileText, Shield } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Guidelines() {
  const [openId, setOpenId] = useState(eventConfig.guidelines.categories[0]?.id || null);
  const [pdfNotice, setPdfNotice] = useState(false);

  const handleDownload = () => {
    const url = eventConfig.links.guidelinesPdfUrl?.trim();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setPdfNotice(true);
      setTimeout(() => setPdfNotice(false), 4500);
    }
  };

  return (
    <section id="guidelines" className="relative min-h-screen pt-28 pb-24">
      {/* Shield Concentric Rings Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-32 flex h-[520px] w-[520px] -translate-y-1/2 items-center justify-center opacity-15"
      >
        <div className="h-full w-full rounded-full border-2 border-[#1D4ED8]" />
        <div className="absolute h-[76%] w-[76%] rounded-full border-2 border-[#E2E8F0]" />
        <div className="absolute h-[52%] w-[52%] rounded-full border-2 border-[#1D4ED8]" />
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Seamlessly Blended Captain America + Download CTA */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#1D4ED8]/60 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#93c5fd] uppercase">
              <Shield className="h-3.5 w-3.5" />
              CAPTAIN AMERICA // PROTOCOL
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider text-[#E2E8F0] uppercase sm:text-4xl">
              {eventConfig.guidelines.heading}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {eventConfig.guidelines.subheading}
            </p>

            {/* Feathered Borderless Captain America */}
            <div className="relative mt-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.45)_0%,transparent_75%)] blur-2xl"
              />
              <div
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 76% 80% at 50% 46%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
                  maskImage:
                    'radial-gradient(ellipse 76% 80% at 50% 46%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
                }}
                className="relative overflow-hidden"
              >
                <img
                  src={eventConfig.images.captainAmerica}
                  alt="Captain America — The Avengers Protocol"
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/75 via-transparent to-[#07080D]/75" />
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E2E8F0]/35 bg-gradient-to-r from-[#1D4ED8] to-[#1e40af] px-6 py-4 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_28px_rgba(29,78,216,0.45)] transition hover:scale-[1.02] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>DOWNLOAD GUIDELINES</span>
            </button>

            {pdfNotice && (
              <div className="glass-panel-dark mt-3 flex items-center gap-2 rounded-xl border border-[#1D4ED8]/50 px-4 py-2.5 font-orbitron text-[11px] text-[#93c5fd]">
                <FileText className="h-4 w-4 shrink-0" />
                <span>
                  Configure <code>links.guidelinesPdfUrl</code> in <code>eventConfig.js</code> to attach the official PDF.
                </span>
              </div>
            )}
          </motion.div>

          {/* Right: 8 Frosted Glass Expandable Protocol Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            {eventConfig.guidelines.categories.map((cat, idx) => {
              const isOpen = openId === cat.id;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`glass-panel-dark overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#38BDF8]/65 shadow-[0_0_26px_rgba(29,78,216,0.28)]'
                      : 'border-[#1D4ED8]/35 hover:border-[#1D4ED8]/70'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : cat.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="rounded-md border border-[#1D4ED8]/50 bg-[#1D4ED8]/20 px-2.5 py-1 font-orbitron text-[10px] font-bold tracking-widest text-[#93c5fd]">
                        {cat.code}
                      </span>
                      <h3 className="font-cinzel text-base font-bold tracking-wider text-[#E2E8F0] uppercase sm:text-lg">
                        {cat.title}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#93c5fd] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#1D4ED8]/25 bg-black/35 px-5 py-4 sm:px-6">
                          <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                            {cat.items.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
