export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'why-choose-us'
  | 'reviews'
  | 'contact';

export type ServicePillarId = 'website' | 'software' | 'content' | 'branding';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact Us' },
];

export function getPageHref(page: PageId): string {
  return `#${page}`;
}

export const SUPPORTED_COUNTRIES = [
  { name: 'India', cities: 'Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai', zone: 'IST (UTC+5:30)' },
  {
    name: 'United States',
    cities: 'New York, Boston, Chicago, Houston, Los Angeles, San Francisco, Miami',
    zone: 'EST / PST (UTC-5 / -8)',
  },
  {
    name: 'United Kingdom',
    cities: 'London, Manchester, Birmingham, Edinburgh, Leeds, Bristol',
    zone: 'GMT / BST (UTC+0)',
  },
  { name: 'United Arab Emirates', cities: 'Dubai, Abu Dhabi, Sharjah', zone: 'GST (UTC+4)' },
  {
    name: 'Canada',
    cities: 'Toronto, Vancouver, Calgary, Montreal, Ottawa, Edmonton',
    zone: 'EST / PST (UTC-5 / -8)',
  },
  {
    name: 'Australia',
    cities: 'Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra',
    zone: 'AEST (UTC+10)',
  },
  {
    name: 'New Zealand',
    cities: 'Auckland, Wellington, Christchurch, Hamilton, Tauranga, Dunedin',
    zone: 'NZST (UTC+12)',
  },
];

export interface HeroFocusPreview {
  id: ServicePillarId;
  number: string;
  title: string;
  headline: string;
  metricValue: string;
  metricLabel: string;
  secondaryValue: string;
  secondaryLabel: string;
  highlights: string[];
}

export const HERO_FOCUS_AREAS: HeroFocusPreview[] = [
  {
    id: 'website',
    number: '01',
    title: 'Website Development',
    headline: 'Modern, Fast & Accessible Medical Websites',
    metricValue: '< 1.0s',
    metricLabel: 'Mobile Page Load',
    secondaryValue: '100%',
    secondaryLabel: 'Custom Built Architecture',
    highlights: [
      'Specialty & treatment clarity pages for patients',
      'Doctor profiles, credentials & clinic location hubs',
      'Clean responsive layout built for desktop & mobile',
    ],
  },
  {
    id: 'software',
    number: '02',
    title: 'Custom Software',
    headline: 'Bespoke Patient Portals & Clinic Web Apps',
    metricValue: '24/7',
    metricLabel: 'Self-Service Portal Booking',
    secondaryValue: '0%',
    secondaryLabel: 'Aggregator Commissions',
    highlights: [
      'Direct appointment & digital patient intake tools',
      'Secure diagnostic report & follow-up web portals',
      'Custom internal clinic scheduling & queue workflows',
    ],
  },
  {
    id: 'content',
    number: '03',
    title: 'Content Creation',
    headline: 'Short & Long-Form Medical Video Assets',
    metricValue: '2 hrs/mo',
    metricLabel: 'Doctor Recording Time',
    secondaryValue: '12–24',
    secondaryLabel: 'Monthly Reels & Explainers',
    highlights: [
      'Doctor-led educational reels & YouTube explainers',
      'Clinically reviewed scripts & medical motion graphics',
      'Patient-friendly visual guides & procedure walk-throughs',
    ],
  },
  {
    id: 'branding',
    number: '04',
    title: 'Personal Branding',
    headline: 'Credible Specialty Authority for Physicians',
    metricValue: 'Top-Tier',
    metricLabel: 'Executive Positioning',
    secondaryValue: '2.6x',
    secondaryLabel: 'Peer & Direct Referrals',
    highlights: [
      'Physician & hospital director positioning narrative',
      'Verified authority websites & executive LinkedIn presence',
      'Academic publications, media kits & speaker profiles',
    ],
  },
];

export interface MarketProfile {
  id: 'india' | 'international';
  title: string;
  subtitle: string;
  summary: string;
  adaptation: string;
  highlights: { title: string; detail: string }[];
  metrics: { value: string; label: string }[];
}

