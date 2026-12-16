FROM node:24-bookworm@sha256:2eff7bfe375e165896a9398f15ec98647a1882909c9fb31fca16dd3e1dfe3624 AS node

FROM python:3.12-bookworm@sha256:d1f53c761efb83cc3c238a8ee02e85384c7482f2b282fcbc817e5a38e3d55cd7
WORKDIR /app
ENV PATH=/app/.venv/bin:$PATH \
    STATIC_ROOT_LMS=/app/test_root/staticfiles \
    STATIC_ROOT_CMS=/app/test_root/staticfiles/studio \
    COMPREHENSIVE_THEME_DIRS=/app/themes \
    UV_PYTHON_DOWNLOADS=never

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && pip install --no-cache-dir uv==0.11.29

COPY . .
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked --python 3.12 --no-default-groups --group bundled --group assets
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund
RUN NODE_OPTIONS=--max-old-space-size=1536 WEBPACK_CONFIG_PATH=deploy/nextgen/platform-webpack.cjs npm run webpack
RUN PATH=/app/node_modules/.bin:$PATH .venv/bin/python scripts/compile_sass.py --env production

RUN .venv/bin/python - <<'PY'
from pathlib import Path
import yaml

config = yaml.safe_load(Path('lms/envs/minimal.yml').read_text())
config.update(ENABLE_COMPREHENSIVE_THEMING=True, COMPREHENSIVE_THEME_DIRS=['/app/themes'])
Path('/tmp/collect-static.yml').write_text(yaml.safe_dump(config))
PY
RUN set -eu; \
    export LMS_CFG=/tmp/collect-static.yml CMS_CFG=/tmp/collect-static.yml \
        PYTHONPATH=/app/deploy/nextgen DJANGO_SETTINGS_MODULE=platform_settings; \
    for service in lms cms; do \
        export NEXTGEN_OPENEDX_SERVICE="$service"; \
        python manage.py "$service" compilejsi18n; \
        python manage.py "$service" collectstatic --noinput --verbosity=0; \
    done; \
    test -s "$STATIC_ROOT_LMS/js/i18n/en/djangojs.js"; \
    test -s "$STATIC_ROOT_CMS/js/i18n/en/djangojs.js"

RUN useradd --create-home --user-group openedx \
    && install -d -o openedx -g openedx /var/lib/openedx \
    && install -o openedx -g openedx -m 0640 /dev/null /var/tmp/tracking_logs.log
ENV PYTHONPATH=/app/deploy/nextgen DJANGO_SETTINGS_MODULE=platform_settings
USER openedx
