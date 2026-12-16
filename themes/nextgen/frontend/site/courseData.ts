// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedHttpClient, getHttpClient, useAuthenticatedUser, useSiteConfig } from '@openedx/frontend-base';
import { useQuery } from '@tanstack/react-query';

interface CourseMedia {
  media?: {
    image?: { large?: string };
    course_image?: { uri?: string };
  };
}

interface CourseProgress {
  completion_summary?: {
    complete_count: number;
    incomplete_count: number;
    locked_count: number;
  };
  course_grade?: { percent: number };
  disable_progress_graph?: boolean;
}

function retryTransientFailure(count: number, error: { response?: { status: number } }) {
  return count === 0 && (!error.response || error.response.status >= 500);
}

export function useCourseCover(courseId: string) {
  const { lmsBaseUrl } = useSiteConfig();
  const user = useAuthenticatedUser();

  return useQuery({
    queryKey: ['nextgen', 'course-cover', lmsBaseUrl, courseId, user?.username],
    retry: retryTransientFailure,
    queryFn: async ({ signal }) => {
      const client = user ? getAuthenticatedHttpClient() : getHttpClient();
      const { data } = await client.get<CourseMedia>(`${lmsBaseUrl}/api/courses/v1/courses/${encodeURIComponent(courseId)}`, { signal });
      const source = data.media?.image?.large || data.media?.course_image?.uri;
      if (typeof source !== 'string' || !source) return null;
      const url = new URL(source, lmsBaseUrl);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    },
  }).data;
}

export function useCourseCompletion(courseId?: string) {
  const { lmsBaseUrl } = useSiteConfig();
  const user = useAuthenticatedUser();

  return useQuery({
    queryKey: ['nextgen', 'course-completion', lmsBaseUrl, courseId, user?.username],
    enabled: Boolean(user && courseId),
    retry: retryTransientFailure,
    queryFn: async ({ signal }) => {
      const { data } = await getAuthenticatedHttpClient().get<CourseProgress>(
        `${lmsBaseUrl}/api/course_home/v1/progress/${encodeURIComponent(courseId ?? '')}`,
        { signal },
      );
      const summary = data.completion_summary;
      if (!summary || data.disable_progress_graph) return null;
      const completed = summary.complete_count;
      const total = completed + summary.incomplete_count + summary.locked_count;
      const grade = summary.locked_count === 0 ? data.course_grade?.percent : undefined;
      return Number.isFinite(total) && total > 0 ? { completed, total, grade } : null;
    },
  }).data;
}
