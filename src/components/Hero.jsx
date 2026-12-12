import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

function getNextMilestoneState(milestones) {
  const now = Date.now();
  const next = milestones.find((m) => Date.parse(m.targetISO) > now);

  if (!next) {
    return {
      completed: true,
      milestone: null,
      timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 },
    };
  }

  const diff = Math.max(0, Date.parse(next.targetISO) - now);
  return {
    completed: false,
    milestone: next,
    timeLeft: {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    },
  };
}

export default function Hero({ onRegisterClick }) {
  const navigate = useNavigate();
  const [countdownState, setCountdownState] = useState(() =>
    getNextMilestoneState(eventConfig.timeline.milestones)
  );
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = setInterval(() => {
      setCountdownState(getNextMilestoneState(eventConfig.timeline.milestones));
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

  const { completed, milestone, timeLeft } = countdownState;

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
      {/* Subtle Gothic Throne Atmosphere Blended into Multiverse Backdrop */}
      <div
        aria-hidden="true"
        style={{
          transform: `scale(1.05) translate3d(${parallax.x * -0.35}px, ${parallax.y * -0.35}px, 0)`,
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 85% at 55% 50%, black 25%, transparent 85%)',
          maskImage:
            'radial-gradient(ellipse 85% 85% at 55% 50%, black 25%, transparent 85%)',
        }}
        className="pointer-events-none absolute inset-0 opacity-28 transition-transform duration-300 ease-out"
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
            className="glass-panel-dark mb-5 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#27D982] shadow-[0_0_10px_#27D982]" />
            <span className="text-xs font-medium tracking-[0.16em] text-[#AAB8B4] uppercase">
              {eventConfig.identity.eventType}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="text-4xl font-bold tracking-tight text-[#F1F5F4] uppercase sm:text-6xl md:text-7xl"
          >
            <span className="text-doom-silver">{eventConfig.identity.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-4 text-lg font-semibold tracking-[0.16em] text-[#27D982] uppercase sm:text-2xl"
          >
            <p>{eventConfig.identity.taglineLine1}</p>
            <p className="text-[#AAB8B4]">{eventConfig.identity.taglineLine2}</p>
          </motion.div>

          {/* Organiser Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="glass-panel-dark mt-6 inline-block rounded-xl border px-5 py-3"
          >
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#27D982] uppercase">
              ORGANISED BY
            </p>
            <p className="mt-1 text-sm font-semibold tracking-[0.08em] text-[#F1F5F4] uppercase">
              {eventConfig.identity.clubName}
            </p>
            <p className="mt-0.5 text-xs tracking-[0.1em] text-[#AAB8B4] uppercase">
              {eventConfig.identity.institutionShort} • Software &amp; Hardware Tracks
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
              className="glass-panel-dark group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F1F5F4] uppercase transition hover:border-[#27D982] sm:w-auto cursor-pointer"
            >
              <span>ENTER THE MULTIVERSE</span>
              <ArrowRight className="h-4 w-4 text-[#27D982] transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onRegisterClick}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#27D982] bg-[#27D982] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#070A0D] uppercase shadow-[0_0_24px_rgba(39,217,130,0.3)] transition hover:bg-[#16A085] hover:text-[#F1F5F4] sm:w-auto cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>REGISTER NOW</span>
            </button>
          </motion.div>

          {/* Dynamic Milestone Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mx-auto mt-10 max-w-lg lg:mx-0"
          >
            {completed ? (
              <div className="glass-panel-dark flex items-center gap-3 rounded-xl border px-5 py-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#27D982]" />
                <p className="text-sm font-medium text-[#F1F5F4]">
                  All IN(C)URSION 2027 milestones have been completed. Thank you for participating!
                </p>
              </div>
            ) : (
              <>
                <p className="mb-2.5 text-xs font-medium tracking-[0.16em] text-[#27D982] uppercase">
                  NEXT MILESTONE: {milestone.name} ({milestone.date})
                </p>
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="glass-panel-dark rounded-xl border px-2 py-3 text-center sm:py-4"
                    >
                      <div className="text-2xl font-bold text-[#F1F5F4] sm:text-3xl">
                        {unit.value}
                      </div>
                      <div className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#27D982] uppercase">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>

        {/* Right: Seamlessly Blended Doctor Doom */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          style={{
            transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
          }}
          className="relative mx-auto w-full max-w-md transition-transform duration-300 ease-out lg:col-span-5 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 flex items-center justify-center"
          >
            <div className="h-[92%] w-[92%] rounded-full border border-dashed border-[#27D982]/25 animate-spin-slow" />
            <div className="absolute h-[76%] w-[76%] rounded-full border border-[#16A085]/35 animate-spin-reverse-slow" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(39,217,130,0.3)_0%,rgba(22,160,133,0.12)_45%,transparent_75%)] blur-2xl"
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
              src={eventConfig.images.doomCharacter}
              alt="Doctor Doom — IN(C)URSION 2027"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A0D] via-transparent to-[#070A0D]/40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070A0D]/75 via-transparent to-[#070A0D]/75" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
