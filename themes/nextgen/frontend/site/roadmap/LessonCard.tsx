// SPDX-License-Identifier: AGPL-3.0-only
// Adapted from donor nextgen-edx apps/ui/src/ngr-ui.jsx LessonCard (lines 1909-1927) and
// UpcomingCard (lines 1929-1946) at revision defdf7ae4ccb03f9637e889a61c608e6b8c1b7fa.
// Numbers derive from list position; durations and media come only from props.
import React from 'react';

import { mediaSrc, pad } from './helpers';
import { LockIcon, PlayIcon } from './icons';
import type { RoadmapLabels } from './labels';
import type { RoadmapLesson, RoadmapSection } from './types';

export type PreviewEntry = {
  section: RoadmapSection;
  sectionNo: number;
  lesson: RoadmapLesson;
  lessonNo: number;
};

export function LessonCard({ entry, labels, cover }: {
  entry: PreviewEntry;
  labels: RoadmapLabels;
  cover?: string | null;
}) {
  const { lesson } = entry;
  const src = mediaSrc(lesson, cover);
  const link = lesson.locked ? null : lesson.url;
  const content = (
    <>
      <span className={`ngr-lesson__media${src ? '' : ' ngr-lesson__media--soon'}`}>
        {src
          ? <img src={src} alt="" width="720" height="405" loading="lazy" />
          : <span className="ngr-lesson__big">{pad(entry.lessonNo)}</span>}
        <span className="ngr-lesson__num">{labels.lesson} {entry.sectionNo}.{entry.lessonNo}</span>
        {lesson.duration && (
          <span className="ngr-lesson__dur"><PlayIcon size={14} />{lesson.duration}</span>
        )}
      </span>
      <span className="ngr-lesson__body">
        <span className="ngr-lesson__title">{lesson.title}</span>
      </span>
    </>
  );
  if (!link) {
    return <li><div className="ngr-lesson">{content}</div></li>;
  }
  return <li><a className="ngr-lesson" href={link}>{content}</a></li>;
}

export function UpcomingCard({ entry, labels }: { entry: PreviewEntry; labels: RoadmapLabels }) {
  const { lesson } = entry;
  return (
    <li>
      <div className="ngr-lesson ngr-lesson--upcoming">
        <span className="ngr-lesson__media ngr-lesson__media--soon">
          <span className="ngr-lesson__big">{pad(entry.lessonNo)}</span>
          <span className="ngr-lesson__num ngr-lesson__num--soon"><LockIcon size={13} /> {labels.unavailable}</span>
        </span>
        <span className="ngr-lesson__body">
          <span className="ngr-lesson__title ngr-grey">{lesson.title}</span>
        </span>
      </div>
    </li>
  );
}
