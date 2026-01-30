"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { ArrowRight, ChevronRight, Calculator, Sprout, TrendingUp, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { PremiumCard } from "@/components/PremiumCard";

export default function Home() {
  return (
    <main className="w-full bg-gray-50">

      {/* 1. High-Impact 3D Hero Section */}
      <section className="relative w-full h-[600px] bg-black overflow-hidden flex items-center">
        {/* 3D Abstract Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero_finance_future_growth.png"
            className="w-full h-full object-cover opacity-80"
            alt="Futuro Financiero y Crecimiento"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80"></div>
        </div>

        <Container className="relative z-20 w-full text-white">
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <span className="inline-block py-1 px-4 rounded-full bg-[#16a34a]/20 border border-[#16a34a]/50 text-[#4ade80] text-xs font-bold mb-6 tracking-widest uppercase shadow-[0_0_15px_rgba(22,163,74,0.3)]">
              Cooperativa Digital 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white tracking-tight drop-shadow-2xl">
              Tu futuro financiero <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ade80] to-[#22c55e] filter drop-shadow-lg">
                comienza hoy.
              </span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed font-light">
              Créditos, Ahorro e Inversión con el respaldo y la cercanía que solo una cooperativa puede darte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href="/simulador"
                size="lg"
                className="h-12 px-6 text-base font-semibold bg-[#16a34a] hover:bg-[#15803d] text-white border-none shadow-sm"
              >
                <Calculator className="mr-2 h-4 w-4" />
                Simular Crédito
              </Button>
              <Button
                href="/portal/login"
                variant="outline"
                size="lg"
                className="h-12 px-6 text-base font-medium bg-transparent border-white/30 text-white hover:bg-white/10"
              >
                Ingresar al Portal
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Products Section (Clean Cards with Premium Hover) */}
      <section className="py-24 bg-gray-50">
        <Container>
          <div className="text-center mb-16 animate-in slide-in-from-bottom-10 fade-in duration-1000 view-timeline">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Soluciones a tu medida</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Productos diseñados para cada etapa de tu vida personal y el desarrollo de tu negocio agrícola.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Premium Interactive Cards */}
            <PremiumCard
              title="Crédito Agrícola"
              description="Financiamiento especializado para capital de trabajo, compra de insumos y maquinaria. Trazabilidad y plazos adaptados a tu cosecha."
              icon={Sprout}
              imageUrl="/card_credit_agri.png"
              linkHref="/simulador"
              linkColor="text-white"
              accentColor="#16a34a"
            />

            <PremiumCard
              title="Inversión y Ahorro"
              description="Haz crecer tu capital con nuestras tasas preferenciales para socios. Depósitos a plazo y cuentas de ahorro con rentabilidad garantizada."
              icon={TrendingUp}
              imageUrl="/card_investment_gold.png"
              linkHref="/"
              linkColor="text-white"
              accentColor="#ca8a04" // Darker gold for text readability against white
            />

            <PremiumCard
              title="Seguros"
              description="Protege lo que más importa. Seguros de vida, agrícola y automotriz con cobertura total y asistencia 24/7."
              icon={ShieldCheck}
              imageUrl="/card_insurance_shield.png"
              linkHref="/"
              linkColor="text-white"
              accentColor="#2563eb"
            />
          </div>
        </Container>
      </section>

      {/* 3. Metrics / Validaters Stripe with Animated Counters */}
      <section className="bg-[#16a34a] py-20 text-white relative overflow-hidden">
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('/noise.svg')]"></div>
        <Container className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
            <div className="p-4 group cursor-default">
              <div className="text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter value={50} suffix="+" />
              </div>
              <div className="text-white/80 text-sm font-bold uppercase tracking-wider">Años de Historia</div>
            </div>
            <div className="p-4 group cursor-default">
              <div className="text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter value={15000} />
              </div>
              <div className="text-white/80 text-sm font-bold uppercase tracking-wider">Socios Activos</div>
            </div>
            <div className="p-4 group cursor-default">
              <div className="text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <div className="text-white/80 text-sm font-bold uppercase tracking-wider">Compromiso</div>
            </div>
            <div className="p-4 group cursor-default">
              <div className="text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="text-white/80 text-sm font-bold uppercase tracking-wider">Canales Digitales</div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. CTA for Membership with Glass Effect */}
      <section className="py-24 bg-gray-50">
        <Container>
          <div className="relative bg-white rounded-3xl p-10 md:p-20 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden group">
            {/* Decorative circle */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-50 rounded-full blur-3xl -mr-32 -mt-32 transition-all duration-1000 group-hover:bg-green-100"></div>

            <div className="max-w-2xl relative z-10">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Hazte Socio Digital en minutos</h2>
              <ul className="space-y-4 text-gray-600 mb-8 text-lg">
                <li className="flex items-center"><ArrowRight className="w-5 h-5 text-[#16a34a] mr-3 font-bold" /> Acceso a reparto de excedentes anuales</li>
                <li className="flex items-center"><ArrowRight className="w-5 h-5 text-[#16a34a] mr-3 font-bold" /> Tasas preferenciales en créditos y ahorro</li>
                <li className="flex items-center"><ArrowRight className="w-5 h-5 text-[#16a34a] mr-3 font-bold" /> Sin costo de mantención plan cuenta vista</li>
              </ul>
              <Button size="lg" className="h-14 px-10 text-lg font-bold bg-[#16a34a] hover:bg-[#15803d] text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Quiero ser Socio
              </Button>
            </div>
            <div className="flex-shrink-0 relative z-10">
              <div className="w-56 h-56 bg-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-gray-100 group-hover:scale-105 transition-transform duration-500">
                {/* Animated Check or Icon */}
                <ShieldCheck className="w-24 h-24 text-[#16a34a] animate-in zoom-in duration-700" strokeWidth={1} />
              </div>
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
}
