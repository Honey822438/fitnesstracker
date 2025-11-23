import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { userId, workoutId, performedAt, durationMin, notes } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: "userId required" }, { status: 400 });
    }

    const created = await prisma.workoutLog.create({
      data: {
        userId: Number(userId),
        workoutId: workoutId ? Number(workoutId) : undefined,
        performedAt: performedAt ? new Date(performedAt) : undefined,
        durationMin: durationMin ?? undefined,
        notes,
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("Create workout log error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
