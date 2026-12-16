// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { useIntl } from '@openedx/frontend-base';
import type { CourseHomeSectionOutlineSlotProps } from '@openedx/frontend-app-learning';

import { useCourseCover } from '../courseData';
import { Roadmap, type RoadmapSection } from '../roadmap';

interface CourseOutlineSequence {
  title: string;
  complete: boolean;
  showLink: boolean;
  navigationDisabled?: boolean;
  description: string | null;
  due: string | null;
  effortTime: number | null;
}

interface CourseRoadmapProps extends CourseHomeSectionOutlineSlotProps {
  sequences: Record<string, CourseOutlineSequence>;
  getSequenceUrl: (courseId: string, sequenceId: string) => string;
  userTimezone?: string;
}

export default function CourseRoadmap({
  courseId, sections, sectionIds, sequences, expandAll, getSequenceUrl, userTimezone,
}: CourseRoadmapProps) {
  const intl = useIntl();
  const cover = useCourseCover(courseId);
  const roadmapSections: RoadmapSection[] = sectionIds.map(id => {
    const section = sections[id];
    return {
      id,
      title: section.title,
      complete: section.complete,
      resumeBlock: section.resumeBlock,
      lessons: section.sequenceIds.flatMap(sequenceId => {
        const sequence = sequences[sequenceId];
        if (!sequence) return [];
        const { due, effortTime } = sequence;

        return [{
          id: sequenceId,
          title: sequence.title,
          complete: sequence.complete,
          description: sequence.description,
          deadline: due && Number.isFinite(Date.parse(due)) ? intl.formatDate(due, {
            day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit',
            timeZone: userTimezone || undefined, timeZoneName: 'short',
          }) : null,
          duration: effortTime && effortTime > 0 ? intl.formatNumber(Math.ceil(effortTime / 60), {
            style: 'unit', unit: 'minute', unitDisplay: 'short',
          }) : null,
          locked: sequence.navigationDisabled === true || !sequence.showLink,
          url: sequence.showLink && !sequence.navigationDisabled ? getSequenceUrl(courseId, sequenceId) : null,
        }];
      }),
    };
  });

  return (
    <Roadmap key={`${courseId}:${expandAll}`} sections={roadmapSections} cover={cover}
      anchorId="courseHome-outline" expandAll={expandAll} />
  );
}
