// SPDX-License-Identifier: AGPL-3.0-only
const { basename, dirname } = require('node:path');

const heroId = 'org.nextgenrobotics.frontend.slot.courseHero.v1';
const resumeId = 'org.nextgenrobotics.frontend.slot.courseResume.v1';

function replaceOnce(source, before, after) {
  const start = source.indexOf(before);
  if (start === -1 || source.indexOf(before, start + before.length) !== -1) {
    throw new Error(`The pinned Learning module no longer has a unique ${before} anchor`);
  }
  return source.replace(before, after);
}

function outlineTab(source) {
  const nativeTitle = '_jsx("div", { role: "heading", "aria-level": "1", className: "h2", children: title })';
  const title = `_jsx(Slot, { id: '${heroId}', courseId, title, org, children: ${nativeTitle} })`;
  let result = replaceOnce(source, nativeTitle, title);
  result = replaceOnce(result, 'courses, sections, }, courseGoals:', 'courses, sections, sequences, }, courseGoals:');
  result = replaceOnce(result, '[expandAll, setExpandAll] = useState(false)', '[expandAll, setExpandAll] = useState()');
  result = replaceOnce(
    result,
    'sectionIds: courses[rootCourseId].sectionIds, sections: sections',
    'sectionIds: courses[rootCourseId].sectionIds, sections: sections, sequences, getSequenceUrl, userTimezone',
  );
  result = replaceOnce(result, 'isSelfPaced, org, title, username,', 'isSelfPaced, org, title, username, userTimezone,');
  return `import { Slot } from '@openedx/frontend-base';\nimport { getSequenceUrl } from '../../courseware/urls.js';\n${result}`;
}

function startOrResume(source) {
  const nativeCard = 'return (_jsxs(Card,';
  const slot = `return _jsx(Slot, { id: '${resumeId}', courseId, resumeCourseUrl, hasVisitedCourse,
    courseBlocks, onResume: logResumeCourseClick, children: (_jsxs(Card,`;
  const withBlocks = replaceOnce(source, 'const { resumeCourse:', 'const { courseBlocks, resumeCourse:');
  const result = replaceOnce(withBlocks, nativeCard, slot);
  return `import { Slot } from '@openedx/frontend-base';\n${replaceOnce(result, '})] }));', '})] })) });')}`;
}

function sectionOutline(source) {
  const start = 'courseId, expandAll, sectionIds, sections, })';
  const props = 'courseId, expandAll, sectionIds, sections, sequences, getSequenceUrl, userTimezone, })';
  return replaceOnce(
    replaceOnce(source, start, props),
    'sections: sections, children:',
    'sections: sections, sequences, getSequenceUrl, userTimezone, children:',
  );
}

function exportLessonBindings(source) {
  return `${source}
export { useCourseOutlineStructure } from './courseware/data/apiHooks.js';
export { useCourseOutlineSidebar } from './courseware/course/sidebar/sidebars/course-outline/hooks.js';
export { useSequenceNavigationMetadata } from './courseware/course/sequence/sequence-navigation/hooks.js';
export { useIsPreview } from './generic/course-params/index.js';
export { getCoursewarePath } from './courseware/urls.js';
`;
}

module.exports = function learningSlots(source) {
  switch (basename(this.resourcePath)) {
    case 'OutlineTab.js': return outlineTab(source);
    case 'StartOrResumeCourseCard.js': return startOrResume(source);
    case 'courseHomeOutline.js':
      return replaceOnce(source, 'showLink: !!block.lms_web_url,', 'showLink: !!block.lms_web_url,\n                    resumeBlock: block.resume_block,');
    case 'index.js':
      return basename(dirname(this.resourcePath)) === 'dist' ? exportLessonBindings(source) : sectionOutline(source);
    default: throw new Error(`Unexpected Learning resource ${this.resourcePath}`);
  }
};
