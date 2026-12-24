"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { formatDateTime } from "@/lib/format";
import { STATUSES, type Order, type OrderStatus } from "@/lib/types";

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "Tất cả">("Tất cả");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [creating, setCreating] = useState(false);

  const selected = orders.find((order) => order.id === selectedId) || null;
  const visible = useMemo(
    () =>
      filter === "Tất cả"
        ? orders
        : orders.filter((order) => order.status === filter),
    [orders, filter],
  );

  async function loadOrders() {
    const response = await fetch("/api/admin/orders");
    if (response.status === 401) {
      setAuthed(false);
      setOrders([]);
      return;
    }
    const data = await response.json();
    setAuthed(true);
    setOrders(data.orders || []);
  }

  useEffect(() => {
    loadOrders().finally(() => setReady(true));
  }, []);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setLoginError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      setLoginError("Sai mật khẩu.");
      return;
    }
    setPassword("");
    await loadOrders();
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setOrders([]);
    setSelectedId(null);
  }

  async function onCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreating(true);
    setMessage("");
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const response = await fetch("/api/admin/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: String(form.get("customerName") || ""),
        cardCount: Number(form.get("cardCount") || 0),
        phone: String(form.get("phone") || ""),
        address: String(form.get("address") || ""),
        internalNotes: String(form.get("internalNotes") || ""),
        publicNotes: String(form.get("publicNotes") || ""),
      }),
    });
    const data = await response.json();
    setCreating(false);
    if (!response.ok) {
      setMessage(data.error || "Không tạo được đơn.");
      return;
    }
    formEl.reset();
    setMessage(`Đã tạo đơn. Mã gửi: ${data.order.submitId}`);
    await loadOrders();
    setSelectedId(data.order.id);
  }

  async function onUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/admin/orders/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: String(form.get("status") || selected.status),
        customerName: String(form.get("customerName") || ""),
        cardCount: Number(form.get("cardCount") || selected.cardCount),
        phone: String(form.get("phone") || ""),
        address: String(form.get("address") || ""),
        internalNotes: String(form.get("internalNotes") || ""),
        publicNotes: String(form.get("publicNotes") || ""),
        stepNote: String(form.get("stepNote") || ""),
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error || "Không lưu được.");
      return;
    }
    setMessage("Đã lưu. Khách tra cứu sẽ thấy trạng thái mới.");
    await loadOrders();
    setSelectedId(data.order.id);
  }

  async function copyId(submitId: string) {
    try {
      await navigator.clipboard.writeText(submitId);
      setMessage(`Đã copy mã ${submitId}`);
    } catch {
      setMessage(`Mã gửi: ${submitId}`);
    }
  }

  if (!ready) {
    return <p>Đang tải trang quản trị…</p>;
  }

  if (!authed) {
    return (
      <>
        <p className="kicker">Chỉ Shop</p>
        <h1>Đăng nhập quản trị</h1>
        <p className="lead">
          Prototype: mật khẩu mẫu là <code>vineyark-demo</code>. Khách không dùng
          trang này.
        </p>
        <form className="form" onSubmit={onLogin}>
          <label>
            Mật khẩu
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="btn" type="submit">
            Đăng nhập
          </button>
        </form>
        {loginError ? <p className="alert section">{loginError}</p> : null}
      </>
    );
  }

  return (
    <>
      <div className="admin-bar">
        <div>
          <p className="kicker">Chỉ Shop</p>
          <h1>Quản trị đơn</h1>
        </div>
        <button className="btn btn-ghost" type="button" onClick={onLogout}>
          Đăng xuất
        </button>
      </div>
      <p className="lead">
        Tạo đơn sau khi khách nhắn Shop. Copy mã gửi và gửi qua chat. Cập nhật
        trạng thái mỗi ngày. Ghi chú nội bộ không hiện trên trang tra cứu.
      </p>
      {message ? <p className="alert">{message}</p> : null}

      <section className="section">
        <h2>Tạo đơn</h2>
        <form className="form" onSubmit={onCreate}>
          <label>
            Tên khách
            <input name="customerName" required />
          </label>
          <label>
            Số thẻ
            <input name="cardCount" type="number" min={1} defaultValue={1} required />
          </label>
          <label>
            Số điện thoại (nội bộ)
            <input name="phone" />
          </label>
          <label>
            Địa chỉ (nội bộ)
            <input name="address" />
          </label>
          <label>
            Ghi chú nội bộ
            <textarea name="internalNotes" />
          </label>
          <label>
            Ghi chú công khai (khách thấy)
            <textarea name="publicNotes" />
          </label>
          <button className="btn" type="submit" disabled={creating}>
            {creating ? "Đang tạo…" : "Tạo đơn"}
          </button>
        </form>
      </section>

      <section className="section">
        <h2>Danh sách đơn</h2>
        <div className="filters">
          {(["Tất cả", ...STATUSES] as const).map((status) => (
            <button
              key={status}
              className="chip"
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mã gửi</th>
                <th>Khách</th>
                <th>Thẻ</th>
                <th>Trạng thái</th>
                <th>Cập nhật</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr key={order.id}>
                  <td>
                    <button
                      className="chip"
                      type="button"
                      onClick={() => setSelectedId(order.id)}
                    >
                      {order.submitId}
                    </button>
                  </td>
                  <td>{order.customerName}</td>
                  <td>{order.cardCount}</td>
                  <td>{order.status}</td>
                  <td>{formatDateTime(order.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selected ? (
        <section className="section">
          <h2>Cập nhật đơn</h2>
          <div className="copy-row">
            <span className="submit-id">{selected.submitId}</span>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => copyId(selected.submitId)}
            >
              Copy mã
            </button>
          </div>
          <form className="form" onSubmit={onUpdate} key={selected.id + selected.updatedAt}>
            <label>
              Tên khách
              <input name="customerName" defaultValue={selected.customerName} />
            </label>
            <label>
              Số thẻ
              <input
                name="cardCount"
                type="number"
                min={1}
                defaultValue={selected.cardCount}
              />
            </label>
            <label>
              Số điện thoại (nội bộ)
              <input name="phone" defaultValue={selected.phone} />
            </label>
            <label>
              Địa chỉ (nội bộ)
              <input name="address" defaultValue={selected.address} />
            </label>
            <label>
              Trạng thái
              <select name="status" defaultValue={selected.status}>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Ghi chú bước này (công khai, tùy chọn)
              <input name="stepNote" />
            </label>
            <label>
              Ghi chú nội bộ
              <textarea name="internalNotes" defaultValue={selected.internalNotes} />
            </label>
            <label>
              Ghi chú công khai
              <textarea name="publicNotes" defaultValue={selected.publicNotes} />
            </label>
            <button className="btn" type="submit">
              Lưu
            </button>
          </form>
          <h3>Lịch sử</h3>
          <ol className="timeline">
            {selected.history.map((step, index) => (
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
