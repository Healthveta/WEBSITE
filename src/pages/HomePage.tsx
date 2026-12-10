import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Globe2,
  Layers,
  ShieldCheck,
  UserCheck,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import {
  getPageHref,
  HERO_FOCUS_AREAS,
  MARKET_PROFILES,
  PageId,
  SERVICE_PILLARS,
  ServicePillarId,
  TESTIMONIALS,
} from '../data/healthvetaData';

interface HomePageProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroFocusIdx, setHeroFocusIdx] = useState(0);
  const [activeMarket, setActiveMarket] = useState<'india' | 'international'>('india');

  const activeFocus = HERO_FOCUS_AREAS[heroFocusIdx];
  const market = MARKET_PROFILES[activeMarket];
  const featuredTestimonials = TESTIMONIALS.slice(0, 3);

  const pillarIcons: Record<ServicePillarId, typeof Globe> = {
    website: Globe,
    software: Code2,
    content: Video,
    branding: UserCheck,
  };

  const ActiveFocusIcon = pillarIcons[activeFocus.id];

  return (
    <div>
      <SEOHead
        title="HealthVeta | Healthcare Website Development, Custom Software & Doctor Personal Branding"
        description="HealthVeta is a specialized healthcare digital agency offering website development, custom healthcare software, content creation, and personal branding for doctors, clinics, hospitals, and diagnostic centers in India and globally."
        path="/"
      />
      {/* 1. HERO SECTION — Pure Clinical White (#FFFFFF) */}
      <section className="bg-white pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#1D63ED] mb-4">
                <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>For Doctors &amp; Hospitals in India &amp; Abroad</span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] text-[clamp(2.2rem,3.6vw,3.35rem)] font-bold tracking-tight leading-[1.1] text-[#0A2540] balance-text mb-5">
                Websites, Custom Software, Content &amp; Personal Branding for Healthcare.
              </h1>

              <p className="text-base sm:text-lg text-[#0A2540]/75 leading-relaxed max-w-xl mb-8">
                HealthVeta is a dedicated healthcare digital agency serving doctors, clinics, and
                hospitals across India, USA, UK, UAE, Canada, Australia, and New Zealand&mdash;combining
                all your essential digital growth tools under one roof.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={getPageHref('services')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors duration-150 cursor-pointer shadow-xs whitespace-nowrap"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={getPageHref('contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A2540] bg-[#F4F8FF] hover:bg-[#D6E4FF]/50 border border-[#D6E4FF] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Contact Us
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D6E4FF] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#0A2540] tabular-nums">
                    4
                  </div>
                  <div className="text-xs text-[#0A2540]/65 mt-0.5">Core Agency Offerings</div>
                </div>
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#0A2540] tabular-nums">
                    7+
                  </div>
                  <div className="text-xs text-[#0A2540]/65 mt-0.5">Countries Served</div>
                </div>
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#0A2540] tabular-nums">
                    100%
                  </div>
                  <div className="text-xs text-[#0A2540]/65 mt-0.5">Healthcare Focused</div>
                </div>
              </div>
            </div>

            {/* Right UI Preview Panel Showcasing the 4 Focus Areas */}
            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                {/* Panel Header */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D6E4FF]">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED]">
                      HealthVeta Agency Overview
                    </div>
                    <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] mt-0.5">
                      4 Focused Healthcare Solutions
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0A2540]/65 tabular-nums">
                    {activeFocus.number} / 04
                  </span>
                </div>

                {/* 4 Interactive Focus Area Selector Buttons */}
                <div className="grid grid-cols-2 gap-2.5 my-4">
                  {HERO_FOCUS_AREAS.map((area, idx) => {
                    const Icon = pillarIcons[area.id];
                    const active = heroFocusIdx === idx;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setHeroFocusIdx(idx)}
                        aria-pressed={active}
                        className={`text-left p-3 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-2.5 ${
                          active
                            ? 'bg-[#1D63ED] text-white border-[#1D63ED] shadow-xs'
                            : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]/60'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-white' : 'text-[#1D63ED]'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div
                            className={`text-[10px] font-semibold tabular-nums ${
                              active ? 'text-[#D6E4FF]' : 'text-[#1D63ED]'
                            }`}
                          >
                            {area.number}.
                          </div>
                          <div className="font-['Plus_Jakarta_Sans'] text-xs font-bold truncate">
                            {area.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Focus Area Preview Box */}
                <div className="bg-white border border-[#D6E4FF] rounded-xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D63ED]">
                        {activeFocus.number}. {activeFocus.title}
                      </div>
                      <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540] mt-0.5">
                        {activeFocus.headline}
                      </h2>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#F4F8FF] border border-[#D6E4FF] flex items-center justify-center text-[#1D63ED] shrink-0">
                      <ActiveFocusIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Two Benchmark Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-lg p-3">
                      <div className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#1D63ED] tabular-nums">
                        {activeFocus.metricValue}
                      </div>
                      <div className="text-[11px] text-[#0A2540]/70 mt-0.5">
                        {activeFocus.metricLabel}
                      </div>
                    </div>
                    <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-lg p-3">
                      <div className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0A2540] tabular-nums">
                        {activeFocus.secondaryValue}
                      </div>
                      <div className="text-[11px] text-[#0A2540]/70 mt-0.5">
                        {activeFocus.secondaryLabel}
                      </div>
                    </div>
                  </div>

                  {/* 3 Concise Highlights */}
                  <ul className="space-y-2 pt-1">
                    {activeFocus.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#0A2540]/85">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#1D63ED] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Panel Footer Action */}
                <div className="mt-4 pt-3.5 border-t border-[#D6E4FF] flex items-center justify-between text-xs">
                  <span className="text-[#0A2540]/65">
                    Built for Doctors, Clinics &amp; Hospitals
                  </span>
                  <a
                    href={getPageHref('services')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', activeFocus.id);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#1D63ED] hover:text-[#154BB8] cursor-pointer"
                  >
                    Inspect {activeFocus.title}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GLOBAL TRUST BAR — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 text-sm font-medium text-[#0A2540]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1D63ED] shrink-0" aria-hidden="true" />
              <span>HIPAA &amp; GDPR Aware Workflows</span>
            </div>
            <div className="flex items-center gap-3 md:justify-center">
              <Clock className="w-5 h-5 text-[#1D63ED] shrink-0" aria-hidden="true" />
              <span>Multi-Timezone Delivery (IST · GMT · EST · GST · AEST)</span>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <Activity className="w-5 h-5 text-[#1D63ED] shrink-0" aria-hidden="true" />
              <span>100% Healthcare Focused Agency</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REGION & PRACTICE SWITCHER — Pure White (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Region &amp; Practice Switcher
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] balance-text">
                How Our Work Adapts to India &amp; International Healthcare Markets
              </h2>
            </div>

            {/* Segmented Control */}
            <div
              role="tablist"
              aria-label="Select Healthcare Market"
              className="inline-flex flex-wrap sm:flex-nowrap gap-1 p-1.5 bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl self-start lg:self-auto max-w-full"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeMarket === 'india'}
                onClick={() => setActiveMarket('india')}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  activeMarket === 'india'
                    ? 'bg-[#1D63ED] text-white shadow-xs'
                    : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                }`}
              >
                India
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMarket === 'international'}
                onClick={() => setActiveMarket('international')}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  activeMarket === 'international'
                    ? 'bg-[#1D63ED] text-white shadow-xs'
                    : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                }`}
              >
                USA, UK, UAE, Canada, Australia &amp; NZ
              </button>
            </div>
          </div>

          {/* Market Content Panel */}
          <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED]">
                    {market.subtitle}
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0A2540] mt-1">
                    {market.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0A2540]/80 leading-relaxed mt-3">
                    {market.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D6E4FF]">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED]">
                    Regional Adaptation
                  </div>
                  <p className="text-sm text-[#0A2540] font-medium mt-1.5 leading-relaxed">
                    {market.adaptation}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="grid grid-cols-1 gap-4">
                  {market.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white border border-[#D6E4FF] rounded-xl p-5 flex items-start gap-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#1D63ED] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#0A2540]/75 mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {market.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white border border-[#D6E4FF] rounded-xl p-4"
                    >
                      <div className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#1D63ED] tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-xs text-[#0A2540]/75 mt-1 leading-snug">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-CARD OVERVIEW OF THE 4 STRICT OFFERINGS — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Focused Healthcare Scope
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] balance-text">
                Four Core Offerings Built Exclusively for Modern Healthcare
              </h2>
            </div>
            <a
              href={getPageHref('services')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D63ED] hover:text-[#154BB8] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Full Service Specifications
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <article
                  key={pillar.id}
                  className="bg-white border border-[#D6E4FF] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#1D63ED] tabular-nums">
                        {pillar.number}.
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-[#F4F8FF] border border-[#D6E4FF] flex items-center justify-center text-[#1D63ED]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#0A2540]/75 leading-relaxed mb-5">
                      {pillar.tagline}
                    </p>

                    <div className="pt-4 border-t border-[#D6E4FF] space-y-2 mb-6">
                      {pillar.whatWeBuild.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-2 text-xs text-[#0A2540]/85"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#1D63ED] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D6E4FF]">
                    <a
                      href={getPageHref('services')}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services', pillar.id);
                      }}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#1D63ED] bg-[#F4F8FF] hover:bg-[#1D63ED] hover:text-white border border-[#D6E4FF] rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      <span>Explore {pillar.shortTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE HEALTHVETA (3-POINT PREVIEW) — Pure White (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Why Choose HealthVeta
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] balance-text">
                Built Around Clinical Precision and Busy Doctor Schedules
              </h2>
            </div>
            <a
              href={getPageHref('why-choose-us')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('why-choose-us');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D63ED] hover:text-[#154BB8] transition-colors cursor-pointer whitespace-nowrap"
            >
              See Why Doctors Choose Us
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                tag: 'Minimal Time Commitment',
                title: 'Only 2 Hours/Month Required From Doctors',
                description:
                  'We handle patient-question research, medically reviewed scripting, video editing, and software sprints—so you stay focused on clinical practice.',
              },
              {
                icon: Layers,
                tag: 'One Unified Team',
                title: 'All 4 Solutions Engineered Under One Roof',
                description:
                  'Your website, custom patient software, educational video content, and personal brand work together seamlessly without juggling disconnected agencies.',
              },
              {
                icon: ShieldCheck,
                tag: 'India & Global Readiness',
                title: 'Dignified Standards Across 7+ Countries',
                description:
                  'Tailored to healthcare expectations in India, USA, UK, UAE, Canada, Australia, and New Zealand—with clean UX and full asset ownership.',
              },
            ].map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.title}
                  className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-white border border-[#D6E4FF] flex items-center justify-center text-[#1D63ED] shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1D63ED]">
                        {point.tag}
                      </span>
                    </div>

                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540] mb-2.5 leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-sm text-[#0A2540]/75 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FEATURED REVIEW STRIP — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Featured Clinician Reviews
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540]">
                Trusted by Surgeons, Specialists &amp; Hospital Directors
              </h2>
            </div>
            <a
              href={getPageHref('reviews')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('reviews');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D63ED] hover:text-[#154BB8] cursor-pointer whitespace-nowrap"
            >
              Read All Clinician Reviews
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredTestimonials.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#D6E4FF] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1D63ED] tabular-nums mb-3">
                    <span>{item.outcomeMetric}</span>
                    <span className="text-[#0A2540]/70 font-medium">
                      {item.countryFlag} {item.country}
                    </span>
                  </div>
                  <p className="text-sm text-[#0A2540]/85 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D6E4FF]">
                  <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540]">
                    {item.doctorName}
                  </div>
                  <div className="text-xs text-[#0A2540]/70 mt-0.5">
                    {item.specialty}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CALLOUT BANNER — Pure White (#FFFFFF) */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A2540] rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#D6E4FF] mb-2">
                Global Healthcare Agency Consultation
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-white balance-text">
                Ready to Upgrade Your Medical Website, Custom Software, Content or Personal Brand?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Speak with our engineering and clinical media leads across India, USA, UK, UAE,
                Canada, Australia, and New Zealand.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href={getPageHref('contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Book a Call
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
