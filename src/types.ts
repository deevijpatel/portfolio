export interface Stat {
  value: string;
  label: string;
}

export interface Project {
  id: 'allyourss' | 'tresvista' | '32bytes' | 'meds2village' | 'research';
  title: string;
  /** One short sentence. The artwork and numbers do the rest. */
  line: string;
  /** The first stat is the one shown on the home page. */
  stats: Stat[];
  did: string[];
}

export interface TimelineItem {
  name: string;
  note: string;
  period: string;
  /** Decimal years. Where the resume gives only years, the bar runs from year to year. */
  from: number;
  to: number;
  highlight?: boolean;
}
