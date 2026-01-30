import { Container } from "@/components/Container";
import { CreditSimulator } from "./CreditSimulator";

export default function SimuladorPage() {
  return (
    <main className="relative min-h-screen py-20 overflow-hidden flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        {/* Low-res placeholder / High-res Image */}
        <img
          src="/simulator_bg.png"
          className="w-full h-full object-cover"
          alt="Familia Feliz"
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      </div>

      <Container className="relative z-10 w-full">
        <div className="text-center mb-12 text-white">
          <span className="inline-block py-1 px-4 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold mb-4 backdrop-blur-md">
            Tu Familia, Nuestra Prioridad
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white shadow-black/20 drop-shadow-lg">
            Simulador de Crédito Personal
          </h1>
          <p className="text-gray-100 max-w-2xl mx-auto text-lg leading-relaxed font-light drop-shadow-md">
            Calcula tu cuota mensual con tasas preferenciales diseñadas para el bienestar de tu hogar.
          </p>
        </div>

        {/* Simulator Component Wrapper */}
        <div className="max-w-5xl mx-auto">
          <CreditSimulator />
        </div>
      </Container>
    </main>
  );
}
