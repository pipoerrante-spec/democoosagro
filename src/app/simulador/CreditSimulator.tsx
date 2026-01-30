"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCLP, formatPercent } from "@/lib/format";
import { simulateCredit } from "@/lib/credit";
import { Calculator, Calendar, DollarSign, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TERMS = [6, 12, 18, 24, 36, 48, 60] as const;

export function CreditSimulator() {
  const [principal, setPrincipal] = useState<number>(12_000_000);
  const [months, setMonths] = useState<(typeof TERMS)[number]>(24);

  const monthlyRate = 0.025;

  const result = useMemo(
    () => simulateCredit({ principal, months, monthlyRate }),
    [principal, months, monthlyRate],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Controls Section - Glassmorphism */}
      <div className="lg:col-span-7 backdrop-blur-xl bg-white/90 rounded-3xl p-8 border border-white/50 shadow-2xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#16a34a]/10 rounded-lg">
              <Calculator className="text-[#16a34a] w-6 h-6" />
            </div>
            Configura tu préstamo
          </h2>

          <div className="space-y-8">
            {/* Amount Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Monto a Solicitar</label>
                <div className="text-3xl font-bold text-[#16a34a]">
                  {formatCLP(principal)}
                </div>
              </div>

              <div className="relative pt-2">
                <input
                  type="range"
                  min={1_000_000}
                  max={50_000_000}
                  step={100_000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#16a34a] hover:accent-[#15803d] transition-all"
                />
                <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
                  <span>{formatCLP(1_000_000)}</span>
                  <span>{formatCLP(50_000_000)}</span>
                </div>
              </div>
            </div>

            {/* Term Selection */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Plazo (Meses)</label>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                {TERMS.map((term) => (
                  <button
                    key={term}
                    onClick={() => setMonths(term)}
                    className={cn(
                      "py-3 rounded-xl text-sm font-bold transition-all duration-200 border-2",
                      months === term
                        ? "bg-[#16a34a] text-white border-[#16a34a] shadow-lg shadow-green-900/20 transform -translate-y-1"
                        : "bg-gray-50 text-gray-600 border-transparent hover:border-gray-200 hover:bg-gray-100"
                    )}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
          <Button className="w-full sm:w-auto flex-1 h-12 text-base font-bold bg-[#16a34a] hover:bg-[#15803d] shadow-lg shadow-green-900/20 hover:shadow-green-900/30 transition-all hover:-translate-y-0.5" size="lg">
            Solicitar ahora <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" className="w-full sm:w-auto flex-1 h-12 text-base font-semibold border-gray-300 text-gray-700 hover:bg-gray-50" onClick={() => window.location.href = '/portal/login'}>
            Ingresar como Socio
          </Button>
        </div>
      </div>

      {/* Results Section - Premium Card */}
      <div className="lg:col-span-5 space-y-6">
        <div className="backdrop-blur-xl bg-gradient-to-br from-[#16a34a] to-[#14532d] rounded-3xl p-8 text-white shadow-2xl border border-white/10 relative overflow-hidden sticky top-24">
          {/* Texture */}
          <div className="absolute inset-0 opacity-10 bg-[url('/noise.svg')] mix-blend-overlay"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

          <div className="text-center mb-8 relative z-10">
            <p className="text-green-100 text-sm font-bold uppercase tracking-widest mb-3">Cuota Mensual</p>
            <div className="text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-md">
              {formatCLP(result.monthlyPayment)}
            </div>
            <p className="text-green-200 text-xs mt-2 font-medium">Tasa preferencial aplicada</p>
          </div>

          <div className="space-y-4 bg-black/20 rounded-2xl p-6 backdrop-blur-md border border-white/5 relative z-10">
            <div className="flex justify-between items-center text-sm">
              <span className="text-green-100 flex items-center gap-2 font-medium"><DollarSign size={16} className="opacity-70" /> Monto Solicitado</span>
              <span className="font-bold text-white text-lg">{formatCLP(principal)}</span>
            </div>
            <div className="w-full h-px bg-white/10"></div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-green-100 flex items-center gap-2 font-medium"><Calendar size={16} className="opacity-70" /> Plazo Total</span>
              <span className="font-bold text-white text-lg">{months} Meses</span>
            </div>
            <div className="w-full h-px bg-white/10"></div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-green-100 font-medium">Costo Total del Crédito</span>
              <span className="font-bold text-white text-lg">{formatCLP(result.totalPayment)}</span>
            </div>
          </div>

          <div className="mt-6 text-[10px] text-center text-green-200 opacity-80 leading-relaxed font-light relative z-10">
            * Valores referenciales simulados al {formatPercent(monthlyRate)} mensual. Sujeto a evaluación crediticia y políticas vigentes de la cooperativa al momento de cursar la solicitud.
          </div>
        </div>
      </div>
    </div>
  );
}
