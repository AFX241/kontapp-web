import { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function PageHeader({
  title,
  description,
  icon: Icon,
}: PageHeaderProps) {
  return (
    <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">

      <div className="flex flex-col sm:flex-row sm:items-center gap-5">

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={32} />
        </div>

        <div>

          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="mt-1.5 text-slate-600">
            {description}
          </p>

        </div>

      </div>

    </div>
  );
}
