import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Globe,
  Globe2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import {
  CORE_VALUES,
  EXECUTION_FRAMEWORK,
  getPageHref,
  PageId,
  ServicePillarId,
  SUPPORTED_COUNTRIES,
} from '../data/healthvetaData';

interface AboutPageProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [mobileStepDropdownOpen, setMobileStepDropdownOpen] = useState(false);
  const currentStep = EXECUTION_FRAMEWORK[activeStepIdx];

  const valueIcons = [ShieldCheck, Code2, Clock, Globe2];

  return (
    <div>
      <SEOHead
        title="About HealthVeta | Healthcare Digital Agency for Doctors & Hospitals"
        description="Discover how HealthVeta unites website development, custom healthcare software, medical content creation, and doctor personal branding across India, USA, UK, UAE, Canada, Australia, and New Zealand."
        path="/#about"
      />
      {/* 1. MISSION & STORY SECTION — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] pt-12 pb-14 lg:pt-16 lg:pb-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                About HealthVeta · Mission &amp; Story
              </div>
              <h1 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2540] balance-text">
                Bridging Clinical Excellence &amp; Modern Digital Infrastructure
              </h1>
              <p className="text-base sm:text-lg text-[#0A2540]/80 mt-5 leading-relaxed">
                HealthVeta was founded on a straightforward observation: some of the most capable
                surgeons, specialists, clinics, and hospitals were overlooked online simply because
                their websites felt outdated, their appointment software was fragmented, and their
                clinical expertise had no clear educational voice.
              </p>
              <p className="text-sm sm:text-base text-[#0A2540]/75 mt-4 leading-relaxed">
                Instead of splitting doctors across disconnected vendors, we built one focused
                healthcare digital agency uniting Website Development, Custom Software, Content
                Creation, and Personal Branding.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={getPageHref('services')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Explore Our 4 Offerings
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={getPageHref('contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0A2540] bg-white border border-[#D6E4FF] hover:border-[#1D63ED] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book a Call
                </a>
              </div>
            </div>

            {/* Right Architectural Summary Card */}
            <div className="lg:col-span-5 flex items-stretch">
              <div className="w-full bg-white border border-[#D6E4FF] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-1">
                    Our 4-Offering Agency Model
                  </div>
                  <h2 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0A2540]">
                    So Great Doctors Are Never Overlooked Online
                  </h2>
                </div>

                <div className="my-5 space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF] flex items-start gap-3">
                    <Globe className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-[#0A2540]">01. Website Development</div>
                      <div className="text-xs text-[#0A2540]/70">
                        Modern, fast, clean medical websites
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF] flex items-start gap-3">
                    <Code2 className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-[#0A2540]">02. Custom Software</div>
                      <div className="text-xs text-[#0A2540]/70">
                        Patient portals, appointment/intake tools &amp; clinic apps
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF] flex items-start gap-3">
                    <Video className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-[#0A2540]">03. Content Creation</div>
                      <div className="text-xs text-[#0A2540]/70">
                        Short &amp; long-form medical videos, reels &amp; visual assets
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF] flex items-start gap-3">
                    <UserCheck
                      className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-bold text-[#0A2540]">04. Personal Branding</div>
                      <div className="text-xs text-[#0A2540]/70">
                        Specialty authority for doctors &amp; hospital leaders
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#D6E4FF] flex items-center justify-between text-xs text-[#0A2540]/70">
                  <span>Zero Aggregator Lock-In</span>
                  <span className="font-semibold text-[#1D63ED]">100% Clinic Owned</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLEAN STATS STRIP — Pure Clinical White (#FFFFFF) */}
      <section className="bg-white border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="p-5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF]">
              <div className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#1D63ED] tabular-nums">
                7+
              </div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mt-1">
                India &amp; Global Markets
              </div>
              <div className="text-xs text-[#0A2540]/70 mt-1">
                India, USA, UK, UAE, Canada, Australia &amp; NZ
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF]">
              <div className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#1D63ED] tabular-nums">
                4
              </div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mt-1">
                4 Dedicated Offerings
              </div>
              <div className="text-xs text-[#0A2540]/70 mt-1">
                Websites, Custom Software, Content &amp; Personal Branding
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF]">
              <div className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#1D63ED] tabular-nums">
                100%
              </div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mt-1">
                Doctor &amp; Hospital Focused
              </div>
              <div className="text-xs text-[#0A2540]/70 mt-1">
                Built solely for physicians, clinics &amp; hospital teams
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F8FF] border border-[#D6E4FF]">
              <div className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#1D63ED] tabular-nums">
                1 Pod
              </div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mt-1">
                End-to-End Execution
              </div>
              <div className="text-xs text-[#0A2540]/70 mt-1">
                Discovery, wireframing, engineering, production &amp; launch
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4-STEP WORKFLOW — Interactive Step Cards (#F4F8FF) */}
      <section className="bg-[#F4F8FF] py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              4-Step Agency Workflow
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] balance-text">
              From Discovery &amp; Positioning to Full Launch
            </h2>
            <p className="text-sm sm:text-base text-[#0A2540]/75 mt-3">
              Select any workflow stage below to inspect deliverables and doctor time commitment.
            </p>
          </div>

          {/* Mobile & Tablet Dropdown Selector (< lg) */}
          <div className="lg:hidden mb-5 relative">
            <button
              type="button"
              onClick={() => setMobileStepDropdownOpen((open) => !open)}
              aria-expanded={mobileStepDropdownOpen}
              aria-haspopup="listbox"
              className="w-full text-left px-4 py-3.5 rounded-xl bg-[#0A2540] text-white border border-[#0A2540] flex items-center justify-between gap-3 cursor-pointer shadow-xs"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#D6E4FF] tabular-nums">
                  <span>Step {currentStep.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStep.timeframe}</span>
                </div>
                <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-white truncate mt-0.5">
                  {currentStep.number}. {currentStep.title}
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D6E4FF] shrink-0 transition-transform duration-150 ${
                  mobileStepDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileStepDropdownOpen && (
              <div
                role="listbox"
                aria-label="Select workflow stage"
                className="mt-2 bg-white border border-[#D6E4FF] rounded-xl overflow-hidden shadow-md divide-y divide-[#D6E4FF]"
              >
                {EXECUTION_FRAMEWORK.map((step, idx) => {
                  const active = activeStepIdx === idx;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setActiveStepIdx(idx);
                        setMobileStepDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        active ? 'bg-[#F4F8FF]' : 'bg-white hover:bg-[#F4F8FF]/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#1D63ED] tabular-nums">
                          <span>{step.number}.</span>
                          <span className="text-[#0A2540]/60 font-medium">{step.timeframe}</span>
                        </div>
                        <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mt-0.5">
                          {step.title}
                        </div>
                      </div>
                      {active && (
                        <Check className="w-4 h-4 text-[#1D63ED] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop Interactive 4-Step Selector Cards (lg+) */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-4 mb-6">
            {EXECUTION_FRAMEWORK.map((step, idx) => {
              const active = activeStepIdx === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  aria-pressed={active}
                  className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-[#0A2540] text-white border-[#0A2540] shadow-sm'
                      : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-['Plus_Jakarta_Sans'] text-sm font-bold tabular-nums ${
                          active ? 'text-[#D6E4FF]' : 'text-[#1D63ED]'
                        }`}
                      >
                        {step.number}.
                      </span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          active ? 'text-slate-300' : 'text-[#0A2540]/60'
                        }`}
                      >
                        {step.timeframe}
                      </span>
                    </div>
                    <h3
                      className={`font-['Plus_Jakarta_Sans'] text-base font-bold leading-snug ${
                        active ? 'text-white' : 'text-[#0A2540]'
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t text-xs font-medium flex items-center justify-between ${
                      active
                        ? 'border-white/15 text-[#D6E4FF]'
                        : 'border-[#D6E4FF] text-[#1D63ED]'
                    }`}
                  >
                    <span>{active ? 'Viewing Stage Details' : 'Inspect Stage'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Panel */}
          <div className="bg-white border border-[#D6E4FF] rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D63ED]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Step {currentStep.number} · {currentStep.timeframe}
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0A2540]">
                  {currentStep.number}. {currentStep.title}
                </h3>
                <p className="text-sm sm:text-base text-[#0A2540]/80 leading-relaxed">
                  {currentStep.summary}
                </p>
                <div className="pt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#0A2540] bg-[#F4F8FF] border border-[#D6E4FF] rounded-lg px-3.5 py-2">
                  <Clock className="w-3.5 h-3.5 text-[#1D63ED]" aria-hidden="true" />
                  <span>Doctor Commitment: {currentStep.doctorEffort}</span>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-5 sm:p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1D63ED] mb-3.5">
                  Stage Deliverables
                </div>
                <ul className="space-y-3">
                  {currentStep.outputs.map((output) => (
                    <li key={output} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE AGENCY PRINCIPLES CARDS — Pure Clinical White (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              Core Agency Principles
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540]">
              Four Principles Guiding Every Medical Partnership
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = valueIcons[idx] ?? Sparkles;
              return (
                <article
                  key={val.title}
                  className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#1D63ED] tabular-nums">
                        {val.number}.
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#D6E4FF] flex items-center justify-center text-[#1D63ED]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540] mb-2.5">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#0A2540]/75 leading-relaxed">{val.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REGIONAL COVERAGE TABLE — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] py-14 lg:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Global Coverage
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-[#0A2540]">
                Markets &amp; Medical Hubs We Serve
              </h2>
            </div>
            <a
              href={getPageHref('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              Book a Call
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white border border-[#D6E4FF] rounded-2xl overflow-hidden">
            <div className="divide-y divide-[#D6E4FF]">
              {SUPPORTED_COUNTRIES.map((country) => (
                <div
                  key={country.name}
                  className="p-5 sm:px-7 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                >
                  <div className="sm:col-span-3 flex items-center gap-2.5 font-['Plus_Jakarta_Sans'] font-bold text-[#0A2540]">
                    <CheckCircle2 className="w-4 h-4 text-[#1D63ED] shrink-0" aria-hidden="true" />
                    <span>{country.name}</span>
                  </div>
                  <div className="sm:col-span-6 text-sm text-[#0A2540]/75">{country.cities}</div>
                  <div className="sm:col-span-3 sm:text-right text-xs font-semibold text-[#1D63ED] tabular-nums">
                    {country.zone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
