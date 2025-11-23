import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ error: "userId required as query param" }, { status: 400 });
  }

  const workouts = await prisma.workout.findMany({
    where: { userId: Number(userId) },
    include: { exercises: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(workouts);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, title, description, exercises } = body ?? {};

    if (!userId || !title) {
      return NextResponse.json({ error: "userId and title required" }, { status: 400 });
    }

    const created = await prisma.workout.create({
      data: {
        userId: Number(userId),
        title,
        description,
        exercises: exercises
          ? {
              create: exercises.map((ex: any, idx: number) => ({
                name: ex.name,
                sets: ex.sets ?? null,
                reps: ex.reps ?? null,
                restSec: ex.restSec ?? null,
                order: ex.order ?? idx,
              })),
            }
          : undefined,
      },
      include: { exercises: true },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create workout error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
