"use client";

import { useEffect, useState } from "react";

interface Company {
  id: string;
  razonSocial: string;
}

export default function CompanySelector() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/companies");
      const data = await res.json();

      setCompanies(data);

      if (data.length > 0) {
        setSelected(data[0].id);
      }
    }

    load();
  }, []);

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">

      <label className="mb-2 block text-sm font-medium text-slate-500">
        Empresa activa
      </label>

      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full rounded-lg border p-3"
      >
        {companies.map((company) => (
          <option
            key={company.id}
            value={company.id}
          >
            {company.razonSocial}
          </option>
        ))}
      </select>

    </div>
  );
}