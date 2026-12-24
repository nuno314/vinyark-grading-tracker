import { CONTACT } from "@/lib/catalog";

export default function ContactPage() {
  return (
    <>
      <p className="kicker">Liên hệ mẫu</p>
      <h1>Liên hệ Shop</h1>
      <p className="lead">
        Nhắn Shop trước khi gửi thẻ. Website không nhận đơn và không có form đặt
        hàng. Các kênh dưới đây là thông tin mẫu, chưa phải Zalo / Facebook /
        số thật.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Zalo</h2>
          <p>{CONTACT.zalo}</p>
        </article>
        <article className="card">
          <h2>Facebook</h2>
          <p>{CONTACT.facebook}</p>
        </article>
        <article className="card">
          <h2>Điện thoại</h2>
          <p>{CONTACT.phone}</p>
        </article>
      </div>
      <p className="section muted">{CONTACT.hours}</p>
    </>
  );
}
