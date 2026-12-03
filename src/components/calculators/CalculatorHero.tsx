import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  description: string;
  indicator: string;
  indicatorLabel: string;
  icon: LucideIcon;
}

export default function CalculatorHero({
  title,
  description,
  indicator,
  indicatorLabel,
  icon: Icon,
}: Props) {
  return (
    <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-5">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon size={32} />
          </div>

          <div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>

            <p className="mt-1.5 text-slate-600">
              {description}
            </p>

          </div>

        </div>

        <div className="rounded-xl bg-emerald-50 px-6 py-4 text-center ring-1 ring-emerald-100">

          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {indicatorLabel}
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            {indicator}
          </h2>

        </div>

      </div>

    </div>
  );
}
