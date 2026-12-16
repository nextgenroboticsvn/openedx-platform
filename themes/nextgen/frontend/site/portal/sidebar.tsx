// SPDX-License-Identifier: AGPL-3.0-only
import { getAuthenticatedUser, getLinkProps } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import { dashboardUrl, Initials, portalUrls, profileUrl } from './portalShell';

// Donor portal navigation (Portal tabs) as a card in the learner dashboard sidebar.
export function PortalSidebarCard() {
  const user = getAuthenticatedUser();
  if (!user) return null;
  const name = user.name || user.username;
  const profile = user.username ? profileUrl(user.username) : null;
  const links = [
    ['Bảng học tập', dashboardUrl()],
    profile && ['Hồ sơ của tôi', profile],
    ['Thành tích', portalUrls.achievements],
    ['Cộng đồng', portalUrls.community],
  ].filter(Boolean) as [string, string][];
  return (
    <section className="ngr-p-card ngr-portal__sidecard" aria-label="Cổng NextGen">
      <Initials name={name} variant="side" />
      <h2 className="ngr-p-h2">Cổng NextGen</h2>
      <ul className="ngr-portal__links">
        {links.map(([label, url]) => (
          <li key={label}><Hyperlink {...getLinkProps(url)}>{label}</Hyperlink></li>
        ))}
      </ul>
    </section>
  );
}
