export type RoutePath =
  | '/'
  | '/about'
  | '/programs'
  | '/stories'
  | '/gallery'
  | '/get-involved'
  | '/donate'
  | '/contact'
  | `/programs/${string}`
  | `/stories/${string}`;

export interface HeroSlide {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  primaryCtaLabel: string;
  primaryCtaPath: RoutePath;
  secondaryCtaLabel: string;
  secondaryCtaPath: RoutePath;
}

export interface OngoingProject {
  id: string;
  title: string;
  target: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  programSlug: string;
}

export interface ProgramItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Education' | 'Healing & Care' | 'Relief & Outreach';
  sdg: string;
  location: string;
  lead: string;
  schedule: string;
  impactMetric: string;
  image?: string;
  fallbackImage?: string;
  imageAlt?: string;
  summary: string;
  overview: string[];
  objectives: string[];
  milestones: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  initials: string;
  image?: string;
  fallbackImage?: string;
}

export interface StoryItem {
  slug: string;
  title: string;
  category: 'Field Report' | 'Education' | 'Outreach' | 'Community';
  date: string;
  readTime: string;
  author: string;
  location: string;
  image?: string;
  fallbackImage?: string;
  imageAlt?: string;
  deck: string;
  pullQuote: string;
  body: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Literacy' | 'Seasonal' | 'Healing' | 'Relief';
  location: string;
  year: string;
  caption: string;
  image: string;
  fallbackImage: string;
  aspect: '16:9' | '4:3';
}

export interface BankAccount {
  currency: 'NGN' | 'USD' | 'GBP' | 'EUR';
  label: string;
  symbol: string;
  accountNumber: string;
  bankName: string;
  accountName: string;
  swiftNote: string;
}

export const ORIGINAL_IMAGES = {
  logo: 'https://claireaid.org/wp-content/uploads/2026/05/cropped-cropped-Untitled-design-3.png',
  icon: 'https://claireaid.org/wp-content/uploads/2022/08/cropped-Icon-Black-192x192.png',
  heroSlide1: 'https://claireaid.org/wp-content/uploads/2023/01/gildachomo22-671653990309006-scaled.jpg',
  heroSlide2: 'https://claireaid.org/wp-content/uploads/2023/01/gildachomo22-1331653990308985-scaled.jpg',
  homeFeature: 'https://claireaid.org/wp-content/uploads/2023/01/gildachomo23-51673989482707-1536x1253.jpg',
  stakeholders2026: 'https://claireaid.org/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-06-at-23.08.26-2.jpeg',
  traumaWidows2026: 'https://claireaid.org/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-08-at-10.36.06-2.jpeg',
  ongoingEducation: 'https://claireaid.org/wp-content/uploads/2024/07/IMG_2964-1024x768.jpg',
  ongoingLibrary: 'https://claireaid.org/wp-content/uploads/2024/07/IMG_2969-1024x768.jpg',
  projectScholars: 'https://claireaid.org/wp-content/uploads/2022/10/305935829_513935213874700_1105618482088958171_n-1024x683.jpg',
  projectSummer: 'https://claireaid.org/wp-content/uploads/2023/01/IMG_8644-1024x683.jpg',
  projectJmrGroup: 'https://claireaid.org/wp-content/uploads/2023/01/gildachomo22-15-1024x768.jpg',
  projectOutreach: 'https://claireaid.org/wp-content/uploads/2023/01/gildachomo22-33-1024x683.jpg',
};

export const PARTNER_LOGOS = [
  {
    name: 'Partner Organization 1',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/WhatsApp_Image_2025-06-01_at_13.55.58_01315fd2-removebg-preview-300x300.png',
  },
  {
    name: 'Partner Organization 2',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/WhatsApp_Image_2025-06-01_at_13.55.59_beab31f7-removebg-preview-300x300.png',
  },
  {
    name: 'Partner Organization 3',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/WhatsApp_Image_2025-06-01_at_14.00.17_cb74f78e-removebg-preview-300x300.png',
  },
  {
    name: 'Sustain Foundation',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/SF-Full-Colour-Stacked-Lockup-300x300.jpg',
  },
  {
    name: 'Words of Life Network',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/WOLNblack_20250519_091326_0000-300x292.png',
  },
  {
    name: 'Arm The Child Foundation & Allies',
    logo: 'https://claireaid.org/wp-content/uploads/2025/06/WhatsApp_Image_2025-06-01_at_14.49.23_a9d89f28-removebg-preview-300x300.png',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-foundation',
    index: '01',
    eyebrow: 'RC 175906 · Jos, Plateau State, Nigeria',
    title: 'Claire Aid Foundation',
    subtitle: 'Empowering and Inspiring Vulnerable Communities',
    description:
      'Claire Aid Foundation is a Non-Governmental Organization in Jos, Nigeria with RC175906. We are passionate about SDG 4 – Quality Education, SDG 1 – No Poverty, and SDG 3 – Good Health and Well-being.',
    image: ORIGINAL_IMAGES.heroSlide1,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    imageAlt: 'Claire Aid Foundation community outreach and children learning in Plateau State',
    primaryCtaLabel: 'Donate Now',
    primaryCtaPath: '/donate',
    secondaryCtaLabel: 'Explore Programs',
    secondaryCtaPath: '/programs',
  },
  {
    id: 'slide-jmr',
    index: '02',
    eyebrow: 'Our Pilot Project · Since 2019',
    title: 'Jebbu Miango Reads',
    subtitle: 'Literacy, Mentorship & Holistic Care',
    description:
      "In 2019 our work started with a children's club and teaching children and teenagers in Jebbu Miango how to read. Today we address the educational, physical, mental health, and holistic needs of children and adults across the community.",
    image: ORIGINAL_IMAGES.heroSlide2,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    imageAlt: 'Children and teenagers participating in Jebbu Miango Reads community literacy classes',
    primaryCtaLabel: 'Support JMR',
    primaryCtaPath: '/donate',
    secondaryCtaLabel: 'Read More',
    secondaryCtaPath: '/programs/jebbu-miango-reads',
  },
];

