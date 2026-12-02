import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-14 sm:py-20">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
        >
          <span className="theme-surface theme-text-secondary inline-flex items-center rounded-full border px-3.5 py-1 font-mono text-xs">
            B.Tech CSE (2023–2027) · Final Year
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="theme-text-primary relative mt-4 block font-heading text-3xl font-bold sm:text-4xl"
        >
          @RoshanKumar
        </motion.h2>

        <div className="theme-text-secondary mt-6 space-y-4 text-base leading-relaxed sm:text-[17px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            I am <strong className="theme-text-primary font-semibold">Roshan Kumar</strong> from
            Pali, Rajasthan, currently pursuing my{' '}
            <strong className="theme-text-primary font-semibold">
              B.Tech in Computer Science &amp; Engineering
            </strong>{' '}
            at{' '}
            <strong className="theme-text-primary font-semibold">
              Geetanjali Institute of Technical Studies, Udaipur
            </strong>
            .
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="theme-text-muted"
          >
            I am a Full Stack Developer specializing in MERN Stack and Next.js, passionate about
            building scalable web applications and AI-powered solutions. I enjoy developing products
            from frontend interfaces to backend APIs and database architecture, with a focus on
            solving real-world problems through technology.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
