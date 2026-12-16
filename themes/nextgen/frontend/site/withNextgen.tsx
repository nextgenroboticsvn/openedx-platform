// SPDX-License-Identifier: AGPL-3.0-only
import type { SiteConfig } from '@openedx/frontend-base';
import { catalogApp } from '@openedx/frontend-app-catalog';
import { brandApp } from './brandSlots';
import { nextgenCourseHomeApp } from './courseHome/app';
import { nextgenHeaderApp } from './header';
import { learningViewsApp } from './learningViews';
import { nextgenPortalApp } from './portal';

import './brand/tokens.css';
import './dashboard.css';
import './learnerSurfaces.css';

export function withNextgen(config: SiteConfig): SiteConfig {
  const apps = (config.apps ?? []).map(app => (app.appId === catalogApp.appId ? {
    ...app,
    config: { LEARNING_BASE_URL: `${config.baseUrl.replace(/\/$/, '')}/learning`, ...app.config },
  } : app));

  return {
    ...config,
    siteName: 'NextGen Robotics',
    runtimeConfigJsonUrl: config.runtimeConfigJsonUrl ?? `${config.lmsBaseUrl}/api/frontend_site_config/v1/`,
    apps: [
      ...apps,
      brandApp,
      nextgenHeaderApp,
      learningViewsApp,
      nextgenCourseHomeApp,
      nextgenPortalApp,
    ],
  };
}
