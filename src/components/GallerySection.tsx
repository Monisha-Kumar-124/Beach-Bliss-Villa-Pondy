import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { propertyConfig, type GalleryPhoto } from '../config/propertyConfig';

type CategoryFilter = 'All' | GalleryPhoto['category'];

const FILTER_TABS: CategoryFilter[] = [
  'All',
  'Living & Spaces',
  'Bedrooms',
  'Kitchen & Dining',
  'Bath & Entrance',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return propertyConfig.gallery;
    return propertyConfig.gallery.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % filteredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const handleTabChange = (tab: CategoryFilter) => {
    setActiveCategory(tab);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="border-t border-[#E7DED0] bg-[#F2ECE2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Property Gallery</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
              Real spaces inside Beach Bliss Villas.
            </h2>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-[#56636B]">
              Every photograph shown below is sourced from public property listings for Beach Bliss
              Villas in Kottakuppam. Select any image to view it full-screen.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by room type"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab)}
                  className={`cursor-pointer border px-4 py-2 text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#0E2A3A] bg-[#0E2A3A] text-[#FAF7F2]'
                      : 'border-[#D8CFC2] bg-transparent text-[#18242B] hover:border-[#0E2A3A]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, idx) => {
            const isHeroSpan = activeCategory === 'All' && photo.featured;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative cursor-pointer overflow-hidden bg-[#E7DED0] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B66] ${
                  isHeroSpan ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
                aria-label={`View full photo: ${photo.title} (${photo.unitLabel})`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0E2A3A]/75 via-[#0E2A3A]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#E7DED0] uppercase">
                      {photo.unitLabel} · {photo.category}
                    </p>
                    <p className="mt-0.5 font-serif text-lg leading-snug text-[#FAF7F2] sm:text-xl">
                      {photo.title}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#FAF7F2]/50 bg-[#0E2A3A]/35 text-[#FAF7F2] backdrop-blur-sm transition-transform group-hover:scale-105">
                    <Expand className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[0.74rem] text-[#56636B]">
          Image origins and demonstration usage status are documented in{' '}
          <span className="font-medium text-[#18242B]">IMAGE_SOURCES.md</span>.
        </p>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B1E28]/96 text-[#FAF7F2] backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between border-b border-[#FAF7F2]/15 px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[0.64rem] font-medium tracking-[0.22em] text-[#D8CFC2] uppercase">
                {lightboxIndex + 1} / {filteredPhotos.length} · {activePhoto.unitLabel}
              </p>
              <h3 className="mt-0.5 font-serif text-xl text-[#FAF7F2] sm:text-2xl">
                {activePhoto.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#FAF7F2]/35 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#0E2A3A]"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF7F2]/35 bg-[#0E2A3A]/70 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#0E2A3A] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.6]" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF7F2]/35 bg-[#0E2A3A]/70 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#0E2A3A] sm:right-6"
            >
              <ChevronRight className="h-5 w-5 stroke-[1.6]" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="border-t border-[#FAF7F2]/15 px-5 py-4 text-center sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mx-auto max-w-2xl text-[0.84rem] text-[#E7DED0]">{activePhoto.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
