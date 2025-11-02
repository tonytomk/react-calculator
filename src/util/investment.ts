// This function expects a JS object as an argument
// The object should contain the following properties
// - initialInvestment: The initial investment amount
// - annualInvestment: The amount invested every year
// - expectedReturn: The expected (annual) rate of return
// - duration: The investment duration (time frame)
export type InvestmentInput = {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number; // percent (e.g. 5 for 5%)
  duration: number; // years
};

export type InvestmentYearResult = {
  year: number;
  interest: number;
  valueEndOfYear: number;
  annualInvestment: number;
};

export function calculateInvestmentResults(input?: InvestmentInput): InvestmentYearResult[] {
  // Allow callers to pass undefined — provide a safe default object
  const {
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration,
  } = input || ({} as Partial<InvestmentInput>);

  // Basic input validation and normalization
  const start = Number(initialInvestment) || 0;
  const yearly = Number(annualInvestment) || 0;
  const rate = Number(expectedReturn) || 0;
  const years = Math.max(0, Math.floor(Number(duration) || 0));

  const annualData: InvestmentYearResult[] = [];
  let investmentValue = start;

  for (let i = 0; i < years; i++) {
    const interestEarnedInYear = investmentValue * (rate / 100);
    investmentValue += interestEarnedInYear + yearly;
    annualData.push({
      year: i + 1,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: yearly,
    });
  }

  return annualData;
}

// The browser-provided Intl API is used to prepare a formatter object
// This object offers a "format()" method that can be used to format numbers as currency
// Example Usage: formatter.format(1000) => yields "$1,000"
export const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
