import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, PenTool, Code2, Rocket } from 'lucide-react';

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      icon: Compass,
      title: 'Discovery',
      duration: 'Semaine 1',
      desc: 'On cadre ensemble le problème, les utilisateurs cibles et les contraintes techniques. Un brief net évite les surprises.',
    },
    {
      icon: PenTool,
      title: 'Design',
      duration: 'Semaine 2',
      desc: 'Wireframes, parcours puis UI haute-fidélité. Vous validez avant toute ligne de code — zéro aller-retour inutile.',
    },
    {
      icon: Code2,
      title: 'Build',
      duration: 'Semaines 3–6',
      desc: 'Développement en sprints courts avec previews déployées. Vous voyez le produit avancer en temps réel.',
    },
    {
      icon: Rocket,
      title: 'Ship',
      duration: 'Semaine 7',
      desc: 'Mise en production, monitoring, analytics. Formation incluse + 30 jours de support offerts.',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-ink-50 dark:bg-ink-900/40 relative overflow-hidden">
      <div className="absolute inset-0 dotted-grid opacity-50 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #6366F1, transparent 60%)' }}
      />

      <div className="container-page relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="eyebrow mb-4">
            <span className="w-6 h-px bg-brand" /> Méthode
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
            De l'idée à la mise en ligne,{' '}
            <span className="text-ink-400 dark:text-ink-500">en 4 étapes claires.</span>
          </h2>
          <p className="text-lg text-ink-600 dark:text-ink-300 mt-5">
            Un process éprouvé pour livrer vite, sans couper les coins. Chaque étape a un livrable et une date.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className="relative p-7 rounded-3xl bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 hover:border-ink-950/20 dark:hover:border-ink-600 hover:shadow-soft transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-ink-950 dark:bg-white text-white dark:text-ink-950 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-ink-400 dark:text-ink-500 tracking-wider">
                    0{i + 1}
                  </span>
                </div>
                <div className="text-xs font-mono text-brand uppercase tracking-wider mb-2">
                  {step.duration}
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-950 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
