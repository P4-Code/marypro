import type { FormEvent } from 'react';
import type { SiteContent } from '@/src/data/site-content';
import { createContextWhatsappLink } from '@/src/lib/constants';
import LeadFormCard from '@/src/components/LeadFormCard';
import { useSiteContent } from '@/src/lib/siteContentRuntime';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
};

type CtaSectionProps = {
  cta: SiteContent['cta'];
  leadForm: LeadFormState;
  leadFormStatus: 'idle' | 'success' | 'error';
  leadFormSubmitting: boolean;
  onLeadFormChange: (field: keyof LeadFormState, value: string) => void;
  handleLeadFormSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function CtaSection({
  cta,
  leadForm,
  leadFormStatus,
  leadFormSubmitting,
  onLeadFormChange,
  handleLeadFormSubmit
}: CtaSectionProps) {
  const { global } = useSiteContent();
  const whatsappEnabled = global.whatsapp.enabled;

  return (
    <section id="contact" className="py-32 px-6 bg-brand-orange text-brand-black">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-brand-black uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">{cta.kicker}</span>
        <h2 className="font-display text-6xl md:text-9xl uppercase leading-[0.8] mb-12">
          {cta.titleLine1} <br /> {cta.titleLine2}
        </h2>
        <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto opacity-80">{cta.description}</p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {whatsappEnabled ? (
            <a
              href={createContextWhatsappLink('ctaSection')}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-location="cta_section"
              className="px-10 py-5 bg-brand-black text-white rounded-lg font-display text-xl uppercase tracking-wide hover:scale-105 transition-transform"
            >
              {cta.primaryCta}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => document.getElementById('lead-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="px-10 py-5 bg-brand-black text-white rounded-lg font-display text-xl uppercase tracking-wide hover:scale-105 transition-transform"
            >
              Falar com especialista
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              document.querySelector(cta.secondaryTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="px-10 py-5 bg-transparent border-2 border-brand-black text-brand-black rounded-lg font-display text-xl uppercase tracking-wide hover:bg-brand-black hover:text-white transition-colors"
          >
            {cta.secondaryCta}
          </button>
        </div>

        <LeadFormCard
          config={cta.leadForm}
          values={leadForm}
          status={leadFormStatus}
          submitting={leadFormSubmitting}
          onChange={onLeadFormChange}
          onSubmit={handleLeadFormSubmit}
        />
      </div>
    </section>
  );
}
