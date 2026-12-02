import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { profile } from '../data/skills';

const CODE_LINES = [
  { text: 'const roshan = {', tone: 'keyword' },
  { text: '  role: "Full Stack (MERN + AI)",', tone: 'code' },
  { text: '  focus: "real products",', tone: 'code' },
  { text: '  based: "India",', tone: 'code' },
  { text: '};', tone: 'keyword' },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_LINES.map((l) => l.text).join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] items-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Side — Direct One-by-One Reveal */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="theme-text-muted text-sm font-medium sm:text-base"
          >
            Hi, I&apos;m Roshan Kumar
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="theme-text-primary mt-2 font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl"
          >
            Full Stack Developer (MERN &amp; AI)
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="theme-text-muted mt-4 max-w-xl text-base leading-relaxed sm:text-lg"
          >
            Building scalable web applications and AI-powered products with React, Next.js,
            Node.js, MongoDB, and LangGraph.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.34 }}
            className="theme-text-secondary mt-5 inline-flex items-center gap-2 text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Open to Job &amp; Internship Opportunities</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={profile.resumeUrl}
              download="Roshan_Resume.pdf"
              className="theme-surface theme-text-primary inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-all hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="theme-text-secondary h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-glow-sm transition-all hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Get in Touch</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Side Minimal developer.js Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ y: -3 }}
          className="lg:col-span-5"
        >
          <div className="glass-card group relative overflow-hidden rounded-2xl transition-all duration-300 hover:border-accent/45 hover:shadow-glow">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
            />
            <div className="theme-surface-alt flex items-center justify-between border-b px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
              </div>

              <span className="theme-text-muted font-mono text-xs">developer.js</span>

              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy code snippet"
                className="theme-text-muted inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-accent" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <pre className="overflow-x-auto font-mono text-xs leading-7 sm:text-sm">
                <code>
                  {CODE_LINES.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                      className="whitespace-pre"
                    >
                      {line.tone === 'keyword' ? (
                        <>
                          <span className="text-emerald-600 dark:text-accent">
                            {line.text.startsWith('const') ? 'const ' : line.text}
                          </span>
                          {line.text.startsWith('const') && (
                            <span className="theme-text-primary">roshan = {'{'}</span>
                          )}
                        </>
                      ) : (
                        <span className="theme-text-secondary">{line.text}</span>
                      )}
                    </motion.div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
