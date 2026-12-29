import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { AGENCY_EMAIL, copyTextToClipboard } from '../data/healthvetaData';

export interface AppliedScopeDraft {
  services: string[];
  brief: string;
  timeline: string;
  timestamp: number;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  organization: string;
  country: string;
  phoneCode: string;
  phoneNumber: string;
  services: string[];
  projectNotes: string;
}

const SERVICE_OPTIONS = [
  'Website Development',
  'Custom Software',
  'Content Creation',
  'Personal Branding',
  'Patient Acquisition Ads',
  'AI Voice Receptionist',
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

const PHONE_CODE_OPTIONS = [
  { code: '+1', label: '+1 (US / Canada)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+91', label: '+91 (India)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+61', label: '+61 (Australia)' },
  { code: '+64', label: '+64 (New Zealand)' },
  { code: 'Other', label: 'Other' },
];

const COUNTRY_TO_PHONE_CODE: Record<string, string> = {
  India: '+91',
  USA: '+1',
  UK: '+44',
  UAE: '+971',
  Canada: '+1',
  Australia: '+61',
  'New Zealand': '+64',
};

interface ProjectInquiryFormProps {
  appliedScopeDraft?: AppliedScopeDraft | null;
  onClearAppliedScopeDraft?: () => void;
  idPrefix?: string;
  surface?: 'offwhite' | 'white';
}

export function ProjectInquiryForm({
  appliedScopeDraft = null,
  onClearAppliedScopeDraft,
  idPrefix = 'hv',
  surface = 'offwhite',
}: ProjectInquiryFormProps) {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    organization: '',
    country: '',
    phoneCode: '',
    phoneNumber: '',
    services:
      appliedScopeDraft && appliedScopeDraft.services.length > 0
        ? appliedScopeDraft.services
        : [],
    projectNotes: appliedScopeDraft ? appliedScopeDraft.brief : '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedInquiry, setPreparedInquiry] = useState<
    (InquiryFormState & {
      mailtoUrl: string;
      whatsappUrl: string;
      plainText: string;
    }) | null
  >(null);
  const [copiedField, setCopiedField] = useState<'inquiry' | null>(null);
  const [phoneCodeManuallyEdited, setPhoneCodeManuallyEdited] = useState(false);
  const [prefilledNotice, setPrefilledNotice] = useState<string | null>(
    appliedScopeDraft ? `Pre-checked from Select Your Needs (${appliedScopeDraft.timeline})` : null,
  );
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!appliedScopeDraft) return;
    setPreparedInquiry(null);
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

  const handleCopyInquiry = async (value: string) => {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedField('inquiry');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2200);
  };

  const validate = (): Record<string, string> => {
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
    if (!form.country) {
      nextErrors.country = 'Please select your country.';
    }
    if (form.services.length === 0) {
      nextErrors.services = 'Select at least one HealthVeta offering.';
    }
    if (!form.projectNotes.trim() || form.projectNotes.trim().length < 10) {
      nextErrors.projectNotes = 'Please share brief project notes (at least 10 characters).';
    }
    setErrors(nextErrors);
    return nextErrors;
  };

  const focusFirstErrorField = (nextErrors: Record<string, string>) => {
    const orderedKeys: Array<{ key: string; elementId: string }> = [
      { key: 'fullName', elementId: `${idPrefix}-fullname` },
      { key: 'email', elementId: `${idPrefix}-email` },
      { key: 'organization', elementId: `${idPrefix}-org` },
      { key: 'country', elementId: `${idPrefix}-country` },
      { key: 'services', elementId: `${idPrefix}-services-group` },
      { key: 'projectNotes', elementId: `${idPrefix}-notes` },
    ];
    const first = orderedKeys.find((item) => Boolean(nextErrors[item.key]));
    if (!first) return;
    const el = document.getElementById(first.elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      focusFirstErrorField(nextErrors);
      return;
    }

    const formattedPhone = form.phoneNumber.trim()
      ? `${form.phoneCode && form.phoneCode !== 'Other' ? `${form.phoneCode} ` : ''}${form.phoneNumber.trim()}`
      : 'Not provided';

    const subject = `HealthVeta Inquiry — ${form.organization.trim()} (${form.fullName.trim()})`;
    const plainText = [
      `Name: ${form.fullName.trim()}`,
      `Work / Clinic Email: ${form.email.trim()}`,
      `Doctor / Hospital Name: ${form.organization.trim()}`,
      `Country / Region: ${form.country}`,
      `Phone / WhatsApp: ${formattedPhone}`,
      `Selected Offerings: ${form.services.join(', ')}`,
      '',
      'Project Notes:',
      form.projectNotes.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`;
    const whatsappUrl = `https://wa.me/918104468397?text=${encodeURIComponent(
      `Hello HealthVeta,\n\n${plainText}`,
    )}`;

    setPreparedInquiry({
      ...form,
      mailtoUrl,
      whatsappUrl,
      plainText,
    });

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setPreparedInquiry(null);
    setForm({
      fullName: '',
      email: '',
      organization: '',
      country: '',
      phoneCode: '',
      phoneNumber: '',
      services: [],
      projectNotes: '',
    });
    setPhoneCodeManuallyEdited(false);
    setErrors({});
    setPrefilledNotice(null);
    onClearAppliedScopeDraft?.();
  };

  const cardSurfaceClasses =
    surface === 'white'
      ? 'bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs'
      : 'bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 lg:p-10';

  return (
    <div className={cardSurfaceClasses}>
      {preparedInquiry ? (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#1D6FD6]">
            <Mail className="w-6 h-6" aria-hidden="true" />
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D6FD6]">
              Action Needed to Send · {AGENCY_EMAIL}
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0B2545] mt-1">
              Send Your Prepared Inquiry via Email or WhatsApp
            </h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              This website does not transmit form submissions from a server—nothing has been sent
              automatically yet. Your email app was prompted with a pre-filled draft to{' '}
              <span className="font-semibold text-[#0B2545]">{AGENCY_EMAIL}</span>. If your mail
              client did not open, use the buttons below to send or copy your inquiry.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={preparedInquiry.mailtoUrl}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Open Email Draft to {AGENCY_EMAIL}
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={preparedInquiry.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B2545] bg-[#EFF6FF] border border-[#DBEAFE] hover:border-[#1557B0] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#1D6FD6]" aria-hidden="true" />
              Send via WhatsApp
            </a>
            <button
              type="button"
              onClick={() => handleCopyInquiry(preparedInquiry.plainText)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#0B2545] bg-white border border-[#E2E8F0] hover:border-[#1557B0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedField === 'inquiry' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1D6FD6]" aria-hidden="true" />
                  Copied Inquiry
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                  Copy Inquiry Text
                </>
              )}
            </button>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[#475569] block">Your Name &amp; Email</span>
                <span className="font-semibold text-[#0B2545]">
                  {preparedInquiry.fullName} · {preparedInquiry.email}
                </span>
              </div>
              <div>
                <span className="text-[#475569] block">Doctor / Hospital Name</span>
                <span className="font-semibold text-[#0B2545]">
                  {preparedInquiry.organization} ({preparedInquiry.country})
                </span>
              </div>
              {preparedInquiry.phoneNumber.trim() && (
                <div className="sm:col-span-2">
                  <span className="text-[#475569] block">Phone / WhatsApp</span>
                  <span className="font-semibold text-[#0B2545]">
                    {preparedInquiry.phoneCode && preparedInquiry.phoneCode !== 'Other'
                      ? `${preparedInquiry.phoneCode} `
                      : ''}
                    {preparedInquiry.phoneNumber.trim()}
                  </span>
                </div>
              )}
              <div className="sm:col-span-2">
                <span className="text-[#475569] block">Selected Offerings</span>
                <span className="font-semibold text-[#1D6FD6]">
                  {preparedInquiry.services.join(' · ')}
                </span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E2E8F0]">
              <span className="text-[#475569] block">Project Notes</span>
              <p className="text-[#0F172A] mt-0.5 leading-relaxed whitespace-pre-line">
                {preparedInquiry.projectNotes}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPreparedInquiry(null)}
              className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1557B0] rounded-lg transition-colors cursor-pointer"
            >
              Edit Inquiry
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 text-sm font-semibold text-[#475569] bg-white border border-[#E2E8F0] hover:text-[#0B2545] rounded-lg transition-colors cursor-pointer"
            >
              Start Fresh
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
          </div>

          {/* Name + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-fullname`}
                className="block text-xs font-semibold text-[#0B2545] mb-1.5"
              >
                Name *
              </label>
              <input
                id={`${idPrefix}-fullname`}
                type="text"
                value={form.fullName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, fullName: e.target.value }));
                  if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                }}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
              />
              {errors.fullName && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-xs font-semibold text-[#0B2545] mb-1.5"
              >
                Work / Clinic Email *
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                value={form.email}
                onChange={(e) => {
                  setForm((p) => ({ ...p, email: e.target.value }));
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                placeholder="Enter your work or clinic email"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Doctor/Hospital Name + Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-org`}
                className="block text-xs font-semibold text-[#0B2545] mb-1.5"
              >
                Doctor / Hospital Name *
              </label>
              <input
                id={`${idPrefix}-org`}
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
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.organization}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-country`}
                className="block text-xs font-semibold text-[#0B2545] mb-1.5"
              >
                Country *
              </label>
              <select
                id={`${idPrefix}-country`}
                value={form.country}
                aria-invalid={Boolean(errors.country)}
                onChange={(e) => {
                  const selected = e.target.value;
                  const mappedCode = COUNTRY_TO_PHONE_CODE[selected] ?? '';
                  setForm((p) => ({
                    ...p,
                    country: selected,
                    phoneCode: !phoneCodeManuallyEdited ? mappedCode : p.phoneCode,
                  }));
                  if (errors.country) setErrors((p) => ({ ...p, country: '' }));
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
              >
                <option value="">Select your country</option>
                {COUNTRY_OPTIONS.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.country}</p>
              )}
            </div>
          </div>

          {/* Phone / WhatsApp Number with Country Code */}
          <div>
            <label
              htmlFor={`${idPrefix}-phone`}
              className="block text-xs font-semibold text-[#0B2545] mb-1.5"
            >
              Phone / WhatsApp Number (Optional)
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <select
                id={`${idPrefix}-phone-code`}
                aria-label="Country calling code"
                value={form.phoneCode}
                onChange={(e) => {
                  setPhoneCodeManuallyEdited(Boolean(e.target.value));
                  setForm((p) => ({ ...p, phoneCode: e.target.value }));
                }}
                className="w-full sm:w-48 px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15 shrink-0"
              >
                <option value="">Country code</option>
                {PHONE_CODE_OPTIONS.map((item) => (
                  <option key={item.label} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                value={form.phoneNumber}
                onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))}
                placeholder="Enter phone or WhatsApp number"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
              />
            </div>
          </div>

          {/* Offerings Needed Checkboxes (All 6 in compact 2 x 3 grid on desktop) */}
          <div id={`${idPrefix}-services-group`} tabIndex={-1} className="focus:outline-none">
            <span className="block text-xs font-semibold text-[#0B2545] mb-2">
              Offerings Needed (Select all that apply) *
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SERVICE_OPTIONS.map((service) => {
                const checked = form.services.includes(service);
                return (
                  <label
                    key={service}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#EFF6FF] border-[#1D6FD6] text-[#1D6FD6]'
                        : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service)}
                      className="w-4 h-4 accent-[#1D6FD6] rounded cursor-pointer shrink-0"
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
              htmlFor={`${idPrefix}-notes`}
              className="block text-xs font-semibold text-[#0B2545] mb-1.5"
            >
              Project Notes *
            </label>
            <textarea
              id={`${idPrefix}-notes`}
              rows={4}
              value={form.projectNotes}
              onChange={(e) => {
                setForm((p) => ({ ...p, projectNotes: e.target.value }));
                if (errors.projectNotes) setErrors((p) => ({ ...p, projectNotes: '' }));
              }}
              placeholder="Share your specialty, website or custom software goals, medical video needs, personal branding, patient acquisition ads, or AI voice receptionist goals..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#475569]/60 focus:outline-none focus:border-[#1D6FD6] focus:ring-2 focus:ring-[#1D6FD6]/15"
            />
            {errors.projectNotes && (
              <p className="text-xs text-red-600 mt-1 font-medium">{errors.projectNotes}</p>
            )}
          </div>

          {/* Submit */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>Opens an email draft to {AGENCY_EMAIL} (no server auto-send)</span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              Submit Inquiry
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
