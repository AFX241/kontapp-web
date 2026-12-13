import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ ruc: string }> }
) {
  const { ruc } = await params;

  // Validación básica
  if (ruc.length !== 11) {
    return NextResponse.json(
      { error: "RUC inválido" },
      { status: 400 }
    );
  }

  // Datos simulados (los cambiaremos por una API real)
  return NextResponse.json({
    ruc,
    razonSocial: "MAMA NATTY S.R.L.",
    nombreComercial: "MAMA NATTY",
    direccion: "LIMA - PERÚ",
    estado: "ACTIVO",
    condicion: "HABIDO",
    regimen: "GENERAL",
  });
}