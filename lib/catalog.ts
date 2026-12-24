import type { CatalogItem } from "./types";

export const SAMPLE_NOTICE =
  "Nội dung mẫu — chưa phải thông tin thật của Shop Vineyark.";

export const CONTACT = {
  zalo: "0900 000 000 (số mẫu)",
  facebook: "facebook.com/vineyark.mau",
  phone: "0900 000 000 (số mẫu)",
  hours: "Nhắn tin trước khi gửi thẻ. Shop trả lời trong giờ hành chính (giờ mẫu).",
};

export const PRODUCTS: CatalogItem[] = [
  {
    id: "sp-1",
    name: "Hộp bảo quản thẻ (mẫu)",
    description:
      "Hộp cứng trưng bày, dùng để cất thẻ đã grading. Ảnh và mô tả chỉ để minh họa giao diện.",
    note: "Hàng mẫu — chưa bán",
    priceLabel: "Liên hệ báo giá",
  },
  {
    id: "sp-2",
    name: "Sleeve và toploader (mẫu)",
    description:
      "Bộ bảo vệ thẻ trước khi gửi chấm. Số lượng và quy cách sẽ do Shop cập nhật sau.",
    note: "Hàng mẫu — chưa bán",
    priceLabel: "Liên hệ báo giá",
  },
  {
    id: "sp-3",
    name: "Kệ trưng bày slab (mẫu)",
    description:
      "Kệ nhỏ để bày thẻ đã có điểm. Chưa có ảnh thật; ô đỏ–trắng là chỗ giữ ảnh.",
    note: "Hàng mẫu — chưa bán",
    priceLabel: "Liên hệ báo giá",
  },
  {
    id: "sp-4",
    name: "Bộ vệ sinh thẻ (mẫu)",
    description:
      "Khăn và dung dịch mẫu. Shop sẽ thay bằng sản phẩm đang bán khi có danh mục thật.",
    note: "Hàng mẫu — chưa bán",
    priceLabel: "Liên hệ báo giá",
  },
];

export const CARDS: CatalogItem[] = [
  {
    id: "the-1",
    name: "Thẻ bóng đá — mẫu A",
    description:
      "Thẻ trưng bày. Ghi chú tình trạng chỉ là ví dụ, chưa phải thẻ thật của Shop.",
    note: "Chưa grading · tình trạng mẫu: gần như mới",
    priceLabel: "Liên hệ",
  },
  {
    id: "the-2",
    name: "Thẻ bóng rổ — mẫu B",
    description:
      "Thẻ đã có điểm giả định để minh họa cách ghi chú. Không phải kết quả PSA/CGC thật.",
    note: "Đã grading (mẫu) · điểm minh họa 9",
    priceLabel: "Liên hệ",
  },
  {
    id: "the-3",
    name: "Thẻ anime — mẫu C",
    description:
      "Thẻ sưu tầm mẫu. Ảnh thật sẽ thay ô giữ chỗ khi Shop gửi hình.",
    note: "Chưa grading · có sleeve",
    priceLabel: "Liên hệ",
  },
  {
    id: "the-4",
    name: "Thẻ Pokémon — mẫu D",
    description:
      "Thẻ mẫu để xem bố cục danh sách trên điện thoại. Không dùng để mua bán.",
    note: "Đã grading (mẫu) · chờ Shop xác nhận",
    priceLabel: "Liên hệ",
  },
];
