// SPDX-License-Identifier: AGPL-3.0-only
import logo from './src/nextgen/brand/nextgen-logo.png';
import favicon from './src/nextgen/brand/favicon.ico';
import './src/nextgen/brand/tokens.css';
import './src/nextgen/outline.css';
import './src/nextgen/studio/index.css';

export default {
  ...process.env,
  SITE_NAME: 'NextGen Robotics',
  LOGO_URL: logo,
  LOGO_TRADEMARK_URL: logo,
  FAVICON_URL: favicon,
};
