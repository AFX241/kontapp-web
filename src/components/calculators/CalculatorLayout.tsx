import { LucideIcon } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

interface CalculatorLayoutProps {
  title: string;
  description: string;
  indicator: string;
  indicatorLabel: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export default function CalculatorLayout({
  title,
  description,
  indicator,
  indicatorLabel,
  icon,
  children,
}: CalculatorLayoutProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        icon={icon}
      />

      <section className="mx-auto max-w-5xl px-6 pb-16">

        <div className="mb-10 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white shadow-xl">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>

              <h2 className="text-3xl font-bold">
                {title}
              </h2>

              <p className="mt-3 text-blue-100">
                {description}
              </p>

            </div>

            <div className="rounded-2xl bg-white/20 px-6 py-4 backdrop-blur">

              <p className="text-sm text-blue-100">
                {indicatorLabel}
              </p>

              <h3 className="text-4xl font-bold">
                {indicator}
              </h3>

            </div>

          </div>

        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

          {children}

        </div>

      </section>

    </>
  );
}