import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import { formatInrExact, formatInrPrice, useDocumentMeta } from '../utils/formatters';

interface YearlyBreakdown {
  year: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

export const EmiCalculatorPage: React.FC = () => {
  useDocumentMeta(
    'Home Loan EMI Calculator — EstateVista',
    'Calculate monthly Indian home loan EMI, total interest, total payable amount, and principal vs. interest split using the reducing-balance formula.'
  );

  const [searchParams] = useSearchParams();
  const initialAmountParam = Number(searchParams.get('amount'));
  const defaultAmount =
    initialAmountParam >= 1000000 && initialAmountParam <= 200000000
      ? initialAmountParam
      : 20000000; // ₹2 Cr default

  const [loanAmount, setLoanAmount] = useState<number>(defaultAmount);
  const [interestRate, setInterestRate] = useState<number>(8.65);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [showSchedule, setShowSchedule] = useState(false);

  const { monthlyEmi, totalPayable, totalInterest, principalRatio, schedule } = useMemo(() => {
    const P = Math.max(100000, loanAmount);
    const annualRate = Math.max(0.1, interestRate);
    const months = Math.max(1, Math.round(tenureYears * 12));
    const r = annualRate / 12 / 100;

    const factor = Math.pow(1 + r, months);
    const emi = (P * r * factor) / (factor - 1);
    const payable = emi * months;
    const interest = payable - P;
    const pRatio = payable > 0 ? (P / payable) * 100 : 100;

    // Yearly reducing-balance schedule
    const yearlyRows: YearlyBreakdown[] = [];
    let balance = P;
    for (let yr = 1; yr <= tenureYears; yr++) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      for (let m = 0; m < 12; m++) {
        if (balance <= 0) break;
        const mInterest = balance * r;
        const mPrincipal = Math.min(balance, emi - mInterest);
        yrInterest += mInterest;
        yrPrincipal += mPrincipal;
        balance = Math.max(0, balance - mPrincipal);
      }
      yearlyRows.push({
        year: yr,
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        closingBalance: balance,
      });
    }

    return {
      monthlyEmi: emi,
      totalPayable: payable,
      totalInterest: interest,
      principalRatio: pRatio,
      schedule: yearlyRows,
    };
  }, [loanAmount, interestRate, tenureYears]);

