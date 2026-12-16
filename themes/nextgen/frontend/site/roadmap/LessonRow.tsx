// SPDX-License-Identifier: AGPL-3.0-only
// Adapted from the NextGen JourneyCard lesson rows in ngr-ui.jsx.
import React from 'react';

import { isLessonLocked } from './helpers';
import { ArrowRightIcon, LockIcon } from './icons';
import type { RoadmapLabels } from './labels';
import type { RoadmapLesson } from './types';

export function LessonRow({ labels, sectionNo, lessonNo, lesson }: {
  labels: RoadmapLabels;
  sectionNo: number;
  lessonNo: number;
  lesson: RoadmapLesson;
}) {
  const link = isLessonLocked(lesson) ? null : lesson.url;
  const content = (
    <>
      <span className="ngr-row__body">
        <span className="ngr-row__title">{sectionNo}.{lessonNo} · {lesson.title}</span>
        {lesson.description && <span className="ngr-row__desc">{lesson.description}</span>}
        {lesson.deadline && <span className="ngr-row__desc">{labels.due} {lesson.deadline}</span>}
      </span>
      {lesson.complete ? (
        <span className="ngr-badge-done">{labels.completed}</span>
      ) : link ? (
        <span className="ngr-blue"><ArrowRightIcon size={18} /></span>
      ) : (
        <span className="ngr-module__state ngr-grey"><LockIcon size={15} /> {labels.unavailable}</span>
      )}
    </>
  );
  if (!link) {
    return <div className="ngr-row ngr-row--locked">{content}</div>;
  }
  return <a className="ngr-row" href={link}>{content}</a>;
}
