import { NextResponse } from "next/server";

function utcMidnight(date = new Date()) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function buildEmptyWeek() {
  // build last 7 days (UTC) with zeros
  return Array.from({ length: 7 }).map((_, i) => {
    const d = utcMidnight(new Date());
    d.setUTCDate(d.getUTCDate() - (6 - i)); // oldest -> newest
    return {
      date: d.toISOString().slice(0, 10),
      workoutsCompleted: 0,
      calories: 0,
    };
  });
}

export async function GET(request: Request) {
  // Attempt to dynamically import Prisma to avoid top-level crash when @prisma/client
  // is not installed/generated. If import or DB calls fail, return JSON fallback.
  let prisma: any;
  try {
    const mod = await import("@/lib/prisma");
    prisma = mod.default;
  } catch (err) {
    console.error("Prisma import failed in progress summary route:", err);
    return NextResponse.json({ data: buildEmptyWeek(), fallback: true, error: "prisma import failed" });
  }

  try {
    const url = new URL(request.url);
    const userIdParam = url.searchParams.get("userId");
    const userId = userIdParam ? Number(userIdParam) : undefined;

    if (!userId) {
      return NextResponse.json({ error: "userId query param required (e.g. ?userId=1)" }, { status: 400 });
    }

    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = utcMidnight(new Date());
      d.setUTCDate(d.getUTCDate() - (6 - i));
      return d;
    });

    const results: { date: string; workoutsCompleted: number; calories: number }[] = [];

    for (let d of days) {
      const start = new Date(d);
      const end = new Date(d);
      end.setUTCDate(end.getUTCDate() + 1);

      // wrap each DB call in try to avoid throwing entire route
      let workoutsCompleted = 0;
      let calories = 0;

      try {
        workoutsCompleted = await prisma.workoutLog.count({
          where: {
            userId,
            performedAt: {
              gte: start,
              lt: end,
            },
          },
        });
      } catch (err) {
        console.error("Prisma workoutLog count error:", err);
        workoutsCompleted = 0;
      }

      try {
        const mealAgg = await prisma.meal.aggregate({
          _sum: { calories: true },
          where: {
            userId,
            date: {
              gte: start,
              lt: end,
            },
          },
        });
        calories = mealAgg._sum.calories ?? 0;
      } catch (err) {
        console.error("Prisma meal aggregate error:", err);
        calories = 0;
      }

      results.push({
        date: start.toISOString().slice(0, 10),
        workoutsCompleted,
        calories,
      });
    }

    return NextResponse.json({ data: results });
  } catch (err) {
    console.error("Progress summary fatal error:", err);
    // return a fallback (non-500) so frontend can still show something
    return NextResponse.json({ data: buildEmptyWeek(), fallback: true, error: "server error" });
  }
}
