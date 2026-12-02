import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { profile } from '../data/skills';

// Set VITE_FORMSPREE_ENDPOINT in .env before deploying if using Formspree
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setToast(null);

    try {
      if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setToast({
          type: 'success',
          text: 'Message sent! Thanks for reaching out — I will reply shortly.',
        });
        setForm({ name: '', email: '', message: '' });
      } else {
        // Fallback mailto flow until Formspree endpoint is configured
        const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
        const body = encodeURIComponent(
          `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
        );
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        setToast({
          type: 'success',
          text: 'Opening your email client to send the message directly to Roshan.',
        });
        setForm({ name: '', email: '', message: '' });
      }
    } catch {
      setToast({
        type: 'error',
        text: `Could not send automatically. Please email me directly at ${profile.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const directLinks = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.phoneFormatted,
      href: `tel:${profile.phoneFormatted.replace(/\s+/g, '')}`,
      icon: Phone,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/roshan-kumar-620334298',
      href: profile.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/Roshan12383',
      href: profile.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LeetCode',
      value: 'leetcode.com/u/RoshanKumawat1',
      href: profile.leetcode,
      icon: Code2,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid gap-10 lg:grid-cols-12"
        >
          {/* Left Info */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Get In Touch</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-slate-50 sm:text-3xl lg:text-4xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              I&apos;m currently looking for opportunities to grow as a Full Stack / MERN Stack
              Developer and contribute to real-world products.
            </p>

            <div className="mt-7 space-y-3">
              {directLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="glass-card flex items-center gap-3.5 rounded-xl px-4 py-3 transition-all hover:border-accent/40 hover:bg-accent/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-medium text-slate-200">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Founder Name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-canvas/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-canvas/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or team..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-canvas/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-glow-sm transition-all hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>

              {toast && (
                <div
                  role="status"
                  className={`mt-5 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
                    toast.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {toast.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span>{toast.text}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setToast(null)}
                    aria-label="Dismiss notification"
                    className="text-slate-400 hover:text-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
