// SPDX-License-Identifier: AGPL-3.0-only
import React, { useState } from 'react';

import { isLessonLocked } from './helpers';
import { LessonCard, UpcomingCard, type PreviewEntry } from './LessonCard';
import { useRoadmapLabels } from './labels';
import { JourneyCard } from './JourneyCard';
import type { RoadmapProps } from './types';

export function Roadmap({ sections, cover, anchorId, showUpcoming, expandAll }: RoadmapProps) {
  const labels = useRoadmapLabels();
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const entries: PreviewEntry[] = sections.flatMap((section, si) => section.lessons.map((lesson, li) => ({
    section,
    sectionNo: si + 1,
    lesson,
    lessonNo: li + 1,
  })));
  const next = entries.filter((e) => !e.lesson.complete && !isLessonLocked(e.lesson)).slice(0, 4);
  const upcoming = showUpcoming
    ? entries.filter((e) => isLessonLocked(e.lesson) && !e.lesson.complete).slice(0, Math.max(0, 4 - next.length))
    : [];
  const currentSectionId = sections.find((section) => section.lessons.some(
    (lesson) => !lesson.complete && !isLessonLocked(lesson),
  ))?.id ?? null;
  const hasResume = sections.some((section) => section.resumeBlock === true);
  const upNextId = 'ngr-roadmap-upnext';
  const contentId = 'ngr-roadmap-content';

  return (
    <div id={anchorId} className="ngr-roadmap" aria-label={labels.roadmapTitle}>
      {next.length + upcoming.length > 0 && (
        <section className="ngr-roadmap__section" aria-labelledby={upNextId}>
          <div className="ngr-section-head">
            <h2 id={upNextId} className="ngr-h2">{labels.upNextTitle}</h2>
            <a className="ngr-link" href={`#${contentId}`}>{labels.viewAll} →</a>
          </div>
          <ul className="ngr-grid">
            {next.map((e) => (
              <LessonCard key={`${e.section.id}-${e.lesson.id}`} entry={e} labels={labels} cover={cover} />
            ))}
            {upcoming.map((e) => (
              <UpcomingCard key={`${e.section.id}-${e.lesson.id}`} entry={e} labels={labels} />
            ))}
          </ul>
        </section>
      )}
      <section className="ngr-roadmap__section" aria-labelledby={contentId}>
        <div className="ngr-section-head">
          <h2 id={contentId} className="ngr-h2">{labels.contentTitle}</h2>
        </div>
        <ol className="ngr-journey">
          {sections.map((section, i) => {
            const defaultExpanded = expandAll === true
              || (expandAll !== false
                && (section.resumeBlock === true || (!hasResume && section.id === currentSectionId)));
            const expanded = toggled[section.id] ?? defaultExpanded;
            return (
              <JourneyCard key={section.id} section={section} sectionNo={i + 1} labels={labels}
                expanded={expanded}
                onToggle={() => setToggled((t) => ({ ...t, [section.id]: !expanded }))} />
            );
          })}
        </ol>
      </section>
    </div>
  );
}
