# Portfolio thiết kế

Website portfolio HTML thuần, không cần build.

## Chỉnh sửa
- Mở `index.html`, sửa khối `CONFIG` ở đầu phần script: tên, nghề nghiệp, email, mạng xã hội, giới thiệu, dịch vụ, dự án.
- Bỏ ảnh vào thư mục `images/` rồi ghi đúng tên file trong `CONFIG`.
- Muốn dự án có nhiều ảnh: điền thêm đường dẫn vào mảng `images` của dự án đó.
- Màu và font nằm ở khối `:root` trong phần `<style>`.

## Đưa lên GitHub Pages
1. Tạo repo mới trên github.com
2. Kéo thả `index.html`, `README.md` và thư mục `images/` vào repo
3. Settings → Pages → Branch `main` / `(root)` → Save
4. Sau 1–2 phút web chạy tại `https://<tên-github>.github.io/<tên-repo>/`
