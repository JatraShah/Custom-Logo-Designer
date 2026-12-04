import { Fragment } from 'react';
import { processData } from '../../data/homeData';

export default function Process() {
  return (
    <section
      id={processData.sectionId}
      className="brand-section-anchor w-full bg-white"
      aria-labelledby={processData.headingId}
    >
      <div className="brand-container py-14 md:py-section-y">
        <div className="flex flex-col items-center text-center">
          <div className="brand-eyebrow text-brand-secondary">
            <span
              className="inline-block h-[2px] w-[clamp(14px,0.9375vw,18px)] shrink-0 bg-brand-accent"
              aria-hidden="true"
            />
            <span>{processData.eyebrow}</span>
          </div>

          <h2
            id={processData.headingId}
            className="brand-section-heading text-brand-heading"
          >
            {processData.heading.prefix}
            <span className="text-brand-accent">
              {processData.heading.highlight}
            </span>
          </h2>
        </div>

        <div className="mt-[clamp(44px,5vw,96px)] flex flex-col gap-12 md:gap-0">
          {processData.steps.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === processData.steps.length - 1;
            const textBlock = (
              <div className="w-full">
                <h3 className="m-0 font-brand text-[clamp(22px,2.1875vw,42px)] font-semibold leading-[1.15] tracking-normal text-brand-heading">
                  {step.titleLines.map((line, lineIndex) => (
                    <Fragment key={`${step.number}-line-${lineIndex}`}>
                      {lineIndex > 0 && <br />}
                      {line.map((segment, segIndex) =>
                        segment.highlight ? (
                          <span
                            key={`${step.number}-seg-${segIndex}`}
                            className="text-brand-accent"
                          >
                            {segment.text}
                          </span>
                        ) : (
                          <Fragment key={`${step.number}-seg-${segIndex}`}>
                            {segment.text}
                          </Fragment>
                        ),
                      )}
                    </Fragment>
                  ))}
                </h3>

                <ul className="mt-[clamp(14px,1.04vw,20px)] mb-0 flex list-none flex-col gap-[clamp(10px,0.75vw,14px)] p-0">
                  {step.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-[clamp(8px,0.625vw,12px)] font-brand text-[clamp(14px,1.0417vw,20px)] font-normal leading-[1.45] text-brand-muted"
                    >
                      <span
                        className={`mt-[0.45em] inline-block h-[clamp(8px,0.52vw,10px)] w-[clamp(8px,0.52vw,10px)] shrink-0 rounded-full ${step.bulletColor}`}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

            const imageBlock = (
              <div className="w-full overflow-hidden rounded-brand-2xl">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="block aspect-[1156/624] h-auto w-full object-cover"
                />
              </div>
            );

            const rowPadY = isFirst
              ? 'md:pt-0 md:pb-[clamp(28px,3.2vw,60px)]'
              : isLast
                ? 'md:pt-[clamp(28px,3.2vw,60px)] md:pb-0'
                : 'md:py-[clamp(28px,3.2vw,60px)]';

            return (
              <div
                key={step.number}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-x-[clamp(24px,5.2vw,100px)]"
              >
                <div
                  className={`${
                    step.imageSide === 'left'
                      ? `order-2 md:order-1 ${rowPadY}`
                      : `order-1 md:order-1 ${rowPadY}`
                  }`}
                >
                  {step.imageSide === 'left' ? imageBlock : textBlock}
                </div>

                <div
                  className="order-first flex items-center gap-3 md:order-2 md:flex-col md:gap-0 md:self-stretch"
                  aria-hidden="true"
                >
                  <div
                    className={`hidden w-px flex-1 md:block ${
                      isFirst ? '' : 'border-l border-dashed border-brand-divider-step'
                    }`}
                  />
                  <div className="relative z-[1] flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-brand-sky font-brand text-[16px] font-medium text-brand-heading md:h-[clamp(44px,3.85vw,74px)] md:w-[clamp(44px,3.85vw,74px)] md:text-[clamp(16px,1.25vw,24px)]">
                    {step.number}
                  </div>
                  <div
                    className={`hidden w-px flex-1 md:block ${
                      isLast ? '' : 'border-l border-dashed border-brand-divider-step'
                    }`}
                  />
                </div>

                <div
                  className={`${
                    step.imageSide === 'left'
                      ? `order-1 md:order-3 ${rowPadY}`
                      : `order-2 md:order-3 ${rowPadY}`
                  }`}
                >
                  {step.imageSide === 'left' ? textBlock : imageBlock}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
