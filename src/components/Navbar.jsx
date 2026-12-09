import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, Menu, Sparkles, X } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Navbar({ onRegisterClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#07080D]/90 shadow-[0_10px_35px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          : 'border-b border-white/5 bg-[#07080D]/45 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Home Navigation Brand Button */}
        <Link to="/home" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1B5E3A] bg-[#0A0F0D]/90 shadow-[0_0_20px_rgba(27,94,58,0.5)] transition group-hover:border-[#4ade80]">
            <Home className="h-4 w-4 text-[#4ade80]" />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-sm font-extrabold tracking-[0.18em] text-doom-silver sm:text-base">
              INCURSION <span className="text-[#4ade80]">2027</span>
            </span>
            <span className="font-orbitron text-[9px] tracking-[0.22em] text-[#A6B1AE] uppercase">
              MITS GWALIOR
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 xl:flex">
          {eventConfig.navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `relative rounded-md px-3 py-2 font-orbitron text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white shadow-[inset_0_-2px_0_#4ade80]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Register CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden items-center gap-2 rounded-lg border border-[#4ade80]/50 bg-gradient-to-r from-[#1B5E3A] to-[#0f3d24] px-5 py-2.5 font-orbitron text-[11px] font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_24px_rgba(27,94,58,0.55)] transition hover:scale-[1.03] hover:border-[#A6B1AE] hover:shadow-[0_0_32px_rgba(74,222,128,0.45)] sm:inline-flex cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4ade80]" />
            <span>REGISTER NOW</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-slate-200 transition hover:border-[#4ade80] hover:text-white xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#07080D]/95 backdrop-blur-2xl xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {eventConfig.navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 font-orbitron text-xs tracking-[0.18em] uppercase transition ${
                      isActive
                        ? 'border border-[#4ade80]/40 bg-[#1B5E3A]/30 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#4ade80]/50 bg-gradient-to-r from-[#1B5E3A] to-[#0f3d24] px-5 py-3 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#4ade80]" />
                <span>REGISTER NOW</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
