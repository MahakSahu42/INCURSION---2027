import { Link } from 'react-router-dom';
import { Instagram, Linkedin, MapPin } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[#27D982]/20 bg-[#070A0D]/90 pt-14 pb-10 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/home" className="inline-block">
              <h2 className="text-2xl font-bold tracking-[0.1em] text-[#F1F5F4] uppercase">
                {eventConfig.identity.name}
              </h2>
            </Link>
            <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#27D982] uppercase">
              {eventConfig.identity.taglineLine1} {eventConfig.identity.taglineLine2}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#AAB8B4]">
              Organised by {eventConfig.identity.clubName}
              <br />
              Madhav Institute of Technology &amp; Science, Gwalior.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F1F5F4] uppercase">
              MULTIVERSE SECTORS
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {eventConfig.navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-xs font-medium tracking-wider text-[#AAB8B4] transition hover:text-[#27D982]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Venue & Social Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F1F5F4] uppercase">
              VENUE &amp; CHANNELS
            </h3>
            <p className="mt-4 flex items-start gap-2.5 text-sm text-[#AAB8B4]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#27D982]" />
              <span>
                <strong className="font-semibold text-[#F1F5F4]">Venue:</strong>{' '}
                {eventConfig.identity.venue}
              </span>
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={eventConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Innovation & DIY Club LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27D982]/25 bg-[#121B20] text-[#AAB8B4] transition duration-200 hover:-translate-y-0.5 hover:border-[#27D982] hover:text-[#27D982]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={eventConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Innovation & DIY Club Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27D982]/25 bg-[#121B20] text-[#AAB8B4] transition duration-200 hover:-translate-y-0.5 hover:border-[#27D982] hover:text-[#27D982]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#27D982]/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium tracking-[0.14em] text-[#AAB8B4]">
            {eventConfig.identity.copyright}
          </p>
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#AAB8B4] uppercase">
            12-HOUR NATIONAL-LEVEL HACKATHON • MITS GWALIOR
          </p>
        </div>
      </div>
    </footer>
  );
}
