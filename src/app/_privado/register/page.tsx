"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  async function register() {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/login");
      return;
    }

    const data = await res.json();
    alert(data.error);
  }

  return (
    <div className="mx-auto mt-20 max-w-md space-y-4">
      <h1 className="text-3xl font-bold">Crear cuenta</h1>

      <input
        className="w-full rounded border p-3"
        placeholder="Nombre"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        className="w-full rounded border p-3"
        placeholder="Correo"
        type="email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        className="w-full rounded border p-3"
        placeholder="Contraseña"
        type="password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button
        onClick={register}
        className="w-full rounded bg-blue-600 p-3 text-white"
      >
        Crear cuenta
      </button>
    </div>
  );
}