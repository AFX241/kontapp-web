import {
  Calculator,
  Clock3,
  CheckCircle2,
  LayoutGrid,
} from "lucide-react";

const stats = [
  {
    title: "Herramientas",
    subtitle: "Disponibles en total",
    value: "6",
    icon: LayoutGrid,
    color: "bg-blue-100 text-blue-600",
    border: "border-b-4 border-blue-500",
  },
  {
    title: "Calculadoras",
    subtitle: "Herramientas activas",
    value: "2",
    icon: Calculator,
    color: "bg-purple-100 text-purple-600",
    border: "border-b-4 border-purple-500",
  },
  {
    title: "Próximamente",
    subtitle: "Nuevas herramientas",
    value: "4",
    icon: Clock3,
    color: "bg-green-100 text-green-600",
    border: "border-b-4 border-green-500",
  },
  {
    title: "Disponibles",
    subtitle: "Listas para usar",
    value: "2",
    icon: CheckCircle2,
    color: "bg-orange-100 text-orange-600",
    border: "border-b-4 border-orange-500",
  },
];

export default function Stats() {
  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className={`rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.border}`}
        >
          <div
            className={`mb-5 flex h-14 w-14 items-center justify-center rounded-full ${item.color}`}
          >
            <item.icon className="h-7 w-7" />
          </div>

          <div className="flex items-end gap-3">
            <h3 className="text-5xl font-bold text-slate-800">
              {item.value}
            </h3>

            <div className="pb-1">
              <p className="font-semibold text-slate-700">
                {item.title}
              </p>

              <p className="text-sm text-slate-500">
                {item.subtitle}
              </p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}