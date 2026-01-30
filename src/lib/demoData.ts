export type DigitalDocument = {
  id: string;
  title: string;
  category: "Estado de cuenta" | "Certificado" | "Contrato";
  period: string;
  updatedAt: string; // ISO date
};

export const demoDocuments: DigitalDocument[] = [
  {
    id: "stmt_2025_12",
    title: "Estado de Cuenta",
    category: "Estado de cuenta",
    period: "Diciembre 2025",
    updatedAt: "2026-01-05T12:00:00.000Z",
  },
  {
    id: "stmt_2025_11",
    title: "Estado de Cuenta",
    category: "Estado de cuenta",
    period: "Noviembre 2025",
    updatedAt: "2025-12-05T12:00:00.000Z",
  },
  {
    id: "cert_soc_2026",
    title: "Certificado de Socio",
    category: "Certificado",
    period: "Vigente 2026",
    updatedAt: "2026-01-10T12:00:00.000Z",
  },
  {
    id: "ctr_credito_demo",
    title: "Contrato de Crédito (Demo)",
    category: "Contrato",
    period: "Modelo 2026",
    updatedAt: "2026-01-12T12:00:00.000Z",
  },
];

export type DemoAccountSummary = {
  savingsBalance: number;
  creditDebt: number;
};

export const demoAccountSummary: DemoAccountSummary = {
  savingsBalance: 3_250_000,
  creditDebt: 12_000_000,
};

