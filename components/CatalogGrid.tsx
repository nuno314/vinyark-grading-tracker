import type { CatalogItem } from "@/lib/types";

export function CatalogGrid({ items }: { items: CatalogItem[] }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <article className="card" key={item.id}>
          <div className="thumb" aria-hidden="true">
            Ảnh mẫu
          </div>
          <h2>{item.name}</h2>
          <p className="muted">{item.description}</p>
          <p className="note">{item.note}</p>
          <p>
            <strong>{item.priceLabel}</strong>
          </p>
        </article>
      ))}
    </div>
  );
}
