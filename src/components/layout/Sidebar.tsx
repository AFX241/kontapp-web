import Link from "next/link";
export default function Sidebar() {
  return (
    <aside className="hidden w-60 space-y-5 bg-slate-900 p-6 text-white md:block">
      {Object.entries({
        "/dashboard": "Resumen",
        "/companies": "Empresas",
        "/calculadoras": "Calculadoras",
      }).map(([href, name]) => (
        <Link key={href} href={href} className="block hover:underline">
          {name}
        </Link>
      ))}
    </aside>
  );
}
