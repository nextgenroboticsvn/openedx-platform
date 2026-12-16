# NextGen Open edX UI

The NextGen frontend extensions share branding assets with the [Django theme](../README.md). The LMS site and Studio Authoring build from separate upstream checkouts at the revisions in [sources.json](sources.json). The template site's lockfile pins the learner apps and Frontend Base.

The learner site uses NextGen components for the [header](site/header/index.ts), [Course Home](site/courseHome/app.tsx), [lesson sidebar and navigation](site/lesson/index.ts), and [learner portal](site/portal/index.tsx). The [Learning loader](learning-slots.cjs) adds the Course Home slots and exposes the pinned Learning hooks for the lesson components. Open edX supplies course access, content, grades, navigation, and the data shown in the portal.

## Local development

Use Node 24 and Linux. Check out `frontend-template-site` and `frontend-app-authoring` in the same source directory. Run `npm ci` in each pinned checkout. Copy the NextGen source and generate the site configuration from the template with the command below.

```sh
node themes/nextgen/frontend/prepare.mjs <frontend-checkout-directory>
```

Start the following in separate terminals once the backend services are up.

```sh
# frontend-template-site
SITE_CONFIG_PATH=nextgen/site.config.dev.tsx npm run dev

# frontend-app-authoring
npm run dev
```

The preparation step also applies the version-pinned Authoring patches for the sidebar control's accessible name and the editor's in-flight save guard. Keep them with the theme source so a fresh checkout receives the same behavior. [Save guard](authoring/editor-save-guard.patch) · [Sidebar accessible name](authoring/sidebar-section-accessible-name.patch)

## Production builds

Set `lms`, `cms`, `site`, and `authoring` to the environment's origins in a copy of the [example origins file](frontend-origins.example.json). Each value contains the scheme and hostname, with an optional port. The build adds `/authoring` to the Authoring origin. Both apps can share the same origin behind the [project gateway](../../../deploy/nextgen/README.md).

Run from the platform checkout after `npm ci` in both pinned frontend checkouts. Set `frontend_root` and `origins_file` to absolute paths on the build machine.

```sh
node themes/nextgen/frontend/prepare.mjs "$frontend_root" --build "$origins_file"
(
  cd "$frontend_root/frontend-template-site"
  SITE_CONFIG_PATH=nextgen/site.config.build.tsx npm run build
)
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp \
  --env-file "$frontend_root/frontend-template-site/nextgen/authoring-build.env" \
  -v "$frontend_root/frontend-app-authoring:/app" -w /app \
  node:24-bookworm npm run build
```

Point the gateway at the two resulting `dist` directories. Align the LMS and CMS runtime configuration with the build origins, including the login and logout redirects, allowed CORS and CSRF origins, Studio OAuth callback, and cookie names. The learner site reads `/api/frontend_site_config/v1/` and Authoring reads `/api/mfe_config/v1`. [Open edX configuration](../../../docs/how-tos/using_development_settings.rst#run-the-mfes)
