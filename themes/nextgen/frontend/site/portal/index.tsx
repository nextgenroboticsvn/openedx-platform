// SPDX-License-Identifier: AGPL-3.0-only
import { authenticatedLoader, WidgetOperationTypes, type App } from '@openedx/frontend-base';

import { NextgenAchievementsPage } from './achievements';
import { CourseCardProgress } from './CourseCardProgress';
import { LearnerDashboardHero } from './dashboard';
import { NextgenCommunityPage } from './community';
import { ProfilePortalCard } from './profile';
import { PortalSidebarCard } from './sidebar';

import './portal.css';

// Slot ids declared by the pinned learner dashboard (63408c78) and profile app.
const learnerDashboardCourseListSlotId = 'org.openedx.frontend.slot.learnerDashboard.courseList.v1';
const learnerDashboardSidebarSlotId = 'org.openedx.frontend.slot.learnerDashboard.widgetSidebar.v1';
const profileFieldsSlotId = 'org.openedx.frontend.slot.profile.additionalProfileFields.v1';

export const nextgenPortalApp: App = {
  appId: 'org.nextgenrobotics.frontend.portal',
  routes: [
    {
      id: 'org.nextgenrobotics.route.portal.achievements',
      path: '/portal/thanh-tich',
      loader: authenticatedLoader,
      element: <NextgenAchievementsPage />,
    },
    {
      id: 'org.nextgenrobotics.route.portal.community',
      path: '/portal/cong-dong',
      loader: authenticatedLoader,
      element: <NextgenCommunityPage />,
    },
  ],
  slots: [
    {
      slotId: learnerDashboardCourseListSlotId,
      id: 'org.nextgenrobotics.widget.learnerDashboard.hero.v1',
      op: WidgetOperationTypes.PREPEND,
      component: LearnerDashboardHero,
    },
    {
      slotId: learnerDashboardSidebarSlotId,
      id: 'org.nextgenrobotics.widget.learnerDashboard.portalCard.v1',
      op: WidgetOperationTypes.APPEND,
      component: PortalSidebarCard,
    },
    {
      slotId: 'org.openedx.frontend.slot.learnerDashboard.courseCardBanner.v1',
      id: 'org.nextgenrobotics.widget.learnerDashboard.progress.v1',
      op: WidgetOperationTypes.PREPEND,
      component: CourseCardProgress,
    },
    {
      slotId: profileFieldsSlotId,
      id: 'org.nextgenrobotics.widget.profile.portalCard.v1',
      op: WidgetOperationTypes.APPEND,
      component: ProfilePortalCard,
    },
  ],
};
