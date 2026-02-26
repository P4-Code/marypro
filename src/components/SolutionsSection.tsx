import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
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
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const [mobileReadMoreOpen, setMobileReadMoreOpen] = useState(false);
  const [mobileSlideDirection, setMobileSlideDirection] = useState<1 | -1>(1);
  const mobileSheetScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollRestoreRef = useRef(0);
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

  const activeOptionIndex = Math.max(
    0,
    solutions.options.findIndex((option) => option.id === activeOption?.id)
  );

  if (!activeOption) return null;

  const theme = accentThemeByKey[activeOption.accentColor] ?? accentThemeByKey.orange;
  const mobileDescriptionNeedsToggle = activeOption.description.length > 120;
  const mobileDescription =
    mobileReadMoreOpen || !mobileDescriptionNeedsToggle ? activeOption.description : `${activeOption.description.slice(0, 118).trimEnd()}...`;
  const solutionsTitleWords = solutions.title.trim().split(/\s+/);
  const solutionsTitlePrefix = solutionsTitleWords.slice(0, -1).join(' ');
  const solutionsTitleHighlight = solutionsTitleWords[solutionsTitleWords.length - 1] ?? solutions.title;

  const closeMobileSheet = () => {
    setIsMobileSheetOpen(false);
  };

  const openMobileSheet = (optionId: string) => {
    setActiveOptionId(optionId);
    setMobileReadMoreOpen(false);
    setMobileSlideDirection(1);
    setIsMobileSheetOpen(true);
  };

  const navigateMobileOption = (direction: 1 | -1) => {
    if (solutions.options.length <= 1) return;
    const nextIndex = (activeOptionIndex + direction + solutions.options.length) % solutions.options.length;
    setMobileSlideDirection(direction);
    setActiveOptionId(solutions.options[nextIndex].id);
    setMobileReadMoreOpen(false);
    if (mobileSheetScrollRef.current) {
      mobileSheetScrollRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    if (!isMobileSheetOpen) return;

    scrollRestoreRef.current = window.scrollY;
    const originalBodyPosition = document.body.style.position;
    const originalBodyTop = document.body.style.top;
    const originalBodyWidth = document.body.style.width;
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollRestoreRef.current}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileSheet();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    requestAnimationFrame(() => {
      if (mobileSheetScrollRef.current) {
        mobileSheetScrollRef.current.scrollTop = 0;
      }
    });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.position = originalBodyPosition;
      document.body.style.top = originalBodyTop;
      document.body.style.width = originalBodyWidth;
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.scrollTo({ top: scrollRestoreRef.current, behavior: 'auto' });
    };
  }, [isMobileSheetOpen]);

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

        <div className="lg:hidden">
          <p className="uppercase tracking-[0.2em] text-[11px] text-white/55 mb-2 max-[360px]:text-[10px] min-[390px]:text-xs">
            Selecione uma categoria abaixo
          </p>
          <p className="uppercase tracking-[0.16em] text-[10px] text-white/45 mb-5 max-[360px]:mb-4 max-[360px]:text-[9px] min-[390px]:text-[11px]">
            Toque no card para ver detalhes completos
          </p>

          <div className="grid grid-cols-2 gap-3 max-[360px]:gap-2.5 min-[390px]:gap-3.5">
            {solutions.options.map((option, index) => {
              const optionTheme = accentThemeByKey[option.accentColor] ?? accentThemeByKey.orange;
              const isFeatured = index === 0;

              return (
                <motion.button
                  key={option.id}
                  type="button"
                  onClick={() => openMobileSheet(option.id)}
                  whileTap={{ scale: 0.985 }}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                  className={`relative rounded-[24px] border overflow-hidden text-left p-3.5 max-[360px]:p-3 min-[390px]:p-4 ${
                    isFeatured ? 'col-span-2 min-h-[162px] max-[360px]:min-h-[148px] min-[390px]:min-h-[170px]' : 'min-h-[156px] max-[360px]:min-h-[144px] min-[390px]:min-h-[164px]'
                  }`}
                  style={{
                    borderColor: toRgba(optionTheme.main, 0.35),
                    background: `linear-gradient(132deg, ${toRgba(optionTheme.main, 0.1)} 0%, rgba(5,8,14,0.88) 65%)`
                  }}
                >
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_88%_10%,rgba(255,255,255,0.09),transparent_50%)]" />

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className="w-11 h-11 max-[360px]:w-10 max-[360px]:h-10 min-[390px]:w-12 min-[390px]:h-12 rounded-2xl border flex items-center justify-center"
                      style={{ borderColor: toRgba(optionTheme.main, 0.55), color: optionTheme.main, backgroundColor: toRgba(optionTheme.main, 0.13) }}
                      aria-hidden="true"
                    >
                      {iconByKey[option.icon] ?? iconByKey.menu}
                    </span>
                    <span className="font-display text-[2.1rem] leading-none max-[360px]:text-[1.9rem] min-[390px]:text-[2.25rem]" style={{ color: optionTheme.main }}>
                      {option.impactValue}
                    </span>
                  </div>

                  <div className="relative mt-3 max-[360px]:mt-2.5 min-[390px]:mt-3.5">
                    <p className="uppercase tracking-[0.22em] text-[11px] max-[360px]:text-[10px] min-[390px]:text-xs text-white/55">{option.subtitle}</p>
                    <h3 className={`font-display uppercase leading-[0.9] text-white mt-1.5 break-words ${
                      isFeatured
                        ? 'text-[1.95rem] max-[360px]:text-[1.72rem] min-[390px]:text-[2.08rem]'
                        : 'text-[1.68rem] max-[360px]:text-[1.5rem] min-[390px]:text-[1.8rem]'
                    }`}>
                      {option.title}
                    </h3>
                    <span className="inline-flex items-center gap-2 mt-2 text-[10px] max-[360px]:text-[9px] min-[390px]:text-[11px] uppercase tracking-[0.18em] text-white/72">
                      Ver detalhes <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {isMobileSheetOpen && (
              <motion.div
                className="fixed inset-0 z-[70]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              >
                <motion.button
                  type="button"
                  className="absolute inset-0 bg-black/80 backdrop-blur-md"
                  onClick={closeMobileSheet}
                  aria-label="Fechar detalhes do servico"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                />

                <motion.div
                  className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[560px] h-[92dvh] rounded-t-[30px] border border-white/15 bg-[#04070f] shadow-[0_-28px_48px_rgba(0,0,0,0.5)] overflow-hidden"
                  initial={{ y: 44, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 34, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_QUINT }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 28% -8%, ${toRgba(theme.main, 0.18)} 0%, rgba(4,7,15,0) 48%)`
                    }}
                  />

                  <div className="relative h-full flex flex-col">
                    <div className="shrink-0 px-4 pt-3 max-[360px]:px-3.5 max-[360px]:pt-2.5 min-[390px]:px-5 min-[390px]:pt-3.5 border-b border-white/10 bg-[#070b15]/95 backdrop-blur-md">
                      <div className="w-12 h-1.5 rounded-full bg-white/30 mx-auto mb-3 max-[360px]:mb-2.5 min-[390px]:mb-3.5" />
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3.5 max-[360px]:gap-3 min-[390px]:gap-4">
                            <span
                              className="w-10 h-10 max-[360px]:w-9 max-[360px]:h-9 min-[390px]:w-11 min-[390px]:h-11 rounded-2xl border flex items-center justify-center shrink-0"
                              style={{ borderColor: toRgba(theme.main, 0.55), backgroundColor: toRgba(theme.main, 0.14), color: theme.main }}
                              aria-hidden="true"
                            >
                              {iconByKey[activeOption.icon] ?? iconByKey.menu}
                            </span>
                            <div className="pt-0.5">
                              <p className="uppercase tracking-[0.18em] text-[10px] max-[360px]:text-[9px] min-[390px]:text-[11px] text-white/52">
                                {activeOption.subtitle}
                              </p>
                              <h3 className="font-display uppercase text-[1.85rem] max-[360px]:text-[1.68rem] min-[390px]:text-[2rem] leading-[0.88] text-white mt-1">
                                {activeOption.title}
                              </h3>
                            </div>
                          </div>

                          <motion.button
                            type="button"
                            onClick={closeMobileSheet}
                            whileTap={{ scale: 0.94 }}
                            whileHover={{ scale: 1.04 }}
                            transition={{ duration: 0.18 }}
                            className="w-11 h-11 rounded-full border border-white/18 bg-white/5 flex items-center justify-center shrink-0 text-white/75"
                            aria-label="Fechar modal de solucoes"
                          >
                            <span className="text-2xl leading-none">&times;</span>
                          </motion.button>
                        </div>

                        <div className="mt-3 pb-3 max-[360px]:mt-2.5 max-[360px]:pb-2.5 min-[390px]:mt-3.5 min-[390px]:pb-3.5">
                          <p className="uppercase tracking-[0.2em] text-[10px] max-[360px]:text-[9px] min-[390px]:text-[11px] text-white/46">Trocar servico</p>
                          <div className="mt-1.5 flex items-center justify-between gap-3">
                            <p className="uppercase tracking-[0.16em] text-[10px] max-[360px]:text-[9px] min-[390px]:text-[11px] text-white/38">Use as setas para trocar o servico</p>
                            <div className="flex items-center gap-3">
                              <motion.button
                                type="button"
                                onClick={() => navigateMobileOption(-1)}
                                whileTap={{ scale: 0.93 }}
                                whileHover={{ scale: 1.04 }}
                                transition={{ duration: 0.18 }}
                                className="w-9 h-9 rounded-full border border-white/18 bg-white/[0.03] flex items-center justify-center text-white/80"
                                aria-label="Servico anterior"
                              >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                              <span className="text-white/78 font-semibold tracking-wide text-base max-[360px]:text-[15px] min-[390px]:text-lg">{activeOptionIndex + 1}/{solutions.options.length}</span>
                              <motion.button
                                type="button"
                                onClick={() => navigateMobileOption(1)}
                                whileTap={{ scale: 0.93 }}
                                whileHover={{ scale: 1.04 }}
                                transition={{ duration: 0.18 }}
                                className="w-9 h-9 rounded-full border border-white/18 bg-white/[0.03] flex items-center justify-center text-white/80"
                                aria-label="Proximo servico"
                              >
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                    </div>

                    <div ref={mobileSheetScrollRef} className="min-h-0 flex-1 overflow-y-auto pb-[102px]">
                      <AnimatePresence mode="wait" initial={false} custom={mobileSlideDirection}>
                        <motion.div
                          key={activeOption.id}
                          custom={mobileSlideDirection}
                          initial={(direction: 1 | -1) => ({ opacity: 0, x: direction > 0 ? 20 : -20 })}
                          animate={{ opacity: 1, x: 0 }}
                          exit={(direction: 1 | -1) => ({ opacity: 0, x: direction > 0 ? -16 : 16 })}
                          transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
                          className="px-4 py-4 max-[360px]:px-3.5 max-[360px]:py-3.5 min-[390px]:px-5 min-[390px]:py-5"
                        >
                          <p className="text-white/92 text-[1.2rem] max-[360px]:text-[1.05rem] min-[390px]:text-[1.28rem] leading-[1.32] font-medium">
                            {mobileDescription}
                          </p>
                          {mobileDescriptionNeedsToggle && (
                            <button
                              type="button"
                              className="mt-2 text-sm max-[360px]:text-[13px] min-[390px]:text-[15px] text-white/70 uppercase tracking-[0.12em] inline-flex items-center gap-1"
                              onClick={() => setMobileReadMoreOpen((prev) => !prev)}
                            >
                              {mobileReadMoreOpen ? 'Ler menos' : 'Ler mais'}
                              <ChevronDown className={`w-4 h-4 transition-transform ${mobileReadMoreOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            </button>
                          )}

                          <div className="grid grid-cols-2 gap-2.5 mt-4 max-[360px]:gap-2 min-[390px]:gap-3 min-[390px]:mt-5">
                            <div className="rounded-[22px] border border-white/14 bg-[#060a14] p-3.5 max-[360px]:p-3 min-[390px]:p-4">
                              <p className="uppercase tracking-[0.2em] text-[11px] max-[360px]:text-[10px] min-[390px]:text-xs text-white/46">{activeOption.impactLabel}</p>
                              <p className="font-display mt-1.5 text-[2.25rem] leading-none max-[360px]:text-[2rem] min-[390px]:text-[2.45rem]" style={{ color: theme.main }}>
                                {activeOption.impactValue}
                              </p>
                              <p className="uppercase tracking-[0.11em] text-[13px] max-[360px]:text-[12px] min-[390px]:text-[14px] text-white/63 mt-1">{activeOption.impactNote}</p>
                            </div>
                            <div className="rounded-[22px] border border-white/14 bg-[#060a14] p-3.5 max-[360px]:p-3 min-[390px]:p-4">
                              <p className="uppercase tracking-[0.2em] text-[11px] max-[360px]:text-[10px] min-[390px]:text-xs text-white/46">{solutions.investmentTitle}</p>
                              <p className="font-display mt-1.5 text-[2.08rem] leading-none text-white max-[360px]:text-[1.85rem] min-[390px]:text-[2.22rem]">
                                <span className="text-white/58">{activeOption.priceCurrency}</span> {activeOption.priceValue}
                              </p>
                              <p className="uppercase tracking-[0.11em] text-[13px] max-[360px]:text-[12px] min-[390px]:text-[14px] text-white/63 mt-1">{activeOption.pricePeriod}</p>
                            </div>
                          </div>

                          <div className="mt-5 max-[360px]:mt-4 min-[390px]:mt-6">
                            <p className="uppercase tracking-[0.2em] text-[11px] max-[360px]:text-[10px] min-[390px]:text-xs text-white/46 mb-3.5 max-[360px]:mb-3 min-[390px]:mb-4">
                              {solutions.includesTitle}
                            </p>
                            <ul className="space-y-2.5 max-[360px]:space-y-2 min-[390px]:space-y-3">
                              {activeOption.includes.map((item) => (
                                <li key={`${activeOption.id}-${item}`} className="rounded-2xl border border-white/14 bg-[#050913] px-3.5 py-3 max-[360px]:px-3 max-[360px]:py-2.5 min-[390px]:px-4 min-[390px]:py-3.5 flex items-center gap-2.5">
                                  <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: theme.main }} aria-hidden="true" />
                                  <span className="text-white/90 text-[1.03rem] leading-snug max-[360px]:text-[0.95rem] min-[390px]:text-[1.08rem]">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-3.5 max-[360px]:p-3 min-[390px]:p-4 border-t border-white/12 bg-[#04070f]/95 backdrop-blur-md">
                      <motion.a
                        href={whatsappEnabled ? createServiceWhatsappLink(activeOption.title) : '#contact'}
                        target={whatsappEnabled ? '_blank' : undefined}
                        rel={whatsappEnabled ? 'noopener noreferrer' : undefined}
                        data-analytics-location="solutions_mobile_sheet"
                        onClick={() => trackEvent('click_solutions_option', { option_id: activeOption.id, option_title: activeOption.title })}
                        whileTap={{ scale: 0.985 }}
                        whileHover={{ scale: 1.01 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 max-[360px]:py-3 min-[390px]:py-4 text-white font-semibold text-[1.3rem] max-[360px]:text-[1.16rem] min-[390px]:text-[1.38rem]"
                        style={{
                          background: `linear-gradient(90deg, ${theme.main} 0%, ${theme.secondary} 100%)`
                        }}
                      >
                        <MessageCircle className="w-5 h-5" aria-hidden="true" />
                        <span>Falar com especialista</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-8 items-start">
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
