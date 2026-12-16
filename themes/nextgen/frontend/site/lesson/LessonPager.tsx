// SPDX-License-Identifier: AGPL-3.0-only
import { Link } from 'react-router-dom';
import { UnitNavigation, useCourseOutlineStructure, useSequenceNavigationMetadata } from '@openedx/frontend-app-learning';

import { useLessonLabels } from './labels';

interface LessonPagerProps {
  courseId: string;
  sequenceId: string;
  unitId: string | null;
  onClickNext: () => void;
  onClickPrevious: () => void;
}

export function LessonPager({ courseId, sequenceId, unitId, onClickNext, onClickPrevious }: LessonPagerProps) {
  const labels = useLessonLabels();
  const { data: outline } = useCourseOutlineStructure(courseId);
  const { previousLink, nextLink, isLastUnit } = useSequenceNavigationMetadata(sequenceId, unitId ?? undefined);

  if (isLastUnit || !unitId || (!previousLink && !nextLink)) {
    return (
      <UnitNavigation courseId={courseId} sequenceId={sequenceId} unitId={unitId ?? undefined}
        onClickPrevious={onClickPrevious} onClickNext={onClickNext} />
    );
  }

  const card = (direction: 'prev' | 'next', link: string, onClick: () => void) => {
    const [targetSequenceId, targetUnitId] = link.split('/').slice(-2);
    const changesLesson = targetSequenceId !== sequenceId;
    const label = direction === 'prev'
      ? (changesLesson ? labels.prevLesson : labels.prevUnit)
      : (changesLesson ? labels.nextLesson : labels.nextUnit);
    const title = changesLesson ? outline?.sequences[targetSequenceId]?.title : outline?.units[targetUnitId]?.title;

    return (
      <Link to={link} onClick={onClick} className={`ngr-pager__card ngr-pager__card--${direction}`}>
        <span className="ngr-pager__eyebrow">{label}</span>
        {title && <span className="ngr-pager__title">{title}</span>}
      </Link>
    );
  };

  return (
    <nav aria-label={labels.pagerAria} className="ngr-pager">
      {previousLink ? card('prev', previousLink, onClickPrevious) : <span aria-hidden="true" />}
      {nextLink && card('next', nextLink, onClickNext)}
    </nav>
  );
}
