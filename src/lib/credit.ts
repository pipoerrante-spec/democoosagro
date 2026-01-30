export type CreditSimulationInput = {
  principal: number;
  months: number;
  monthlyRate: number; // e.g. 0.025 for 2.5%
};

export type CreditSimulationResult = {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  monthlyRate: number;
};

export function simulateCredit(input: CreditSimulationInput): CreditSimulationResult {
  const principal = Math.max(0, Math.floor(input.principal));
  const months = Math.max(1, Math.floor(input.months));
  const monthlyRate = Math.max(0, input.monthlyRate);

  // Standard amortized loan payment (annuity formula)
  const r = monthlyRate;
  const payment =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

  const monthlyPayment = Number.isFinite(payment) ? payment : 0;
  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - principal;

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    monthlyRate,
  };
}

