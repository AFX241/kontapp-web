interface InputFieldProps {
  label: string;
  value: string | number;
  placeholder?: string;
  type?: string;
  onChange: (value: string) => void;
}

export default function InputField({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
}: InputFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}