"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCLP } from "@/lib/format";
import { CheckCircle, AlertCircle, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

type Props = {
  monto: number;
  plazo: number;
};

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; id: string }
  | { status: "error"; message: string };

export function SolicitudForm({ monto, plazo }: Props) {
  const [nombre, setNombre] = useState("");
  const [rut, setRut] = useState("");
  const [telefono, setTelefono] = useState("");
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const summary = useMemo(
    () => ({
      monto: Number.isFinite(monto) && monto > 0 ? monto : 0,
      plazo: Number.isFinite(plazo) && plazo > 0 ? plazo : 0,
    }),
    [monto, plazo],
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "submitting" });

    try {
      // Mock API call simulation
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Success simulation
      setState({ status: "success", id: Math.random().toString(36).substring(7).toUpperCase() });

    } catch {
      setState({ status: "error", message: "Error de red. Intenta nuevamente." });
    }
  }

  const disabled = state.status === "submitting";

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <GlassCard className="p-8" hoverEffect={false}>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Solicitud en Línea
          </h1>
          <p className="text-muted-foreground mb-8">
            Estás a un paso de concretar tu proyecto. Completa tus datos y un ejecutivo te contactará.
          </p>

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-2 block" htmlFor="nombre">
                  Nombre Completo
                </label>
                <input
                  id="nombre"
                  autoComplete="name"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                  placeholder="Ej: María González"
                  required
                  disabled={disabled}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block" htmlFor="rut">
                  RUT
                </label>
                <input
                  id="rut"
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                  placeholder="12.345.678-9"
                  required
                  disabled={disabled}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block" htmlFor="telefono">
                  Teléfono
                </label>
                <input
                  id="telefono"
                  autoComplete="tel"
                  inputMode="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                  placeholder="+56 9 1234 5678"
                  required
                  disabled={disabled}
                />
              </div>
            </div>

            {state.status === "error" ? (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-500 flex items-center gap-2">
                <AlertCircle size={16} /> {state.message}
              </div>
            ) : null}

            {state.status === "success" ? (
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-6 animate-in fade-in zoom-in duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                    <CheckCircle size={18} />
                  </div>
                  <p className="font-bold text-lg">¡Solicitud recibida con éxito!</p>
                </div>
                <p className="text-muted-foreground mb-4 ml-11">
                  Tu código de seguimiento es: <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-foreground">{state.id}</span>
                </p>
                <div className="flex flex-col gap-3 sm:flex-row ml-11">
                  <Button href="/portal" variant="secondary" className="w-full sm:w-auto">
                    Ir al Portal de Socios
                  </Button>
                  <Button href="/simulador" variant="ghost" className="w-full sm:w-auto">
                    Volver al simulador
                  </Button>
                </div>
              </div>
            ) : null}

            {state.status !== "success" && (
              <div className="pt-4 flex gap-4">
                <Button
                  type="submit"
                  disabled={disabled}
                  className="w-full sm:w-auto min-w-[200px]"
                  size="lg"
                >
                  {state.status === "submitting" ? "Enviando..." : "Enviar Solicitud"} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  href="/simulador"
                  variant="ghost"
                  className="w-full sm:w-auto"
                  disabled={disabled}
                >
                  Volver
                </Button>
              </div>
            )}
          </form>
        </GlassCard>
      </div>

      <div className="lg:col-span-4">
        <GlassCard className="sticky top-24 bg-secondary/5 border-secondary/10">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Resumen de Simulación</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <span className="text-muted-foreground">Monto</span>
              <span className="font-bold text-lg">{formatCLP(summary.monto)}</span>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <span className="text-muted-foreground">Plazo</span>
              <span className="font-bold text-lg">{summary.plazo} meses</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Tasa (Ref)</span>
              <span className="font-bold">2.5%</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
            * Esta solicitud es referencial y está sujeta a la aprobación del comité de crédito de Coosagro.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
