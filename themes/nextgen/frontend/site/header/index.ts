// SPDX-License-Identifier: AGPL-3.0-only
import { WidgetOperationTypes, type App } from '@openedx/frontend-base';

import NextgenCourseTabs from './courseTabs';
import NextgenDesktopLayout, { NextgenMobileLayout } from './headerLayout';

// Validated frontend-base shell widgets (pinned 37876639): the header slot renders the desktop and
// mobile layout widgets, DefaultLayout renders the course bar widget under the header.
export const nextgenHeaderApp: App = {
  appId: 'org.nextgenrobotics.frontend.header',
  slots: [
    {
      id: 'org.nextgenrobotics.widget.header.desktopLayout.v1',
      slotId: 'org.openedx.frontend.slot.header.desktop.v1',
      relatedId: 'org.openedx.frontend.widget.header.desktopLayout.v1',
      op: WidgetOperationTypes.REPLACE,
      component: NextgenDesktopLayout,
    },
    {
      id: 'org.nextgenrobotics.widget.header.mobileLayout.v1',
      slotId: 'org.openedx.frontend.slot.header.mobile.v1',
      relatedId: 'org.openedx.frontend.widget.header.mobileLayout.v1',
      op: WidgetOperationTypes.REPLACE,
      component: NextgenMobileLayout,
    },
    {
      id: 'org.nextgenrobotics.widget.header.courseTabs.v1',
      slotId: 'org.openedx.frontend.slot.header.courseNavigationBar.v1',
      relatedId: 'org.openedx.frontend.widget.header.courseNavigationBar.v1',
      op: WidgetOperationTypes.REPLACE,
      component: NextgenCourseTabs,
    },
  ],
};
