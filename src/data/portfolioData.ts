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
import pitch from '../assets/masters-union/agrinex-pitch.webp';
import cheque from '../assets/masters-union/agrinex-cheque.webp';
import sportsEvent from '../assets/masters-union/sports-event.webp';
import xlri from '../assets/masters-union/sports-xlri.webp';
import { CampusChapter, CaseStudy, Detail, Place, Project } from '../types';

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

export const TOOLS = ['Excel', 'PitchBook', 'FactSet', 'Bloomberg', 'Tracxn', 'Source Scrub', 'Concur', 'Canoe', 'QuickBooks', 'Bill.com'];

/** Hubs and what hangs off them in the skill graph. */
export const SKILLS: Record<string, string[]> = {
  Finance: ['Fund accounting', 'NAV packages', 'Budgets', 'Bloomberg', 'FactSet', 'Excel'],
  Strategy: ['Growth strategy', 'Expansion', 'Investment analysis', 'PitchBook', 'Tracxn'],
  Operations: ['Automation', 'KPI dashboards', 'SAP', 'Concur', 'Canoe'],
  Founding: ['Meta ads', 'Pop-up stalls', 'Website', 'Decisions'],
};

export const DETAILS: Record<Project['id'], Detail> = {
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

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'gostops', category: 'Live project · goSTOPS', title: 'Project Counterseason', year: '2026',
    line: 'Filling a hostel chain’s empty monsoon beds.',
    cover: '/case-studies/gostops-logo.svg',
    role: 'Team of five · Masters’ Union',
    lede: 'A plan to fill goSTOPS hostels from July to September, when demand drops.',
    badges: ['Top 10 of 94 teams', '27.5% → 51.4% occupancy, modelled', '₹3.74 Cr contribution, modelled'],
    skills: ['Market sizing', 'Unit economics', 'Go-to-market'],
    link: { href: '/case-studies/gostops-counterseason.pdf', label: 'View the deck' },
    context: 'In the monsoon, revenue per available bed falls to about ₹300, against ₹775 at peak.',
    stepsLabel: 'What we proposed',
    steps: [
      'Blocks: weekday group stays for colleges and employers.',
      'Landing Pad: 21, 30 or 45-night stays for people moving city.',
      'Drylands: up to 15% of beds in drier, in-season places.',
    ],
  },
  {
    id: 'crunchables', category: 'Go-to-market · Wow! Momo', title: 'WOW! Crunchables', year: '2026',
    line: 'A new crunchy snack for a momo brand.',
    cover: '/case-studies/wow-momo-logo.webp',
    role: 'Team project',
    lede: 'A launch plan for a ready-to-cook snack you can air-fry, bake or shallow-fry.',
    badges: ['91 / 100, best of five categories we scored', '12–27% below selected frozen snacks per 100 g', '₹129 hero pack'],
    skills: ['Consumer research', 'Pricing', 'Go-to-market'],
    link: { href: '/case-studies/wow-crunchables.pdf', label: 'View the deck' },
    context: 'In our survey, 79% chose snacks on taste, yet 46% wanted something healthier, lighter or less oily afterwards.',
    stepsLabel: 'What we proposed',
    steps: [
      'Product: launch Hot Garlic and Schezwan, then Tandoori Masala.',
      'Price: packs at ₹79, ₹129 and ₹199.',
      'Launch: pilot on quick commerce and scale only if people buy again.',
    ],
  },
  {
    id: 'perfora', category: 'Growth strategy · D2C', title: 'Perfora', year: '2026',
    line: 'Growing website revenue without leaning on more ads.',
    cover: '/case-studies/perfora-logo.svg',
    role: 'Team project',
    lede: 'A six-month plan to grow the website revenue that actually gets delivered.',
    badges: ['₹3 Cr → ₹6 Cr a month, projected'],
    skills: ['Funnel analysis', 'Revenue modelling', 'Retention'],
    context: 'Website revenue sat near ₹3 crore a month. More ad spend had barely moved it, and many orders were lost at checkout or the doorstep.',
    stepsLabel: 'What we proposed',
    steps: [
      'Fix the leaks: checkout, cancellations and returned orders.',
      'Earn more per customer: bigger baskets and repeat purchases.',
      'Then scale ads in stages, only while delivery targets hold.',
    ],
  },
];

