import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#07080D]/85 pt-14 pb-10 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/home" className="inline-block">
              <h2 className="font-cinzel text-2xl font-black tracking-[0.14em] text-doom-silver uppercase">
                {eventConfig.identity.name}
              </h2>
            </Link>
            <p className="mt-2 font-orbitron text-xs font-semibold tracking-[0.2em] text-[#4ade80] uppercase">
              {eventConfig.identity.taglineLine1} {eventConfig.identity.taglineLine2}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Organised by {eventConfig.identity.clubName}
              <br />
              Madhav Institute of Technology &amp; Science, Gwalior.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-orbitron text-xs font-semibold tracking-[0.22em] text-slate-200 uppercase">
              MULTIVERSE SECTORS
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {eventConfig.navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="font-orbitron text-xs tracking-wider text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-orbitron text-xs font-semibold tracking-[0.22em] text-slate-200 uppercase">
              CHANNELS
            </h3>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4 shrink-0 text-[#DC2626]" />
              <span className="truncate">{eventConfig.contact.email}</span>
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={eventConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#DC2626] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={eventConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-[#38BDF8] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-orbitron text-[11px] tracking-[0.18em] text-slate-400">
            {eventConfig.identity.copyright}
          </p>
          <p className="font-orbitron text-[10px] tracking-[0.18em] text-slate-500 uppercase">
            INNOVATION AND DIY CLUB • MITS GWALIOR
          </p>
        </div>
      </div>
    </footer>
  );
}
