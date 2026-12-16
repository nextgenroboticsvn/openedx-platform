// SPDX-License-Identifier: AGPL-3.0-only
import { readFileSync } from 'node:fs';

export function readBuildOrigins(path) {
  const values = JSON.parse(readFileSync(path, 'utf8'));
  const origins = {};
  for (const name of ['lms', 'cms', 'site', 'authoring']) {
    const value = values?.[name];
    if (typeof value !== 'string' || !/^https?:\/\//.test(value)) {
      throw new Error(`${name} must be an absolute HTTP(S) origin in ${path}`);
    }
    const { origin } = new URL(value);
    if (value !== origin && value !== `${origin}/`) {
      throw new Error(`${name} must contain only scheme, host, and optional port in ${path}`);
    }
    origins[name] = origin;
  }
  return origins;
}

export function siteBuildConfig({ lms, cms, site }) {
  const config = {
    baseUrl: site,
    lmsBaseUrl: lms,
    cmsBaseUrl: cms,
    loginUrl: `${lms}/login`,
    logoutUrl: `${lms}/logout`,
    runtimeConfigJsonUrl: `${lms}/api/frontend_site_config/v1/`,
  };
  return `export default withNextgen({
  ...siteConfig,
  ...${JSON.stringify(config, null, 2)},
  externalRoutes: siteConfig.externalRoutes?.map(route => (
    route.role === 'org.openedx.frontend.role.logout' ? { ...route, url: ${JSON.stringify(config.logoutUrl)} } : route
  )),
});`;
}

export function authoringBuildEnv({ lms, cms, site, authoring }) {
  const settings = {
    APP_ID: 'authoring',
    PUBLIC_PATH: '/authoring/',
    BASE_URL: `${authoring}/authoring`,
    MFE_CONFIG_API_URL: `${lms}/api/mfe_config/v1`,
    LMS_BASE_URL: lms,
    STUDIO_BASE_URL: cms,
    LEARNING_BASE_URL: `${site}/learning`,
    LOGIN_URL: `${lms}/login`,
    LOGOUT_URL: `${lms}/logout`,
    REFRESH_ACCESS_TOKEN_ENDPOINT: `${lms}/login_refresh`,
    MARKETING_SITE_BASE_URL: lms,
    CSRF_TOKEN_API_PATH: '/csrf/api/v1/token',
    ACCESS_TOKEN_COOKIE_NAME: 'edx-jwt-cookie-header-payload',
    USER_INFO_COOKIE_NAME: 'edx-user-info',
    LANGUAGE_PREFERENCE_COOKIE_NAME: 'openedx-language-preference',
    ENABLE_NEW_RELIC: 'false',
  };
  return `${Object.entries(settings).map(([key, value]) => `${key}=${value}`).join('\n')}\n`;
}
