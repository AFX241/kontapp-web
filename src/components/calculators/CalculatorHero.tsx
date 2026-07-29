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
    <div className="mb-10 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white shadow-xl">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-5">

          <div className="rounded-2xl bg-white/20 p-4 backdrop-blur">
            <Icon size={34} />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              {title}
            </h1>

            <p className="mt-2 text-blue-100">
              {description}
            </p>

          </div>

        </div>

        <div className="rounded-2xl bg-white/20 px-6 py-4 text-center backdrop-blur">

          <p className="text-sm text-blue-100">
            {indicatorLabel}
          </p>

          <h2 className="text-4xl font-bold">
            {indicator}
          </h2>

        </div>

      </div>

    </div>
  );
}