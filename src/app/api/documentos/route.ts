import { NextResponse } from "next/server";
import { demoDocuments } from "@/lib/demoData";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ documents: demoDocuments });
  }

  const doc = demoDocuments.find((d) => d.id === id);
  if (!doc) {
    return NextResponse.json({ error: "Documento no encontrado" }, { status: 404 });
  }

  const content = [
    "Coosagro · Documento Digital (Demo)",
    `Título: ${doc.title}`,
    `Categoría: ${doc.category}`,
    `Período: ${doc.period}`,
    `Actualizado: ${new Date(doc.updatedAt).toLocaleString("es-CL")}`,
    "",
    "Este es un archivo simulado para demostrar reemplazo de PDFs estáticos por un repositorio digital.",
  ].join("\n");

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${doc.title.replaceAll(" ", "_")}_${doc.period.replaceAll(" ", "_")}.txt"`,
    },
  });
}

