// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedUser, getLinkProps } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { enrolledCourses, useLearnerHome } from './portalData';
import { Initials, portalUrls, profileUrl } from './portalShell';

interface ProfilePortalCardProps {
  // Slot props of org.openedx.frontend.slot.profile.additionalProfileFields.v1.
  // The slot passes more props (updateUserProfile, formComponents, errors) that this
  // card intentionally ignores; the deployment-configured `extendedProfile` stays
  // with the native profile page.
  profileFieldValues?: Record<string, unknown> | null;
  [key: string]: unknown;
}

// Donor ProfilePage aside card (ngr-p-me) on the native profile page, reached through
// the profile app's additionalProfileFields slot. Photo, name, country, education, bio
// and their editing stay with the native profile page; the card hides on other
// learners' profiles.
export function ProfilePortalCard(_props: ProfilePortalCardProps) {
  const user = getAuthenticatedUser();
  const isOwnProfile = !!user && viewedProfileUsername() === user.username;
  const { data, hasError } = useLearnerHome(isOwnProfile);
  if (!user || !isOwnProfile) return null;
  const courses = hasError ? null : enrolledCourses(data);
  const ownProfile = profileUrl(user.username);
  return (
    <section className="ngr-p-card ngr-portal__profilecard" aria-label="Cổng NextGen">
      <div className="ngr-portal__profilehead">
        <Initials name={user.name || user.username} variant="side" />
        <div>
          <h2 className="ngr-p-h2">Cổng NextGen</h2>
          <p className="ngr-p-muted">
            {courses === null
              ? 'Theo dõi học tập và thành tích của em tại các trang bên dưới.'
              : `Em đang học ${courses.length} khóa. Tham gia thảo luận và theo dõi thành tích tại các trang bên dưới.`}
          </p>
        </div>
      </div>
      <ul className="ngr-portal__links">
        <li><Hyperlink {...getLinkProps(portalUrls.achievements)}>Thành tích</Hyperlink></li>
        <li><Hyperlink {...getLinkProps(portalUrls.community)}>Cộng đồng</Hyperlink></li>
        {ownProfile && <li><Hyperlink {...getLinkProps(ownProfile)}>Hồ sơ công khai</Hyperlink></li>}
      </ul>
    </section>
  );
}

function viewedProfileUsername(): string | null {
  const segments = window.location.pathname.split('/').filter(Boolean);
  const last = segments[segments.length - 1];
  if (segments.length < 2 || segments[segments.length - 2] !== 'u' || !last) return null;
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
}
