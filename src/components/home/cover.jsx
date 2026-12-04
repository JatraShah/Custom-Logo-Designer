import { Fragment } from 'react';
import { coverData } from '../../data/homeData';

export default function Cover() {
  return (
    <section
      id={coverData.sectionId}
      className="brand-section-anchor relative flex min-h-[500px] w-full flex-col justify-center overflow-hidden bg-brand-hero md:min-h-[clamp(580px,45.4167vw,872px)]"
      aria-labelledby={coverData.headingId}
    >
      <img
        src={coverData.backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-[52%] bg-[length:120px_120px]"
        style={{
          backgroundImage: coverData.gridSvg,
          WebkitMaskImage:
            'linear-gradient(to right, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[75%] w-[38%] bg-[length:120px_120px]"
        style={{
          backgroundImage: coverData.gridSvg,
          WebkitMaskImage:
            'radial-gradient(ellipse at 90% 90%, rgba(0, 0, 0, 0.9) 20%, transparent 78%)',
          maskImage:
            'radial-gradient(ellipse at 90% 90%, rgba(0, 0, 0, 0.9) 20%, transparent 78%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[clamp(12px,1.4vw,26px)] left-[clamp(16px,5.52vw,106px)] z-[1] select-none whitespace-nowrap font-brand text-[clamp(52px,8.1vw,156px)] font-semibold leading-[0.95] tracking-[-0.01em] text-transparent"
        style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.12)' }}
      >
        {coverData.watermarkText}
      </div>

      <div className="brand-container relative z-[2] py-16 md:py-[clamp(64px,9.5vw,180px)]">
        <div className="w-full md:max-w-[min(907px,47.24vw)]">
          <h1
            id={coverData.headingId}
            className="m-0 min-h-[clamp(80px,8.958vw,172px)] w-full font-brand text-[clamp(36px,4.6875vw,90px)] font-semibold leading-[clamp(38px,4.479vw,86px)] tracking-normal text-white md:max-w-[min(907px,47.24vw)]"
          >
            {coverData.titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h1>

          <p className="mt-[clamp(14px,1.04vw,20px)] mb-0 w-full font-brand text-[clamp(14px,1.1458vw,22px)] font-normal leading-[1.38] text-white/85 md:max-w-[min(744px,38.75vw)]">
            {coverData.subtitle}
          </p>

          <div className="mt-[clamp(20px,1.458vw,28px)] flex flex-wrap items-center gap-[clamp(10px,0.729vw,14px)]">
            {coverData.ctaButtons.map((button) => (
              <a
                key={button.id}
                href={button.href}
                className={
                  button.variant === 'primary'
                    ? 'inline-flex h-[42px] min-w-[clamp(106px,7.4vw,142px)] cursor-pointer items-center justify-center rounded-brand-md border border-brand-accent bg-brand-accent px-5 font-brand text-[15px] font-medium leading-none text-white no-underline transition-colors duration-200 hover:border-brand-accent-hover hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent md:h-[clamp(38px,2.5vw,48px)] md:px-[clamp(18px,1.35vw,26px)] md:text-[clamp(13px,0.9375vw,18px)]'
                    : 'inline-flex h-[42px] min-w-[clamp(106px,7.4vw,142px)] cursor-pointer items-center justify-center rounded-brand-md border border-white/85 bg-transparent px-5 font-brand text-[15px] font-medium leading-none text-white no-underline transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-accent md:h-[clamp(38px,2.5vw,48px)] md:px-[clamp(18px,1.35vw,26px)] md:text-[clamp(13px,0.9375vw,18px)]'
                }
              >
                {button.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
