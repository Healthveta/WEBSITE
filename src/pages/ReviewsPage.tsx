import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import {
  getPageHref,
  PageId,
  ReviewRegionGroup,
  ServicePillarId,
  TESTIMONIALS,
} from '../data/healthvetaData';

interface ReviewsPageProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

const REGION_TABS: { id: 'all' | ReviewRegionGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'india', label: 'India' },
  { id: 'usa-canada', label: 'USA & Canada' },
  { id: 'uk-uae', label: 'UK & UAE' },
  { id: 'anz', label: 'Australia & NZ' },
];

const SERVICE_TABS: { id: 'all' | ServicePillarId; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'website', label: 'Website Development' },
  { id: 'software', label: 'Custom Software' },
  { id: 'content', label: 'Content Creation' },
  { id: 'branding', label: 'Personal Branding' },
];

export function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  const [regionFilter, setRegionFilter] = useState<'all' | ReviewRegionGroup>('all');
  const [serviceFilter, setServiceFilter] = useState<'all' | ServicePillarId>('all');

  const filtered = TESTIMONIALS.filter((item) => {
    const matchesRegion = regionFilter === 'all' || item.regionGroup === regionFilter;
    const matchesService = serviceFilter === 'all' || item.pillar === serviceFilter;
    return matchesRegion && matchesService;
  });

  const pillarLabel: Record<ServicePillarId, string> = {
    website: 'Website Development',
    software: 'Custom Software',
    content: 'Content Creation',
    branding: 'Personal Branding',
  };

  return (
    <div>
      <SEOHead
        title="Doctor & Hospital Reviews (4.9/5) | HealthVeta Client Outcomes"
        description="Read verified reviews from surgeons, specialists, clinic founders, and hospital directors across India, USA, UK, UAE, and ANZ partnering with HealthVeta."
        path="/#reviews"
      />
      {/* 1. SUMMARY RATING BANNER & HEADER — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Clinician &amp; Hospital Partner Reviews
              </div>
              <h1 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2540] balance-text">
                Verified Outcomes From Doctors &amp; Medical Directors Worldwide
              </h1>
              <p className="text-base sm:text-lg text-[#0A2540]/75 mt-4 leading-relaxed">
                Inspect client feedback filtered by region or offering across India, USA, UK, UAE,
                Canada, Australia, and New Zealand.
              </p>
            </div>

            {/* Summary Rating Card: 4.9/5 Average Client Satisfaction */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#D6E4FF] rounded-2xl p-6 shadow-xs">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D6E4FF]">
                  <div>
                    <div className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl font-bold text-[#0A2540] tabular-nums">
                      4.9<span className="text-lg text-[#0A2540]/55"> / 5</span>
                    </div>
                    <div className="text-xs font-semibold text-[#1D63ED] mt-0.5">
                      Client Rating Across All Regions
                    </div>
                  </div>
                  <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5 fill-[#1D63ED] text-[#1D63ED]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] tabular-nums">
                      96%
                    </div>
                    <div className="text-[#0A2540]/65">Partner Retention</div>
                  </div>
                  <div>
                    <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] tabular-nums">
                      7
                    </div>
                    <div className="text-[#0A2540]/65">Countries Active</div>
                  </div>
                  <div>
                    <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#1D63ED] tabular-nums">
                      100%
                    </div>
                    <div className="text-[#0A2540]/65">Healthcare Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. INTERACTIVE FILTER TABS (Region & Service) */}
          <div className="mt-10 pt-6 border-t border-[#D6E4FF] space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0A2540]/60 mr-1">
                Region:
              </span>
              {REGION_TABS.map((tab) => {
                const active = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegionFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                        : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0A2540]/60 mr-1">
                Offering:
              </span>
              {SERVICE_TABS.map((tab) => {
                const active = serviceFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setServiceFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0A2540] text-white border-[#0A2540]'
                        : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS GRID — Pure Clinical White (#FFFFFF) */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-10 text-center space-y-4">
              <p className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540]">
                No reviews match that exact region and service combination yet.
              </p>
              <p className="text-sm text-[#0A2540]/70">
                Reset filters to view all verified clinician outcomes across India, USA, UK, UAE,
                and ANZ.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setServiceFilter('all');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer"
              >
                Show All Reviews
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
                >
                  <div>
                    {/* Top Row: Monogram Avatar + Name + Specialty + Org */}
                    <div className="flex items-start gap-3.5 pb-4 border-b border-[#D6E4FF]">
                      <div
                        className="w-12 h-12 rounded-xl bg-[#0A2540] text-white font-['Plus_Jakarta_Sans'] text-sm font-bold flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] leading-snug">
                          {item.doctorName}
                        </h2>
                        <div className="text-xs font-semibold text-[#1D63ED] mt-0.5">
                          {item.specialty}
                        </div>
                      </div>
                    </div>

                    {/* Meta Strip */}
                    <div className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#1D63ED] text-[#1D63ED]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-[#0A2540]/75 font-medium">
                        <span>
                          {item.countryFlag} {item.city}, {item.country}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#1D63ED] font-semibold">
                          {pillarLabel[item.pillar]}
                        </span>
                      </div>
                    </div>

                    {/* Outcome Metric */}
                    <div className="bg-white border border-[#D6E4FF] rounded-xl px-3.5 py-2.5 mb-4 flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D63ED] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0A2540] tabular-nums">
                        {item.outcomeMetric}
                      </span>
                    </div>

                    {/* Quote */}
                    <p className="text-sm text-[#0A2540]/85 leading-relaxed mb-5">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Prior Baseline Footer */}
                  <div className="pt-3.5 border-t border-[#D6E4FF] text-xs text-[#0A2540]/60">
                    Prior Baseline: {item.beforeState}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-14 bg-[#0A2540] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-white">
                Ready to Build Your Clinic&apos;s Next Outcome Story?
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Schedule a call tailored to your specialty and target region.
              </p>
            </div>
            <a
              href={getPageHref('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book a Call
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
