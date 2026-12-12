import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Linkedin, ShieldAlert, User } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

function AvengersAtmosphereCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId;
    let w = 0;
    let h = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = canvas.width = parent.clientWidth;
      h = canvas.height = parent.clientHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 55 }, (_, i) => ({
      x: Math.random() * (w || 1200),
      y: Math.random() * (h || 900),
      vx: (Math.random() - 0.5) * 0.45,
      vy: -Math.random() * 0.55 - 0.15,
      r: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.55 + 0.2,
      isGold: i % 3 === 0,
    }));

    const streaks = Array.from({ length: 10 }, (_, i) => ({
      x: Math.random() * (w || 1200),
      y: Math.random() * (h || 900),
      len: Math.random() * 140 + 80,
      speed: Math.random() * 2.4 + 1.4,
      alpha: Math.random() * 0.22 + 0.08,
      isGold: i % 4 === 0,
    }));

    let tick = 0;

    const draw = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, w, h);

      for (let wIdx = 0; wIdx < 2; wIdx++) {
        ctx.beginPath();
        const baseY = h * (0.28 + wIdx * 0.42);
        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.005 + tick + wIdx * 2) * 26 +
            Math.cos(x * 0.011 - tick * 1.3) * 12;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          wIdx === 0 ? 'rgba(37, 99, 235, 0.16)' : 'rgba(245, 158, 11, 0.12)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        if (!prefersReducedMotion) {
          s.x += s.speed;
          s.y -= s.speed * 0.35;
          if (s.x - s.len > w || s.y + s.len < 0) {
            s.x = -s.len;
            s.y = Math.random() * h + 120;
          }
        }
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.35);
        const color = s.isGold ? '245, 158, 11' : '56, 189, 248';
        grad.addColorStop(0, `rgba(${color}, ${s.alpha})`);
        grad.addColorStop(1, `rgba(${color}, 0)`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y + s.len * 0.35);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(245, 158, 11, ${p.alpha})`
          : `rgba(59, 130, 246, ${p.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default function Team() {
  const [activeCatId, setActiveCatId] = useState(eventConfig.team.categories[0].id);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const activeCategory =
    eventConfig.team.categories.find((c) => c.id === activeCatId) ||
    eventConfig.team.categories[0];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
    });
  };

  return (
    <section
      id="team"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden pt-28 pb-24"
    >
      {/* Avengers Living Canvas & Rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <AvengersAtmosphereCanvas />
        <div className="absolute top-20 left-1/2 h-[480px] w-[480px] -translate-x-1/2 opacity-25 sm:h-[760px] sm:w-[760px]">
          <svg viewBox="0 0 400 400" className="h-full w-full animate-spin-slow">
            <circle
              cx="200"
              cy="200"
              r="185"
              fill="none"
              stroke="#2563EB"
              strokeWidth="1.2"
              strokeDasharray="18 14 4 14"
            />
            <circle
              cx="200"
              cy="200"
              r="150"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1"
              strokeDasharray="36 24"
            />
          </svg>
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-20 text-center lg:col-span-6 lg:text-left"
          >
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/45 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#F59E0B] uppercase">
              <ShieldAlert className="h-3.5 w-3.5 text-[#60A5FA]" />
              AVENGERS ASSEMBLE // ORGANISING SQUAD
            </div>

            <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-[#60A5FA] via-white to-[#F59E0B] bg-clip-text text-transparent">
                {eventConfig.team.heading}
              </span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {eventConfig.team.subheading}
            </p>
          </motion.div>

          {/* Seamlessly Blended Avengers Assemble Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75 }}
            style={{
              transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
            }}
            className="relative mx-auto w-full max-w-lg transition-transform duration-300 ease-out lg:col-span-6 lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45)_0%,rgba(245,158,11,0.2)_45%,transparent_75%)] blur-2xl"
            />
            <div
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 44%, black 34%, rgba(0,0,0,0.65) 58%, transparent 88%)',
                maskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 44%, black 34%, rgba(0,0,0,0.65) 58%, transparent 88%)',
              }}
              className="relative overflow-hidden"
            >
              <img
                src={eventConfig.images.avengersAssemble}
                alt="Avengers Assemble — INCURSION 2027"
                className="mx-auto aspect-[3/3.5] w-full max-w-md object-cover object-top sm:max-w-lg"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/65" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/85 via-transparent to-[#07080D]/85" />
            </div>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Organising Team Categories"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {eventConfig.team.categories.map((cat) => {
            const isActive = cat.id === activeCatId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCatId(cat.id)}
                className={`rounded-xl border px-4 py-2.5 font-orbitron text-[11px] font-semibold tracking-[0.14em] uppercase transition cursor-pointer ${
                  isActive
                    ? 'border-[#F59E0B] bg-gradient-to-r from-[#2563EB]/45 to-[#F59E0B]/25 text-white shadow-[0_0_24px_rgba(37,99,235,0.4)]'
                    : 'glass-panel-dark border-[#2563EB]/30 text-slate-300 hover:border-[#F59E0B]/60 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Member Profile Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeCategory.members.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-[#2563EB]/30 py-10 text-center">
                <p className="font-orbitron text-xs tracking-[0.18em] text-slate-400 uppercase">
                  Team Members To Be Added
                </p>
              </div>
            ) : activeCategory.members.map((member, idx) => (
              <motion.div
                key={`${activeCategory.id}-${idx}`}
                whileHover={{ y: -6 }}
                className="glass-panel-dark rounded-2xl border border-[#2563EB]/35 p-6 transition duration-300 hover:border-[#F59E0B]/70 hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#F59E0B]/40 bg-[#07080D]">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-slate-500">
                        <User className="h-7 w-7 text-[#60A5FA]" />
                        <span className="mt-0.5 font-orbitron text-[8px] tracking-widest">
                          PHOTO
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="font-orbitron text-[10px] tracking-[0.18em] text-[#F59E0B] uppercase">
                      {member.cardLabel || activeCategory.label}
                    </span>
                    <h3 className="mt-1 truncate font-cinzel text-base font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {member.designation}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-start border-t border-white/10 pt-4">
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#2563EB]/45 bg-[#2563EB]/15 px-3 py-1.5 font-orbitron text-[10px] text-[#93c5fd] transition hover:border-[#F59E0B] hover:text-[#F59E0B]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      <span>LINKEDIN</span>
                    </a>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
