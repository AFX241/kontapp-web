"use client";

import { useEffect, useState } from "react";
import CompanyForm from "@/components/companies/CompanyForm";
import StatCard from "@/components/dashboard/StatCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Company {
  id: string;
  ruc: string;
  razonSocial: string;
  regimen: string;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  async function loadCompanies() {
    const res = await fetch("/api/companies");
    const data = await res.json();

    setCompanies(data);
    setLoading(false);
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  return (
    <div className="space-y-8">

      {/* Tarjetas */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Empresas"
          value={String(companies.length)}
        />

        <StatCard
          title="Ventas"
          value="S/ 0"
        />

        <StatCard
          title="Compras"
          value="S/ 0"
        />

        <StatCard
          title="IGV"
          value="S/ 0"
        />
      </div>

      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Empresas
          </h1>

          <p className="text-slate-500">
            Administra todas tus empresas.
          </p>
        </div>
      </div>

      {/* Formulario */}
     
      {/* Buscador */}
      <div className="flex items-center justify-between">
        <input
          placeholder="Buscar empresa..."
          className="w-80 rounded-xl border p-3"
        />

        <Dialog open={open} onOpenChange={setOpen}>

  <DialogTrigger asChild>
    <button className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition">
      Nueva Empresa
    </button>
  </DialogTrigger>

  <DialogContent className="max-w-2xl">

    <DialogHeader>
      <DialogTitle>
        Registrar Empresa
      </DialogTitle>
    </DialogHeader>

    <CompanyForm
      onSuccess={() => {
        loadCompanies();
        setOpen(false);
      }}
    />

  </DialogContent>

</Dialog>
      </div>

      {/* Tabla */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <table className="w-full">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">RUC</th>
              <th className="p-4 text-left">Razón Social</th>
              <th className="p-4 text-left">Régimen</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center"
                >
                  Cargando...
                </td>
              </tr>
            ) : companies.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center"
                >
                  No hay empresas registradas.
                </td>
              </tr>
            ) : (
              companies.map((company) => (
                <tr
                  key={company.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {company.ruc}
                  </td>

                  <td className="p-4">
                    {company.razonSocial}
                  </td>

                  <td className="p-4">
                    {company.regimen}
                  </td>

                  <td className="p-4 text-center">
                    Editar | Eliminar
                  </td>
                </tr>
              ))
            )}

          </tbody>

        </table>
      </div>

    </div>
  );
}