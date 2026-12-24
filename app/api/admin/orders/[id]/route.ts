import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getOrderById, isStatus, updateOrder } from "@/lib/store";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Cần đăng nhập." }, { status: 401 });
  }
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) {
    return NextResponse.json({ error: "Không thấy đơn." }, { status: 404 });
  }
  return NextResponse.json({ order });
}

export async function PATCH(request: NextRequest, { params }: Params) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Cần đăng nhập." }, { status: 401 });
  }
  const { id } = await params;
  const body = (await request.json()) as {
    status?: string;
    internalNotes?: string;
    publicNotes?: string;
    customerName?: string;
    phone?: string;
    address?: string;
    cardCount?: number;
    stepNote?: string;
  };
  if (body.status && !isStatus(body.status)) {
    return NextResponse.json({ error: "Trạng thái không hợp lệ." }, { status: 400 });
  }
  const order = await updateOrder(id, {
    status: body.status && isStatus(body.status) ? body.status : undefined,
    internalNotes: body.internalNotes,
    publicNotes: body.publicNotes,
    customerName: body.customerName,
    phone: body.phone,
    address: body.address,
    cardCount: body.cardCount,
    stepNote: body.stepNote,
  });
  if (!order) {
    return NextResponse.json({ error: "Không thấy đơn." }, { status: 404 });
  }
  return NextResponse.json({ order });
}
