import React from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: t('nav.about') },
    { href: '#portfolio', label: t('nav.portfolio') },
    { href: '#services', label: t('nav.services') },
    { href: '#process', label: 'Process' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-3 sm:pt-5">
      <div className="container-page">
        <div
          className={`flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-white/80 dark:bg-ink-900/80 backdrop-blur-xl border-ink-200/80 dark:border-ink-800/80 shadow-soft'
              : 'bg-white/50 dark:bg-ink-900/40 backdrop-blur-md border-white/60 dark:border-white/10'
          }`}
        >
          <Logo />

          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-ink-600 hover:text-ink-950 hover:bg-ink-100 dark:text-ink-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 pl-4 pr-2 py-2 rounded-full bg-ink-950 text-white dark:bg-white dark:text-ink-950 text-sm font-medium hover:bg-brand dark:hover:bg-brand dark:hover:text-white transition-colors ml-1"
            >
              Discutons
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/15 dark:bg-ink-950/15">
                <ArrowUpRight size={14} />
              </span>
            </a>

            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-ink-950 text-white dark:bg-white dark:text-ink-950"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden container-page mt-2 animate-fade-up">
          <div className="card p-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 btn-primary justify-center"
            >
              Discutons <ArrowUpRight size={16} />
            </a>
            <div className="mt-3 pt-3 border-t border-ink-100 dark:border-ink-800">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