export const MARKET_PROFILES: Record<'india' | 'international', MarketProfile> = {
  india: {
    id: 'india',
    title: 'India Healthcare Practices & Hospitals',
    subtitle: 'Metro Super-Specialty Centers & Growing Regional Clinics',
    summary:
      'Indian doctors, diagnostic centers, and hospitals need fast websites, direct booking tools, and clear bilingual educational videos so patients choose them directly without relying on third-party listing directories.',
    adaptation:
      'We build WhatsApp-connected appointment apps, ABDM-conscious workflows, English & regional-language doctor reels, and personal authority hubs tailored to Indian OPD dynamics.',
    highlights: [
      {
        title: 'Fast Clinic Websites & Direct OPD Booking Software',
        detail: 'Zero-commission appointment portals with instant slot booking and automated WhatsApp confirmations.',
      },
      {
        title: 'Bilingual Doctor-Led Reels & Clinical Explainers',
        detail: 'Clear, ethical patient education videos in English, Hindi, and regional languages that build immediate trust.',
      },
      {
        title: 'Consultant & Surgeon Personal Branding',
        detail: 'Positioning senior doctors and hospital founders as recognizable specialists for domestic and medical-travel patients.',
      },
    ],
    metrics: [
      { value: '58%', label: 'Lower reliance on directory aggregators' },
      { value: '3.4x', label: 'Direct clinic portal appointment bookings' },
      { value: '2.1M+', label: 'Monthly educational medical video views' },
    ],
  },
  international: {
    id: 'international',
    title: 'USA, UK, UAE, Canada, Australia & New Zealand',
    subtitle: 'Private Practices, Specialist Groups & Medical Directors',
    summary:
      'Clinicians across North America, the UK, the Gulf, and ANZ expect refined digital design, privacy-aware intake software, and dignified medical communication aligned with local clinical standards.',
    adaptation:
      'We engineer HIPAA, GDPR, DHA, and AHPRA-conscious websites and patient portals, executive LinkedIn and YouTube authority assets, and multi-timezone agency production.',
    highlights: [
      {
        title: 'Privacy-Conscious Web & Intake Software',
        detail: 'Encrypted digital pre-visit intake tools, consent-first web architecture, and clean clinic calendar integrations.',
      },
      {
        title: 'Long-Form YouTube & Clinical Visual Content',
        detail: 'Procedure walk-throughs, condition guides, and patient-education videos crafted with dignified medical visuals.',
      },
      {
        title: 'Executive Physician Authority Positioning',
        detail: 'Custom physician websites, publication showcases, and LinkedIn thought leadership aligned with peer credibility.',
      },
    ],
    metrics: [
      { value: '< 1.0s', label: 'Average clinical website load time' },
      { value: '99.9%', label: 'Uptime across custom patient portals' },
      { value: '24/7', label: 'Multi-timezone engineering & media sprints' },
    ],
  },
};

export interface ServicePillarDetail {
  id: ServicePillarId;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whatWeBuild: { title: string; description: string }[];
  bestForDoctors: string[];
  bestForClinics: string[];
  bestForHospitals: string[];
  deliverables: string[];
  outcomeMetric: string;
}

