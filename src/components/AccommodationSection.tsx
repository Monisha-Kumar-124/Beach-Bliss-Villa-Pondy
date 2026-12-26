import { ArrowRight, Bath, BedDouble, Check, ExternalLink, Users } from 'lucide-react';
import { propertyConfig, type AccommodationUnit } from '../config/propertyConfig';

interface AccommodationSectionProps {
  onSelectVilla: (unitName: string) => void;
}

export function AccommodationSection({ onSelectVilla }: AccommodationSectionProps) {
  const handleEnquire = (unit: AccommodationUnit) => {
    onSelectVilla(unit.name);
    const el = document.getElementById('availability');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="accommodation" className="border-t border-[#E7DED0] bg-[#F2ECE2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC2] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Accommodation</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
              Private whole-place residences for families & groups.
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] leading-relaxed text-[#56636B]">
            Each unit listed below reflects a verified active listing at the Kottakuppam property.
            Seasonal tariffs and exact unit availability are confirmed directly upon enquiry.
          </p>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {propertyConfig.accommodations.map((unit, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={unit.id}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                {/* Media Column */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="grid grid-cols-12 gap-3 sm:gap-4">
                    <div className="image-frame col-span-12 aspect-[4/3] sm:col-span-8 sm:aspect-[4/5]">
                      <img
                        src={unit.image}
                        alt={unit.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1 sm:gap-4">
                      {unit.secondaryImages.map((img) => (
                        <div key={img.src} className="image-frame aspect-[4/3] w-full sm:h-full sm:aspect-auto">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Details Column */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.2em] text-[#3D6B66] uppercase">
                    <span>{unit.code}</span>
                    <span className="h-1 w-1 rounded-full bg-[#3D6B66]/60" aria-hidden="true" />
                    <span>{unit.category}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-[2rem] leading-[1.15] text-[#0E2A3A] sm:text-[2.3rem]">
                    {unit.name}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[#3D6B66]">
                    {unit.subtitle}
                  </p>

                  {/* Capacity Spec Bar */}
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 border-y border-[#D8CFC2] py-4 text-[0.8rem] text-[#18242B]">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 stroke-[1.5] text-[#3D6B66]" aria-hidden="true" />
                      {unit.bedrooms} Bedrooms · {unit.bedsLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Bath className="h-4 w-4 stroke-[1.5] text-[#3D6B66]" aria-hidden="true" />
                      {unit.bathroomsLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 stroke-[1.5] text-[#3D6B66]" aria-hidden="true" />
                      {unit.maxGuestsLabel}
                    </span>
                  </div>

                  <p className="mt-5 text-[0.92rem] leading-[1.75] text-[#56636B]">
                    {unit.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {unit.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.85rem] text-[#18242B]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] text-[#3D6B66]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-[0.74rem] tracking-[0.04em] text-[#56636B]">
                    Access note: {unit.floorNote} · Rates shared on enquiry
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleEnquire(unit)}
                      className="inline-flex cursor-pointer items-center gap-2.5 bg-[#0E2A3A] px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
                    >
                      <span>Enquire for {unit.code}</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                    </button>
                    {unit.listingUrl && (
                      <a
                        href={unit.listingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[0.74rem] font-medium tracking-[0.12em] text-[#3D6B66] uppercase underline underline-offset-4 transition-colors hover:text-[#0E2A3A]"
                      >
                        <span>View Listing</span>
                        <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
