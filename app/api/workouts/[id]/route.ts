import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const workout = await prisma.workout.findUnique({
    where: { id },
    include: { exercises: true },
  });
  if (!workout) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(workout);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const body = await request.json();
    const { title, description, exercises } = body ?? {};

    // update basic fields
    const updated = await prisma.workout.update({
      where: { id },
      data: { title, description },
    });

    // replace exercises if provided: simple approach - delete existing and create new
    if (Array.isArray(exercises)) {
      await prisma.exercise.deleteMany({ where: { workoutId: id } });
      await prisma.exercise.createMany({
        data: exercises.map((ex: any, idx: number) => ({
          workoutId: id,
          name: ex.name,
          sets: ex.sets ?? null,
          reps: ex.reps ?? null,
          restSec: ex.restSec ?? null,
          order: ex.order ?? idx,
        })),
      });
    }

    const result = await prisma.workout.findUnique({ where: { id }, include: { exercises: true } });
    return NextResponse.json(result);
  } catch (err) {
    console.error("Update workout error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    await prisma.exercise.deleteMany({ where: { workoutId: id } });
    await prisma.workout.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete workout error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
