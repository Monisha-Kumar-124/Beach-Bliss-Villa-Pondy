import {
  Bath,
  Briefcase,
  Car,
  Coffee,
  DoorOpen,
  Flame,
  Info,
  PawPrint,
  Refrigerator,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
  Tv,
  Utensils,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import { propertyConfig, type AmenityGroup } from '../config/propertyConfig';

function AmenityIcon({ name }: { name: AmenityGroup['items'][number]['icon'] }) {
  const cls = 'h-4 w-4 shrink-0 stroke-[1.5] text-[#3D6B66]';
  switch (name) {
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'snowflake':
      return <Snowflake className={cls} aria-hidden="true" />;
    case 'tv':
      return <Tv className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'refrigerator':
      return <Refrigerator className={cls} aria-hidden="true" />;
    case 'waves':
      return <Waves className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'car':
      return <Car className={cls} aria-hidden="true" />;
    case 'bath':
      return <Bath className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'paw':
      return <PawPrint className={cls} aria-hidden="true" />;
    case 'door':
      return <DoorOpen className={cls} aria-hidden="true" />;
  }
}

export function AmenitiesSection() {
  return (
    <section id="amenities" className="border-t border-[#E7DED0] bg-[#FAF7F2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="eyebrow">{propertyConfig.amenities.eyebrow}</p>
          <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
            {propertyConfig.amenities.heading}
          </h2>
          <p className="mt-4 text-[0.94rem] leading-relaxed text-[#56636B]">
            {propertyConfig.amenities.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {propertyConfig.amenities.groups.map((group) => (
            <div key={group.title} className="border-t border-[#0E2A3A]/20 pt-6">
              <h3 className="font-serif text-[1.55rem] text-[#0E2A3A]">{group.title}</h3>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[#56636B]">
                {group.description}
              </p>

              <ul className="mt-6 space-y-5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D8CFC2] bg-[#F2ECE2]/60">
                      <AmenityIcon name={item.icon} />
                    </span>
                    <div>
                      <p className="text-[0.86rem] font-medium text-[#18242B]">{item.name}</p>
                      {item.detail && (
                        <p className="mt-0.5 text-[0.76rem] leading-snug text-[#56636B]">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Transparent Stay Notes */}
        <div className="mt-16 border border-[#D8CFC2] bg-[#F2ECE2]/75 p-7 sm:p-9">
          <div className="mb-5 flex items-center gap-2.5 text-[0.72rem] font-semibold tracking-[0.2em] text-[#0E2A3A] uppercase">
            <Info className="h-4 w-4 stroke-[1.6] text-[#3D6B66]" aria-hidden="true" />
            <span>Good to Know Before You Book</span>
          </div>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {propertyConfig.amenities.goodToKnow.map((note) => (
              <div key={note.title}>
                <h4 className="font-serif text-[1.2rem] text-[#0E2A3A]">{note.title}</h4>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#56636B]">
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
