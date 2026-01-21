/**
 * Chapter definitions - single source of truth for image/caption mapping
 * 3 quotes per chapter → 20 chapters for 58+ quotes
 */

export interface Chapter {
  chapter: number;
  image: string;
  caption: string;
}

export const CHAPTERS: Chapter[] = [
  { chapter: 1, image: "/images/keanu-1.png", caption: "Keanu is aligning on first principles and calling it a go‑forward." },
  { chapter: 2, image: "/images/keanu-2.png", caption: "Keanu is socializing the plan while minimizing stakeholder-induced scope." },
  { chapter: 3, image: "/images/keanu-3.png", caption: "Keanu is building internal conviction without manufacturing urgency." },
  { chapter: 4, image: "/images/keanu-4.png", caption: "Keanu is operationalizing calm as a repeatable motion." },
  { chapter: 5, image: "/images/keanu-5.png", caption: "Keanu is reinforcing the narrative through consistent execution." },
  { chapter: 6, image: "/images/keanu-6.png", caption: "Keanu is carrying the operating model as a single source of truth." },
  { chapter: 7, image: "/images/keanu-7.png", caption: "Keanu is establishing signal hygiene and accepting the cost of focus." },
  { chapter: 8, image: "/images/keanu-8.png", caption: "Keanu is turning ambiguity into a roadmap artifact." },
  { chapter: 9, image: "/images/keanu-9.png", caption: "Keanu is escalating without panic and documenting the why." },
  { chapter: 10, image: "/images/keanu-10.png", caption: "Keanu is running a controlled experiment on reality." },
  { chapter: 11, image: "/images/keanu-11.png", caption: "Keanu is entering a focus sprint. The KPI aura is expected behavior." },
  { chapter: 12, image: "/images/keanu-12.png", caption: "Keanu is consolidating dashboards into a coherent worldview." },
  { chapter: 13, image: "/images/keanu-13.png", caption: "Keanu is shifting from execution to systems thinking, with no change in tone." },
  { chapter: 14, image: "/images/keanu-14.png", caption: "Keanu is validating the model by observing its side effects." },
  { chapter: 15, image: "/images/keanu-15.png", caption: "Keanu is managing multiple workstreams with a single facial expression." },
  { chapter: 16, image: "/images/keanu-16.png", caption: "Keanu is improving conversion by raking the funnel more intentionally." },
  { chapter: 17, image: "/images/keanu-17.png", caption: "Keanu has achieved coverage. Demand is now arriving passively." },
  { chapter: 18, image: "/images/keanu-18.png", caption: "Keanu is validating signal quality by observing it in parallel." },
  { chapter: 19, image: "/images/keanu-19.png", caption: "Keanu has migrated the system. He did not schedule downtime." },
  { chapter: 20, image: "/images/keanu-20.png", caption: "Keanu has closed the loop." },
];

/**
 * Get chapter index (1-20) for a quote id
 * 3 quotes per chapter: quotes 1-3 → chapter 1, quotes 4-6 → chapter 2, etc.
 */
export function getChapterIndexForQuoteId(quoteId: number): number {
  return Math.min(20, Math.ceil(quoteId / 3));
}

/**
 * Get full chapter data for a quote id
 */
export function getChapterForQuoteId(quoteId: number): Chapter {
  const chapterIndex = getChapterIndexForQuoteId(quoteId);
  return CHAPTERS[chapterIndex - 1];
}

/**
 * Get transcendence level (1-4) for a quote id
 * Maps 20 chapters to 4 transcendence levels:
 * - Level 1: Chapters 1-5 (quotes 1-15) - Early GTM learnings
 * - Level 2: Chapters 6-10 (quotes 16-30) - Building momentum
 * - Level 3: Chapters 11-15 (quotes 31-45) - Approaching enlightenment
 * - Level 4: Chapters 16-20 (quotes 46-58+) - Full GTM transcendence
 */
export function getTranscendenceLevel(quoteId: number): number {
  const chapter = getChapterIndexForQuoteId(quoteId);
  if (chapter <= 5) return 1;
  if (chapter <= 10) return 2;
  if (chapter <= 15) return 3;
  return 4;
}
