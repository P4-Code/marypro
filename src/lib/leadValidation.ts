export type LeadValidationFields = {
  name: string;
  whatsapp: string;
  goal?: string;
  message?: string;
};

export type LeadValidationErrors = Partial<Record<'name' | 'whatsapp' | 'goal', string>>;

export const onlyDigits = (value: string) => value.replace(/\D/g, '');

export const normalizeName = (value: string) => value.trim().replace(/\s+/g, ' ');

export const isValidBRPhoneDigits = (digits: string) => {
  if (digits.length !== 10 && digits.length !== 11) return false;
  if (/^(\d)\1+$/.test(digits)) return false;

  const ddd = Number(digits.slice(0, 2));
  if (ddd < 11 || ddd > 99) return false;

  if (digits.length === 11 && digits[2] !== '9') return false;

  return true;
};

export const formatBRPhone = (digits: string) => {
  const sanitized = onlyDigits(digits).slice(0, 11);
  if (sanitized.length <= 2) return sanitized;
  if (sanitized.length <= 6) return `(${sanitized.slice(0, 2)}) ${sanitized.slice(2)}`;
  if (sanitized.length <= 10) return `(${sanitized.slice(0, 2)}) ${sanitized.slice(2, 6)}-${sanitized.slice(6)}`;
  return `(${sanitized.slice(0, 2)}) ${sanitized.slice(2, 7)}-${sanitized.slice(7)}`;
};

export const validateLead = (fields: LeadValidationFields): { isValid: boolean; errors: LeadValidationErrors } => {
  const errors: LeadValidationErrors = {};

  const normalizedName = normalizeName(fields.name);
  const nameWords = normalizedName ? normalizedName.split(' ').length : 0;
  const isValidName = Boolean(normalizedName) && (nameWords >= 2 || normalizedName.length >= 5);
  if (!isValidName) {
    errors.name = 'Digite nome e sobrenome ou um nome com pelo menos 5 caracteres.';
  }

  const digits = onlyDigits(fields.whatsapp);
  if (!digits || !isValidBRPhoneDigits(digits)) {
    errors.whatsapp = 'Digite um WhatsApp valido com DDD.';
  }

  const goalOrMessage = (fields.message ?? fields.goal ?? '').trim();
  if (!goalOrMessage || goalOrMessage.length < 10) {
    errors.goal = 'Descreva seu objetivo com pelo menos 10 caracteres.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
