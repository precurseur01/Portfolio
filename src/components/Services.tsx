import { useTranslation } from 'react-i18next';
import servicesData from '../constant/data/serviceData';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Services = () => {
  const { t } = useTranslation();
  const services = servicesData(t);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features: Record<number, string[]> = {
    0: ['Architecture scalable', 'Design sur-mesure', 'Déploiement + monitoring'],
    1: ['Design system', 'Prototype interactif', 'Handoff dev'],
    2: ['Audit Lighthouse 95+', 'SEO technique', 'Core Web Vitals'],
    3: ['Infra AWS / Vercel', 'CI/CD automatisé', 'Monitoring 24/7'],
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-white dark:bg-ink-950 relative overflow-hidden">
      <div className="container-page" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="eyebrow mb-4">
            <span className="w-6 h-px bg-brand" /> {t('services.title')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
            {t('services.services&')}
            <span className="text-ink-400 dark:text-ink-500">{t('services.customizedSolutions')}</span>
          </h2>
          <p className="text-lg text-ink-600 dark:text-ink-300 mt-5">
            {t('services.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isPopular = index === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
                className={`relative p-7 rounded-3xl flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                  isPopular
                    ? 'bg-ink-950 dark:bg-brand text-white shadow-glow'
                    : 'bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 hover:border-ink-950/20 dark:hover:border-ink-600 hover:shadow-soft'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-2.5 right-5 px-2.5 py-1 rounded-full bg-gold text-ink-950 text-[10px] font-bold uppercase tracking-wider">
                    Populaire
                  </span>
                )}

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 ${
                    isPopular
                      ? 'bg-white/10 text-white'
                      : 'bg-ink-950 dark:bg-white text-white dark:text-ink-950'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className={`font-display text-xl font-semibold mb-2 ${isPopular ? 'text-white' : 'text-ink-950 dark:text-white'}`}>
                  {service.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-5 ${isPopular ? 'text-white/80' : 'text-ink-600 dark:text-ink-300'}`}>
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {features[index]?.map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2 text-xs ${isPopular ? 'text-white/90' : 'text-ink-600 dark:text-ink-300'}`}
                    >
                      <Check size={14} className={isPopular ? 'text-accent-soft mt-0.5' : 'text-brand mt-0.5'} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className={`mt-auto pt-5 border-t ${isPopular ? 'border-white/15' : 'border-ink-100 dark:border-ink-800'}`}>
                  <div className={`font-display text-lg font-semibold ${isPopular ? 'text-white' : 'text-ink-950 dark:text-white'}`}>
                    {service.price}
                  </div>
                  <a
                    href="#contact"
                    className={`inline-flex items-center gap-1.5 text-sm font-medium mt-3 ${
                      isPopular ? 'text-accent-soft hover:text-white' : 'text-ink-950 dark:text-white hover:text-brand dark:hover:text-brand-soft'
                    }`}
                  >
                    {t('services.learnMore')}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
