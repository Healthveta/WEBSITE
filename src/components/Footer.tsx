import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { NAV_ITEMS, PageId, SERVICE_PILLARS, ServicePillarId } from '../data/healthvetaData';
import { HealthVetaLogo } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0A2540] text-white border-t border-[#1D63ED]/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] rounded-md"
            >
              <HealthVetaLogo inverted />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Healthcare digital agency serving doctors, clinics, and hospitals across India, USA,
              UK, UAE, Canada, Australia, and New Zealand with Website Development, Custom Software,
              Content Creation, and Personal Branding.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Book a Call
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Links to All 6 Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D6E4FF] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 4 Core Offerings Only */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D6E4FF] mb-4">
              4 Core Offerings
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', pillar.id)}
                    className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {pillar.number}. {pillar.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Desks */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D6E4FF]">
              Global Consultation Desks
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              India · USA · UK · UAE · Canada · Australia · New Zealand
            </p>
            <div className="space-y-2.5 pt-1">
              <a
                href="mailto:info@healthveta.online"
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <span>info@healthveta.online</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <span>Direct WhatsApp &amp; Timezone Desk</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} HealthVeta Healthcare Digital Agency. All rights reserved.</p>
          <p>HIPAA &amp; GDPR Aware Workflows · 100% Healthcare Focused</p>
        </div>
      </div>
    </footer>
  );
}
