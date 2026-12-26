import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { AccommodationSection } from './components/AccommodationSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { GuestExperiencesSection } from './components/GuestExperiencesSection';
import { AvailabilitySection } from './components/AvailabilitySection';
import { ContactFooter } from './components/ContactFooter';
import { propertyConfig } from './config/propertyConfig';

export default function App() {
  const [selectedVilla, setSelectedVilla] = useState(propertyConfig.accommodations[0].name);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#18242B]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <AccommodationSection onSelectVilla={setSelectedVilla} />
        <AmenitiesSection />
        <GallerySection />
        <LocationSection />
        <GuestExperiencesSection />
        <AvailabilitySection selectedVilla={selectedVilla} />
      </main>
      <ContactFooter />
    </div>
  );
}
