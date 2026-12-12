import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Timeline() {
  const now = Date.now();
  const milestones = eventConfig.timeline.milestones;
  const nextIndex = milestones.findIndex((m) => Date.parse(m.targetISO) > now);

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
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-[#27D982] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              OFFICIAL SCHEDULE // 12-HOUR HACKATHON
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#F1F5F4] uppercase sm:text-4xl lg:text-5xl">
              {eventConfig.timeline.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#AAB8B4] sm:text-lg">
              {eventConfig.timeline.subheading}
            </p>
          </motion.div>

          {/* Doctor Strange + Rotating Portal */}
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
              <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow opacity-45">
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="#27D982"
                  strokeWidth="1.5"
                  strokeDasharray="10 6 2 6"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="76"
                  fill="none"
                  stroke="#16A085"
                  strokeWidth="1.2"
                  strokeDasharray="20 12"
                />
              </svg>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(39,217,130,0.32)_0%,rgba(22,160,133,0.16)_50%,transparent_76%)] blur-2xl"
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
                alt="Doctor Strange — Official Schedule"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A0D] via-transparent to-[#070A0D]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070A0D]/75 via-transparent to-[#070A0D]/75" />
            </div>
          </motion.div>
        </div>

        {/* Connected Vertical Timeline (5 Official Milestones) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-gradient-to-b from-[#27D982] via-[#16A085] to-[#27D982]/30 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {milestones.map((item, idx) => {
              const isCompleted = Date.parse(item.targetISO) <= now;
              const isUpcoming = idx === nextIndex;
              const isLeft = idx % 2 === 0;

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
                  {/* Milestone Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#070A0D] md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                      isUpcoming
                        ? 'border-[#27D982] shadow-[0_0_18px_#27D982]'
                        : isCompleted
                        ? 'border-[#16A085]'
                        : 'border-[#AAB8B4]/50'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isUpcoming
                          ? 'animate-pulse bg-[#27D982]'
                          : isCompleted
                          ? 'bg-[#16A085]'
                          : 'bg-[#AAB8B4]/50'
                      }`}
                    />
                  </div>

                  <div
                    className={`w-full pl-14 md:w-[calc(50%-2.25rem)] md:pl-0 ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div
                      className={`glass-panel-dark rounded-2xl border p-6 transition duration-300 ${
                        isUpcoming
                          ? 'border-[#27D982] shadow-[0_0_28px_rgba(39,217,130,0.22)]'
                          : isCompleted
                          ? 'border-[#16A085]/50 opacity-85'
                          : 'hover:border-[#27D982]/60'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="rounded-md border border-[#27D982]/35 bg-[#27D982]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#27D982]">
                          MILESTONE {item.phase}
                        </span>
                        {isUpcoming && (
                          <span className="rounded-md bg-[#27D982] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#070A0D] uppercase">
                            UPCOMING
                          </span>
                        )}
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#16A085]/40 bg-[#16A085]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#27D982] uppercase">
                            <CheckCircle2 className="h-3 w-3" />
                            COMPLETED
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2.5 text-lg font-bold tracking-wide text-[#F1F5F4] uppercase sm:text-xl">
                        {item.name}
                      </h2>

                      <div
                        className={`mt-2 flex items-center gap-2 text-xs font-semibold text-[#27D982] ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{item.date}</span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#AAB8B4]">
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