export const ONGOING_PROJECTS: OngoingProject[] = [
  {
    id: 'ongoing-jmr-classes',
    title: 'Providing Quality Education Through Informal Education',
    target: 'Support the weekly runnings of Jebbu Miango Reads Classes',
    image: ORIGINAL_IMAGES.ongoingEducation,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    imageAlt: 'Learners engaged in weekly Jebbu Miango Reads informal education classes',
    programSlug: 'jebbu-miango-reads',
  },
  {
    id: 'ongoing-jmr-library',
    title: 'The Jebbu Miango Reads Community Library and Learning Resource Center',
    target: 'Support the construction of the Jebbu Miango Community Library',
    image: ORIGINAL_IMAGES.ongoingLibrary,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    imageAlt: 'Jebbu Miango Reads Community Library and Learning Resource Center site',
    programSlug: 'jebbu-miango-reads',
  },
];

export const ORG_INFO = {
  name: 'Claire Aid Foundation',
  shortName: 'Claire Aid',
  logoUrl: ORIGINAL_IMAGES.logo,
  iconUrl: ORIGINAL_IMAGES.icon,
  paystackUrl: 'https://paystack.com/pay/claireaidfoundation',
  rcNumber: 'RC 175906',
  tagline: 'Empowering and Inspiring Vulnerable Communities',
  mission:
    'To reach out to vulnerable communities with basic education, community development strategies, counselling, and trauma healing services.',
  vision:
    'A resilient Plateau State and beyond where every child reads with confidence, every family recovers with dignity, and communities thrive in peace.',
  headOffice:
    'Jebbu Miango Reads Drive, Jebbu Miango Kpatenvie, Kpachudu, Bassa LGA, Plateau State, Nigeria',
  poBox: 'P.O. Box 2253, Jos, Plateau State, Nigeria',
  phone: '+234 916 290 7811',
  phoneHref: 'tel:+2349162907811',
  emailPrimary: 'info@claireaid.org',
  emailSecondary: 'claireaid.jmr@outlook.com',
  website: 'https://claireaid.org',
  foundedPilot: '2019',
  institutionalized: '2022',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/claireaidfoundation' },
    { label: 'Facebook', href: 'https://facebook.com/claireaidfoundation' },
    { label: 'X (Twitter)', href: 'https://x.com/claireaidngo' },
    { label: 'YouTube', href: 'https://youtube.com/@claireaidfoundation' },
  ],
};

export const IMPACT_METRICS = [
  {
    value: '3,000+',
    label: 'People Reached',
    detail: 'Individuals served through outreaches across vulnerable communities',
  },
  {
    value: '7 Years',
    label: 'Community Roots',
    detail: 'Serving Jebbu Miango since 2019; institutionalized RC 175906 in 2022',
  },
  {
    value: '6',
    label: 'Core Programs',
    detail: 'Literacy, community library, trauma healing, scholarships, and relief',
  },
  {
    value: '3',
    label: 'UN SDG Pillars',
    detail: 'SDG 1 No Poverty, SDG 3 Well-being, SDG 4 Quality Education',
  },
];

