import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
} from 'lucide-react';
import { eventConfig } from '../data/eventConfig';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    const endpoint = eventConfig.contact.formEndpoint?.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Transmission failed');
        setStatus({
          state: 'success',
          message: 'Transmission confirmed. The INCURSION 2027 desk will respond shortly.',
        });
        setForm(initialForm);
      } catch {
        setStatus({
          state: 'error',
          message: 'Could not reach the configured endpoint. Check contact.formEndpoint in eventConfig.js.',
        });
      }
    } else {
      setTimeout(() => {
        setStatus({
          state: 'success',
          message:
            'Message validated! Add your form backend URL in eventConfig.js (contact.formEndpoint) for live delivery.',
        });
        setForm(initialForm);
      }, 450);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen pt-28 pb-24">
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <div className="glass-panel-dark mb-4 inline-flex items-center gap-2 rounded-full border border-[#DC2626]/50 px-4 py-1.5 font-orbitron text-[11px] font-semibold tracking-[0.2em] text-[#DC2626] uppercase">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            BLACK WIDOW // CLASSIFIED COMMS
          </div>

          <h1 className="font-cinzel text-3xl font-black tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
            {eventConfig.contact.heading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {eventConfig.contact.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Seamlessly Blended Black Widow + Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-5"
          >
            {/* Feathered Borderless Black Widow */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.4)_0%,transparent_75%)] blur-2xl"
              />
              <div
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 78% 78% at 50% 46%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
                  maskImage:
                    'radial-gradient(ellipse 78% 78% at 50% 46%, black 35%, rgba(0,0,0,0.65) 60%, transparent 90%)',
                }}
                className="relative overflow-hidden"
              >
                <img
                  src={eventConfig.images.blackWidow}
                  alt="Black Widow — Classified Communications"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-[#DC2626]/30 to-transparent animate-scanline"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40" />
              </div>
            </div>

            {/* Frosted Contact Details */}
            <div className="glass-panel-dark space-y-4 rounded-2xl border border-[#94A3B8]/20 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                <div>
                  <p className="font-orbitron text-[10px] tracking-widest text-[#94A3B8] uppercase">
                    OFFICIAL EMAIL
                  </p>
                  <p className="mt-0.5 text-sm text-white">{eventConfig.contact.email}</p>
                </div>
              </div>

              {eventConfig.contact.phones.map((p, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                  <div>
                    <p className="font-orbitron text-[10px] tracking-widest text-[#94A3B8] uppercase">
                      {p.label}
                    </p>
                    <p className="mt-0.5 text-sm text-white">{p.number}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                <div>
                  <p className="font-orbitron text-[10px] tracking-widest text-[#94A3B8] uppercase">
                    CAMPUS ADDRESS
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-300">
                    {eventConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                <a
                  href={eventConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#94A3B8]/25 bg-black/40 px-4 py-2 font-orbitron text-[11px] text-slate-200 transition hover:border-[#DC2626] hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#DC2626]" />
                  <span>INSTAGRAM</span>
                </a>
                <a
                  href={eventConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#94A3B8]/25 bg-black/40 px-4 py-2 font-orbitron text-[11px] text-slate-200 transition hover:border-[#DC2626] hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#DC2626]" />
                  <span>LINKEDIN</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="glass-panel-dark overflow-hidden rounded-2xl border border-[#94A3B8]/20">
              {eventConfig.contact.mapEmbedUrl ? (
                <iframe
                  title="MITS Gwalior Map"
                  src={eventConfig.contact.mapEmbedUrl}
                  className="h-48 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-44 flex-col items-center justify-center gap-1.5 p-6 text-center">
                  <MapPin className="h-6 w-6 text-[#DC2626]" />
                  <p className="font-orbitron text-xs font-bold tracking-widest text-white uppercase">
                    GOOGLE MAPS EMBED PLACEHOLDER
                  </p>
                  <p className="font-sans text-xs text-[#94A3B8]">
                    Configure <code>contact.mapEmbedUrl</code> in <code>eventConfig.js</code>
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Frosted Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel-dark rounded-3xl border border-[#DC2626]/35 p-6 sm:p-9"
            >
              <h2 className="font-cinzel text-xl font-bold tracking-wider text-white uppercase sm:text-2xl">
                SEND SECURE TRANSMISSION
              </h2>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Direct line to the Innovation and DIY Club, MITS Gwalior.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="widow-name"
                    className="mb-2 block font-orbitron text-[11px] tracking-widest text-[#94A3B8] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="widow-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#94A3B8]/25 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#DC2626]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="widow-email"
                    className="mb-2 block font-orbitron text-[11px] tracking-widest text-[#94A3B8] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="widow-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#94A3B8]/25 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#DC2626]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="widow-subject"
                  className="mb-2 block font-orbitron text-[11px] tracking-widest text-[#94A3B8] uppercase"
                >
                  Subject
                </label>
                <input
                  id="widow-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Sponsorship / Track Inquiry / Support"
                  className="w-full rounded-xl border border-[#94A3B8]/25 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#DC2626]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#DC2626]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="widow-message"
                  className="mb-2 block font-orbitron text-[11px] tracking-widest text-[#94A3B8] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="widow-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-[#94A3B8]/25 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#DC2626]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#DC2626]">{errors.message}</p>
                )}
              </div>

              {status.state === 'success' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div className="mt-5 rounded-xl border border-[#DC2626]/50 bg-[#DC2626]/10 p-4 text-xs text-rose-300">
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#DC2626]/70 bg-gradient-to-r from-[#DC2626] to-[#991b1b] px-6 py-4 font-orbitron text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_26px_rgba(220,38,38,0.35)] transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status.state === 'submitting' ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
