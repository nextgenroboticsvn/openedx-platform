// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedHttpClient, useAuthenticatedUser, useSiteConfig } from '@openedx/frontend-base';
import { useQuery } from '@tanstack/react-query';

export interface LearnerCourse {
  course: { bannerImgSrc: string | null; courseName: string; courseNumber: string };
  courseProvider: { name: string } | null;
  courseRun: { courseId: string; isStarted: boolean } | null;
  enrollment: { isEnrolled: boolean } | null;
}

interface CourseCertificate {
  course_id: string;
  course_display_name: string | null;
  certificate_type: string;
  created_date: string;
  status: string;
  is_passing: boolean;
  download_url: string | null;
  uuid: string | null;
}

export function useLearnerHome(enabled = true) {
  const username = useAuthenticatedUser()?.username;
  const { lmsBaseUrl } = useSiteConfig();
  const query = useQuery({
    queryKey: ['nextgen', 'learner-home', lmsBaseUrl, username],
    enabled: enabled && Boolean(username),
    queryFn: async ({ signal }) => {
      // The LMS reserves the `user` parameter for staff masquerade.
      const { data } = await getAuthenticatedHttpClient().get<{ courses: LearnerCourse[] }>(
        `${lmsBaseUrl}/api/learner_home/init`, { signal },
      );
      return data;
    },
    retry: false,
  });
  return { data: query.data ?? null, hasError: query.isError, refetch: query.refetch };
}

export function useCertificates() {
  const username = useAuthenticatedUser()?.username;
  const { lmsBaseUrl } = useSiteConfig();
  const query = useQuery({
    queryKey: ['nextgen', 'certificates', lmsBaseUrl, username],
    enabled: Boolean(username),
    queryFn: async ({ signal }) => {
      const { data } = await getAuthenticatedHttpClient().get<CourseCertificate[]>(
        `${lmsBaseUrl}/api/certificates/v0/certificates/${encodeURIComponent(username ?? '')}/`, { signal },
      );
      return data;
    },
    retry: false,
  });
  return { data: query.data ?? null, hasError: query.isError, refetch: query.refetch };
}

export function enrolledCourses(home: { courses: LearnerCourse[] } | null) {
  return home?.courses.filter(course => course.enrollment?.isEnrolled && course.courseRun?.courseId) ?? null;
}

export function assetUrl(source: string | null, lmsBaseUrl: string) {
  if (!source?.trim()) return null;
  try {
    const url = new URL(source, lmsBaseUrl);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
