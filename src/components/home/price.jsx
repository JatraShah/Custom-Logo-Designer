import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { pricingData } from '../../data/homeData';

export default function Price() {
  return (
    <section
      id={pricingData.sectionId}
      className="brand-section-anchor relative w-full overflow-hidden bg-white"
      aria-labelledby={pricingData.headingId}
    >
      <img
        src={pricingData.watermarkImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[clamp(24px,3.2vw,60px)] right-0 z-[1] h-auto w-[clamp(220px,31vw,595px)] select-none object-contain"
        width={1024}
        height={573}
      />

      <div className="brand-container relative z-[2] py-14 md:py-section-y">
        <div className="max-w-full md:max-w-[min(920px,48vw)]">
          <div className="brand-eyebrow text-brand-secondary">
            <span
              className="inline-block h-[2px] w-[clamp(14px,0.9375vw,18px)] shrink-0 bg-brand-accent"
              aria-hidden="true"
            />
            <span>{pricingData.eyebrow}</span>
          </div>

          <h2
            id={pricingData.headingId}
            className="brand-section-heading text-brand-heading"
          >
            {pricingData.headingLines.map((line, lineIndex) => (
              <Fragment key={`price-heading-${lineIndex}`}>
                {lineIndex > 0 && <br />}
                {line.map((segment, segIndex) =>
                  segment.highlight ? (
                    <span
                      key={`price-seg-${segIndex}`}
                      className="text-brand-accent"
                    >
                      {segment.text}
                    </span>
                  ) : (
                    <Fragment key={`price-seg-${segIndex}`}>
                      {segment.text}
                    </Fragment>
                  ),
                )}
              </Fragment>
            ))}
          </h2>
        </div>

        <div className="mt-[clamp(36px,3.8vw,72px)] grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-[clamp(20px,2.2vw,42px)]">
          {pricingData.plans.map((plan) => (
            <article
              key={plan.id}
              className="relative flex flex-col overflow-hidden rounded-brand-lg bg-brand-surface transition-all duration-300 ease-out hover:z-10 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-brand-card"
            >
              <img
                src={pricingData.cardBackgroundImage}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
              />

              <div className="relative z-[1] flex h-full flex-col p-[clamp(24px,2.3vw,44px)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-brand text-[clamp(32px,2.6vw,50px)] font-semibold leading-none tracking-normal text-brand-secondary">
                      {plan.price}
                    </div>
                    <h3 className="mt-[clamp(6px,0.45vw,10px)] mb-0 font-brand text-[clamp(18px,1.35vw,26px)] font-semibold leading-tight tracking-normal text-brand-accent">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="flex h-[clamp(48px,3.8vw,72px)] w-[clamp(48px,3.8vw,72px)] shrink-0 items-center justify-center rounded-full bg-white shadow-brand-icon">
                    <img
                      src={plan.icon}
                      alt={plan.iconAlt}
                      className="block h-[clamp(24px,1.95vw,36px)] w-auto object-contain"
                    />
                  </div>
                </div>

                <hr className="my-[clamp(16px,1.4vw,26px)] border-0 border-t border-dashed border-brand-divider-muted" />

                <ul className="m-0 flex list-none flex-col gap-[clamp(10px,0.85vw,16px)] p-0">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-[clamp(8px,0.625vw,12px)] font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.45] text-brand-secondary"
                    >
                      <span
                        className="mt-[0.65em] inline-block h-[2px] w-[clamp(10px,0.7vw,14px)] shrink-0 bg-brand-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-[clamp(24px,2.2vw,42px)]">
                  <Link
                    to={pricingData.ctaHref}
                    className="inline-flex h-[clamp(38px,2.5vw,48px)] items-center justify-center rounded-brand-sm border border-brand-border-strong bg-transparent px-[clamp(18px,1.4vw,26px)] font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-none text-brand-secondary no-underline transition-colors duration-200 hover:border-brand-accent hover:bg-brand-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent"
                  >
                    {pricingData.ctaLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
