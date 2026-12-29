import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import {
  AGENCY_EMAIL,
  getPageHref,
  NAV_ITEMS,
  PageId,
  SERVICE_PILLARS,
  ServicePillarId,
} from '../data/healthvetaData';
import { HealthVetaLogo } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B2545] text-white border-t border-[#1D6FD6]/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href={getPageHref('home')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="HealthVeta Home"
              className="inline-flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
            >
              <HealthVetaLogo inverted />
            </a>
            <p className="text-sm text-[#DBEAFE]/90 leading-relaxed max-w-sm">
              Global healthcare digital agency serving doctors, clinics, and hospitals worldwide
              with Website Development, Custom Software, Content Creation, Personal Branding,
              Patient Acquisition Ads, and AI Voice Receptionists.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getPageHref('contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545] focus-visible:ring-[#3B82F6]"
              >
                Book a Call
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links to All 6 Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DBEAFE] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={getPageHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-block text-sm text-slate-200 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 Core Offerings Only */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DBEAFE] mb-4">
              6 Core Offerings
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={getPageHref('services')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', pillar.id);
                    }}
                    className="inline-block text-sm text-slate-200 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {pillar.number}. {pillar.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#DBEAFE]">
              Consultation Desk
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              Serving doctors, clinics &amp; hospitals worldwide.
            </p>
            <div className="space-y-2.5 pt-1">
              <a
                href={`mailto:${AGENCY_EMAIL}`}
                className="flex items-center gap-2.5 text-sm text-slate-100 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span>{AGENCY_EMAIL}</span>
              </a>
              <a
                href="https://wa.me/918104468397?text=Hi%20HealthVeta%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-slate-100 hover:text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span>Direct WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} HealthVeta Healthcare Digital Agency. All rights reserved.</p>
          <p>Global Healthcare Digital Agency · 100% Healthcare Focused</p>
        </div>
      </div>
    </footer>
  );
}
