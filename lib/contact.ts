import type { ContactFormErrors, ContactFormValues } from '@/types/portfolio';

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }

  return errors;
}

export interface PreparedContactPayload {
  mailtoHref: string;
  formattedSummary: string;
}

/**
 * Contact transport integration boundary.
 * No external email provider or SMTP service is configured in this static portfolio,
 * so validated submissions prepare a direct mailto payload and formatted summary
 * instead of faking a server delivery response.
 */
export function prepareContactIntegration(
  values: ContactFormValues,
  recipientEmail: string
): PreparedContactPayload {
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanSubject = values.subject.trim();
  const cleanMessage = values.message.trim();

  const bodyText = `Hi Mohamed,\n\n${cleanMessage}\n\n---\nFrom: ${cleanName} (${cleanEmail})`;
  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(bodyText)}`;

  const formattedSummary = `To: ${recipientEmail}\nSubject: ${cleanSubject}\nFrom: ${cleanName} <${cleanEmail}>\n\n${cleanMessage}`;

  return {
    mailtoHref,
    formattedSummary,
  };
}
