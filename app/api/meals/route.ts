import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "userId required as query param" }, { status: 400 });
  }

  const meals = await prisma.meal.findMany({
    where: { userId: Number(userId) },
    include: { entries: true },
    orderBy: { date: "desc" },
  });

  return NextResponse.json(meals);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, name, date, calories, entries } = body ?? {};

    if (!userId || !name) {
      return NextResponse.json({ error: "userId and name required" }, { status: 400 });
    }

    const created = await prisma.meal.create({
      data: {
        userId: Number(userId),
        name,
        date: date ? new Date(date) : undefined,
        calories: calories ?? undefined,
        entries: entries
          ? {
              create: entries.map((en: any) => ({
                name: en.name,
                calories: en.calories ?? undefined,
                quantity: en.quantity ?? undefined,
              })),
            }
          : undefined,
      },
      include: { entries: true },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create meal error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
