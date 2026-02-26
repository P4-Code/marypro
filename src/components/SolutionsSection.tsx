import { useEffect, useMemo, useState } from 'react';
import type { RefObject } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  FileText,
  Globe,
  LayoutGrid,
  MessageCircle,
  Smartphone,
  TrendingUp
} from 'lucide-react';
import type { SiteContent } from '@/src/data/site-content';
import { createServiceWhatsappLink } from '@/src/lib/constants';
import { trackEvent } from '@/src/lib/analytics';
import { useSiteContent } from '@/src/lib/siteContentRuntime';

type SolutionsSectionProps = {
  solutions: SiteContent['solutions'];
  sectionRef: RefObject<HTMLElement | null>;
};

type AccentTheme = {
  main: string;
  secondary: string;
};

const accentThemeByKey: Record<string, AccentTheme> = {
  orange: { main: '#FF6A00', secondary: '#FF2D2D' },
  blue: { main: '#2F80FF', secondary: '#12B5D8' },
  purple: { main: '#8B4DFF', secondary: '#E935A9' },
  pink: { main: '#FF2F92', secondary: '#FF1E63' },
  red: { main: '#FF2F2F', secondary: '#FF7A00' },
  green: { main: '#00C896', secondary: '#1ED6B5' }
};

const iconByKey = {
  menu: <Smartphone className="w-6 h-6" aria-hidden="true" />,
  saas: <LayoutGrid className="w-6 h-6" aria-hidden="true" />,
  landing: <Globe className="w-6 h-6" aria-hidden="true" />,
  photo: <Camera className="w-6 h-6" aria-hidden="true" />,
  growth: <TrendingUp className="w-6 h-6" aria-hidden="true" />,
  legal: <FileText className="w-6 h-6" aria-hidden="true" />
} as const;

