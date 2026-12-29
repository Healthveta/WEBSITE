export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'why-choose-us'
  | 'contact';

export type ServicePillarId = 'website' | 'software' | 'content' | 'branding' | 'ads' | 'voice';

export const AGENCY_EMAIL = 'info@healthveta.online';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function getPageHref(page: PageId): string {
  return `#${page}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for restricted contexts/iframes
    }
  }
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

export interface HeroFocusPreview {
  id: ServicePillarId;
  number: string;
  title: string;
  headline: string;
  highlights: string[];
}

export const HERO_FOCUS_AREAS: HeroFocusPreview[] = [
  {
    id: 'website',
    number: '01',
    title: 'Website Development',
    headline: 'Modern, Fast & Accessible Medical Websites',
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
    highlights: [
      'Physician & hospital director positioning narrative',
      'Verified authority websites & executive LinkedIn presence',
      'Academic publications, media kits & speaker profiles',
    ],
  },
  {
    id: 'ads',
    number: '05',
    title: 'Patient Acquisition Ads',
    headline: 'Meta Ads, Google Ads & Google Review Automation',
    highlights: [
      'Meta Ads & Google Search Ads built to generate patient enquiries',
      'Specialty & local intent targeting with clean enquiry routing',
      'Automated post-visit Google review request workflows',
    ],
  },
  {
    id: 'voice',
    number: '06',
    title: 'AI Voice Receptionist',
    headline: '24/7 Patient Call Handling in English, Hindi & Marathi',
    highlights: [
      'Books, reschedules, cancels appointments & sends WhatsApp/SMS confirmations',
      'Answers timings, location, services & doctor availability; transfers to staff',
      'Discloses AI & recording; gives no medical advice; routes emergencies to urgent help',
    ],
  },
];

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
  },
  {
    id: 'ads',
    number: '05',
    title: 'Patient Acquisition Ads',
    shortTitle: 'Patient Acquisition Ads',
    tagline: 'Meta Ads and Google Ads to generate patient enquiries, plus Google review automation.',
    summary:
      'Well-structured search and social campaigns connect patients actively looking for care directly with your clinic or hospital. We set up and manage Meta Ads and Google Ads alongside automated Google review workflows so enquiries and patient feedback stay consistent.',
    whatWeBuild: [
      {
        title: 'Meta Ads for Patient Enquiries',
        description:
          'Targeted Facebook and Instagram campaigns highlighting your clinical specialties, consultation pathways, and direct WhatsApp or landing-page enquiry forms.',
      },
      {
        title: 'Google Ads for High-Intent Patient Search',
        description:
          'Search campaigns focused on local specialty, procedure, and clinic queries so nearby patients find your practice at the moment they are seeking care.',
      },
      {
        title: 'Google Review Automation Workflows',
        description:
          'Automated post-consultation SMS or WhatsApp prompts that make it effortless for satisfied patients to leave verified Google reviews for your clinic profile.',
      },
    ],
    bestForDoctors: [
      'Consultants launching a new practice or expanding specific clinical procedures',
      'Specialists looking to turn local Google searches into direct appointment enquiries',
    ],
    bestForClinics: [
      'Single and multi-location clinics generating steady patient enquiries via Meta and Google Ads',
      'Practices automating post-visit Google review requests without manual front-desk chasing',
    ],
    bestForHospitals: [
      'Specialty departments running targeted regional patient awareness and enquiry campaigns',
      'Diagnostic centers and hospitals standardizing Google Business Profile review collection',
    ],
    deliverables: [
      'Meta Ads Campaign Setup, Audience Structuring & Ad Creatives',
      'Google Search Ads Setup with Local & Specialty Keyword Filtering',
      'Direct Enquiry Routing to Consultation Forms or Clinic WhatsApp Desk',
      'Automated Post-Visit Google Review Request Workflow',
      'Healthcare-Appropriate Ad Copy & Landing Alignment',
      'First Campaigns Launched Within 1–2 Weeks + Ongoing Optimization',
    ],
  },
  {
    id: 'voice',
    number: '06',
    title: 'AI Voice Receptionist',
    shortTitle: 'AI Voice Receptionist',
    tagline:
      'Answers patient calls, manages bookings, sends WhatsApp/SMS confirmations, and transfers to clinic staff in English, Hindi, and Marathi.',
    summary:
      'Missed phone calls during busy clinic hours mean missed patient care. Our AI Voice Receptionist answers incoming calls in English, Hindi, and Marathi, manages appointment booking, rescheduling, and cancellations, answers common questions (timings, location, services, doctor availability), sends WhatsApp or SMS confirmations, and transfers calls to clinic staff whenever needed—while strictly disclosing AI & recording status, giving no medical advice or diagnosis, and directing emergencies to immediate medical help.',
    whatWeBuild: [
      {
        title: 'Patient Call Answering & Clinic FAQs (English, Hindi & Marathi)',
        description:
          'Answers incoming clinic and hospital calls in English, Hindi, and Marathi, handling common questions on clinic timings, location, services offered, and doctor availability.',
      },
      {
        title: 'Appointment Booking, Rescheduling, Cancellations & Staff Transfers',
        description:
          'Books, reschedules, and cancels patient appointments, triggers automated WhatsApp or SMS confirmations, and transfers complex or urgent calls directly to your clinic staff.',
      },
      {
        title: 'Mandatory Clinical Safety, Disclosure & Emergency Guardrails',
        description:
          'Clearly tells every caller they are speaking to an AI, informs them if calls are recorded, never gives medical advice or diagnosis, and immediately directs emergencies to urgent medical help.',
      },
    ],
    bestForDoctors: [
      'Consultants ensuring patient calls are answered during consultations or procedures',
      'Practices serving callers across English, Hindi, and Marathi cleanly',
    ],
    bestForClinics: [
      'Busy clinics automating appointment bookings, reschedules, cancellations, and routine FAQ calls',
      'Front desks sending instant WhatsApp or SMS confirmations with live staff transfer backup',
    ],
    bestForHospitals: [
      'Multi-department hospitals handling high-volume outpatient and availability enquiries',
      'Facilities requiring transparent AI & recording disclosures and strict no-diagnosis emergency routing',
    ],
    deliverables: [
      'Multilingual Voice Workflows in English, Hindi & Marathi',
      'Appointment Booking, Rescheduling & Cancellation Automation',
      'Clinic Timings, Location, Services & Doctor Availability FAQ Engine',
      'Automated WhatsApp & SMS Patient Confirmation Messages',
      'Live Call Transfer Routing to Clinic Reception & Staff',
      'Clear AI Disclosure, Recording Notice & No-Advice Emergency Guardrails',
    ],
  },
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
      'We evaluate your specialty, clinic workflows, website clarity, call-handling needs, personal authority positioning, and patient enquiry channels for your practice.',
    outputs: [
      'Practice & hospital digital architecture and call-flow audit',
      'Physician positioning & clinic FAQ mapping (English, Hindi & Marathi)',
      'Compliance & safety check (HIPAA, GDPR, regional privacy rules, AI/recording disclosures & no-advice rules)',
    ],
    doctorEffort: '45-minute discovery & positioning interview',
  },
  {
    number: '02',
    title: 'Planning, Wireframing & Campaign Setup',
    shortTitle: 'Planning',
    timeframe: 'Weeks 2 – 3',
    summary:
      'Our agency architects your website sitemaps, patient portal wireframes, AI Voice Receptionist scripts, brand visual language, and video script bank—while launching initial acquisition ads in 1–2 weeks and voice workflows in 2–4 weeks when scoped.',
    outputs: [
      'Website & custom software UX wireframes and intake flows',
      'AI Voice Receptionist call trees, WhatsApp/SMS templates & staff transfer rules',
      'Clinically reviewed video scripts + first Meta & Google Ads live (Weeks 1–2)',
    ],
    doctorEffort: '30-minute wireframe & script approval review',
  },
  {
    number: '03',
    title: 'Building, Coding & Production',
    shortTitle: 'Build & Produce',
    timeframe: 'Weeks 4 – 7',
    summary:
      'Your AI Voice Receptionist goes live in Weeks 2–4 and your first edited content batch delivers in Weeks 3–4, while engineers build your medical website (Weeks 6–8) and bespoke clinic software (8+ weeks) alongside personal branding assets.',
    outputs: [
      'AI Voice Receptionist launch (Weeks 2–4) & first content batch (Weeks 3–4)',
      'Responsive medical website & personal brand build toward Weeks 6–8 launch',
      'Custom patient portal & clinic software engineering milestones',
    ],
    doctorEffort: '2 hours/month guided recording from clinic or home',
  },
  {
    number: '04',
    title: 'Delivery & Launch',
    shortTitle: 'Launch',
    timeframe: 'Week 8 & Ongoing',
    summary:
      'We launch your website and personal branding assets within Weeks 6–8, complete phased rollout for 8+ week custom software builds, and maintain ongoing monthly content, ad optimization, and voice reception updates.',
    outputs: [
      'Website & personal brand launch (Weeks 6–8) with speed verification',
      'Custom software rollout & clinic desk onboarding (8+ week track)',
      'Ongoing monthly content batches, ad tuning & voice reception refinements',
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
    criterion: 'Global Healthcare & Clinical Fluency',
    generic: 'Generic digital playbooks built for non-medical retail businesses',
    healthveta: 'Built for doctors, clinics, diagnostic centers & hospitals worldwide',
  },
  {
    criterion: 'Patient Call Handling & Voice AI',
    generic: 'Missed reception calls or generic bots without multilingual support or clinical safety rules',
    healthveta:
      'AI Voice Receptionist in English, Hindi & Marathi with booking, WhatsApp/SMS, staff transfer & strict no-advice safety',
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
    title: 'Unified Website + Software + Content + Branding + Ads + AI Voice',
    detail:
      'Your patient acquisition ads, educational videos, and AI Voice Receptionist point seamlessly to an authoritative personal profile, modern website, and patient portal—built by one cohesive agency.',
  },
  {
    number: '03',
    title: 'World-Class Clinical Aesthetic Standards',
    detail:
      'Wherever your clinic, diagnostic center, or hospital operates worldwide, your digital presence reflects the clarity and authority of top-tier medical institutions.',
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
      'From HIPAA and GDPR privacy standards to regional healthcare communication guidelines worldwide, our teams build with clinical discretion.',
  },
  {
    number: '06',
    title: 'Safety-First Multilingual AI Voice Receptionist',
    detail:
      'Handles calls in English, Hindi, and Marathi with WhatsApp/SMS confirmations and staff transfers—while clearly disclosing AI and call recording, giving zero medical advice, and routing emergencies to urgent care.',
  },
];
