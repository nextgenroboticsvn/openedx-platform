// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 NextGen Robotics

import React, { useState } from 'react';

import { useCourseCover } from '../courseData';
import { Sparkle } from './Icons';

interface CourseHeroProps {
  courseId: string;
  title: string;
  org: string;
}

export function CourseCover({ src, className }: { src?: string | null; className: string }) {
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed) return null;

  return <img src={src} className={className} alt="" onError={() => setFailed(src)} />;
}

export default function CourseHero({ courseId, title, org }: CourseHeroProps) {
  const cover = useCourseCover(courseId);

  return (
    <section className="ngr-hero" data-testid="nextgen-course-hero">
      <span aria-hidden="true" className="ngr-hero__blob1" />
      <span aria-hidden="true" className="ngr-hero__blob2" />
      <span className="ngr-hero__spark"><Sparkle size={22} /></span>
      <div className="ngr-hero__grid">
        <div>
          {org && <span className="ngr-hero__badge"><Sparkle size={14} /> {org}</span>}
          <h1 className="ngr-hero__title">{title}</h1>
        </div>
        <CourseCover src={cover} className="ngr-hero__img" />
      </div>
    </section>
  );
}
