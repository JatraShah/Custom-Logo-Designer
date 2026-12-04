import { Fragment } from 'react';
import { whatDefinesUsData } from '../../data/aboutData';

function ValueCard({ title, description, backgroundImage }) {
  return (
    <article className="relative flex aspect-[1/0.96] w-full flex-col justify-between overflow-hidden rounded-brand-md bg-brand-surface p-[clamp(20px,1.8vw,34px)]">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      <h3 className="relative z-[1] mt-[clamp(4px,0.45vw,8px)] mb-0 font-brand text-[clamp(18px,1.35vw,26px)] font-semibold leading-[1.2] tracking-normal text-brand-accent">
        {title}
      </h3>

      <p className="relative z-[1] mb-[clamp(4px,0.4vw,8px)] mt-auto font-brand text-[clamp(13px,0.88vw,17px)] font-normal leading-[1.45] text-brand-muted">
        {description}
      </p>
    </article>
  );
}

export default function WhatDefinesUs() {
  const { cardBackgroundImage, cards, headingId, headingLines, photos } =
    whatDefinesUsData;

  return (
    <section aria-labelledby={headingId} className="w-full bg-white">
      <div className="brand-container pt-8 pb-14 md:pt-[clamp(32px,3.6vw,68px)] md:pb-section-y">
        <div className="grid grid-cols-1 gap-[clamp(16px,1.5vw,28px)] sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {/* Column 1: Heading + Bold Creativity card */}
          <div className="flex flex-col gap-6 lg:gap-[clamp(42px,4.8vw,92px)]">
            <h2
              id={headingId}
              className="m-0 font-brand text-[clamp(28px,2.7vw,52px)] font-semibold leading-[1.12] tracking-normal text-brand-heading"
            >
              {headingLines.map((line, lineIndex) => (
                <Fragment key={`defines-line-${lineIndex}`}>
                  {lineIndex > 0 && <br />}
                  {line.map((segment, segIndex) =>
                    segment.highlight ? (
                      <span
                        key={`defines-seg-${segIndex}`}
                        className="text-brand-accent"
                      >
                        {segment.text}
                      </span>
                    ) : (
                      <Fragment key={`defines-seg-${segIndex}`}>
                        {segment.text}
                      </Fragment>
                    ),
                  )}
                </Fragment>
              ))}
            </h2>

            <ValueCard
              title={cards.boldCreativity.title}
              description={cards.boldCreativity.description}
              backgroundImage={cardBackgroundImage}
            />
          </div>

          {/* Column 2: Purposeful Design + Color Swatches photo */}
          <div className="flex flex-col gap-[clamp(16px,1.5vw,28px)]">
            <ValueCard
              title={cards.purposefulDesign.title}
              description={cards.purposefulDesign.description}
              backgroundImage={cardBackgroundImage}
            />

            <div className="aspect-[1/0.96] w-full overflow-hidden rounded-brand-md">
              <img
                src={photos.swatches.src}
                alt={photos.swatches.alt}
                className="block h-full w-full select-none object-cover"
              />
            </div>
          </div>

          {/* Column 3: Collaboration First (staggered vertically) */}
          <div className="lg:mt-[clamp(42px,4.6vw,88px)]">
            <ValueCard
              title={cards.collaborationFirst.title}
              description={cards.collaborationFirst.description}
              backgroundImage={cardBackgroundImage}
            />
          </div>

          {/* Column 4: Studio Sketching photo + Innovative Always */}
          <div className="flex flex-col gap-[clamp(16px,1.5vw,28px)]">
            <div className="aspect-[1/0.96] w-full overflow-hidden rounded-brand-md">
              <img
                src={photos.sketching.src}
                alt={photos.sketching.alt}
                className="block h-full w-full select-none object-cover"
              />
            </div>

            <ValueCard
              title={cards.innovativeAlways.title}
              description={cards.innovativeAlways.description}
              backgroundImage={cardBackgroundImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
