import { CatalogGrid } from "@/components/CatalogGrid";
import { PRODUCTS } from "@/lib/catalog";

export default function ProductsPage() {
  return (
    <>
      <p className="kicker">Danh mục mẫu</p>
      <h1>Sản phẩm</h1>
      <p className="lead">
        Các món dưới đây là nội dung giữ chỗ. Giá chưa công khai — liên hệ Shop
        để hỏi. Ảnh thật sẽ thay ô “Ảnh mẫu” khi Shop gửi hình.
      </p>
      <CatalogGrid items={PRODUCTS} />
    </>
  );
}
