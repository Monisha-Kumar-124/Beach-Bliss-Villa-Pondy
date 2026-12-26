import { propertyConfig } from '../config/propertyConfig';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FAF7F2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5">
            <p className="eyebrow">{propertyConfig.about.eyebrow}</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
              {propertyConfig.about.heading}
            </h2>
            <div className="my-7 h-px w-14 bg-[#3D6B66]" aria-hidden="true" />
            <p className="text-[1rem] leading-[1.78] text-[#18242B]">
              {propertyConfig.about.lead}
            </p>
            <p className="mt-4 text-[0.94rem] leading-[1.78] text-[#56636B]">
              {propertyConfig.about.body}
            </p>

            {/* Verified Fact Rows */}
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#D8CFC2] pt-7">
              {propertyConfig.about.keyFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.66rem] font-semibold tracking-[0.2em] text-[#3D6B66] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-[1.22rem] leading-snug text-[#0E2A3A]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 border-l-2 border-[#3D6B66]/60 pl-4">
              <p className="text-[0.78rem] leading-relaxed text-[#56636B]">
                {propertyConfig.checkInOut.idRequirement}{' '}
                {propertyConfig.checkInOut.earlyLateNote}
              </p>
            </div>
          </div>

          {/* Right Paired Genuine Photography */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end lg:col-span-7">
            <figure className="sm:col-span-7">
              <div className="image-frame aspect-[4/5] w-full">
                <img
                  src={propertyConfig.about.images[1].src}
                  alt={propertyConfig.about.images[1].alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-[0.74rem] tracking-[0.04em] text-[#56636B]">
                {propertyConfig.about.images[1].caption}
              </figcaption>
            </figure>

            <figure className="sm:col-span-5 sm:mb-8">
              <div className="image-frame aspect-[4/3] w-full">
                <img
                  src={propertyConfig.about.images[0].src}
                  alt={propertyConfig.about.images[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-[0.74rem] tracking-[0.04em] text-[#56636B]">
                {propertyConfig.about.images[0].caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
