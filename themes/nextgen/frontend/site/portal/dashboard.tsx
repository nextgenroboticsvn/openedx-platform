// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedUser, getLinkProps } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { enrolledCourses, useLearnerHome } from './portalData';
import { Initials, portalUrls, profileUrl } from './portalShell';

// Donor DashboardPage hero (ngr-p-hero) on the native learner dashboard: the widget
// prepends into the course-list slot, so the native cards and their actions stay intact.
export function LearnerDashboardHero() {
  const user = getAuthenticatedUser();
  const { data, hasError } = useLearnerHome();
  if (!user) return null;
  const name = user.name || user.username;
  const courses = hasError ? null : enrolledCourses(data);
  const started = courses?.filter((c) => c.courseRun?.isStarted).length ?? 0;
  const profile = user.username ? profileUrl(user.username) : null;
  return (
    <section className="ngr-p-hero" aria-label="Bảng học tập">
      <Initials name={name} variant="hero" />
      <div>
        <p className="ngr-p-eyebrow">Bảng học tập</p>
        <h1 className="ngr-p-title">Chào {name}!</h1>
        <p className="ngr-p-muted">
          {courses === null
            ? 'Đây là bảng học tập của em.'
            : courses.length === 0
              ? 'Em chưa ghi danh khóa học nào. Chọn Khám phá khóa học để bắt đầu nhé.'
              : `Em đang học ${courses.length} khóa${started > 0 ? `, ${started} khóa đã bắt đầu` : ''}. Chọn một khóa bên dưới để học tiếp nhé.`}
        </p>
        <div className="ngr-p-actions">
          {profile && <Hyperlink {...getLinkProps(profile)} className="ngr-p-link">Hồ sơ của tôi</Hyperlink>}
          <Hyperlink {...getLinkProps(portalUrls.achievements)} className="ngr-p-link">Thành tích</Hyperlink>
        </div>
      </div>
    </section>
  );
}
