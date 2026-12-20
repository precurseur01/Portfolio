type LogoProps = {
  variant?: 'mark' | 'full';
  tone?: 'auto' | 'dark' | 'light';
  className?: string;
};

const Logo = ({ variant = 'full', tone = 'auto', className = '' }: LogoProps) => {
  const accent = '#6366F1';

  const wordmarkClass =
    tone === 'light'
      ? 'text-white'
      : tone === 'dark'
      ? 'text-ink-950'
      : 'text-ink-950 dark:text-white';

  const markClass =
    tone === 'light'
      ? 'bg-white text-ink-950'
      : tone === 'dark'
      ? 'bg-ink-950 text-white'
      : 'bg-ink-950 text-white dark:bg-white dark:text-ink-950';

  return (
    <a
      href="#accueil"
      className={`inline-flex items-center gap-2.5 group ${className}`}
      aria-label="Yndris Douanla"
    >
      <span
        className={`relative inline-flex items-center justify-center w-10 h-10 rounded-xl font-display font-bold text-[15px] tracking-tight shadow-soft overflow-hidden ${markClass}`}
      >
        <span className="relative z-10">YD</span>
        <span
          aria-hidden
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(60% 80% at 30% 20%, ${accent} 0%, transparent 60%)`,
          }}
        />
        <span
          aria-hidden
          className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full"
          style={{ background: accent }}
        />
      </span>

      {variant === 'full' && (
        <span className="hidden sm:flex flex-col leading-none">
          <span className={`font-display font-semibold text-[15px] ${wordmarkClass}`}>
            Yndris Douanla
          </span>
          <span className="text-[11px] text-ink-500 dark:text-ink-400 font-mono tracking-tight mt-0.5">
            freelance · fullstack
          </span>
        </span>
      )}
    </a>
  );
};

export default Logo;
