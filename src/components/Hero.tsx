import { ArrowRight, MapPin, Star } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-[#0E2A3A]"
    >
      {/* Background genuine villa photograph */}
      <img
        src={propertyConfig.heroImage.src}
        alt={propertyConfig.heroImage.alt}
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />

      {/* Refined readability scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B202C]/92 via-[#0E2A3A]/52 to-[#0E2A3A]/45"
        aria-hidden="true"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-8 sm:px-8 sm:pt-36 sm:pb-14 lg:px-12 lg:pb-16">
        <div className="max-w-3xl">
          <p className="mb-3 flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.22em] text-[#E7DED0] uppercase sm:mb-4 sm:text-xs sm:tracking-[0.26em]">
            <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.6]" aria-hidden="true" />
            <span>{propertyConfig.business.heroEyebrow}</span>
          </p>

          <p className="font-serif text-[0.9rem] tracking-[0.3em] text-[#FAF7F2]/90 uppercase sm:text-[1.05rem] sm:tracking-[0.32em]">
            {propertyConfig.business.name}
          </p>

          <h1 className="mt-2.5 font-serif text-[2.35rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#FAF7F2] sm:mt-3 sm:text-[3.75rem] lg:text-[4.6rem]">
            {propertyConfig.business.heroHeadline}
          </h1>

          <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed font-light text-[#FAF7F2]/88 sm:mt-5 sm:text-[1.05rem]">
            {propertyConfig.business.heroDescription}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#accommodation"
              className="inline-flex items-center justify-center gap-2.5 bg-[#FAF7F2] px-7 py-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[#0E2A3A] uppercase transition-colors hover:bg-[#E7DED0] sm:py-3.5 sm:text-[0.74rem]"
            >
              <span>Explore the Villa</span>
              <ArrowRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            </a>
            <a
              href="#availability"
              className="inline-flex items-center justify-center border border-[#FAF7F2]/75 px-7 py-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase backdrop-blur-[2px] transition-colors hover:bg-[#FAF7F2]/12 sm:py-3.5 sm:text-[0.74rem]"
            >
              Check Availability
            </a>
          </div>
        </div>

        {/* Bottom Verified Property Strip */}
        <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#FAF7F2]/20 pt-5 sm:mt-16 sm:grid-cols-4 sm:gap-x-6 sm:pt-6">
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#D8CFC2] uppercase sm:text-[0.65rem]">
              Guest Rating
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-serif text-lg text-[#FAF7F2] sm:text-2xl">
              <Star className="h-3.5 w-3.5 fill-[#D8CFC2] text-[#D8CFC2] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{propertyConfig.ratings.googleRating} / 5</span>
              <span className="font-sans text-[0.68rem] font-normal text-[#FAF7F2]/70">
                ({propertyConfig.ratings.googleReviewCount})
              </span>
            </p>
          </div>
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#D8CFC2] uppercase sm:text-[0.65rem]">
              Configuration
            </p>
            <p className="mt-1 font-serif text-lg text-[#FAF7F2] sm:text-2xl">
              Whole-Place 3BHK
            </p>
          </div>
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#D8CFC2] uppercase sm:text-[0.65rem]">
              Coastline
            </p>
            <p className="mt-1 font-serif text-lg text-[#FAF7F2] sm:text-2xl">
              3–5 Min to Beach
            </p>
          </div>
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#D8CFC2] uppercase sm:text-[0.65rem]">
              Neighbourhood
            </p>
            <p className="mt-1 font-serif text-lg text-[#FAF7F2] sm:text-2xl">
              Kottakuppam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
