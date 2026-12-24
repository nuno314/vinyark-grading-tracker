# Vineyark — prototype website

Prototype tối giản đỏ–trắng cho Vineyark: giới thiệu sản phẩm, thẻ, dịch vụ grading, tra cứu mã gửi, và trang quản trị cho Shop.

Đây là bản chạy nội bộ. Nội dung danh mục và kênh liên hệ là **mẫu**. Chưa gắn tên miền, chưa deploy công khai.

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Tra cứu mẫu

Dán một trong các mã sau tại `/tra-cuu`:

- `VY-7K3M9Q2HNP` — Đang grading
- `VY-4R8W2T6NQC` — Tạm dừng
- `VY-9H5J3C7KMD` — Hoàn tất

Mã sai sẽ báo: *Không tìm thấy đơn. Kiểm tra lại mã hoặc nhắn Shop.*

Trang tra cứu không hiện số điện thoại, địa chỉ hay ghi chú nội bộ.

## Quản trị Shop

- Đường dẫn: [http://localhost:3000/quan-tri](http://localhost:3000/quan-tri)
- Mật khẩu prototype: `vineyark-demo`

Shop tạo đơn, nhận mã gửi khó đoán, lọc danh sách, đổi trạng thái và ghi chú.

## Phạm vi prototype

Có: các trang công khai, tra cứu mã, quản trị đơn, dữ liệu mẫu.

Chưa có: giỏ hàng, thanh toán online, tài khoản khách, đồng bộ đơn vị vận chuyển / PSA / CGC, nội dung thật của Shop.
