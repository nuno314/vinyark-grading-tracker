export const STATUSES = [
  "Đã tiếp nhận",
  "Đã gửi grading",
  "Đang grading",
  "Đã có kết quả",
  "Đang gửi trả",
  "Hoàn tất",
  "Tạm dừng",
  "Đã hủy",
] as const;

export type OrderStatus = (typeof STATUSES)[number];

export type StatusStep = {
  status: OrderStatus;
  at: string;
  publicNote?: string;
};

export type Order = {
  id: string;
  submitId: string;
  customerName: string;
  phone: string;
  address: string;
  cardCount: number;
  internalNotes: string;
  publicNotes: string;
  status: OrderStatus;
  history: StatusStep[];
  createdAt: string;
  updatedAt: string;
};

export type PublicOrderView = {
  submitId: string;
  cardCount: number;
  status: OrderStatus;
  publicNotes: string;
  history: StatusStep[];
  updatedAt: string;
};

export type CatalogItem = {
  id: string;
  name: string;
  description: string;
  note: string;
  priceLabel: string;
};
