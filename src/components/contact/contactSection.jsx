import { Fragment, useState } from 'react';
import {
  contactFormContent,
  initialContactFormState,
} from '../../data/contactData';
import { contactInfo } from '../../data/siteData';

const INPUT_CLASS =
  'mt-2 block w-full border border-transparent bg-white px-[clamp(12px,1vw,18px)] py-[clamp(9px,0.75vw,13px)] font-brand text-[clamp(13px,0.88vw,16px)] font-normal leading-[1.35] text-brand-heading placeholder:text-brand-placeholder focus:border-brand-accent focus:outline-none';

const LABEL_CLASS =
  'block font-brand text-[clamp(13px,0.88vw,16px)] font-normal leading-[1.3] text-brand-heading';

export default function ContactSection() {
  const [form, setForm] = useState(initialContactFormState);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleFieldChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (statusMessage) setStatusMessage(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setStatusMessage({
        type: 'error',
        text: contactFormContent.validationMessages.missingRequired,
      });
      return;
    }
    if (form.captchaInput.trim() !== contactFormContent.captcha.code) {
      setStatusMessage({
        type: 'error',
        text: contactFormContent.validationMessages.invalidCaptcha,
      });
      return;
    }
    setStatusMessage({
      type: 'success',
      text: contactFormContent.validationMessages.success,
    });
    setForm(initialContactFormState);
  };

  const { captcha, commentField } = contactFormContent;

  return (
    <section
      aria-labelledby={contactFormContent.sectionHeadingId}
      className="w-full bg-white"
    >
      <div className="brand-container py-12 md:py-subpage-y">
        <h2
          id={contactFormContent.sectionHeadingId}
          className="m-0 font-brand text-[clamp(28px,2.85vw,54px)] font-semibold leading-[1.15] tracking-normal text-brand-heading"
        >
          {contactFormContent.headingPrefix}
          <span className="text-brand-accent">
            {contactFormContent.headingHighlight}
          </span>
        </h2>

        <div className="mt-[clamp(24px,2.2vw,42px)] grid grid-cols-1 gap-10 lg:grid-cols-[0.58fr_0.42fr] lg:items-start lg:gap-[clamp(36px,4.5vw,84px)]">
          {/* Left Column: Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-brand-form p-[clamp(20px,2.2vw,40px)]"
          >
            <div className="flex flex-col gap-[clamp(16px,1.4vw,24px)]">
              {contactFormContent.rowFields.map((pair, rowIndex) => (
                <div
                  key={`contact-row-${rowIndex}`}
                  className="grid grid-cols-1 gap-[clamp(14px,1.4vw,24px)] sm:grid-cols-2"
                >
                  {pair.map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className={LABEL_CLASS}>
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        value={form[field.id]}
                        onChange={handleFieldChange(field.id)}
                        placeholder={field.placeholder}
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              ))}

              <div>
                <label htmlFor={commentField.id} className={LABEL_CLASS}>
                  {commentField.label}
                </label>
                <textarea
                  id={commentField.id}
                  rows={4}
                  value={form.comment}
                  onChange={handleFieldChange('comment')}
                  placeholder={commentField.placeholder}
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>

              <div>
                <label htmlFor={captcha.id} className={LABEL_CLASS}>
                  {captcha.label}
                </label>
                <div className="mt-2 flex flex-wrap items-center gap-[clamp(10px,0.9vw,16px)]">
                  <input
                    id={captcha.id}
                    type="text"
                    value={form.captchaInput}
                    onChange={handleFieldChange('captchaInput')}
                    placeholder={captcha.placeholder}
                    className="w-full border border-transparent bg-white px-[clamp(12px,1vw,18px)] py-[clamp(9px,0.75vw,13px)] font-brand text-[clamp(13px,0.88vw,16px)] font-normal leading-[1.35] text-brand-heading placeholder:text-brand-placeholder focus:border-brand-accent focus:outline-none sm:w-[clamp(160px,13vw,230px)]"
                  />

                  <div
                    aria-label={captcha.ariaLabel}
                    className="relative flex h-[42px] w-[clamp(112px,8.5vw,144px)] shrink-0 select-none items-center justify-center overflow-hidden bg-black md:h-[clamp(40px,2.55vw,46px)]"
                  >
                    <svg
                      viewBox="0 0 140 48"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M16 32C40 18 76 18 118 28"
                        stroke="#f59e1d"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M22 22C52 34 84 14 122 22"
                        stroke="#f59e1d"
                        strokeWidth="1"
                        opacity="0.9"
                      />
                    </svg>
                    <span className="relative z-[1] font-mono text-[clamp(12px,0.85vw,15px)] font-medium tracking-[0.04em] text-white">
                      {captcha.code}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {statusMessage && (
              <p
                role="status"
                className={`mt-4 mb-0 font-brand text-[clamp(13px,0.88vw,16px)] font-medium ${
                  statusMessage.type === 'error'
                    ? 'text-brand-error'
                    : 'text-brand-success'
                }`}
              >
                {statusMessage.text}
              </p>
            )}

            <button
              type="submit"
              className="mt-[clamp(18px,1.6vw,28px)] inline-flex h-[clamp(38px,2.5vw,46px)] cursor-pointer items-center justify-center rounded-brand-sm border-0 bg-brand-accent px-[clamp(22px,1.8vw,34px)] font-brand text-[clamp(14px,0.9375vw,17px)] font-medium leading-none text-white transition-colors duration-200 hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent"
            >
              {contactFormContent.submitLabel}
            </button>
          </form>

          {/* Right Column: Studio Address, Phone & Email */}
          <div className="flex flex-col gap-[clamp(24px,2.4vw,42px)] lg:pt-[clamp(6px,0.6vw,12px)]">
            <div className="flex items-start gap-[clamp(14px,1.25vw,24px)]">
              <span
                className="flex h-[clamp(44px,3.1vw,58px)] w-[clamp(44px,3.1vw,58px)] shrink-0 items-center justify-center rounded-full bg-brand-charcoal"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e1d"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[clamp(18px,1.3vw,24px)] w-[clamp(18px,1.3vw,24px)]"
                >
                  <path d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <p className="m-0 font-brand text-[clamp(14px,0.98vw,19px)] font-normal leading-[1.55] text-brand-muted">
                {contactInfo.addressLines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
            </div>

            <div className="flex items-start gap-[clamp(14px,1.25vw,24px)]">
              <span
                className="flex h-[clamp(44px,3.1vw,58px)] w-[clamp(44px,3.1vw,58px)] shrink-0 items-center justify-center rounded-full bg-brand-charcoal"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e1d"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[clamp(18px,1.3vw,24px)] w-[clamp(18px,1.3vw,24px)]"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
              <div className="flex flex-col font-brand text-[clamp(14px,0.98vw,19px)] font-normal leading-[1.55] text-brand-muted">
                {contactInfo.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="text-brand-muted no-underline transition-colors hover:text-brand-accent"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-[clamp(14px,1.25vw,24px)]">
              <span
                className="flex h-[clamp(44px,3.1vw,58px)] w-[clamp(44px,3.1vw,58px)] shrink-0 items-center justify-center rounded-full bg-brand-charcoal"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e1d"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[clamp(18px,1.3vw,24px)] w-[clamp(18px,1.3vw,24px)]"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="font-brand text-[clamp(14px,0.98vw,19px)] font-normal leading-[1.55] text-brand-muted no-underline transition-colors hover:text-brand-accent"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
