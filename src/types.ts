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

/** The longer story behind a project, shown in its pop-up. Every line follows the resume. */
export interface Detail {
  place: string;
  period: string;
  context: string;
  did: string[];
  tools?: string[];
  link?: { href: string; label: string };
  /** Photographs or documents shown as prints, in place of the drawing. */
  media?: Media[];
  /** A slide deck, shown as a swipeable strip of images. */
  slides?: string[];
}

/** A longer piece of work with its own deck, shown in the Case studies section. */
export interface CaseStudy {
  id: string;
  title: string;
  line: string;
  org: string;
  role: string;
  year: string;
  badge: string;
  cover: string;
  focus: Focus[];
  stats: Stat[];
  detail: Detail;
}

export interface Media { src: string; alt: string; caption: string; width: number; height: number }
