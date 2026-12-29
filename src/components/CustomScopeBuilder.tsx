import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  Megaphone,
  PhoneCall,
  UserCheck,
  Video,
} from 'lucide-react';
import { ServicePillarId } from '../data/healthvetaData';

export interface ScopeModuleItem {
  id: ServicePillarId;
  label:
    | 'Website Development'
    | 'Custom Software'
    | 'Content Creation'
    | 'Personal Branding'
    | 'Patient Acquisition Ads'
    | 'AI Voice Receptionist';
  pillar: ServicePillarId;
  pillarName:
    | 'Website Development'
    | 'Custom Software'
    | 'Content Creation'
    | 'Personal Branding'
    | 'Patient Acquisition Ads'
    | 'AI Voice Receptionist';
  weeksMin: number;
  weeksMax: number | null;
  timelineBadge: string;
  summary: string;
  keyDeliverable: string;
}

export const SCOPE_MODULES: ScopeModuleItem[] = [
  {
    id: 'website',
    label: 'Website Development',
    pillar: 'website',
    pillarName: 'Website Development',
    weeksMin: 6,
    weeksMax: 8,
    timelineBadge: 'Timeline: 6–8 Weeks',
    summary: 'Modern, fast, clean websites for doctors, clinics, and hospitals.',
    keyDeliverable: 'Responsive specialty pages, clinician directory & sub-second load speed',
  },
  {
    id: 'software',
    label: 'Custom Software',
    pillar: 'software',
    pillarName: 'Custom Software',
    weeksMin: 8,
    weeksMax: null,
    timelineBadge: 'Timeline: 8+ Weeks',
    summary:
      'Bespoke healthcare web apps, patient portals, appointment/intake tools, and internal clinic software.',
    keyDeliverable: 'Direct patient portal, digital intake triage & automated clinic workflows',
  },
  {
    id: 'content',
    label: 'Content Creation',
    pillar: 'content',
    pillarName: 'Content Creation',
    weeksMin: 3,
    weeksMax: 4,
    timelineBadge: 'First batch in 3–4 Weeks',
    summary:
      'Short-form and long-form medical videos, educational reels, clinical explainers, and visual assets.',
    keyDeliverable: 'Clinically reviewed scripts, 12–24 monthly reels & YouTube explainers',
  },
  {
    id: 'branding',
    label: 'Personal Branding',
    pillar: 'branding',
    pillarName: 'Personal Branding',
    weeksMin: 6,
    weeksMax: 8,
    timelineBadge: 'Timeline: 6–8 Weeks',
    summary:
      'Positioning individual doctors, surgeons, and hospital leaders as credible authorities in their specialty.',
    keyDeliverable: 'Physician authority hub, executive LinkedIn & speaker/media kit',
  },
  {
    id: 'ads',
    label: 'Patient Acquisition Ads',
    pillar: 'ads',
    pillarName: 'Patient Acquisition Ads',
    weeksMin: 1,
    weeksMax: 2,
    timelineBadge: 'First campaigns: 1–2 Weeks',
    summary:
      'Meta Ads and Google Ads to generate patient enquiries, plus automated Google review workflows.',
    keyDeliverable: 'First Meta & Google Ads campaigns in 1–2 weeks + Google review automation',
  },
  {
    id: 'voice',
    label: 'AI Voice Receptionist',
    pillar: 'voice',
    pillarName: 'AI Voice Receptionist',
    weeksMin: 2,
    weeksMax: 4,
    timelineBadge: 'Timeline: 2–4 Weeks',
    summary:
      'Answers clinic calls in English, Hindi & Marathi, manages bookings, sends WhatsApp/SMS, and transfers to staff with strict safety rules.',
    keyDeliverable:
      'Booking, FAQ, WhatsApp/SMS confirmations, staff transfer & no-advice emergency guardrails',
  },
];

interface CustomScopeBuilderProps {
  selectedIds: string[];
  onToggleId: (id: string) => void;
  onApplyToContact: (selectedModules: ScopeModuleItem[], timelineLabel: string) => void;
  mode: 'services' | 'contact';
}

