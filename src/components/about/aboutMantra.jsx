import { Fragment } from 'react';
import { aboutMantraData } from '../../data/aboutData';

export default function AboutMantra() {
  return (
    <section aria-labelledby={aboutMantraData.headingId} className="w-full bg-white">
      <div className="brand-container pt-12 pb-8 md:pt-subpage-y md:pb-[clamp(36px,4vw,76px)]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.49fr_0.51fr] lg:gap-[clamp(28px,3.2vw,60px)]">
          <div className="w-full overflow-hidden rounded-brand-lg">
            <img
              src={aboutMantraData.image.src}
              alt={aboutMantraData.image.alt}
              className="block h-auto w-full select-none object-cover"
            />
          </div>

          <div className="w-full">
            <h2
              id={aboutMantraData.headingId}
              className="m-0 font-brand text-[clamp(26px,2.45vw,47px)] font-semibold leading-[1.18] tracking-normal text-brand-heading"
            >
              {aboutMantraData.headingLines.map((line, lineIndex) => (
                <Fragment key={`mantra-line-${lineIndex}`}>
                  {lineIndex > 0 && <br />}
                  {line.map((segment, segIndex) =>
                    segment.highlight ? (
                      <span
                        key={`mantra-seg-${segIndex}`}
                        className="text-brand-accent"
                      >
                        {segment.text}
                      </span>
                    ) : (
                      <Fragment key={`mantra-seg-${segIndex}`}>
                        {segment.text}
                      </Fragment>
                    ),
                  )}
                </Fragment>
              ))}
            </h2>

            <div className="mt-[clamp(14px,1.2vw,22px)] flex flex-col gap-[clamp(10px,0.9vw,16px)]">
              {aboutMantraData.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="m-0 font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.55] text-brand-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
