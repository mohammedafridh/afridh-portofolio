'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import {
  prepareContactIntegration,
  validateContactForm,
  type PreparedContactPayload,
} from '@/lib/contact';
import type { ContactFormErrors, ContactFormValues } from '@/types/portfolio';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

interface ContactSectionProps {
  subject: string;
  onSubjectChange: (value: string) => void;
}

export default function ContactSection({
  subject,
  onSubjectChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const values: ContactFormValues = { name, email, subject, message };

  const handleChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'subject') onSubjectChange(value);
    if (field === 'message') setMessage(value);

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSending(true);
    setSubmitStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send email.');
      }

      setSubmitStatus('Message sent successfully! Thank you for contacting me.');

      setName('');
      setEmail('');
      onSubjectChange('');
      setMessage('');

    } catch (error) {
      setSubmitStatus(
        error instanceof Error
          ? error.message
          : 'Unable to send your message. Please try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const validationErrors = validateContactForm(values);

  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //     setPreparedPayload(null);
  //     return;
  //   }

  //   const payload = prepareContactIntegration(values, PROFILE.email);
  //   setErrors({});
  //   setPreparedPayload(payload);
  //   setName('');
  //   setEmail('');
  //   onSubjectChange('');
  //   setMessage('');
  // };

  return (
    <section id="contact" className="py-12 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-widest uppercase font-medium text-primary">
              Get In Touch
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.7px] font-bold text-on-surface text-balance">
              Have a Project in Mind? Let&apos;s Build Something Together.
            </h2>
          </div>

          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            I&apos;m open to discussing full-stack software engineering
            opportunities, enterprise system integrations, and technical
            collaborations.
          </p>

          <div className="flex flex-col gap-4 pt-1">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-md bg-surface-container-low border border-outline-variant/50 hover:border-primary transition-colors duration-200 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container/15 border border-primary/30 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-[12px] leading-[16px] font-medium text-on-surface-variant">
                  Email
                </p>
                <p className="font-title text-[16px] leading-[24px] font-semibold text-on-surface">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 rounded-md bg-surface-container-low border border-outline-variant/50 hover:border-primary transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface">
                  Whatsapp
                </span>
              </a>

               <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 rounded-md bg-surface-container-low border border-outline-variant/50 hover:border-primary transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Linkedin
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface">
                  LinkedIn
                </span>
              </a>

              {/* <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 rounded-md bg-surface-container-low border border-outline-variant/50 hover:border-primary transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Github
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface">
                  GitHub
                </span>
              </a> */}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/50">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-variant">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={cn(
                    'w-full px-4 py-3 rounded bg-surface-container-lowest border text-on-surface placeholder:text-outline font-body text-[15px] leading-[24px] focus:ring-1 focus:outline-none transition-colors duration-150',
                    errors.name
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline-variant focus:border-primary focus:ring-primary'
                  )}
                />
                {errors.name && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-variant">
                  Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-[18px] h-[18px] text-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="email"
                    name="email"
                    inputMode="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      'w-full pl-10 pr-4 py-3 rounded bg-surface-container-lowest border text-on-surface placeholder:text-outline font-body text-[15px] leading-[24px] focus:ring-1 focus:outline-none transition-colors duration-150',
                      errors.email
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline-variant focus:border-primary focus:ring-primary'
                    )}
                  />
                </div>
                {errors.email && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-error">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-variant">
                Subject
              </span>
              <input
                type="text"
                name="subject"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Project inquiry or role discussion"
                aria-invalid={Boolean(errors.subject)}
                className={cn(
                  'w-full px-4 py-3 rounded bg-surface-container-lowest border text-on-surface placeholder:text-outline font-body text-[15px] leading-[24px] focus:ring-1 focus:outline-none transition-colors duration-150',
                  errors.subject
                    ? 'border-error focus:border-error focus:ring-error'
                    : 'border-outline-variant focus:border-primary focus:ring-primary'
                )}
              />
              {errors.subject && (
                <span className="inline-flex items-center gap-1.5 text-[12px] text-error">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.subject}</span>
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface-variant">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell me about your project, timeline, or engineering needs..."
                aria-invalid={Boolean(errors.message)}
                className={cn(
                  'w-full px-4 py-3 rounded bg-surface-container-lowest border text-on-surface placeholder:text-outline font-body text-[15px] leading-[24px] focus:ring-1 focus:outline-none transition-colors duration-150 resize-y',
                  errors.message
                    ? 'border-error focus:border-error focus:ring-error'
                    : 'border-outline-variant focus:border-primary focus:ring-primary'
                )}
              />
              {errors.message && (
                <span className="inline-flex items-center gap-1.5 text-[12px] text-error">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </span>
              )}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-container text-on-primary-container font-label text-[14px] leading-[20px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-[17px] h-[17px]" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
