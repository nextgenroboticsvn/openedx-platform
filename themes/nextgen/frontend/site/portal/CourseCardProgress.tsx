// SPDX-License-Identifier: AGPL-3.0-only
import { getLinkProps, useIntl } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';
import { useEffect, useRef, useState } from 'react';

import { useCourseCompletion } from '../courseData';

export function CourseCardProgress({ courseId, progressUrl }: { courseId?: string; progressUrl?: string }) {
  const intl = useIntl();
  const summaryRef = useRef<HTMLDivElement>(null);
  const [visibleCourse, setVisibleCourse] = useState<string>();
  const completion = useCourseCompletion(visibleCourse === courseId ? courseId : undefined);

  useEffect(() => {
    if (!courseId || courseId === visibleCourse || !summaryRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleCourse(courseId);
        observer.disconnect();
      }
    }, { rootMargin: '180px' });
    observer.observe(summaryRef.current);
    return () => observer.disconnect();
  }, [courseId, visibleCourse]);

  if (!completion) return courseId ? <div ref={summaryRef} /> : null;

  const vi = intl.locale.startsWith('vi');
  const label = vi ? 'Tiến độ khóa học' : 'Course progress';
  const { completed, total, grade } = completion;
  const formatPercent = (ratio: number) => intl.formatNumber(ratio, { style: 'percent' });

  return (
    <div className="ngr-dashboard-progress">
      <progress aria-label={label} value={completed} max={total} />
      <p>{label} · {formatPercent(completed / total)}
        {progressUrl && typeof grade === 'number' && Number.isFinite(grade) && (
          <span> · {vi ? 'Điểm hiện tại' : 'Current grade'} {formatPercent(grade)}</span>
        )}
      </p>
      {progressUrl && <Hyperlink {...getLinkProps(progressUrl)}>{vi ? 'Xem điểm' : 'View grades'}</Hyperlink>}
    </div>
  );
}
