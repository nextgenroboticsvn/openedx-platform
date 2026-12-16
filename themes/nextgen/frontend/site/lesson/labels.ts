// SPDX-License-Identifier: AGPL-3.0-only
import { useIntl } from '@openedx/frontend-base';

// Lesson-page strings copied from the donor lesson surfaces (ngr-ui.jsx LessonSidebar
// lines 2430-2550, UnitTitle lines 3384-3425, LessonPager lines 3429-3493).

export type LessonLabels = {
  sidebarTitle: string;
  introTag: string;
  lessonTag: string;
  completed: string;
  inProgress: string;
  unavailable: string;
  loading: string;
  prevUnit: string;
  nextUnit: string;
  prevLesson: string;
  nextLesson: string;
  pagerAria: string;
  contentWord: string;
  videoWord: string;
  problemWord: string;
};

const VI: LessonLabels = {
  sidebarTitle: 'Lộ trình khóa học',
  introTag: 'GIỚI THIỆU',
  lessonTag: 'BÀI',
  completed: 'Hoàn thành',
  inProgress: 'Đang học',
  unavailable: 'Không khả dụng',
  loading: 'Đang tải lộ trình…',
  prevUnit: '← Phần trước',
  nextUnit: 'Phần tiếp theo →',
  prevLesson: '← Bài trước',
  nextLesson: 'Bài tiếp theo →',
  pagerAria: 'Chuyển bài học',
  contentWord: 'Bài học',
  videoWord: 'Video bài giảng',
  problemWord: 'Quiz',
};

const EN: LessonLabels = {
  sidebarTitle: 'Course roadmap',
  introTag: 'INTRO',
  lessonTag: 'LESSON',
  completed: 'Completed',
  inProgress: 'In progress',
  unavailable: 'Unavailable',
  loading: 'Loading the roadmap…',
  prevUnit: '← Previous section',
  nextUnit: 'Next section →',
  prevLesson: '← Previous lesson',
  nextLesson: 'Next lesson →',
  pagerAria: 'Lesson navigation',
  contentWord: 'Lesson',
  videoWord: 'Video lecture',
  problemWord: 'Quiz',
};

export const pickLessonLabels = (locale: string): LessonLabels => (locale.startsWith('vi') ? VI : EN);

export const useLessonLabels = (): LessonLabels => {
  const intl = useIntl();
  return pickLessonLabels(intl.locale);
};
