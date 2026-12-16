// SPDX-License-Identifier: AGPL-3.0-only
import type { UseQueryResult } from '@tanstack/react-query';
import type { CourseOutline } from './outline';

declare module '@openedx/frontend-app-learning' {
  function useCourseOutlineStructure(courseId?: string): UseQueryResult<CourseOutline | null>;
  function useCourseOutlineSidebar(): CourseOutline & {
    currentSidebar: string | null;
    isActiveEntranceExam?: boolean;
    isEnabledCompletionTracking?: boolean;
    isOutlinePending: boolean;
    handleUnitClick: (position: { activeUnitId: string; id: string }) => void;
  };
  function useSequenceNavigationMetadata(sequenceId: string, unitId?: string): {
    isLastUnit: boolean;
    nextLink?: string;
    previousLink?: string;
  };
  function useIsPreview(): boolean;
  function getCoursewarePath(isPreview: boolean, courseId: string, sequenceId: string, unitId?: string): string;
}
