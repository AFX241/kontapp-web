import { Info } from "lucide-react";

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
}

export default function InfoBox({
  title,
  children,
}: InfoBoxProps) {
  return (
    <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <div className="mb-3 flex items-center gap-2">
        <Info className="text-blue-600" size={22} />
        <h3 className="font-bold text-blue-900">
          {title}
        </h3>
      </div>

      <div className="text-sm leading-7 text-slate-700">
        {children}
      </div>
    </div>
  );
}