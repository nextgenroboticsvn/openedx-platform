// SPDX-License-Identifier: AGPL-3.0-only
import { WidgetOperationTypes, type App } from '@openedx/frontend-base';
import {
  courseOutlineSidebarSlotId,
  sequenceBottomNavigationSlotId,
  unitTitleSlotId,
} from '@openedx/frontend-app-learning';

import { LessonSidebar } from './LessonSidebar';
import { LessonPager } from './LessonPager';
import { UnitHeader } from './UnitHeader';
import './lesson.css';

// The lesson page (courseware) as the donor draws it: the Lộ trình sidebar on the outline
// slot, the Trước/Tiếp theo cards on the bottom navigation slot, and the donor unit heading on
// the unit title slot. Each replaces that slot's default content; every native callback,
// trigger slot and auxiliary sidebar around them keeps running.
export const lessonApp = {
  appId: 'org.nextgenrobotics.frontend.learning.lesson',
  slots: [
    {
      id: 'org.nextgenrobotics.widget.lesson.sidebar.v1',
      slotId: courseOutlineSidebarSlotId,
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: LessonSidebar,
    },
    {
      id: 'org.nextgenrobotics.widget.lesson.pager.v1',
      slotId: sequenceBottomNavigationSlotId,
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: LessonPager,
    },
    {
      id: 'org.nextgenrobotics.widget.lesson.unitHeader.v1',
      slotId: unitTitleSlotId,
      relatedId: 'defaultContent',
      op: WidgetOperationTypes.REPLACE,
      component: UnitHeader,
    },
  ],
} satisfies App;
