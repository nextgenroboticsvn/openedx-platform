// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { getLinkProps, homeRole, resolveRouteByRole, Slot } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';
import { useLocation, useParams } from 'react-router-dom';

import { BrandLogo } from '../brandSlots';
import { useNextgenCourseTabs, type NextgenCourseTab } from './courseMeta';
import { tabPathname } from './courseTabs';
import { BookIcon, ChartIcon, HomeIcon, TeacherIcon, TrophyIcon, UsersIcon } from './icons';
import { portalUrls } from '../portal/portalShell';
import './header.css';

type NavIcon = (p: { size?: number }) => React.ReactElement;

interface NavItem {
  key: string;
  label: string;
  icon: NavIcon;
  href: string | null;
  active: boolean;
}

function isPathPrefix(prefix: string | null | undefined, pathname: string): boolean {
  if (!prefix) return false;
  return pathname === prefix || pathname.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`);
}

function useNextgenNavItems(tabs: NextgenCourseTab[], courseId: string | undefined): NavItem[] {
  const { pathname } = useLocation();
  const home = resolveRouteByRole(homeRole);
  const bySlug = (slug: string) => tabs.find((tab) => tab.slug === slug);
  const outline = bySlug('outline') ?? bySlug('courseware');
  const progress = bySlug('progress');
  const discussion = bySlug('discussion');
  const instructor = bySlug('instructor');

  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch { /* keep the raw pathname */ }
  const onCourse = Boolean(courseId && decodedPath.includes(courseId));
  const onProgress = isPathPrefix(tabPathname(progress), pathname) || /\/progress\/?$/.test(pathname);
  const onDiscussion = pathname.startsWith('/discussions/') || isPathPrefix(tabPathname(discussion), pathname);
  const onInstructor = isPathPrefix(tabPathname(instructor), pathname);

  return [
    {
      key: 'home', label: 'Trang chủ', icon: HomeIcon,
      href: home?.url ?? '/',
      active: home?.isInternal ? isPathPrefix(home.url, pathname) : false,
    },
    {
      key: 'lessons', label: 'Bài học', icon: BookIcon,
      href: outline?.url ?? home?.url ?? '/',
      active: onCourse && !onProgress && !onDiscussion && !onInstructor,
    },
    {
      key: 'achievements', label: 'Thành tích', icon: TrophyIcon,
      href: portalUrls.achievements,
      // /portal/thanh-tich carries no route roles, so the active state is a plain pathname compare.
      active: isPathPrefix(portalUrls.achievements, pathname),
    },
    {
      key: 'progress', label: 'Tiến độ', icon: ChartIcon,
      href: progress?.url ?? null,
      active: onProgress,
    },
    {
      key: 'community', label: 'Cộng đồng', icon: UsersIcon,
      // In a course the item opens that course's forum; outside a course it opens the portal
      // community hub, which links every enrollment to its Discussions space.
      href: discussion?.url ?? portalUrls.community,
      active: onDiscussion || isPathPrefix(portalUrls.community, pathname),
    },
    ...(instructor ? [{
      key: 'teacher', label: 'Giáo viên', icon: TeacherIcon as NavIcon,
      href: instructor.url,
      active: onInstructor,
    }] : []),
  ];
}

export default function NextgenDesktopLayout() {
  const { courseId } = useParams();
  const { data: tabs = [] } = useNextgenCourseTabs(courseId);
  const nav = useNextgenNavItems(tabs, courseId);
  return (
    <div className="ngr-header">
      <div className="ngr-header__inner">
        <BrandLogo />
        <nav className="ngr-nav" aria-label="Điều hướng chính">
          {nav.map((item) => {
            const Icon = item.icon;
            if (!item.href) {
              return (
                <span key={item.key} className="ngr-nav__item ngr-nav__item--soon"
                  title={`${item.label} - Sắp ra mắt`} aria-disabled="true">
                  <Icon size={19} />
                  <span className="ngr-nav__label">{item.label}</span>
                </span>
              );
            }
            return (
              <Hyperlink key={item.key} {...getLinkProps(item.href)}
                className={`ngr-nav__item${item.active ? ' ngr-nav__item--active' : ''}`}
                aria-current={item.active ? 'page' : undefined} title={item.label}>
                <Icon size={19} />
                <span className="ngr-nav__label">{item.label}</span>
              </Hyperlink>
            );
          })}
        </nav>
        <div className="ngr-header__tools">
          <Slot id="org.openedx.frontend.slot.header.desktopRight.v1" />
        </div>
      </div>
    </div>
  );
}

// The donor header is one markup for every width: the nav reflows under the widgets row via CSS, so
// the native mobile layout's hamburger drawer has no NextGen counterpart and renders nothing.
export function NextgenMobileLayout() {
  return null;
}
