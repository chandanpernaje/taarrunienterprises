/**
 * Resolves paths inside `src/assets/` respecting Vite's `BASE_URL` for root and subpath deployments.
 */
export const assetPath = (relativeFromAssets: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}src/assets/${relativeFromAssets.replace(/^\/+/, '')}`;
};

const clientLogo = (filename: string): string => assetPath(`images/clients/${filename}`);

export interface SubService {
  title: string;
  summary: string;
  details: string[];
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent: 'green' | 'red';
  tags: string[];
  description: string;
  subServices: SubService[];
}

export interface MegaMenuColumn {
  title: string;
  accentColor: string;
  links: {
    label: string;
    pillarId: string;
    subTitle?: string;
  }[];
}

export type FeaturedPortfolioCategory =
  | 'Website Designing'
  | 'SEO / Digital Marketing'
  | 'Application Development';

export interface PortfolioItem {
  id: string;
  title: string;
  category: FeaturedPortfolioCategory;
  subtitle: string;
  description: string;
  image: string;
  isWide?: boolean;
}

export interface GrowthStage {
  step: string;
  stageTitle: string;
  summary: string;
  focusAreas: string[];
}

export interface ClientBrand {
  name: string;
  logo: string;
  featured?: boolean;
}

export interface Testimonial {
  name: string;
  designation: string;
  quote: string;
}

export interface OfficeLocation {
  label: string;
  address: string;
  phones: string[];
  email: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CareerOpening {
  role: string;
  positions: number;
  summary: string;
  emailSubject: string;
}

export interface BlogArticle {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const ALL_INDIA_BRANDING_URL = 'https://allindiabranding.com/';

export const HERO_SPECIALTIES = [
  'Marketing Solutions',
  'IT Solutions',
] as const;

export const GROWTH_STORY_STAGES: GrowthStage[] = [
  {
    step: '01',
    stageTitle: 'Start Your Business',
    summary: 'Establish your business with the right digital foundation.',
    focusAreas: ['Website Designing', 'CMS Foundation', 'Brand Collateral'],
  },
  {
    step: '02',
    stageTitle: 'Grow Your Business',
    summary: 'Expand your reach through marketing and IT solutions.',
    focusAreas: ['SEO & SEM', 'Digital & Social Marketing', 'E-Commerce'],
  },
  {
    step: '03',
    stageTitle: 'Enterprise Level',
    summary: 'Build, scale and strengthen your business for long-term growth.',
    focusAreas: ['Web Applications', 'Application Development', 'Custom Software'],
  },
];

export const MEGA_MENU_COLUMNS: MegaMenuColumn[] = [
  {
    title: 'Marketing Solutions',
    accentColor: '#2E6F56',
    links: [
      {
        label: 'Website Designing',
        pillarId: 'marketing',
        subTitle: 'Digital Marketing & Website Designing',
      },
      {
        label: 'SEO / SEM',
        pillarId: 'marketing',
        subTitle: 'Search Engine Optimization (SEO) & SEM',
      },
      {
        label: 'Digital Marketing',
        pillarId: 'marketing',
        subTitle: 'Digital Marketing & Website Designing',
      },
      {
        label: 'Traditional / Offline Marketing',
        pillarId: 'marketing',
        subTitle: 'Traditional / Offline Marketing & Print Media',
      },
      {
        label: 'Print Media',
        pillarId: 'marketing',
        subTitle: 'Traditional / Offline Marketing & Print Media',
      },
    ],
  },
  {
    title: 'IT Solutions',
    accentColor: '#234E70',
    links: [
      {
        label: 'Web Application Development',
        pillarId: 'it-solutions',
        subTitle: 'Web Application & Application Development',
      },
      {
        label: 'Application Development',
        pillarId: 'it-solutions',
        subTitle: 'Web Application & Application Development',
      },
      {
        label: 'CMS Development',
        pillarId: 'it-solutions',
        subTitle: 'CMS & E-Commerce Website Development',
      },
      {
        label: 'E-Commerce Development',
        pillarId: 'it-solutions',
        subTitle: 'CMS & E-Commerce Website Development',
      },
      {
        label: 'Custom Software Development',
        pillarId: 'it-solutions',
        subTitle: 'Custom Software Development',
      },
    ],
  },
];

export const TAARRUNI_ABOUT = {
  headline: 'Incorporated in 2005 at Bangalore, India.',
  lead: 'Taarruni Design Solutions (TDS) is a Marketing Solutions and IT Solutions company helping businesses establish, grow, and scale to enterprise level.',
  paragraphs: [
    'Incorporated in 2005 at Bangalore, India, Taarruni Design Solutions delivers focused solutions across Website Designing, Digital Marketing, Search Engine Optimization (SEO), Search Engine Marketing (SEM), Social Media Marketing, and Traditional & Print Media.',
    'Alongside our marketing practice, our specialized IT Solutions team builds scalable Web Applications, CMS Websites, E-Commerce platforms, and Custom Software tailored to businesses moving from startup launch to enterprise scale.',
    'Guided by professionals trained from IIM Bangalore, IAMAI, and premier institutions, we partner with clients across India as well as international markets including the USA, UAE, Muscat, Russia, and the UK.',
  ],
  approvedAchievement: {
    value: '1,000+',
    label: 'Websites / Web Applications Delivered Across the World',
  },
  highlights: [
    {
      value: '1,000+',
      label: 'Websites / Web Applications Delivered Across the World',
    },
    {
      value: '2005',
      label: 'Year Incorporated in Bangalore, India',
    },
    {
      value: '02',
      label: 'Core Divisions: Marketing & IT Solutions',
    },
    {
      value: 'Global',
      label: 'Clients Across India, USA, UAE, UK & More',
    },
  ],
  accordions: [
    {
      title: 'Company History',
      body: 'Incorporated in 2005 at Bangalore, India, Taarruni Design Solutions built a strong track record delivering websites, web applications, and marketing campaigns across domestic and international markets with strict quality standards and timely execution.',
    },
    {
      title: 'Our Team & Leadership',
      body: 'Guided by professionals trained from IIM Bangalore, IAMAI, and premier institutions, our marketing strategists, designers, and software developers combine technical engineering with clear business focus.',
    },
    {
      title: 'What We Do',
      body: 'We reject cookie-cutter templates. From initial website designing and digital marketing to custom web applications, e-commerce, and enterprise software, we help businesses start strong, grow steadily, and scale sustainably.',
    },
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Requirement Audit',
    description:
      'We analyze your business stage, target audience, competitive landscape, and technical requirements to establish the right digital roadmap.',
  },
  {
    step: '02',
    title: 'Strategy & Information Architecture',
    description:
      'Our IIM-B & IAMAI-trained strategists structure website sitemaps, SEO/SEM keyword roadmaps, conversion funnels, and application architecture.',
  },
  {
    step: '03',
    title: 'Creative Design & Prototyping',
    description:
      'Custom website UI/UX, brand collateral, and print layouts crafted specifically around your audience—never generic templates.',
  },
  {
    step: '04',
    title: 'Engineering & Campaign Execution',
    description:
      'Full-stack Web Application, CMS, E-Commerce, and Custom Software engineering paired with SEO, SEM, and multi-channel marketing activation.',
  },
  {
    step: '05',
    title: 'QA, Launch & Continuous Scaling',
    description:
      'Cross-device quality assurance, performance optimization, analytics tracking, and ongoing technical & marketing support as you reach enterprise scale.',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    role: 'UI Developer',
    positions: 1,
    summary:
      'Craft responsive, high-performance websites and web application interfaces with modern HTML, CSS, JavaScript/React, and meticulous attention to typography and motion.',
    emailSubject: 'UI Developer Position',
  },
  {
    role: 'PHP / Full-Stack Developer',
    positions: 1,
    summary:
      'Build scalable web applications, CMS workflows, e-commerce backends, and custom software alongside product engineering teams.',
    emailSubject: 'PHP Developer Position',
  },
  {
    role: 'Sales Executive',
    positions: 2,
    summary:
      'Partner with growing businesses and enterprise clients to scope website designing, digital marketing, and IT application engagements.',
    emailSubject: 'Sales Executive Position',
  },
  {
    role: 'Marketing Manager — Social Media & SEO',
    positions: 1,
    summary:
      'Lead digital campaigns, content calendars, SEO/SEM reporting, and measurable acquisition across B2B and consumer accounts.',
    emailSubject: 'Marketing Manager - Social Media',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: 'Digital Marketing Trends You Cannot Ignore',
    category: 'Marketing Solutions',
    summary:
      'How integrated SEO, high-intent landing pages, and consistent brand messaging turn website traffic into qualified leads.',
    highlights: [
      'Align organic SEO with measurable SEM conversion funnels',
      'Design mobile-first landing pages with fast load performance',
      'Combine digital visibility with targeted traditional outreach',
    ],
  },
  {
    title: 'Bringing Your Business Online Without Costly Mistakes',
    category: 'IT Solutions',
    summary:
      'Why choosing the right CMS architecture, payment gateway setup, and scalable hosting saves maintenance overhead as you grow.',
    highlights: [
      'Empower non-technical teams with clean CMS publishing',
      'Integrate reliable domestic and international payment gateways',
      'Build structured data and technical SEO from day one',
    ],
  },
  {
    title: 'From Starter Website to Custom Enterprise Application',
    category: 'Application Development',
    summary:
      'How businesses evolve from foundational websites into integrated web applications, automated workflows, and custom software.',
    highlights: [
      'Start with a clean, fast digital foundation built for clarity',
      'Add CMS, e-commerce, and portal workflows as demand grows',
      'Scale into custom software tailored for enterprise operations',
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'marketing',
    index: '01',
    title: 'Marketing Solutions',
    tagline: 'Website Designing, Digital & Social Media Marketing, SEO/SEM & Print Media',
    accent: 'green',
    tags: ['Website Designing', 'SEO / SEM', 'Digital & Offline Marketing'],
    description:
      'Establish a high-credibility brand presence and reach your ideal customers through strategic website designing, search engine visibility, digital campaigns, and cohesive traditional & print collateral.',
    subServices: [
      {
        title: 'Digital Marketing & Website Designing',
        summary:
          'Custom-designed websites paired with digital and social media marketing strategies built to attract audiences, strengthen trust, and convert visitors.',
        details: [
          'Website Designing & Responsive Web Experiences',
          'Digital Marketing Strategy & Campaign Execution',
          'Social Media Marketing & Audience Engagement',
          'Landing Page Design & Email Marketing',
        ],
      },
      {
        title: 'Search Engine Optimization (SEO) & SEM',
        summary:
          'Organic search engineering and targeted Search Engine Marketing (SEM) designed to capture high-intent searches across local and global markets.',
        details: [
          'Search Engine Optimization (SEO) — On-Page & Technical Audits',
          'Search Engine Marketing (SEM) & Paid Search Campaigns',
          'Keyword Strategy, Analytics & Conversion Tracking',
          'Sustainable Ranking Growth & Lead Generation',
        ],
      },
      {
        title: 'Traditional / Offline Marketing & Print Media',
        summary:
          'Thoughtfully designed offline marketing and print media promotional materials that keep your brand memorable across every physical touchpoint.',
        details: [
          'Traditional / Offline Marketing Campaigns',
          'Print Media Design (Brochures, 3-Fold Flyers & Newsletters)',
          'Catalogues, Corporate Stationery & Promotional Materials',
          'Brand Consistency Across Print & Digital Channels',
        ],
      },
    ],
  },
  {
    id: 'it-solutions',
    index: '02',
    title: 'IT Solutions',
    tagline: 'Web Applications, CMS, E-Commerce & Custom Software Development',
    accent: 'red',
    tags: ['Web Applications', 'CMS & E-Commerce', 'Custom Software'],
    description:
      'Specialized software architects and engineers building scalable web applications, flexible CMS sites, secure e-commerce storefronts, and custom software that power businesses from launch to enterprise scale.',
    subServices: [
      {
        title: 'Web Application & Application Development',
        summary:
          'End-to-end web application and business application engineering built for speed, reliability, and seamless user workflows.',
        details: [
          'Web Application Development & Interactive Client Portals',
          'Full-Lifecycle Application Development & API Integration',
          'Responsive UI Engineering & Cloud-Ready Architecture',
          'Ongoing Application Maintenance & Performance Scaling',
        ],
      },
      {
        title: 'CMS & E-Commerce Website Development',
        summary:
          'Easy-to-manage CMS websites and robust B2B/B2C e-commerce stores enabling effortless updates and 24/7 secure online transactions.',
        details: [
          'CMS Website Development (WordPress, Custom & Headless CMS)',
          'Password-Protected Admin Controls with Zero-Code Content Updates',
          'E-Commerce Website Development & Shopping Cart Customization',
          'PayPal, WorldPay & International Payment Gateway Integration',
        ],
      },
      {
        title: 'Custom Software Development',
        summary:
          'Tailored software solutions engineered around your exact operational workflows, data architecture, and long-term enterprise growth.',
        details: [
          'Custom Software Development for Business Operations',
          'Database Design (MySQL, MSSQL, Oracle) & Backend Engineering',
          'Workflow Automation & Enterprise System Integration',
          'Technical Evaluation & Scalable Architecture Consulting',
        ],
      },
    ],
  },
];

export const FEATURED_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'adarsh',
    title: 'Adarsh Foundation & Corporate Web Presence',
    category: 'Website Designing',
    subtitle: 'adarshfoundation.org · Responsive Web Design',
    description:
      'Custom website designing and accessible digital experience crafted for Adarsh Foundation alongside corporate, healthcare, and education websites.',
    image: assetPath('images/taarruni_web_showcase_1796106280661.jpg'),
    isWide: true,
  },
  {
    id: 'digital-sem',
    title: 'Digital Marketing, SEO & SEM Campaigns',
    category: 'SEO / Digital Marketing',
    subtitle: 'Amoolya, Maangalya, Manifest, Hamlin Harkins & RNSIT',
    description:
      'Integrated SEO, search engine marketing, social media campaigns, and print collateral supporting corporate, real estate, finance, and education clients.',
    image: assetPath('images/taarruni_digital_marketing_1796106284508.jpg'),
  },
  {
    id: 'app-development',
    title: 'Web Applications, CMS & E-Commerce Portals',
    category: 'Application Development',
    subtitle: 'Akka-2014, Amartech, Diqutech, Datron & Boardwise',
    description:
      'Custom web applications, CMS-managed sites, and scalable business platforms built for reliable domestic and international operations.',
    image: assetPath('images/taarruni_studio_showcase_1796106280748.jpg'),
  },
];

export const FULL_PORTFOLIO_DIRECTORY: {
  category: FeaturedPortfolioCategory;
  items: { name: string; detail: string; url?: string }[];
}[] = [
  {
    category: 'Website Designing',
    items: [
      { name: 'Adarsh', detail: 'adarshfoundation.org', url: 'https://adarshfoundation.org' },
      { name: 'Aarna Clinic', detail: 'aarnaclinic.com', url: 'https://aarnaclinic.com' },
      { name: 'Anen', detail: 'anen.in', url: 'https://anen.in' },
      { name: 'Bhoomika', detail: 'bhoomikahousing.net', url: 'https://bhoomikahousing.net' },
      { name: 'Bluesquareindia', detail: 'bluesquareindia.com', url: 'https://bluesquareindia.com' },
      { name: 'Corporate Leisure', detail: 'corporateleisure.co.in', url: 'https://corporateleisure.co.in' },
      { name: 'Deepthi Printers', detail: 'deepthiprinters.com', url: 'https://deepthiprinters.com' },
      { name: 'Idagunji', detail: 'idagunji.org', url: 'https://idagunji.org' },
      { name: 'Jana House of Children', detail: 'janahouseofchildren.com', url: 'https://janahouseofchildren.com' },
      { name: 'Justlaw', detail: 'justlaw.co.in', url: 'https://justlaw.co.in' },
      { name: 'Medhapuc', detail: 'medhapuc.com', url: 'https://medhapuc.com' },
      { name: 'Passionfruit', detail: 'passionfruitclinic.com', url: 'https://passionfruitclinic.com' },
      { name: 'Robert Weis', detail: 'robertweis.us', url: 'https://robertweis.us' },
      { name: 'Tanoti', detail: 'tanoti.co.in', url: 'https://tanoti.co.in' },
    ],
  },
  {
    category: 'SEO / Digital Marketing',
    items: [
      { name: 'Amoolya', detail: 'amoolyasystems.com', url: 'https://amoolyasystems.com' },
      { name: 'Digimaron', detail: 'digimaron.com', url: 'https://digimaron.com' },
      { name: 'Hamlin Harkins', detail: 'hamlinharkins.com', url: 'https://hamlinharkins.com' },
      { name: 'Maangalya', detail: 'maangalyadevelopers.com', url: 'https://maangalyadevelopers.com' },
      { name: 'Manifest', detail: 'manifestinvestments.co.in', url: 'https://manifestinvestments.co.in' },
      { name: 'Onam', detail: 'onamfragrances.com', url: 'https://onamfragrances.com' },
      { name: 'RNSIT', detail: 'rnsitmba.ac.in', url: 'https://rnsitmba.ac.in' },
      { name: 'RP Aromas', detail: 'rparomas.com', url: 'https://rparomas.com' },
    ],
  },
  {
    category: 'Application Development',
    items: [
      { name: 'Akka-2014', detail: 'www.akkaonline.org/2014/', url: 'https://www.akkaonline.org/2014/' },
      { name: 'Amartech', detail: 'amartech.org', url: 'https://amartech.org' },
      { name: 'Boardwise', detail: 'boardwise.biz', url: 'https://boardwise.biz' },
      { name: 'Datron', detail: 'datron.co.in', url: 'https://datron.co.in' },
      { name: 'Diqutech', detail: 'diqutech.com', url: 'https://diqutech.com' },
      { name: 'Laveena Engg', detail: 'laveenaengg.com', url: 'https://laveenaengg.com' },
      { name: 'Reichenbacher', detail: 'reichenbacher.co.in', url: 'https://reichenbacher.co.in' },
      { name: 'Safetechin', detail: 'safetechin.com', url: 'https://safetechin.com' },
      { name: 'Siddhi Kabel', detail: 'siddhikabel.com', url: 'https://siddhikabel.com' },
    ],
  },
];

export const HISTORICAL_PRINT_ARCHIVE: { name: string; detail: string }[] = [
  { name: 'Newsletter Design of EMRI', detail: 'Editorial Print Layout' },
  { name: '3-Fold Flyer Design of Sevakirana', detail: 'Corporate Flyer' },
  { name: 'Brochure Design of Ananyaa International School', detail: 'Institutional Brochure' },
  { name: 'Tent Design of Ananyaa International School', detail: 'Display Print' },
  { name: 'Brochure Design of Lincoln', detail: 'Industrial Catalogue' },
  { name: 'Ferns Estates & Resorts', detail: 'Brochure & Print Collateral' },
  { name: 'Graco & Broadcom', detail: 'Corporate Product Collateral' },
  { name: 'Unilever & Mapei', detail: 'Industrial Print Systems' },
];

export const CLIENT_ROSTER: ClientBrand[] = [
  { name: 'Dell', logo: clientLogo('dell.jpg'), featured: true },
  { name: 'KPMG', logo: clientLogo('kpmg.jpg'), featured: true },
  { name: 'Unilever', logo: clientLogo('uniliver.jpg'), featured: true },
  { name: 'MetLife', logo: clientLogo('metlife.jpg'), featured: true },
  { name: 'Havells', logo: clientLogo('havells.jpg'), featured: true },
  { name: 'Henkel', logo: clientLogo('henkel.jpg'), featured: true },
  { name: 'Indian Bank', logo: clientLogo('indian-bank.jpg'), featured: true },
  { name: 'Vijaya Bank', logo: clientLogo('vijaya-bank.jpg'), featured: true },
  { name: 'Doosan', logo: clientLogo('doosan.jpg'), featured: true },
  { name: 'Graco', logo: clientLogo('graco.jpg'), featured: true },
  { name: 'HiKOKI', logo: clientLogo('hikoki.jpg'), featured: true },
  { name: 'Lapp', logo: clientLogo('lapp.jpg'), featured: true },
  { name: 'Mapei', logo: clientLogo('mapei.jpg'), featured: true },
  { name: 'Nandini', logo: clientLogo('nandini.jpg'), featured: true },
  { name: 'Nexteer', logo: clientLogo('nexteer.jpg'), featured: true },
  { name: 'Sabre Holdings', logo: clientLogo('sabre-holdings.jpg'), featured: true },
  { name: 'TNT', logo: clientLogo('tnt.jpg'), featured: true },
  { name: 'GVK', logo: clientLogo('gvk.jpg'), featured: true },
  { name: 'Adarsh Foundation', logo: clientLogo('adarsh.jpg'), featured: true },
  { name: 'Ferns', logo: clientLogo('ferns.jpg'), featured: true },
  { name: 'Kern-Liebers', logo: clientLogo('kern-liebers.jpg'), featured: true },
  { name: 'Lincoln', logo: clientLogo('lincoln.jpg'), featured: true },
  { name: 'Mann+Hummel', logo: clientLogo('mann.jpg'), featured: true },
  { name: 'Weir', logo: clientLogo('weir.jpg'), featured: true },
  { name: 'Reichenbacher', logo: clientLogo('reichenbacher.jpg') },
  { name: 'UCAM', logo: clientLogo('ucam.jpg') },
  { name: 'Izen Ai', logo: clientLogo('izen.jpg') },
  { name: 'Hamlin Harkins', logo: clientLogo('hamlin-harkins.jpg') },
  { name: 'RNSIT', logo: clientLogo('rns.jpg') },
  { name: 'Acuity Pest Control', logo: clientLogo('acuity.jpg') },
  { name: 'Akka', logo: clientLogo('akka.jpg') },
  { name: 'Amartech', logo: clientLogo('amartech.jpg') },
  { name: 'Aneri Arts', logo: clientLogo('aneri-arts.jpg') },
  { name: 'Ankur', logo: clientLogo('ankur.jpg') },
  { name: 'Anvi', logo: clientLogo('anvi.jpg') },
  { name: 'Artbandhu', logo: clientLogo('artbandhu.jpg') },
  { name: 'Ayurveda Sanctuary', logo: clientLogo('ayurveda-sanctuary.jpg') },
  { name: 'Bhoomika', logo: clientLogo('bhoomika.jpg') },
  { name: 'Blue Square', logo: clientLogo('blue-square.jpg') },
  { name: 'Boardwise', logo: clientLogo('boardwise.jpg') },
  { name: 'BSS', logo: clientLogo('bss.jpg') },
  { name: 'Corporate Leisure', logo: clientLogo('corporate-lieseure.jpg') },
  { name: 'Customkings', logo: clientLogo('customkings.jpg') },
  { name: 'Datron', logo: clientLogo('datron.jpg') },
  { name: 'Dhyaan Foods', logo: clientLogo('dhyaan-foods.jpg') },
  { name: 'Diqutech', logo: clientLogo('diqutech.jpg') },
  { name: 'Disha', logo: clientLogo('disha.jpg') },
  { name: 'Docventures Pharma', logo: clientLogo('docventures-pharma.jpg') },
  { name: 'Foodpath', logo: clientLogo('foodpath.jpg') },
  { name: 'Go-Activ', logo: clientLogo('go-activ.jpg') },
  { name: 'Idagunji', logo: clientLogo('idagunji.jpg') },
  { name: 'Jana', logo: clientLogo('jana.jpg') },
  { name: 'Laveena', logo: clientLogo('laveena.jpg') },
  { name: 'Maangalya', logo: clientLogo('maangalya.jpg') },
  { name: 'Manifest', logo: clientLogo('manifest.jpg') },
  { name: 'Monark IT', logo: clientLogo('monark-it.jpg') },
  { name: 'Nimble Machines', logo: clientLogo('nimble-machines.jpg') },
  { name: 'Onam', logo: clientLogo('onam.jpg') },
  { name: 'Passion Fruit', logo: clientLogo('passion-fruit.jpg') },
  { name: 'Paul', logo: clientLogo('paul.jpg') },
  { name: 'PM Consulting', logo: clientLogo('pm-consulting.jpg') },
  { name: 'RS Sanchike', logo: clientLogo('rs-sanchike.jpg') },
  { name: 'Safetech', logo: clientLogo('safetech.jpg') },
  { name: 'Sannidhi', logo: clientLogo('sannidhi.jpg') },
  { name: 'Sevakirana', logo: clientLogo('sevakirana.jpg') },
  { name: 'Siddhi Kabel', logo: clientLogo('siddhi-kabel.jpg') },
  { name: 'Supertech', logo: clientLogo('supertech.jpg') },
  { name: 'Tanoti', logo: clientLogo('tanoti.jpg') },
  { name: 'Terraform', logo: clientLogo('terraform.jpg') },
  { name: 'Thermet Solutions', logo: clientLogo('thermet-solutions.jpg') },
  { name: 'Vaidyars', logo: clientLogo('vaidyars.jpg') },
  { name: 'VCare Lab', logo: clientLogo('vcare-lab.jpg') },
  { name: 'Venturesoft Global', logo: clientLogo('venturesoft-global.jpg') },
  { name: 'Vinayak Auxi Chem', logo: clientLogo('vinayak-auxi-chem.jpg') },
  { name: 'Vinity Wine', logo: clientLogo('vinity-wine.jpg') },
  { name: 'Wildwood Spa', logo: clientLogo('wildwood-spa.jpg') },
  { name: 'Yestates Global', logo: clientLogo('yestates.jpg') },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Donna Hamlin',
    designation: 'Founder',
    quote:
      'I am a perpetual client and fan of TDS work. They designed and managed two websites for my companies which were well thought out, creative and practical. They offer clever and helpful suggestions for improvements and are timely whenever we have a request for changes. In addition, I am delighted to continuously provide referrals to my clients for TDS because I know their work will be appreciated. Hats off for TDS!!',
  },
  {
    name: 'Tracy Ann Curtis',
    designation: 'Executive Coach',
    quote:
      'TDS was originally referred to me by a colleague who raved about their work. When I met TDS team for the first time I immediately understood why. Vasant comes highly technically qualified and balances this with strong emotional intelligence and ability to build rapport and trust. While building my website, Vasant carefully listened to my requirements and asked all the right questions—enabling him and his team to build my website economically in a short time frame with minimal back and forth. I confidently and strongly recommend Vasant and his team at Taarruni Design Solutions for Website, Digital Marketing & SEO Services.',
  },
  {
    name: 'Wren Solares',
    designation: 'Creative Director',
    quote:
      'TDS is an excellent website designer company with a superb team to ensure that you see results when it matters. They communicate clear and concise actions to achieve your project requirements and are always available to discuss the details no matter what the request. They manage a skilled team—they are accountable, reliable and problem solvers at all levels.',
  },
  {
    name: 'Vasudevan Murthy',
    designation: 'Principal Consultant',
    quote:
      'Vasanth Yaji was a person who always works with a smile on his face, I can never forget the spares offers which he used to design which was perfect and complete in all respects, lovely person to work with, known for his cool & calm posture always. I wish him all the best in his new ventures.',
  },
  {
    name: 'Wilson John',
    designation: 'Head Marketing',
    quote:
      'Highly recommended... as I find the team very professional, creative and co-operative and time bound. All the best TDS team.. Cheers !!',
  },
  {
    name: 'Abhijeet Prahlad',
    designation: 'CEO',
    quote:
      'Excellent services! I have been working with team at Taarruni for several years now and always have had great & friendly experience working with the design and development teams. Detail oriented, professional and somebody whom one can count on for all your business office needs.',
  },
  {
    name: 'Sunil Kumar',
    designation: 'Head Business Strategies',
    quote:
      "One of the best I've come across. I hired them for digital marketing services and honestly I will never look for others henceforth. Keep rocking guys! Got loads of untapped potential in you guys.. Continued Blessings!",
  },
  {
    name: 'Dr. Prashanth Jana',
    designation: 'CEO',
    quote:
      'Top notch service from a thoroughly professional organization. Customer satisfaction seems to be the only motto. Anybody needing any kind of service in the digital world, approach Taarruni and you will not be disappointed.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    label: 'Head Office — Bangalore',
    address: 'No. 67/1-1, "PRAVARA", H.B. Samaja Road, Basavanagudi, Bangalore – 560004, India',
    phones: ['+91 80 26561646', '+91 98804 77344'],
    email: 'info@taarruni.com',
  },
  {
    label: 'Regional Office — Kolkata',
    address: '167/H/32, Dr. Suresh Chandra Banerjee Road, Kolkata – 700085, India',
    phones: ['+91 62910 75648'],
    email: 'pal@taarruni.com',
  },
  {
    label: 'USA Office — California',
    address: 'C/o. Izen Ai Inc, 4556 Fernandez Street, Union City, CA 94587, USA',
    phones: [],
    email: 'usa@taarruni.com',
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Website Designing',
  'Digital Marketing & SEO / SEM',
  'Traditional Marketing & Print Media',
  'Web Application & Application Development',
  'CMS & E-Commerce Development',
  'Custom Software Development',
] as const;
