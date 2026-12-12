import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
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
          ? 'border-b border-[#27D982]/25 bg-[#070A0D]/92 shadow-[0_10px_35px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          : 'border-b border-white/5 bg-[#070A0D]/55 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Top-Left Club Logo + Brand */}
        <Link to="/home" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#27D982]/40 bg-[#10171B] shadow-[0_0_16px_rgba(39,217,130,0.25)] transition group-hover:border-[#27D982]">
            <img
              src={eventConfig.images.clubLogo}
              alt="Innovation & DIY Club Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.12em] text-[#F1F5F4] sm:text-base">
              IN(C)URSION <span className="text-[#27D982]">2027</span>
            </span>
            <span className="text-[10px] font-medium tracking-[0.18em] text-[#AAB8B4] uppercase">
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
                `relative rounded-md px-3 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? 'bg-[#121B20] text-[#27D982] shadow-[inset_0_-2px_0_#27D982]'
                    : 'text-[#AAB8B4] hover:bg-[#10171B] hover:text-[#F1F5F4]'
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
            className="hidden items-center gap-2 rounded-lg border border-[#27D982]/50 bg-[#27D982] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#070A0D] uppercase shadow-[0_0_20px_rgba(39,217,130,0.28)] transition hover:bg-[#16A085] hover:text-[#F1F5F4] sm:inline-flex cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>REGISTER NOW</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#27D982]/25 bg-[#10171B] text-[#F1F5F4] transition hover:border-[#27D982] xl:hidden cursor-pointer"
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
            className="overflow-hidden border-t border-[#27D982]/20 bg-[#070A0D]/95 backdrop-blur-2xl xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {eventConfig.navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                      isActive
                        ? 'border border-[#27D982]/40 bg-[#121B20] text-[#27D982]'
                        : 'text-[#AAB8B4] hover:bg-[#10171B] hover:text-[#F1F5F4]'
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
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#27D982] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#070A0D] uppercase cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>REGISTER NOW</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
