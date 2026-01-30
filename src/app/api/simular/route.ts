import { NextResponse } from "next/server";
import { simulateCredit } from "@/lib/credit";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const principal = Number(searchParams.get("monto") ?? "0");
  const months = Number(searchParams.get("plazo") ?? "0");

  if (!Number.isFinite(principal) || !Number.isFinite(months) || months <= 0) {
    return NextResponse.json(
      { error: "Parámetros inválidos. Use ?monto=...&plazo=..." },
      { status: 400 },
    );
  }

  const result = simulateCredit({
    principal,
    months,
    monthlyRate: 0.025,
  });

  return NextResponse.json({ input: { principal, months }, result });
}

