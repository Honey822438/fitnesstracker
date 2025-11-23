"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type DayRow = { date: string; workoutsCompleted: number; calories: number };
type Summary = { data: DayRow[]; fallback?: boolean; error?: string };

export default function ProgressChartPage() {
  // use client-safe hook instead of accessing searchParams prop directly
  const searchParams = useSearchParams();
  const userId = searchParams?.get("userId") ?? "1";

  const [data, setData] = useState<DayRow[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const res = await fetch(`/api/progress/summary?userId=${encodeURIComponent(userId)}`);
        const json = await res.json().catch(() => ({ error: "Invalid JSON" }));

        if (!res.ok) {
          setError(json?.error || `Server returned ${res.status}`);
          setData(null);
          return;
        }

        if (!json?.data) {
          setError("No data in response");
          setData(null);
          return;
        }

        setData(json.data as DayRow[]);
        if (json.fallback) {
          console.warn("Progress summary returned fallback data");
        }
      } catch (err) {
        console.error("Failed to load progress summary:", err);
        setError("Failed to load progress data");
        setData(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  if (loading) return <div className="p-6">Loading progress...</div>;
  if (error) return <div className="p-6 text-destructive">{error}</div>;
  if (!data || data.length === 0) return <div className="p-6">No progress data available.</div>;

  // chart dimensions
  const width = 700;
  const height = 240;
  const padding = { top: 20, right: 20, bottom: 40, left: 40 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  // compute max values for scaling
  const maxWorkouts = Math.max(...data.map((d) => d.workoutsCompleted), 1);
  const maxCalories = Math.max(...data.map((d) => d.calories), 100); // fallback

  // totals for donut chart
  const totalWorkouts = data.reduce((s, d) => s + d.workoutsCompleted, 0);
  const totalCalories = data.reduce((s, d) => s + d.calories, 0);

  // donut percentages (normalize calories to same visual scale by dividing)
  const calorieWeight = 1 / 100; // scale calories down for donut visual
  const workoutScore = totalWorkouts;
  const calorieScore = totalCalories * calorieWeight;
  const donutTotal = workoutScore + calorieScore || 1;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Progress Chart</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-card rounded-lg p-4 border">
          <h2 className="text-lg font-medium mb-2">Last 7 days</h2>
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
            <defs>
              <linearGradient id="gWork" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="gCal" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {/* axes */}
            <g transform={`translate(${padding.left},${padding.top})`}>
              {/* y grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const y = innerHeight - innerHeight * t;
                return (
                  <line
                    key={t}
                    x1={0}
                    x2={innerWidth}
                    y1={y}
                    y2={y}
                    stroke="#e6e9ee"
                    strokeWidth={1}
                    opacity={0.7}
                  />
                );
              })}

              {/* bars */}
              {data.map((d, i) => {
                const xStep = innerWidth / data.length;
                const barWidth = Math.max(12, xStep * 0.35);
                const x = i * xStep + xStep / 4;

                const workoutH = (d.workoutsCompleted / maxWorkouts) * innerHeight;
                const calH = (d.calories / maxCalories) * innerHeight;

                return (
                  <g key={d.date}>
                    {/* workouts bar (left) */}
                    <rect
                      x={x}
                      y={innerHeight - workoutH}
                      width={barWidth}
                      height={workoutH}
                      rx={4}
                      fill="url(#gWork)"
                    />
                    {/* calories bar (right) - slightly offset */}
                    <rect
                      x={x + barWidth + 6}
                      y={innerHeight - calH}
                      width={barWidth}
                      height={calH}
                      rx={4}
                      fill="url(#gCal)"
                    />
                    {/* date label */}
                    <text
                      x={x + barWidth / 2}
                      y={innerHeight + 16}
                      fontSize={10}
                      fill="#6b7280"
                    >
                      {d.date.slice(5)}
                    </text>
                  </g>
                );
              })}

              {/* y-axis labels (left) for workouts */}
              <text x={-32} y={-4} fontSize={11} fill="#374151">
                Workouts
              </text>
              <text
                x={-36}
                y={innerHeight + 4}
                fontSize={10}
                fill="#6b7280"
              >
                0
              </text>
            </g>
          </svg>

          <div className="mt-3 text-sm text-muted-foreground">
            Blue bars = workouts per day. Orange bars = calories that day.
          </div>
        </div>

        {/* Donut + summary */}
        <div className="bg-card rounded-lg p-4 border flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-medium mb-2">Summary</h2>

            <div className="flex items-center gap-4">
              {/* donut */}
              <svg width={140} height={140} viewBox="0 0 42 42" className="flex-none">
                <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#f3f4f6" strokeWidth="7" />
                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#60a5fa"
                  strokeWidth="7"
                  strokeDasharray={`${(workoutScore / donutTotal) * 100} ${100 - (workoutScore / donutTotal) * 100}`}
                  strokeDashoffset="25"
                  strokeLinecap="round"
                  transform="rotate(-90 21 21)"
                />
                <circle
                  cx="21"
                  cy="21"
                  r="11.91549430918954"
                  fill="#fff"
                />
              </svg>

              <div>
                <p className="text-sm text-muted-foreground">Totals (7d)</p>
                <p className="text-xl font-semibold">{totalWorkouts} workouts</p>
                <p className="text-sm text-muted-foreground">{totalCalories} calories</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Tip: Log workouts/meals to see this chart update.
          </div>
        </div>
      </div>
    </div>
  );
}
