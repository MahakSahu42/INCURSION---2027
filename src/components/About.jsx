import { motion } from 'framer-motion';
import { Atom, Globe2, Layers, Radio } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

const cardIcons = {
  innovate: Atom,
  collaborate: Globe2,
  create: Layers,
};

export default function About() {
  return (
    <section id="about" className="relative min-h-screen pt-28 pb-24">
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Seamlessly Blended Nick Fury (No Rectangular Frame) */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.38)_0%,rgba(51,65,85,0.22)_50%,transparent_78%)] blur-2xl"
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
                src={eventConfig.images.nickFury}
                alt="Nick Fury — S.H.I.E.L.D. Command Centre"
                className="aspect-[4/4.5] w-full object-cover object-top"
              />
              {/* Blue Scanning Laser */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#38BDF8]/25 to-transparent animate-scanline"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/75 via-transparent to-[#07080D]/75" />
            </div>

            <div className="glass-panel-dark mt-3 flex items-center justify-between rounded-xl border border-[#38BDF8]/30 px-4 py-2.5 font-orbitron text-[10px] tracking-[0.2em] text-[#38BDF8] uppercase">
              <span className="inline-flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                S.H.I.E.L.D. COMMAND // ACTIVE
              </span>
              <span className="text-slate-400">CLEARANCE: OMEGA</span>
            </div>
          </motion.div>

          {/* Right: Mission Briefing & Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.22em] text-[#38BDF8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
              S.H.I.E.L.D. BRIEFING // NICK FURY
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              {eventConfig.about.heading}
            </h1>

            <div className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#38BDF8] to-transparent" />

            <div className="glass-panel-dark mt-6 space-y-4 rounded-2xl border border-[#334155]/70 p-6 sm:p-8">
              {eventConfig.about.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`text-base leading-relaxed sm:text-lg ${
                    idx === eventConfig.about.paragraphs.length - 1
                      ? 'font-orbitron text-sm font-bold tracking-[0.16em] text-[#38BDF8] uppercase sm:text-base'
                      : 'text-slate-300'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Three Core Directive Cards: INNOVATE / COLLABORATE / CREATE */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {eventConfig.about.cards.map((card, idx) => {
            const Icon = cardIcons[card.id] || Atom;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-panel-dark group relative overflow-hidden rounded-2xl border border-[#334155] p-7 transition-all duration-300 hover:border-[#38BDF8]/70 hover:shadow-[0_0_32px_rgba(56,189,248,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-orbitron text-[11px] tracking-[0.2em] text-slate-400">
                    {card.code}
                  </span>
                </div>

                <h3 className="mt-6 font-cinzel text-xl font-bold tracking-[0.14em] text-white uppercase">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {card.description}
                </p>

                <div className="mt-5 h-[2px] w-12 bg-[#38BDF8] transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
