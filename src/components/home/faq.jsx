import { useState } from 'react';
import { faqData } from '../../data/homeData';

export default function Faq({ showOffer = true, showSidebar = true }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="w-full">
      {/* Stationery Offer Banner */}
      {showOffer && (
        <div className="w-full overflow-x-clip bg-white pt-[clamp(36px,4.5vw,86px)]">
          <div className="relative flex min-h-[190px] w-full items-end bg-brand-offer md:min-h-[clamp(260px,29.7vw,570px)]">
            <img
              src={faqData.stationeryOffer.backgroundImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
            />

            <div className="brand-container relative z-[1] flex items-end justify-center">
              <img
                src={faqData.stationeryOffer.presenterImage}
                alt={faqData.stationeryOffer.presenterAlt}
                className="relative z-[2] -mt-[clamp(36px,7.7vw,148px)] block h-auto w-[38%] max-w-[490px] shrink-0 select-none object-contain md:w-[clamp(220px,25.5vw,490px)]"
                width={698}
                height={1024}
              />

              <a
                href={faqData.stationeryOffer.href}
                aria-label={faqData.stationeryOffer.ariaLabel}
                className="relative z-[1] -ml-[clamp(8px,2.2vw,42px)] block w-[64%] max-w-[816px] shrink-0 pt-[clamp(16px,3.8vw,72px)] no-underline transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent md:w-[clamp(360px,42.5vw,816px)]"
              >
                <img
                  src={faqData.stationeryOffer.laptopImage}
                  alt={faqData.stationeryOffer.laptopAlt}
                  className="block h-auto w-full select-none object-contain"
                  width={1024}
                  height={617}
                />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FAQ's Section */}
      <section
        id={faqData.sectionId}
        className="brand-section-anchor relative w-full overflow-hidden bg-brand-blue"
        aria-labelledby={faqData.headingId}
      >
        <img
          src={faqData.backgroundImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        />

        {/* Subtle Left Pen-Nib Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 420"
          fill="none"
          className="pointer-events-none absolute top-[clamp(48px,6vw,112px)] left-0 z-[1] h-auto w-[clamp(110px,11vw,210px)] select-none opacity-[0.08]"
        >
          <path
            d="M0 170H26V395H0V170ZM38 158L110 86L182 158L142 380H78L38 158Z"
            fill="#ffffff"
          />
          <circle cx="110" cy="186" r="14" fill="#00628e" />
          <path d="M107 86H113V176H107V86Z" fill="#00628e" />
          <circle cx="110" cy="64" r="12" stroke="#ffffff" strokeWidth="6" />
          <path d="M40 64H98M122 64H180" stroke="#ffffff" strokeWidth="5" />
          <circle cx="28" cy="64" r="11" stroke="#ffffff" strokeWidth="5" />
          <circle cx="192" cy="64" r="11" stroke="#ffffff" strokeWidth="5" />
          <path
            d="M110 52C122 24 148 14 176 14"
            stroke="#ffffff"
            strokeWidth="5"
          />
          <circle cx="186" cy="14" r="11" stroke="#ffffff" strokeWidth="5" />
        </svg>

        <div className="brand-container relative z-[2] py-14 md:py-section-y">
          <div
            className={
              showSidebar
                ? 'grid grid-cols-1 gap-10 lg:grid-cols-[0.39fr_0.61fr] lg:items-stretch lg:gap-[clamp(32px,4.2vw,80px)]'
                : 'w-full'
            }
          >
            {/* Left Column: Studio Photo + Question Card */}
            {showSidebar && (
              <div className="flex flex-col gap-[clamp(16px,1.4vw,26px)]">
                <div className="overflow-hidden rounded-brand-xl">
                  <img
                    src={faqData.studioImage.src}
                    alt={faqData.studioImage.alt}
                    className="block aspect-[1024/634] h-auto w-full object-cover"
                    width={faqData.studioImage.width}
                    height={faqData.studioImage.height}
                  />
                </div>

                <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-brand-xl bg-brand-charcoal">
                  <img
                    src={faqData.questionCard.backgroundImage}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
                  />

                  <div className="relative z-[1] p-[clamp(24px,2.4vw,44px)]">
                    <h3 className="m-0 font-brand text-[clamp(22px,1.875vw,36px)] font-semibold leading-[1.2] tracking-normal text-white">
                      {faqData.questionCard.title}
                    </h3>

                    <p className="mt-[clamp(8px,0.7vw,14px)] mb-0 max-w-[360px] font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.45] text-white/85">
                      {faqData.questionCard.description}
                    </p>

                    <a
                      href={faqData.questionCard.ctaHref}
                      className="mt-[clamp(18px,1.6vw,30px)] inline-flex h-[clamp(38px,2.5vw,48px)] items-center justify-center rounded-brand-sm border border-brand-accent bg-transparent px-[clamp(18px,1.4vw,26px)] font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-none text-brand-accent no-underline transition-colors duration-200 hover:bg-brand-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent"
                    >
                      {faqData.questionCard.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Right / Full Column: Eyebrow, Heading & Accordion */}
            <div>
              <div className="brand-eyebrow text-white">
                <span
                  className="inline-block h-[2px] w-[clamp(14px,0.9375vw,18px)] shrink-0 bg-white"
                  aria-hidden="true"
                />
                <span>{faqData.eyebrow}</span>
              </div>

              <h2
                id={faqData.headingId}
                className="mt-[clamp(10px,0.8vw,16px)] mb-0 font-brand text-[clamp(26px,2.85vw,55px)] font-semibold leading-[1.1] tracking-normal text-white"
              >
                {faqData.heading}
              </h2>

              <div className="mt-[clamp(24px,2.4vw,44px)] flex flex-col">
                {faqData.items.map((item, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div
                      key={item.id}
                      className="border-b border-dashed border-white/35"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${item.id}`}
                        onClick={() => toggleItem(index)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-[clamp(14px,1.15vw,22px)] text-left font-brand text-[clamp(15px,1.1458vw,22px)] font-medium leading-[1.35] text-white transition-colors duration-150 hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>{item.question}</span>
                        <span
                          className="shrink-0 text-[clamp(18px,1.35vw,26px)] font-light leading-none text-white/85"
                          aria-hidden="true"
                        >
                          {isOpen ? '×' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-answer-${item.id}`}
                          className="pb-[clamp(14px,1.15vw,22px)] pr-8 font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.5] text-white/80"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
