// SPDX-License-Identifier: AGPL-3.0-only
// Stroke icon set copied from donor nextgen-edx apps/ui/src/ngr-ui.jsx (Svg + icons,
// lines 412-430) at revision defdf7ae4ccb03f9637e889a61c608e6b8c1b7fa.
import React from 'react';
import type { ReactNode } from 'react';

export function Svg({ size = 18, children }: { size?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const PlayIcon = (p: { size?: number }) => (
  <Svg {...p}><rect x="2.5" y="5" width="19" height="14" rx="3.5" /><path d="M10.2 9.3v5.4l4.4-2.7z" fill="currentColor" /></Svg>
);

export const LockIcon = (p: { size?: number }) => (
  <Svg {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></Svg>
);

export const ClockIcon = (p: { size?: number }) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></Svg>
);

export const ArrowRightIcon = (p: { size?: number }) => (
  <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);

export const ChevronDownIcon = (p: { size?: number }) => (
  <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
);
