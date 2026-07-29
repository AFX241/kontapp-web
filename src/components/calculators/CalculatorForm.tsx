import { ReactNode } from "react";

interface Field {
  label: string;
  element: ReactNode;
}

interface Props {
  fields?: Field[];
  children?: ReactNode;
}

export default function CalculatorForm({
  fields,
  children,
}: Props) {

  if (children) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        {children}
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">

      {fields?.map((field) => (

        <div key={field.label}>

          <label className="mb-2 block text-sm font-semibold text-slate-700">

            {field.label}

          </label>

          {field.element}

        </div>

      ))}

    </div>
  );
}