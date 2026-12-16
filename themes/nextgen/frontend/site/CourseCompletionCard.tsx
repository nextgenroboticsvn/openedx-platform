// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { useIntl } from '@openedx/frontend-base';

import { useCourseCompletion } from './courseData';
import { Medal } from './courseHome/Icons';

export default function CourseCompletionCard({ courseId }: { courseId: string }) {
  const intl = useIntl();
  const completion = useCourseCompletion(courseId);
  if (!completion) return null;

  const title = intl.locale.startsWith('vi') ? 'Tiến độ khóa học' : 'Course progress';
  const status = intl.locale.startsWith('vi') ? 'Hoàn thành' : 'Complete';
  const percentage = intl.formatNumber(completion.completed / completion.total, { style: 'percent' });

  return (
    <section className="ngr-card ngr-progress ngr-course-completion">
      <h2>{title}</h2>
      <div className="ngr-progress__row">
        <p><strong>{percentage}</strong> {status}</p>
        <Medal />
      </div>
      <progress value={completion.completed} max={completion.total} aria-label={title} />
      <p>{intl.formatNumber(completion.completed)} / {intl.formatNumber(completion.total)}</p>
    </section>
  );
}
