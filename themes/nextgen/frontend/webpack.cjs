// SPDX-License-Identifier: AGPL-3.0-only
const { getBaseConfig } = require('@openedx/frontend-base/tools');
const { join } = require('node:path');

module.exports = function nextgenWebpackConfig(target) {
  const { default: config } = getBaseConfig(`webpack-${target}`);
  const fontRule = config.module.rules.find(rule => (
    rule.loader?.includes('file-loader') && rule.test?.test('font.woff2')
  ));

  if (!fontRule) throw new Error('Open edX Webpack font rule changed');

  // Webpack already handles CSS URL imports as asset modules.
  fontRule.dependency = { not: ['url'] };
  const htmlPluginIndex = config.plugins.findIndex(plugin => plugin.constructor?.name === 'HtmlWebpackPlugin');
  if (htmlPluginIndex < 0) throw new Error('Open edX HTML plugin changed');
  const htmlPlugin = config.plugins[htmlPluginIndex];
  config.plugins[htmlPluginIndex] = new htmlPlugin.constructor({
    ...htmlPlugin.userOptions,
    favicon: join(__dirname, '..', 'src', 'nextgen', 'brand', 'favicon.ico'),
  });
  config.module.rules.push({
    test: /[/\\]@openedx[/\\]frontend-app-learning[/\\]dist[/\\](?:index|course-home[/\\](?:outline-tab[/\\](?:OutlineTab|widgets[/\\]StartOrResumeCourseCard)|data[/\\]courseHomeOutline)|slots[/\\]CourseHomeSectionOutlineSlot[/\\]index)\.js$/,
    enforce: 'pre',
    use: join(__dirname, 'learning-slots.cjs'),
  }, {
    test: /[/\\]@openedx[/\\]frontend-app-learner-dashboard[/\\]dist[/\\]slots[/\\]CourseBannerSlot[/\\]index\.js$/,
    enforce: 'pre',
    use: join(__dirname, 'dashboard-slots.cjs'),
  });
  return config;
};
