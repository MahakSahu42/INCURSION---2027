import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

function getTimeRemaining(targetISO) {
  const total = Date.parse(targetISO) - Date.now();
  if (Number.isNaN(total) || total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / 1000 / 60) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

export default function Hero({ onRegisterClick }) {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(eventConfig.countdown.targetDateISO)
  );
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeRemaining(eventConfig.countdown.targetDateISO));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
    });
  };

  const countdownUnits = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Subtle Gothic Throne & Runes Atmosphere Blended into Multiverse Backdrop */}
      <div
        aria-hidden="true"
        style={{
          transform: `scale(1.05) translate3d(${parallax.x * -0.35}px, ${parallax.y * -0.35}px, 0)`,
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 55% 50%, black 25%, transparent 85%)',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 55% 50%, black 25%, transparent 85%)',
        }}
        className="pointer-events-none absolute inset-0 opacity-30 transition-transform duration-300 ease-out"
      >
        <img
          src={eventConfig.images.doomThrone}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-20 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Typography, Mission & CTAs */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel-dark mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#1B5E3A] px-4 py-1.5 shadow-[0_0_24px_rgba(27,94,58,0.45)]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" />
            <span className="font-orbitron text-[11px] font-semibold tracking-[0.22em] text-[#A6B1AE] uppercase">
              {eventConfig.identity.eventType}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="font-cinzel text-5xl font-black tracking-[0.08em] uppercase drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl xl:text-8xl"
          >
            <span className="text-doom-silver">{eventConfig.identity.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-4 font-cinzel text-lg font-bold tracking-[0.22em] text-[#4ade80] uppercase sm:text-2xl"
          >
            <p>{eventConfig.identity.taglineLine1}</p>
            <p className="text-[#A6B1AE]">{eventConfig.identity.taglineLine2}</p>
          </motion.div>

          {/* Organiser Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="glass-panel-dark mt-6 inline-block rounded-xl border border-[#1B5E3A]/60 px-5 py-3"
          >
            <p className="font-orbitron text-[10px] tracking-[0.26em] text-[#4ade80] uppercase">
              ORGANISED BY
            </p>
            <p className="mt-1 font-orbitron text-xs font-bold tracking-[0.16em] text-white uppercase sm:text-sm">
              {eventConfig.identity.clubName}
            </p>
            <p className="mt-0.5 font-sans text-xs tracking-[0.14em] text-[#A6B1AE] uppercase">
              {eventConfig.identity.institutionShort}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="glass-panel-dark group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#A6B1AE]/45 px-7 py-4 font-orbitron text-xs font-bold tracking-[0.18em] text-[#E2E8F0] uppercase shadow-[0_0_24px_rgba(27,94,58,0.35)] transition hover:border-[#4ade80] hover:text-white sm:w-auto cursor-pointer"
            >
              <span>ENTER THE MULTIVERSE</span>
              <ArrowRight className="h-4 w-4 text-[#4ade80] transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onRegisterClick}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#4ade80]/60 bg-gradient-to-r from-[#1B5E3A] via-[#154d2f] to-[#1B5E3A] px-8 py-4 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_32px_rgba(27,94,58,0.65)] transition hover:scale-[1.03] hover:shadow-[0_0_42px_rgba(74,222,128,0.5)] sm:w-auto cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#4ade80]" />
              <span>REGISTER NOW</span>
            </button>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mx-auto mt-10 max-w-lg lg:mx-0"
          >
            <p className="mb-2.5 font-orbitron text-[10px] tracking-[0.22em] text-[#A6B1AE] uppercase">
              {eventConfig.countdown.dateLabel}
            </p>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
              {countdownUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="glass-panel-dark rounded-xl border border-[#1B5E3A]/65 px-2 py-3 text-center shadow-[0_0_20px_rgba(27,94,58,0.2)] sm:py-4"
                >
                  <div className="font-cinzel text-2xl font-black text-doom-silver sm:text-3xl">
                    {unit.value}
                  </div>
                  <div className="mt-1 font-orbitron text-[9px] tracking-[0.2em] text-[#4ade80] uppercase">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Seamlessly Blended Doctor Doom (No Rectangular Borders) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          style={{
            transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
          }}
          className="relative mx-auto w-full max-w-md transition-transform duration-300 ease-out lg:col-span-5 lg:max-w-none"
        >
          {/* Rotating Dimensional Rings Behind Doom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 flex items-center justify-center"
          >
            <div className="h-[92%] w-[92%] rounded-full border border-dashed border-[#4ade80]/30 animate-spin-slow" />
            <div className="absolute h-[76%] w-[76%] rounded-full border border-[#1B5E3A]/55 animate-spin-reverse-slow" />
          </div>

          {/* Emerald Radial Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(27,94,58,0.55)_0%,rgba(74,222,128,0.14)_45%,transparent_75%)] blur-2xl"
          />

          {/* Feathered Borderless Doctor Doom Artwork */}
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
              src={eventConfig.images.doomCharacter}
              alt="Doctor Doom — INCURSION 2027"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/75 via-transparent to-[#07080D]/75" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
