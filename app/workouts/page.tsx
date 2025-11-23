"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, Activity, Target, Users } from "lucide-react";

export default function WorkoutsPage() {
  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Workouts</h1>
        <p className="text-muted-foreground">Track and manage your fitness activities</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Link href="/workouts/log" className="block">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Log Workout</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Record your exercises, sets, reps, and duration for today's workout session.
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/workouts/history" className="block">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group h-full">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-chart-2/10 flex items-center justify-center mb-4 group-hover:bg-chart-2/20 transition-colors">
                <Dumbbell className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle className="text-xl">Workout History</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                View, filter, and manage all your past workout sessions.
              </p>
            </CardContent>
          </Card>
        </Link>

        <Card className="opacity-50 cursor-not-allowed">
          <CardHeader>
            <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-chart-3" />
            </div>
            <CardTitle className="text-xl">Workout Library</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Explore exercise guides and pre-made workout routines. (Coming Soon)
            </p>
          </CardContent>
        </Card>

        <Card className="opacity-50 cursor-not-allowed">
          <CardHeader>
            <div className="h-12 w-12 rounded-full bg-chart-4/10 flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-chart-4" />
            </div>
            <CardTitle className="text-xl">Community</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Connect with others and share your fitness journey. (Coming Soon)
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex justify-center">
        <Button size="lg" asChild>
          <Link href="/workouts/log">Start Logging</Link>
        </Button>
      </div>
    </div>
  );
}