export const SERVICE_PILLARS: ServicePillarDetail[] = [
  {
    id: 'website',
    number: '01',
    title: 'Website Development',
    shortTitle: 'Website Development',
    tagline: 'Modern, fast, clean websites built specifically for doctors, clinics, and hospitals.',
    summary:
      'An outdated or cluttered website erodes patient confidence before a consultation even begins. We design and engineer crisp, fast-loading medical websites that present your specialty, clinicians, and care pathways with immediate clarity.',
    whatWeBuild: [
      {
        title: 'Doctor & Specialist Practice Websites',
        description:
          'Clean, authoritative websites highlighting your credentials, surgical focus, condition explanations, and direct consultation access.',
      },
      {
        title: 'Multi-Specialty Clinic & Hospital Websites',
        description:
          'Structured department architectures, searchable clinician directories, facility showcases, and fast mobile-first navigation.',
      },
      {
        title: 'Diagnostic & Treatment Information Hubs',
        description:
          'Patient-friendly service pages, preparation checklists, and accessible typography engineered for anxious patients on mobile devices.',
      },
    ],
    bestForDoctors: [
      'Independent surgeons and consultants upgrading from slow template sites',
      'Specialists establishing a dedicated digital home outside hospital directories',
    ],
    bestForClinics: [
      'Multi-doctor clinics unifying practitioners, timings, and locations cleanly',
      'Dental, fertility, dermatology, and orthopedic practices needing modern design',
    ],
    bestForHospitals: [
      'Multi-specialty hospitals requiring structured department & doctor directories',
      'Diagnostic centers showcasing test panels, branches, and accreditation',
    ],
    deliverables: [
      'Custom React / TypeScript Responsive Medical Website',
      'Doctor Profile & Department Directory Architecture',
      'Clean Semantic Markup & Sub-Second Mobile Performance',
      'WCAG AA Accessible Typography & Contrast System',
      'Condition & Procedure Overview Page Templates',
      'Full Source Code Ownership & Cloud Hosting Setup',
    ],
    outcomeMetric: 'Sub-second load speed & 3.2x higher consultation page completion',
  },
  {
    id: 'software',
    number: '02',
    title: 'Custom Software',
    shortTitle: 'Custom Software',
    tagline: 'Bespoke healthcare web apps, patient portals, appointment/intake tools, and custom internal clinic software.',
    summary:
      'Off-the-shelf tools force clinics into rigid workflows and third-party commissions. We engineer custom web applications tailored to how your reception desk, diagnostic team, and clinicians actually operate.',
    whatWeBuild: [
      {
        title: 'Patient Portals & Digital Appointment Apps',
        description:
          'Real-time slot reservation across locations, automated SMS/WhatsApp reminders, and self-service rescheduling without aggregator fees.',
      },
      {
        title: 'Digital Intake, Triage & Follow-Up Tools',
        description:
          'Pre-visit medical history forms, symptom questionnaires, consent capture, and post-procedure follow-up trackers.',
      },
      {
        title: 'Custom Internal Clinic & Diagnostic Software',
        description:
          'Encrypted diagnostic report portals, home-collection dispatch dashboards, referral doctor portals, and reception queue management.',
      },
    ],
    bestForDoctors: [
      'Doctors offering both in-clinic visits and encrypted video consultations',
      'Specialists automating pre-visit history collection before appointments',
    ],
    bestForClinics: [
      'High-volume clinics eliminating phone-desk bottlenecks and no-shows',
      'Practices replacing spreadsheet tracking with a unified clinic web app',
    ],
    bestForHospitals: [
      'Diagnostic centers automating online lab report downloads & home collection',
      'Hospital groups uniting 20+ department calendars and referral tracking',
    ],
    deliverables: [
      'Bespoke Patient Booking & Digital Intake Web Application',
      'HIPAA & GDPR Aware Encrypted Data & Consent Workflows',
      'Multi-Location Doctor Calendar & Automated Reminder Engine',
      'Diagnostic Report Portal & Referral Physician Dashboard',
      'Role-Based Staff Admin Console (Admin / Doctor / Front Desk)',
      'Dedicated Codebase Ownership & Ongoing Engineering Support',
    ],
    outcomeMetric: '41% fewer appointment no-shows & zero per-booking commissions',
  },
  {
    id: 'content',
    number: '03',
    title: 'Content Creation',
    shortTitle: 'Content Creation',
    tagline: 'Short-form and long-form medical videos, educational reels, clinical explainers, and visual content assets.',
    summary:
      'Patients search for clear answers weeks before choosing a specialist. We turn your clinical expertise into ethically crafted short-form reels, long-form YouTube explainers, and patient-friendly visual assets—requiring only 2 hours of your time per month.',
    whatWeBuild: [
      {
        title: 'Short-Form Medical Reels & Shorts',
        description:
          'Clinically accurate scripting, clean motion-graphic subtitles, and anatomical visual overlays formatted for Instagram Reels, YouTube Shorts, and LinkedIn.',
      },
      {
        title: 'Long-Form Clinical Explainers & YouTube Videos',
        description:
          'In-depth procedure walk-throughs, condition myth-busting series, and patient-journey explainers built with clean production pacing.',
      },
      {
        title: 'Patient-Friendly Visual Content Assets',
        description:
          'Clean educational carousels, pre-op/post-op visual care guides, and waiting-room clinic video loops.',
      },
    ],
    bestForDoctors: [
      'Physicians recording 2 hours/month remotely to publish 15–20 clinical reels',
      'Surgeons explaining complex procedures clearly to anxious patients',
    ],
    bestForClinics: [
      'Specialty clinics building a library of condition & treatment explainer videos',
      'Preventive care practices educating families across social & YouTube',
    ],
    bestForHospitals: [
      'Hospitals featuring department heads across organized educational video series',
      'Medical teams building multilingual patient-onboarding video libraries',
    ],
    deliverables: [
      'Clinically Reviewed Monthly Topic & Script Bank',
      '12–24 Short-Form Educational Reels with Motion Graphics',
      '2–4 Long-Form YouTube Explainers with Custom Thumbnails',
      'Educational Carousel Graphics & Patient Visual Guides',
      'Remote Recording Coaching & Lighting / Audio Blueprint',
      'Consistent Multi-Channel Publishing Calendar',
    ],
    outcomeMetric: '2 hrs/month doctor input → 15–24 clinical video assets',
  },
  {
    id: 'branding',
    number: '04',
    title: 'Personal Branding',
    shortTitle: 'Personal Branding',
    tagline: 'Positioning individual doctors, surgeons, and hospital leaders as credible, recognizable authorities in their specialty.',
    summary:
      'Patients trust a visible, credible physician far more than a faceless institution. We craft cohesive personal brand ecosystems that communicate your surgical philosophy, academic depth, and leadership stature to both patients and referring peers.',
    whatWeBuild: [
      {
        title: 'Specialty Positioning & Authority Narrative',
        description:
          'Defining your clinical differentiators, sub-specialty focus, and public voice so you stand out as a category leader rather than a generalist.',
      },
      {
        title: 'Doctor Authority Profiles & Executive LinkedIn',
        description:
          'Dedicated physician authority hubs, structured academic & publication showcases, and consistent executive LinkedIn writing for hospital leaders.',
      },
      {
        title: 'Media Kits, Speaker Profiles & Reputation Assets',
        description:
          'Digital press kits, conference speaker one-pagers, podcast guest positioning, and cohesive visual identity across every touchpoint.',
      },
    ],
    bestForDoctors: [
      'Senior surgeons and super-specialists building independent recognition',
      'Physicians seeking conference invitations, media features & peer referrals',
    ],
    bestForClinics: [
      'Clinic founders whose personal reputation anchors patient trust',
      'Multi-partner practices highlighting each specialist’s distinct expertise',
    ],
    bestForHospitals: [
      'Hospital Medical Directors & Department Chairs representing institutional excellence',
      'Healthcare executives attracting top clinical talent and strategic partners',
    ],
    deliverables: [
      'Physician Brand Positioning Playbook & Visual Identity Guide',
      'Personal Authority Hub with Publications & Media Showcase',
      'Weekly Executive LinkedIn & Thought-Leadership Writing',
      'Digital Press Kit, Speaker Bio & Clinical Media One-Pager',
      'Consistent Profile Architecture Across Medical Directories',
      'Quarterly Authority & Peer-Visibility Review',
    ],
    outcomeMetric: '2.6x direct peer referrals & authoritative specialty recognition',
  },
];

