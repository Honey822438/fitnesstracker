import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const meal = await prisma.meal.findUnique({ where: { id }, include: { entries: true } });
  if (!meal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(meal);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const body = await request.json();
    const { name, date, calories, entries } = body ?? {};

    await prisma.meal.update({ where: { id }, data: { name, date: date ? new Date(date) : undefined, calories } });

    if (Array.isArray(entries)) {
      await prisma.mealEntry.deleteMany({ where: { mealId: id } });
      await prisma.mealEntry.createMany({
        data: entries.map((en: any) => ({
          mealId: id,
          name: en.name,
          calories: en.calories ?? undefined,
          quantity: en.quantity ?? undefined,
        })),
      });
    }

    const result = await prisma.meal.findUnique({ where: { id }, include: { entries: true } });
    return NextResponse.json(result);
  } catch (err) {
    console.error("Update meal error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    await prisma.mealEntry.deleteMany({ where: { mealId: id } });
    await prisma.meal.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete meal error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
