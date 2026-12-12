import bytes32 from '../assets/logos/32bytes.jpg';
import allyourss from '../assets/logos/allyourss.png';
import christ from '../assets/logos/christ.png';
import donBosco from '../assets/logos/don-bosco.png';
import mastersUnion from '../assets/logos/masters-union.png';
import skipper from '../assets/logos/skipper.png';
import tresvista from '../assets/logos/tresvista.svg';
import meds2village from '../assets/logos/meds2village.png';
import stall from '../assets/allyourss/stall.jpg';
import team from '../assets/allyourss/team.jpg';
import sorting from '../assets/meds2village/sorting.jpg';
import camp from '../assets/meds2village/camp.jpg';
import certificate from '../assets/research/certificate.jpg';
import { CaseStudy, Chapter, Detail, Place, Project } from '../types';

// Facts and figures here follow the resume. Keep it that way: no invented numbers.

export const PROFILE = {
  email: 'deevij.patel2027@mastersunion.org',
  linkedin: 'https://www.linkedin.com/in/deevijpatel',
  roles: ['Dropshipping Co-Founder', 'Fund Finance Analyst', 'Strategy and Operations', 'Automation Lead'],
  intro: [
    { title: 'Hi, I’m Deevij Patel', text: 'I work between numbers, people and execution.' },
    { title: 'For finance teams', text: 'Reporting on a $20B+ portfolio. Rated in the top 1%.' },
    { title: 'For founders', text: 'I built a brand to ₹2L+ in two months.' },
  ],
};

/** Logos are each organisation's own, on a tint of its colour. */
export const PLACES: Place[] = [
  { name: 'Allyourss', logo: allyourss, tint: '#e3eddc' },
  { name: 'TresVista', logo: tresvista, tint: '#dbe9ff' },
  { name: '32bytes', logo: bytes32, tint: '#fff3b8' },
  { name: 'Masters’ Union', logo: mastersUnion, tint: '#000000' },
  { name: 'Skipper Limited', logo: skipper, tint: '#cdeaf7' },
  { name: 'Christ University', logo: christ, tint: '#fff1d6' },
  { name: 'Don Bosco School, Park Circus', logo: donBosco, tint: '#ffdfe0' },
  { name: 'Meds2Village', tint: '#f4fbef', logo: meds2village },
];

export const PROJECTS: Project[] = [
  {
    id: 'allyourss', title: 'Allyourss', line: 'A dropshipping brand, built from zero.', role: 'Co-founder', year: '2026', focus: ['Founder’s Office'],
    stats: [{ value: '₹2L+', label: 'revenue' }, { value: '2', label: 'months' }, { value: '46%', label: 'gross margin' }, { value: '10+', label: 'products' }],
  },
  {
    id: '32bytes', title: '32bytes', line: 'Untangling delivery at an agency.', role: 'Client servicing and operations', year: '2025–26', focus: ['Founder’s Office'],
    stats: [{ value: '25%', label: 'faster turnaround' }, { value: '30%', label: 'fewer escalations' }, { value: '10%', label: 'better retention' }, { value: '15%', label: 'growth, Loudon Star Realty' }],
  },
  {
    id: 'tresvista', title: 'TresVista', line: 'Keeping a $20B+ portfolio in order.', role: 'Analyst II, CFO office', year: '2023–25', focus: ['Finance'],
    stats: [{ value: 'Top 1%', label: 'of the department' }, { value: '6+', label: 'funds' }, { value: '50+', label: 'SPVs' }, { value: '100%', label: 'reporting compliance' }],
  },
  {
    id: 'automation', title: 'Fund automation', line: 'Letting the spreadsheets run themselves.', role: 'Automation lead and analyst', year: '2024–25', focus: ['Finance', 'Founder’s Office'],
    stats: [{ value: '20%', label: 'faster turnaround' }, { value: '$10B+', label: 'fund, expenses' }, { value: '$4B+', label: 'fund, look-through tests' }],
  },
  {
    id: 'research', title: 'Research paper', line: 'Does green accounting pay? I published the answer.', role: 'Co-author, YMER', year: '2023', focus: ['Finance'],
    stats: [{ value: '63', label: 'observations' }, { value: '7', label: 'oil companies' }, { value: '9', label: 'years' }],
  },
  {
    id: 'meds2village', title: 'Meds2Village', line: 'Spare medicine, sent where it’s needed.', role: 'Founder', year: '2018–20', focus: ['Founder’s Office'],
    stats: [{ value: '1000+', label: 'patients' }, { value: '20+', label: 'medical camps' }, { value: '60%', label: 'less medicine wasted' }],
  },
];

