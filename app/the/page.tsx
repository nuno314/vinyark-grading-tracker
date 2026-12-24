import { CatalogGrid } from "@/components/CatalogGrid";
import { CARDS } from "@/lib/catalog";

export default function CardsPage() {
  return (
    <>
      <p className="kicker">Danh mục mẫu</p>
      <h1>Thẻ</h1>
      <p className="lead">
        Danh sách thẻ mẫu để xem bố cục. Tình trạng và điểm chỉ để minh họa,
        chưa phải thẻ thật của Shop.
      </p>
      <CatalogGrid items={CARDS} />
    </>
  );
}
