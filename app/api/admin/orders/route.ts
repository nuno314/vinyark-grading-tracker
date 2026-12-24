import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { createOrder, listOrders } from "@/lib/store";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Cần đăng nhập." }, { status: 401 });
  }
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Cần đăng nhập." }, { status: 401 });
  }
  const body = (await request.json()) as {
    customerName?: string;
    cardCount?: number;
    phone?: string;
    address?: string;
    internalNotes?: string;
    publicNotes?: string;
  };
  const customerName = (body.customerName || "").trim();
  const cardCount = Number(body.cardCount);
  if (!customerName || !Number.isFinite(cardCount) || cardCount < 1) {
    return NextResponse.json(
      { error: "Cần tên khách và số thẻ từ 1 trở lên." },
      { status: 400 },
    );
  }
  const order = await createOrder({
    customerName,
    cardCount,
    phone: body.phone,
    address: body.address,
    internalNotes: body.internalNotes,
    publicNotes: body.publicNotes,
  });
  return NextResponse.json({ order });
}
