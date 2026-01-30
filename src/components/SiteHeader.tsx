"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CoosagroLogo } from "./CoosagroLogo";
import { Container } from "./Container";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Inicio" },
  { href: "/simulador", label: "Simulador de Crédito" },
  { href: "/portal", label: "Portal Socios" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full z-50 transition-all duration-300 bg-white border-b border-gray-200 shadow-sm">
      <Container className="relative">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="grid size-10 place-items-center rounded-lg bg-[#16a34a] text-white">
              <CoosagroLogo className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-[#16a34a] transition-colors">
              Coosagro
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/5 rounded-full transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button href="/portal/login" variant="ghost" size="sm">Ingresar</Button>
            <Button href="/simulador" variant="primary" className="shadow-lg shadow-primary/25">
              Solicitar Crédito
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 shadow-2xl p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-base font-medium text-foreground hover:bg-white/5 rounded-lg"
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <Button href="/portal/login" variant="secondary" className="w-full justify-center">Ingresar</Button>
            <Button href="/simulador" variant="primary" className="w-full justify-center">
              Simula tu Crédito
            </Button>
          </div>
        )}
      </Container>
    </header>
  );
}