export const JOURNEY: Chapter[] = [
  { role: 'Co-founder', place: 'Allyourss', city: 'Gurugram', years: '2026' },
  { role: 'Technology and Business Management', place: 'Masters’ Union', city: 'Gurugram', years: '2026–27' },
  { role: 'Client Servicing and Operations', place: '32bytes', city: 'Kolkata', years: '2025–26' },
  { role: 'Analyst II, CFO Office', place: 'TresVista', city: 'Bengaluru', years: '2023–25' },
  { role: 'Finance and Banking Intern', place: 'Skipper', city: 'Kolkata', years: '2022' },
  { role: 'BBA Finance, 9.01 CGPA', place: 'Christ University', city: 'Bengaluru', years: '2020–23' },
  { role: 'Founder', place: 'Meds2Village', city: 'Kolkata', years: '2018–20' },
];

export const TOOLS = ['Excel', 'PitchBook', 'FactSet', 'Bloomberg', 'Tracxn', 'Source Scrub', 'Concur', 'Canoe', 'QuickBooks', 'Bill.com'];

/** Hubs and what hangs off them in the skill graph. */
export const SKILLS: Record<string, string[]> = {
  Finance: ['Fund accounting', 'NAV packages', 'Budgets', 'Bloomberg', 'FactSet', 'Excel'],
  Strategy: ['Growth strategy', 'Expansion', 'Investment analysis', 'PitchBook', 'Tracxn'],
  Operations: ['Automation', 'KPI dashboards', 'SAP', 'Concur', 'Canoe'],
  Founding: ['Meta ads', 'Pop-up stalls', 'Website', 'Decisions'],
};

export const ANSWERS = [
  { ask: 'Why hire you for finance?', words: ['finance', 'fund', 'analyst', 'tresvista', 'money'], reply: 'I reported on a $20B+ portfolio and was rated in the top 1%.' },
  { ask: 'Why hire you for a Founder’s Office?', words: ['founder', 'chief', 'staff', 'office', 'strategy', 'operations', '32bytes'], reply: 'I’ve founded, sold and run delivery: ₹2L+ in two months, 25% faster turnaround.' },
  { ask: 'What is Allyourss?', words: ['allyourss', 'dropship', 'brand', 'business', 'startup'], reply: 'My dropshipping brand for organic wellness and bath care. 46% gross margin.' },
  { ask: 'What do you do for fun?', words: ['fun', 'hobby', 'sport', 'tennis', 'free'], reply: 'Table tennis. I won the Masters’ Union tournament in 2026.' },
];

