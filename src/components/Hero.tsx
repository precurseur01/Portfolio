import { ArrowUpRight, Sparkles, Star } from 'lucide-react';
import { Img } from '../constant';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Hero = () => {
  const { t } = useTranslation();

  const trustStack = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL',
  ];

  return (
    <section id="accueil" className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-50 via-white to-ink-50 dark:from-ink-950 dark:via-ink-900 dark:to-ink-950" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-3xl opacity-40 dark:opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25), transparent 60%)' }}
        />
        <div className="absolute inset-0 dotted-grid opacity-50 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      </div>

      <div className="container-page">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 shadow-soft"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                <span className="relative rounded-full w-2 h-2 bg-accent" />
              </span>
              <span className="text-xs font-medium text-ink-700 dark:text-ink-200">{t('hero.avaibility')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[42px] leading-[1.05] sm:text-6xl lg:text-7xl font-semibold text-ink-950 dark:text-white tracking-[-0.02em]"
            >
              Je conçois des{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient">produits web</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 0 100 5 T 200 5" stroke="#6366F1" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
                </svg>
              </span>
              <br />
              rapides, nets et qui convertissent.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-ink-600 dark:text-ink-300 leading-relaxed max-w-xl"
            >
              Développeur freelance full-stack basé à Yaoundé. J'aide fondateurs & équipes marketing à livrer des sites, SaaS et landings qui tiennent la promesse — design soigné, code solide, livraison rapide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#contact" className="btn-primary">
                Démarrer un projet
                <ArrowUpRight size={16} />
              </a>
              <a href="#portfolio" className="btn-secondary">
                Voir mes réalisations
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-8 border-t border-ink-200 dark:border-ink-800"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-xs text-ink-500 dark:text-ink-400 font-medium">
                  <span className="text-ink-900 dark:text-white font-semibold">10+ projets livrés</span> · 5+ ans d'expérience
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {trustStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono text-ink-600 dark:text-ink-300 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-800 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[320px] h-[380px] sm:w-[400px] sm:h-[480px]">
              <div className="absolute inset-0 rounded-[2.5rem] border border-ink-200 dark:border-ink-800 rotate-3" />
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand/15 to-accent/15 -rotate-2" />

              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden bg-ink-100 dark:bg-ink-800 shadow-soft">
                <img
                  src={Img.newimgynd}
                  alt="Yndris Douanla - Développeur Full-Stack"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/30 to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -left-4 sm:-left-10 bottom-16 bg-white dark:bg-ink-900 rounded-2xl p-4 shadow-soft border border-ink-200 dark:border-ink-800 w-[180px]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={14} className="text-brand" />
                  <span className="text-xs font-medium text-ink-500 dark:text-ink-400">Satisfaction</span>
                </div>
                <div className="font-display text-3xl font-semibold text-ink-950 dark:text-white">100%</div>
                <div className="text-[11px] text-ink-500 dark:text-ink-400 mt-0.5">clients recommandent</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="absolute -right-4 sm:-right-8 top-10 bg-ink-950 dark:bg-white text-white dark:text-ink-950 rounded-2xl p-4 shadow-soft w-[160px]"
              >
                <div className="text-[11px] text-ink-400 dark:text-ink-500 font-mono uppercase tracking-wider mb-1">Dispo</div>
                <div className="font-display text-base font-semibold leading-tight">
                  Prochain créneau
                </div>
                <div className="text-xs text-accent-soft dark:text-brand font-mono mt-1">Janvier 2027</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
