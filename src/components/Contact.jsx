import { motion } from 'framer-motion';
import { MapPin, Phone, Radio } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen pt-28 pb-24">
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:mb-14"
        >
          <div className="md:col-span-7">
            <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-emerald-300 uppercase">
              <Radio className="h-3.5 w-3.5 text-emerald-300" />
              Black Widow // Classified Comms
            </div>
            <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-emerald-300 via-white to-cyan-500 bg-clip-text text-transparent">
                {eventConfig.contact.heading}
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {eventConfig.contact.subheading}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.32)_0%,rgba(56,189,248,0.16)_48%,transparent_78%)] blur-2xl"
            />
            <div
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 48%, black 30%, rgba(0,0,0,0.85) 48%, rgba(0,0,0,0.45) 60%, transparent 78%)',
                maskImage:
                  'radial-gradient(ellipse 76% 78% at 50% 48%, black 30%, rgba(0,0,0,0.85) 48%, rgba(0,0,0,0.45) 60%, transparent 78%)',
              }}
              className="relative overflow-hidden"
            >
              <img
                src={eventConfig.images.blackWidow}
                alt="Black Widow"
                className="aspect-[16/10] w-full object-cover object-[50%_25%] sm:aspect-[16/8] md:aspect-[4/3]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080D]/45 via-transparent to-[#07080D]/25" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D]/70 via-transparent to-[#07080D]/10" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #07080D 0%, rgba(7,8,13,0.7) 7%, transparent 22%, transparent 78%, rgba(7,8,13,0.7) 93%, #07080D 100%), linear-gradient(180deg, #07080D 0%, transparent 24%, transparent 70%, rgba(7,8,13,0.45) 85%, #07080D 100%)',
                }}
              />
            </div>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-5"
          >
            <article className="glass-panel-dark rounded-3xl border border-emerald-400/25 p-6 shadow-[0_0_35px_rgba(34,197,94,0.08)] sm:p-7">
              <p className="mb-2 font-orbitron text-[11px] font-semibold tracking-[0.22em] text-emerald-300 uppercase">
                Visit us
              </p>
              <div className="flex items-start gap-4">
                <span className="mt-1 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-emerald-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-orbitron text-base font-bold leading-snug text-white sm:text-lg">
                    {eventConfig.identity.institution.replace(/\s*\(.*?\)/g, '')}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {eventConfig.contact.address}
                  </p>
                </div>
              </div>
            </article>

            <article className="glass-panel-dark rounded-3xl border border-emerald-400/25 p-6 shadow-[0_0_35px_rgba(34,197,94,0.08)] sm:p-7">
              <p className="font-orbitron text-[11px] font-semibold tracking-[0.22em] text-emerald-300 uppercase">
                Need help?
              </p>
              <h2 className="mt-1 font-orbitron text-xl font-bold text-white sm:text-2xl">
                Support Helpline
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <p className="shrink-0 font-orbitron text-[10px] font-semibold tracking-[0.18em] text-slate-300 uppercase">
                  Events &amp; Operations
                </p>
                <span className="h-px flex-1 bg-gradient-to-r from-emerald-300/60 to-transparent" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {eventConfig.contact.phones.map((phone) => (
                  <div
                    key={phone.name}
                    className="rounded-2xl border border-emerald-300/15 bg-black/30 p-4 transition hover:border-emerald-300/40"
                  >
                    <p className="font-orbitron text-[10px] font-semibold tracking-widest text-emerald-200 uppercase">
                      {phone.position}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-white">{phone.name}</h3>
                    <a
                      href={`tel:+91${phone.number.replace(/\s/g, '')}`}
                      className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-emerald-300"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                      {phone.number}
                    </a>
                  </div>
                ))}
              </div>
            </article>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-dark h-full min-h-[360px] overflow-hidden rounded-3xl border border-emerald-400/30 p-2 shadow-[0_0_40px_rgba(34,197,94,0.12)] sm:min-h-[500px]">
              {eventConfig.contact.mapEmbedUrl ? (
                <iframe
                  title="MITS Gwalior Map"
                  src={eventConfig.contact.mapEmbedUrl}
                  className="h-full min-h-[344px] w-full rounded-2xl border-0 sm:min-h-[484px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex min-h-[344px] flex-col items-center justify-center gap-2 p-6 text-center sm:min-h-[484px]">
                  <MapPin className="h-7 w-7 text-emerald-300" />
                  <p className="font-orbitron text-xs font-bold tracking-widest text-white uppercase">
                    Campus map
                  </p>
                  <p className="text-xs text-slate-400">
                    Configure <code>contact.mapEmbedUrl</code> in <code>eventConfig.js</code>
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-10">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel-dark relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-emerald-400/25 p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl"
            />
            <p className="font-orbitron text-[11px] font-semibold tracking-[0.22em] text-emerald-300 uppercase">
              Our organizers
            </p>
            <h2 className="mt-2 font-orbitron text-xl font-bold text-white sm:text-2xl">
              {eventConfig.identity.clubName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {eventConfig.contact.subheading}
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
              <Radio className="h-5 w-5 shrink-0 text-emerald-300" />
              <span className="font-orbitron text-xs tracking-wider text-slate-200">
                {eventConfig.identity.institutionShort}
              </span>
            </div>
          </motion.section>
        </div>
      </div>
    </section>
  );
}
