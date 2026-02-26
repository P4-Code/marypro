import { useState } from 'react';
import type { FormEvent } from 'react';
import type { SiteContent } from '@/src/data/site-content';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
};

type LeadFormStatus = 'idle' | 'success' | 'error';

type UseLeadFormParams = {
  config: SiteContent['cta']['leadForm'];
};

export function useLeadForm({ config }: UseLeadFormParams) {
  const [leadForm, setLeadForm] = useState<LeadFormState>({
    name: '',
    phone: '',
    business: '',
    city: '',
    goal: ''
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

    setLeadFormSubmitting(true);
    setLeadFormStatus('idle');

    try {
      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: leadForm.name,
          whatsapp: leadForm.phone,
          business: leadForm.business,
          city: leadForm.city,
          goal: leadForm.goal,
          source: 'site-cta-lead-form',
          _subject: config.subject,
          _captcha: 'false'
        })
      });

      if (!response.ok) {
        throw new Error('lead-form-submit-failed');
      }

      setLeadForm({
        name: '',
        phone: '',
        business: '',
        city: '',
        goal: ''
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

