import { motion } from 'framer-motion';
import { skillRows } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="pb-16 pt-4 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="theme-text-primary font-heading text-xl font-bold sm:text-2xl"
        >
          My Skills
        </motion.h2>

        <div className="mt-5 space-y-3.5">
          {skillRows.map((row, idx) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -2 }}
              className="theme-surface group relative overflow-hidden rounded-xl border px-5 py-4 transition-all duration-300 hover:border-accent/50 hover:shadow-glow-sm"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-accent/[0.14] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2">
                <span className="theme-text-primary shrink-0 text-sm font-semibold">
                  {row.label}
                </span>
                <span className="theme-text-muted hidden sm:inline" aria-hidden="true">
                  —
                </span>
                <p className="theme-text-muted text-sm leading-relaxed">
                  {row.items.join(', ')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
