// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 NextGen Robotics

import React, { useId } from 'react';
import { useIntl } from '@openedx/frontend-base';

import { useCourseCover } from '../courseData';
import CourseCompletionCard from '../CourseCompletionCard';
import { CourseCover } from './CourseHero';
import { ArrowRight } from './Icons';

interface OutlineSequence {
  title: string;
  sectionId?: string;
  showLink: boolean;
  resumeBlock?: boolean;
}

interface OverviewCardsProps {
  courseId: string;
  resumeCourseUrl: string;
  hasVisitedCourse: boolean;
  onResume: () => void;
  courseBlocks: {
    sections?: Record<string, { title: string }>;
    sequences?: Record<string, OutlineSequence>;
  };
}

export default function OverviewCards({ courseId, resumeCourseUrl, hasVisitedCourse, onResume, courseBlocks }: OverviewCardsProps) {
  const titleId = useId();
  const intl = useIntl();
  const cover = useCourseCover(courseId);
  const available = Object.values(courseBlocks.sequences ?? {}).filter(sequence => sequence.showLink);
  const point = available.find(sequence => sequence.resumeBlock) ?? (!hasVisitedCourse ? available[0] : undefined);
  const section = point?.sectionId ? courseBlocks.sections?.[point.sectionId] : undefined;
  const isVi = intl.locale.startsWith('vi');
  const title = isVi ? 'Bài học của bạn' : 'Your lesson';
  const action = hasVisitedCourse ? (isVi ? 'Tiếp tục học' : 'Resume course') : (isVi ? 'Bắt đầu học' : 'Start course');

  return (
    <div className="ngr-home__duo" data-testid="nextgen-course-overview">
      <CourseCompletionCard courseId={courseId} />
      <section aria-labelledby={titleId} className="ngr-card ngr-continue" data-testid="start-resume-card">
        <div className="ngr-continue__body">
          {section && <p className="ngr-eyebrow">{section.title}</p>}
          <div className="ngr-continue__head">
            <h2 id={titleId}>{point?.title ?? title}</h2>
          </div>
          <a className="ngr-btn" href={resumeCourseUrl} onClick={onResume}>{action}<ArrowRight /></a>
        </div>
        <CourseCover src={cover} className="ngr-continue__media" />
      </section>
    </div>
  );
}
