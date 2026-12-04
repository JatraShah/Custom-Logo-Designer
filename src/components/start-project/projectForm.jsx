import { useState } from 'react';
import {
  initialProjectFormState,
  startProjectFormContent,
} from '../../data/startProjectData';

const INPUT_CLASS =
  'mt-2 block w-full border border-transparent bg-white px-[clamp(12px,1vw,18px)] py-[clamp(10px,0.8vw,14px)] font-brand text-[clamp(13px,0.88vw,17px)] font-normal leading-[1.35] text-brand-heading placeholder:text-brand-placeholder focus:border-brand-accent focus:outline-none';

const LABEL_CLASS =
  'block font-brand text-[clamp(13px,0.88vw,17px)] font-medium leading-[1.3] text-brand-heading';

export default function ProjectForm() {
  const [form, setForm] = useState(initialProjectFormState);
  const [businessOpen, setBusinessOpen] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(true);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleFieldChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (statusMessage) setStatusMessage(null);
  };

  const toggleService = (service) => {
    setForm((prev) => {
      const exists = prev.interestedIn.includes(service);
      const interestedIn = exists
        ? prev.interestedIn.filter((item) => item !== service)
        : [...prev.interestedIn, service];
      return { ...prev, interestedIn };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.brandName.trim() || !form.contactName.trim() || !form.email.trim()) {
      setStatusMessage({
        type: 'error',
        text: startProjectFormContent.validationMessages.missingRequired,
      });
      return;
    }
    if (form.captchaInput.trim() !== startProjectFormContent.captcha.code) {
      setStatusMessage({
        type: 'error',
        text: startProjectFormContent.validationMessages.invalidCaptcha,
      });
      return;
    }
    setStatusMessage({
      type: 'success',
      text: startProjectFormContent.validationMessages.success,
    });
    setForm(initialProjectFormState);
  };

  const { businessTypeField, extraServicesField, captcha } = startProjectFormContent;

  return (
    <>
      {/* Subtle Left Pen-Nib Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 420"
        fill="none"
        className="pointer-events-none absolute top-[clamp(480px,42vw,760px)] left-0 z-0 hidden h-auto w-[clamp(110px,11vw,210px)] select-none opacity-[0.06] md:block"
      >
        <path
          d="M0 170H26V395H0V170ZM38 158L110 86L182 158L142 380H78L38 158Z"
          fill="#424242"
        />
        <circle cx="110" cy="186" r="14" fill="#ffffff" />
        <path d="M107 86H113V176H107V86Z" fill="#ffffff" />
        <circle cx="110" cy="64" r="12" stroke="#424242" strokeWidth="6" />
        <path d="M40 64H98M122 64H180" stroke="#424242" strokeWidth="5" />
        <circle cx="28" cy="64" r="11" stroke="#424242" strokeWidth="5" />
        <circle cx="192" cy="64" r="11" stroke="#424242" strokeWidth="5" />
        <path
          d="M110 52C122 24 148 14 176 14"
          stroke="#424242"
          strokeWidth="5"
        />
        <circle cx="186" cy="14" r="11" stroke="#424242" strokeWidth="5" />
      </svg>

      {/* Form Container */}
      <section aria-labelledby={startProjectFormContent.sectionHeadingId}>
        <div className="relative z-[1] mx-auto w-[calc(100%-40px)] py-12 md:w-[min(940px,49vw)] md:py-subpage-y">
          <h2
            id={startProjectFormContent.sectionHeadingId}
            className="m-0 font-brand text-[clamp(28px,2.85vw,54px)] font-semibold leading-[1.15] tracking-normal text-brand-heading"
          >
            {startProjectFormContent.headingPrefix}
            <span className="text-brand-accent">
              {startProjectFormContent.headingHighlight}
            </span>
          </h2>

          <p className="mt-[clamp(10px,0.9vw,18px)] mb-0 font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.5] text-brand-muted">
            {startProjectFormContent.introText}
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-[clamp(24px,2.2vw,42px)] bg-brand-form p-[clamp(20px,2.4vw,44px)]"
          >
            <div className="flex flex-col gap-[clamp(16px,1.4vw,26px)]">
              {startProjectFormContent.topFields.map((field) => (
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

              {/* Select your Business Type */}
              <div>
                <span id={businessTypeField.labelId} className={LABEL_CLASS}>
                  {businessTypeField.label}
                </span>

                <div className="mt-2 bg-white">
                  <button
                    type="button"
                    aria-labelledby={businessTypeField.labelId}
                    aria-expanded={businessOpen}
                    onClick={() => setBusinessOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between bg-white px-[clamp(12px,1vw,18px)] py-[clamp(10px,0.8vw,14px)] text-left font-brand text-[clamp(13px,0.88vw,17px)] font-normal text-brand-heading focus:outline-none"
                  >
                    <span
                      className={
                        form.businessType ? 'text-brand-heading' : 'text-brand-muted'
                      }
                    >
                      {form.businessType || businessTypeField.placeholder}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className={`h-4 w-4 shrink-0 text-brand-heading transition-transform duration-150 ${
                        businessOpen ? '' : '-rotate-90'
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {businessOpen && (
                    <ul className="m-0 list-none border-t border-brand-border p-0">
                      {businessTypeField.options.map((option) => {
                        const selected = form.businessType === option;
                        return (
                          <li
                            key={option}
                            className="border-b border-brand-border last:border-b-0"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  businessType: option,
                                }))
                              }
                              className={`flex w-full cursor-pointer items-center justify-between px-[clamp(12px,1vw,18px)] py-[clamp(8px,0.65vw,12px)] text-left font-brand text-[clamp(12px,0.8vw,15px)] font-normal transition-colors hover:bg-brand-hover ${
                                selected
                                  ? 'bg-brand-tint text-brand-accent'
                                  : 'text-brand-option'
                              }`}
                            >
                              <span>{option}</span>
                              {selected && (
                                <span className="text-xs font-medium">
                                  {startProjectFormContent.selectedBadgeLabel}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Are You Also Interested In ? */}
              <div>
                <span id={extraServicesField.labelId} className={LABEL_CLASS}>
                  {extraServicesField.label}
                </span>

                <div className="mt-2 bg-white">
                  <button
                    type="button"
                    aria-labelledby={extraServicesField.labelId}
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between bg-white px-[clamp(12px,1vw,18px)] py-[clamp(10px,0.8vw,14px)] text-left font-brand text-[clamp(13px,0.88vw,17px)] font-normal text-brand-heading focus:outline-none"
                  >
                    <span
                      className={
                        form.interestedIn.length > 0
                          ? 'text-brand-heading'
                          : 'text-brand-muted'
                      }
                    >
                      {form.interestedIn.length > 0
                        ? form.interestedIn.join(', ')
                        : extraServicesField.placeholder}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className={`h-4 w-4 shrink-0 text-brand-heading transition-transform duration-150 ${
                        servicesOpen ? '' : '-rotate-90'
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {servicesOpen && (
                    <ul className="m-0 list-none border-t border-brand-border p-0">
                      {extraServicesField.options.map((service) => {
                        const selected = form.interestedIn.includes(service);
                        return (
                          <li
                            key={service}
                            className="border-b border-brand-border last:border-b-0"
                          >
                            <button
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`flex w-full cursor-pointer items-center justify-between px-[clamp(12px,1vw,18px)] py-[clamp(8px,0.65vw,12px)] text-left font-brand text-[clamp(12px,0.8vw,15px)] font-normal transition-colors hover:bg-brand-hover ${
                                selected
                                  ? 'bg-brand-tint text-brand-accent'
                                  : 'text-brand-option'
                              }`}
                            >
                              <span>{service}</span>
                              {selected && (
                                <span className="text-xs font-medium">
                                  {startProjectFormContent.selectedBadgeLabel}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {startProjectFormContent.detailFields.map((field) => (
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

              {/* Captcha Code */}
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
                    className="min-w-[180px] flex-1 border border-transparent bg-white px-[clamp(12px,1vw,18px)] py-[clamp(10px,0.8vw,14px)] font-brand text-[clamp(13px,0.88vw,17px)] font-normal leading-[1.35] text-brand-heading placeholder:text-brand-placeholder focus:border-brand-accent focus:outline-none"
                  />

                  <div
                    aria-label={captcha.ariaLabel}
                    className="relative flex h-[44px] w-[clamp(112px,8.5vw,144px)] shrink-0 select-none items-center justify-center overflow-hidden bg-brand-dark md:h-[clamp(42px,2.75vw,48px)]"
                  >
                    <svg
                      viewBox="0 0 140 48"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d="M14 36L42 12L58 34L86 10L106 32L126 18"
                        stroke="#62d91e"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M22 14L48 38L74 16L96 36L120 14"
                        stroke="#62d91e"
                        strokeWidth="1"
                        opacity="0.85"
                      />
                    </svg>
                    <span className="relative z-[1] font-mono text-[clamp(15px,1.05vw,19px)] font-semibold tracking-[0.06em] text-white">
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
              className="mt-[clamp(20px,1.8vw,34px)] inline-flex h-[clamp(40px,2.6vw,48px)] cursor-pointer items-center justify-center rounded-brand-sm border-0 bg-brand-accent px-[clamp(24px,2vw,38px)] font-brand text-[clamp(14px,0.9375vw,18px)] font-medium leading-none text-white transition-colors duration-200 hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent"
            >
              {startProjectFormContent.submitLabel}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
