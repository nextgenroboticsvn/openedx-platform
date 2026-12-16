# Phục vụ frontend NextGen bằng Docker Compose

Gateway phục vụ bản build trang học viên tại `/` và Authoring tại `/authoring/`. Đặt `site` và `authoring` thành cùng một origin trong cấu hình build. LMS và CMS tiếp tục cấp API, đăng nhập và dữ liệu qua các origin `lms` và `cms`. Áp dụng cùng các địa chỉ cho cấu hình CORS, CSRF, OAuth của LMS/CMS và endpoint cấu hình MFE. [Build hai frontend](../../themes/nextgen/frontend/README.md) · [Cấu hình origin](../../themes/nextgen/frontend/frontend-origins.example.json) · [Cấu hình Open edX](../../docs/how-tos/using_development_settings.rst#run-the-mfes)

Từ gốc repo trên máy có Docker và Compose, cấp hai đường dẫn tuyệt đối tới thư mục build và địa chỉ gateway. Ví dụ dưới đây phục vụ artifact trên cổng thử cục bộ. Hãy build cho đúng origin trước khi kiểm thử luồng đăng nhập với LMS/CMS.

```sh
export NEXTGEN_SITE_DIST=/path/to/frontend-template-site/dist
export NEXTGEN_AUTHORING_DIST=/path/to/frontend-app-authoring/dist
export NEXTGEN_WEB_ADDRESS=http://:80
export NEXTGEN_HTTP_PORT=18080
export NEXTGEN_HTTPS_PORT=18443

docker compose -f deploy/nextgen/compose.yml config --quiet
docker compose -f deploy/nextgen/compose.yml up -d
curl --fail -H 'Accept: text/html' http://127.0.0.1:18080/learner-dashboard/
curl --fail -H 'Accept: text/html' http://127.0.0.1:18080/authoring/home
```

Trên máy nghiệm thu, dùng tên miền frontend đã trỏ về máy đó cho `NEXTGEN_WEB_ADDRESS`. Cấp cổng 80 và 443 cho Caddy và chọn địa chỉ bind của máy. Volume `caddy_data` lưu chứng chỉ TLS. Đặt lại các biến trước khi cập nhật hoặc quay lui để Compose mount đúng cặp artifact đã kiểm chứng. [Cấu hình Compose](compose.yml) · [Định tuyến Caddy](Caddyfile)

## Dựng LMS và CMS

Build image từ gốc repo trên Linux. Image chứa Gunicorn và static thu gom cho cả LMS và CMS. [Dockerfile](Dockerfile) · [Quy trình static của Open edX](../../docs/references/static-assets.rst)

```sh
docker build -t nextgen-platform:staging -f deploy/nextgen/Dockerfile .
```

Chuẩn bị MySQL cho database chính và alias `student_module_history`, MongoDB, cache dùng chung và Meilisearch. Nếu chạy worker nền, cấp broker theo cấu hình môi trường. Giữ `lms.yml`, `cms.yml` và các khóa riêng ngoài checkout. Hai file phải đọc được bởi tài khoản `openedx` trong image. [Yêu cầu Open edX](../../README.rst#bare-metal-advanced) · [Cấu hình Django từ YAML](../../lms/envs/docs/README.rst#yaml-configuration-files)

- Đặt `DATABASES`, `CACHES`, `MODULESTORE`, `CONTENTSTORE` theo các dịch vụ đã chuẩn bị. Đặt `DATA_DIR`, `MEDIA_ROOT`, `COURSES_ROOT`, `GITHUB_REPO_ROOT` của CMS và `OPTIONS.fs_root` của các kho Mongo trong `MODULESTORE.default.OPTIONS.stores` dưới `/var/lib/openedx`.
- Dùng các origin HTTPS đã đưa vào cấu hình build, cookie secure và miền cookie chung với tên session riêng cho LMS và CMS. Khai báo CORS, CSRF và login redirect. Cấp khóa Django và JWT riêng cho môi trường, rồi đăng ký callback Studio tại `/complete/edx-oauth2/` trên CMS. [Thiết lập Studio SSO](../../README.rst#set-up-cms-sso-for-production)
- Bật `ENABLE_COMPREHENSIVE_THEMING`, đặt `COMPREHENSIVE_THEME_DIRS` gồm `/app/themes`, `DEFAULT_SITE_THEME` thành `nextgen` và `STATIC_URL_BASE` thành `/static/`. Đồng bộ URL các MFE trong LMS và CMS với cấu hình build.
- Đặt `ENABLE_COURSE_DISCOVERY: true` và `SEARCH_ENGINE: search.meilisearch.MeilisearchEngine` trong LMS và `SEARCH_ENGINE` tương ứng trong CMS để lập chỉ mục Catalog. Đặt `ENABLE_COURSEWARE_INDEX`, `ENABLE_CONTENT_LIBRARIES` và `MEILISEARCH_ENABLED` thành `true` trong CMS. Cấp URL nội bộ, prefix chỉ mục và API key của Meilisearch cho hai ứng dụng. Đặt `MEILISEARCH_PUBLIC_URL` thành origin HTTPS của CMS kèm `/studio-search/`, có dấu `/` cuối. Caddy chuyển tiếp truy vấn tới cổng `NEXTGEN_MEILI_PORT` trên loopback. Studio dùng tenant token do CMS cấp để truy vấn theo quyền của người dùng.

```sh
export NEXTGEN_PLATFORM_IMAGE=nextgen-platform:staging
export NEXTGEN_PLATFORM_CONFIG=/path/to/private/config
docker compose -f deploy/nextgen/platform.compose.yml config --quiet
docker compose -f deploy/nextgen/platform.compose.yml run --rm lms python manage.py lms migrate
docker compose -f deploy/nextgen/platform.compose.yml run --rm lms python manage.py lms migrate --database=student_module_history
docker compose -f deploy/nextgen/platform.compose.yml run --rm cms python manage.py cms migrate
docker compose -f deploy/nextgen/platform.compose.yml up -d
```

Xuất static từ container LMS đang chạy. Thư mục này chứa cả static LMS và thư mục `studio` của CMS. Dùng một đường dẫn tuyệt đối mới cho từng bản phát hành và giữ thư mục cũ để quay lui.

```sh
export NEXTGEN_STATIC_ROOT=/path/to/release/static
mkdir -p "$NEXTGEN_STATIC_ROOT"
docker compose -f deploy/nextgen/platform.compose.yml cp lms:/app/test_root/staticfiles/. "$NEXTGEN_STATIC_ROOT/"
test -s "$NEXTGEN_STATIC_ROOT/js/i18n/en/djangojs.js"
test -s "$NEXTGEN_STATIC_ROOT/studio/js/i18n/en/djangojs.js"
```

Đặt `NEXTGEN_LMS_ADDRESS`, `NEXTGEN_CMS_ADDRESS`, `NEXTGEN_WEB_ADDRESS` theo các hostname HTTPS và `NEXTGEN_WEB_BIND` theo interface máy chủ. Đặt `NEXTGEN_AUTHORING_ORIGIN` trùng giá trị `authoring` trong cấu hình build, gồm scheme và cổng nếu có. Ví dụ `https://learn.example.test`. Gunicorn lắng nghe trên loopback. [Compose LMS/CMS](platform.compose.yml) · [Compose gateway HTTPS](edge.compose.yml) · [Định tuyến backend](platform.caddy)

```sh
docker compose -f deploy/nextgen/compose.yml -f deploy/nextgen/edge.compose.yml config --quiet
docker compose -f deploy/nextgen/compose.yml -f deploy/nextgen/edge.compose.yml up -d
```

Sau khi cập nhật, kiểm tra Studio SSO, lưu nháp, xem trước, xuất bản và giữ điểm sau tải lại. Kiểm tra tìm kiếm từ Catalog và bộ chọn thư viện trong Studio.

## Khôi phục bộ đã kiểm thử

Trên máy Linux tương thích với kiến trúc trong manifest, mở thư mục chứa bộ QA và chạy các lệnh sau.

```sh
sha256sum -c SHA256SUMS &&
  docker image load -i platform-image.tar.gz &&
  mkdir unpacked &&
  tar -xzf web-and-source.tar.gz -C unpacked
```

Đặt `NEXTGEN_PLATFORM_IMAGE` bằng tag trong manifest và đối chiếu ID image đã nạp. Xuất static từ container của image đó như hướng dẫn trên. Trỏ `NEXTGEN_SITE_DIST` tới `unpacked/web/frontend-template-site` và `NEXTGEN_AUTHORING_DIST` tới `unpacked/web/frontend-app-authoring` bằng đường dẫn tuyệt đối. Khi quay lui frontend, chọn lại cả hai thư mục từ cùng bộ đã kiểm thử với origin của môi trường, rồi chạy lại lệnh Compose cho gateway.

Hai MFE trong bộ QA dùng các origin HTTPS cục bộ. Đối với staging, build hai MFE từ cùng revision với origin của staging, trỏ tới LMS và CMS của môi trường đó, rồi chạy lại các phép kiểm trước khi phát hành. [Hướng dẫn build MFE](../../themes/nextgen/frontend/README.md)
