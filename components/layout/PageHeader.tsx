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
    <div className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl">

      <div className="flex items-center gap-5">

        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
          <Icon size={40} />
        </div>

        <div>

          <h1 className="text-4xl font-bold">
            {title}
          </h1>

          <p className="mt-2 text-blue-100">
            {description}
          </p>

        </div>

      </div>

    </div>
  );
}