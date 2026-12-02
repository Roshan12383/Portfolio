import { motion } from 'framer-motion';
import { Code2, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/skills';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="theme-page relative overflow-hidden border-t py-8 sm:py-10"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="theme-text-primary font-heading text-base font-bold"
        >
          {profile.name}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="theme-text-muted mt-0.5 text-xs sm:text-sm"
        >
          {profile.role}
        </motion.p>

        {/* Direct Email & Phone Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href={`mailto:${profile.email}`}
            className="theme-surface theme-text-secondary rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneFormatted.replace(/\s+/g, '')}`}
            className="theme-surface theme-text-secondary rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            {profile.phone}
          </a>
        </motion.div>

        {/* Circular Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.28 }}
          className="mt-4 flex items-center gap-2.5"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="theme-surface theme-text-secondary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="theme-surface theme-text-secondary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="theme-surface theme-text-secondary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="theme-surface theme-text-secondary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.a
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.35 }}
          href={profile.resumeUrl}
          download="Roshan_Resume.pdf"
          className="theme-text-muted mt-4 inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download resume</span>
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.42 }}
          className="theme-text-muted mt-4 text-xs"
        >
          &copy; 2026 {profile.name}. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}