const EASE_OUT_QUINT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function toRgba(hex: string, alpha: number): string {
  const normalized = hex.replace('#', '');
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((char) => `${char}${char}`)
          .join('')
      : normalized;

  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function SolutionsSection({ solutions, sectionRef }: SolutionsSectionProps) {
  const { global } = useSiteContent();
  const [activeOptionId, setActiveOptionId] = useState<string>(solutions.defaultOptionId ?? solutions.options[0]?.id ?? '');
  const [hoveredOptionId, setHoveredOptionId] = useState<string | null>(null);
  const whatsappEnabled = global.whatsapp.enabled;

  useEffect(() => {
    if (!solutions.options.some((option) => option.id === activeOptionId)) {
      setActiveOptionId(solutions.defaultOptionId ?? solutions.options[0]?.id ?? '');
    }
  }, [activeOptionId, solutions.defaultOptionId, solutions.options]);

  const activeOption = useMemo(
    () => solutions.options.find((option) => option.id === activeOptionId) ?? solutions.options[0],
    [activeOptionId, solutions.options]
  );

  if (!activeOption) return null;

  const theme = accentThemeByKey[activeOption.accentColor] ?? accentThemeByKey.orange;
  const solutionsTitleWords = solutions.title.trim().split(/\s+/);
  const solutionsTitlePrefix = solutionsTitleWords.slice(0, -1).join(' ');
  const solutionsTitleHighlight = solutionsTitleWords[solutionsTitleWords.length - 1] ?? solutions.title;

  return (
    <motion.section
      id="solutions"
      ref={sectionRef}
      className="relative py-28 px-6 bg-brand-black overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-14">
          <div>
            <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">{solutions.kicker}</span>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              {solutionsTitlePrefix}{' '}
              <span className="text-brand-orange">{solutionsTitleHighlight}</span>
            </h2>
          </div>
          <p className="text-white/70 max-w-2xl text-lg md:text-xl leading-relaxed">{solutions.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-8 items-start">
          <LayoutGroup id="solutions-options">
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-1">
              {solutions.options.map((option) => {
                const isActive = option.id === activeOption.id;
                const isHovered = hoveredOptionId === option.id;
                const optionTheme = accentThemeByKey[option.accentColor] ?? accentThemeByKey.orange;

                return (
                  <motion.button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveOptionId(option.id)}
                    onHoverStart={() => setHoveredOptionId(option.id)}
                    onHoverEnd={() => setHoveredOptionId((prev) => (prev === option.id ? null : prev))}
                    onFocus={() => setHoveredOptionId(option.id)}
                    onBlur={() => setHoveredOptionId((prev) => (prev === option.id ? null : prev))}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                    className="relative min-w-[280px] lg:min-w-0 w-full rounded-2xl border text-left px-5 py-4 overflow-hidden"
                    style={{ borderColor: isActive ? toRgba(optionTheme.main, 0.82) : 'rgba(255,255,255,0.08)' }}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      // Shared layout keeps the active plate sliding smoothly between options.
                      <motion.div
                        layoutId="solutions-active-option"
                        className="absolute inset-0"
                        transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.55 }}
                        style={{
                          background: `linear-gradient(135deg, ${toRgba(optionTheme.main, 0.18)} 0%, ${toRgba(optionTheme.secondary, 0.1)} 100%)`,
                          boxShadow: `inset 0 0 30px ${toRgba(optionTheme.main, 0.14)}`
                        }}
                      />
                    )}

                    {!isActive && isHovered && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
                        style={{ backgroundColor: toRgba(optionTheme.main, 0.06) }}
                      />
                    )}

                    <div className="relative flex items-center gap-4">
                      <motion.span
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        animate={{
                          scale: isActive ? 1.02 : isHovered ? 1.01 : 1,
                          opacity: isActive ? 1 : 0.9
                        }}
                        transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                        style={{
                          backgroundColor: isActive ? toRgba(optionTheme.main, 1) : 'rgba(255,255,255,0.06)',
                          color: isActive ? '#FFFFFF' : '#96A0B5'
                        }}
                        aria-hidden="true"
                      >
                        {iconByKey[option.icon] ?? iconByKey.menu}
                      </motion.span>

                      <span className="flex-1">
                        <span className="block font-display text-3xl leading-none uppercase text-white">{option.title}</span>
                        <span className="block mt-1 text-base" style={{ color: isActive ? optionTheme.main : 'rgba(255,255,255,0.45)' }}>
                          {option.subtitle}
                        </span>
                      </span>

                      <motion.span
                        animate={{ x: isActive ? 2 : 0, opacity: isActive ? 1 : 0.45 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
                        style={{ color: isActive ? optionTheme.main : 'rgba(255,255,255,0.45)' }}
                      >
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </motion.span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>

          <article className="relative rounded-[2rem] border p-6 md:p-8 lg:p-10 overflow-hidden" style={{ borderColor: toRgba(theme.main, 0.52) }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`glow-${activeOption.id}`}
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: EASE_OUT_QUINT }}
                style={{
                  background: `radial-gradient(circle at 72% 22%, ${toRgba(theme.main, 0.17)} 0%, rgba(0,0,0,0.82) 58%)`
                }}
              />
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeOption.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.42,
                    ease: EASE_OUT_QUINT,
                    when: 'beforeChildren',
                    staggerChildren: 0.055
                  }
                }}
                exit={{ opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.26, ease: EASE_OUT_QUINT } }}
                className="relative"
              >
                <motion.div className="flex items-start justify-between gap-4" variants={{ hidden: {}, show: {} }}>
                  <div className="flex items-center gap-4 md:gap-5">
                    <motion.div
                      className="w-20 h-20 rounded-3xl border flex items-center justify-center"
                      style={{ borderColor: toRgba(theme.main, 0.45), backgroundColor: toRgba(theme.main, 0.14), color: theme.main }}
                      aria-hidden="true"
                      initial={{ scale: 0.98, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.32, ease: EASE_OUT_QUINT }}
                    >
                      {iconByKey[activeOption.icon] ?? iconByKey.menu}
                    </motion.div>
                    <div>
                      <p className="uppercase tracking-[0.18em] text-[11px] font-bold" style={{ color: theme.main }}>{activeOption.impactLabel}</p>
                      <p className="font-display text-white leading-none mt-1 text-5xl md:text-6xl">
                        {activeOption.impactValue}
                        <span className="ml-2 text-sm md:text-base text-white/55 uppercase tracking-wide">{activeOption.impactNote}</span>
                      </p>
                    </div>
                  </div>

                  {activeOption.badgeText && (
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.14em] border font-semibold"
                      style={{ borderColor: toRgba(theme.main, 0.8), color: theme.main, backgroundColor: toRgba(theme.main, 0.14) }}
                    >
                      {activeOption.badgeText}
                    </span>
                  )}
                </motion.div>

                <h3 className="font-display text-6xl md:text-7xl uppercase leading-[0.88] text-white mt-8">{activeOption.title}</h3>
                <p className="mt-5 text-xl md:text-2xl leading-relaxed text-white/67 max-w-3xl">{activeOption.description}</p>

                <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start">
                  <div>
                    <p className="uppercase tracking-[0.14em] text-sm font-bold mb-4" style={{ color: theme.main }}>{solutions.includesTitle}</p>
                    <ul className="space-y-3">
                      {activeOption.includes.map((item) => (
                        <li key={`${activeOption.id}-${item}`} className="flex items-start gap-3 text-white/86 text-lg md:text-xl leading-snug">
                          <CheckCircle2 className="w-5 h-5 mt-1 shrink-0" style={{ color: theme.main }} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-[220px] md:text-right">
                    <p className="uppercase tracking-[0.14em] text-sm font-bold" style={{ color: theme.main }}>{solutions.investmentTitle}</p>
                    <p className="mt-2 font-display text-white leading-none">
                      <span className="text-4xl align-top mr-2 text-white/52">{activeOption.priceCurrency}</span>
                      <span className="text-8xl">{activeOption.priceValue}</span>
                    </p>
                    <p className="mt-3 text-xl text-white/56">{activeOption.pricePeriod}</p>

                    <div className="mt-8 flex md:justify-end flex-wrap gap-2">
                      {activeOption.tags.map((tag) => (
                        <span key={`${activeOption.id}-${tag}`} className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/60 text-sm font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.a
                  href={whatsappEnabled ? createServiceWhatsappLink(activeOption.title) : '#contact'}
                  target={whatsappEnabled ? '_blank' : undefined}
                  rel={whatsappEnabled ? 'noopener noreferrer' : undefined}
                  data-analytics-location="solutions_showcase"
                  onClick={() => trackEvent('click_solutions_option', { option_id: activeOption.id, option_title: activeOption.title })}
                  whileHover={{ scale: 1.01, y: -1 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                  className="group relative mt-9 w-full inline-flex items-center justify-center gap-3 rounded-2xl py-5 px-6 text-2xl md:text-3xl font-display uppercase tracking-wide text-white overflow-hidden"
                  style={{
                    background: `linear-gradient(90deg, ${theme.main} 0%, ${theme.secondary} 100%)`,
                    boxShadow: `0 14px 34px ${toRgba(theme.main, 0.32)}`
                  }}
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-y-0 -left-1/3 w-1/3 bg-white/20 blur-md"
                    animate={{ x: ['-120%', '330%'] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <MessageCircle className="w-6 h-6 relative" aria-hidden="true" />
                  <span className="relative">{whatsappEnabled ? activeOption.ctaText : 'Falar com especialista'}</span>
                  <ArrowRight className="w-6 h-6 relative" aria-hidden="true" />
                </motion.a>

                <p className="mt-3 text-center text-sm uppercase tracking-[0.1em] text-white/40">{solutions.specialistNote}</p>
              </motion.div>
            </AnimatePresence>
          </article>
        </div>
      </div>
    </motion.section>
  );
}

