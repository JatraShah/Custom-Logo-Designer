import { aboutData } from '../../data/homeData';

export default function About() {
  return (
    <section
      id={aboutData.sectionId}
      className="brand-section-anchor relative w-full overflow-hidden bg-brand-surface"
      aria-labelledby={aboutData.headingId}
    >
      <img
        src={aboutData.backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      <div className="brand-container relative z-[1] py-14 md:py-section-y">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center md:gap-[clamp(24px,3vw,60px)]">
          <div className="w-full md:max-w-[min(1020px,53vw)]">
            <div className="brand-eyebrow text-brand-secondary">
              <span
                className="inline-block h-[2px] w-[clamp(14px,0.9375vw,18px)] shrink-0 bg-brand-accent"
                aria-hidden="true"
              />
              <span>{aboutData.eyebrow}</span>
            </div>

            <h2
              id={aboutData.headingId}
              className="brand-section-heading text-brand-heading"
            >
              {aboutData.heading.prefix}
              <span className="text-brand-accent">
                {aboutData.heading.highlight}
              </span>
              {aboutData.heading.suffix}
            </h2>

            <p className="mt-[clamp(14px,1.04vw,20px)] mb-0 font-brand text-[clamp(14px,1.0417vw,20px)] font-normal leading-[1.45] text-brand-muted md:max-w-[min(860px,45vw)]">
              {aboutData.description}
            </p>
          </div>

          <div className="shrink-0 self-center md:self-auto">
            <img
              src={aboutData.illustration.src}
              alt={aboutData.illustration.alt}
              className="block h-auto w-[clamp(200px,19.5vw,375px)] select-none object-contain"
              width={aboutData.illustration.width}
              height={aboutData.illustration.height}
            />
          </div>
        </div>

        <div className="mt-[clamp(40px,4.5vw,86px)] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {aboutData.features.map((feature, index) => {
            const borderPadding =
              index === 0
                ? 'lg:pr-[clamp(18px,1.9vw,36px)]'
                : index === aboutData.features.length - 1
                  ? 'lg:border-l lg:border-dashed lg:border-brand-divider-muted lg:pl-[clamp(18px,1.9vw,36px)]'
                  : 'lg:border-l lg:border-dashed lg:border-brand-divider-muted lg:px-[clamp(18px,1.9vw,36px)]';

            return (
              <article key={feature.id} className={`flex flex-col ${borderPadding}`}>
                <div className="flex h-[clamp(44px,3.4vw,64px)] items-center">
                  <img
                    src={feature.icon}
                    alt={feature.iconAlt}
                    className="block max-h-full w-auto object-contain"
                  />
                </div>

                <h3 className="mt-[clamp(16px,1.35vw,26px)] mb-0 font-brand text-[clamp(16px,1.08vw,21px)] font-semibold leading-[1.2] tracking-normal text-brand-heading lg:whitespace-nowrap">
                  {feature.prefix}
                  <span className="text-brand-accent">{feature.highlight}</span>
                </h3>

                <p className="mt-[clamp(10px,0.75vw,14px)] mb-0 font-brand text-[clamp(13px,0.9375vw,18px)] font-normal leading-[1.45] text-brand-subtle">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
