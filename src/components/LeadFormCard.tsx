import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { SiteContent } from '@/src/data/site-content';
import { formatBRPhone, validateLead } from '@/src/lib/leadValidation';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
  company: string;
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
  const [errors, setErrors] = useState<Partial<Record<'name' | 'whatsapp' | 'goal', string>>>({});
  const [touched, setTouched] = useState<Partial<Record<'name' | 'whatsapp' | 'goal', boolean>>>({});
  const [lastSubmittedLead, setLastSubmittedLead] = useState<{ name: string; whatsapp: string } | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const successTitleRef = useRef<HTMLHeadingElement>(null);

  const formatNameToTitleCase = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  const validation = useMemo(
    () =>
      validateLead({
        name: values.name,
        whatsapp: values.phone,
        goal: values.goal
      }),
    [values.name, values.phone, values.goal]
  );

  const isFormInvalid =
    !validation.isValid || values.business.trim().length === 0 || values.city.trim().length === 0;

  useEffect(() => {
    if (status !== 'success') {
      setSuccessVisible(false);
      return;
    }
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => {
      setSuccessVisible(true);
    });
    successTitleRef.current?.focus();
  }, [status]);

  const visibleErrors: Partial<Record<'name' | 'whatsapp' | 'goal', string>> = {
    ...errors
  };

  (['name', 'whatsapp', 'goal'] as const).forEach((field) => {
    if (touched[field] && validation.errors[field]) {
      visibleErrors[field] = validation.errors[field];
    }
  });

  const clearFieldError = (field: 'name' | 'whatsapp' | 'goal') => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const touchField = (field: 'name' | 'whatsapp' | 'goal') => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const result = validateLead({
      name: values.name,
      whatsapp: values.phone,
      goal: values.goal
    });

    if (!result.isValid) {
      event.preventDefault();
      setErrors(result.errors);

      const fieldOrder: Array<keyof typeof result.errors> = ['name', 'whatsapp', 'goal'];
      const firstErrorField = fieldOrder.find((field) => result.errors[field]);
      const nameMap: Record<'name' | 'whatsapp' | 'goal', string> = {
        name: 'name',
        whatsapp: 'whatsapp',
        goal: 'goal'
      };

      if (firstErrorField) {
        const target = event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
          `[name="${nameMap[firstErrorField as 'name' | 'whatsapp' | 'goal']}"]`
        );
        target?.focus();
      }
      return;
    }

    setErrors({});
    setLastSubmittedLead({
      name: values.name.trim(),
      whatsapp: values.phone.trim()
    });
    onSubmit(event);
  };

  const handleResetForm = () => {
    onChange('name', '');
    onChange('phone', '');
    onChange('business', '');
    onChange('city', '');
    onChange('goal', '');
    onChange('company', '');
    setErrors({});
    setTouched({});
    setLastSubmittedLead(null);
  };

  return (
    <div
      id="lead-form-card"
      ref={cardRef}
      className="mt-14 rounded-2xl border border-white/10 bg-brand-black/60 backdrop-blur-xl p-5 md:p-8 text-left shadow-[0_18px_42px_rgba(0,0,0,0.35)]"
    >
      <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 mb-2">{config.kicker}</p>
      <h3 className="font-display text-3xl md:text-5xl uppercase leading-[0.9] text-white">{config.title}</h3>
      <p className="mt-3 text-white/75">{config.description}</p>

      {status === 'success' ? (
        <div
          className={`mt-7 rounded-xl border border-white/10 bg-white/[0.03] p-5 md:p-6 transform-gpu motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            successVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[6px]'
          }`}
          role="status"
          aria-live="polite"
        >
          <p className="inline-flex items-center rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-brand-orange/90">
            DIAGNÓSTICO SOLICITADO
          </p>
          <h4
            ref={successTitleRef}
            tabIndex={-1}
            className="mt-5 font-display text-2xl md:text-3xl uppercase leading-[0.95] text-white focus:outline-none"
          >
            Recebemos seus dados!
          </h4>
          <p className="mt-4 text-white/75">Em breve nossa equipe entrará em contato pelo WhatsApp informado.</p>
          <p className="mt-2 text-sm text-white/60 leading-relaxed">
            Se preferir, você também pode iniciar a conversa agora pelo botão do WhatsApp.
          </p>
          <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {lastSubmittedLead && (lastSubmittedLead.name || lastSubmittedLead.whatsapp) && (
            <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.02] p-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/55">Resumo do contato</p>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {lastSubmittedLead.name && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-white/60">Nome</p>
                    <p className="mt-1 text-sm font-semibold text-white/95">
                      {formatNameToTitleCase(lastSubmittedLead.name)}
                    </p>
                  </div>
                )}
                {lastSubmittedLead.whatsapp && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-white/60">WhatsApp</p>
                    <p className="mt-1 text-sm font-semibold text-white/95">
                      {formatBRPhone(lastSubmittedLead.whatsapp)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleResetForm}
            className="mt-7 h-12 px-6 rounded-lg border border-brand-orange/45 bg-transparent text-brand-orange font-bold uppercase tracking-[0.08em] hover:bg-brand-orange/10 hover:border-brand-orange/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/45 transition-all duration-200"
          >
            ↺ Enviar outro diagnostico
          </button>
        </div>
      ) : (
        <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(event) => onChange('company', event.target.value)}
            disabled={submitting}
            className="absolute -left-[9999px] opacity-0 pointer-events-none"
            aria-hidden="true"
          />

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-white/90">{config.fields.nameLabel}</span>
            <input
              type="text"
              name="name"
              required
              disabled={submitting}
              value={values.name}
              onChange={(event) => {
                onChange('name', event.target.value);
                touchField('name');
                clearFieldError('name');
              }}
              placeholder={config.fields.namePlaceholder}
              className={`h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35 ${
                visibleErrors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-400/35' : ''
              }`}
            />
            {visibleErrors.name && <span className="text-xs text-red-300">{visibleErrors.name}</span>}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-white/90">{config.fields.phoneLabel}</span>
            <input
              type="tel"
              name="whatsapp"
              required
              disabled={submitting}
              value={values.phone}
              onChange={(event) => {
                onChange('phone', formatBRPhone(event.target.value));
                touchField('whatsapp');
                clearFieldError('whatsapp');
              }}
              placeholder={config.fields.phonePlaceholder}
              className={`h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35 ${
                visibleErrors.whatsapp ? 'border-red-400 focus:border-red-400 focus:ring-red-400/35' : ''
              }`}
            />
            {visibleErrors.whatsapp && <span className="text-xs text-red-300">{visibleErrors.whatsapp}</span>}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-white/90">{config.fields.businessLabel}</span>
            <input
              type="text"
              name="business"
              required
              disabled={submitting}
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
              disabled={submitting}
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
              disabled={submitting}
              value={values.goal}
              onChange={(event) => {
                onChange('goal', event.target.value);
                touchField('goal');
                clearFieldError('goal');
              }}
              placeholder={config.fields.goalPlaceholder}
              className={`min-h-28 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/35 resize-y ${
                visibleErrors.goal ? 'border-red-400 focus:border-red-400 focus:ring-red-400/35' : ''
              }`}
            />
            {visibleErrors.goal && <span className="text-xs text-red-300">{visibleErrors.goal}</span>}
          </label>

          <div className="md:col-span-2 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <p className="text-xs text-white/60">{config.privacyNote}</p>
            <button
              type="submit"
              disabled={submitting || isFormInvalid}
              className="h-12 px-6 rounded-lg bg-brand-orange text-brand-black font-bold uppercase tracking-[0.08em] disabled:opacity-60 disabled:cursor-not-allowed hover:bg-brand-orange-hover transition-colors"
            >
              {submitting ? config.submittingLabel : config.submitLabel}
            </button>
          </div>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-4 text-sm font-semibold text-red-300">{config.errorMessage}</p>
      )}
    </div>
  );
}
