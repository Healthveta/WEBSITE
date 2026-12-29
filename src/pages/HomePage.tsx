import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Layers,
  Megaphone,
  PhoneCall,
  ShieldCheck,
  UserCheck,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import {
  getPageHref,
  HERO_FOCUS_AREAS,
  PageId,
  SERVICE_PILLARS,
  ServicePillarId,
} from '../data/healthvetaData';

interface HomePageProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroFocusIdx, setHeroFocusIdx] = useState(0);

  const activeFocus = HERO_FOCUS_AREAS[heroFocusIdx] ?? HERO_FOCUS_AREAS[0];

  const pillarIcons: Record<ServicePillarId, typeof Globe> = {
    website: Globe,
    software: Code2,
    content: Video,
    branding: UserCheck,
    ads: Megaphone,
    voice: PhoneCall,
  };

  const ActiveFocusIcon = pillarIcons[activeFocus.id];

  return (
    <div>
      <SEOHead
        title="HealthVeta | Global Healthcare Websites, Software, Content, Branding, Ads & AI Voice Receptionists"
        description="HealthVeta is a global healthcare digital agency serving doctors, clinics and hospitals, combining six essential digital growth services under one roof: websites, custom software, content creation, personal branding, patient acquisition ads, and AI voice receptionists."
        path="/"
      />
      {/* 1. HERO SECTION — Pure White (#FFFFFF) */}
      <section className="bg-white pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#1D6FD6] mb-4">
                <Activity className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span>For Doctors, Clinics &amp; Hospitals Worldwide</span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.2vw,3rem)] font-bold tracking-tight leading-[1.12] text-[#0B2545] balance-text mb-5">
                Websites, Software, Content, Branding, Ads &amp; AI Voice Receptionists for Doctors,
                Clinics &amp; Hospitals Worldwide.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-8">
                HealthVeta is a global healthcare digital agency serving doctors, clinics and
                hospitals, combining six essential digital growth services under one roof.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={getPageHref('services')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 cursor-pointer shadow-xs whitespace-nowrap"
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#DBEAFE] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Contact Us
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 gap-6 max-w-sm">
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#0B2545] tabular-nums">
                    6
                  </div>
                  <div className="text-xs text-[#475569] mt-0.5">Core Agency Offerings</div>
                </div>
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl font-bold text-[#0B2545] tabular-nums">
                    100%
                  </div>
                  <div className="text-xs text-[#475569] mt-0.5">Healthcare Focused</div>
                </div>
              </div>
            </div>

            {/* Right UI Preview Panel Showcasing the 6 Focus Areas */}
            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                {/* Panel Header */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6]">
                      HealthVeta Agency Overview
                    </div>
                    <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B2545] mt-0.5">
                      6 Focused Healthcare Solutions
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#475569] tabular-nums">
                    {activeFocus.number} / 06
                  </span>
                </div>

                {/* 6 Interactive Focus Area Selector Buttons */}
                <div className="grid grid-cols-2 auto-rows-fr sm:auto-rows-auto gap-2.5 my-4">
                  {HERO_FOCUS_AREAS.map((area, idx) => {
                    const Icon = pillarIcons[area.id];
                    const active = heroFocusIdx === idx;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setHeroFocusIdx(idx)}
                        aria-pressed={active}
                        className={`h-full text-left p-2.5 sm:p-3 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5 ${
                          active
                            ? 'bg-[#1D6FD6] text-white border-[#1D6FD6] shadow-xs'
                            : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#1557B0]/60'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 sm:contents">
                          <Icon
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                              active ? 'text-white' : 'text-[#3B82F6]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`sm:hidden text-[10px] font-semibold tabular-nums ${
                              active ? 'text-[#EFF6FF]' : 'text-[#1D6FD6]'
                            }`}
                          >
                            {area.number}.
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div
                            className={`hidden sm:block text-[10px] font-semibold tabular-nums ${
                              active ? 'text-[#EFF6FF]' : 'text-[#1D6FD6]'
                            }`}
                          >
                            {area.number}.
                          </div>
                          <div className="font-['Plus_Jakarta_Sans'] text-[11px] leading-tight sm:text-xs sm:leading-normal font-bold sm:truncate">
                            {area.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Focus Area Preview Box */}
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D6FD6]">
                        {activeFocus.number}. {activeFocus.title}
                      </div>
                      <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B2545] mt-0.5">
                        {activeFocus.headline}
                      </h2>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6] shrink-0">
                      <ActiveFocusIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* 3 Concise Highlights */}
                  <ul className="space-y-2 pt-1">
                    {activeFocus.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#0F172A]">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Panel Footer Action */}
                <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="text-[#475569]">
                    Built for Doctors, Clinics &amp; Hospitals
                  </span>
                  <a
                    href={getPageHref('services')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', activeFocus.id);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#1D6FD6] hover:text-[#1557B0] cursor-pointer"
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

      {/* 2. ABOUT HEALTHVETA — Off-White (#F8FAFC) */}
      <section className="bg-[#F8FAFC] py-14 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-2">
                ABOUT HEALTHVETA
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2545] balance-text mb-4">
                One Team for Your Practice&apos;s Digital Growth
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl mb-6">
                HealthVeta is a global healthcare digital agency working with doctors, clinics and
                hospitals. We bring websites, custom software, content, personal branding, patient
                acquisition ads and AI voice reception together, so you don&apos;t have to manage
                several vendors and can stay focused on your patients.
              </p>
              <a
                href={getPageHref('about')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 cursor-pointer shadow-xs whitespace-nowrap"
              >
                More About Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
              {[
                { icon: Activity, label: 'Healthcare Focused' },
                { icon: Layers, label: 'Six Services, One Team' },
                { icon: Clock, label: 'Built Around Your Schedule' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex items-center gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B2545]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6-CARD OVERVIEW OF THE 6 STRICT OFFERINGS — Pure White (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-2">
                Focused Healthcare Scope
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] balance-text">
                Six Core Offerings Built Exclusively for Modern Healthcare
              </h2>
            </div>
            <a
              href={getPageHref('services')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D6FD6] hover:text-[#1557B0] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Full Service Specifications
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <article
                  key={pillar.id}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1557B0]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#1D6FD6] tabular-nums">
                        {pillar.number}.
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B2545] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-5">
                      {pillar.tagline}
                    </p>

                    <div className="pt-4 border-t border-[#E2E8F0] space-y-2 mb-6">
                      {pillar.whatWeBuild.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-2 text-xs text-[#0F172A]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <a
                      href={getPageHref('services')}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services', pillar.id);
                      }}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#1D6FD6] bg-[#EFF6FF] hover:bg-[#1D6FD6] hover:text-white border border-[#DBEAFE] hover:border-[#1D6FD6] rounded-lg transition-colors duration-150 cursor-pointer"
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

      {/* 4. TRUST BAR — Off-White (#F8FAFC) */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 text-sm font-medium text-[#0F172A]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>Privacy-Conscious Clinical Workflows</span>
            </div>
            <div className="flex items-center gap-3 md:justify-center">
              <Clock className="w-5 h-5 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>Built for Clinics &amp; Hospital Teams Worldwide</span>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <Activity className="w-5 h-5 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>100% Healthcare Focused Agency</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE HEALTHVETA (3-POINT PREVIEW) — Pure White (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-2">
                Why Choose HealthVeta
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] balance-text">
                Built Around Clinical Precision and Busy Doctor Schedules
              </h2>
            </div>
            <a
              href={getPageHref('why-choose-us')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('why-choose-us');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D6FD6] hover:text-[#1557B0] transition-colors cursor-pointer whitespace-nowrap"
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
                title: 'All 6 Solutions Engineered Under One Roof',
                description:
                  'Your website, custom patient software, educational video content, personal brand, patient acquisition ads, and AI voice receptionist work together seamlessly without juggling disconnected agencies.',
              },
              {
                icon: ShieldCheck,
                tag: 'Global Healthcare Standards',
                title: 'Engineered for Clinics & Hospitals Worldwide',
                description:
                  'Tailored to real appointment workflows, patient messaging, and healthcare privacy standards—with full asset ownership for practices worldwide.',
              },
            ].map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.title}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1557B0]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6] shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1D6FD6]">
                        {point.tag}
                      </span>
                    </div>

                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B2545] mb-2.5 leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALLOUT BANNER — Off-White (#F8FAFC) */}
      <section className="bg-[#F8FAFC] py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B2545] rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DBEAFE] mb-2">
                HEALTHCARE AGENCY CONSULTATION
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-white balance-text">
                Ready to Upgrade Your Medical Website, Software, Content, Brand, Ads or AI Voice Receptionist?
              </h2>
              <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
                Speak with our engineering and clinical media leads serving doctors, clinics, and
                hospitals worldwide.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href={getPageHref('contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Contact Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
