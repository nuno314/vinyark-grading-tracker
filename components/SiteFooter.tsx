import Link from "next/link";
import { SAMPLE_NOTICE } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>Vineyark · prototype nội bộ · tiếng Việt</p>
        <p>{SAMPLE_NOTICE}</p>
        <p>
          <Link href="/quan-tri">Quản trị Shop</Link>
        </p>
      </div>
    </footer>
  );
}
