// SPDX-License-Identifier: AGPL-3.0-only

export interface OutlineUnit {
  complete: boolean;
  icon?: string | null;
  title: string;
}

export interface OutlineSequence {
  complete: boolean;
  id: string;
  title: string;
  type: string;
  unitIds: string[];
  completionStat: { completed: number; total: number };
}

export interface OutlineSection {
  id: string;
  title: string;
  sequenceIds: string[];
}

export interface CourseOutline {
  units: Record<string, OutlineUnit>;
  sequences: Record<string, OutlineSequence>;
  sections: Record<string, OutlineSection>;
}
