// SPDX-License-Identifier: AGPL-3.0-only

export type RoadmapLesson = {
  id: string;
  title: string;
  /** null renders the lesson as non-link content, never as an invented target. */
  url: string | null;
  complete: boolean;
  locked?: boolean;
  /** Preformatted duration label; rendered only when the adapter supplies one. */
  duration?: string | null;
  /** Media image URL; null falls back to the course cover, then a numbered block. */
  icon?: string | null;
  description?: string | null;
  deadline?: string | null;
};

export type RoadmapSection = {
  id: string;
  title: string;
  complete: boolean;
  lessons: ReadonlyArray<RoadmapLesson>;
  /** Section the learner resumes; expanded by default in Roadmap. */
  resumeBlock?: boolean;
};

export type RoadmapProps = {
  sections: ReadonlyArray<RoadmapSection>;
  /** Fallback media for lesson cards that have no icon of their own. */
  cover?: string | null;
  /** DOM id for the root element, e.g. courseHome-outline; no id when omitted. */
  anchorId?: string;
  /** Show locked lessons as upcoming cards in the preview grid. */
  showUpcoming?: boolean;
  /** Expand every section; toggles still collapse individual sections. */
  expandAll?: boolean;
};
