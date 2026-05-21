import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const body = await req.json();

  const filePath = path.join(process.cwd(), "data", "orders.json");
  const fileData = fs.readFileSync(filePath, "utf-8");
  const orders = JSON.parse(fileData);

  const newOrder = {
    id: Date.now(),
    name: body.name,
    email: body.email,
    whatsapp: body.whatsapp,
    quantity: body.quantity ?? 1,
    utr: body.utr,
    timestamp: body.timestamp || new Date().toISOString(),
    status: "pending",
  };

  orders.push(newOrder);
  fs.writeFileSync(filePath, JSON.stringify(orders, null, 2));

  return NextResponse.json({
    success: true,
    order: newOrder,
  });
}