interface Props {
  value: string;
  placeholder?: string;
  prefix?: string;
  onChange: (value: string) => void;
}

export default function CalculatorInput({
  value,
  placeholder,
  prefix = "",
  onChange,
}: Props) {
  return (
    <div className="relative">

      {prefix && (

        <span
          className="
            absolute
            left-5
            top-1/2
            -translate-y-1/2
            text-lg
            font-semibold
            text-slate-500
          "
        >
          {prefix}
        </span>

      )}

      <input
        type="number"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          h-16
          w-full
          rounded-2xl
          border
          border-slate-300
          bg-white
          px-5
          text-2xl
          font-semibold
          shadow-sm
          transition
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-200
        "
        style={{
          paddingLeft: prefix ? "60px" : "20px",
        }}
      />

    </div>
  );
}