// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 NextGen Robotics

import React from 'react';

export function Sparkle({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" fill="currentColor" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Medal() {
  return (
    <svg width="70" height="70" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 3h11l7 18H25z" fill="#1E6FE8" />
      <path d="M46 3H35l-7 18h11z" fill="#0B4FD1" />
      <circle cx="32" cy="40" r="19" fill="#F2A91E" />
      <circle cx="32" cy="40" r="14" fill="#FFD45C" stroke="#E8960C" strokeWidth="2" />
      <path d="M32 31.5l2.7 5.4 6 .9-4.35 4.25 1 6-5.35-2.8-5.35 2.8 1-6-4.35-4.25 6-.9z" fill="#E8960C" />
    </svg>
  );
}
