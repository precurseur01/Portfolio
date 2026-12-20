import { motion, useInView } from 'framer-motion';
import { Share2, Rocket, Sparkles, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

export default function DigitalStrategy() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const items = [
    {
      icon: Share2,
      title: t('digital.items.community.title'),
      desc: t('digital.items.community.desc'),
      meta: t('digital.items.community.meta'),
    },
    {
      icon: Rocket,
      title: t('digital.items.content.title'),
      desc: t('digital.items.content.desc'),
      meta: t('digital.items.content.meta'),
      featured: true,
    },
    {
      icon: Sparkles,
      title: t('digital.items.visibility.title'),
      desc: t('digital.items.visibility.desc'),
      meta: t('digital.items.visibility.meta'),
    },
  ];

  return (
    <section id="digital" className="py-24 sm:py-32 bg-white dark:bg-ink-950 relative overflow-hidden">
      <div className="container-page" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="eyebrow mb-4">
            <span className="w-6 h-px bg-accent" /> {t('digital.eyebrow')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
            {t('digital.title')}
          </h2>
          <p className="text-lg text-ink-600 dark:text-ink-300 mt-5">
            {t('digital.description.part1')}
            <span className="text-ink-950 dark:text-white font-medium">{t('digital.description.developer')}</span>
            {t('digital.description.part2')}
            <span className="text-ink-950 dark:text-white font-medium">{t('digital.description.digitalCom')}</span>
            {t('digital.description.part3')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((item, i) => {
            const Icon = item.icon;
            const featured = item.featured;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className={`relative p-7 rounded-3xl flex flex-col transition-all duration-300 hover:-translate-y-1 border ${
                  featured
                    ? 'bg-ink-950 dark:bg-accent text-white border-ink-950 dark:border-accent shadow-glow-emerald'
                    : 'bg-ink-50 dark:bg-ink-900 border-ink-200/70 dark:border-ink-800 hover:border-ink-950/20 dark:hover:border-ink-600 hover:shadow-soft'
                }`}
              >
                {featured && (
                  <span className="absolute -top-2.5 right-5 px-2.5 py-1 rounded-full bg-gold text-ink-950 text-[10px] font-bold uppercase tracking-wider">
                    360°
                  </span>
                )}

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 ${
                    featured
                      ? 'bg-white/10 text-white'
                      : 'bg-ink-950 dark:bg-white text-white dark:text-ink-950'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <h3
                  className={`font-display text-xl font-semibold mb-3 ${
                    featured ? 'text-white' : 'text-ink-950 dark:text-white'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    featured ? 'text-white/85' : 'text-ink-600 dark:text-ink-300'
                  }`}
                >
                  {item.desc}
                </p>

                <div
                  className={`mt-auto pt-5 border-t text-xs font-mono uppercase tracking-wider ${
                    featured
                      ? 'border-white/15 text-white/80'
                      : 'border-ink-100 dark:border-ink-800 text-ink-500 dark:text-ink-400'
                  }`}
                >
                  {item.meta}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          <a href="#contact" className="btn-primary">
            {t('digital.ctaPrimary')}
            <ArrowUpRight size={16} />
          </a>
          <a
            href="https://cm.freedry.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {t('digital.ctaSecondary')}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
