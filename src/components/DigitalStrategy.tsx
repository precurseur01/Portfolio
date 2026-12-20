import { motion, useInView } from 'framer-motion';
import { Share2, Users, PenTool, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

export default function DigitalStrategy() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const items = [
    { icon: Users, title: t('digital.items.community.title'), desc: t('digital.items.community.desc') },
    { icon: PenTool, title: t('digital.items.content.title'), desc: t('digital.items.content.desc') },
    { icon: Share2, title: t('digital.items.visibility.title'), desc: t('digital.items.visibility.desc') },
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
            <span className="w-6 h-px bg-accent" /> Communication digitale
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
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className="group p-7 rounded-3xl bg-ink-50 dark:bg-ink-900 hover:bg-ink-950 dark:hover:bg-brand hover:text-white transition-all duration-500 border border-ink-200/70 dark:border-ink-800"
              >
                <div className="w-11 h-11 rounded-xl bg-ink-950 dark:bg-white group-hover:bg-white dark:group-hover:bg-ink-950 text-white dark:text-ink-950 group-hover:text-ink-950 dark:group-hover:text-white flex items-center justify-center mb-6 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-ink-950 dark:text-white group-hover:text-white dark:group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-600 dark:text-ink-300 group-hover:text-white/80 dark:group-hover:text-white/80 leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://cm.freedry.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t('digital.cta')}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
