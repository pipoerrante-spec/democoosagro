import { NextResponse } from "next/server";

type RequestBody = {
  nombre?: unknown;
  rut?: unknown;
  telefono?: unknown;
  monto?: unknown;
  plazoMeses?: unknown;
};

function asNonEmptyString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function asPositiveNumber(value: unknown) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as RequestBody | null;

  if (!body) {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const nombre = asNonEmptyString(body.nombre);
  const rut = asNonEmptyString(body.rut);
  const telefono = asNonEmptyString(body.telefono);
  const monto = asPositiveNumber(body.monto);
  const plazoMeses = asPositiveNumber(body.plazoMeses);

  if (!nombre || !rut || !telefono || !monto || !plazoMeses) {
    return NextResponse.json(
      { error: "Faltan campos: nombre, rut, telefono, monto, plazoMeses" },
      { status: 400 },
    );
  }

  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `demo_${Date.now()}`;

  return NextResponse.json({
    ok: true,
    id,
    receivedAt: new Date().toISOString(),
    summary: { nombre, rut, telefono, monto, plazoMeses },
  });
}

