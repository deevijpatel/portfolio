import { Project, Stat, TimelineItem } from '../types';

// Facts and figures here follow the resume. Keep it that way: no invented numbers.

export const PROFILE = {
  roles: 'Co-founder, Allyourss',
  status: 'Open to Founder’s Office and strategy roles',
  email: 'deevij.patel2027@mastersunion.org',
  linkedin: 'https://www.linkedin.com/in/deevijpatel',
  quote: 'I like solving business problems where finance, strategy and execution meet.',
};

export const PROJECTS: Project[] = [
  {
    id: 'allyourss',
    title: 'Allyourss',
    line: 'The dropshipping brand I co-founded, selling organic wellness and bath care.',
    stats: [
      { value: '₹2L+', label: 'revenue in two months' },
      { value: '46%', label: 'gross margin' },
      { value: '10+', label: 'products' },
    ],
    did: ['Built the website.', 'Ran Meta ads.', 'Opened pop-up stalls.'],
  },
  {
    id: 'tresvista',
    title: 'TresVista',
    line: 'Financial reporting for a $20B+ private equity portfolio.',
    stats: [
      { value: 'Top 1%', label: 'of my department' },
      { value: '30%', label: 'more efficient with Canoe' },
      { value: '20%', label: 'faster through automation' },
    ],
    did: ['Reported on 6+ funds and 50+ SPVs.', 'Hit 100% reporting compliance.', 'Extended a client by 1.5 years.'],
  },
  {
    id: '32bytes',
    title: '32bytes',
    line: 'Client delivery at a creative agency.',
    stats: [
      { value: '25%', label: 'faster turnaround' },
      { value: '30%', label: 'fewer escalations' },
      { value: '15%', label: 'revenue growth, Loudon Star Realty' },
    ],
    did: ['Led 4+ key clients.', 'Raised retention by 10%.', 'Added ₹2L+ in revenue.'],
  },
  {
    id: 'meds2village',
    title: 'Meds2Village',
    line: 'I founded a drive that takes surplus medicine to people who need it.',
    stats: [
      { value: '1000+', label: 'patients reached' },
      { value: '20+', label: 'medical camps' },
      { value: '60%', label: 'less medicine wasted' },
    ],
    did: ['Collected surplus medicine.', 'Worked with doctors across Kolkata.'],
  },
  {
    id: 'research',
    title: 'Green accounts',
    line: 'Does green accounting pay? My published study of Indian oil.',
    stats: [
      { value: '63', label: 'observations' },
      { value: '7', label: 'companies' },
      { value: '9', label: 'years of data' },
    ],
    did: ['Found no significant effect on profit.', 'Published in YMER, May 2023.'],
  },
];

export const FIGURES: Stat[] = [
  { value: '$20B+', label: 'portfolio reported' },
  { value: 'Top 1%', label: 'analyst at TresVista' },
  { value: '₹2L+', label: 'Allyourss revenue' },
  { value: '9.01', label: 'CGPA at Christ University' },
];

export const SKILLS = ['Growth', 'Expansion', 'Investment', 'Automation', 'Decisions'];
export const TOOLS = ['Excel', 'PitchBook', 'FactSet', 'Bloomberg', 'Tracxn', 'Concur', 'Canoe', 'QuickBooks'];

export const TIMELINE: TimelineItem[] = [
  { name: 'Allyourss', note: 'Co-founder', period: 'Jun – Oct 2026', from: 2026.42, to: 2026.83, highlight: true },
  { name: 'Masters’ Union', note: 'PGP, technology and business', period: '2026 – 2027', from: 2026, to: 2027 },
  { name: '32bytes', note: 'Client servicing and operations', period: 'Aug 2025 – Mar 2026', from: 2025.58, to: 2026.25 },
  { name: 'TresVista', note: 'Analyst II, CFO office', period: 'Sep 2023 – Apr 2025', from: 2023.67, to: 2025.33 },
  { name: 'Skipper', note: 'Finance intern', period: 'May – Jul 2022', from: 2022.33, to: 2022.58 },
  { name: 'Christ University', note: 'BBA Finance', period: '2020 – 2023', from: 2020, to: 2023 },
  { name: 'Meds2Village', note: 'Founder', period: 'Jan 2018 – Mar 2020', from: 2018, to: 2020.25 },
  { name: 'Don Bosco', note: 'School', period: '2016 – 2020', from: 2016, to: 2020 },
];
