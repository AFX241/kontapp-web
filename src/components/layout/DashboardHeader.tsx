"use client";

import { Bell, Search, User } from "lucide-react";
import CompanySelector from "./CompanySelector";

export default function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">

      <div className="flex items-center gap-4">

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            KontApp
          </h1>

          <p className="text-sm text-slate-500">
            Plataforma Contable
          </p>
        </div>

      </div>

      <div className="flex items-center gap-4">

        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

          <input
            placeholder="Buscar..."
            className="w-72 rounded-xl border py-2 pl-10 pr-4"
          />
        </div>

        <button className="rounded-xl p-2 hover:bg-slate-100">
          <Bell size={20} />
        </button>

        <button className="flex items-center gap-2 rounded-xl border px-4 py-2">
          <User size={18} />
          <span>Mi Cuenta</span>
        </button>

      </div>

    </header>

    
  );
}