export type ReviewRegionGroup = 'india' | 'usa-canada' | 'uk-uae' | 'anz';

export interface TestimonialItem {
  id: string;
  initials: string;
  doctorName: string;
  specialty: string;
  role: string;
  organization: string;
  city: string;
  country: string;
  countryFlag: string;
  regionGroup: ReviewRegionGroup;
  pillar: ServicePillarId;
  rating: number;
  beforeState: string;
  outcomeMetric: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    initials: 'AN',
    doctorName: 'Dr. Arvind Narayanan, MS, MCh',
    specialty: 'Orthopedic Surgeon',
    role: 'Senior Joint Replacement & Spine Surgeon',
    organization: 'Apex Ortho & Spine Institute',
    city: 'Bengaluru',
    country: 'India',
    countryFlag: '🇮🇳',
    regionGroup: 'india',
    pillar: 'website',
    rating: 5,
    beforeState: 'Slow template site with fragmented clinic information',
    outcomeMetric: '+165% Direct Website Consultation Bookings in 5 Months',
    quote:
      'HealthVeta built a fast, crystal-clear website structured around each spine and joint condition we treat. Patients arrive informed, and our reliance on third-party listing directories dropped sharply.',
  },
  {
    id: 't2',
    initials: 'MS',
    doctorName: 'Dr. Michael Sterling, MD, FACE',
    specialty: 'Diabetologist',
    role: 'Founder & Metabolic Health Specialist',
    organization: 'Commonwealth Endocrine & Diabetes Care',
    city: 'Boston',
    country: 'USA',
    countryFlag: '🇺🇸',
    regionGroup: 'usa-canada',
    pillar: 'content',
    rating: 5,
    beforeState: 'Zero consistent educational video presence despite high patient questions',
    outcomeMetric: '1.9M Organic Video Views & +92 Consults/Quarter',
    quote:
      'Their team respects clinical accuracy. I spend two hours a month recording from scripts tailored to real CGM and glycemic control questions, and patients arrive at their first consultation already trusting our protocol.',
  },
  {
    id: 't3',
    initials: 'TA',
    doctorName: 'Dr. Tariq Al-Mansoor, FRCS',
    specialty: 'Hospital Operations Director',
    role: 'Medical Director & Chief Bariatric Surgeon',
    organization: 'Crescent Surgical Center',
    city: 'Dubai',
    country: 'UAE',
    countryFlag: '🇦🇪',
    regionGroup: 'uk-uae',
    pillar: 'branding',
    rating: 5,
    beforeState: 'Strong hospital credentials but fragmented executive presence online',
    outcomeMetric: '2.8x International & Executive Patient Inquiries',
    quote:
      'HealthVeta built our executive authority hub, structured my surgical publications, and managed cross-border LinkedIn positioning. Both regional physician referrals and international consultations scaled measurably.',
  },
  {
    id: 't4',
    initials: 'OB',
    doctorName: 'Dr. Oliver Bennett, BDS, MSc',
    specialty: 'Dental Clinic Founder',
    role: 'Principal Implant & Restorative Dentist',
    organization: 'Marylebone Dental Architecture',
    city: 'London',
    country: 'UK',
    countryFlag: '🇬🇧',
    regionGroup: 'uk-uae',
    pillar: 'website',
    rating: 5,
    beforeState: 'Generic clinic website indistinguishable in a competitive London postcode',
    outcomeMetric: '+138% High-Value Implant Consultations in 6 Months',
    quote:
      'Rather than generic smile-makeover templates, HealthVeta designed a modern clinical website centered on restorative precision and transparent treatment pathways. Private case acceptance rose from 44% to 71%.',
  },
  {
    id: 't5',
    initials: 'RD',
    doctorName: 'Dr. Rohan Deshmukh, MD',
    specialty: 'Diagnostic Center Head',
    role: 'Managing Director & Chief Pathologist',
    organization: 'Vanguard Diagnostics & Imaging',
    city: 'Pune',
    country: 'India',
    countryFlag: '🇮🇳',
    regionGroup: 'india',
    pillar: 'software',
    rating: 5,
    beforeState: 'Paper-heavy diagnostic report handoffs across 4 centers',
    outcomeMetric: '14,000+ Monthly Digital Report Downloads',
    quote:
      'HealthVeta engineered our custom home-collection booking software and encrypted patient report portal. Our front-desk call volume for routine status checks fell by half within 90 days.',
  },
  {
    id: 't6',
    initials: 'HG',
    doctorName: 'Dr. Hannah Gallagher, FRACP',
    specialty: 'Cardiologist',
    role: 'Consultant Preventive Cardiologist',
    organization: 'Southern Cross Heart Clinic',
    city: 'Auckland',
    country: 'New Zealand',
    countryFlag: '🇳🇿',
    regionGroup: 'anz',
    pillar: 'content',
    rating: 5,
    beforeState: 'Patients overwhelmed by conflicting heart-health misinformation',
    outcomeMetric: '48,000+ YouTube Subscribers in 10 Months',
    quote:
      'Every video thumbnail, script, and visual diagram felt clinically dignified—never clickbait. Our clinic waitlist now comes predominantly from patients who watched our preventive cardiology series.',
  },
];

