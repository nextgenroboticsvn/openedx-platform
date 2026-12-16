// SPDX-License-Identifier: AGPL-3.0-only
import { camelCaseObject, getAuthenticatedHttpClient, useAuthenticatedUser, useSiteConfig } from '@openedx/frontend-base';
import { useQuery } from '@tanstack/react-query';

import { resolveHttpUrl } from '../httpUrl';

export interface NextgenCourseTab {
  slug: string;
  title: string;
  url: string;
}

function retryTransientFailure(count: number, error: { response?: { status: number } }) {
  return count === 0 && (!error.response || error.response.status >= 500);
}

// Separate NextGen key: this query returns normalized { slug, title, url } tabs, not the native
// course metadata shape, so the native cache entry must not be reused or overwritten.
export const nextgenCourseTabsQueryKey = (lmsBaseUrl: string, courseId: string, username?: string) => (
  ['org.nextgenrobotics.frontend.header.courseMeta', lmsBaseUrl, courseId, username]
);

export function useNextgenCourseTabs(courseId: string | undefined) {
  const { lmsBaseUrl } = useSiteConfig();
  const user = useAuthenticatedUser();
  return useQuery({
    queryKey: nextgenCourseTabsQueryKey(lmsBaseUrl, courseId ?? '', user?.username),
    retry: retryTransientFailure,
    enabled: Boolean(courseId),
    queryFn: async ({ signal }): Promise<NextgenCourseTab[]> => {
      const { data } = await getAuthenticatedHttpClient().get(
        `${lmsBaseUrl}/api/course_home/course_metadata/${encodeURIComponent(courseId ?? '')}`,
        { signal },
      );
      const metadata = camelCaseObject(data) as { tabs?: Array<{ tabId?: string; title?: string; url?: string }> };
      return (metadata.tabs ?? []).flatMap((tab) => {
        const url = resolveHttpUrl(tab.url, lmsBaseUrl);
        if (!tab.tabId || !url) return [];
        return [{
          slug: tab.tabId === 'courseware' ? 'outline' : tab.tabId,
          title: tab.title ?? '',
          url,
        }];
      });
    },
  });
}
