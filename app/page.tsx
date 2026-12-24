import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="kicker">Vineyark</p>
        <h1>Sản phẩm, thẻ và dịch vụ grading</h1>
        <p className="lead">
          Xem danh mục, đọc quy trình gửi thẻ, rồi nhắn Shop trước khi gửi. Sau
          khi Shop tạo đơn, bạn dán mã gửi để xem tiến độ — giống tra mã vận đơn.
        </p>
        <div className="actions">
          <Link className="btn" href="/tra-cuu">
            Tra cứu đơn
          </Link>
          <Link className="btn btn-ghost" href="/lien-he">
            Liên hệ Shop
          </Link>
        </div>
      </section>

      <section className="section grid">
        <Link className="card" href="/san-pham">
          <h2>Sản phẩm</h2>
          <p className="muted">Danh sách hàng đang trưng bày. Nội dung hiện là mẫu.</p>
        </Link>
        <Link className="card" href="/the">
          <h2>Thẻ</h2>
          <p className="muted">Thẻ sưu tầm mẫu, kèm ghi chú tình trạng giả định.</p>
        </Link>
        <Link className="card" href="/grading">
          <h2>Dịch vụ grading</h2>
          <p className="muted">Grading là gì, quy trình gửi thẻ và cách nhận mã.</p>
        </Link>
        <Link className="card" href="/tra-cuu">
          <h2>Tra cứu đơn</h2>
          <p className="muted">Dán mã gửi để xem trạng thái hiện tại và các bước đã qua.</p>
        </Link>
      </section>
    </>
  );
}
