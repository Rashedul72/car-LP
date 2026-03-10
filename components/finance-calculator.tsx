"use client";

import { useMemo, useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function monthlyPayment(price: number, downPayment: number, months: number, apr: number) {
  const principal = Math.max(price - downPayment, 0);
  const monthlyRate = apr / 12 / 100;

  if (principal === 0) {
    return 0;
  }

  if (monthlyRate === 0) {
    return principal / months;
  }

  return (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months);
}

export function FinanceCalculator() {
  const [downPayment, setDownPayment] = useState(6000);
  const [loanMonths, setLoanMonths] = useState(60);
  const [apr, setApr] = useState(5.9);
  const sampleVehiclePrice = 38990;

  const payment = useMemo(
    () => monthlyPayment(sampleVehiclePrice, downPayment, loanMonths, apr),
    [downPayment, loanMonths, apr]
  );

  return (
    <Card id="tools">
      <CardHeader>
        <CardTitle>Finance Calculator</CardTitle>
        <CardDescription>Estimate your monthly payment instantly.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="downPayment">
            Down Payment: ${downPayment.toLocaleString()}
          </label>
          <input
            id="downPayment"
            type="range"
            min={0}
            max={20000}
            step={500}
            value={downPayment}
            onChange={(event) => setDownPayment(Number(event.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="loanMonths">
            Loan Term: {loanMonths} months
          </label>
          <input
            id="loanMonths"
            type="range"
            min={24}
            max={84}
            step={12}
            value={loanMonths}
            onChange={(event) => setLoanMonths(Number(event.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="apr">
            APR: {apr.toFixed(1)}%
          </label>
          <input
            id="apr"
            type="range"
            min={1}
            max={15}
            step={0.1}
            value={apr}
            onChange={(event) => setApr(Number(event.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-slate-600">Estimated monthly payment</p>
          <p className="text-3xl font-extrabold text-blue-700">${payment.toFixed(0)}/mo</p>
          <p className="text-xs text-slate-500">
            Based on ${sampleVehiclePrice.toLocaleString()} vehicle price.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}