export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(payload: InquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (payload.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!payload.message.trim() || payload.message.trim().length < 4) {
    errors.message = 'Please share brief project details.';
  }
  return errors;
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * Generates direct mailto and WhatsApp handoff URLs pre-populated with a submitted inquiry.
 */
export function buildInquiryHandoffUrls(payload: InquiryPayload): {
  mailtoUrl: string;
  whatsappUrl: string;
} {
  const subject = `Project Inquiry: ${payload.service} — ${payload.name.trim()}`;
  const bodyLines = [
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Service: ${payload.service}`,
    '',
    'Project Details:',
    payload.message.trim(),
  ];
  const body = bodyLines.join('\n');

  return {
    mailtoUrl: `mailto:info@taarruni.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    whatsappUrl: `https://api.whatsapp.com/send?phone=919880477344&text=${encodeURIComponent(
      `Hello Taarruni Team,\n\n${body}`
    )}`,
  };
}
