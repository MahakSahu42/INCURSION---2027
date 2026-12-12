import { motion } from 'framer-motion';
import { Atom, Compass, Globe2, Layers, Radio } from 'lucide-react';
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
          {/* Left: Seamlessly Blended Nick Fury */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(39,217,130,0.28)_0%,rgba(22,160,133,0.14)_50%,transparent_78%)] blur-2xl"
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#27D982]/20 to-transparent animate-scanline"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A0D] via-transparent to-[#070A0D]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070A0D]/75 via-transparent to-[#070A0D]/75" />
            </div>

            <div className="glass-panel-dark mt-3 flex items-center justify-between rounded-xl border px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#27D982] uppercase">
              <span className="inline-flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                12-HOUR NATIONAL HACKATHON
              </span>
              <span className="text-[#AAB8B4]">MITS GWALIOR</span>
            </div>
          </motion.div>

          {/* Right: About Content & Our Mission */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-[#27D982] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#27D982] shadow-[0_0_8px_#27D982]" />
              ABOUT IN(C)URSION 2027
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#F1F5F4] uppercase sm:text-4xl lg:text-5xl">
              {eventConfig.about.heading}
            </h1>

            <div className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#27D982] to-transparent" />

            <div className="glass-panel-dark mt-6 space-y-4 rounded-2xl border p-6 sm:p-8">
              {eventConfig.about.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`text-base leading-relaxed sm:text-lg ${
                    idx === eventConfig.about.paragraphs.length - 1
                      ? 'font-semibold text-[#27D982]'
                      : 'text-[#AAB8B4]'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Our Mission */}
            <div className="glass-panel-dark mt-6 rounded-2xl border p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#27D982] uppercase">
                <Compass className="h-4 w-4" />
                <span>{eventConfig.about.mission.heading}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F1F5F4] sm:text-base">
                {eventConfig.about.mission.description}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Three Core Pillars */}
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
                className="glass-panel-dark group relative overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:border-[#27D982]/60 hover:shadow-[0_0_28px_rgba(39,217,130,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27D982]/35 bg-[#27D982]/10 text-[#27D982]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-medium tracking-[0.16em] text-[#AAB8B4]">
                    {card.code}
                  </span>
                </div>

                <h2 className="mt-6 text-xl font-bold tracking-wide text-[#F1F5F4] uppercase">
                  {card.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AAB8B4] sm:text-base">
                  {card.description}
                </p>

                <div className="mt-5 h-[2px] w-12 bg-[#27D982] transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
