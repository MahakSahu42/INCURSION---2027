import { motion } from 'framer-motion';
import { eventConfig } from '../data/eventConfig';

const routeAtmosphere = {
  '/home': {
    texture: eventConfig.backgrounds.wormhole,
    glow1: 'bg-[#1B5E3A]/30',
    glow2: 'bg-[#4ade80]/12',
  },
  '/about': {
    texture: eventConfig.backgrounds.energyWave,
    glow1: 'bg-[#38BDF8]/22',
    glow2: 'bg-[#334155]/30',
  },
  '/themes': {
    texture: eventConfig.backgrounds.portal,
    glow1: 'bg-[#C8102E]/24',
    glow2: 'bg-[#00A896]/24',
  },
  '/guidelines': {
    texture: eventConfig.backgrounds.lightning,
    glow1: 'bg-[#1D4ED8]/28',
    glow2: 'bg-[#E2E8F0]/10',
  },
  '/timeline': {
    texture: eventConfig.backgrounds.portal,
    glow1: 'bg-[#F97316]/24',
    glow2: 'bg-[#4f46e5]/24',
  },
  '/team': {
    texture: eventConfig.backgrounds.lightning,
    glow1: 'bg-[#2563EB]/26',
    glow2: 'bg-[#F59E0B]/18',
  },
  '/sponsors': {
    texture: eventConfig.backgrounds.nebula,
    glow1: 'bg-[#7E22CE]/28',
    glow2: 'bg-[#C084FC]/14',
  },
  '/contact': {
    texture: eventConfig.backgrounds.energyWave,
    glow1: 'bg-[#DC2626]/24',
    glow2: 'bg-[#94A3B8]/12',
  },
};

export default function MultiverseBackdrop({ pathname }) {
  const theme = routeAtmosphere[pathname] || routeAtmosphere['/home'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07080D]"
    >
      {/* Slowly Moving Cosmic Nebula Base */}
      <img
        src={eventConfig.backgrounds.nebula}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen animate-galaxy-drift"
      />

      {/* Route-Specific Dimensional Texture (Portal / Lightning / Energy Wave / Wormhole) */}
      <motion.img
        key={theme.texture}
        src={theme.texture}
        alt=""
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 0.9 }}
        className="absolute inset-0 h-full w-full object-cover mix-blend-screen"
      />

      {/* Faint CSS Cyber Grid */}
      <div className="bg-multiverse-grid absolute inset-0 opacity-75" />

      {/* Large Blurred Section-Specific Radial Glows */}
      <div
        className={`absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full blur-[160px] transition-colors duration-700 ${theme.glow1}`}
      />
      <div
        className={`absolute right-1/5 bottom-0 h-[480px] w-[480px] rounded-full blur-[160px] transition-colors duration-700 ${theme.glow2}`}
      />

      {/* Dark Vignette for Readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#07080D_92%)]" />
    </div>
  );
}
