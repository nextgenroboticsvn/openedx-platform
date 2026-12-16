// SPDX-License-Identifier: AGPL-3.0-only
import type { RoadmapLabels } from './labels';
import type { RoadmapLesson, RoadmapSection } from './types';

export const pad = (n: number) => String(n).padStart(2, '0');

export const isLessonLocked = (lesson: RoadmapLesson) => lesson.locked === true;

export const doneCount = (section: RoadmapSection) => section.lessons.filter((lesson) => lesson.complete).length;

export const allLocked = (section: RoadmapSection) =>
  section.lessons.length > 0 && section.lessons.every(isLessonLocked);

export const sectionComplete = (section: RoadmapSection) => {
  const total = section.lessons.length;
  return section.complete || (total > 0 && doneCount(section) === total);
};

/** Media follows the donor card pattern: lesson image, then the course cover, then none. */
export const mediaSrc = (lesson: RoadmapLesson, cover?: string | null) => lesson.icon || cover || null;

/** Donor modLabel renders "Bài N: title"; sections are numbered from position (1-based). */
export const sectionTitle = (labels: RoadmapLabels, sectionNo: number, title: string) =>
  `${labels.lesson} ${sectionNo}: ${title}`;