export const DETAILS: Record<Project['id'], Detail> = {
  allyourss: {
    place: 'Masters’ Union, Gurugram', period: 'Jun – Oct 2026',
    context: 'A D2C and B2B brand for organic wellness and bath care: candles, fragrance bars, bath salts and more.',
    did: [
      'Built and scaled the brand across 10+ organic wellness products.',
      'Generated ₹2L+ in revenue within two months, at a 46% gross margin.',
      'Sold across channels: built the website, ran Meta ads and launched pop-up stalls.',
    ],
    tools: ['Meta Ads', 'Website', 'Pop-up retail'],
    link: { href: 'https://allyourss.com', label: 'allyourss.com' },
    media: [
      { src: stall, alt: 'The Allyourss pop-up stall at Masters’ Union: candles, bath salts and fragrance bottles on the counter.', caption: 'our pop-up stall', width: 495, height: 880 },
      { src: team, alt: 'The team at the Allyourss stall on the night of the sale.', caption: 'the team, sale night', width: 660, height: 880 },
    ],
  },
  tresvista: {
    place: 'TresVista Analytics, Bengaluru', period: 'Sep 2023 – Apr 2025',
    context: 'Analyst II in CFO Office Services, a global financial services team for private equity funds and investment banks.',
    did: [
      'Owned financial reporting for a $20B+ AUM portfolio, supporting investment decisions.',
      'Prepared budgets, capital call and distribution notices and NAV packages across 6+ funds and 50+ SPVs.',
      'Reached 100% reporting compliance through variance analysis of 5% look-through tests and ILPA standards.',
      'Improved operational efficiency by 30% by driving the Canoe integration for investor communication.',
      'Kept 100% billable utilization across 4+ global PE clients.',
      'Extended a client engagement by 1.5 years through proactive communication with senior client leadership.',
      'Rated a Top 1% performer in the department: 4.6/5 rating and 97% utilization.',
    ],
    tools: ['Canoe', 'Excel', 'ILPA reporting'],
  },
  '32bytes': {
    place: '32bytes, Kolkata', period: 'Aug 2025 – Mar 2026',
    context: 'Executive, Client Servicing and Operations, at a creative and digital marketing agency serving 20+ brands.',
    did: [
      'Reached 80% timeline adherence by leading stakeholders across 4+ key clients with milestone tracking.',
      'Tracked 10+ digital and print projects, working with the creative and design teams.',
      'Cut turnaround time by 25% by centralising tasks and clearing delivery delays.',
      'Generated ₹2L+ incremental revenue and lifted client retention by 10% through upsell and cross-sell.',
      'Reduced client escalations by 30% with KPI-driven project dashboards.',
      'Led a business expansion project for Loudon Star Realty: 15% revenue growth from untapped client segments.',
    ],
    tools: ['KPI dashboards', 'Milestone tracking'],
  },
  automation: {
    place: 'TresVista Analytics', period: '2024 – 2025',
    context: 'Automation work for US funds, run alongside client reporting.',
    did: [
      'Expense management, for a California-based fund with $10B+ AUM: cut turnaround by 20% by digitising expenses and invoices in Concur.',
      '5% look-through test, for a Maryland-based fund with $4B+ AUM: as automation lead, automated the test and freed the team for more client projects.',
      'Automated the accounting files: 20% faster turnaround and a faster handover to offshore teams.',
    ],
    tools: ['Concur', 'Excel'],
  },
  meds2village: {
    place: 'Kolkata, West Bengal', period: '2018 – 2020',
    context: 'An initiative I founded in school that sends surplus medicine to people in the slums of West Bengal.',
    did: [
      'Cut pharmaceutical waste by 60% by channelling surplus medicine into a sustainable distribution model.',
      'Improved healthcare access for 1000+ patients and helped identify root causes of early deaths.',
      'Planned and ran 20+ medical camps, coordinating with doctors across Kolkata.',
    ],
    media: [
      { src: sorting, alt: 'Deevij sorting donated medicine boxes on a table at a Meds2Village camp.', caption: 'sorting donated medicine', width: 660, height: 880 },
      { src: camp, alt: 'Deevij handing out medicine beside a doctor writing prescriptions at a Meds2Village medical camp.', caption: 'a medical camp in Kolkata', width: 660, height: 880 },
    ],
  },
  research: {
    place: 'Christ University, Bengaluru', period: 'May 2023',
    context: 'Co-authored with Dr. Anubha Srivastava and published in YMER (Vol. 22, Issue 5), a peer-reviewed, Scopus-indexed journal: “The Impact of Environmental Accounting on the Profitability of the Indian Crude Oil Industry”.',
    did: [
      'Topic: whether green accounting changes the profitability of Indian oil and gas companies, measured by return on assets (ROA) and return on capital employed (ROCE).',
      'Method: 63 firm-year observations from 7 NSE-listed firms (BPCL, HPCL, ONGC, GAIL, IOCL, Oil India, MRPL), 2014–2022, from annual and sustainability reports. Normality and Hausman tests, then random-effects and pooled OLS panel regressions in EViews.',
      'Conclusion: green accounting moves with ROA and ROCE, but its effect on profitability is not statistically significant. Better environmental practice could still improve the sector’s working conditions and long-run performance.',
    ],
    tools: ['EViews', 'Panel regression'],
    link: { href: 'https://ymerdigital.eu/uploads/YMER2205J3.pdf', label: 'Read the paper' },
    media: [{ src: certificate, alt: 'YMER certificate of publication for the paper, naming Deevij Patel, Christ University, Volume 22, Issue 5, May 2023.', caption: 'certificate of publication', width: 1000, height: 677 }],
  },
};

const deck = (n: number) => Array.from({ length: n }, (_, i) => `/case-studies/gostops/${i + 1}.webp`);

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'gostops', title: 'Project Counterseason', org: 'goSTOPS One Day Challenge', role: 'Team of five', year: '2026',
    line: 'Filling a hostel chain’s beds in the monsoon months.', badge: 'Top 10 of 94 teams',
    cover: deck(1)[0], focus: ['Founder’s Office', 'Finance'],
    stats: [{ value: '51.4%', label: 'Jul–Sep occupancy, up from 27.5% (modelled)' }, { value: '₹8.79 Cr', label: 'extra bed revenue, illustrative' }, { value: '10/94', label: 'teams, finalist' }],
    detail: {
      place: 'Masters’ Union live project with goSTOPS', period: '2026',
      context: 'goSTOPS runs about 30 hostels. Its beds sit emptiest from July to September, so the brief was to close that monsoon revenue gap. Our team of five reached the top 10 of 94 teams.',
      did: [
        'Problem: July–September occupancy sits at about 27.5%, so revenue per available bed falls to roughly ₹300, against ₹775 at peak.',
        'Strategy: three new reasons to stay, sold by date rather than destination. Blocks sells weekday cohort stays to colleges and employers, Landing Pad offers 21/30/45-night stays to people relocating, and Drylands moves up to 15% of beds to drier seasonal markets.',
        'Numbers: an illustrative 5,000-bed case lifts occupancy to 51.4% and adds ₹8.79 Cr of bed revenue, or ₹3.74 Cr after costs, gated by a five-property pilot before any scale-up.',
      ],
      tools: ['Market sizing', 'Unit economics', 'Go-to-market'],
      link: { href: '/case-studies/gostops-counterseason.pdf', label: 'Open the deck (PDF)' },
      slides: deck(17),
    },
  },
];