export const SDG_PILLARS = [
  {
    code: 'SDG 1',
    title: 'No Poverty',
    description:
      'Delivering direct humanitarian relief, non-food items (NFIs), and sustainable family support to vulnerable households facing displacement and economic hardship.',
  },
  {
    code: 'SDG 3',
    title: 'Good Health & Well-being',
    description:
      'Facilitating structured trauma healing circles, grief counselling for widows, and community mental health support across conflict-affected settlements.',
  },
  {
    code: 'SDG 4',
    title: 'Quality Education',
    description:
      'Operating weekly rural literacy classes, constructing the Jebbu Miango Community Library, and awarding academic scholarships.',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'jebbu-miango-reads',
    index: '01',
    title: 'Jebbu Miango Reads (JMR)',
    subtitle: 'Flagship Weekly Rural Literacy & Community Library Initiative',
    category: 'Education',
    sdg: 'SDG 4 · Quality Education',
    location: 'Jebbu Miango, Bassa LGA',
    lead: 'Butbyen Apollos',
    schedule: 'Weekly term sessions · Saturdays & After-School',
    impactMetric: 'Hundreds of children learning weekly since 2019',
    image: ORIGINAL_IMAGES.heroSlide2,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    imageAlt: 'Children and teenagers learning to read in Jebbu Miango',
    summary:
      'Born in 2019 as our founding pilot project, Jebbu Miango Reads equips primary-age children and teenagers in rural Bassa LGA with phonics, reading fluency, mentorship, and our upcoming Community Library & Learning Resource Center.',
    overview: [
      'Jebbu Miango Reads (JMR) began in 2019 as a children’s club and community reading effort along Jebbu Miango Reads Drive in Kpachudu. It bridges critical literacy gaps for rural children whose schooling has been disrupted by economic strain and regional insecurity.',
      'Each week during school terms, volunteer educators and child-protection officers gather learners in structured age cohorts. Beyond weekly classes, our ongoing capital project is constructing the Jebbu Miango Reads Community Library and Learning Resource Center.',
    ],
    objectives: [
      'Build foundational English literacy, comprehension, and numeracy through informal education.',
      'Construct and equip the Jebbu Miango Reads Community Library and Learning Resource Center.',
      'Provide safe, child-protected mentorship spaces led by trained local youth volunteers.',
    ],
    milestones: [
      'Continuous termly operations serving children across Jebbu Miango and surrounding villages since 2019.',
      'Ongoing fundraising for weekly JMR classes and the permanent Community Library construction.',
      'Community Stakeholders Engagement on Child Welfare uniting parents, elders, and teachers.',
    ],
  },
  {
    slug: 'a-claire-christmas',
    index: '02',
    title: 'A Claire Christmas',
    subtitle: 'Annual Community Peace, Shared Meals & Holiday Outreach',
    category: 'Relief & Outreach',
    sdg: 'SDG 1 · No Poverty & Peacebuilding',
    location: 'Jos & Bassa Communities, Plateau State',
    lead: 'Nenkinan Deshi',
    schedule: 'Annual · December Community Gathering',
    impactMetric: '1,000+ children celebrated with meals, gifts & unity',
    image: ORIGINAL_IMAGES.heroSlide1,
    fallbackImage: '/src/assets/images/program_christmas_1796870490491.jpg',
    imageAlt: 'Children celebrating together during Claire Aid Foundation community outreach',
    summary:
      'Formerly known as A Jebbu Christmas, this annual gathering brings children from diverse ethnic and religious backgrounds together to share hot meals, gifts, music, and communal joy.',
    overview: [
      'In communities healing from cycles of division and economic hardship, shared celebration is a quiet act of peacebuilding. A Claire Christmas invites children across Plateau State—regardless of background—into an open courtyard filled with warmth, games, storytelling, and dignity.',
      'Supported by individual donors and local partners, volunteers prepare hot meals, pack curated holiday gift boxes containing clothing and educational essentials, and host family-friendly festivities that anchor hope at the close of each year.',
    ],
    objectives: [
      'Foster cross-community unity and peaceful coexistence among children and families.',
      'Ensure vulnerable children experience warmth, nutritious festive meals, and tangible gifts.',
      'Mobilize young volunteers across Jos in hands-on community hospitality.',
    ],
    milestones: [
      'Expanded from a single-village gathering in Jebbu Miango into a multi-community annual tradition.',
      'Distributed thousands of hot meals, seasonal clothing items, and learning starter kits.',
    ],
  },
  {
    slug: 'trauma-healing',
    index: '03',
    title: 'Trauma Healing & Counselling',
    subtitle: 'Psychosocial Recovery Circles & Widows Support',
    category: 'Healing & Care',
    sdg: 'SDG 3 · Good Health & Well-being',
    location: 'Bassa LGA & Rural Plateau Settlements',
    lead: 'Kangyang Gana & Program Team',
    schedule: 'Ongoing Cohort Circles · Monthly Outreach',
    impactMetric: 'Structured recovery cohorts for widows & displaced families',
    image: ORIGINAL_IMAGES.traumaWidows2026,
    fallbackImage: '/src/assets/images/program_trauma_healing_1796870490502.jpg',
    imageAlt: 'Trauma healing outreach session for widows organized by Claire Aid Foundation',
    summary:
      'Community-led counselling groups, grief recovery workshops, and family life development sessions helping widows and survivors of violence rebuild emotional stability.',
    overview: [
      'Material relief alone cannot mend the invisible wounds left by localized conflict and sudden bereavement. Claire Aid Foundation embeds trauma-informed care directly within rural communities, meeting widows, mothers, and adolescents in trusted local settings.',
      'Through guided listening circles, trained facilitators walk participants through structured grief processing, peer solidarity, and family resilience practices—restoring agency without clinical stigma.',
    ],
    objectives: [
      'Create confidential, compassionate spaces for widows and trauma survivors to process grief.',
      'Equip community caregivers with trauma-sensitive listening and Child Protection Network skills.',
      'Integrate psychosocial care with Family Life Development workshops.',
    ],
    milestones: [
      'Hosted dedicated Trauma Healing for Widows cohorts in August 2026 and preceding cycles.',
      'Integrated Child Protection Network safeguards across every outreach location.',
    ],
  },
  {
    slug: 'relief-outreach',
    index: '04',
    title: 'Relief & NFI Distributions',
    subtitle: 'Rapid Humanitarian Aid & Essential Non-Food Items',
    category: 'Relief & Outreach',
    sdg: 'SDG 1 · No Poverty',
    location: 'Conflict-Affected Wards, Plateau State',
    lead: 'Precious Gokum',
    schedule: 'Rapid Response & Seasonal Drives',
    impactMetric: 'Direct family NFI packs & food staples delivered on-site',
    image: ORIGINAL_IMAGES.homeFeature,
    fallbackImage: '/src/assets/images/program_relief_outreach_1796870489174.jpg',
    imageAlt: 'Claire Aid Foundation volunteers serving rural communities during field outreach',
    summary:
      'Targeted distribution of food staples, hygiene supplies, bedding, and essential Non-Food Items (NFIs) to displaced households and vulnerable rural families.',
    overview: [
      'When displacement or seasonal shocks strike rural Plateau communities, rapid last-mile delivery makes the difference between crisis and stability. Working alongside wider humanitarian networks, our field officers verify household needs directly on the ground.',
      'Relief drives prioritize widowed households, families with young children, and elderly residents—delivering clean hygiene kits, grains, blankets, and school backpacks with transparent accountability.',
    ],
    objectives: [
      'Deliver timely food and Non-Food Items (NFIs) to displaced and crisis-affected households.',
      'Maintain direct, dignified distribution logs verified by field officers.',
      'Coordinate with partner NGOs to prevent duplication and reach isolated hamlets.',
    ],
    milestones: [
      'Executed multi-ward NFI and food relief distributions across Plateau State.',
      'Maintained transparent donor reporting and verified recipient logs.',
    ],
  },
  {
    slug: 'caf-scholars',
    index: '05',
    title: 'CAF Scholars Program',
    subtitle: 'Academic Sponsorships, Tuition & School Supply Grants',
    category: 'Education',
    sdg: 'SDG 4 · Quality Education',
    location: 'Jos & Bassa LGA Schools',
    lead: 'Emmanuel Bot',
    schedule: 'Academic Term Cycles · Annual Cohort',
    impactMetric: 'Multi-term tuition & exam support for promising students',
    image: ORIGINAL_IMAGES.projectScholars,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    imageAlt: 'Rural students participating in Claire Aid educational programs',
    summary:
      'Targeted educational scholarships covering school fees, uniforms, textbooks, and examination registrations for talented children facing financial barriers.',
    overview: [
      'For many children emerging from Jebbu Miango Reads, the greatest obstacle is not ability—it is the sudden loss of household income that forces bright students out of formal school.',
      'The CAF Scholars Program bridges that gap by pairing tuition sponsorships with ongoing academic check-ins, textbook provision, and mentorship from our Research and Development team.',
    ],
    objectives: [
      'Prevent school dropout among orphaned and economically vulnerable children.',
      'Fund full academic term fees, uniforms, and core learning materials.',
      'Track termly attendance and academic progress with parents and local school heads.',
    ],
    milestones: [
      'Supported dedicated cohorts of primary and secondary scholars across Plateau State.',
      'Connected top JMR literacy learners directly into formal scholarship pathways.',
    ],
  },
  {
    slug: 'summer-schools',
    index: '06',
    title: 'Summer School Camps',
    subtitle: 'Holiday Learning Intensives & Youth Mentorship',
    category: 'Education',
    sdg: 'SDG 4 · Quality Education',
    location: 'Miango & Partner Campuses',
    lead: 'Bamaiyi Bitrus & Partner Leads',
    schedule: 'Long Vacation · Multi-Week Intensive',
    impactMetric: 'Joint multi-week camps with Arm The Child Foundation',
    image: ORIGINAL_IMAGES.projectSummer,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    imageAlt: 'Claire Aid Foundation youth education and holiday enrichment sessions',
    summary:
      'Multi-week holiday enrichment camps combining literacy, creative arts, civic values, and mentorship—frequently delivered alongside partner organizations like Arm The Child Foundation.',
    overview: [
      'Long school breaks often result in steep learning loss for rural students without access to books or quiet study spaces. Our Summer School Camps keep young minds curious, supported, and engaged.',
      'Delivered in collaboration with allied nonprofits such as Arm The Child Foundation (ATCF), each multi-week camp blends core reading and math reinforcement with creative expression, teamwork, and practical life skills.',
    ],
    objectives: [
      'Eliminate holiday learning regression among rural primary and junior secondary students.',
      'Combine academic catch-up with storytelling, sports, and character formation.',
      'Strengthen cross-NGO collaboration across Plateau State.',
    ],
    milestones: [
      'Partnered with Arm The Child Foundation on multi-week rural summer education camps.',
      'Trained dozens of local youth facilitators in engaging camp pedagogy.',
    ],
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Kangyang Gana',
    role: 'Lead Coordinator & Founder',
    focus:
      'Co-initiated Jebbu Miango Reads in 2019 and guides overall institutional strategy, community relations, and trauma healing outreach.',
    initials: 'KG',
    image: 'https://claireaid.org/wp-content/uploads/2024/07/KG-Headshot-768x1152.jpg',
    fallbackImage: '/src/assets/images/passport_nenkinan_deshi_1796872109354.jpg',
  },
  {
    name: 'Bitrus Gana',
    role: 'Director of Finance',
    focus:
      'Oversees transparent stewardship, multi-currency donor accounting, compliance (RC 175906), and project budgeting.',
    initials: 'BG',
    image: 'https://claireaid.org/wp-content/uploads/2024/07/gildachomo23-31673989482706-768x960.jpg',
    fallbackImage: '/src/assets/images/passport_bitrus_gana_1796872108785.jpg',
  },
  {
    name: 'Emmanuel Bot',
    role: 'Director of Research & Development',
    focus:
      'Leads impact assessment, program design, curriculum evaluation, and strategic expansion for CAF Scholars.',
    initials: 'EB',
    image: 'https://claireaid.org/wp-content/uploads/2024/07/gildachomo23-91673989482709-768x960.jpg',
    fallbackImage: '/src/assets/images/passport_emmanuel_bot_1796872109274.jpg',
  },
  {
    name: 'Nenkinan Deshi',
    role: 'Director of Programs',
    focus:
      'Coordinates field execution across education, community engagement, and annual outreach initiatives.',
    initials: 'ND',
    image: 'https://claireaid.org/wp-content/uploads/2024/09/IMG_1625-3gildachomo-768x1112.jpg',
    fallbackImage: '/src/assets/images/passport_nenkinan_deshi_1796872109354.jpg',
  },
  {
    name: 'Balpolam Idi',
    role: 'Branding & Storytelling',
    focus:
      'Shapes visual identity, documentary narratives, and authentic community reporting across digital channels.',
    initials: 'BI',
    image: 'https://claireaid.org/wp-content/uploads/2024/07/1714422392008.jpeg',
    fallbackImage: '/src/assets/images/passport_balpolam_idi_1796872111506.jpg',
  },
  {
    name: 'Butbyen Apollos',
    role: 'JMR Manager & Child Protection Officer',
    focus:
      'Directs weekly Jebbu Miango Reads cohorts and enforces child safeguarding standards across every learning space.',
    initials: 'BA',
    image: 'https://claireaid.org/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-11-at-21.25.12_c86538c2-768x854.jpg',
    fallbackImage: '/src/assets/images/passport_butbyen_apollos_1796872110321.jpg',
  },
  {
    name: 'Precious Gokum',
    role: 'Project Officer',
    focus:
      'Manages on-the-ground logistics, beneficiary verification, and relief outreach coordination.',
    initials: 'PG',
    image: 'https://claireaid.org/wp-content/uploads/2024/09/IMG_1607-1gildachomo-747x1024.jpg',
    fallbackImage: '/src/assets/images/passport_precious_gokum_1796872110304.jpg',
  },
  {
    name: 'Bamaiyi Bitrus',
    role: 'Project & Media Officer',
    focus:
      'Supports project delivery alongside field photography, media documentation, and volunteer coordination.',
    initials: 'BB',
    image: 'https://claireaid.org/wp-content/uploads/2024/09/IMG_1617-2gildachomo-768x1132.jpg',
    fallbackImage: '/src/assets/images/passport_balpolam_idi_1796872111506.jpg',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '2019',
    title: 'Jebbu Miango Reads Pilot',
    description:
      'Bitrus and Kangyang Gana launch an informal weekly reading club for children in the Jebbu Miango community, sparking a grassroots movement for rural literacy.',
  },
  {
    year: '2020–2021',
    title: 'Expanding Community Care',
    description:
      'Beyond literacy, the initiative begins hosting annual holiday outreaches ("A Jebbu Christmas") and emergency support as rural families confront displacement and school disruptions.',
  },
  {
    year: 'Early 2022',
    title: 'Official Registration (RC 175906)',
    description:
      'Formally institutionalized as Claire Aid Foundation with an executive board, multi-currency institutional governance, and alignment with UN SDGs 1, 3, and 4.',
  },
  {
    year: '2023–2024',
    title: 'Trauma Healing, Scholars & Library Drive',
    description:
      'Launches structured widows trauma healing cohorts, CAF Scholars sponsorships, joint summer camps with Arm The Child Foundation, and the Jebbu Miango Community Library initiative.',
  },
  {
    year: '2025–2026',
    title: 'Scaling Sustainable Impact',
    description:
      'Crossing 3,000+ community members reached through child welfare stakeholder engagements, widows trauma healing cohorts, and year-round literacy in Bassa LGA.',
  },
];

