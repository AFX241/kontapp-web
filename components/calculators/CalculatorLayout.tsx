import { ReactNode } from "react";

interface CalculatorLayoutProps {
  children: ReactNode;
}

export default function CalculatorLayout({
  children,
}: CalculatorLayoutProps) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg">
      {children}
    </div>
  );
}