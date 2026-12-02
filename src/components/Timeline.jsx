import { motion } from 'framer-motion';
import { timelineItems } from '../data/timeline';

export default function Timeline() {
  return (
    <section id="journey" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Journey
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-slate-50 sm:text-3xl lg:text-4xl">
            How I&apos;ve Grown as a Builder
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            From computer science fundamentals to multi-agent LangGraph AI and containerized MERN
            microservices.
          </p>
        </motion.div>

        <div className="relative mt-10 pl-6 sm:pl-8">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-accent/60 via-white/15 to-transparent sm:left-3.5"
          />

          <div className="space-y-6">
            {timelineItems.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="relative"
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-accent/60 bg-canvas sm:-left-[26px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <div className="glass-card rounded-2xl p-5 transition-colors hover:border-accent/35 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-accent">{item.phase}</span>
                    <span className="font-mono text-[11px] text-slate-500">Step {item.step}</span>
                  </div>

                  <h3 className="mt-1.5 font-heading text-lg font-semibold text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