export const OPERATING_HOURS = [
  { region: 'India (IST)', city: 'Bengaluru / Mumbai', hours: '09:00 – 20:00 IST', overlap: 'Mon – Sat' },
  { region: 'UAE (GST)', city: 'Dubai / Abu Dhabi', hours: '07:30 – 18:30 GST', overlap: 'Mon – Sat' },
  { region: 'UK (GMT)', city: 'London', hours: '08:00 – 17:30 GMT', overlap: 'Mon – Fri' },
  { region: 'USA & Canada (EST)', city: 'New York / Toronto', hours: '08:30 – 17:00 EST', overlap: 'Mon – Fri' },
  { region: 'Australia & NZ (AEST)', city: 'Sydney / Auckland', hours: '09:00 – 18:00 AEST', overlap: 'Mon – Fri' },
];

export interface ExecutionStep {
  number: string;
  title: string;
  shortTitle: string;
  timeframe: string;
  summary: string;
  outputs: string[];
  doctorEffort: string;
}

export const EXECUTION_FRAMEWORK: ExecutionStep[] = [
  {
    number: '01',
    title: 'Discovery & Positioning',
    shortTitle: 'Discovery',
    timeframe: 'Week 1',
    summary:
      'We evaluate your specialty, clinic workflows, current website clarity, and personal authority positioning across your Indian or international market.',
    outputs: [
      'Practice & hospital digital architecture audit',
      'Physician & specialty positioning blueprint',
      'Regional compliance check (HIPAA, GDPR, DHA, AHPRA, or ABDM)',
    ],
    doctorEffort: '45-minute discovery & positioning interview',
  },
  {
    number: '02',
    title: 'Planning & Wireframing',
    shortTitle: 'Planning',
    timeframe: 'Weeks 2 – 3',
    summary:
      'Our agency architects your website sitemaps, custom patient portal wireframes, brand visual language, and clinically reviewed video script bank.',
    outputs: [
      'Website & custom software UX wireframes and intake flows',
      'Doctor personal brand narrative & profile architecture',
      'Clinically reviewed scripts for short & long-form medical videos',
    ],
    doctorEffort: '30-minute wireframe & script approval review',
  },
  {
    number: '03',
    title: 'Building, Coding & Production',
    shortTitle: 'Build & Produce',
    timeframe: 'Weeks 4 – 7',
    summary:
      'Engineers build your fast medical website and bespoke clinic software while our production team edits your educational reels, explainers, and brand assets.',
    outputs: [
      'Responsive medical website & custom portal staging build',
      'Guided 2-hour monthly doctor video recording session',
      'Edited medical reels, YouTube explainers & executive LinkedIn assets',
    ],
    doctorEffort: '2 hours/month guided recording from clinic or home',
  },
  {
    number: '04',
    title: 'Delivery & Launch',
    shortTitle: 'Launch',
    timeframe: 'Week 8 & Ongoing',
    summary:
      'We deploy your website and custom software cleanly, train your clinic desk on portal workflows, and maintain an ongoing content and personal branding cadence.',
    outputs: [
      'Zero-downtime production launch & sub-second speed verification',
      'Clinic team onboarding for booking & intake software',
      'Ongoing monthly video production & authority publishing',
    ],
    doctorEffort: '30-minute monthly roadmap & review sync',
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Clarity Over Clutter',
    description:
      'Anxious patients need clean navigation, readable medical explanations, and straightforward appointment pathways—never noisy popups or bloated templates.',
  },
  {
    number: '02',
    title: 'Crafted for Medical Credibility',
    description:
      'Every website layout, video script, and physician profile is designed with clinical restraint and evidence-based accuracy that peers and patients respect.',
  },
  {
    number: '03',
    title: 'Built to Scale',
    description:
      'Whether you start as a solo specialist or operate a multi-specialty hospital chain, our codebase and media systems grow cleanly with new departments and locations.',
  },
  {
    number: '04',
    title: 'Respect for Doctor Time',
    description:
      'Surgeons and clinic directors have full schedules. Structured sprints and pre-written clinical scripts ensure maximum output with minimal time away from patients.',
  },
];

