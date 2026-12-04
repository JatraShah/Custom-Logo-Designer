import { pageHeroData } from '../data/siteData';

export default function PageHero({ title, headingId }) {
  return (
    <section
      className="relative flex min-h-[160px] w-full items-center justify-center overflow-hidden bg-brand-hero md:min-h-[clamp(210px,18.2vw,350px)]"
      aria-labelledby={headingId}
    >
      <img
        src={pageHeroData.backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-[42%] bg-[length:120px_120px]"
        style={{
          backgroundImage: pageHeroData.gridSvg,
          WebkitMaskImage:
            'linear-gradient(to right, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-full w-[40%] bg-[length:120px_120px]"
        style={{
          backgroundImage: pageHeroData.gridSvg,
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
          maskImage:
            'linear-gradient(to left, rgba(0, 0, 0, 0.95) 35%, transparent 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[clamp(6px,0.8vw,16px)] left-[clamp(12px,2vw,36px)] z-[1] select-none whitespace-nowrap font-brand text-[clamp(36px,5.6vw,108px)] font-semibold leading-[0.92] tracking-[-0.01em] text-transparent"
        style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.12)' }}
      >
        {pageHeroData.watermarkText}
      </div>

      <h1
        id={headingId}
        className="relative z-[2] m-0 font-brand text-[clamp(32px,3.6vw,68px)] font-normal uppercase leading-none tracking-[0.04em] text-white"
      >
        {title}
      </h1>
    </section>
  );
}
