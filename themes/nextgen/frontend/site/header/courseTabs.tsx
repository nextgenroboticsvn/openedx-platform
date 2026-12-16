// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { getLinkProps, Slot } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';
import { useLocation, useParams } from 'react-router-dom';

import { useNextgenCourseTabs, type NextgenCourseTab } from './courseMeta';
import './header.css';

// edX tab titles whose Vietnamese translation reads oddly ("ngày", "Tiến triển"...)
const TAB_LABELS: Record<string, string> = {
  outline: 'Khóa học', progress: 'Tiến độ', dates: 'Lịch học', discussion: 'Thảo luận',
  instructor: 'Giáo viên', wiki: 'Wiki', courseware: 'Khóa học',
};

// Khóa học = Bài học, Tiến độ, Thảo luận = Cộng đồng and Giáo viên are in the main menu (donor 03/12/2026).
// The donor also dropped "Lịch học"; the lead kept Dates here so the tab stays reachable.
const IN_MENU = new Set(['outline', 'courseware', 'progress', 'discussion', 'instructor']);

export function tabPathname(tab: NextgenCourseTab | undefined): string | null {
  if (!tab) return null;
  try {
    // Tab URLs from the course home API are always absolute.
    return new URL(tab.url).pathname;
  } catch {
    return null;
  }
}

// The tab whose URL path is the longest segment prefix of the current path marks the active tab.
export function activeTabSlug(tabs: NextgenCourseTab[], pathname: string): string | null {
  let best: { slug: string; length: number } | null = null;
  for (const tab of tabs) {
    const path = tabPathname(tab);
    const prefixed = path && (pathname === path || pathname.startsWith(path.endsWith('/') ? path : `${path}/`));
    if (path && prefixed && (!best || path.length > best.length)) {
      best = { slug: tab.slug, length: path.length };
    }
  }
  return best?.slug ?? null;
}

export default function NextgenCourseTabs() {
  const { courseId } = useParams();
  const { pathname } = useLocation();
  const { data: tabs = [] } = useNextgenCourseTabs(courseId);
  const rest = tabs.filter((tab) => !IN_MENU.has(tab.slug));
  if (!courseId) return null;
  const current = activeTabSlug(tabs, pathname);
  return (
    <div className="ngr-tabs">
      <nav aria-label="Mục khác của khóa học" className="ngr-tabs__pills">
        {rest.map((tab) => {
          const active = tab.slug === current;
          return (
            <Hyperlink key={tab.slug} {...getLinkProps(tab.url)}
              className={`ngr-tab${active ? ' ngr-tab--active' : ''}`}
              aria-current={active ? 'page' : undefined}>
              {TAB_LABELS[tab.slug] || tab.title}
            </Hyperlink>
          );
        })}
        <Slot id="org.openedx.frontend.slot.header.courseNavigationBar.extraContent.v1" />
      </nav>
    </div>
  );
}
