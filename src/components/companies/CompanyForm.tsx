"use client";

import { useState } from "react";

interface Props {
  onSuccess: () => void;
}

export default function CompanyForm({ onSuccess }: Props) {
  const [form, setForm] = useState({
    ruc: "",
    razonSocial: "",
    nombreComercial: "",
    regimen: "GENERAL",
    direccion: "",
    telefono: "",
    correo: "",
    estado: "",
    condicion: "",
  });

  const [saving, setSaving] = useState(false);
  const [searching, setSearching] = useState(false);

  async function saveCompany() {
    setSaving(true);

    try {
      const res = await fetch("/api/companies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          ownerId: "TEMP_OWNER",
        }),
      });

      if (!res.ok) {
        throw new Error("No se pudo guardar la empresa.");
      }

      onSuccess();

      setForm({
        ruc: "",
        razonSocial: "",
        nombreComercial: "",
        regimen: "GENERAL",
        direccion: "",
        telefono: "",
        correo: "",
        estado: "",
        condicion: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error al guardar la empresa.");
    } finally {
      setSaving(false);
    }
  }

  async function searchRuc() {
    if (form.ruc.length !== 11) {
      alert("Ingrese un RUC válido.");
      return;
    }

    setSearching(true);

    try {
      const res = await fetch(`/api/ruc/${form.ruc}`);

      if (!res.ok) {
        throw new Error("No se encontró el RUC.");
      }

      const data = await res.json();

      setForm((prev) => ({
        ...prev,
        razonSocial: data.razonSocial ?? "",
        nombreComercial: data.nombreComercial ?? "",
        direccion: data.direccion ?? "",
        regimen: data.regimen ?? "GENERAL",
        estado: data.estado ?? "",
        condicion: data.condicion ?? "",
      }));
    } catch (error) {
      console.error(error);
      alert("No fue posible consultar el RUC.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border bg-white p-6">
      <div className="flex gap-2">
        <input
          className="flex-1 rounded border p-3"
          placeholder="RUC"
          value={form.ruc}
          maxLength={11}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              ruc: e.target.value.replace(/\D/g, ""),
            }))
          }
        />

        <button
          type="button"
          onClick={searchRuc}
          disabled={searching}
          className="rounded-lg bg-slate-900 px-5 text-white"
        >
          {searching ? "Buscando..." : "Buscar"}
        </button>
      </div>

      <input
        className="w-full rounded border p-3"
        placeholder="Razón Social"
        value={form.razonSocial}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            razonSocial: e.target.value,
          }))
        }
      />

      <input
        className="w-full rounded border p-3"
        placeholder="Nombre Comercial"
        value={form.nombreComercial}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            nombreComercial: e.target.value,
          }))
        }
      />

      <select
        className="w-full rounded border p-3"
        value={form.regimen}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            regimen: e.target.value,
          }))
        }
      >
        <option value="GENERAL">General</option>
        <option value="MYPE">MYPE</option>
        <option value="ESPECIAL">Especial</option>
      </select>

      <input
        className="w-full rounded border p-3"
        placeholder="Dirección"
        value={form.direccion}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            direccion: e.target.value,
          }))
        }
      />

      {form.estado && (
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg border bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Estado</p>
            <p className="font-semibold text-green-600">
              {form.estado}
            </p>
          </div>

          <div className="rounded-lg border bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Condición</p>
            <p className="font-semibold text-blue-600">
              {form.condicion}
            </p>
          </div>
        </div>
      )}

      <input
        className="w-full rounded border p-3"
        placeholder="Teléfono"
        value={form.telefono}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            telefono: e.target.value,
          }))
        }
      />

      <input
        className="w-full rounded border p-3"
        placeholder="Correo"
        value={form.correo}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            correo: e.target.value,
          }))
        }
      />

      <button
        onClick={saveCompany}
        disabled={saving}
        className="w-full rounded-xl bg-blue-600 p-3 text-white hover:bg-blue-700"
      >
        {saving ? "Guardando..." : "Guardar Empresa"}
      </button>
    </div>
  );
}