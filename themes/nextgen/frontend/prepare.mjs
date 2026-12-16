// SPDX-License-Identifier: AGPL-3.0-only
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { authoringBuildEnv, readBuildOrigins, siteBuildConfig } from './build-config.mjs';

const workspace = dirname(fileURLToPath(import.meta.url));
const themeImages = join(workspace, '..', 'lms', 'static', 'images');
const pins = JSON.parse(readFileSync(join(workspace, 'sources.json'), 'utf8'));
const [sourceRoot, buildFlag, originsPath, ...extraArgs] = process.argv.slice(2);
if (!sourceRoot || (buildFlag !== undefined && (buildFlag !== '--build' || !originsPath)) || extraArgs.length) {
  throw new Error('Usage: node prepare.mjs <frontend checkout directory> [--build <origins.json>]');
}
const buildOrigins = originsPath ? readBuildOrigins(originsPath) : null;

function pinnedCheckout(name) {
  const checkout = resolve(sourceRoot, name);
  const actual = execFileSync('git', ['-C', checkout, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (actual !== pins[name]) {
    throw new Error(`${name} must be at ${pins[name]}, found ${actual}`);
  }
  return checkout;
}

function copyBrand(overlay) {
  const brand = join(overlay, 'brand');
  cpSync(join(workspace, 'brand'), brand, { recursive: true });
  cpSync(join(themeImages, 'logo.png'), join(brand, 'nextgen-logo.png'));
  cpSync(join(themeImages, 'favicon.ico'), join(brand, 'favicon.ico'));
}

const site = pinnedCheckout('frontend-template-site');
const authoring = pinnedCheckout('frontend-app-authoring');
const envConfig = join(authoring, 'env.config.jsx');
const authoringMarker = '// Generated from the NextGen UI workspace.\n';
if (existsSync(envConfig) && !readFileSync(envConfig, 'utf8').startsWith(authoringMarker)) {
  throw new Error('Authoring already has an env.config.jsx. Use a dedicated checkout for NextGen.');
}

for (const name of ['sidebar-section-accessible-name.patch', 'editor-save-guard.patch']) {
  const patch = join(workspace, 'authoring', name);
  const applied = spawnSync('git', ['-C', authoring, 'apply', '--reverse', '--check', patch]);
  if (applied.error) throw applied.error;
  if (applied.status !== 0) {
    execFileSync('git', ['-C', authoring, 'apply', patch], { stdio: 'inherit' });
  }
}

const siteOverlay = join(site, 'src', 'nextgen');
if (existsSync(siteOverlay)) {
  const generatedConfig = join(site, 'webpack.config.dev.js');
  const expectedOverlay = join(realpathSync(site), 'src', 'nextgen');
  if (realpathSync(siteOverlay) !== expectedOverlay || !existsSync(generatedConfig)
      || !readFileSync(generatedConfig, 'utf8').startsWith(authoringMarker)) {
    throw new Error(`Cannot replace a directory outside the generated NextGen overlay: ${siteOverlay}`);
  }
  rmSync(expectedOverlay, { recursive: true });
}
cpSync(join(workspace, 'site'), siteOverlay, { recursive: true });
copyBrand(siteOverlay);
const siteConfigDir = join(site, 'nextgen');
mkdirSync(siteConfigDir, { recursive: true });
for (const file of ['webpack.cjs', 'learning-slots.cjs', 'dashboard-slots.cjs']) {
  cpSync(join(workspace, file), join(siteConfigDir, file));
}
for (const target of buildOrigins ? ['dev', 'build'] : ['dev']) {
  const webpackConfig = join(site, `webpack.config.${target}.js`);
  if (existsSync(webpackConfig) && !readFileSync(webpackConfig, 'utf8').startsWith(authoringMarker)) {
    throw new Error(`Frontend site already has a custom webpack.config.${target}.js`);
  }
  writeFileSync(webpackConfig, `${authoringMarker}module.exports = require('./nextgen/webpack.cjs')('${target}');\n`);
  const file = `site.config.${target}.tsx`;
  const original = readFileSync(join(site, file), 'utf8');
  const exportLine = 'export default siteConfig;';
  if (!original.trimEnd().endsWith(exportLine)) {
    throw new Error(`Missing site config export in ${file}`);
  }
  const exportConfig = target === 'build' ? siteBuildConfig(buildOrigins) : 'export default withNextgen(siteConfig);';
  const content = original.replace(exportLine, exportConfig);
  writeFileSync(
    join(siteConfigDir, file),
    `import { withNextgen } from '../src/nextgen/withNextgen';\n${content}`,
  );
}

const authoringOverlay = join(authoring, 'src', 'nextgen');
mkdirSync(authoringOverlay, { recursive: true });
copyBrand(authoringOverlay);
cpSync(join(workspace, 'authoring', 'outline.css'), join(authoringOverlay, 'outline.css'));
cpSync(join(workspace, 'authoring', 'studio'), join(authoringOverlay, 'studio'), { recursive: true });
writeFileSync(envConfig, authoringMarker + readFileSync(join(workspace, 'authoring', 'env.config.jsx'), 'utf8'));

console.log('SITE_CONFIG_PATH=nextgen/site.config.dev.tsx npm run dev');
if (buildOrigins) {
  writeFileSync(join(siteConfigDir, 'authoring-build.env'), authoringBuildEnv(buildOrigins));
  console.log('SITE_CONFIG_PATH=nextgen/site.config.build.tsx npm run build');
}
