import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe2,
  Layers,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import {
  getPageHref,
  PageId,
  ServicePillarId,
  STRATEGIC_ADVANTAGES,
  WHY_COMPARISON_MATRIX,
} from '../data/healthvetaData';

interface WhyChooseUsPageProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  const advantageIcons = [Clock, Layers, Globe2, Lock, ShieldCheck, Award];

  return (
    <div>
      <SEOHead
        title="Why Choose HealthVeta | Dedicated Healthcare Web, Software & Branding Agency"
        description="Compare HealthVeta against generalist agencies: 100% medical focus, custom web and software engineering under one roof, and just 2 hours/month from busy doctors."
        path="/#why-choose-us"
      />
      {/* Header — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] pt-12 pb-12 lg:pt-16 lg:pb-16 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              Why Choose HealthVeta
            </div>
            <h1 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2540] balance-text">
              Built for Clinical Credibility, Minimal Doctor Time &amp; Full Digital Ownership
            </h1>
            <p className="text-base sm:text-lg text-[#0A2540]/75 mt-4 leading-relaxed">
              See why physicians, surgeons, diagnostic chains, and hospital directors across India,
              USA, UK, UAE, Canada, Australia, and New Zealand transition from generalist agencies
              to HealthVeta.
            </p>
          </div>
        </div>
      </section>

      {/* 1. COMPARISON MATRIX TABLE — Pure Clinical White (#FFFFFF) */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              Side-by-Side Evaluation
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540]">
              Generic Marketing Agencies vs. HealthVeta
            </h2>
            <p className="text-sm sm:text-base text-[#0A2540]/75 mt-2">
              Six critical criteria that determine whether your online presence actually converts
              high-trust patient consultations.
            </p>
          </div>

          <div className="border border-[#D6E4FF] rounded-2xl overflow-hidden shadow-xs">
            {/* Table Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 bg-[#0A2540] text-white text-xs font-semibold uppercase tracking-wider">
              <div className="md:col-span-4 p-5">Evaluation Criterion</div>
              <div className="md:col-span-4 p-5 border-t md:border-t-0 md:border-l border-white/10 text-slate-300">
                Generalist Agencies
              </div>
              <div className="md:col-span-4 p-5 border-t md:border-t-0 md:border-l border-white/10 bg-[#1D63ED]">
                HealthVeta
              </div>
            </div>

            {/* 6 Criteria Rows */}
            <div className="divide-y divide-[#D6E4FF]">
              {WHY_COMPARISON_MATRIX.map((row) => (
                <div key={row.criterion} className="grid grid-cols-1 md:grid-cols-12 text-sm">
                  <div className="md:col-span-4 p-5 font-['Plus_Jakarta_Sans'] font-bold text-[#0A2540] bg-[#F4F8FF]/60 flex items-center">
                    {row.criterion}
                  </div>
                  <div className="md:col-span-4 p-5 border-t md:border-t-0 md:border-l border-[#D6E4FF] flex items-start gap-2.5 text-[#0A2540]/65 bg-white">
                    <XCircle
                      className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.generic}</span>
                  </div>
                  <div className="md:col-span-4 p-5 border-t md:border-t-0 md:border-l border-[#D6E4FF] bg-[#F4F8FF]/45 flex items-start gap-2.5 text-[#0A2540] font-medium">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.healthveta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6 STRATEGIC ADVANTAGES GRID — Soft Ice Blue (#F4F8FF) */}
      <section className="bg-[#F4F8FF] py-16 lg:py-20 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
                Strategic Advantages
              </div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] balance-text">
                Why Leading Clinicians in India &amp; Abroad Partner With Us
              </h2>
            </div>
            <a
              href={getPageHref('services')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D63ED] hover:text-[#154BB8] cursor-pointer whitespace-nowrap"
            >
              Inspect Service Deliverables
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATEGIC_ADVANTAGES.map((adv, idx) => {
              const Icon = advantageIcons[idx] ?? ShieldCheck;
              return (
                <article
                  key={adv.title}
                  className="bg-white border border-[#D6E4FF] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#1D63ED] tabular-nums">
                        {adv.number}.
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-[#F4F8FF] border border-[#D6E4FF] flex items-center justify-center text-[#1D63ED]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0A2540] mb-2.5 leading-snug">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-[#0A2540]/75 leading-relaxed">{adv.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA — Pure White (#FFFFFF) */}
      <section className="bg-white py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A2540] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-white">
                Want a Side-by-Side Audit of Your Website, Software, Content or Personal Brand?
              </h2>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl">
                We review your website performance, portal workflows, and physician authority live
                on a 30-minute call.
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
