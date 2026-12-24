import Link from "next/link";

export default function GradingPage() {
  return (
    <>
      <p className="kicker">Dịch vụ</p>
      <h1>Grading thẻ</h1>
      <p className="lead">
        Grading là việc gửi thẻ tới đơn vị chấm điểm để được đánh giá tình trạng
        và đóng hộp bảo vệ. Vineyark nhận thẻ, gửi đi chấm, rồi trả lại khách.
        Tên đơn vị chấm sẽ ghi khi Shop xác nhận.
      </p>

      <section className="section">
        <h2>Quy trình</h2>
        <ol className="steps">
          <li>Nhắn Shop qua kênh trên trang Liên hệ. Không đặt hàng trên website.</li>
          <li>Thống nhất số thẻ, phí và cách gửi / nhận.</li>
          <li>Shop tạo đơn và gửi mã gửi cho bạn.</li>
          <li>Bạn dán mã ở trang Tra cứu đơn để xem tiến độ.</li>
          <li>Shop cập nhật trạng thái mỗi ngày cho đến khi hoàn tất.</li>
        </ol>
      </section>

      <section className="section">
        <h2>Thời gian và giá</h2>
        <p className="muted">
          Thời gian dự kiến phụ thuộc đơn vị chấm — hiện ghi “liên hệ Shop”.
          Bảng giá chưa công khai số: <strong>liên hệ để báo giá</strong>.
        </p>
      </section>

      <section className="section">
        <h2>Cách nhận mã gửi</h2>
        <p className="muted">
          Sau khi Shop tạo đơn, mã được gửi qua cùng kênh chat. Một mã tương ứng
          một đơn, có thể gồm nhiều thẻ. Không cần tạo tài khoản.
        </p>
        <div className="actions">
          <Link className="btn" href="/lien-he">
            Nhắn Shop
          </Link>
          <Link className="btn btn-ghost" href="/tra-cuu">
            Tra cứu đơn
          </Link>
        </div>
      </section>
    </>
  );
}
