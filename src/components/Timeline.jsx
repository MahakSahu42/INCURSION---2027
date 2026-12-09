import { motion } from 'framer-motion';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Timeline() {
  return (
    <section id="timeline" className="relative min-h-screen pt-28 pb-24">
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Seamlessly Blended Doctor Strange */}
        <div className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/50 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#F97316] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#22C55E]" />
              DOCTOR STRANGE // SACRED TIMELINE
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-[#F97316] via-[#fbbf24] to-[#22C55E] bg-clip-text text-transparent">
                {eventConfig.timeline.heading}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {eventConfig.timeline.subheading}
            </p>
          </motion.div>

          {/* Doctor Strange + Rotating Eldritch Portal (Zero Rectangular Frame) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 flex items-center justify-center"
            >
              <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow opacity-55">
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="1.5"
                  strokeDasharray="10 6 2 6"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="76"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="1.2"
                  strokeDasharray="20 12"
                />
              </svg>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.42)_0%,rgba(79,70,229,0.22)_50%,transparent_76%)] blur-2xl"
            />

            <div
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 48%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
                maskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 48%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
              }}
              className="relative overflow-hidden"
            >
              <img
                src={eventConfig.images.doctorStrange}
                alt="Doctor Strange — The Sacred Timeline"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/75 via-transparent to-[#07080D]/75" />
            </div>
          </motion.div>
        </div>

        {/* 10 Milestones Spine */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-gradient-to-b from-[#F97316] via-[#fbbf24] to-[#22C55E] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {eventConfig.timeline.milestones.map((item) => {
              const isLeft = Number(item.phase) % 2 === 1;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45 }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Time Stone Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#F97316] bg-[#07080D] shadow-[0_0_16px_#22C55E] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  </div>

                  <div
                    className={`w-full pl-14 md:w-[calc(50%-2.25rem)] md:pl-0 ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div className="glass-panel-dark rounded-2xl border border-[#F97316]/35 p-6 transition duration-300 hover:border-[#22C55E]/70 hover:shadow-[0_0_28px_rgba(34,197,94,0.18)]">
                      <span className="inline-block rounded-md border border-[#F97316]/45 bg-[#F97316]/15 px-2.5 py-0.5 font-orbitron text-[10px] font-bold tracking-widest text-[#F97316]">
                        MILESTONE {item.phase}
                      </span>

                      <h3 className="mt-2 font-cinzel text-lg font-bold tracking-wide text-white uppercase sm:text-xl">
                        {item.name}
                      </h3>

                      <div
                        className={`mt-2 flex flex-wrap items-center gap-4 font-orbitron text-[11px] text-[#22C55E] ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#F97316]">
                          <Clock className="h-3.5 w-3.5" />
                          {item.time}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
