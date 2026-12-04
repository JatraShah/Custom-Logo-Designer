import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { homePortfolioData } from '../../data/homeData';

export default function Portfolio() {
  return (
    <section
      id={homePortfolioData.sectionId}
      className="brand-section-anchor w-full bg-brand-blue"
      aria-labelledby={homePortfolioData.headingId}
    >
      <div className="py-14 md:py-section-y">
        <div className="brand-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <div>
            <div className="brand-eyebrow text-white">
              <span
                className="inline-block h-[2px] w-[clamp(14px,0.9375vw,18px)] shrink-0 bg-white"
                aria-hidden="true"
              />
              <span>{homePortfolioData.eyebrow}</span>
            </div>

            <h2
              id={homePortfolioData.headingId}
              className="brand-section-heading text-white"
            >
              {homePortfolioData.heading}
            </h2>
          </div>

          <Link
            to={homePortfolioData.ctaTo}
            className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-brand-sm border border-white/85 bg-transparent px-6 font-brand text-[14px] font-normal leading-none text-white no-underline transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white md:h-[clamp(36px,2.5vw,48px)] md:px-[clamp(18px,1.5vw,28px)] md:text-[clamp(13px,0.9375vw,18px)]"
          >
            {homePortfolioData.ctaLabel}
          </Link>
        </div>

        <div className="brand-container relative mt-[clamp(28px,3vw,56px)] overflow-hidden">
          {/* Concave top arc mask matching Figma showcase silhouette */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-3 left-0 z-10 hidden h-[clamp(8px,1.1vw,20px)] w-full md:block"
          >
            <path d="M0,0 L1440,0 L1440,8 Q720,56 0,8 Z" fill="#00628e" />
          </svg>

          <Swiper
            modules={[Autoplay]}
            loop
            speed={800}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            spaceBetween={6}
            slidesPerView={5}
            breakpoints={{
              640: { slidesPerView: 5, spaceBetween: 10 },
              1024: { slidesPerView: 5, spaceBetween: 14 },
              1440: { slidesPerView: 5, spaceBetween: 16 },
            }}
            className="w-full overflow-hidden !py-3"
          >
            {homePortfolioData.carouselSlides.map((slide) => (
              <SwiperSlide key={slide.key} className="hover:z-20">
                <div className="group cursor-pointer overflow-hidden bg-brand-blue transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-brand-carousel">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="block aspect-[192/168] h-auto w-full select-none object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    width={192}
                    height={182}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Concave bottom arc mask matching Figma showcase silhouette */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-3 left-0 z-10 hidden h-[clamp(8px,1.1vw,20px)] w-full md:block"
          >
            <path d="M0,56 L1440,56 L1440,48 Q720,0 0,48 Z" fill="#00628e" />
          </svg>
        </div>
      </div>
    </section>
  );
}
