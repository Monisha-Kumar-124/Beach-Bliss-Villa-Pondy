import { CheckCircle2, Quote, Star } from 'lucide-react';
import { propertyConfig } from '../config/propertyConfig';

export function GuestExperiencesSection() {
  const { ratings } = propertyConfig;
  const hasApprovedReviews = ratings.approvedTestimonials.length > 0;

  return (
    <section className="border-t border-[#E7DED0] bg-[#0E2A3A] py-20 text-[#FAF7F2] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Verified Public Rating Summary */}
          <div className="lg:col-span-5">
            <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-[#D8CFC2] uppercase">
              Guest Experiences
            </p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-[1.12] text-[#FAF7F2] sm:text-[2.85rem]">
              Trusted by families and coastal travellers.
            </h2>

            <div className="mt-8 flex items-end gap-5 border-y border-[#FAF7F2]/20 py-6">
              <div>
                <p className="font-serif text-5xl leading-none text-[#FAF7F2] sm:text-6xl">
                  {ratings.googleRating}
                </p>
                <p className="mt-1 text-[0.68rem] tracking-[0.18em] text-[#D8CFC2] uppercase">
                  Out of 5.0
                </p>
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-1" aria-label="4.8 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= 5 ? 'fill-[#D8CFC2] text-[#D8CFC2]' : 'text-[#FAF7F2]/30'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#FAF7F2]">
                  {ratings.googleReviewCount} reviews on {ratings.googleProfileLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                  Airbnb host profile: {ratings.airbnbHostSummary}
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {ratings.airbnbHighlights.map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#9AC0BA]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.82rem] font-medium text-[#FAF7F2]">{item.label}</p>
                    <p className="mt-0.5 text-[0.72rem] leading-snug text-[#FAF7F2]/65">
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approved Testimonials or Honest Owner Placeholder */}
          <div className="lg:col-span-7">
            {hasApprovedReviews ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {ratings.approvedTestimonials.map((review) => (
                  <blockquote
                    key={review.id}
                    className="border border-[#FAF7F2]/20 bg-[#FAF7F2]/5 p-7"
                  >
                    <Quote className="h-5 w-5 text-[#9AC0BA]" aria-hidden="true" />
                    <p className="mt-4 font-serif text-xl leading-relaxed text-[#FAF7F2]">
                      “{review.quote}”
                    </p>
                    <footer className="mt-5 border-t border-[#FAF7F2]/15 pt-4 text-xs text-[#D8CFC2]">
                      <p className="font-semibold text-[#FAF7F2]">{review.guestName}</p>
                      <p className="mt-0.5">
                        {review.stayLabel}
                        {review.sourceLabel ? ` · ${review.sourceLabel}` : ''}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-[#D8CFC2]/45 bg-[#FAF7F2]/[0.04] p-8 sm:p-11">
                <Quote className="h-7 w-7 stroke-[1.3] text-[#9AC0BA]" aria-hidden="true" />
                <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.22em] text-[#9AC0BA] uppercase">
                  Reserved for Owner-Approved Reviews
                </p>
                <h3 className="mt-3 font-serif text-[1.8rem] leading-snug text-[#FAF7F2] sm:text-[2.1rem]">
                  Curated guest reflections will appear here once approved.
                </h3>
                <p className="mt-4 max-w-xl text-[0.88rem] leading-relaxed text-[#FAF7F2]/75">
                  To preserve complete authenticity, this demonstration intentionally avoids
                  fabricating guest quotes, names, or portraits. Verified reviews from Google
                  Business Profile and Airbnb can be added directly via{' '}
                  <code className="bg-[#FAF7F2]/10 px-1.5 py-0.5 font-mono text-[0.78rem] text-[#E7DED0]">
                    src/config/propertyConfig.ts
                  </code>{' '}
                  with the owner’s approval.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={propertyConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#FAF7F2]/45 px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.15em] text-[#FAF7F2] uppercase transition-colors hover:bg-[#FAF7F2] hover:text-[#0E2A3A]"
                  >
                    Read Public Google Reviews
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
