import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { certifications, educationDetails } from '../data/timeline';

export default function Education() {
  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Academic Background
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-slate-50 sm:text-3xl lg:text-4xl">
            Education &amp; Certifications
          </h2>
        </motion.div>

        {/* Single Modern Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="glass-card mt-8 rounded-2xl p-6 transition-all duration-300 hover:border-accent/35 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>

              <div>
                <span className="font-mono text-xs text-accent">{educationDetails.branch}</span>
                <h3 className="mt-1 font-heading text-xl font-bold text-slate-50 sm:text-2xl">
                  {educationDetails.degree}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{educationDetails.institution}</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Affiliation: {educationDetails.affiliation}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:flex-col md:items-end">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span className="font-mono">{educationDetails.duration}</span>
              </div>
              <div className="rounded-xl border border-accent/25 bg-accent/10 px-3.5 py-2 font-mono text-xs font-semibold text-accent">
                CGPA: {educationDetails.cgpa}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Strip */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card flex items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-accent/30"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-semibold text-slate-100">
                    {cert.title}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-accent">{cert.issuer}</p>
                <p className="mt-1.5 text-xs text-slate-400">{cert.focus}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
