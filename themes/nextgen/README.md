# Theme NextGen Robotics

NextGen dùng Comprehensive Theming cho các trang do Django render và dùng bản build frontend riêng cho các màn React.

`nextgen-edx` cung cấp mẫu nhận diện, tài sản và bố cục. Giao diện gọi API Open edX của dự án. Các bước build và cấu hình triển khai dựa trên source và cấu hình trong repo này.

| Phần giao diện | Nơi chỉnh sửa |
| --- | --- |
| LMS và trang bài học bên trong XBlock iframe | [Màu Sass LMS](lms/static/sass/partials/lms/theme/_variables.scss) · [Logo](lms/static/images/logo.png) · [Favicon](lms/static/images/favicon.ico) |
| Các trang native của Studio | [Màu Sass CMS](cms/static/sass/partials/cms/theme/_variables.scss) · [Logo Studio](cms/static/images/studio-logo.png) |
| Header, Course Home, màn học và Portal | [Đăng ký ứng dụng frontend NextGen](frontend/site/withNextgen.tsx) |
| Studio Authoring | [Cấu hình thương hiệu](frontend/authoring/env.config.jsx) · [Style Authoring](frontend/authoring/studio/index.css) |

## Bật theme Django

Đặt cấu hình sau trong settings của LMS và CMS. Nếu môi trường đã có các thư mục theme, thêm đường dẫn `themes` vào danh sách hiện có.

```yaml
ENABLE_COMPREHENSIVE_THEMING: true
COMPREHENSIVE_THEME_DIRS:
  - /path/to/openedx-platform/themes
DEFAULT_SITE_THEME: nextgen
```

Với site đã gán theme riêng trong Django, chọn `nextgen` cho site cần áp dụng. Build Sass và collect static trong môi trường Linux của platform theo [hướng dẫn static assets](../../docs/references/static-assets.rst).

```sh
uv run python scripts/compile_sass.py --theme-dir "$PWD/themes" --theme nextgen --skip-default
```

## Build và mở rộng frontend

Chạy lệnh dưới đây từ gốc repo. Script lấy logo và favicon từ theme LMS rồi chuẩn bị các checkout frontend đã khóa revision. [Hướng dẫn build](frontend/README.md) · [Nguồn và giấy phép](frontend/brand/NOTICE.md)

```sh
node themes/nextgen/frontend/prepare.mjs <frontend-checkout-directory>
```

- Đổi màu, chữ và khoảng cách của các màn React trong [tokens.css](frontend/brand/tokens.css). Cập nhật hai tệp Sass ở trên nếu đổi màu chủ đạo của các trang Django.
- Khi thay logo hoặc favicon, cập nhật bản LMS và bản tương ứng trong `cms/static/images` để cả hai dịch vụ Django cùng nhận diện. Hai bản build React lấy ảnh từ LMS khi chuẩn bị source.
- Gắn component mới vào slot của Learning hoặc Dashboard. Đăng ký trang React và loader trong ứng dụng NextGen theo mẫu Portal. [Điểm đăng ký site](frontend/site/withNextgen.tsx) · [Ví dụ app và route Portal](frontend/site/portal/index.tsx)
- Tính năng có dữ liệu và quyền riêng đặt trong app hoặc plugin Django sở hữu API đó. Frontend gọi API qua client của Open edX. [Quy ước mở rộng platform](../../docs/concepts/extension_points.rst)
