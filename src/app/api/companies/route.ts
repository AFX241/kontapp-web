import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const companies = await prisma.company.findMany({
    include: {
      owner: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(companies);
}

export async function POST(req: Request) {
  const body = await req.json();

  const company = await prisma.company.create({
    data: {
      ruc: body.ruc,
      razonSocial: body.razonSocial,
      nombreComercial: body.nombreComercial,
      regimen: body.regimen,
      direccion: body.direccion,
      telefono: body.telefono,
      correo: body.correo,
      ownerId: body.ownerId,
    },
  });

  return NextResponse.json(company);
}