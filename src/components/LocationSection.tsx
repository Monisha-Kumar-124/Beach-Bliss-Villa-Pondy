import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { propertyConfig, type NearbyAttraction } from '../config/propertyConfig';

function MapCameraController({
  target,
}: {
  target: { lat: number; lng: number; zoom: number } | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (!map || !target) return;
    map.panTo({ lat: target.lat, lng: target.lng });
    map.setZoom(target.zoom);
  }, [map, target]);
  return null;
}

export function LocationSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

  const [authError, setAuthError] = useState<string | null>(null);
  const [selectedAttraction, setSelectedAttraction] = useState<NearbyAttraction | null>(null);
  const [showVillaInfo, setShowVillaInfo] = useState(true);
  const [cameraTarget, setCameraTarget] = useState<{
    lat: number;
    lng: number;
    zoom: number;
  } | null>(null);

  useEffect(() => {
    const win = window as unknown as {
      gm_authFailure?: () => void;
      google?: { maps?: unknown };
    };
    const previous = win.gm_authFailure;
    win.gm_authFailure = () => {
      setAuthError(
        'Interactive map authentication failed. Please verify the Maps API key restrictions or use the direct Google Maps link below.',
      );
    };

    // Guard against blocked or unreachable Google Maps script in sandboxed/offline networks
    const timer = window.setTimeout(() => {
      if (apiKey && !win.google?.maps) {
        setAuthError(
          'Interactive Google Map could not be loaded in this browser session. Open the verified pin directly in Google Maps for turn-by-turn directions.',
        );
      }
    }, 5500);

    return () => {
      window.clearTimeout(timer);
      win.gm_authFailure = previous;
    };
  }, [apiKey]);

  const handleFocusAttraction = (attraction: NearbyAttraction) => {
    setSelectedAttraction(attraction);
    setShowVillaInfo(false);
    setCameraTarget({
      lat: attraction.position.lat,
      lng: attraction.position.lng,
      zoom: 14,
    });
  };

  const handleResetToVilla = () => {
    setSelectedAttraction(null);
    setShowVillaInfo(true);
    setCameraTarget({
      lat: propertyConfig.contact.coordinates.lat,
      lng: propertyConfig.contact.coordinates.lng,
      zoom: 14,
    });
  };

  return (
    <section id="location" className="border-t border-[#E7DED0] bg-[#FAF7F2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC2] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Location & Surroundings</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#0E2A3A] sm:text-[2.85rem]">
              Between Serenity Beach, Auroville & White Town.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleResetToVilla}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#D8CFC2] bg-[#F2ECE2] px-4 py-2.5 text-[0.7rem] font-semibold tracking-[0.14em] text-[#0E2A3A] uppercase transition-colors hover:border-[#0E2A3A]"
            >
              <Compass className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
              <span>Center on Villa</span>
            </button>
            <a
              href={propertyConfig.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0E2A3A] px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
            >
              <Navigation className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Map Column */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#D8CFC2] bg-[#F2ECE2]">
              {!apiKey || authError ? (
                <div
                  role="alert"
                  className="flex h-[460px] flex-col items-center justify-center bg-[#F2ECE2] px-6 text-center"
                >
                  <MapPin className="h-9 w-9 stroke-[1.4] text-[#3D6B66]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl text-[#0E2A3A]">
                    Beach Bliss Villas, Kottakuppam
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#56636B]">
                    {authError ??
                      'Interactive map preview is not configured for this environment. Open the verified pin directly in Google Maps for turn-by-turn directions.'}
                  </p>
                  <p className="mt-2 text-xs text-[#56636B]">{propertyConfig.contact.address}</p>
                  <a
                    href={propertyConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 bg-[#0E2A3A] px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#193E52]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <APIProvider
                  apiKey={apiKey}
                  language="en"
                  region="IN"
                  onError={() =>
                    setAuthError(
                      'Interactive Google Map could not be loaded. Open the verified pin directly in Google Maps for turn-by-turn directions.',
                    )
                  }
                >
                  <div style={{ width: '100%', height: '460px' }}>
                    <Map
                      defaultCenter={propertyConfig.contact.coordinates}
                      defaultZoom={14}
                      mapId={mapId}
                      internalUsageAttributionIds={['gmp_git_agentskills_v1']}
                      gestureHandling="cooperative"
                      streetViewControl={false}
                      mapTypeControl={false}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <MapCameraController target={cameraTarget} />

                      {/* Beach Bliss Villas primary pin */}
                      <AdvancedMarker
                        position={propertyConfig.contact.coordinates}
                        title={propertyConfig.business.name}
                        onClick={() => {
                          setSelectedAttraction(null);
                          setShowVillaInfo(true);
                        }}
                      >
                        <Pin
                          background="#0E2A3A"
                          glyphColor="#FAF7F2"
                          borderColor="#FAF7F2"
                          scale={1.15}
                        />
                      </AdvancedMarker>

                      {showVillaInfo && (
                        <InfoWindow
                          position={propertyConfig.contact.coordinates}
                          onCloseClick={() => setShowVillaInfo(false)}
                        >
                          <div className="max-w-[230px] p-1 text-[#18242B]">
                            <p className="font-serif text-base font-semibold text-[#0E2A3A]">
                              {propertyConfig.business.name}
                            </p>
                            <p className="mt-1 text-xs leading-snug text-[#56636B]">
                              {propertyConfig.contact.streetShort}, Kottakuppam, Pondicherry
                            </p>
                            <a
                              href={propertyConfig.contact.googleMapsDirectionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-block text-xs font-semibold text-[#3D6B66] underline underline-offset-2"
                            >
                              Open Directions →
                            </a>
                          </div>
                        </InfoWindow>
                      )}

                      {/* Nearby verified landmarks */}
                      {propertyConfig.nearbyAttractions.map((place) => (
                        <AdvancedMarker
                          key={place.id}
                          position={place.position}
                          title={place.name}
                          onClick={() => handleFocusAttraction(place)}
                        >
                          <Pin
                            background={selectedAttraction?.id === place.id ? '#3D6B66' : '#FAF7F2'}
                            glyphColor={selectedAttraction?.id === place.id ? '#FAF7F2' : '#0E2A3A'}
                            borderColor="#3D6B66"
                            scale={0.85}
                          />
                        </AdvancedMarker>
                      ))}

                      {selectedAttraction && (
                        <InfoWindow
                          position={selectedAttraction.position}
                          onCloseClick={() => setSelectedAttraction(null)}
                        >
                          <div className="max-w-[230px] p-1 text-[#18242B]">
                            <p className="text-[10px] font-semibold tracking-wider text-[#3D6B66] uppercase">
                              {selectedAttraction.category}
                            </p>
                            <p className="mt-0.5 font-serif text-base font-semibold text-[#0E2A3A]">
                              {selectedAttraction.name}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-[#18242B]">
                              {selectedAttraction.distanceNote}
                            </p>
                            <a
                              href={selectedAttraction.directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-block text-xs font-semibold text-[#3D6B66] underline underline-offset-2"
                            >
                              Directions from Villa →
                            </a>
                          </div>
                        </InfoWindow>
                      )}
                    </Map>
                  </div>
                </APIProvider>
              )}
            </div>

            <div className="mt-4 flex flex-col justify-between gap-2 border-t border-[#D8CFC2] pt-4 text-[0.78rem] text-[#56636B] sm:flex-row sm:items-center">
              <p>{propertyConfig.contact.address}</p>
              <a
                href={propertyConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-[#3D6B66] underline underline-offset-4 hover:text-[#0E2A3A]"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Nearby Attractions List */}
          <div className="lg:col-span-5">
            <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#3D6B66] uppercase">
              Explore Nearby
            </p>
            <p className="mt-1 text-[0.8rem] text-[#56636B]">
              Select a destination to highlight it on the map. Distances reflect verified listing and
              regional guide figures.
            </p>

            <div className="mt-5 divide-y divide-[#D8CFC2] border-y border-[#D8CFC2]">
              {propertyConfig.nearbyAttractions.map((place) => {
                const isSelected = selectedAttraction?.id === place.id;
                return (
                  <div
                    key={place.id}
                    className={`group flex flex-col gap-1.5 py-3.5 transition-colors ${
                      isSelected ? 'bg-[#F2ECE2]/90 px-3 -mx-3' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleFocusAttraction(place)}
                        className="cursor-pointer text-left focus:outline-none"
                      >
                        <p className="font-serif text-[1.18rem] leading-snug text-[#0E2A3A] group-hover:text-[#3D6B66]">
                          {place.name}
                        </p>
                        <p className="mt-0.5 text-[0.72rem] font-medium text-[#3D6B66]">
                          {place.distanceNote}
                        </p>
                      </button>
                      <a
                        href={place.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get directions to ${place.name}`}
                        className="mt-1 inline-flex shrink-0 items-center gap-1 text-[0.68rem] font-semibold tracking-[0.1em] text-[#56636B] uppercase hover:text-[#0E2A3A]"
                      >
                        <span>Route</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="text-[0.78rem] leading-relaxed text-[#56636B]">
                      {place.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
