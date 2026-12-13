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

  const [query, setQuery] = useState("");
  const filtered = companies.filter((c) =>
    (c.ruc + " " + c.razonSocial)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const [revision, setRevision] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/companies", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const rows = await response.json();
        if (!controller.signal.aborted) {
          setCompanies(rows);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void refresh();
    return () => controller.abort();
  }, [revision]);

  return (
    <div className="space-y-8">
      {failed && (
        <button onClick={() => setRevision((n) => n + 1)}>
          Error al cargar empresas. Reintentar
        </button>
      )}

      {/* Tarjetas */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Empresas" value={String(companies.length)} />

        <StatCard title="Ventas" value="Sin datos" />

        <StatCard title="Compras" value="Sin datos" />

        <StatCard title="IGV" value="Sin datos" />
      </div>

      {/* Encabezado */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Empresas</h1>

          <p className="text-slate-500">Administra todas tus empresas.</p>
        </div>
      </div>

      {/* Formulario */}

      {/* Buscador */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar empresa..."
          className="w-full sm:w-80 rounded-xl border p-3"
        />

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition">
            Nueva Empresa
          </DialogTrigger>

          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Empresa</DialogTitle>
            </DialogHeader>

            <CompanyForm
              onSuccess={() => {
                setRevision((n) => n + 1);
                setOpen(false);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">RUC</th>
              <th className="p-4 text-left">Razón Social</th>
              <th className="p-4 text-left">Régimen</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="p-6 text-center">
                  Cargando...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-6 text-center">
                  No se encontraron empresas.
                </td>
              </tr>
            ) : (
              filtered.map((company) => (
                <tr key={company.id} className="border-t">
                  <td className="p-4">{company.ruc}</td>

                  <td className="p-4">{company.razonSocial}</td>

                  <td className="p-4">{company.regimen}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
