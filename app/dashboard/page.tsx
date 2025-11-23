"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/store/auth-store";
import { useProfileStore } from "@/lib/store/profile-store";
import { useWorkoutStore } from "@/lib/store/workout-store";
import { useNutritionStore } from "@/lib/store/nutrition-store";
import { useGoalsStore } from "@/lib/store/goals-store";
import {
  Activity,
  Dumbbell,
  TrendingUp,
  Target,
  Calendar,
  PlusCircle,
  Zap,
  Apple,
  Flame,
} from "lucide-react";
import { format, subDays, isAfter } from "date-fns";

const motivationalQuotes = [
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind you have to convince.",
  "Success is the sum of small efforts repeated day in and day out.",
  "The harder you work, the luckier you get.",
  "Don't stop when you're tired. Stop when you're done.",
];

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { profile } = useProfileStore();
  const { workouts } = useWorkoutStore();
  const { getTodayTotals, calorieGoal } = useNutritionStore();
  const { getActiveGoals } = useGoalsStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else if (!profile.isOnboarded) {
      router.push("/onboarding");
    }
  }, [isAuthenticated, profile.isOnboarded, router]);

  const todayQuote = motivationalQuotes[new Date().getDate() % motivationalQuotes.length];

  // Calculate stats
  const weekAgo = subDays(new Date(), 7);
  const workoutsThisWeek = workouts.filter((w) =>
    isAfter(new Date(w.date), weekAgo)
  ).length;

  const totalExercises = workouts.reduce((sum, w) => sum + w.exercises.length, 0);
  const recentWorkouts = workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const todayNutrition = getTodayTotals();
  const activeGoals = getActiveGoals();
  const caloriePercentage = (todayNutrition.calories / calorieGoal) * 100;

  if (!isAuthenticated || !profile.isOnboarded) {
    return null;
  }

  return (
    <div className="container max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-muted-foreground italic">"{todayQuote}"</p>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Workouts This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{workoutsThisWeek}</div>
          </CardContent>
        </Card>

        <Card className="border-chart-2/20 bg-chart-2/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Dumbbell className="h-4 w-4" />
              Total Workouts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{workouts.length}</div>
          </CardContent>
        </Card>

        <Card className="border-chart-3/20 bg-chart-3/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Total Exercises
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalExercises}</div>
          </CardContent>
        </Card>

        <Card className="border-chart-4/20 bg-chart-4/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Flame className="h-4 w-4" />
              Calories Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{todayNutrition.calories}</div>
            <p className="text-xs text-muted-foreground mt-1">of {calorieGoal}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Activity</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/workouts/history">View All</Link>
                </Button>
              </div>
              <CardDescription>Your latest workout sessions</CardDescription>
            </CardHeader>
            <CardContent>
              {recentWorkouts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">No workouts logged yet</p>
                  <Button asChild>
                    <Link href="/workouts/log">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Log Your First Workout
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentWorkouts.map((workout) => (
                    <div
                      key={workout.id}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Dumbbell className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">
                            {format(new Date(workout.date), "MMM dd, yyyy")}
                          </span>
                          <Badge variant="secondary" className="text-xs">
                            {workout.exercises.length} exercises
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {workout.exercises.map((ex) => ex.name).join(", ")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Profile Info */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" asChild>
                <Link href="/workouts/log">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Log Workout
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/workouts/history">
                  <Calendar className="mr-2 h-4 w-4" />
                  View History
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/nutrition/log">
                  <Apple className="mr-2 h-4 w-4" />
                  Log Meal
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href="/goals">
                  <Target className="mr-2 h-4 w-4" />
                  View Goals
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Nutrition Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Apple className="h-5 w-5" />
                Today's Nutrition
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Calories</span>
                <span className="font-medium">{todayNutrition.calories} / {calorieGoal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Protein</span>
                <span className="font-medium">{todayNutrition.protein}g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Carbs</span>
                <span className="font-medium">{todayNutrition.carbs}g</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fat</span>
                <span className="font-medium">{todayNutrition.fat}g</span>
              </div>
              <Button variant="outline" className="w-full mt-2" asChild>
                <Link href="/nutrition">View Details</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Active Goals */}
          {activeGoals.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Active Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeGoals.slice(0, 3).map((goal) => {
                  const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
                  return (
                    <div key={goal.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium truncate">{goal.title}</span>
                        <span className="text-muted-foreground">{Math.round(progress)}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
                {activeGoals.length > 3 && (
                  <Button variant="outline" className="w-full mt-2" asChild>
                    <Link href="/goals">View All Goals</Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Profile Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.age && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Age</span>
                  <span className="font-medium">{profile.age} years</span>
                </div>
              )}
              {profile.height && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Height</span>
                  <span className="font-medium">{profile.height} cm</span>
                </div>
              )}
              {profile.weight && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Weight</span>
                  <span className="font-medium">{profile.weight} kg</span>
                </div>
              )}
              {profile.fitnessLevel && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fitness Level</span>
                  <Badge variant="outline" className="capitalize">
                    {profile.fitnessLevel}
                  </Badge>
                </div>
              )}
              {profile.goals && profile.goals.length > 0 && (
                <div className="pt-2 border-t">
                  <span className="text-sm text-muted-foreground mb-2 block">Goals</span>
                  <div className="flex flex-wrap gap-2">
                    {profile.goals.slice(0, 3).map((goal) => (
                      <Badge key={goal} variant="secondary" className="text-xs">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
