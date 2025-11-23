"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useWorkoutStore } from "@/lib/store/workout-store";
import { Calendar, Dumbbell, TrendingUp, Trash2, ChevronDown, ChevronUp, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function WorkoutHistoryPage() {
  const { workouts, deleteWorkout } = useWorkoutStore();
  const [sortBy, setSortBy] = useState<"date" | "exercises">("date");
  const [expandedWorkouts, setExpandedWorkouts] = useState<Set<string>>(new Set());

  const sortedWorkouts = useMemo(() => {
    const sorted = [...workouts];
    if (sortBy === "date") {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      sorted.sort((a, b) => b.exercises.length - a.exercises.length);
    }
    return sorted;
  }, [workouts, sortBy]);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedWorkouts);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedWorkouts(newExpanded);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this workout?")) {
      deleteWorkout(id);
    }
  };

  const totalWorkouts = workouts.length;
  const totalExercises = workouts.reduce((sum, w) => sum + w.exercises.length, 0);

  return (
    <div className="container max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Workout History</h1>
        <p className="text-muted-foreground">View and manage your past workouts</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Workouts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{totalWorkouts}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Exercises
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-chart-2" />
              <span className="text-2xl font-bold">{totalExercises}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg per Workout
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-chart-3" />
              <span className="text-2xl font-bold">
                {totalWorkouts > 0 ? (totalExercises / totalWorkouts).toFixed(1) : 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Select value={sortBy} onValueChange={(value: "date" | "exercises") => setSortBy(value)}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Sort by Date</SelectItem>
              <SelectItem value="exercises">Sort by # Exercises</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button asChild>
          <Link href="/workouts/log">
            <PlusCircle className="mr-2 h-4 w-4" />
            Log New Workout
          </Link>
        </Button>
      </div>

      {/* Workout List */}
      {sortedWorkouts.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Dumbbell className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No workouts yet</h3>
            <p className="text-muted-foreground text-center mb-6">
              Start logging your workouts to track your progress
            </p>
            <Button asChild>
              <Link href="/workouts/log">
                <PlusCircle className="mr-2 h-4 w-4" />
                Log Your First Workout
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedWorkouts.map((workout) => {
            const isExpanded = expandedWorkouts.has(workout.id);
            const workoutDate = new Date(workout.date);

            return (
              <Card key={workout.id} className="overflow-hidden">
                <div
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => toggleExpand(workout.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <Badge variant="outline">
                        {format(workoutDate, "MMM dd, yyyy")}
                      </Badge>
                      <Badge variant="secondary">
                        {workout.exercises.length} exercise{workout.exercises.length !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {workout.exercises.map((ex) => ex.name).join(", ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(workout.id);
                      }}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-border">
                    <div className="p-4 bg-muted/30">
                      <h4 className="font-semibold mb-3">Exercises</h4>
                      <div className="space-y-3">
                        {workout.exercises.map((exercise, index) => (
                          <div
                            key={exercise.id}
                            className="flex items-start gap-3 p-3 rounded-lg bg-background border border-border"
                          >
                            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium mb-1">{exercise.name}</h5>
                              <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <strong>{exercise.sets}</strong> sets
                                </span>
                                <span>×</span>
                                <span className="flex items-center gap-1">
                                  <strong>{exercise.reps}</strong> reps
                                </span>
                                {exercise.duration && (
                                  <>
                                    <span>•</span>
                                    <span>{exercise.duration} min</span>
                                  </>
                                )}
                              </div>
                              {exercise.notes && (
                                <p className="text-sm text-muted-foreground mt-2 italic">
                                  "{exercise.notes}"
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
