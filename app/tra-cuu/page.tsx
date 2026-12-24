"use client";

import { FormEvent, useState } from "react";
import { formatDateTime } from "@/lib/format";
import type { PublicOrderView } from "@/lib/types";

export default function TrackingPage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<PublicOrderView | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(
        `/api/track?id=${encodeURIComponent(code.trim())}`,
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Không tìm thấy đơn. Kiểm tra lại mã hoặc nhắn Shop.");
        return;
      }
      setResult(data as PublicOrderView);
    } catch {
      setError("Không tra cứu được. Thử lại hoặc nhắn Shop.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <p className="kicker">Mã gửi</p>
      <h1>Tra cứu đơn</h1>
      <p className="lead">
        Dán mã Shop đã gửi. Trang này chỉ hiện trạng thái và các bước đã qua.
        Không hiện số điện thoại, địa chỉ hay ghi chú nội bộ.
      </p>
      <p className="muted">
        Mã mẫu để thử: <code>VY-7K3M9Q2HNP</code>, <code>VY-4R8W2T6NQC</code>,{" "}
        <code>VY-9H5J3C7KMD</code>
      </p>

      <form className="form" onSubmit={onSubmit}>
        <label>
          Mã gửi
          <input
            name="submitId"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="VY-XXXXXXXXXX"
            autoComplete="off"
            required
          />
        </label>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Đang xem…" : "Xem trạng thái"}
        </button>
      </form>

      {error ? <p className="alert section">{error}</p> : null}

      {result ? (
        <section className="ok section">
          <p className="muted">
            Mã <span className="submit-id">{result.submitId}</span> · {result.cardCount}{" "}
            thẻ
          </p>
          <p className="status-now">{result.status}</p>
          {result.publicNotes ? <p>{result.publicNotes}</p> : null}
          <p className="muted">Cập nhật: {formatDateTime(result.updatedAt)}</p>
          <h2>Các bước đã qua</h2>
          <ol className="timeline">
            {result.history.map((step, index) => (
              <li key={`${step.status}-${step.at}-${index}`}>
                <span className="dot" />
                <div>
                  <strong>{step.status}</strong>
                  <div className="muted">{formatDateTime(step.at)}</div>
                  {step.publicNote ? <div>{step.publicNote}</div> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  );
}
