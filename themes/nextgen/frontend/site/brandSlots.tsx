// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { getLinkProps, resolveRouteByRole, WidgetOperationTypes, type App } from '@openedx/frontend-base';
import { Hyperlink } from '@openedx/paragon';

import logo from './brand/nextgen-logo.png';
import './navigation.css';

export function BrandLogo() {
  const home = resolveRouteByRole('org.openedx.frontend.role.home');
  return (
    <Hyperlink {...getLinkProps(home?.url ?? '/')} className="ngr-site-logo">
      <img src={logo} width={360} height={78} alt="NextGen Robotics" />
    </Hyperlink>
  );
}

const locations = [
  ['header.mobileCenter', 'header.mobileLogo'],
  ['footer.desktopLeftLinks', 'footer.desktopLeftLinksLogo'],
];

export const brandApp: App = {
  appId: 'org.nextgenrobotics.frontend.brand',
  slots: locations.map(([slot, widget]) => ({
    id: `org.nextgenrobotics.widget.${widget}.v1`,
    slotId: `org.openedx.frontend.slot.${slot}.v1`,
    relatedId: `org.openedx.frontend.widget.${widget}.v1`,
    op: WidgetOperationTypes.REPLACE,
    component: BrandLogo,
  })),
};