export function CustomScopeBuilder({
  selectedIds,
  onToggleId,
  onApplyToContact,
  mode,
}: CustomScopeBuilderProps) {
  const selectedModules = SCOPE_MODULES.filter((m) => selectedIds.includes(m.id));

  const getCombinedTimelineLabel = (): string => {
    if (selectedModules.length === 0) return 'Select 1+ offerings to preview';
    if (selectedModules.some((m) => m.weeksMax === null)) return '8+ Weeks';

    const longestModule = selectedModules.reduce((longest, current) => {
      const longestMax = longest.weeksMax ?? Number.POSITIVE_INFINITY;
      const currentMax = current.weeksMax ?? Number.POSITIVE_INFINITY;
      if (currentMax !== longestMax) {
        return currentMax > longestMax ? current : longest;
      }
      return current.weeksMin > longest.weeksMin ? current : longest;
    });

    if (longestModule.id === 'content') {
      return 'First batch in 3–4 Weeks';
    }
    if (longestModule.id === 'ads') {
      return '1–2 Weeks';
    }
    return `${longestModule.weeksMin}–${longestModule.weeksMax} Weeks`;
  };

  const timelineLabel = getCombinedTimelineLabel();

  const getPillarIcon = (pillar: ServicePillarId) => {
    if (pillar === 'website') return Globe;
    if (pillar === 'software') return Code2;
    if (pillar === 'content') return Video;
    if (pillar === 'branding') return UserCheck;
    if (pillar === 'ads') return Megaphone;
    return PhoneCall;
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D6FD6] mb-1.5">
            <Layers className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            <span>Interactive Planner</span>
          </div>
          <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-[#0B2545]">
            Select Your Needs
          </h2>
          <p className="text-sm text-[#475569] mt-1.5 max-w-2xl">
            Toggle any combination of Website Development, Custom Software, Content Creation,
            Personal Branding, Patient Acquisition Ads, and AI Voice Receptionist to view a summary
            and pre-check those exact options in our Contact Us form.
          </p>
        </div>

        <div className="text-xs font-semibold text-[#475569] tabular-nums shrink-0">
          {selectedModules.length} of {SCOPE_MODULES.length} offerings selected
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-6 items-start">
        {/* Left: 6 Toggleable Offering Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SCOPE_MODULES.map((mod) => {
            const active = selectedIds.includes(mod.id);
            const Icon = getPillarIcon(mod.pillar);
            return (
              <button
                key={mod.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleId(mod.id)}
                className={`text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD6] ${
                  active
                    ? 'bg-[#EFF6FF] border-[#1D6FD6] shadow-xs'
                    : 'bg-white border-[#E2E8F0] hover:border-[#1557B0]/60 hover:bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className={`w-9 h-9 rounded-lg bg-white border flex items-center justify-center text-[#3B82F6] ${
                        active ? 'border-[#DBEAFE]' : 'border-[#E2E8F0]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </div>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                        active
                          ? 'bg-[#1D6FD6] border-[#1D6FD6] text-white'
                          : 'bg-white border-[#E2E8F0] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0F172A] leading-snug">
                    {mod.label}
                  </div>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{mod.summary}</p>
                </div>

                <div
                  className={`mt-4 pt-2.5 border-t text-[11px] font-semibold text-[#1D6FD6] tabular-nums ${
                    active ? 'border-[#DBEAFE]' : 'border-[#E2E8F0]'
                  }`}
                >
                  {mod.timelineBadge}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Summary of Selected Items + Pre-Check CTA */}
        <div className="lg:col-span-5 bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#DBEAFE]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D6FD6]">
                Selected Needs Summary
              </div>
              <div className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0B2545] mt-0.5 tabular-nums">
                {timelineLabel}
              </div>
            </div>
            <CalendarClock className="w-5 h-5 text-[#3B82F6] shrink-0 mt-1" aria-hidden="true" />
          </div>

          {selectedModules.length === 0 ? (
            <div className="bg-white border border-[#DBEAFE] rounded-xl p-5 text-xs text-[#475569] leading-relaxed">
              Toggle one or more offerings on the left to review your selected scope summary and
              pre-check them in the Contact Us inquiry form.
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {selectedModules.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#DBEAFE] rounded-xl p-3.5 flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0F172A]">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                        {item.keyDeliverable}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onApplyToContact(selectedModules, timelineLabel)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#1D6FD6] hover:bg-[#1557B0] rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D6FD6]"
                >
                  <span>
                    {mode === 'services'
                      ? 'Pre-Check in Contact Us Form'
                      : 'Pre-Check These Options Below'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
