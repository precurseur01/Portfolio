import React, { useRef } from 'react';
import { Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/xldnpebz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: 'Nouveau message depuis le formulaire de contact',
        }),
      });
      if (res.ok) {
        setStatus('success');
        formRef.current?.reset();
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'yndriswilf@gmail.com', href: 'mailto:yndriswilf@gmail.com' },
    { icon: Phone, label: 'Téléphone', value: '+237 650 871 031', href: 'tel:+237650871031' },
    { icon: MapPin, label: 'Localisation', value: 'Yaoundé, Cameroun', href: '#' },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-ink-50 dark:bg-ink-900/40 relative overflow-hidden">
      <div className="container-page" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="eyebrow mb-4">
            <span className="w-6 h-px bg-brand" /> {t('contact.title')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink-950 dark:text-white tracking-tight leading-tight mt-4">
            {t('contact.letsStartProject')}
          </h2>
          <p className="text-lg text-ink-600 dark:text-ink-300 mt-5">
            Parlez-moi de votre projet. Réponse sous 48h, premier échange toujours gratuit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <div className="p-7 rounded-3xl bg-ink-950 dark:bg-brand text-white">
              <div className="flex items-center gap-2 mb-5">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                  <span className="relative rounded-full w-2 h-2 bg-accent" />
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-ink-300 dark:text-white/80">
                  {t('contact.currentlyAvailableNow')}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{t('contact.availability')}</h3>
              <p className="text-sm text-ink-300 dark:text-white/80 leading-relaxed">
                {t('contact.currentlyAvailable')}
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800 space-y-4">
              <h3 className="font-display text-base font-semibold text-ink-950 dark:text-white mb-2">
                {t('contact.contactInformation')}
              </h3>
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    className="group flex items-center gap-3 py-2 hover:translate-x-1 transition-transform"
                  >
                    <div className="w-9 h-9 rounded-lg bg-ink-100 dark:bg-ink-800 group-hover:bg-ink-950 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-ink-950 text-ink-700 dark:text-ink-200 flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono text-ink-400 dark:text-ink-500 uppercase tracking-wider">
                        {info.label}
                      </div>
                      <div className="text-sm text-ink-950 dark:text-white font-medium truncate">{info.value}</div>
                    </div>
                    <ArrowUpRight size={14} className="text-ink-400 dark:text-ink-500 group-hover:text-ink-950 dark:group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-7 sm:p-10 rounded-3xl bg-white dark:bg-ink-900 border border-ink-200/70 dark:border-ink-800"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <input type="text" name="_gotcha" className="hidden" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ink-50 dark:bg-ink-800 border border-transparent focus:border-ink-950 dark:focus:border-white focus:bg-white dark:focus:bg-ink-950 rounded-xl text-sm text-ink-950 dark:text-white outline-none transition-all"
                    placeholder="Jane Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-ink-50 dark:bg-ink-800 border border-transparent focus:border-ink-950 dark:focus:border-white focus:bg-white dark:focus:bg-ink-950 rounded-xl text-sm text-ink-950 dark:text-white outline-none transition-all"
                    placeholder="jane@company.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-ink-50 dark:bg-ink-800 border border-transparent focus:border-ink-950 dark:focus:border-white focus:bg-white dark:focus:bg-ink-950 rounded-xl text-sm text-ink-950 dark:text-white outline-none transition-all resize-none"
                  placeholder="Parlez-moi de votre projet, de votre timing et de vos contraintes…"
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                whileHover={status === 'idle' ? { scale: 1.01 } : {}}
                whileTap={status === 'idle' ? { scale: 0.99 } : {}}
                className="w-full px-6 py-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 bg-ink-950 dark:bg-white text-white dark:text-ink-950 hover:bg-brand dark:hover:bg-brand dark:hover:text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <AnimatePresence mode="wait">
                  {status === 'sending' && (
                    <motion.div key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                      {t('contact.form.sending')}
                    </motion.div>
                  )}
                  {status === 'success' && (
                    <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      ✓ {t('contact.form.success')}
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      {t('contact.form.retry')}
                    </motion.div>
                  )}
                  {status === 'idle' && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      {t('contact.form.submit')}
                      <Send size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <p className="text-xs text-ink-400 dark:text-ink-500 text-center">
                Vos données ne sont utilisées que pour vous répondre. Jamais partagées.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
