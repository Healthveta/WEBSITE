import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  FileText,
  Globe,
  Pause,
  Play,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import {
  CustomScopeBuilder,
  ScopeModuleItem,
} from '../components/CustomScopeBuilder';
import { SEOHead } from '../components/SEOHead';
import {
  getPageHref,
  PageId,
  SERVICE_PILLARS,
  ServicePillarDetail,
  ServicePillarId,
} from '../data/healthvetaData';

interface ServicesPageProps {
  selectedPillar: ServicePillarId | 'all';
  onSelectPillar: (pillar: ServicePillarId | 'all') => void;
  onNavigate: (page: PageId, pillar?: ServicePillarId) => void;
  scopeSelectedIds: string[];
  onToggleScopeId: (id: string) => void;
  onApplyScopeToContact: (modules: ScopeModuleItem[], timelineLabel: string) => void;
}

function WebsiteShowcasePreview() {
  const [activeDept, setActiveDept] = useState('Orthopedics & Spine');

  const departments = [
    { name: 'Orthopedics & Spine', docs: '6 Senior Consultants', load: '0.8s Load' },
    { name: 'Cardiology & Heart', docs: '4 Interventional MDs', load: '0.9s Load' },
    { name: 'Diagnostics & Lab', docs: 'NABL Accredited', load: '0.7s Load' },
  ];

  const current = departments.find((d) => d.name === activeDept) ?? departments[0];

  return (
    <div className="bg-white border border-[#D6E4FF] rounded-2xl overflow-hidden shadow-sm">
      {/* Browser Chrome */}
      <div className="bg-[#F4F8FF] border-b border-[#D6E4FF] px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
        </div>
        <div className="flex-1 max-w-xs bg-white border border-[#D6E4FF] rounded-md px-3 py-1 text-[11px] text-[#0A2540]/65 text-center truncate">
          www.apexmedicalcenter.org
        </div>
        <span className="text-[11px] font-semibold text-[#1D63ED] whitespace-nowrap">
          99 Lighthouse Score
        </span>
      </div>

      {/* Website Wireframe Body */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between pb-3.5 border-b border-[#D6E4FF]">
          <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540]">
            Apex Medical Center
          </span>
          <div className="flex items-center gap-3 text-[11px] text-[#0A2540]/70 font-medium">
            <span>Specialties</span>
            <span>Doctors</span>
            <span className="px-2.5 py-1 rounded-md bg-[#1D63ED] text-white font-semibold">
              Consult
            </span>
          </div>
        </div>

        <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-4">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-[#1D63ED]">
            Clean Clinical Navigation
          </div>
          <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] mt-1">
            Evidence-Based Care Across 12 Specialties
          </h3>
          <p className="text-xs text-[#0A2540]/70 mt-1">
            Instant mobile access to specialist credentials, condition guides &amp; direct locations.
          </p>
        </div>

        <div>
          <div className="text-[11px] font-semibold text-[#0A2540]/70 mb-2">
            Interactive Department Directory Preview
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {departments.map((dept) => {
              const active = dept.name === activeDept;
              return (
                <button
                  key={dept.name}
                  type="button"
                  onClick={() => setActiveDept(dept.name)}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                      : 'bg-[#F4F8FF] text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                  }`}
                >
                  <div className="text-[11px] font-bold leading-snug">{dept.name}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      active ? 'text-[#D6E4FF]' : 'text-[#0A2540]/60'
                    }`}
                  >
                    {dept.docs}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-[#D6E4FF] flex items-center justify-between text-xs">
          <span className="text-[#0A2540]/75 font-medium">Active View: {current.name}</span>
          <span className="font-semibold text-[#1D63ED] tabular-nums">{current.load}</span>
        </div>
      </div>
    </div>
  );
}

function SoftwarePortalPreview() {
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [visitMode, setVisitMode] = useState<'in-clinic' | 'video'>('in-clinic');

  return (
    <div className="bg-white border border-[#D6E4FF] rounded-2xl overflow-hidden shadow-sm">
      {/* App Bar */}
      <div className="bg-[#F4F8FF] border-b border-[#D6E4FF] px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6E4FF]" />
        </div>
        <div className="flex-1 max-w-xs bg-white border border-[#D6E4FF] rounded-md px-3 py-1 text-[11px] text-[#0A2540]/65 text-center truncate">
          portal.clinic-app.io/intake-scheduler
        </div>
        <span className="text-[11px] font-semibold text-[#1D63ED] whitespace-nowrap">
          Custom Web App
        </span>
      </div>

      {/* App Content */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6E4FF]">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D63ED]">
              Patient Portal &amp; Intake Tool
            </div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] mt-0.5">
              Appointment &amp; Pre-Visit Triage
            </h3>
            <p className="text-xs text-[#0A2540]/65 mt-0.5">
              Bespoke clinic software · Zero aggregator fees
            </p>
          </div>

          <div className="inline-flex p-0.5 bg-[#F4F8FF] border border-[#D6E4FF] rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setVisitMode('in-clinic')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md cursor-pointer transition-colors ${
                visitMode === 'in-clinic'
                  ? 'bg-[#1D63ED] text-white'
                  : 'text-[#0A2540]/70'
              }`}
            >
              In-Clinic
            </button>
            <button
              type="button"
              onClick={() => setVisitMode('video')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md cursor-pointer transition-colors ${
                visitMode === 'video'
                  ? 'bg-[#1D63ED] text-white'
                  : 'text-[#0A2540]/70'
              }`}
            >
              Teleconsult
            </button>
          </div>
        </div>

        {/* Interactive Slot Grid */}
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-[#0A2540]/75 mb-2.5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#1D63ED]" aria-hidden="true" />
              Available Slots · Tomorrow
            </span>
            <span className="tabular-nums text-[#1D63ED] font-semibold">
              Selected: {selectedSlot}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['09:30 AM', '10:30 AM', '11:45 AM', '02:15 PM', '04:00 PM', '05:30 PM'].map(
              (slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                        : 'bg-[#F4F8FF] text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* Triage Summary Bar */}
        <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3.5 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#0A2540]">
              {visitMode === 'in-clinic'
                ? 'Clinic Wing A · Digital Intake Attached'
                : 'Encrypted Teleconsult Link + Consent Form'}
            </div>
            <div className="text-[11px] text-[#0A2540]/65 mt-0.5">
              Automated reminder queued for {selectedSlot}
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-md bg-[#0A2540] text-white text-[11px] font-semibold whitespace-nowrap">
            Intake Ready
          </span>
        </div>
      </div>
    </div>
  );
}

function ReelPlayerPreview() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [topicIdx, setTopicIdx] = useState(0);

  const topics = [
    {
      title: 'ACL Tear: Surgery vs. Rehab Protocol',
      doctor: 'Dr. A. Narayanan · Orthopedic Surgeon',
      caption: '"Wait 48 hours before MRI? Here is what your knee stability test actually shows."',
      views: '312K Views',
      retention: '74% Avg. Completion',
    },
    {
      title: 'CGM & Insulin Resistance Explained',
      doctor: 'Dr. M. Sterling · Diabetologist',
      caption: '"Three lab markers to review before changing your metabolic protocol."',
      views: '485K Views',
      retention: '79% Avg. Completion',
    },
    {
      title: 'Calcium Score vs. Routine ECG',
      doctor: 'Dr. H. Gallagher · Preventive Cardiologist',
      caption: '"Why a normal resting ECG can still miss early coronary plaque."',
      views: '264K Views',
      retention: '71% Avg. Completion',
    },
  ];

  const current = topics[topicIdx];

  return (
    <div className="bg-white border border-[#D6E4FF] rounded-2xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        {/* 9:16 Vertical Medical Reel Frame */}
        <div className="w-[220px] shrink-0 bg-[#0A2540] rounded-2xl border border-[#D6E4FF] overflow-hidden text-white relative">
          <div className="px-3.5 pt-3 pb-2 flex items-center justify-between text-[10px] text-slate-300 border-b border-white/10">
            <span className="font-semibold">Clinical Reel · 9:16</span>
            <span className="tabular-nums">00:48</span>
          </div>

          <div className="p-4 h-[270px] flex flex-col justify-between bg-gradient-to-b from-[#0A2540] via-[#103459] to-[#0A2540]">
            {/* Top Doctor Strip */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#1D63ED] flex items-center justify-center text-[11px] font-bold shrink-0">
                MD
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold truncate">{current.doctor}</div>
                <div className="text-[10px] text-[#D6E4FF]">Evidence-Based Series</div>
              </div>
            </div>

            {/* Center Play Button */}
            <div className="flex flex-col items-center text-center gap-3 my-auto">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause reel preview' : 'Play reel preview'}
                className="w-12 h-12 rounded-full bg-[#1D63ED] hover:bg-[#154BB8] flex items-center justify-center transition-colors cursor-pointer shadow-md"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" aria-hidden="true" />
                ) : (
                  <Play className="w-5 h-5 text-white ml-0.5" aria-hidden="true" />
                )}
              </button>
              <div className="text-xs font-bold leading-snug px-2">{current.title}</div>
            </div>

            {/* Subtitle Caption Bar */}
            <div className="bg-black/45 border border-white/15 rounded-lg p-2.5 text-[11px] text-white leading-snug text-center">
              {current.caption}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-white/15">
            <div
              className={`h-full bg-[#1D63ED] transition-all duration-300 ${
                isPlaying ? 'w-3/4' : 'w-1/2'
              }`}
            />
          </div>
        </div>

        {/* Right Controls & Retention Telemetry */}
        <div className="flex-1 w-full space-y-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D63ED]">
              Interactive Medical Video Preview
            </div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] mt-1">
              Select Specialty Video Format
            </h3>
          </div>

          <div className="space-y-2">
            {topics.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setTopicIdx(idx)}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-colors cursor-pointer ${
                  topicIdx === idx
                    ? 'bg-[#F4F8FF] border-[#1D63ED] text-[#0A2540]'
                    : 'bg-white border-[#D6E4FF] text-[#0A2540]/75 hover:bg-[#F4F8FF]/60'
                }`}
              >
                <div className="font-semibold text-[#0A2540]">{item.title}</div>
                <div className="text-[11px] text-[#0A2540]/60 mt-0.5">{item.doctor}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3">
              <div className="text-[11px] text-[#0A2540]/65">Educational Reach</div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] tabular-nums mt-0.5">
                {current.views}
              </div>
            </div>
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3">
              <div className="text-[11px] text-[#0A2540]/65">Patient Watch Rate</div>
              <div className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#1D63ED] tabular-nums mt-0.5">
                {current.retention}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DoctorAuthorityProfilePreview() {
  const [tab, setTab] = useState<'credentials' | 'publications' | 'media'>('credentials');

  return (
    <div className="bg-white border border-[#D6E4FF] rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
      {/* Header Identity */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D6E4FF]">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#0A2540] text-white flex items-center justify-center shrink-0 border border-[#D6E4FF]">
            <Stethoscope className="w-6 h-6 text-[#D6E4FF]" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540]">
                Dr. Tariq Al-Mansoor, FRCS
              </h3>
              <ShieldCheck className="w-4 h-4 text-[#1D63ED] shrink-0" aria-label="Verified Physician" />
            </div>
            <div className="text-xs text-[#0A2540]/70 mt-0.5">
              Medical Director · Robotic &amp; Bariatric Surgery · Dubai, UAE
            </div>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-[#1D63ED] whitespace-nowrap">
          Verified Authority Hub
        </span>
      </div>

      {/* Interactive Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-[#F4F8FF] border border-[#D6E4FF] rounded-lg">
        {(
          [
            { id: 'credentials', label: 'Credentials' },
            { id: 'publications', label: 'Publications' },
            { id: 'media', label: 'Media & Speaking' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`flex-1 py-1.5 px-2.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-[#1D63ED] text-white' : 'text-[#0A2540]/70 hover:text-[#0A2540]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      {tab === 'credentials' && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3">
              <div className="text-[11px] text-[#0A2540]/65">Surgical Cases</div>
              <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] tabular-nums mt-0.5">
                3,400+
              </div>
            </div>
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3">
              <div className="text-[11px] text-[#0A2540]/65">Peer Citations</div>
              <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540] tabular-nums mt-0.5">
                28 Papers
              </div>
            </div>
            <div className="bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl p-3">
              <div className="text-[11px] text-[#0A2540]/65">Referral Growth</div>
              <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#1D63ED] tabular-nums mt-0.5">
                2.8x YoY
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'publications' && (
        <div className="space-y-2.5">
          {[
            'Long-Term Glycemic Remission Following Laparoscopic Sleeve Gastrectomy (2025)',
            'Enhanced Recovery After Metabolic Surgery: 5-Year GCC Cohort Analysis (2024)',
          ].map((paper) => (
            <div
              key={paper}
              className="flex items-start gap-2.5 p-3 bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl text-xs text-[#0A2540]"
            >
              <FileText className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-medium leading-snug">{paper}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'media' && (
        <div className="space-y-2.5">
          {[
            { outlet: 'Arab Health Surgical Symposium', detail: 'Keynote Speaker · Metabolic Safety Standards' },
            { outlet: 'Regional Medical Podcast Series', detail: 'Featured Guest · Ethical Patient Education' },
          ].map((media) => (
            <div
              key={media.outlet}
              className="flex items-start gap-2.5 p-3 bg-[#F4F8FF] border border-[#D6E4FF] rounded-xl text-xs"
            >
              <Award className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#0A2540]">{media.outlet}</div>
                <div className="text-[#0A2540]/70 mt-0.5">{media.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pt-3 border-t border-[#D6E4FF] flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-[#0A2540]/70">
          <Globe className="w-3.5 h-3.5 text-[#1D63ED]" aria-hidden="true" />
          Recognized Specialty Authority
        </span>
        <span className="font-semibold text-[#1D63ED]">Direct Referral Enabled</span>
      </div>
    </div>
  );
}

function PillarDeepDiveSection({
  pillar,
  index,
  onNavigate,
}: {
  pillar: ServicePillarDetail;
  index: number;
  onNavigate: (page: PageId) => void;
}) {
  const isEven = index % 2 === 1;
  const Icon =
    pillar.id === 'website'
      ? Globe
      : pillar.id === 'software'
        ? Code2
        : pillar.id === 'content'
          ? Video
          : UserCheck;

  return (
    <section
      className={`py-14 lg:py-20 border-b border-[#D6E4FF] ${
        isEven ? 'bg-[#F4F8FF]' : 'bg-white'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>Offering {pillar.number}</span>
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              {pillar.number}. {pillar.title}
            </h2>
            <p className="text-base text-[#0A2540]/75 mt-3 leading-relaxed">
              {pillar.summary}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={getPageHref('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Scope {pillar.shortTitle}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Main 2-Column Deep-Dive + Interactive UI Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: What We Build/Create & Key Deliverables */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold uppercase tracking-wider text-[#0A2540]/70 mb-4">
                What We Build &amp; Create
              </h3>
              <div className="space-y-3.5">
                {pillar.whatWeBuild.map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-xl p-5 border border-[#D6E4FF] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D63ED]/60 hover:shadow-xs ${
                      isEven ? 'bg-white' : 'bg-[#F4F8FF]'
                    }`}
                  >
                    <h4 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0A2540]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#0A2540]/75 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Deliverables */}
            <div
              className={`rounded-xl p-6 border border-[#D6E4FF] ${
                isEven ? 'bg-white' : 'bg-[#F4F8FF]'
              }`}
            >
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold uppercase tracking-wider text-[#1D63ED] mb-4">
                Key Deliverables
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pillar.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: CSS/SVG Visual Preview Frame + Best For Matrix */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540]/70 mb-3">
                Visual Preview Frame
              </div>
              {pillar.id === 'website' && <WebsiteShowcasePreview />}
              {pillar.id === 'software' && <SoftwarePortalPreview />}
              {pillar.id === 'content' && <ReelPlayerPreview />}
              {pillar.id === 'branding' && <DoctorAuthorityProfilePreview />}
            </div>

            {/* Best For: Doctors, Clinics & Hospitals */}
            <div
              className={`rounded-xl p-5 sm:p-6 border border-[#D6E4FF] ${
                isEven ? 'bg-white' : 'bg-[#F4F8FF]'
              }`}
            >
              <div className="flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0A2540] mb-4">
                <Building2 className="w-4 h-4 text-[#1D63ED]" aria-hidden="true" />
                <span>Best For: Doctors, Clinics &amp; Hospitals</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="font-bold text-[#1D63ED] mb-1.5">Doctors</div>
                  <ul className="space-y-1.5 text-[#0A2540]/80 leading-relaxed">
                    {pillar.bestForDoctors.map((point) => (
                      <li key={point} className="flex items-start gap-1.5">
                        <span className="text-[#1D63ED] font-bold">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-bold text-[#1D63ED] mb-1.5">Clinics</div>
                  <ul className="space-y-1.5 text-[#0A2540]/80 leading-relaxed">
                    {pillar.bestForClinics.map((point) => (
                      <li key={point} className="flex items-start gap-1.5">
                        <span className="text-[#1D63ED] font-bold">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-bold text-[#1D63ED] mb-1.5">Hospitals</div>
                  <ul className="space-y-1.5 text-[#0A2540]/80 leading-relaxed">
                    {pillar.bestForHospitals.map((point) => (
                      <li key={point} className="flex items-start gap-1.5">
                        <span className="text-[#1D63ED] font-bold">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({
  selectedPillar,
  onSelectPillar,
  onNavigate,
  scopeSelectedIds,
  onToggleScopeId,
  onApplyScopeToContact,
}: ServicesPageProps) {
  const visiblePillars =
    selectedPillar === 'all'
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === selectedPillar);

  const seoByPillar: Record<
    ServicePillarId | 'all',
    { title: string; description: string }
  > = {
    all: {
      title:
        'Healthcare Digital Services | Website Development, Custom Software, Content & Personal Branding — HealthVeta',
      description:
        'Explore HealthVeta’s four core healthcare offerings: Website Development, Custom Software, Content Creation, and Personal Branding for doctors, clinics, and hospitals.',
    },
    website: {
      title: 'Healthcare Website Development for Doctors, Clinics & Hospitals | HealthVeta',
      description:
        'Modern, fast, mobile-first medical websites designed for independent specialists, multi-specialty clinics, and hospitals across India and global markets.',
    },
    software: {
      title: 'Custom Healthcare Software, Patient Portals & Clinic Web Apps | HealthVeta',
      description:
        'Bespoke healthcare web applications, online appointment booking, digital patient intake tools, and diagnostic report portals built without third-party commissions.',
    },
    content: {
      title: 'Medical Video & Healthcare Content Creation for Doctors | HealthVeta',
      description:
        'Doctor-led educational reels, YouTube clinical explainers, and patient-friendly visual assets produced with clinical accuracy in just 2 hours per month.',
    },
    branding: {
      title: 'Doctor Personal Branding & Medical Authority Positioning | HealthVeta',
      description:
        'Position physicians, surgeons, and hospital directors as trusted specialty leaders online with authority hubs, executive LinkedIn, and speaker media kits.',
    },
  };

  const activeSeo = seoByPillar[selectedPillar];

  return (
    <div>
      <SEOHead
        title={activeSeo.title}
        description={activeSeo.description}
        path="/#services"
      />
      {/* Services Header & Interactive 4-Offering Tabs */}
      <section className="bg-[#F4F8FF] pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#D6E4FF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1D63ED] mb-2">
              Services &amp; Agency Offerings
            </div>
            <h1 className="font-['Plus_Jakarta_Sans'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2540] balance-text">
              Four Specialized Offerings for Modern Healthcare Practices &amp; Hospitals
            </h1>
            <p className="text-base sm:text-lg text-[#0A2540]/75 mt-4 leading-relaxed">
              We focus strictly on Website Development, Custom Software, Content Creation, and
              Personal Branding—delivering cohesive clinical engineering and medical media without
              distractions.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter service offerings"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedPillar === 'all'}
              onClick={() => onSelectPillar('all')}
              className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                selectedPillar === 'all'
                  ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                  : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
              }`}
            >
              All 4 Offerings
            </button>
            {SERVICE_PILLARS.map((pillar) => {
              const active = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                      : 'bg-white text-[#0A2540] border-[#D6E4FF] hover:border-[#1D63ED]'
                  }`}
                >
                  {pillar.number}. {pillar.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep-Dive Sections */}
      {visiblePillars.map((pillar, index) => (
        <PillarDeepDiveSection
          key={pillar.id}
          pillar={pillar}
          index={index}
          onNavigate={onNavigate}
        />
      ))}

      {/* Interactive Select Your Needs Widget */}
      <section
        className={`${
          visiblePillars.length % 2 === 1 ? 'bg-[#F4F8FF]' : 'bg-white'
        } py-14 lg:py-20 border-b border-[#D6E4FF]`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <CustomScopeBuilder
            selectedIds={scopeSelectedIds}
            onToggleId={onToggleScopeId}
            onApplyToContact={onApplyScopeToContact}
            mode="services"
          />
        </div>
      </section>

      {/* Bottom Callout Banner */}
      <section
        className={`${
          visiblePillars.length % 2 === 1 ? 'bg-white' : 'bg-[#F4F8FF]'
        } py-14`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A2540] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-white">
                Need a Tailored Mix of Websites, Software, Content &amp; Personal Branding?
              </h2>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl">
                Start with a single flagship offering or combine all four into one unified agency
                roadmap.
              </p>
            </div>
            <a
              href={getPageHref('contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#154BB8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