export const STORIES: StoryItem[] = [
  {
    slug: 'jebbu-miango-stakeholders-engagement-september-2026',
    title: 'Jebbu Miango Community Stakeholders Engagement on Child Welfare',
    category: 'Community',
    date: 'September 2026',
    readTime: '4 min read',
    author: 'Claire Aid Field Desk',
    location: 'Jebbu Miango, Bassa LGA',
    image: ORIGINAL_IMAGES.stakeholders2026,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    imageAlt: 'Community stakeholders dialogue on child welfare in Jebbu Miango',
    deck: '“We are unable to handle our children,” a community member shared—sparking an honest dialogue among parents, elders, and child-welfare advocates.',
    pullQuote:
      'Sustainable child welfare begins when parents, community leaders, and educators sit at the same table to listen before prescribing solutions.',
    body: [
      'In September 2026, Claire Aid Foundation convened parents, community elders, and Family Life Development facilitators in Jebbu Miango for a candid stakeholder engagement focused on child welfare and household resilience.',
      'The conversation opened around an urgent confession heard across rural households: families navigating economic pressure and post-crisis fatigue often feel overwhelmed in guiding adolescents and keeping children consistently in school.',
      'Through collaborative workshops led by our Child Protection and Family Life Development teams, participants explored practical parenting support, safeguarding structures, and how weekly Jebbu Miango Reads sessions anchor safe mentorship for young people.',
      'The engagement laid concrete groundwork for ongoing community-owned child protection committees across Kpachudu and neighboring settlements.',
    ],
  },
  {
    slug: 'trauma-healing-for-widows-august-2026',
    title: 'Trauma Healing for Widows – August 2026',
    category: 'Field Report',
    date: 'August 2026',
    readTime: '5 min read',
    author: 'Kangyang Gana',
    location: 'Bassa LGA, Plateau State',
    image: ORIGINAL_IMAGES.traumaWidows2026,
    fallbackImage: '/src/assets/images/program_trauma_healing_1796870490502.jpg',
    imageAlt: 'Widows participating in Claire Aid Foundation trauma healing workshop',
    deck: 'What is the hardest part of surviving a loss? Inside our August 2026 trauma healing outreach supporting rural widows with care and community solidarity.',
    pullQuote:
      'Healing begins the moment grief is spoken aloud in a circle that refuses to rush you past your pain.',
    body: [
      'Across rural Plateau State, mothers and widows carry the heaviest quiet burden of prolonged community crises—navigating sudden loss while keeping households fed and children in school.',
      'In August 2026, Claire Aid Foundation alongside our partner network gathered widows for an intensive Trauma Healing outreach centered on the hardest questions of surviving loss.',
      'Guided by trained facilitators, sessions combined structured grief reflection, peer encouragement, and practical Family Life Development discussions—allowing participants to share openly in a stigma-free setting.',
      'Participants left not only lighter in spirit, but linked to one another as a steady mutual-support circle welcoming newly bereaved neighbors into ongoing care.',
    ],
  },
  {
    slug: 'jebbu-miango-reads-term-resumption',
    title: 'Back to the Books: Weekly Literacy & Community Library Drive',
    category: 'Education',
    date: 'July 2026',
    readTime: '4 min read',
    author: 'Balpolam Idi',
    location: 'Jebbu Miango, Bassa LGA',
    image: ORIGINAL_IMAGES.ongoingEducation,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    imageAlt: 'Children smiling during weekly Jebbu Miango Reads informal classes',
    deck: 'How weekly reading circles, child-safe mentorship, and our Community Library construction project are expanding learning access across Bassa LGA.',
    pullQuote:
      'When a child who hesitated over three-letter words reads an entire story aloud to her peers, the whole room leans forward.',
    body: [
      'Every week along Jebbu Miango Reads Drive, volunteers gather primary-age learners for structured phonics, storytelling, and guided reading practice.',
      'Under the supervision of JMR Manager and Child Protection Officer Butbyen Apollos, sessions pair reading placements with character mentorship and free exercise supplies so no child is turned away.',
      'Alongside weekly instruction, Claire Aid Foundation is advancing the construction of the Jebbu Miango Reads Community Library and Learning Resource Center—giving rural students a permanent home for books and quiet study.',
    ],
  },
  {
    slug: 'a-claire-christmas-peace-gathering',
    title: 'A Shared Table in Plateau: Inside A Claire Christmas',
    category: 'Outreach',
    date: 'December 2025',
    readTime: '5 min read',
    author: 'Nenkinan Deshi',
    location: 'Jos & Bassa LGA',
    image: ORIGINAL_IMAGES.heroSlide1,
    fallbackImage: '/src/assets/images/program_christmas_1796870490491.jpg',
    imageAlt: 'Children gathered together for A Claire Christmas outreach',
    deck: 'Bringing children from diverse ethnic and religious backgrounds together for hot meals, wrapped gifts, and a day of unhurried peace.',
    pullQuote:
      'Joy is not an afterthought in humanitarian work; for a child growing up amid uncertainty, a day of safety and celebration restores belonging.',
    body: [
      'What started years ago as a neighborhood gathering known as A Jebbu Christmas has grown into one of Claire Aid Foundation’s most anticipated days of the calendar.',
      'Volunteers arrange serving tables, string banners, and welcome children arriving from neighboring settlements across Bassa LGA and Jos for hot meals, gifts, and shared celebration.',
      'Each edition is funded by friends of the foundation and diaspora supporters whose generosity turns modest contributions into lasting communal memory.',
    ],
  },
  {
    slug: 'together-for-jebbu-summer-camp-atcf',
    title: 'Reaching 3,000+ Community Members Through Grassroots Volunteering',
    category: 'Field Report',
    date: 'June 2026',
    readTime: '3 min read',
    author: 'Emmanuel Bot',
    location: 'Plateau State',
    image: ORIGINAL_IMAGES.homeFeature,
    fallbackImage: '/src/assets/images/program_relief_outreach_1796870489174.jpg',
    imageAlt: 'Claire Aid Foundation volunteers conducting community outreach',
    deck: 'Reflecting on seven years since our 2019 pilot—from informal reading lessons to multi-ward NFI relief, scholarships, and volunteer leadership.',
    pullQuote:
      'When grassroots volunteers pool care, accountability, and persistence, rural communities gain lasting local capacity.',
    body: [
      'Since launching in 2019, Claire Aid Foundation has reached over 3,000 individuals through literacy classes, holiday outreaches, trauma healing cohorts, and direct relief distributions.',
      'Partnering with organizations like Arm The Child Foundation (ATCF) and local community leaders allows our team to multiply classroom reach while maintaining rigorous safeguarding and transparency.',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Claire Aid Outreach & Joy',
    category: 'Seasonal',
    location: 'Plateau State',
    year: '2023',
    caption: 'Fig. 1 — Hero outreach photograph featured on claireaid.org showcasing community joy and connection.',
    image: ORIGINAL_IMAGES.heroSlide1,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    aspect: '16:9',
  },
  {
    id: 'gal-02',
    title: 'Jebbu Miango Reads Pilot Sessions',
    category: 'Literacy',
    location: 'Jebbu Miango, Bassa LGA',
    year: '2023',
    caption: 'Fig. 2 — Early reading circles from our flagship Jebbu Miango Reads pilot project.',
    image: ORIGINAL_IMAGES.heroSlide2,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    aspect: '16:9',
  },
  {
    id: 'gal-03',
    title: 'Volunteer Field Engagement',
    category: 'Relief',
    location: 'Bassa LGA, Plateau State',
    year: '2023',
    caption: 'Fig. 3 — Volunteers collaborating directly with rural households and youth.',
    image: ORIGINAL_IMAGES.homeFeature,
    fallbackImage: '/src/assets/images/program_relief_outreach_1796870489174.jpg',
    aspect: '4:3',
  },
  {
    id: 'gal-04',
    title: 'Informal Education Classes',
    category: 'Literacy',
    location: 'Jebbu Miango',
    year: '2024',
    caption: 'Fig. 4 — Weekly Jebbu Miango Reads learners engaged in informal education classes.',
    image: ORIGINAL_IMAGES.ongoingEducation,
    fallbackImage: '/src/assets/images/program_literacy_1796870488336.jpg',
    aspect: '4:3',
  },
  {
    id: 'gal-05',
    title: 'Community Library Resource Center',
    category: 'Literacy',
    location: 'Jebbu Miango Reads Drive',
    year: '2024',
    caption: 'Fig. 5 — Ongoing development of the Jebbu Miango Community Library and Learning Resource Center.',
    image: ORIGINAL_IMAGES.ongoingLibrary,
    fallbackImage: '/src/assets/images/hero_jebbu_reads_1796870487953.jpg',
    aspect: '4:3',
  },
  {
    id: 'gal-06',
    title: 'Child Welfare Stakeholders Forum',
    category: 'Healing',
    location: 'Jebbu Miango',
    year: '2026',
    caption: 'Fig. 6 — September 2026 Jebbu Miango Community Stakeholders Engagement on Child Welfare.',
    image: ORIGINAL_IMAGES.stakeholders2026,
    fallbackImage: '/src/assets/images/program_trauma_healing_1796870490502.jpg',
    aspect: '4:3',
  },
  {
    id: 'gal-07',
    title: 'Trauma Healing for Widows',
    category: 'Healing',
    location: 'Plateau State',
    year: '2026',
    caption: 'Fig. 7 — August 2026 Trauma Healing workshop supporting bereaved mothers and widows.',
    image: ORIGINAL_IMAGES.traumaWidows2026,
    fallbackImage: '/src/assets/images/program_trauma_healing_1796870490502.jpg',
    aspect: '4:3',
  },
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    currency: 'NGN',
    label: 'Nigerian Naira (Local Transfers)',
    symbol: '₦',
    accountNumber: '1223752411',
    bankName: 'Zenith Bank Plc',
    accountName: 'Claire Aid Foundation',
    swiftNote: 'Direct domestic Naira bank transfer (NIP / Instant Transfer)',
  },
  {
    currency: 'USD',
    label: 'US Dollars (Domiciliary)',
    symbol: '$',
    accountNumber: '5072867289',
    bankName: 'Zenith Bank Plc',
    accountName: 'Claire Aid Foundation',
    swiftNote: 'USD wire & international domiciliary transfers',
  },
  {
    currency: 'GBP',
    label: 'British Pounds (Domiciliary)',
    symbol: '£',
    accountNumber: '5060807932',
    bankName: 'Zenith Bank Plc',
    accountName: 'Claire Aid Foundation',
    swiftNote: 'GBP international domiciliary transfers',
  },
  {
    currency: 'EUR',
    label: 'Euros (Domiciliary)',
    symbol: '€',
    accountNumber: '5080657399',
    bankName: 'Zenith Bank Plc',
    accountName: 'Claire Aid Foundation',
    swiftNote: 'EUR international domiciliary transfers',
  },
];

