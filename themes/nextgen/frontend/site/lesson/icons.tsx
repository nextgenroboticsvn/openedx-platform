// SPDX-License-Identifier: AGPL-3.0-only
// Stroke icon set copied from donor nextgen-edx apps/ui/src/ngr-ui.jsx (Svg and icons,
// lines 411-430) at revision defdf7ae4ccb03f9637e889a61c608e6b8c1b7fa. Local to the lesson
// module so it does not depend on sibling modules' icon sets.
import React from 'react';

export function Svg({ size = 18, children }: { size?: number; children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const BookIcon = (p: { size?: number }) => (
  <Svg {...p}><path d="M2 4.5h6a4 4 0 0 1 4 4V20a3 3 0 0 0-3-3H2z" /><path d="M22 4.5h-6a4 4 0 0 0-4 4V20a3 3 0 0 1 3-3h7z" /></Svg>
);

export const LockIcon = (p: { size?: number }) => (
  <Svg {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></Svg>
);

export const CheckIcon = (p: { size?: number }) => (
  <Svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
);

export const ChevronDownIcon = (p: { size?: number }) => (
  <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
);
