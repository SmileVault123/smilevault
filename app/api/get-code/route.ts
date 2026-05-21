import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "data", "codes.json");

  const fileData = fs.readFileSync(filePath, "utf-8");
  const codes = JSON.parse(fileData);

  const availableCode = codes.find((item: any) => item.used === false);

  if (!availableCode) {
    return NextResponse.json({
      success: false,
      message: "Out of stock",
    });
  }

  availableCode.used = true;

  fs.writeFileSync(filePath, JSON.stringify(codes, null, 2));

  return NextResponse.json({
    success: true,
    code: availableCode.code,
  });
}