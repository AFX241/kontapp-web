import { Copy, RotateCcw } from "lucide-react";

interface Props {
  onCopy: () => void;
  onClear: () => void;
}

export default function CalculatorActions({
  onCopy,
  onClear,
}: Props) {
  return (
    <div className="mt-8 flex flex-wrap gap-4">

      <button
        onClick={onCopy}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          bg-blue-600
          px-6
          py-3
          font-medium
          text-white
          transition
          hover:bg-blue-700
        "
      >
        <Copy size={18} />
        Copiar resultados
      </button>

      <button
        onClick={onClear}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          border-slate-300
          px-6
          py-3
          transition
          hover:bg-slate-100
        "
      >
        <RotateCcw size={18} />
        Limpiar
      </button>

    </div>
  );
}