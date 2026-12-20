import { Facebook, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';

const Footer = () => {
  const { t } = useTranslation();

  const socials = [
    { Icon: Github, href: 'https://github.com/precurseur01', label: 'GitHub' },
    { Icon: Linkedin, href: 'https://linkedin.com/in/yndris-douanla-060968273', label: 'LinkedIn' },
    { Icon: Mail, href: 'mailto:yndriswilf@gmail.com', label: 'Email' },
    { Icon: Facebook, href: 'https://www.facebook.com/share/1BC6jjWT3G/?mibextid=wwXIfr', label: 'Facebook' },
  ];

  return (
    <footer className="bg-ink-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 dotted-grid opacity-[0.03]" />

      <div className="container-page relative py-20">
        {/* Big CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <h3 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
              Prêt à faire décoller <br />
              <span className="text-ink-400">votre prochain projet ?</span>
            </h3>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-ink-950 font-medium text-sm hover:bg-brand hover:text-white transition-colors">
            Démarrer maintenant <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-16">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="text-sm text-ink-400 mt-5 max-w-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-500 mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3">
              {[
                { href: '#about', label: t('nav.about') },
                { href: '#portfolio', label: t('nav.portfolio') },
                { href: '#services', label: t('nav.services') },
                { href: '#process', label: 'Process' },
                { href: '#contact', label: t('nav.contact') },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-ink-300 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-500 mb-4">
              {t('footer.followMe')}
            </h4>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white hover:text-ink-950 text-ink-300 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 mt-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500">
          <p>© {new Date().getFullYear()} Yndris Douanla · {t('footer.rights')}</p>
          <p className="font-mono">Conçu & codé à Yaoundé, Cameroun 🇨🇲</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
