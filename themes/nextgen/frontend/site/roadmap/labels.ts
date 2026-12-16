// SPDX-License-Identifier: AGPL-3.0-only
import { useIntl } from '@openedx/frontend-base';

export type RoadmapLabels = {
  roadmapTitle: string;
  contentTitle: string;
  upNextTitle: string;
  lesson: string;
  lessonsWord: string;
  completed: string;
  unavailable: string;
  viewAll: string;
  due: string;
};

const VI: RoadmapLabels = {
  roadmapTitle: 'Lộ trình khóa học',
  contentTitle: 'Nội dung khóa học',
  upNextTitle: 'Các bài học tiếp theo',
  lesson: 'Bài',
  lessonsWord: 'bài học',
  completed: 'Hoàn thành',
  unavailable: 'Không khả dụng',
  viewAll: 'Xem toàn bộ nội dung',
  due: 'Hạn nộp',
};

const EN: RoadmapLabels = {
  roadmapTitle: 'Course roadmap',
  contentTitle: 'Course content',
  upNextTitle: 'Up next',
  lesson: 'Lesson',
  lessonsWord: 'lessons',
  completed: 'Completed',
  unavailable: 'Unavailable',
  viewAll: 'View all course content',
  due: 'Due',
};

export const pickRoadmapLabels = (locale: string): RoadmapLabels => (locale.startsWith('vi') ? VI : EN);

export const useRoadmapLabels = (): RoadmapLabels => {
  const intl = useIntl();
  return pickRoadmapLabels(intl.locale);
};
