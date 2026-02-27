import { useState } from 'react';
import type { FormEvent } from 'react';
import type { SiteContent } from '@/src/data/site-content';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
  company: string;
};

type LeadFormStatus = 'idle' | 'success' | 'error';

type UseLeadFormParams = {
  config: SiteContent['cta']['leadForm'];
};

const normalizeSpaces = (value: string) => value.trim().replace(/\s+/g, ' ');

const formatBrazilPhoneForEmail = (rawPhone: string) => {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return rawPhone;
};

const withFallback = (value: string) => (value ? value : 'Nao informado');

export function useLeadForm({ config }: UseLeadFormParams) {
  const [leadForm, setLeadForm] = useState<LeadFormState>({
    name: '',
    phone: '',
    business: '',
    city: '',
    goal: '',
    company: ''
  });
  const [leadFormStatus, setLeadFormStatus] = useState<LeadFormStatus>('idle');
  const [leadFormSubmitting, setLeadFormSubmitting] = useState(false);

  const onLeadFormChange = (field: keyof LeadFormState, value: string) => {
    setLeadForm((prev) => ({ ...prev, [field]: value }));
    if (leadFormStatus !== 'idle') {
      setLeadFormStatus('idle');
    }
  };

  const handleLeadFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (leadFormSubmitting) return;
    const formData = new FormData(event.currentTarget);

    const normalizedEmail = config.formSubmit.toEmail.trim().toLowerCase();
    const hasValidEmail = normalizedEmail.includes('@') && normalizedEmail.includes('.');
    if (!hasValidEmail) {
      setLeadFormStatus('error');
      return;
    }

    const company = String(formData.get('company') ?? '').trim();
    if (company !== '') {
      setLeadFormStatus('error');
      return;
    }

    const endpoint = config.formSubmit.useAjax
      ? `https://formsubmit.co/ajax/${encodeURIComponent(normalizedEmail)}`
      : `https://formsubmit.co/${encodeURIComponent(normalizedEmail)}`;

    setLeadFormSubmitting(true);
    setLeadFormStatus('idle');

    try {
      const normalizedName = normalizeSpaces(String(formData.get('name') ?? ''));
      const rawWhatsapp = String(formData.get('whatsapp') ?? '').trim();
      const formattedWhatsapp = formatBrazilPhoneForEmail(rawWhatsapp);
      const normalizedBusiness = String(formData.get('business') ?? '').trim();
      const normalizedCity = String(formData.get('city') ?? '').trim();
      const normalizedGoal = String(formData.get('goal') ?? '').trim();
      const normalizedMessage = String(formData.get('message') ?? normalizedGoal).trim() || normalizedGoal;
      const source = String(formData.get('source') ?? 'site-cta-lead-form').trim() || 'site-cta-lead-form';
      const pageUrl =
        String(formData.get('page_url') ?? '').trim() ||
        (typeof window !== 'undefined' && window.location?.href ? window.location.href : '');

      const messageText = [
        '\u{1F4CC} NOVO LEAD',
        '',
        `\u{1F464} Nome: ${withFallback(normalizedName)}`,
        `\u{1F4F1} WhatsApp: ${withFallback(formattedWhatsapp)}`,
        `\u{1F3EA} Negocio: ${withFallback(normalizedBusiness)}`,
        `\u{1F4CD} Cidade: ${withFallback(normalizedCity)}`,
        `\u{1F3AF} Objetivo: ${withFallback(normalizedGoal)}`,
        '',
        '\u{1F4DD} Mensagem:',
        withFallback(normalizedMessage),
        '',
        '---',
        `Origem: ${source}`,
        `URL: ${withFallback(pageUrl)}`
      ].join('\n');

      const subjectParts = [normalizedName, normalizedCity, normalizedBusiness].filter(Boolean);
      const dynamicSubject = subjectParts.length
        ? `\u{1F525} Novo Lead - ${subjectParts.join(' | ')}`
        : '\u{1F525} Novo Lead - MaryPro';

      const params = new URLSearchParams({
        _subject: dynamicSubject,
        _template: 'box',
        message: messageText,
        _captcha: 'false'
      });

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json'
        },
        body: params.toString()
      });

      if (!response.ok) {
        throw new Error('lead-form-submit-failed');
      }

      setLeadForm({
        name: '',
        phone: '',
        business: '',
        city: '',
        goal: '',
        company: ''
      });
      setLeadFormStatus('success');
    } catch {
      setLeadFormStatus('error');
    } finally {
      setLeadFormSubmitting(false);
    }
  };

  return {
    leadForm,
    leadFormStatus,
    leadFormSubmitting,
    onLeadFormChange,
    handleLeadFormSubmit
  };
}
