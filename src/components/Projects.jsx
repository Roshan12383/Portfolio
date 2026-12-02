import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';

function BrowserMockup({ project }) {
  const hasLiveDemo = project.liveUrl && project.liveUrl !== '#';
  const targetUrl = hasLiveDemo ? project.liveUrl : project.githubUrl;

  return (
    <motion.a
      whileHover={{ y: -4 }}
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} (${hasLiveDemo ? 'Live Demo' : 'GitHub Repository'})`}
      className="theme-surface group/frame relative block overflow-hidden rounded-2xl border shadow-xl transition-all duration-300 hover:border-accent/60 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/55 to-transparent opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
      />

      {/* Browser Top Chrome */}
      <div className="theme-surface-alt flex items-center justify-between border-b px-4 py-2.5">
        <svg width="42" height="10" viewBox="0 0 42 10" fill="none" aria-hidden="true">
          <circle cx="5" cy="5" r="4" fill="#64748B" />
          <circle cx="21" cy="5" r="4" fill="#64748B" />
          <circle cx="37" cy="5" r="4" fill="#34D399" fillOpacity="0.9" />
        </svg>

        <div className="theme-surface theme-text-muted mx-3 flex flex-1 items-center justify-center gap-1.5 rounded-md border px-3 py-1 font-mono text-[11px]">
          <Lock className="h-3 w-3 text-emerald-600 dark:text-accent" aria-hidden="true" />
          <span className="truncate">{project.domainLabel}</span>
        </div>

        <span className="theme-text-muted font-mono text-[10px]">{project.year}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle} interface screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/frame:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-40 transition-opacity duration-300 group-hover/frame:opacity-80"
        />

        <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex translate-y-1 items-center gap-1.5 rounded-full border border-accent/40 bg-slate-950/90 px-3 py-1.5 font-mono text-[11px] font-medium text-accent opacity-0 backdrop-blur-md transition-all duration-300 group-hover/frame:translate-y-0 group-hover/frame:opacity-100">
          <span>{hasLiveDemo ? 'Open Live Project' : 'Open GitHub Repo'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <h2 className="theme-text-primary relative inline-block font-heading text-3xl font-bold sm:text-4xl">
              My Projects
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-48 bg-accent/20 blur-lg"
              />
            </h2>
            <p className="theme-text-muted mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
              Here are some of the real-world full-stack &amp; AI systems I&apos;ve built—click any
              project preview to open it directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project category filter">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeCategory === cat
                    ? 'bg-accent text-slate-950 shadow-glow-sm'
                    : 'theme-surface theme-text-secondary border hover:border-accent/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Alternating 2-Column Editorial Showcase — Sequential Scroll Reveal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-14 space-y-16 sm:space-y-24"
          >
            {filteredProjects.map((project, index) => {
              const reverseOnDesktop = index % 2 === 1;
              const hasLiveDemo = project.liveUrl && project.liveUrl !== '#';
              return (
                <article
                  key={project.id}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Screenshot Mockup */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45 }}
                    className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-2' : ''}`}
                  >
                    <BrowserMockup project={project} />
                  </motion.div>

                  {/* Project Details — Each block staggered smoothly */}
                  <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-1' : ''}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                      className="flex flex-wrap items-center gap-2.5"
                    >
                      <h3 className="theme-text-primary font-heading text-2xl font-bold sm:text-3xl">
                        {project.title}
                      </h3>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-accent">
                        0{index + 1}
                      </span>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.35, delay: 0.14 }}
                      className="mt-1 text-sm font-medium text-emerald-600 dark:text-accent"
                    >
                      {project.subtitle}
                    </motion.p>

                    <ul className="mt-5 space-y-2.5">
                      {project.features.map((feat, fIdx) => (
                        <motion.li
                          key={feat}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.05 }}
                          transition={{ duration: 0.3, delay: 0.18 + fIdx * 0.07 }}
                          className="theme-text-secondary flex items-start gap-2.5 text-sm leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.35, delay: 0.42 }}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="theme-surface theme-text-secondary rounded-full border px-3 py-1 text-xs transition-colors hover:border-accent/40"
                        >
                          {item}
                        </span>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.35, delay: 0.5 }}
                      className="mt-6 flex flex-wrap items-center gap-3"
                    >
                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        href={hasLiveDemo ? project.liveUrl : project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>{hasLiveDemo ? 'Live Demo' : 'GitHub Repo'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </motion.a>

                      {hasLiveDemo && (
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="theme-surface theme-text-secondary inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium transition-colors hover:border-accent/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </motion.a>
                      )}
                    </motion.div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
