export interface Stat {
  value: string;
  label: string;
}

export type Focus = 'Finance' | 'Founder’s Office';

export interface Project {
  id: 'allyourss' | 'tresvista' | '32bytes' | 'automation' | 'meds2village' | 'research';
  title: string;
  /** Four to eight words. The artwork and numbers do the rest. */
  line: string;
  role: string;
  year: string;
  focus: Focus[];
  stats: Stat[];
}

export interface Chapter {
  role: string;
  place: string;
  city: string;
  years: string;
}

export interface Place { name: string; tint: string; logo?: string }
