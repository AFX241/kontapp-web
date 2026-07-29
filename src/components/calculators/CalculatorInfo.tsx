interface Props {
  title: string;
  description: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
}

export default function CalculatorInfo({
  title,
  description,
  leftTitle,
  leftItems,
  rightTitle,
  rightItems,
}: Props) {
  return (
    <section className="mt-14 rounded-3xl border bg-slate-50 p-8">

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="mt-4 text-slate-600">
        {description}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          <h3 className="font-semibold">
            {leftTitle}
          </h3>

          <ul className="mt-4 space-y-3 text-slate-600">

            {leftItems.map((item) => (

              <li key={item}>
                • {item}
              </li>

            ))}

          </ul>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          <h3 className="font-semibold">
            {rightTitle}
          </h3>

          <ul className="mt-4 space-y-3 text-slate-600">

            {rightItems.map((item) => (

              <li key={item}>
                • {item}
              </li>

            ))}

          </ul>

        </div>

      </div>

    </section>
  );
}