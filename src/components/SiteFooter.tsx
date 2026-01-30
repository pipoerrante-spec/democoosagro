import Link from "next/link";
import { Container } from "./Container";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-background relative z-10">
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-4 lg:gap-20">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              Coosagro
            </h3>
            <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
              Impulsando el desarrollo agrícola y financiero de nuestros socios desde el corazón de Chile. Innovación y confianza para un futuro sostenible.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+56 2 2345 6789</li>
              <li>contacto@coosagro.cl</li>
              <li>Av. Providencia 1234, Santiago</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Síguenos</h4>
            <div className="flex gap-4">
              <Link
                href="#"
                className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </Link>
              <Link
                href="#"
                className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </Link>
              <Link
                href="#"
                className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Coosagro. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Política de Privacidad</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Términos y Condiciones</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

