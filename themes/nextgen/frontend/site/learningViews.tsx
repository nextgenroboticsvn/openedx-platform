// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { WidgetOperationTypes, type App } from '@openedx/frontend-base';
import {
  CoursewareTab,
  coursewareTabSlotId,
  coursewareTabWidgetId,
  ProgressTab,
  progressTabSlotId,
  progressTabWidgetId,
  type CoursewareTabProps,
  type ProgressTabProps,
} from '@openedx/frontend-app-learning';

import { lessonApp } from './lesson';
import './learningViews.css';

function NextgenCourseware(props: CoursewareTabProps) {
  return (
    <div className="ngr-unit-view d-flex flex-column flex-grow-1">
      <CoursewareTab {...props} />
    </div>
  );
}

function NextgenProgress(props: ProgressTabProps) {
  return (
    <div className="ngr-progress-view">
      <ProgressTab {...props} />
    </div>
  );
}

export const learningViewsApp: App = {
  appId: 'org.nextgenrobotics.frontend.learning.views',
  slots: [
    {
      id: 'org.nextgenrobotics.widget.courseware.v1',
      slotId: coursewareTabSlotId,
      relatedId: coursewareTabWidgetId,
      op: WidgetOperationTypes.REPLACE,
      component: NextgenCourseware,
    },
    {
      id: 'org.nextgenrobotics.widget.progress.v1',
      slotId: progressTabSlotId,
      relatedId: progressTabWidgetId,
      op: WidgetOperationTypes.REPLACE,
      component: NextgenProgress,
    },
    ...lessonApp.slots,
  ],
};
