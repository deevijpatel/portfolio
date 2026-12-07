import { SELECTED_PROJECTS } from '../data/portfolioData';

/** Case pages live at #/work/:id so they work on any static host. */
export const caseHref = (id: string) => `#/work/${id}`;

export function caseFromHash(): string | null {
  const id = location.hash.match(/^#\/work\/([\w-]+)$/)?.[1];
  return SELECTED_PROJECTS.some((p) => p.id === id) ? id! : null;
}

export function sectionFromHash(): HTMLElement | null {
  const id = location.hash.slice(1);
  return id && !id.startsWith('/') ? document.getElementById(id) : null;
}
