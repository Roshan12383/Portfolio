import { motion } from 'framer-motion';
import { BrainCircuit, Layers, Rocket, Zap } from 'lucide-react';
import { whyHireReasons } from '../data/timeline';

const ICON_MAP = {
  BrainCircuit,
  Layers,
  Rocket,
  Zap,
};

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Value Proposition</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-slate-50 sm:text-3xl lg:text-4xl">
            Why Work With Me
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            I don&apos;t just learn MERN — I build real products with it, combining clean code with
            product ownership.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyHireReasons.map((reason, idx) => {
            const Icon = ICON_MAP[reason.icon] || Rocket;
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-accent/40 hover:shadow-glow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">0{idx + 1}</span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-semibold text-slate-100">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {reason.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <span className="font-mono text-xs font-medium text-accent">{reason.metric}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
