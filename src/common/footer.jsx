import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  brandData,
  contactInfo,
  footerQuickLinks,
  footerSections,
} from '../data/siteData';

export default function Footer() {
  const handleLinkClick = (sectionId) => {
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      id="contact-us"
      className="brand-section-anchor w-full bg-brand-dark text-white"
    >
      <div className="brand-container py-12 md:py-[clamp(48px,4.5vw,86px)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.4fr_0.22fr_0.38fr] lg:items-stretch lg:gap-[clamp(28px,3.6vw,68px)]">
          {/* Left Column: Logo & Tagline */}
          <div className="flex flex-col justify-between gap-10">
            <Link
              to={brandData.homeTo}
              onClick={() => handleLinkClick('home')}
              aria-label={brandData.homeAriaLabel}
              className="inline-flex w-fit items-center no-underline"
            >
              <img
                src={brandData.logo}
                alt={brandData.logoAlt}
                className="block h-auto w-[clamp(200px,22vw,420px)] select-none object-contain"
                width={590}
                height={128}
              />
            </Link>

            <h2 className="m-0 font-brand text-[clamp(28px,2.7vw,52px)] font-semibold leading-[1.12] tracking-normal text-white">
              {brandData.taglineLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </h2>
          </div>

          {/* Middle Column: Quick Links */}
          <div>
            <h3 className="m-0 font-brand text-[clamp(18px,1.458vw,28px)] font-semibold leading-[1.2] tracking-normal text-white">
              {footerSections.quickLinksTitle}
            </h3>

            <ul className="mt-[clamp(16px,1.5vw,28px)] mb-0 flex list-none flex-col gap-[clamp(10px,0.9vw,18px)] p-0">
              {footerQuickLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    onClick={() => handleLinkClick(link.sectionId)}
                    className="font-brand text-[clamp(12px,0.8333vw,16px)] font-normal uppercase leading-[1.3] tracking-[0.02em] text-white/85 no-underline transition-colors duration-200 hover:text-brand-accent focus-visible:text-brand-accent focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Contact Us */}
          <div>
            <h3 className="m-0 font-brand text-[clamp(18px,1.458vw,28px)] font-semibold leading-[1.2] tracking-normal text-white">
              {footerSections.contactTitle}
            </h3>

            <div className="mt-[clamp(18px,1.6vw,30px)] flex flex-col gap-[clamp(18px,1.8vw,34px)]">
              <div className="flex items-start gap-[clamp(12px,1.04vw,20px)]">
                <span
                  className="flex h-[clamp(38px,2.7vw,52px)] w-[clamp(38px,2.7vw,52px)] shrink-0 items-center justify-center rounded-full bg-brand-icon-bg"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f59e1d"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[clamp(16px,1.15vw,22px)] w-[clamp(16px,1.15vw,22px)]"
                  >
                    <path d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <p className="m-0 font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.5] text-white/85">
                  {contactInfo.addressLines.map((line, index) => (
                    <Fragment key={line}>
                      {index > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </p>
              </div>

              <div className="flex items-start gap-[clamp(12px,1.04vw,20px)]">
                <span
                  className="flex h-[clamp(38px,2.7vw,52px)] w-[clamp(38px,2.7vw,52px)] shrink-0 items-center justify-center rounded-full bg-brand-icon-bg"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f59e1d"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[clamp(16px,1.15vw,22px)] w-[clamp(16px,1.15vw,22px)]"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <div className="flex flex-col font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.5] text-white/85">
                  {contactInfo.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-white/85 no-underline transition-colors hover:text-brand-accent"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-[clamp(12px,1.04vw,20px)]">
                <span
                  className="flex h-[clamp(38px,2.7vw,52px)] w-[clamp(38px,2.7vw,52px)] shrink-0 items-center justify-center rounded-full bg-brand-icon-bg"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f59e1d"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[clamp(16px,1.15vw,22px)] w-[clamp(16px,1.15vw,22px)]"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.5] text-white/85 no-underline transition-colors hover:text-brand-accent"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dashed Divider & Copyright Bar */}
      <hr className="mx-auto my-0 w-[calc(100%-32px)] border-0 border-t border-dashed border-white/35 md:w-[min(1756px,91.45vw)]" />

      <div className="brand-container flex flex-col items-center justify-between gap-2 py-[clamp(14px,1.25vw,24px)] font-brand text-[clamp(12px,0.78vw,15px)] font-normal text-white/75 sm:flex-row">
        <p className="m-0">{brandData.copyright}</p>
        <p className="m-0">{brandData.credit}</p>
      </div>
    </footer>
  );
}
