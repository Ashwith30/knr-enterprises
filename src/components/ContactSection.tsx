import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  COMPANY,
  MANAGEMENT_CONTACTS,
  MANPOWER_OPTIONS,
  buildWhatsAppHref,
} from '../data/companyData';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  requiredManpower: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent' }
  | { state: 'error'; message: string }
  | { state: 'ready-to-dispatch'; values: FormValues };

const INITIAL_VALUES: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  requiredManpower: '',
  message: '',
};

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';
const DIRECTOR_EMAIL = 'director@knr-enterprises.in';

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.companyName.trim()) {
    errors.companyName = 'Please enter your company name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else {
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
  }
  if (!values.requiredManpower.trim()) {
    errors.requiredManpower = 'Please select the required manpower category.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief description of your requirement.';
  }

  return errors;
}

function formatEnquiryText(values: FormValues): string {
  return [
    'Manpower Enquiry — KNR Enterprises',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Company Name: ${values.companyName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Required Manpower: ${values.requiredManpower.trim()}`,
    '',
    'Message:',
    values.message.trim(),
  ].join('\n');
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (FORM_ENDPOINT) {
      setStatus({ state: 'submitting' });
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            to: DIRECTOR_EMAIL,
            _replyto: values.email.trim(),
            _subject: `Manpower Enquiry - ${values.companyName.trim()}`,
            fullName: values.fullName.trim(),
            companyName: values.companyName.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            requiredManpower: values.requiredManpower.trim(),
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Unable to send your enquiry right now.');
        }

        setStatus({ state: 'sent' });
        setValues(INITIAL_VALUES);
      } catch {
        setStatus({
          state: 'error',
          message:
            'We could not reach the enquiry server. Please send your details directly via WhatsApp or email below.',
        });
      }
      return;
    }

    setStatus({ state: 'ready-to-dispatch', values: { ...values } });
  };

  const handleCopyDetails = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const dispatchValues =
    status.state === 'ready-to-dispatch' ? status.values : values;
  const enquiryBody = formatEnquiryText(dispatchValues);
  const mailtoSubject = `Manpower Enquiry - ${dispatchValues.companyName.trim() || 'Business Requirement'}`;
  const dispatchMailtoHref = `mailto:${DIRECTOR_EMAIL}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(enquiryBody)}`;
  const dispatchWhatsAppHref = buildWhatsAppHref(enquiryBody);

  const inputBaseClass =
    'mt-1.5 w-full rounded-md border bg-white px-4 py-2.5 text-[15px] text-[#0F172A] placeholder-[#94A3B8] transition-colors focus:border-[#164A78] focus:outline-none focus:ring-2 focus:ring-[#164A78]/20';

  return (
    <section id="contact" className="w-full bg-white py-20 lg:py-28">
      <div className="page-gutter">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#164A78] uppercase">
            Contact Us
          </p>
          <h2 className="font-display mt-3 text-[34px] leading-[1.18] font-semibold text-[#092B50] sm:text-[42px]">
            Let&apos;s Build Your Workforce Together
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-14 bg-[#164A78]" aria-hidden="true" />
          <p className="mt-5 text-[17.5px] leading-relaxed text-[#475569]">
            Looking for dependable manpower for your business? Get in touch with
            our team to discuss your requirements.
          </p>
        </div>

        {/* Management profile cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {MANAGEMENT_CONTACTS.map((person) => (
            <article
              key={person.id}
              className="card-elevated relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#DCE6F0] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164A78]/50"
            >
              <span
                className="absolute top-0 right-0 left-0 h-[3px] bg-[#092B50]"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center gap-4">
                  <div
                    className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#092B50] text-[15px] font-semibold tracking-[0.04em] text-white"
                    aria-hidden="true"
                  >
                    {person.initials}
                  </div>
                  <div>
                    <p className="text-[12px] font-bold tracking-[0.14em] text-[#164A78] uppercase">
                      {person.role}
                    </p>
                    {person.email.toLowerCase() === DIRECTOR_EMAIL && (
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#64748B]">
                        Primary Enquiry Contact
                      </p>
                    )}
                  </div>
                </div>

                <h3 className="font-display mt-5 text-[22px] font-semibold text-[#092B50]">
                  {person.name}
                </h3>
              </div>

              <div className="mt-5 border-t border-[#EEF5FA] pt-4">
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex items-center gap-2 text-[14.5px] font-medium break-all text-[#164A78] transition-colors hover:text-[#092B50] hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{person.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* General Contact banner */}
        <div className="mt-8 flex flex-col gap-6 rounded-lg bg-[#092B50] p-7 text-white shadow-[0_8px_28px_rgba(9,43,80,0.12)] sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/10 text-white">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                General Contact
              </p>
              <a
                href={COMPANY.phoneHref}
                className="font-display mt-0.5 block text-[26px] font-semibold text-white transition-colors hover:text-[#BFDBFE]"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={buildWhatsAppHref(
                'Hello KNR Enterprises, we would like to discuss our manpower requirements.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-[15px] font-semibold text-[#092B50] transition-colors hover:bg-[#EEF5FA]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Enquiry form */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[28px] font-semibold text-[#092B50]">
              Submit an Enquiry
            </h3>
            <div className="mt-3 h-[2px] w-12 bg-[#164A78]" aria-hidden="true" />
            <p className="mt-5 text-[16px] leading-[1.7] text-[#475569]">
              Share your organization&apos;s staffing requirements using this
              form. Once validated, you can dispatch your enquiry directly to our
              management team via WhatsApp or email.
            </p>

            <div className="mt-8 border-t border-[#E2E8F0] pt-6 text-[15px] text-[#475569]">
              <p className="font-semibold text-[#092B50]">
                Helpful details to include:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#164A78]">
                <li>Required manpower category</li>
                <li>Work location (Telangana or Andhra Pradesh)</li>
                <li>Preferred timeline or shift schedule</li>
                <li>Best phone number or email for follow-up</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-lg border border-[#DCE6F0] bg-[#F8FBFD] p-6 shadow-[0_4px_20px_rgba(9,43,80,0.04)] sm:p-9">
              {status.state === 'sent' ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-[#EEF5FA] text-[#164A78]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display mt-4 text-[24px] font-semibold text-[#092B50]">
                    Enquiry Sent Successfully
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-[15.5px] leading-relaxed text-[#475569]">
                    Thank you for contacting KNR Enterprises. Our management team
                    will review your requirement and respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus({ state: 'idle' })}
                    className="mt-6 inline-flex items-center justify-center rounded-md border border-[#164A78] bg-white px-6 py-2.5 text-[14.5px] font-semibold text-[#164A78] transition-colors hover:bg-[#EEF5FA]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : status.state === 'ready-to-dispatch' ? (
                <div>
                  <div className="flex items-start gap-3 rounded-md border border-[#BFD3E6] bg-[#EEF5FA] p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#164A78]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-[18px] font-semibold text-[#092B50]">
                        Enquiry Ready for {DIRECTOR_EMAIL}
                      </h4>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#334155]">
                        No backend mail server is connected yet, so this enquiry
                        has <strong>not</strong> been stored online. Click{' '}
                        <strong>Send Email to Director</strong> below to open
                        your email app pre-filled to{' '}
                        <strong>{DIRECTOR_EMAIL}</strong>, or send via WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-md border border-[#DCE6F0] bg-white p-4">
                    <pre className="font-sans text-[14px] leading-relaxed whitespace-pre-wrap text-[#334155]">
                      {enquiryBody}
                    </pre>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={dispatchMailtoHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#092B50] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#164A78]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send Email to Director
                    </a>
                    <a
                      href={dispatchWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#092B50] bg-white px-6 py-3 text-[14.5px] font-semibold text-[#092B50] transition-colors hover:bg-[#EEF5FA]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyDetails(enquiryBody)}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-3 text-[14.5px] font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#164A78]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Details
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStatus({ state: 'idle' })}
                    className="mt-5 text-[14px] font-semibold text-[#164A78] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#092B50]"
                  >
                    Edit Enquiry Details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {status.state === 'error' && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p>{status.message}</p>
                        <div className="mt-2 flex flex-wrap gap-4 font-semibold">
                          <a
                            href={dispatchWhatsAppHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2"
                          >
                            WhatsApp ({COMPANY.phoneDisplay})
                          </a>
                          <a
                            href={dispatchMailtoHref}
                            className="underline underline-offset-2"
                          >
                            Email ({DIRECTOR_EMAIL})
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[14px] font-semibold text-[#092B50]"
                      >
                        Full Name <span className="text-[#164A78]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-[13px] text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-[14px] font-semibold text-[#092B50]"
                      >
                        Company Name <span className="text-[#164A78]">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        value={values.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder="Enter your organization name"
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.companyName ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.companyName && (
                        <p id="companyName-error" className="mt-1.5 text-[13px] text-red-700">
                          {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[14px] font-semibold text-[#092B50]"
                      >
                        Email Address <span className="text-[#164A78]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-[13px] text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[14px] font-semibold text-[#092B50]"
                      >
                        Phone Number <span className="text-[#164A78]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-[13px] text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="requiredManpower"
                      className="block text-[14px] font-semibold text-[#092B50]"
                    >
                      Required Manpower <span className="text-[#164A78]">*</span>
                    </label>
                    <select
                      id="requiredManpower"
                      name="requiredManpower"
                      value={values.requiredManpower}
                      onChange={(e) =>
                        handleChange('requiredManpower', e.target.value)
                      }
                      aria-invalid={Boolean(errors.requiredManpower)}
                      aria-describedby={
                        errors.requiredManpower ? 'requiredManpower-error' : undefined
                      }
                      className={`${inputBaseClass} ${
                        errors.requiredManpower ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    >
                      <option value="">Select manpower category</option>
                      {MANPOWER_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.requiredManpower && (
                      <p
                        id="requiredManpower-error"
                        className="mt-1.5 text-[13px] text-red-700"
                      >
                        {errors.requiredManpower}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="block text-[14px] font-semibold text-[#092B50]"
                    >
                      Message <span className="text-[#164A78]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Briefly describe your manpower requirement, location (Telangana / Andhra Pradesh), and preferred timeline."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${inputBaseClass} resize-y ${
                        errors.message ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-[13px] text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status.state === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#164A78] px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#092B50] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {status.state === 'submitting'
                        ? 'Sending Enquiry...'
                        : 'Submit Enquiry'}
                    </button>

                    <p className="text-[13px] text-[#64748B]">
                      All enquiries are directed to{' '}
                      <a
                        href={`mailto:${DIRECTOR_EMAIL}`}
                        className="font-semibold text-[#164A78] hover:underline"
                      >
                        {DIRECTOR_EMAIL}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
