// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { type App, WidgetOperationTypes } from '@openedx/frontend-base';
import {
  courseHomeSectionOutlineSlotId,
  OutlineTab,
  outlineTabSlotId,
  outlineTabWidgetId,
  type OutlineTabSlotProps,
} from '@openedx/frontend-app-learning';

import CourseHero from './CourseHero';
import CourseRoadmap from './CourseRoadmap';
import OverviewCards from './OverviewCards';
import '../courseHome.css';
import '../roadmap/roadmap.css';

function NextgenOutlineTab({ courseId }: OutlineTabSlotProps) {
  return <div className="ngr-course-home"><OutlineTab courseId={courseId} /></div>;
}

export const nextgenCourseHomeApp: App = {
  appId: 'org.nextgenrobotics.frontend.learning',
  slots: [
    {
      id: 'org.nextgenrobotics.widget.courseHome.v1',
      slotId: outlineTabSlotId,
      relatedId: outlineTabWidgetId,
      op: WidgetOperationTypes.REPLACE,
      component: NextgenOutlineTab,
    },
    {
      id: 'org.nextgenrobotics.widget.courseHero.v1',
      slotId: 'org.nextgenrobotics.frontend.slot.courseHero.v1',
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: CourseHero,
    },
    {
      id: 'org.nextgenrobotics.widget.courseResume.v1',
      slotId: 'org.nextgenrobotics.frontend.slot.courseResume.v1',
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: OverviewCards,
    },
    {
      id: 'org.nextgenrobotics.widget.courseRoadmap.v1',
      slotId: courseHomeSectionOutlineSlotId,
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: CourseRoadmap,
    },
  ],
};
