export function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number, options?: { digits?: number }) {
  return new Intl.NumberFormat("es-CL", {
    style: "percent",
    maximumFractionDigits: options?.digits ?? 1,
  }).format(value);
}

