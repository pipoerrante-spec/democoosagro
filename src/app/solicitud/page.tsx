import { Container } from "@/components/Container";
import { SolicitudForm } from "./SolicitudForm";

export default async function SolicitudPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams; // Correctly awaiting the promise
  const monto = Number(Array.isArray(sp.monto) ? sp.monto[0] : sp.monto ?? "0");
  const plazo = Number(Array.isArray(sp.plazo) ? sp.plazo[0] : sp.plazo ?? "0");

  return (
    <main className="py-20 min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
      <Container>
        <SolicitudForm monto={monto} plazo={plazo} />
      </Container>
    </main>
  );
}
