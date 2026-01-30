import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCLP } from "@/lib/format";
import { ArrowUpRight, Download, FileText, PiggyBank, TrendingUp, Wallet, Bell, Search, Settings, HelpCircle, ChevronRight, LogOut, ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const documents = [
    { title: "Estado de Cuenta - Enero 2026", date: "30 Ene 2026", type: "PDF" },
    { title: "Certificado de Deuda", date: "15 Ene 2026", type: "PDF" },
    { title: "Comprobante de Transferencia", date: "12 Dic 2025", type: "PDF" },
    { title: "Cartola Ahorro Anual 2025", date: "01 Dic 2025", type: "PDF" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 relative overflow-hidden py-8">
      {/* Premium Background Texture */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gray-100/50"></div>
        <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-green-200/20 rounded-full blur-[120px] mix-blend-multiply opacity-70 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-200/20 rounded-full blur-[100px] mix-blend-multiply opacity-70 translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/2 left-1/2 w-full h-full bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <Container className="relative z-10 font-sans">
        {/* Dashboard Header - Redesigned */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/40 shadow-sm">
                <span className="text-2xl">👋</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">Hola, Juan Pérez</h1>
            </div>
            <p className="text-gray-500 font-medium">Bienvenido a tu portal de socio. Última conexión: Hoy 10:42 AM.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar - Glass */}
            <div className="relative hidden md:block group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 group-focus-within:text-[#16a34a] transition-colors" />
              <input
                type="text"
                placeholder="Buscar operación..."
                className="pl-9 h-11 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-sm w-[240px] focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:border-[#16a34a] transition-all shadow-sm group-hover:bg-white/80"
              />
            </div>

            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-white/60 shadow-sm">
              <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-white text-gray-500 hover:text-[#16a34a]">
                <Bell size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-white text-gray-500 hover:text-[#16a34a]">
                <Settings size={20} />
              </Button>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#16a34a] to-[#15803d] flex items-center justify-center text-white font-bold shadow-md cursor-pointer hover:scale-105 transition-transform">
                JP
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card - Premium */}
          <GlassCard className="md:col-span-2 relative overflow-hidden border-white/60 shadow-xl bg-white/70 backdrop-blur-xl group">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110 transform origin-top-right">
              <Wallet size={180} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Saldo Total Consolidado</p>
                  <h2 className="text-5xl font-bold text-gray-900 tracking-tight">{formatCLP(5250000)}</h2>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="inline-flex items-center rounded-lg bg-green-100/80 px-3 py-1 text-xs font-bold text-green-700 border border-green-200">
                    <TrendingUp className="w-3 h-3 mr-1" /> +12.5%
                  </span>
                  <span className="text-xs text-gray-400 font-medium">vs mes anterior</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                <div className="p-5 rounded-2xl bg-white/60 border border-white/50 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-green-100 text-[#16a34a]"><PiggyBank size={18} /></div>
                    <span className="text-sm font-bold text-gray-700">Ahorro Plazo</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatCLP(3250000)}</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/60 border border-white/50 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600"><TrendingUp size={18} /></div>
                    <span className="text-sm font-bold text-gray-700">Cuotas Participación</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatCLP(2000000)}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Debt Card - Alert Style */}
          <GlassCard className="flex flex-col justify-between bg-white/70 border-red-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>

            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-bold text-red-500 uppercase tracking-widest mb-1">Deuda Vigente</p>
                  <h2 className="text-3xl font-bold text-gray-900">{formatCLP(12000000)}</h2>
                </div>
                <div className="p-2 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 bg-red-50/50 rounded-lg border border-red-100/50">
                <span className="text-xs font-semibold text-red-700">Crédito Agrícola #4592</span>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Próxima cuota</span>
                  <span className="font-bold text-gray-900">{formatCLP(324500)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-red-500 to-red-400 h-full rounded-full w-[65%] shadow-sm" />
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[10px] uppercase font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">Vence: 05 Feb</p>
                  <p className="text-[10px] text-gray-400">65% pagado</p>
                </div>
              </div>

              <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 shadow-xl shadow-gray-200 h-12 rounded-xl font-bold" size="lg">
                Pagar Cuota <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </GlassCard>
        </div>

        {/* Documents Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="md:col-span-2 bg-white/80 shadow-xl border-white/60">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2 text-gray-900">
                <div className="p-1.5 bg-gray-100 rounded-lg text-gray-600">
                  <FileText size={20} />
                </div>
                Documentos Digitales
              </h3>
              <Button variant="ghost" size="sm" className="text-[#16a34a] font-medium hover:bg-green-50 hover:text-[#15803d]">Ver todos</Button>
            </div>

            <div className="space-y-2">
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-gray-400 group-hover:text-[#16a34a] group-hover:bg-green-50 group-hover:border-green-100 transition-all shadow-sm">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-[#16a34a] transition-colors">{doc.title}</p>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">{doc.date} · <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-600 border border-gray-200">{doc.type}</span></p>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="text-gray-400 group-hover:text-[#16a34a] opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                    <Download size={20} />
                  </Button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Support / Promo */}
          <GlassCard className="bg-[#16a34a] text-white relative overflow-hidden flex flex-col justify-center text-center p-8 shadow-2xl shadow-green-900/20 border-0">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>

            <div className="relative z-10 space-y-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-md shadow-inner border border-white/10">
                <HelpCircle size={32} className="text-white drop-shadow-md" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">¿Necesitas ayuda?</h3>
                <p className="text-green-50 text-sm leading-relaxed max-w-[200px] mx-auto">
                  Nuestro equipo de ejecutivos está disponible para asesorarte en tus inversiones.
                </p>
              </div>
              <Button className="w-full bg-white text-[#16a34a] hover:bg-green-50 font-bold h-12 rounded-xl shadow-lg border-0 transition-transform hover:-translate-y-0.5">
                Contactar Ejecutivo
              </Button>
            </div>
          </GlassCard>
        </div>

      </Container>
    </main>
  );
}