/** The strip in "At Masters' Union". Each photograph flips to its pointers. */
export const CAMPUS: CampusChapter[] = [
  {
    id: 'agrinex', tag: 'Venture · VIP Pre-Seed', title: 'AgriNex', short: 'AgriNex',
    line: 'A B2B hydroponic farming startup we built, pitched and got funded.',
    big: { value: '₹1L', label: 'pre-seed, won' },
    chips: ['50+ kitchens validated', '19 soft commitments', 'Team of 4'], role: 'Co-founder',
    photos: [
      {
        src: pitch, width: 939, height: 653, caption: 'pitching AgriNex', heading: 'The pitch',
        alt: 'Deevij in a black suit pitching AgriNex on stage, beside a slide about a one-acre site in Sonipat.',
        points: ['Pitched AgriNex in Masters’ Union’s VIP Pre-Seed challenge.', 'The plan: a 1-acre site in Sonipat with 12,000 plants.', 'Start with one crop, to test yield and buyer demand first.'],
      },
      {
        src: cheque, width: 1200, height: 1040, caption: 'the ₹1 lakh cheque', heading: 'The build',
        alt: 'The four-member AgriNex team holding a one lakh rupee VIP Pre Seed cheque from Masters’ Union.',
        points: ['The idea: a steadier supply of fresh produce for restaurant kitchens.', 'Tested demand with 50+ kitchens and got 19 soft commitments.', 'Won ₹1 lakh in pre-seed funding.'],
      },
    ],
  },
  {
    id: 'allyourss', tag: 'Dropshipping · Jun – Oct 2026', title: 'Allyourss', short: 'Allyourss',
    line: 'A D2C and B2B brand for organic wellness and bath care, built from zero.',
    big: { value: '₹2L+', label: 'in two months' },
    chips: ['46% gross margin', '10+ products'], role: 'Co-founder',
    link: { href: 'https://allyourss.com', label: 'allyourss.com' },
    photos: [
      {
        src: stall, width: 495, height: 880, caption: 'our pop-up stall', heading: 'Selling it',
        alt: 'The Allyourss pop-up stall at Masters’ Union: candles, bath salts and fragrance bottles on the counter.',
        points: ['Built the website.', 'Ran the Meta ads.', 'Launched pop-up stalls.'],
      },
      {
        src: team, width: 660, height: 880, caption: 'the team, sale night', heading: 'What it did',
        alt: 'The team at the Allyourss stall on the night of the sale.',
        points: ['Built and scaled 10+ organic wellness products: candles, fragrance bars, bath salts and more.', 'Made ₹2L+ in revenue within two months, at a 46% gross margin.'],
      },
    ],
  },
  {
    id: 'sports', tag: 'Operations · Events', title: 'Sports Club', short: 'Sports Club',
    line: 'Hosting and managing sport on campus and between colleges.',
    big: { value: '1 of 8', label: 'core members' },
    chips: ['8 internal events', '3 inter-college events'], role: 'Core member',
    photos: [
      {
        src: sportsEvent, width: 1280, height: 853, caption: 'game day with the college', heading: 'On campus',
        alt: 'About thirty Masters’ Union students on an indoor court after a sports event, with college flags behind them.',
        points: ['One of 8 core members of the Sports Club.', 'Hosted and managed 8 internal college sports events.'],
      },
      {
        src: xlri, width: 900, height: 1600, caption: 'trophy at XLRI', heading: 'Between colleges',
        alt: 'Deevij and three teammates holding a gold trophy in front of the stage at XLRI.',
        points: ['Hosted and managed 3 inter-college events.'],
      },
    ],
  },
];
