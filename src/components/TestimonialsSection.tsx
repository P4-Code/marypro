import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import type { SiteContent } from '@/src/data/site-content';
import { createContextWhatsappLink } from '@/src/lib/constants';

function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const match = value.match(/^([^0-9]*)(-?\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix, rawNumber, suffix] = match;
    const usesComma = rawNumber.includes(',');
    const decimals = (rawNumber.split(/[.,]/)[1] ?? '').length;
    const endValue = Number.parseFloat(rawNumber.replace(',', '.'));
    if (Number.isNaN(endValue)) {
      setDisplayValue(value);
      return;
    }

    const durationMs = 1500;
    const startTime = performance.now();
    let animationFrame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - (1 - progress) ** 3;
      const currentValue = endValue * eased;
      const roundedValue = decimals > 0 ? currentValue.toFixed(decimals) : String(Math.round(currentValue));
      const localizedValue = usesComma ? roundedValue.replace('.', ',') : roundedValue;
      setDisplayValue(`${prefix}${localizedValue}${suffix}`);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, prefersReducedMotion, value]);

  return <span ref={ref}>{displayValue}</span>;
}

type TestimonialsSectionProps = {
  testimonials: SiteContent['missingVisual']['testimonials'];
};

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const verifiedTestimonials = testimonials.items.filter((item) => (testimonials.showOnlyVerified ? item.verified : true));

  return (
    <motion.section
      id="testimonials"
      className="py-28 px-6 bg-brand-black"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">
            {testimonials.kicker}
          </span>
          <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9] mb-4">
            {testimonials.titlePrefix} <span className="text-brand-orange">{testimonials.titleHighlight}</span>
          </h2>
          <p className="text-white/70 max-w-2xl">{testimonials.description}</p>
          {verifiedTestimonials.length > 0 && (
            <div className="flex flex-wrap gap-6 mt-8">
              {testimonials.metrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-white/10 bg-brand-dark/60 px-4 py-3 min-w-40">
                  <div className="font-display text-3xl text-brand-orange leading-none">
                    <AnimatedMetricValue value={metric.value} />
                  </div>
                  <div className="text-white/65 text-sm mt-1">{metric.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {verifiedTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedTestimonials.map((item) => (
              <article key={item.name} className="rounded-2xl border border-white/10 bg-brand-dark/60 p-6">
                <div className="inline-flex items-center rounded-full border border-brand-success/40 bg-brand-success/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-brand-success mb-4">
                  {item.proofLabel}
                </div>
                <p className="text-white/75 leading-relaxed mb-6">"{item.quote}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: item.avatarColor }}
                    aria-hidden="true"
                  >
                    {item.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm text-white/65">{item.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <article className="rounded-2xl border border-white/10 bg-brand-dark/60 p-8 md:p-10">
            <p className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium mb-3">Transparência</p>
            <h3 className="font-display text-3xl md:text-5xl uppercase leading-[0.9] mb-4">{testimonials.emptyStateTitle}</h3>
            <p className="text-white/70 max-w-3xl">{testimonials.emptyStateDescription}</p>
            <a
              href={createContextWhatsappLink('ctaSection')}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="testimonials_empty_state"
              className="mt-6 inline-flex items-center justify-center py-3 px-5 rounded-lg bg-brand-orange text-white font-bold uppercase tracking-[0.08em] hover:bg-brand-orange-hover transition-colors"
            >
              {testimonials.emptyStateCta}
            </a>
          </article>
        )}
      </div>
    </motion.section>
  );
}
