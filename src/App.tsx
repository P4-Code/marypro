import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createContextWhatsappLink } from '@/src/lib/constants';
import type { SiteContent } from '@/src/data/site-content';
import { useSiteContent } from '@/src/lib/siteContentRuntime';
import { sectionsRegistry } from '@/src/lib/sectionsRegistry';
import { useAppTracking } from '@/src/hooks/useAppTracking';
import { useLeadForm } from '@/src/hooks/useLeadForm';

type NavigationHref = SiteContent['navigation']['links'][number]['href'];

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [index, setIndex] = useState(0);
  const { preloader, global } = useSiteContent();

  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setIndex((prev) => (prev + 1) % preloader.texts.length);
    }, 220);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 650);

    return () => {
      clearInterval(cycleTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, preloader.texts.length]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center"
      exit={{ y: '-100%', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
      onClick={onComplete}
      role="presentation"
    >
      <div className="absolute top-10">
        <div className="text-5xl font-display text-brand-orange">{global.brandName}</div>
      </div>

      <div className="h-20 flex items-center justify-center overflow-hidden px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.h2
            key={index}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="text-4xl md:text-6xl font-display uppercase text-white/90 tracking-tight"
          >
            {preloader.texts[index]}
          </motion.h2>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-20 flex gap-2">
        {preloader.texts.map((text, i) => (
          <motion.div
            key={text}
            className={`w-2 h-2 rounded-full ${i === index ? 'bg-brand-orange' : 'bg-white/20'}`}
            animate={{ scale: i === index ? 1.4 : 1 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default function App() {
  const content = useSiteContent();
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef<HTMLElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [preloaderInitialized, setPreloaderInitialized] = useState(false);
  const [showFloatingWhatsapp, setShowFloatingWhatsapp] = useState(false);

  const { accessibility, navigation, global, missingVisual, sections, cta, faq } = content;
  const [activeSection, setActiveSection] = useState<NavigationHref>(navigation.links[0]?.href ?? '#how-it-works');
  const { leadForm, leadFormStatus, leadFormSubmitting, onLeadFormChange, handleLeadFormSubmit } = useLeadForm({
    config: cta.leadForm
  });
  const { solutionsSectionRef } = useAppTracking({ scrollProgress, faqItems: faq.items });

  useEffect(() => {
    if (prefersReducedMotion) {
      setLoading(false);
      setPreloaderInitialized(true);
      return;
    }

    if (typeof window !== 'undefined' && !window.sessionStorage.getItem('marypro-preloader-seen')) {
      setLoading(true);
    }
    setPreloaderInitialized(true);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (preloaderInitialized && !loading && typeof window !== 'undefined') {
      window.sessionStorage.setItem('marypro-preloader-seen', '1');
    }
  }, [loading, preloaderInitialized]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0);

      let current: NavigationHref = navigation.links[0]?.href ?? '#how-it-works';
      for (const link of navigation.links) {
        const section = document.querySelector(link.href) as HTMLElement | null;
        if (section && window.scrollY + 170 >= section.offsetTop) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [navigation.links]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (showFloatingWhatsapp) return;

    const timer = window.setTimeout(() => {
      setShowFloatingWhatsapp(true);
    }, missingVisual.floatingWhatsapp.showAfterMs);

    return () => window.clearTimeout(timer);
  }, [showFloatingWhatsapp, missingVisual.floatingWhatsapp.showAfterMs]);

  useEffect(() => {
    if (showFloatingWhatsapp) return;
    if (scrollProgress >= missingVisual.floatingWhatsapp.showAfterScrollPercent) {
      setShowFloatingWhatsapp(true);
    }
  }, [scrollProgress, showFloatingWhatsapp, missingVisual.floatingWhatsapp.showAfterScrollPercent]);

  const closeMenu = () => setMenuOpen(false);
  const scrollToAnchor = useCallback((href: string) => {
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    const offset = (navRef.current?.offsetHeight ?? 0) + 12;
    const top = Math.max(target.offsetTop - offset, 0);

    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (!hash) return;

    const timer = window.setTimeout(() => {
      window.requestAnimationFrame(() => scrollToAnchor(hash));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [scrollToAnchor]);

  const resolvedSections =
    Array.isArray(sections) && sections.length > 0
      ? sections
      : Object.keys(sectionsRegistry).map((id) => ({ id, enabled: true }));
  const renderContext = {
    solutionsSectionRef,
    leadForm,
    leadFormStatus,
    leadFormSubmitting,
    onLeadFormChange,
    handleLeadFormSubmit
  };

  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-orange selection:text-white overflow-x-hidden">
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[120] h-[2px] bg-brand-orange shadow-[0_0_12px_rgba(255,85,0,0.45)]"
        style={{ width: `${scrollProgress}%` }}
      />
      <a href="#main-content" className="skip-link">
        {accessibility.skipToMain}
      </a>
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${
          scrolled
            ? 'bg-brand-black/88 backdrop-blur-xl border-b border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="text-3xl font-display tracking-tighter text-brand-orange">{global.brandName}</div>

        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/80">
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                scrollToAnchor(link.href);
              }}
              className={`transition-colors pb-1 ${
                activeSection === link.href
                  ? 'text-brand-orange font-semibold border-b border-brand-orange/70'
                  : 'hover:text-brand-orange-hover border-b border-transparent'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={createContextWhatsappLink('navigation')}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-location="nav_desktop"
          className="hidden md:inline-flex items-center gap-2 bg-brand-orange text-brand-black px-6 py-2 rounded-lg font-bold uppercase text-xs tracking-wider hover:bg-brand-orange-hover transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {navigation.ctaLabel}
        </a>

        <button
          type="button"
          aria-label={menuOpen ? accessibility.closeMenu : accessibility.openMenu}
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center w-12 h-12 rounded-lg border border-white/15 bg-brand-black/60 text-white hover:border-brand-orange/50 transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label={accessibility.closeMenuOverlay}
              className="absolute inset-0 bg-brand-black/75 backdrop-blur-sm"
              onClick={closeMenu}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-brand-dark border-l border-white/10 px-6 py-24"
            >
              <div className="flex flex-col gap-6 text-lg uppercase tracking-wider">
                {navigation.links.map((link) => (
                  <a
                    key={`mobile-${link.href}`}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToAnchor(link.href);
                      closeMenu();
                    }}
                    className={`transition-colors ${activeSection === link.href ? 'text-brand-orange font-semibold' : 'text-white/85 hover:text-brand-orange-hover'}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href={createContextWhatsappLink('navigation')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                data-analytics-location="nav_mobile"
                className="mt-10 w-full inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-black px-6 py-3 rounded-lg font-bold uppercase text-xs tracking-wider hover:bg-brand-orange-hover transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {navigation.ctaLabel}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        {resolvedSections
          .filter((section) => section.enabled)
          .map((section) => {
            const plugin = sectionsRegistry[section.id];
            if (!plugin) {
              if (import.meta.env.DEV) {
                console.warn(`[sectionsRegistry] Unknown section id: "${section.id}"`);
              }
              return null;
            }
            return <div key={section.id}>{plugin.render(content, renderContext)}</div>;
          })}
      </main>

      <AnimatePresence>
        {showFloatingWhatsapp && !menuOpen && (
          <motion.a
            href={createContextWhatsappLink('floating')}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="floating_whatsapp"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="floating-whatsapp fixed right-3 bottom-20 sm:right-auto sm:bottom-auto z-40 rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_rgba(37,211,102,0.35)]"
            aria-label={missingVisual.floatingWhatsapp.label}
          >
            <span className="sm:hidden inline-flex items-center justify-center w-12 h-12">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:flex items-center gap-3 px-5 py-3">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-bold uppercase tracking-wide">{missingVisual.floatingWhatsapp.label}</span>
                <span className="text-xs opacity-90">{missingVisual.floatingWhatsapp.sublabel}</span>
              </span>
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}

