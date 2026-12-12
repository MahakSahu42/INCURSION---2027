import { motion } from 'framer-motion';
import { eventConfig } from '../data/eventConfig';

const routeTextures = {
  '/home': eventConfig.backgrounds.wormhole,
  '/about': eventConfig.backgrounds.energyWave,
  '/themes': eventConfig.backgrounds.portal,
  '/guidelines': eventConfig.backgrounds.lightning,
  '/timeline': eventConfig.backgrounds.portal,
  '/team': eventConfig.backgrounds.lightning,
  '/sponsors': eventConfig.backgrounds.nebula,
  '/contact': eventConfig.backgrounds.energyWave,
};

export default function MultiverseBackdrop({ pathname }) {
  const texture = routeTextures[pathname] || routeTextures['/home'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070A0D]"
    >
      {/* Slowly Moving Cosmic Nebula Base */}
      <img
        src={eventConfig.backgrounds.nebula}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-screen animate-galaxy-drift"
      />

      {/* Route-Specific Dimensional Texture */}
      <motion.img
        key={texture}
        src={texture}
        alt=""
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.16 }}
        transition={{ duration: 0.9 }}
        className="absolute inset-0 h-full w-full object-cover mix-blend-screen"
      />

      {/* Faint CSS Cyber Grid */}
      <div className="bg-multiverse-grid absolute inset-0 opacity-75" />

      {/* Unified Emerald & Teal Radial Glows */}
      <div className="absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-[#27D982]/14 blur-[160px]" />
      <div className="absolute right-1/5 bottom-0 h-[480px] w-[480px] rounded-full bg-[#16A085]/14 blur-[160px]" />

      {/* Dark Vignette for Readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070A0D_92%)]" />
    </div>
  );
}
