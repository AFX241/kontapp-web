import { LucideIcon } from "lucide-react";

interface ResultItem {
  title: string;
  value: string;
  icon: LucideIcon;
  color?: "blue" | "green" | "orange" | "purple" | "red" | "slate";
}

interface Props {
  items?: ResultItem[];
}

const colors = {
  blue: {
    card: "bg-blue-50 border-blue-200",
    icon: "bg-blue-600 text-white",
    text: "text-blue-700",
  },
  green: {
    card: "bg-emerald-50 border-emerald-200",
    icon: "bg-emerald-600 text-white",
    text: "text-emerald-700",
  },
  orange: {
    card: "bg-orange-50 border-orange-200",
    icon: "bg-orange-600 text-white",
    text: "text-orange-700",
  },
  purple: {
    card: "bg-purple-50 border-purple-200",
    icon: "bg-purple-600 text-white",
    text: "text-purple-700",
  },
  red: {
    card: "bg-red-50 border-red-200",
    icon: "bg-red-600 text-white",
    text: "text-red-700",
  },
  slate: {
    card: "bg-slate-50 border-slate-200",
    icon: "bg-slate-600 text-white",
    text: "text-slate-800",
  },
};

export default function CalculatorResults({ items = [] }: Props) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <h3 className="mb-6 text-xl font-bold text-slate-800">
        Resultado del cálculo
      </h3>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const style = colors[item.color ?? "blue"];
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`rounded-3xl border p-6 shadow-sm transition hover:shadow-md ${style.card}`}
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${style.icon}`}
              >
                <Icon size={24} />
              </div>

              <p className="text-sm text-slate-500">
                {item.title}
              </p>

              <h2 className={`mt-3 text-3xl font-bold ${style.text}`}>
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}