import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

async function currentOwner() {
  const email = (await auth())?.user?.email;
  return email
    ? prisma.user.findUnique({ where: { email }, select: { id: true } })
    : null;
}

export async function GET() {
  const owner = await currentOwner();
  if (!owner)
    return NextResponse.json({ error: "Inicia sesión" }, { status: 401 });
  const companies = await prisma.company.findMany({
    where: { ownerId: owner.id },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(companies);
}

export async function POST(req: Request) {
  const owner = await currentOwner();
  if (!owner)
    return NextResponse.json({ error: "Inicia sesión" }, { status: 401 });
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
      ownerId: owner.id,
    },
  });

  return NextResponse.json(company);
}
