import { NextRequest, NextResponse } from "next/server";
import { findBySubmitId, toPublicView } from "@/lib/store";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") || "";
  if (!id.trim()) {
    return NextResponse.json(
      { error: "Không tìm thấy đơn. Kiểm tra lại mã hoặc nhắn Shop." },
      { status: 400 },
    );
  }
  const order = await findBySubmitId(id);
  if (!order) {
    return NextResponse.json(
      { error: "Không tìm thấy đơn. Kiểm tra lại mã hoặc nhắn Shop." },
      { status: 404 },
    );
  }
  return NextResponse.json(toPublicView(order));
}
