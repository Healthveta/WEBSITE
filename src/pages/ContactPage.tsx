import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe2,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CustomScopeBuilder,
  ScopeModuleItem,
} from '../components/CustomScopeBuilder';
import { SEOHead } from '../components/SEOHead';
import { getPageHref, OPERATING_HOURS, PageId, SUPPORTED_COUNTRIES } from '../data/healthvetaData';

export interface AppliedScopeDraft {
  services: string[];
  brief: string;
  timeline: string;
  timestamp: number;
}

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  scopeSelectedIds: string[];
  onToggleScopeId: (id: string) => void;
  appliedScopeDraft: AppliedScopeDraft | null;
  onApplyScopeInline: (modules: ScopeModuleItem[], timelineLabel: string) => void;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  organization: string;
  country: string;
  services: string[];
  projectNotes: string;
}

const SERVICE_OPTIONS = [
  'Website Development',
  'Custom Software',
  'Content Creation',
  'Personal Branding',
];

const COUNTRY_OPTIONS = [
  'India',
  'USA',
  'UK',
  'UAE',
  'Canada',
  'Australia',
  'New Zealand',
  'Other',
];

export function ContactPage({
  onNavigate,
  scopeSelectedIds,
  onToggleScopeId,
  appliedScopeDraft,
  onApplyScopeInline,
}: ContactPageProps) {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    organization: '',
    country: 'India',
    services:
      appliedScopeDraft && appliedScopeDraft.services.length > 0
        ? appliedScopeDraft.services
        : ['Website Development'],
    projectNotes: appliedScopeDraft ? appliedScopeDraft.brief : '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<
    (InquiryFormState & { referenceId: string }) | null
  >(null);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const [prefilledNotice, setPrefilledNotice] = useState<string | null>(
    appliedScopeDraft ? `Pre-checked from Select Your Needs (${appliedScopeDraft.timeline})` : null,
  );

  useEffect(() => {
    if (!appliedScopeDraft) return;
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      services:
        appliedScopeDraft.services.length > 0
          ? appliedScopeDraft.services
          : prev.services,
      projectNotes: appliedScopeDraft.brief,
    }));
    setErrors((prev) => ({ ...prev, services: '', projectNotes: '' }));
    setPrefilledNotice(`Pre-checked from Select Your Needs (${appliedScopeDraft.timeline})`);
  }, [appliedScopeDraft]);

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

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      const updated = exists
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services: updated };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: '' }));
    }
  };

  const handleCopy = (type: 'email' | 'whatsapp', value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(type);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or clinic email address.';
    }
    if (!form.organization.trim()) {
      nextErrors.organization = 'Please enter your doctor, clinic, or hospital name.';
    }
    if (form.services.length === 0) {
      nextErrors.services = 'Select at least one HealthVeta offering.';
    }
    if (!form.projectNotes.trim() || form.projectNotes.trim().length < 10) {
      nextErrors.projectNotes = 'Please share brief project notes (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refNum = Math.floor(100000 + Math.random() * 900000);
    setSubmittedData({
      ...form,
      referenceId: `HV-${refNum}`,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      fullName: '',
      email: '',
      organization: '',
      country: 'India',
      services: ['Website Development'],
      projectNotes: '',
    });
    setErrors({});
    setPrefilledNotice(null);
  };

  return (
    <div>
      <SEOHead
        title="Contact HealthVeta | Book a Healthcare Website, Software or Branding Call"
        description="Connect with HealthVeta via inquiry form, WhatsApp, or email to scope healthcare website development, custom clinic software, video content, or doctor personal branding."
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
              Start a Focused Conversation About Your Website, Software, Content or Brand
            </h1>
            <p className="text-base sm:text-lg text-[#475569] mt-4 leading-relaxed">
              Connect directly with our healthcare digital agency across India, USA, UK, UAE,
              Canada, Australia, and New Zealand.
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
            <div className="lg:col-span-5 space-y-6">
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
                        href="mailto:info@healthveta.online"
                        className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B2545] hover:text-[#1D6FD6] transition-colors block mt-0.5"
                      >
                        info@healthveta.online
                      </a>
                      <div className="text-xs text-[#475569] mt-1">
                        Direct response within 4 business hours
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'info@healthveta.online')}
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

              {/* Global Timezone Coverage across IST / GMT / EST / GST / AEST */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-4">
                  <Clock className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Global Timezone Coverage</span>
                </div>
                <div className="divide-y divide-[#E2E8F0]">
                  {OPERATING_HOURS.map((slot) => (
                    <div
                      key={slot.region}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#0B2545]">{slot.region}</div>
                        <div className="text-[#475569]">{slot.city}</div>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="font-semibold text-[#0B2545]">{slot.hours}</div>
                        <div className="text-[#475569]">{slot.overlap}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supported Countries */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-3">
                  <Globe2 className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Supported Countries</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  {SUPPORTED_COUNTRIES.map((c) => (
                    <div key={c.name} className="border-b border-[#E2E8F0] pb-2.5 last:border-none">
                      <div className="font-semibold text-[#0B2545]">{c.name}</div>
                      <div className="text-[#475569] leading-relaxed mt-0.5">{c.cities}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Inquiry Form */}
            <div id="hv-inquiry-form" className="lg:col-span-7 scroll-mt-24">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 lg:p-10">
                {submittedData ? (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#1D6FD6]">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] tabular-nums">
                        Inquiry Confirmed · Reference {submittedData.referenceId}
                      </div>
                      <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0B2545] mt-1">
                        Your Call &amp; Project Inquiry Is Confirmed
                      </h2>
                      <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                        Thank you, {submittedData.fullName}. Our agency lead for{' '}
                        <span className="font-semibold text-[#0B2545]">
                          {submittedData.country}
                        </span>{' '}
                        will email calendar options to{' '}
                        <span className="font-semibold text-[#0B2545]">{submittedData.email}</span>{' '}
                        within 4 business hours.
                      </p>
                    </div>

                    <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <span className="text-[#475569] block">Doctor / Hospital Name</span>
                          <span className="font-semibold text-[#0B2545]">
                            {submittedData.organization}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#475569] block">Country / Region</span>
                          <span className="font-semibold text-[#0B2545]">
                            {submittedData.country}
                          </span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[#475569] block">Selected Offerings</span>
                          <span className="font-semibold text-[#1D6FD6]">
                            {submittedData.services.join(' · ')}
                          </span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-[#E2E8F0]">
                        <span className="text-[#475569] block">Project Notes</span>
                        <p className="text-[#0F172A] mt-0.5 leading-relaxed whitespace-pre-line">
                          {submittedData.projectNotes}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1557B0] rounded-lg transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                      <a
                        href={getPageHref('services')}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('services');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors cursor-pointer"
                      >
                        Review Service Deliverables
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="pb-4 border-b border-[#E2E8F0]">
                      {prefilledNotice && (
                        <div className="mb-3 px-3.5 py-2 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-semibold text-[#1D6FD6] flex items-center justify-between gap-2">
                          <span>{prefilledNotice}</span>
                          <button
                            type="button"
                            onClick={() => setPrefilledNotice(null)}
                            className="text-[#475569] hover:text-[#0B2545] cursor-pointer"
                          >
                            Dismiss
                          </button>
                        </div>
                      )}
                      <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0B2545]">
                        Book a Call &amp; Project Inquiry
                      </h2>
                      <p className="text-sm text-[#475569] mt-1">
                        Select your desired offerings and share brief notes so we prepare a tailored
                        walkthrough.
                      </p>
                    </div>

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="hv-fullname"
                          className="block text-xs font-semibold text-[#0B2545] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="hv-fullname"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, fullName: e.target.value }));
                            if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                          }}
                          placeholder="Dr. Ananya Sharma"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="hv-email"
                          className="block text-xs font-semibold text-[#0B2545] mb-1.5"
                        >
                          Work / Clinic Email *
                        </label>
                        <input
                          id="hv-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, email: e.target.value }));
                            if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                          }}
                          placeholder="director@clinic.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Doctor/Hospital Name + Country/Region */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="hv-org"
                          className="block text-xs font-semibold text-[#0B2545] mb-1.5"
                        >
                          Doctor / Hospital Name *
                        </label>
                        <input
                          id="hv-org"
                          type="text"
                          value={form.organization}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, organization: e.target.value }));
                            if (errors.organization) setErrors((p) => ({ ...p, organization: '' }));
                          }}
                          placeholder="Apex Heart & Spine Center"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
                        />
                        {errors.organization && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {errors.organization}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="hv-country"
                          className="block text-xs font-semibold text-[#0B2545] mb-1.5"
                        >
                          Country / Region *
                        </label>
                        <select
                          id="hv-country"
                          value={form.country}
                          onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
                        >
                          {COUNTRY_OPTIONS.map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Checkboxes ONLY for Website Development, Custom Software, Content Creation, Personal Branding */}
                    <div>
                      <span className="block text-xs font-semibold text-[#0B2545] mb-2">
                        Offerings Needed (Select all that apply) *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {SERVICE_OPTIONS.map((service) => {
                          const checked = form.services.includes(service);
                          return (
                            <label
                              key={service}
                              className={`flex items-center gap-2.5 p-3.5 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                                checked
                                  ? 'bg-[#EFF6FF] border-[#1D6FD6] text-[#1D6FD6]'
                                  : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]/60'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleService(service)}
                                className="w-4 h-4 accent-[#1D6FD6] rounded cursor-pointer"
                              />
                              <span>{service}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.services}</p>
                      )}
                    </div>

                    {/* Project Notes */}
                    <div>
                      <label
                        htmlFor="hv-notes"
                        className="block text-xs font-semibold text-[#0B2545] mb-1.5"
                      >
                        Project Notes *
                      </label>
                      <textarea
                        id="hv-notes"
                        rows={4}
                        value={form.projectNotes}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, projectNotes: e.target.value }));
                          if (errors.projectNotes) setErrors((p) => ({ ...p, projectNotes: '' }));
                        }}
                        placeholder="Share your specialty, website or custom software goals, medical video needs, or personal branding timeline..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
                      />
                      {errors.projectNotes && (
                        <p className="text-xs text-red-600 mt-1 font-medium">
                          {errors.projectNotes}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-2 text-xs text-[#475569]">
                        <ShieldCheck className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                        <span>NDA &amp; HIPAA/GDPR-conscious consultation</span>
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        Submit Inquiry
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
