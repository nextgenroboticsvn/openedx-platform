// SPDX-License-Identifier: AGPL-3.0-only
// Adapted from NextGen's JourneyCard. Its course-specific scenes and class dates require donor course data.
import React, { useId } from 'react';

import { allLocked, doneCount, sectionComplete, sectionTitle } from './helpers';
import { ChevronDownIcon, LockIcon } from './icons';
import type { RoadmapLabels } from './labels';
import { LessonRow } from './LessonRow';
import type { RoadmapSection } from './types';

export function JourneyCard({ section, sectionNo, labels, expanded, onToggle }: {
  section: RoadmapSection;
  sectionNo: number;
  labels: RoadmapLabels;
  expanded: boolean;
  onToggle: () => void;
}) {
  const total = section.lessons.length;
  const done = doneCount(section);
  const locked = allLocked(section);
  const complete = !locked && sectionComplete(section);
  const titleId = useId();
  const panelId = useId();
  const countId = useId();

  return (
    <li className="ngr-jcard">
      <div className="ngr-jcard__box">
        <div className="ngr-jcard__body">
          <h3 id={titleId} className="ngr-jcard__title">{sectionTitle(labels, sectionNo, section.title)}</h3>
          <div className="ngr-jcard__foot">
            {locked && <span className="ngr-jcard__status"><LockIcon size={16} /> {labels.unavailable}</span>}
            {complete && <span className="ngr-badge-done">{labels.completed}</span>}
            {total > 0 && (
              <button type="button" className="ngr-jcard__toggle" onClick={onToggle} aria-labelledby={`${titleId} ${countId}`}
                aria-expanded={expanded} aria-controls={panelId}>
                <span id={countId}>{done}/{total} {labels.lessonsWord}</span>
                <ChevronDownIcon size={18} />
              </button>
            )}
          </div>
          <div id={panelId} className="ngr-jcard__panel" hidden={!expanded}>
            {expanded && (
              <ol className="ngr-module__lessons">
                {section.lessons.map((lesson, i) => (
                  <li key={lesson.id}>
                    <LessonRow labels={labels} sectionNo={sectionNo} lessonNo={i + 1} lesson={lesson} />
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
