import type { FormEvent } from 'react';
import type { SiteContent } from '@/src/data/site-content';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
};

type LeadFormCardProps = {
  config: SiteContent['cta']['leadForm'];
  values: LeadFormState;
  status: 'idle' | 'success' | 'error';
  submitting: boolean;
  onChange: (field: keyof LeadFormState, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function LeadFormCard({ config, values, status, submitting, onChange, onSubmit }: LeadFormCardProps) {
  return (
    <div
      id="lead-form-card"
      className="mt-14 rounded-2xl border border-white/10 bg-brand-black/60 backdrop-blur-xl p-5 md:p-8 text-left shadow-[0_18px_42px_rgba(0,0,0,0.35)]"
    >
      <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 mb-2">{config.kicker}</p>
      <h3 className="font-display text-3xl md:text-5xl uppercase leading-[0.9] text-white">{config.title}</h3>
      <p className="mt-3 text-white/75">{config.description}</p>

      <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={onSubmit}>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-white/90">{config.fields.nameLabel}</span>
          <input
            type="text"
            name="name"
            required
            value={values.name}
            onChange={(event) => onChange('name', event.target.value)}
            placeholder={config.fields.namePlaceholder}
            className="h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-white/90">{config.fields.phoneLabel}</span>
          <input
            type="tel"
            name="whatsapp"
            required
            value={values.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            placeholder={config.fields.phonePlaceholder}
            className="h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-white/90">{config.fields.businessLabel}</span>
          <input
            type="text"
            name="business"
            required
            value={values.business}
            onChange={(event) => onChange('business', event.target.value)}
            placeholder={config.fields.businessPlaceholder}
            className="h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-white/90">{config.fields.cityLabel}</span>
          <input
            type="text"
            name="city"
            required
            value={values.city}
            onChange={(event) => onChange('city', event.target.value)}
            placeholder={config.fields.cityPlaceholder}
            className="h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35"
          />
        </label>

        <label className="flex flex-col gap-2 md:col-span-2">
          <span className="text-sm font-semibold text-white/90">{config.fields.goalLabel}</span>
          <textarea
            name="goal"
            required
            value={values.goal}
            onChange={(event) => onChange('goal', event.target.value)}
            placeholder={config.fields.goalPlaceholder}
            className="min-h-28 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35 resize-y"
          />
        </label>

        <div className="md:col-span-2 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p className="text-xs text-white/60">{config.privacyNote}</p>
          <button
            type="submit"
            disabled={submitting}
            className="h-12 px-6 rounded-lg bg-brand-orange text-brand-black font-bold uppercase tracking-[0.08em] disabled:opacity-60 disabled:cursor-not-allowed hover:bg-brand-orange-hover transition-colors"
          >
            {submitting ? config.submittingLabel : config.submitLabel}
          </button>
        </div>
      </form>

      {status === 'success' && (
        <p className="mt-4 text-sm font-semibold text-brand-success">{config.successMessage}</p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-sm font-semibold text-red-300">{config.errorMessage}</p>
      )}
    </div>
  );
}