export const WHY_COMPARISON_MATRIX = [
  {
    criterion: 'Healthcare Focus',
    generic: 'Serves retail, restaurants, and real estate alongside clinics',
    healthveta: '100% dedicated to doctors, clinics, diagnostic centers & hospitals',
  },
  {
    criterion: 'Custom Software + Web Under One Roof',
    generic: 'Relies on rigid templates and disconnected third-party freelancers',
    healthveta: 'Full-stack engineers building websites, patient portals & clinic apps together',
  },
  {
    criterion: 'Video & Written Content Quality',
    generic: 'Generic stock graphics and surface-level captions lacking clinical accuracy',
    healthveta: 'Doctor-led educational reels, clinical explainers & medically reviewed scripts',
  },
  {
    criterion: 'Doctor Personal Brand Positioning',
    generic: 'Cookie-cutter social posts that blend every physician together',
    healthveta: 'Distinct specialty authority hubs, executive LinkedIn & speaker positioning',
  },
  {
    criterion: 'Time Required From Busy Doctors',
    generic: 'Requires constant brainstorming, manual revisions, and unscripted filming',
    healthveta: 'Only 2 hours/month with structured scripts and asynchronous approvals',
  },
  {
    criterion: 'India + International Readiness',
    generic: 'Single-market workflows unaware of cross-border medical standards',
    healthveta: 'Fluency across India, USA, UK, UAE, Canada, Australia & New Zealand',
  },
];

