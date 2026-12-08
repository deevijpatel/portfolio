import bytes32 from '../assets/logos/32bytes.jpg';
import allyourss from '../assets/logos/allyourss.png';
import christ from '../assets/logos/christ.png';
import donBosco from '../assets/logos/don-bosco.png';
import mastersUnion from '../assets/logos/masters-union.png';
import skipper from '../assets/logos/skipper.png';
import tresvista from '../assets/logos/tresvista.svg';
import { Chapter, Place, Project } from '../types';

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

/** Logos are each organisation's own, on a tint of its colour. Meds2Village has none, so its name is set in type. */
export const PLACES: Place[] = [
  { name: 'Allyourss', logo: allyourss, tint: '#e3eddc' },
  { name: 'TresVista', logo: tresvista, tint: '#dbe9ff' },
  { name: '32bytes', logo: bytes32, tint: '#fff3b8' },
  { name: 'Masters’ Union', logo: mastersUnion, tint: '#000000' },
  { name: 'Skipper Limited', logo: skipper, tint: '#cdeaf7' },
  { name: 'Christ University', logo: christ, tint: '#fff1d6' },
  { name: 'Don Bosco School, Park Circus', logo: donBosco, tint: '#ffdfe0' },
  { name: 'Meds2Village', tint: '#c9f2d8' },
];

export const PROJECTS: Project[] = [
  {
    id: 'allyourss', title: 'Allyourss', line: 'A dropshipping brand, built from zero.', role: 'Co-founder', year: '2026', focus: ['Founder’s Office'],
    stats: [{ value: '₹2L+', label: 'revenue' }, { value: '2', label: 'months' }, { value: '46%', label: 'gross margin' }, { value: '10+', label: 'products' }],
  },
  {
    id: 'tresvista', title: 'TresVista', line: 'Keeping a $20B+ portfolio in order.', role: 'Analyst II, CFO office', year: '2023–25', focus: ['Finance'],
    stats: [{ value: 'Top 1%', label: 'of the department' }, { value: '6+', label: 'funds' }, { value: '50+', label: 'SPVs' }, { value: '100%', label: 'reporting compliance' }],
  },
  {
    id: '32bytes', title: '32bytes', line: 'Untangling delivery at an agency.', role: 'Client servicing and operations', year: '2025–26', focus: ['Founder’s Office'],
    stats: [{ value: '25%', label: 'faster turnaround' }, { value: '30%', label: 'fewer escalations' }, { value: '10%', label: 'better retention' }, { value: '15%', label: 'growth, Loudon Star Realty' }],
  },
  {
    id: 'automation', title: 'Fund automation', line: 'Letting the spreadsheets run themselves.', role: 'Automation lead and analyst', year: '2024–25', focus: ['Finance', 'Founder’s Office'],
    stats: [{ value: '20%', label: 'faster turnaround' }, { value: '$10B+', label: 'fund, expenses' }, { value: '$4B+', label: 'fund, look-through tests' }],
  },
  {
    id: 'meds2village', title: 'Meds2Village', line: 'Spare medicine, sent where it’s needed.', role: 'Founder', year: '2018–20', focus: ['Founder’s Office'],
    stats: [{ value: '1000+', label: 'patients' }, { value: '20+', label: 'medical camps' }, { value: '60%', label: 'less medicine wasted' }],
  },
  {
    id: 'research', title: 'Green accounts', line: 'Does green accounting pay? I published the answer.', role: 'Author, YMER', year: '2023', focus: ['Finance'],
    stats: [{ value: '63', label: 'observations' }, { value: '7', label: 'oil companies' }, { value: '9', label: 'years' }],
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