  // SVG Donut Geometry
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const principalStroke = (principalRatio / 100) * circumference;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
          Financial Planning Tool
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Home Loan EMI Calculator
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
          Model monthly repayments, cumulative interest outflow, and principal-to-interest ratio using the standard reducing-balance EMI formula.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-7 bg-white border border-[#E5E0D8] p-6 sm:p-8 space-y-8">
          {/* Loan Amount */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <label htmlFor="emi-amount" className="text-sm font-medium text-[#0F172A]">
                Loan Amount (INR)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="emi-amount"
                  type="number"
                  min={1000000}
                  max={200000000}
                  step={500000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(500000, Number(e.target.value) || 0))}
                  className="w-40 h-10 px-3 text-right font-mono text-sm font-medium bg-[#F9F8F6] border border-[#E5E0D8] tabular-nums focus:border-[#0F172A] focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label="Loan amount slider"
              min={1000000}
              max={150000000}
              step={500000}
              value={Math.min(150000000, loanAmount)}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B6B] tabular-nums">
              <span>₹10 Lakhs</span>
              <div className="flex flex-wrap gap-2">
                {[7500000, 20000000, 50000000, 100000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setLoanAmount(preset)}
                    className={`px-2.5 py-1 border text-xs cursor-pointer transition-colors ${
                      loanAmount === preset
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-[#F9F8F6] text-[#0F172A] border-[#E5E0D8] hover:border-[#0F172A]'
                    }`}
                  >
                    {formatInrPrice(preset, 'buy')}
                  </button>
                ))}
              </div>
              <span>₹15 Cr</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <label htmlFor="emi-rate" className="text-sm font-medium text-[#0F172A]">
                Annual Interest Rate (% p.a.)
              </label>
              <input
                id="emi-rate"
                type="number"
                min={5}
                max={18}
                step={0.05}
                value={interestRate}
                onChange={(e) => setInterestRate(Math.min(18, Math.max(1, Number(e.target.value) || 1)))}
                className="w-28 h-10 px-3 text-right font-mono text-sm font-medium bg-[#F9F8F6] border border-[#E5E0D8] tabular-nums focus:border-[#0F172A] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label="Annual interest rate slider"
              min={6.5}
              max={14}
              step={0.05}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <div className="mt-1.5 flex justify-between text-xs text-[#525B6B] tabular-nums">
              <span>6.5%</span>
              <span>10.25%</span>
              <span>14.0%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <label htmlFor="emi-tenure" className="text-sm font-medium text-[#0F172A]">
                Loan Tenure (Years)
              </label>
              <input
                id="emi-tenure"
                type="number"
                min={1}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) =>
                  setTenureYears(Math.min(30, Math.max(1, Math.round(Number(e.target.value) || 1))))
                }
                className="w-28 h-10 px-3 text-right font-mono text-sm font-medium bg-[#F9F8F6] border border-[#E5E0D8] tabular-nums focus:border-[#0F172A] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label="Loan tenure slider"
              min={1}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <div className="mt-1.5 flex justify-between text-xs text-[#525B6B] tabular-nums">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-4 bg-[#F2EFE9] border border-[#E5E0D8] flex items-start gap-3 text-xs text-[#1E293B] leading-relaxed">
            <Info className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5" />
            <span>
              Estimate Disclaimer: Results are illustrative estimates calculated using the standard reducing-balance EMI formula. Actual bank sanction terms, processing fees, floating rate resets, and stamp duty are excluded.
            </span>
          </div>
        </div>

        {/* Right: Results & Principal vs Interest Donut */}
        <div className="lg:col-span-5 bg-[#0F172A] text-white p-6 sm:p-8 space-y-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#C6A97D]">
              Estimated Monthly EMI
            </p>
            <div className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white tabular-nums">
              {formatInrExact(monthlyEmi)}
            </div>
            <p className="mt-1 text-xs text-[#CBD5E1] tabular-nums">
              For {tenureYears} years ({tenureYears * 12} monthly instalments) at {interestRate}% p.a.
            </p>
          </div>

          {/* SVG Principal vs Interest Chart */}
          <div className="flex flex-col sm:flex-row items-center gap-6 py-6 border-y border-[#1E293B]">
            <div className="relative w-44 h-44 shrink-0">
              <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" role="img" aria-label="Principal versus interest chart">
                {/* Interest Ring (Background) */}
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#C6A97D"
                  strokeWidth="22"
                />
                {/* Principal Arc */}
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#F9F8F6"
                  strokeWidth="22"
                  strokeDasharray={`${principalStroke} ${circumference}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[11px] text-[#CBD5E1]">Principal</span>
                <span className="font-mono text-base font-semibold text-white tabular-nums">
                  {principalRatio.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="space-y-3 flex-1 w-full text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[#CBD5E1]">
                  <span className="w-3 h-3 bg-[#F9F8F6] inline-block" />
                  Principal Amount
                </span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatInrPrice(loanAmount, 'buy')}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[#CBD5E1]">
                  <span className="w-3 h-3 bg-[#C6A97D] inline-block" />
                  Total Interest
                </span>
                <span className="font-mono font-semibold text-[#C6A97D] tabular-nums">
                  {formatInrPrice(totalInterest, 'buy')}
                </span>
              </div>
              <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between gap-3">
                <span className="text-[#CBD5E1]">Total Payable</span>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">
                  {formatInrPrice(totalPayable, 'buy')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowSchedule((prev) => !prev)}
              className="px-4 py-2.5 text-xs font-medium text-[#0F172A] bg-[#F9F8F6] hover:bg-[#C6A97D] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              {showSchedule ? 'Hide Yearly Breakdown' : 'View Yearly Amortization'}
            </button>

            <Link
              to="/buy"
              className="text-xs font-medium text-[#C6A97D] hover:text-white underline underline-offset-4"
            >
              Browse Matching Homes
            </Link>
          </div>
        </div>
      </div>

      {/* Yearly Amortization Schedule */}
      {showSchedule && (
        <div className="mt-10 bg-white border border-[#E5E0D8] p-6 overflow-x-auto">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A] mb-4">
            Illustrative Yearly Amortization Schedule
          </h2>
          <table className="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr className="border-b border-[#E5E0D8] text-xs text-[#525B6B]">
                <th className="py-3 pr-4 font-medium">Year</th>
                <th className="py-3 px-4 font-medium">Principal Repaid</th>
                <th className="py-3 px-4 font-medium">Interest Paid</th>
                <th className="py-3 pl-4 font-medium text-right">Closing Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {schedule.map((row) => (
                <tr key={row.year}>
                  <td className="py-2.5 pr-4 font-mono text-xs text-[#0F172A]">Year {row.year}</td>
                  <td className="py-2.5 px-4 text-[#0F172A]">
                    {formatInrExact(row.principalPaid)}
                  </td>
                  <td className="py-2.5 px-4 text-[#8C6D46]">
                    {formatInrExact(row.interestPaid)}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-medium text-[#0F172A]">
                    {formatInrExact(row.closingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
