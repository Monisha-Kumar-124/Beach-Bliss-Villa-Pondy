import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';

export function ContactFooter() {
  const quickWhatsappHref = `https://wa.me/${propertyConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Beach Bliss Villas, I would like to enquire about availability in Kottakuppam, Pondicherry.',
  )}`;

  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-[#D8CFC2] bg-[#0B1E28] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <p className="font-serif text-[2rem] leading-none tracking-[0.06em] text-[#FAF7F2] uppercase">
              {propertyConfig.business.name}
            </p>
            <p className="mt-2 text-[0.68rem] tracking-[0.26em] text-[#9AC0BA] uppercase">
              Private & Clean · Whole Place · Pondicherry
            </p>
            <p className="mt-6 max-w-sm text-[0.88rem] leading-relaxed text-[#FAF7F2]/75">
              Spacious whole-place 3BHK villas and coastal homestays inside Baniyan Beach Compound,
              Kottakuppam — just a short walk from Serenity Beach.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={quickWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FAF7F2] px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.15em] text-[#0E2A3A] uppercase transition-colors hover:bg-[#E7DED0]"
              >
                <MessageCircle className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${propertyConfig.contact.phoneHref}`}
                className="inline-flex items-center gap-2 border border-[#FAF7F2]/40 px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.15em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#FAF7F2]/10"
              >
                <Phone className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                <span>Call Property</span>
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-[0.7rem] font-semibold tracking-[0.22em] text-[#9AC0BA] uppercase">
              Contact & Location
            </h2>
            <ul className="mt-5 space-y-4 text-[0.86rem] text-[#FAF7F2]/82">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9AC0BA]" aria-hidden="true" />
                <div>
                  <p>{propertyConfig.contact.streetShort}</p>
                  <p>{propertyConfig.contact.cityStatePin}</p>
                  <a
                    href={propertyConfig.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[0.74rem] text-[#9AC0BA] underline underline-offset-4 hover:text-[#FAF7F2]"
                  >
                    <span>Google Maps Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#9AC0BA]" aria-hidden="true" />
                <a
                  href={`tel:${propertyConfig.contact.phoneHref}`}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {propertyConfig.contact.phoneDisplay}
                </a>
              </li>
              {propertyConfig.contact.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#9AC0BA]" aria-hidden="true" />
                  <a
                    href={`mailto:${propertyConfig.contact.email}`}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {propertyConfig.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[0.7rem] font-semibold tracking-[0.22em] text-[#9AC0BA] uppercase">
              Explore
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5 text-[0.84rem] text-[#FAF7F2]/80 lg:grid-cols-1">
              <li>
                <a href="#home" className="transition-colors hover:text-[#FAF7F2]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#FAF7F2]">
                  About the Villa
                </a>
              </li>
              <li>
                <a href="#accommodation" className="transition-colors hover:text-[#FAF7F2]">
                  Accommodation
                </a>
              </li>
              <li>
                <a href="#amenities" className="transition-colors hover:text-[#FAF7F2]">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FAF7F2]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="transition-colors hover:text-[#FAF7F2]">
                  Location
                </a>
              </li>
              <li>
                <a href="#availability" className="transition-colors hover:text-[#FAF7F2]">
                  Check Availability
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Client Demonstration Disclaimer */}
        <div className="mt-14 border-t border-[#FAF7F2]/15 pt-7">
          <p className="max-w-4xl text-[0.74rem] leading-relaxed text-[#FAF7F2]/60">
            {propertyConfig.business.demonstrationNotice}
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 text-[0.72rem] text-[#FAF7F2]/50 sm:flex-row">
            <p>
              © {year} {propertyConfig.business.fullListingTitle}. Concept Showcase.
            </p>
            <p>Kottakuppam, Pondicherry · India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
