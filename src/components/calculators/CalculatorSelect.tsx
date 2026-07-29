interface Option {
  label: string;
  value: string | number;
}

interface Props {
  value: string | number;
  options: Option[];
  onChange: (value: string) => void;
}

export default function CalculatorSelect({
  value,
  options,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        h-14
        w-full
        rounded-2xl
        border
        border-slate-300
        bg-white
        px-4
        shadow-sm
        transition
        focus:border-blue-500
        focus:ring-2
        focus:ring-blue-200
      "
    >
      {options.map((option) => (

        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>

      ))}
    </select>
  );
}