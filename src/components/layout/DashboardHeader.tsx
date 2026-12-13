import Link from "next/link";
import { signOut } from "@/auth";
export default function DashboardHeader() {
  return (
    <header className="flex items-center justify-between bg-white p-4 text-sm font-bold">
      <Link href="/dashboard">Mi cuenta</Link>
      <Link href="/companies">Empresas</Link>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button>Salir</button>
      </form>
    </header>
  );
}
