import { Check, Copy, Mail, MessageSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  CustomScopeBuilder,
  ScopeModuleItem,
} from '../components/CustomScopeBuilder';
import {
  AppliedScopeDraft,
  ProjectInquiryForm,
} from '../components/ProjectInquiryForm';
import { SEOHead } from '../components/SEOHead';
import { AGENCY_EMAIL, copyTextToClipboard, PageId } from '../data/healthvetaData';

export type { AppliedScopeDraft };

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  scopeSelectedIds: string[];
  onToggleScopeId: (id: string) => void;
  appliedScopeDraft: AppliedScopeDraft | null;
  onApplyScopeInline: (modules: ScopeModuleItem[], timelineLabel: string) => void;
  onClearAppliedScopeDraft: () => void;
}

export function ContactPage({
  scopeSelectedIds,
  onToggleScopeId,
  appliedScopeDraft,
  onApplyScopeInline,
  onClearAppliedScopeDraft,
}: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleApplyInlineAndScroll = (
    modules: ScopeModuleItem[],
    timelineLabel: string,
  ) => {
    onApplyScopeInline(modules, timelineLabel);
    const formEl = document.getElementById('hv-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (type: 'email' | 'whatsapp', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedField(type);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2200);
  };

  return (
    <div>
      <SEOHead
        title="Contact HealthVeta | Book a Global Healthcare Digital Agency Call"
        description="Connect with HealthVeta via inquiry form, WhatsApp, or email to scope healthcare website development, custom clinic software, video content, doctor personal branding, patient acquisition ads, or AI voice receptionists for your practice worldwide."
        path="/#contact"
      />
      {/* Header Band */}
      <section className="bg-[#F8FAFC] pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-2">
              Contact HealthVeta · Book a Call
            </div>
            <h1 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2545] balance-text">
              Start a Focused Conversation About Your Website, Software, Content, Brand, Ads or AI
              Voice Receptionist
            </h1>
            <p className="text-base sm:text-lg text-[#475569] mt-4 leading-relaxed">
              Connect directly with our global healthcare digital agency serving doctors, clinics,
              and hospitals worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Build Your Custom Scope Widget */}
      <section className="bg-[#F8FAFC] py-10 lg:py-12 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <CustomScopeBuilder
            selectedIds={scopeSelectedIds}
            onToggleId={onToggleScopeId}
            onApplyToContact={handleApplyInlineAndScroll}
            mode="contact"
          />
        </div>
      </section>

      {/* Split Layout: Direct Contact Options (Left) + Interactive Inquiry Form (Right) */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT COLUMN: Direct Contact Options */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              {/* WhatsApp Link */}
              <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-2">
                  <MessageSquare className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Direct WhatsApp Desk</span>
                </div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0B2545]">
                  WhatsApp Consultation Link
                </h2>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Message our agency desk directly for quick scheduling or voice notes across
                  clinical schedules.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/918104468397?text=Hello%20HealthVeta%2C%20I%20would%20like%20to%20book%20a%20call."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    Direct WhatsApp Consultation
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('whatsapp', '+918104468397')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#0B2545] bg-white border border-[#DBEAFE] hover:border-[#1557B0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'whatsapp' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D6FD6]" />
                        Copied +918104468397
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#3B82F6]" />
                        Copy Desk Number
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#3B82F6] shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                        Agency Email
                      </div>
                      <a
                        href={`mailto:${AGENCY_EMAIL}`}
                        className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B2545] hover:text-[#1D6FD6] transition-colors block mt-0.5"
                      >
                        {AGENCY_EMAIL}
                      </a>
                      <div className="text-xs text-[#475569] mt-1">
                        Direct agency inbox for project scopes &amp; inquiries
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', AGENCY_EMAIL)}
                    className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#475569] cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-[#1D6FD6]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Inquiry Form */}
            <div id="hv-inquiry-form" className="lg:col-span-7 scroll-mt-24">
              <ProjectInquiryForm
                appliedScopeDraft={appliedScopeDraft}
                onClearAppliedScopeDraft={onClearAppliedScopeDraft}
                idPrefix="hv"
                surface="offwhite"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
