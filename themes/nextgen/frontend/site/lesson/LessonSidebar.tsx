// SPDX-License-Identifier: AGPL-3.0-only
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCoursewarePath, useCourseOutlineSidebar, useIsPreview } from '@openedx/frontend-app-learning';

import { BookIcon, CheckIcon, ChevronDownIcon, LockIcon } from './icons';
import type { OutlineSection, OutlineSequence } from './outline';
import { useLessonLabels } from './labels';

interface LessonSidebarProps {
  courseId: string;
  sequenceId: string | null;
  unitId: string | null;
}

const COURSE_OUTLINE_SIDEBAR_ID = 'COURSE_OUTLINE';

export function LessonSidebar({ courseId, sequenceId, unitId }: LessonSidebarProps) {
  const labels = useLessonLabels();
  const isPreview = useIsPreview();
  const {
    currentSidebar, isActiveEntranceExam, isEnabledCompletionTracking, isOutlinePending,
    sections, sequences, units, handleUnitClick,
  } = useCourseOutlineSidebar();
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState(false);
  const activeRef = useRef<HTMLLIElement | null>(null);
  const scrolledFor = useRef<string | null>(null);

  useEffect(() => {
    const el = activeRef.current;
    const list = el?.closest('.ngr-ls__body');
    if (el && list instanceof HTMLElement && scrolledFor.current !== sequenceId) {
      scrolledFor.current = sequenceId;
      list.scrollTop = Math.max(0, el.offsetTop - list.offsetTop - 80);
    }
  });

  if (isActiveEntranceExam || currentSidebar !== COURSE_OUTLINE_SIDEBAR_ID) return null;
  const unitUrl = (sequence: string, unit: string) => getCoursewarePath(isPreview, courseId, sequence, unit);
  const markLeavingUnit = (targetUnitId: string) => {
    if (unitId && units[unitId] && units[targetUnitId]) handleUnitClick({ activeUnitId: unitId, id: targetUnitId });
  };

  const renderUnitItems = (sequence: OutlineSequence) => {
    if (!sequence.unitIds.includes(unitId ?? '') || sequence.unitIds.length < 2) return null;
    return (
      <ol className="ngr-ls__items">
        {sequence.unitIds.map((id) => {
          const unit = units[id];
          if (!unit) return null;
          const on = id === unitId;
          return (
            <li key={id}>
              <Link
                to={unitUrl(sequence.id, id)}
                onClick={() => markLeavingUnit(id)}
                aria-current={on ? 'step' : undefined}
                className={`ngr-ls__item${on ? ' ngr-ls__item--on' : ''}`}
              >
                <span>{unit.title}</span>
                {isEnabledCompletionTracking && unit.complete && <span className="ngr-ls__ok"><CheckIcon size={13} /></span>}
              </Link>
            </li>
          );
        })}
      </ol>
    );
  };

  const renderSection = (section: OutlineSection, index: number) => {
    const isCurrent = section.sequenceIds.includes(sequenceId ?? '');
    const lockedSection = section.sequenceIds.length > 0
      && section.sequenceIds.every((id) => sequences[id]?.type === 'lock' || !sequences[id]?.unitIds.length);
    const expanded = !lockedSection
      && (toggled[section.id] !== undefined ? toggled[section.id] : true);
    const doneLessons = section.sequenceIds.filter((id) => sequences[id]?.complete).length;
    const tone = index % 2 === 0 ? 'blue' : 'green';
    const head = (
      <>
        <span className={`ngr-ls__tag ngr-ls__tag--${lockedSection ? 'locked' : tone}`}>
          {index === 0 ? labels.introTag : `${labels.lessonTag} ${index + 1}`}
        </span>
        <span className="ngr-ls__mtitle">{section.title}</span>
        {lockedSection ? (
          <span className="ngr-ls__mmeta"><LockIcon size={13} /> {labels.unavailable}</span>
        ) : (
          <span className="ngr-ls__mmeta">{doneLessons}/{section.sequenceIds.length}</span>
        )}
      </>
    );
    return (
      <section key={section.id} className={`ngr-ls__module${isCurrent ? ' ngr-ls__module--current' : ''}`}>
        {lockedSection ? (
          <div className="ngr-ls__mhead ngr-ls__mhead--locked">{head}</div>
        ) : (
          <button
            type="button"
            className="ngr-ls__mhead"
            aria-expanded={expanded}
            onClick={() => setToggled((t) => ({ ...t, [section.id]: !expanded }))}
          >
            {head}
          </button>
        )}
        {expanded && (
          <ol className="ngr-ls__lessons">
            {section.sequenceIds.map((id, li) => {
              const sequence = sequences[id];
              // A sequence the outline dropped is not available to this learner: no row at all.
              if (!sequence) return null;
              const isHere = id === sequenceId;
              const finished = isEnabledCompletionTracking && sequence.complete;
              const nextDone = li + 1 < section.sequenceIds.length
                && (sequences[section.sequenceIds[li + 1]]?.complete ?? false);
              const state = finished ? 'done' : isHere ? 'here' : 'open';
              const target = sequence.unitIds[0];
              const locked = sequence.type === 'lock' || !target;
              const { completed = 0, total = 0 } = sequence.completionStat ?? {};
              return (
                <React.Fragment key={id}>
                  <li
                    ref={isHere ? activeRef : undefined}
                    className={`ngr-ls__lesson${li === section.sequenceIds.length - 1 ? ' ngr-ls__lesson--last' : ''}`}
                  >
                    <span aria-hidden="true" className={`ngr-ls__rail${finished && nextDone ? ' ngr-ls__rail--done' : ''}`} />
                    <span aria-hidden="true" className={`ngr-ls__dot ngr-ls__dot--${state}`}>
                      {state === 'done' ? <CheckIcon size={14} /> : state === 'here' ? <span /> : null}
                    </span>
                    {locked ? (
                      <span className="ngr-ls__row ngr-ls__row--scheduled">
                        <span className="ngr-ls__num">{index + 1}.{li + 1}</span>
                        <span className="ngr-ls__text"><b>{sequence.title}</b></span>
                        <span className="ngr-ls__pill"><LockIcon size={13} /> {labels.unavailable}</span>
                      </span>
                    ) : (
                      <Link
                        to={unitUrl(sequence.id, target)}
                        onClick={() => markLeavingUnit(target)}
                        aria-current={isHere ? 'page' : undefined}
                        className={`ngr-ls__row${isHere ? ' ngr-ls__row--here' : ''}`}
                      >
                        <span className="ngr-ls__num">{index + 1}.{li + 1}</span>
                        <span className="ngr-ls__text"><b>{sequence.title}</b></span>
                        {finished ? <span className="ngr-ls__pill ngr-ls__pill--done">{labels.completed}</span>
                          : isHere ? <span className="ngr-ls__pill ngr-ls__pill--here">{labels.inProgress}</span>
                            : isEnabledCompletionTracking && total > 0 && completed > 0
                              ? <span className="ngr-ls__pill">{completed}/{total}</span>
                              : null}
                        {isHere && isEnabledCompletionTracking && !finished && total > 0 && (
                          <span className="ngr-ls__bar" aria-hidden="true">
                            <span style={{ width: `${Math.round((100 * completed) / total)}%` }} />
                          </span>
                        )}
                      </Link>
                    )}
                  </li>
                  {isHere && !locked && renderUnitItems(sequence)}
                </React.Fragment>
              );
            })}
          </ol>
        )}
      </section>
    );
  };

  return (
    <aside className={`ngr-ls${open ? ' ngr-ls--open' : ''}`} aria-label={labels.sidebarTitle}>
      <div className="ngr-ls__card">
        <button type="button" className="ngr-ls__head" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className="ngr-blue"><BookIcon size={24} /></span>
          <span className="ngr-ls__heading">{labels.sidebarTitle}</span>
          <span className="ngr-ls__fold"><ChevronDownIcon size={18} /></span>
        </button>
        <div className="ngr-ls__body">
          {isOutlinePending ? <p role="status">{labels.loading}</p> : Object.values(sections).map(renderSection)}
        </div>
      </div>
    </aside>
  );
}
