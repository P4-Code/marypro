import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { fadeUp, staggerContainer, EASING, useParallax } from '@/src/lib/motion';
import noiseTexture from '@/src/assets/noise.svg';
import { createContextWhatsappLink } from '@/src/lib/constants';
import { useSiteContent } from '@/src/lib/siteContentRuntime';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { hero, global } = useSiteContent();
  const prefersReducedMotion = useReducedMotion();
  const whatsappEnabled = global.whatsapp.enabled;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const yBg = useParallax(scrollYProgress, prefersReducedMotion ? 0 : 100);
  const opacityBg = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92svh] md:h-screen w-full overflow-hidden bg-brand-black flex items-start md:items-center justify-center pt-28 pb-16 md:pt-0 md:pb-0"
    >
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : yBg, opacity: prefersReducedMotion ? 1 : opacityBg }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{ backgroundImage: `url(${noiseTexture})` }}
        />

        <motion.div
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.25, 0.34, 0.25] }}
          transition={prefersReducedMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-18%] left-[-8%] w-[52vw] h-[52vw] bg-brand-orange/16 rounded-full blur-[90px]"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1], opacity: [0.14, 0.2, 0.14] }}
          transition={
            prefersReducedMotion ? undefined : { duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }
          }
          className="absolute bottom-[-18%] right-[-8%] w-[46vw] h-[46vw] bg-brand-gray/25 rounded-full blur-[78px]"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[20vw] bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none" />
        <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">
          {hero.kicker}
        </span>

        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 40, scale: 0.95, filter: 'blur(10px)' },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              transition: { duration: 1, ease: EASING.easeOutExpo }
            }
          }}
          className="hero-title font-display text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] uppercase leading-[0.9] md:leading-[0.88] tracking-tight text-white mb-6 md:mb-8"
        >
          {hero.titleLine1} <br />
          <span className="text-transparent stroke-text hover:text-white transition-colors duration-500">
            {hero.titleHighlight}
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-base md:text-xl text-white/70 max-w-md md:max-w-2xl font-normal mb-8 md:mb-12 leading-relaxed"
        >
          {hero.description}
        </motion.p>

        <motion.a
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          href={whatsappEnabled ? createContextWhatsappLink('hero') : '#contact'}
          target={whatsappEnabled ? '_blank' : undefined}
          rel={whatsappEnabled ? 'noopener noreferrer' : undefined}
          data-analytics-location="hero_cta"
          className="group px-8 py-4 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-lg font-bold uppercase tracking-wider flex items-center gap-3 shadow-[0_12px_30px_rgba(255,85,0,0.35)] hover:shadow-[0_16px_45px_rgba(255,85,0,0.5)] transition-[background-color,box-shadow]"
        >
          <span>{whatsappEnabled ? hero.primaryCta : 'Falar com especialista'}</span>
          <ArrowRight
            className="w-5 h-5 group-hover:rotate-[-20deg] transition-all duration-300"
            aria-hidden="true"
          />
        </motion.a>
        <p className="mt-2 text-[11px] text-white/35">{hero.ctaSupport}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex"
      >
        <a href="#about" aria-label={hero.scrollLabel} className="inline-flex flex-col items-center text-brand-orange hover:text-brand-orange-hover transition-colors">
          <motion.span
            animate={{ y: [0, 4, 0], opacity: [0.95, 0.55, 0.95] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.span>
          <motion.span
            animate={{ y: [0, 4, 0], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="-mt-2"
            aria-hidden="true"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
