import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/Container";
import { CoosagroLogo } from "@/components/CoosagroLogo";
import Link from "next/link";
import { ArrowRight, Lock, User, ShieldCheck, ChevronRight } from "lucide-react";

export default function LoginPage() {
    return (
        <main className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden bg-gray-900">
            {/* 1. Secure Background - Generated Asset */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/login_bg.png"
                    alt="Seguridad Corporativa"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-black/80 mix-blend-multiply"></div>

                {/* 2. Ambient Cyber-Security Effects */}
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
            </div>

            <Container className="relative z-10 w-full max-w-md">
                {/* 3. Premium Glass Card */}
                <GlassCard className="p-10 space-y-8 backdrop-blur-2xl bg-white/10 border-white/10 shadow-2xl relative overflow-hidden" hoverEffect={false}>

                    {/* Top Decor Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#16a34a] to-transparent opacity-50"></div>

                    <div className="flex flex-col items-center text-center space-y-4">
                        <Link href="/" className="mb-2 group transition-transform hover:scale-105">
                            {/* Fallback to Typographic Logo if SVG fails, but let's try to wrap it nicely mostly white */}
                            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
                                <CoosagroLogo className="h-8 w-auto text-gray-900" />
                            </div>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Portal de Socios</h1>
                            <p className="text-sm text-gray-300 font-light flex items-center justify-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-[#16a34a]" />
                                Acceso Seguro Encriptado
                            </p>
                        </div>
                    </div>

                    <form className="space-y-5" action="/portal">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1" htmlFor="rut">
                                RUT / Identificador
                            </label>
                            <div className="relative group">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-[#16a34a] transition-colors" />
                                <input
                                    className="flex h-12 w-full rounded-xl border border-white/10 bg-black/20 px-10 py-2 text-sm text-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:border-transparent transition-all shadow-inner"
                                    id="rut"
                                    placeholder="12.345.678-9"
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center pl-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-400" htmlFor="password">
                                    Clave Internet
                                </label>
                                <Link href="#" className="text-xs text-[#16a34a] hover:text-green-400 hover:underline transition-colors font-medium">¿Olvidaste tu clave?</Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-[#16a34a] transition-colors" />
                                <input
                                    className="flex h-12 w-full rounded-xl border border-white/10 bg-black/20 px-10 py-2 text-sm text-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:border-transparent transition-all shadow-inner"
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <Button className="w-full h-12 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold rounded-xl shadow-lg shadow-green-900/50 transition-all hover:-translate-y-0.5" size="lg">
                            Ingresar <ChevronRight className="ml-2 w-5 h-5" />
                        </Button>
                    </form>

                    <div className="pt-4 border-t border-white/5 text-center">
                        <p className="text-xs text-gray-500">
                            Si no tienes tu clave, acércate a una sucursal o llámanos al <span className="text-gray-400 font-semibold">600 123 4567</span>.
                        </p>
                    </div>
                </GlassCard>
            </Container>
        </main>
    );
}
