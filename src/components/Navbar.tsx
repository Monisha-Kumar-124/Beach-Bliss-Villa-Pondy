import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D8CFC2]/80 bg-[#FAF7F2]/95 py-3.5 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0E2A3A]/75 via-[#0E2A3A]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group flex shrink-0 flex-col leading-none whitespace-nowrap focus:outline-none"
          aria-label={`${propertyConfig.business.name} — Home`}
        >
          <span
            className={`font-serif text-[1.35rem] font-medium tracking-[0.06em] uppercase transition-colors sm:text-[1.5rem] ${
              scrolled ? 'text-[#0E2A3A]' : 'text-[#FAF7F2]'
            }`}
          >
            {propertyConfig.business.name}
          </span>
          <span
            className={`mt-1 text-[0.6rem] font-medium tracking-[0.26em] uppercase transition-colors ${
              scrolled ? 'text-[#3D6B66]' : 'text-[#FAF7F2]/80'
            }`}
          >
            Pondicherry
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-[0.72rem] font-medium tracking-[0.13em] uppercase transition-colors xl:text-[0.75rem] ${
                scrolled
                  ? 'text-[#18242B]/85 hover:text-[#0E2A3A]'
                  : 'text-[#FAF7F2]/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#availability"
            className={`shrink-0 whitespace-nowrap border px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.15em] uppercase transition-all xl:text-[0.72rem] ${
              scrolled
                ? 'border-[#0E2A3A] bg-[#0E2A3A] text-[#FAF7F2] hover:bg-[#193E52]'
                : 'border-[#FAF7F2]/80 bg-[#FAF7F2]/10 text-[#FAF7F2] backdrop-blur-sm hover:bg-[#FAF7F2] hover:text-[#0E2A3A]'
            }`}
          >
            Check Availability
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
            scrolled
              ? 'border-[#D8CFC2] text-[#0E2A3A] hover:bg-[#F2ECE2]'
              : 'border-[#FAF7F2]/50 text-[#FAF7F2] hover:bg-[#FAF7F2]/15'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0E2A3A]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between bg-[#FAF7F2] p-8 shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#D8CFC2] pb-5">
            <div>
              <p className="font-serif text-xl tracking-[0.06em] text-[#0E2A3A] uppercase">
                {propertyConfig.business.name}
              </p>
              <p className="mt-0.5 text-[0.65rem] tracking-[0.22em] text-[#3D6B66] uppercase">
                {propertyConfig.business.locationShort}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#D8CFC2] text-[#0E2A3A]"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="border-b border-[#E7DED0] py-3.5 text-sm font-medium tracking-[0.14em] text-[#18242B] uppercase transition-colors hover:text-[#3D6B66]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4 border-t border-[#D8CFC2] pt-6">
          <a
            href="#availability"
            onClick={handleNavClick}
            className="block w-full bg-[#0E2A3A] px-5 py-3.5 text-center text-[0.75rem] font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
          >
            Check Availability
          </a>
          <p className="text-center text-xs text-[#56636B]">
            <a href={`tel:${propertyConfig.contact.phoneHref}`} className="underline underline-offset-4">
              {propertyConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </header>
  );
}
