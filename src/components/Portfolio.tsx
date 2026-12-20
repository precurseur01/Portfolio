import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import projectsData from '../constant/data/project';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Portfolio = () => {
  const { t } = useTranslation();
  const projects = projectsData();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-ink-50 dark:bg-ink-900/40 relative overflow-hidden">
      <div className="container-page" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <span className="eyebrow mb-4">
              <span className="w-6 h-px bg-brand" /> {t('projects.title')}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
              Travaux récents <span className="text-ink-400 dark:text-ink-500">& études de cas.</span>
            </h2>
            <p className="text-lg text-ink-600 dark:text-ink-300 mt-5">
              {t('projects.description')}
            </p>
          </div>
          <a href="#contact" className="btn-ghost shrink-0">
            Un projet similaire ? <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="group relative flex flex-col bg-white dark:bg-ink-900 rounded-3xl border border-ink-200/70 dark:border-ink-800 overflow-hidden hover:border-ink-950/20 dark:hover:border-ink-600 transition-all duration-300 hover:shadow-soft"
            >
              {/* Image + overlay result badge */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ink-100 to-ink-200/60 dark:from-ink-800 dark:to-ink-900">
                {/* Subtle grid backdrop */}
                <div className="absolute inset-0 dotted-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

                <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-7">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Result KPI badge */}
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 dark:bg-ink-950/90 backdrop-blur text-ink-950 dark:text-white text-xs font-medium shadow-soft">
                  <Sparkles size={12} className="text-brand" />
                  {project.result}
                </div>

                {/* Hover CTA */}
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-ink-950 text-xs font-medium shadow-soft opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  Voir le site <ArrowUpRight size={12} />
                </a>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-mono text-ink-400 dark:text-ink-500 tracking-wider">
                        {String(index + 1).padStart(2, '0')} · {project.year}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-ink-300 dark:bg-ink-700" />
                      <span className="text-[10px] font-mono text-ink-500 dark:text-ink-400 tracking-wider truncate">
                        {project.role}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-ink-950 dark:text-white group-hover:text-brand transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-ink-100 dark:border-ink-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-[11px] font-mono text-ink-500 dark:text-ink-300 bg-ink-100 dark:bg-ink-800 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 ml-3 shrink-0">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-400 dark:text-ink-500 hover:text-ink-950 dark:hover:text-white transition-colors"
                        aria-label="Code source"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-400 dark:text-ink-500 hover:text-ink-950 dark:hover:text-white transition-colors"
                      aria-label="Site live"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
