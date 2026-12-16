// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedUser, getLinkProps, useSiteConfig } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { useNextgenCourseTabs } from '../header/courseMeta';
import { resolveHttpUrl } from '../httpUrl';
import { enrolledCourses, useLearnerHome, type LearnerCourse } from './portalData';
import { PortalShell } from './portalShell';

function ForumCard({ course }: { course: LearnerCourse }) {
  const { lmsBaseUrl } = useSiteConfig();
  const { data, isPending } = useNextgenCourseTabs(course.courseRun?.courseId);
  const forum = data?.find(tab => tab.slug === 'discussion');
  const image = resolveHttpUrl(course.course.bannerImgSrc, lmsBaseUrl);
  const content = (
    <>
      {image && <span className="ngr-c-card__cover"><img src={image} alt="" loading="lazy" /></span>}
      <span className="ngr-c-card__name">{course.course.courseName}</span>
      <span className="ngr-c-card__meta">{course.courseProvider?.name ?? course.course.courseNumber}</span>
    </>
  );

  return forum ? (
    <Hyperlink {...getLinkProps(forum.url)} className="ngr-c-card">
      {content}
      <span className="ngr-c-card__go">Mở diễn đàn thảo luận</span>
    </Hyperlink>
  ) : (
    <div className="ngr-c-card">
      {content}
      <span className="ngr-c-card__meta">{isPending ? 'Đang tải diễn đàn' : 'Diễn đàn hiện không khả dụng'}</span>
    </div>
  );
}

export function NextgenCommunityPage() {
  const user = getAuthenticatedUser();
  const { data, hasError, refetch } = useLearnerHome();
  const courses = hasError ? null : enrolledCourses(data);
  const name = user ? (user.name || user.username) : '';
  return (
    <PortalShell active="community" title="Cộng đồng">
      <section className="ngr-c-hero">
        <div>
          <p className="ngr-p-eyebrow">Cộng đồng</p>
          <h1 className="ngr-p-title">Thảo luận cùng lớp học{name ? `, ${name}` : ''}</h1>
          <p className="ngr-p-muted">Mỗi khóa học em đang học có một diễn đàn riêng. Chọn khóa để đặt câu hỏi, chia sẻ bài làm và trò chuyện với thầy cô, các bạn.</p>
        </div>
      </section>
      {hasError && (
        <div className="ngr-p-error" role="alert">
          Chưa tải được danh sách khóa học. <button type="button" onClick={() => refetch()}>Thử lại</button>
        </div>
      )}
      {courses && courses.length === 0 && (
        <section className="ngr-p-card ngr-p-note">
          <b>Chưa có diễn đàn nào</b>
          <p className="ngr-p-muted">Khi em ghi danh một khóa học, diễn đàn của khóa sẽ xuất hiện ở đây.</p>
        </section>
      )}
      {courses && courses.length > 0 && (
        <div className="ngr-c-grid">
          {courses.map(course => <ForumCard key={course.courseRun?.courseId} course={course} />)}
        </div>
      )}
    </PortalShell>
  );
}
