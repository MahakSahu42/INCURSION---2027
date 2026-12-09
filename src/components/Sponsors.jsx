import { motion } from 'framer-motion';
import { Award, ExternalLink, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

const sizeClasses = {
  lg: 'h-36 sm:h-44 max-w-md mx-auto',
  md: 'h-28 sm:h-32',
  sm: 'h-24 sm:h-28',
};

const gridClasses = {
  lg: 'grid-cols-1',
  md: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  sm: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
};

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative min-h-screen overflow-hidden pt-28 pb-24">
      <div className="bg-wakanda-pattern pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Wakanda Forever Header + Seamlessly Blended Black Panther */}
        <div className="mb-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(126,34,206,0.48)_0%,rgba(192,132,252,0.16)_50%,transparent_76%)] blur-2xl"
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
                src={eventConfig.images.blackPanther}
                alt="Black Panther — Wakanda Forever Sponsors"
                className="aspect-[4/4.5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/75 via-transparent to-[#07080D]/75" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#C084FC]/45 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#C084FC] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              BLACK PANTHER // WAKANDA TECH
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-[#C084FC] via-white to-[#7E22CE] bg-clip-text text-transparent">
                {eventConfig.sponsors.heading}
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {eventConfig.sponsors.subheading}
            </p>
          </motion.div>
        </div>

        {/* 6 Sponsor Tiers */}
        <div className="space-y-12">
          {eventConfig.sponsors.tiers.map((tier, tIdx) => {
            const isSingle = tier.size === 'lg' && tier.slots.length === 1;
            const gridLayout = isSingle
              ? 'grid-cols-1'
              : tier.slots.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : gridClasses[tier.size] || gridClasses.sm;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: tIdx * 0.04 }}
              >
                <div className="mb-5 flex items-center justify-center gap-3">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C084FC]" />
                  <h2 className="font-orbitron text-xs font-bold tracking-[0.24em] text-[#C084FC] uppercase sm:text-sm">
                    {tier.tierName}
                  </h2>
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C084FC]" />
                </div>

                <div className={`grid gap-5 ${gridLayout}`}>
                  {tier.slots.map((slot, idx) => {
                    const card = (
                      <div
                        className={`glass-panel-dark group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#7E22CE]/40 p-6 transition duration-300 hover:border-[#C084FC] hover:shadow-[0_0_32px_rgba(192,132,252,0.28)] ${
                          sizeClasses[tier.size] || sizeClasses.sm
                        }`}
                      >
                        {slot.logoUrl ? (
                          <img
                            src={slot.logoUrl}
                            alt={slot.label}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-center">
                            <Award className="h-6 w-6 text-[#C084FC]/75" />
                            <span className="font-orbitron text-[11px] tracking-wider text-slate-300">
                              {slot.label}
                            </span>
                          </div>
                        )}
                        {slot.websiteUrl && (
                          <ExternalLink className="absolute top-3 right-3 h-3.5 w-3.5 text-[#C084FC]" />
                        )}
                      </div>
                    );

                    return slot.websiteUrl ? (
                      <a
                        key={`${tier.id}-${idx}`}
                        href={slot.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {card}
                      </a>
                    ) : (
                      <div key={`${tier.id}-${idx}`}>{card}</div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