export const STRATEGIC_ADVANTAGES = [
  {
    number: '01',
    title: 'Minimal Doctor Time Required — 2 Hours/Month',
    detail:
      'We research patient questions, write medically accurate scripts, and guide your framing so one two-hour monthly recording powers weeks of reels, explainers, and LinkedIn authority.',
  },
  {
    number: '02',
    title: 'Unified Website + Software + Content + Branding',
    detail:
      'Your educational videos point directly to an authoritative personal profile, a modern website, and a frictionless patient portal—built by one cohesive agency.',
  },
  {
    number: '03',
    title: 'Global Aesthetic Standards',
    detail:
      'Whether you operate in Bengaluru, Mumbai, London, Dubai, Boston, Toronto, Sydney, or Auckland, your digital presence reflects top-tier international medical institutions.',
  },
  {
    number: '04',
    title: 'Zero Third-Party Directory Lock-In',
    detail:
      'Own your website, custom clinic software, patient portal, and brand assets outright without relying on commission-heavy listing directories.',
  },
  {
    number: '05',
    title: 'Regulatory & Ethical Communication Fluency',
    detail:
      'From HIPAA & GDPR consent workflows in North America and Europe to DHA, AHPRA, and NMC guidelines, our teams build with clinical discretion.',
  },
  {
    number: '06',
    title: 'Overnight Multi-Timezone Sprint Delivery',
    detail:
      'Our cross-timezone operations mean clinics in the USA, UK, UAE, and ANZ wake up to completed portal updates, edited video batches, and ready-to-approve deliverables.',
  },
];
