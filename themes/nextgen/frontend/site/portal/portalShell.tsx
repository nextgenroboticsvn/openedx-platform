// SPDX-License-Identifier: AGPL-3.0-only
import { useEffect, type ReactNode } from 'react';
import { getAuthenticatedUser, getLinkProps, resolveRouteByRole } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

export const portalUrls = {
  achievements: '/portal/thanh-tich',
  community: '/portal/cong-dong',
};

export function profileUrl(username: string): string | null {
  const profile = resolveRouteByRole('org.openedx.frontend.role.profile');
  if (!profile) return null;
  return profile.isInternal ? `${profile.url}/u/${encodeURIComponent(username)}` : profile.url;
}

export function dashboardUrl(): string {
  return resolveRouteByRole('org.openedx.frontend.role.dashboard')?.url ?? '/learner-dashboard';
}

export function Initials({ name, variant }: { name: string; variant: 'hero' | 'side' }) {
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  return <span className={`ngr-p-avatar ngr-p-avatar--${variant}`} aria-hidden="true">{initial}</span>;
}

const TABS = [
  ['dashboard', 'Bảng học tập', () => dashboardUrl()],
  ['profile', 'Hồ sơ của tôi', () => {
    const username = getAuthenticatedUser()?.username;
    return username ? profileUrl(username) : null;
  }],
  ['achievements', 'Thành tích', () => portalUrls.achievements],
  ['community', 'Cộng đồng', () => portalUrls.community],
] as const;

export function PortalShell({ active, title, children }: {
  active: string;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | NextGen Robotics`;
    return () => { document.title = previous; };
  }, [title]);
  return (
    <main id="main-content" className="ngr-portal" tabIndex={-1}>
      <div className="ngr-portal__main">
        <nav className="ngr-portal__tabs" aria-label="Cổng NextGen">
          {TABS.map(([key, label, urlOf]) => {
            const url = urlOf();
            if (!url) return null;
            const isActive = active === key;
            return (
              <Hyperlink
                key={key}
                {...getLinkProps(url)}
                className={`ngr-portal__tab${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </Hyperlink>
            );
          })}
          <Hyperlink {...getLinkProps(dashboardUrl())} className="ngr-portal__close">Về danh sách khóa học</Hyperlink>
        </nav>
        {children}
      </div>
    </main>
  );
}
