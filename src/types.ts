export interface Stat {
  value: string;
  label: string;
}

export type Focus = 'Finance' | 'Founder’s Office';

export interface Project {
  id: 'tresvista' | '32bytes' | 'automation' | 'meds2village' | 'research';
  title: string;
  /** Four to eight words. The artwork and numbers do the rest. */
  line: string;
  role: string;
  year: string;
  focus: Focus[];
  stats: Stat[];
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
}

/** A card in the Case studies row and the short popup it opens. Keep every line brief; the deck holds the rest. */
export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  line: string;
  year: string;
  /** The brand's logo, shown whole on white. */
  cover: string;
  role: string;
  lede: string;
  /** Up to three. */
  badges: string[];
  skills: string[];
  link?: { href: string; label: string };
  context: string;
  stepsLabel: string;
  steps: string[];
}

export interface Media { src: string; alt: string; caption: string; width: number; height: number }

export interface FlipPhoto { src: string; alt: string; caption: string; width: number; height: number; heading: string; points: string[] }

/** One chapter of the "At Masters' Union" strip. */
export interface CampusChapter {
  id: string;
  tag: string;
  title: string;
  short: string;
  line: string;
  big: Stat;
  chips: string[];
  role: string;
  link?: { href: string; label: string };
  photos: FlipPhoto[];
}
