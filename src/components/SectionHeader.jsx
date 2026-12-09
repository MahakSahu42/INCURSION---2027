import { motion } from 'framer-motion';

export default function SectionHeader({ tag, heading, subheading, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-14 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}`}
    >
      {tag && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#0A0F20]/80 px-4 py-1.5 font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
          {tag}
        </div>
      )}

      <h2 className="font-display text-3xl font-bold tracking-wider text-white uppercase sm:text-4xl lg:text-5xl">
        <span className="text-gradient-incursion">{heading}</span>
      </h2>

      <div
        className={`mt-5 flex items-center gap-2 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#8B5CF6]" />
        <span className="h-2 w-2 rotate-45 border border-[#00E5FF] bg-[#8B5CF6]/50 shadow-[0_0_10px_#00E5FF]" />
        <span className="h-[2px] w-24 bg-gradient-to-r from-[#8B5CF6] via-[#2563EB] to-[#00E5FF]" />
        <span className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#00E5FF]" />
      </div>

      {subheading && (
        <p className="mt-5 text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {subheading}
        </p>
      )}
    </motion.div>
  );
}
