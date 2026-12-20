import { useTranslation } from 'react-i18next';
import useSkills from '../constant/data/skillData';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const skills = useSkills();
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: '10+', label: t('about.completedProjects') },
    { value: '5+', label: t('about.yearsOfExperience') },
    { value: '100%', label: t('about.customerSatisfaction') },
    { value: '< 48h', label: 'Temps de réponse' },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-white dark:bg-ink-950 relative overflow-hidden">
      <div className="container-page" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="eyebrow mb-4">
            <span className="w-6 h-px bg-brand" /> {t('about.title')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
            {t('about.versatilityExcellence')} —{' '}
            <span className="text-ink-400 dark:text-ink-500">la polyvalence sans compromis.</span>
          </h2>
          <p className="text-lg text-ink-600 dark:text-ink-300 leading-relaxed mt-6">
            {t('about.description')} <span className="text-ink-950 dark:text-white font-medium">{t('about.description1')}</span>
            {t('about.description2')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink-200 dark:bg-ink-800 rounded-3xl overflow-hidden border border-ink-200 dark:border-ink-800 mb-20"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-white dark:bg-ink-900 p-6 sm:p-8">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight">
                {s.value}
              </div>
              <div className="text-sm text-ink-500 dark:text-ink-400 mt-2">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="group relative p-7 rounded-3xl bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 hover:border-ink-950/20 dark:hover:border-ink-600 transition-all duration-300 hover:shadow-soft"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-ink-950 dark:bg-white text-white dark:text-ink-950 flex items-center justify-center group-hover:bg-brand dark:group-hover:bg-brand dark:group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-ink-400 dark:text-ink-500 tracking-wider">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-950 dark:text-white mb-4">
                  {skill.name}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-mono text-ink-600 dark:text-ink-300 bg-ink-100 dark:bg-ink-800 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
