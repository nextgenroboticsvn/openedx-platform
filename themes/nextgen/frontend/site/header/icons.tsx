// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';

export interface NextgenIconProps {
  size?: number;
}

// Donor NextGen header icons (nextgen-edx defdf7a, apps/ui/src/ngr-ui.jsx), same SVG markup.
function Svg({ size = 18, children }: NextgenIconProps & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const BookIcon = (p: NextgenIconProps) => <Svg {...p}><path d="M2 4.5h6a4 4 0 0 1 4 4V20a3 3 0 0 0-3-3H2z" /><path d="M22 4.5h-6a4 4 0 0 0-4 4V20a3 3 0 0 1 3-3h7z" /></Svg>;
export const HomeIcon = (p: NextgenIconProps) => <Svg {...p}><path d="M3.5 11L12 4l8.5 7" /><path d="M6 9.5V20h12V9.5" /></Svg>;
export const TrophyIcon = (p: NextgenIconProps) => <Svg {...p}><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7M10 17h4" /></Svg>;
export const ChartIcon = (p: NextgenIconProps) => <Svg {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></Svg>;
export const TeacherIcon = (p: NextgenIconProps) => <Svg {...p}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6" /></Svg>;
export const UsersIcon = (p: NextgenIconProps) => <Svg {...p}><circle cx="9" cy="8.5" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6M18 14.5a6.5 6.5 0 0 1 3.5 5.5" /></Svg>;
