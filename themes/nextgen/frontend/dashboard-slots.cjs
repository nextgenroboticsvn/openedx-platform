// SPDX-License-Identifier: AGPL-3.0-only
module.exports = function dashboardSlots(source) {
  const anchor = 'const CourseBannerSlot = ({ cardId }) => (_jsx(Slot,';
  if (source.split(anchor).length !== 2) {
    throw new Error('The pinned learner dashboard no longer has the expected course banner slot');
  }

  return `import { useCourseData, useIsMasquerading } from '../../hooks/index.js';
import { courseProgressUrl } from '../../data/services/lms/urls.js';
${source.replace(anchor, `const CourseBannerSlot = ({ cardId }) => {
  const course = useCourseData(cardId);
  const isMasquerading = useIsMasquerading();
  const run = course?.courseRun;
  const courseId = course?.enrollment?.isEnrolled && !isMasquerading ? run?.courseId : undefined;
  const progressUrl = courseId && run.progressUrl ? courseProgressUrl(courseId, run.progressUrl) : undefined;
  return _jsx(Slot,`).replace('cardId: cardId, children:', 'cardId, courseId, progressUrl, children:').replace('}));\nCourseBannerSlot.propTypes', '});\n};\nCourseBannerSlot.propTypes')}`;
};
