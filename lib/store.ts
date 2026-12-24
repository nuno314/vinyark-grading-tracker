import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { generateSubmitId, normalizeSubmitId } from "./ids";
import type { Order, OrderStatus, PublicOrderView, StatusStep } from "./types";
import { STATUSES } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "orders.json");

type StoreFile = { orders: Order[] };

function nowIso(): string {
  return new Date().toISOString();
}

function seedOrders(): Order[] {
  const t0 = "2026-12-10T03:00:00.000Z";
  const t1 = "2026-12-12T03:00:00.000Z";
  const t2 = "2026-12-18T03:00:00.000Z";
  const t3 = "2026-12-22T03:00:00.000Z";
  const t4 = "2026-12-24T03:00:00.000Z";

  return [
    {
      id: "seed-1",
      submitId: "VY-7K3M9Q2HNP",
      customerName: "Khách mẫu An",
      phone: "0900 111 111",
      address: "Địa chỉ mẫu, Quận 1",
      cardCount: 3,
      internalNotes: "Ghi chú nội bộ mẫu: khách gửi qua Zalo. Không hiện cho khách.",
      publicNotes: "Shop đã nhận đủ 3 thẻ.",
      status: "Đang grading",
      history: [
        { status: "Đã tiếp nhận", at: t0, publicNote: "Shop đã tạo đơn và gửi mã." },
        { status: "Đã gửi grading", at: t1 },
        { status: "Đang grading", at: t2, publicNote: "Đơn vị chấm đang xử lý." },
      ],
      createdAt: t0,
      updatedAt: t2,
    },
    {
      id: "seed-2",
      submitId: "VY-4R8W2T6NQC",
      customerName: "Khách mẫu Bình",
      phone: "0900 222 222",
      address: "Địa chỉ mẫu, Quận 3",
      cardCount: 1,
      internalNotes: "Ghi chú nội bộ mẫu: chờ khách xác nhận phí.",
      publicNotes: "Cần khách xác nhận phí gửi trả.",
      status: "Tạm dừng",
      history: [
        { status: "Đã tiếp nhận", at: t1 },
        { status: "Đã gửi grading", at: t2 },
        { status: "Đang grading", at: t3 },
        { status: "Đã có kết quả", at: t3, publicNote: "Đã có điểm." },
        {
          status: "Tạm dừng",
          at: t4,
          publicNote: "Cần khách xác nhận phí trước khi gửi trả.",
        },
      ],
      createdAt: t1,
      updatedAt: t4,
    },
    {
      id: "seed-3",
      submitId: "VY-9H5J3C7KMD",
      customerName: "Khách mẫu Chi",
      phone: "0900 333 333",
      address: "Địa chỉ mẫu, Thủ Đức",
      cardCount: 2,
      internalNotes: "Ghi chú nội bộ mẫu: đã giao đủ.",
      publicNotes: "Khách đã nhận lại thẻ.",
      status: "Hoàn tất",
      history: [
        { status: "Đã tiếp nhận", at: t0 },
        { status: "Đã gửi grading", at: t1 },
        { status: "Đang grading", at: t2 },
        { status: "Đã có kết quả", at: t3 },
        { status: "Đang gửi trả", at: t3 },
        { status: "Hoàn tất", at: t4, publicNote: "Khách đã nhận lại thẻ." },
      ],
      createdAt: t0,
      updatedAt: t4,
    },
  ];
}

async function ensureStore(): Promise<StoreFile> {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as StoreFile;
  } catch {
    const seeded = { orders: seedOrders() };
    await writeFile(DATA_FILE, JSON.stringify(seeded, null, 2), "utf8");
    return seeded;
  }
}

async function saveStore(store: StoreFile): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
}

export function isStatus(value: string): value is OrderStatus {
  return (STATUSES as readonly string[]).includes(value);
}

export function toPublicView(order: Order): PublicOrderView {
  return {
    submitId: order.submitId,
    cardCount: order.cardCount,
    status: order.status,
    publicNotes: order.publicNotes,
    history: order.history.map((step) => ({
      status: step.status,
      at: step.at,
      publicNote: step.publicNote,
    })),
    updatedAt: order.updatedAt,
  };
}

export async function listOrders(): Promise<Order[]> {
  const store = await ensureStore();
  return [...store.orders].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const store = await ensureStore();
  return store.orders.find((order) => order.id === id);
}

export async function findBySubmitId(raw: string): Promise<Order | undefined> {
  const submitId = normalizeSubmitId(raw);
  const store = await ensureStore();
  return store.orders.find((order) => order.submitId === submitId);
}

export async function createOrder(input: {
  customerName: string;
  cardCount: number;
  phone?: string;
  address?: string;
  internalNotes?: string;
  publicNotes?: string;
}): Promise<Order> {
  const store = await ensureStore();
  let submitId = generateSubmitId();
  while (store.orders.some((order) => order.submitId === submitId)) {
    submitId = generateSubmitId();
  }
  const createdAt = nowIso();
  const order: Order = {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    submitId,
    customerName: input.customerName.trim(),
    phone: (input.phone || "").trim(),
    address: (input.address || "").trim(),
    cardCount: input.cardCount,
    internalNotes: (input.internalNotes || "").trim(),
    publicNotes: (input.publicNotes || "").trim(),
    status: "Đã tiếp nhận",
    history: [
      {
        status: "Đã tiếp nhận",
        at: createdAt,
        publicNote: "Shop đã tạo đơn và gửi mã.",
      },
    ],
    createdAt,
    updatedAt: createdAt,
  };
  store.orders.push(order);
  await saveStore(store);
  return order;
}

export async function updateOrder(
  id: string,
  input: {
    status?: OrderStatus;
    internalNotes?: string;
    publicNotes?: string;
    customerName?: string;
    phone?: string;
    address?: string;
    cardCount?: number;
    stepNote?: string;
  },
): Promise<Order | undefined> {
  const store = await ensureStore();
  const order = store.orders.find((item) => item.id === id);
  if (!order) return undefined;

  if (typeof input.customerName === "string") {
    order.customerName = input.customerName.trim();
  }
  if (typeof input.phone === "string") order.phone = input.phone.trim();
  if (typeof input.address === "string") order.address = input.address.trim();
  if (typeof input.cardCount === "number" && input.cardCount > 0) {
    order.cardCount = input.cardCount;
  }
  if (typeof input.internalNotes === "string") {
    order.internalNotes = input.internalNotes.trim();
  }
  if (typeof input.publicNotes === "string") {
    order.publicNotes = input.publicNotes.trim();
  }

  if (input.status && input.status !== order.status) {
    const at = nowIso();
    const step: StatusStep = { status: input.status, at };
    if (input.stepNote?.trim()) step.publicNote = input.stepNote.trim();
    order.status = input.status;
    order.history.push(step);
    order.updatedAt = at;
  } else {
    order.updatedAt = nowIso();
  }

  await saveStore(store);
  return order;
}
