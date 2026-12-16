// SPDX-License-Identifier: AGPL-3.0-only
// Donor unit heading (nextgen-edx apps/ui/src/ngr-ui.jsx UnitTitle, lines 3383-3425): kind
// badge, lesson title, meta line and the top navigation. It replaces the default content of
// org.openedx.frontend.slot.learning.unitTitle.v1 and keeps the slot's own
// renderUnitNavigation(true) so the native previous/next behavior stays. Donor fields the
// outline does not carry (teacher, video duration) are left out; the kind badge maps the
// outline's unit icon — the same field the native UnitIcon renders.
import React from 'react';
import { useCourseOutlineStructure, type UnitTitleSlotProps } from '@openedx/frontend-app-learning';

import { useLessonLabels } from './labels';

export function UnitHeader({ courseId, sequenceId, unitId, unit, renderUnitNavigation }: UnitTitleSlotProps) {
  const labels = useLessonLabels();
  const { data: outline } = useCourseOutlineStructure(courseId);

  const outlineUnit = outline?.units[unitId];
  const kind = outlineUnit?.icon === 'video'
    ? { label: labels.videoWord, cls: 'video' }
    : outlineUnit?.icon === 'problem'
      ? { label: labels.problemWord, cls: 'quiz' }
      : outlineUnit ? { label: labels.contentWord, cls: 'info' } : null;

  let meta: string | null = null;
  if (outline) {
    const section = Object.values(outline.sections).find(item => item.sequenceIds.includes(sequenceId));
    meta = section?.title ?? null;
  }
  const unitNavigation = renderUnitNavigation(true);

  return (
    <div className="ngr-unit">
      <div className="ngr-unit__top">
        {kind && (
          <span className={`ngr-unit__kind ngr-unit__kind--${kind.cls}`}>{kind.label}</span>
        )}
        <div className="ngr-unit__tools">
          {unitNavigation && <div className="ngr-unit__nav">{unitNavigation}</div>}
        </div>
      </div>
      <h1 className="ngr-unit__title">{unit.title}</h1>
      {meta && <p className="ngr-unit__meta">{meta}</p>}
    </div>
  );
}