export const IMPACT_TIERS: Record<
  'NGN' | 'USD' | 'GBP' | 'EUR',
  { amounts: number[]; descriptions: Record<number, string> }
> = {
  NGN: {
    amounts: [10000, 25000, 50000, 150000],
    descriptions: {
      10000: 'Equips 4 Jebbu Miango Reads learners with workbooks, pencils, and term readers.',
      25000: 'Provides hygiene kits and warm festive meals for 10 children during A Claire Christmas.',
      50000: 'Supports weekly JMR classes and bricks toward the Community Library Resource Center.',
      150000: 'Funds a community trauma healing workshop cohort and NFI relief packs for 5 families.',
    },
  },
  USD: {
    amounts: [25, 50, 120, 300],
    descriptions: {
      25: 'Supplies phonics workbooks and writing kits for 8 rural primary learners.',
      50: 'Provides holiday meals and gift packages for 15 children at A Claire Christmas.',
      120: 'Sponsors a CAF Scholar’s termly tuition, uniform, and core textbooks.',
      300: 'Underwrites a rural widows trauma healing cohort and family relief packages.',
    },
  },
  GBP: {
    amounts: [20, 45, 100, 250],
    descriptions: {
      20: 'Supplies phonics workbooks and writing kits for 8 rural primary learners.',
      45: 'Provides holiday meals and gift packages for 15 children at A Claire Christmas.',
      100: 'Sponsors a CAF Scholar’s termly tuition, uniform, and core textbooks.',
      250: 'Underwrites a rural widows trauma healing cohort and family relief packages.',
    },
  },
  EUR: {
    amounts: [25, 50, 110, 280],
    descriptions: {
      25: 'Supplies phonics workbooks and writing kits for 8 rural primary learners.',
      50: 'Provides holiday meals and gift packages for 15 children at A Claire Christmas.',
      110: 'Sponsors a CAF Scholar’s termly tuition, uniform, and core textbooks.',
      280: 'Underwrites a rural widows trauma healing cohort and family relief packages.',
    },
  },
};
