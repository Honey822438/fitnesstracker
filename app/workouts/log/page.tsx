"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWorkoutStore, type Exercise } from "@/lib/store/workout-store";
import { toast } from "sonner";
import { PlusCircle, Trash2, Calendar } from "lucide-react";

const exerciseSchema = z.object({
  name: z.string().min(1, "Exercise name is required"),
  sets: z.number().min(1, "Must be at least 1 set"),
  reps: z.number().min(1, "Must be at least 1 rep"),
  duration: z.number().optional(),
  notes: z.string().optional(),
});

type ExerciseFormValues = z.infer<typeof exerciseSchema>;

const commonExercises = [
  "Bench Press",
  "Squat",
  "Deadlift",
  "Pull-ups",
  "Push-ups",
  "Dumbbell Curl",
  "Shoulder Press",
  "Lunges",
  "Plank",
  "Running",
  "Cycling",
  "Rowing",
];

export default function LogWorkoutPage() {
  const router = useRouter();
  const { addWorkout } = useWorkoutStore();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [workoutDate, setWorkoutDate] = useState(format(new Date(), "yyyy-MM-dd"));

  const form = useForm<ExerciseFormValues>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: {
      name: "",
      sets: 0,
      reps: 0,
      duration: undefined,
      notes: "",
    },
  });

  const onAddExercise = (data: ExerciseFormValues) => {
    const newExercise: Exercise = {
      id: Date.now().toString(),
      ...data,
    };
    setExercises([...exercises, newExercise]);
    form.reset();
    toast.success("Exercise added!");
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const handleSaveWorkout = () => {
    if (exercises.length === 0) {
      toast.error("Add at least one exercise");
      return;
    }

    addWorkout({
      date: workoutDate,
      exercises,
    });

    toast.success("Workout saved successfully!");
    router.push("/workouts/history");
  };

  const selectExercise = (name: string) => {
    form.setValue("name", name);
  };

  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Log Workout</h1>
        <p className="text-muted-foreground">Track your exercises for today's session</p>
      </div>

      <div className="grid gap-6">
        {/* Workout Date */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Workout Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="date"
              value={workoutDate}
              onChange={(e) => setWorkoutDate(e.target.value)}
              className="max-w-xs"
            />
          </CardContent>
        </Card>

        {/* Add Exercise Form */}
        <Card>
          <CardHeader>
            <CardTitle>Add Exercise</CardTitle>
            <CardDescription>Fill in the details below to add an exercise</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onAddExercise)} className="space-y-4">
                {/* Quick Select */}
                <div>
                  <FormLabel>Quick Select</FormLabel>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {commonExercises.map((exercise) => (
                      <Badge
                        key={exercise}
                        variant="outline"
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => selectExercise(exercise)}
                      >
                        {exercise}
                      </Badge>
                    ))}
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Exercise Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Bench Press" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="sets"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sets</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="3" 
                            {...field}
                            value={field.value || ''}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="reps"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reps</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="10" 
                            {...field}
                            value={field.value || ''}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duration (min)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Optional" 
                            {...field}
                            value={field.value || ''}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormDescription className="text-xs">Optional</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notes (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Any additional notes..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full sm:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Exercise
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Exercises List */}
        {exercises.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Today's Exercises ({exercises.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{index + 1}.</span>
                        <h4 className="font-semibold">{exercise.name}</h4>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{exercise.sets} sets</span>
                        <span>×</span>
                        <span>{exercise.reps} reps</span>
                        {exercise.duration && (
                          <>
                            <span>•</span>
                            <span>{exercise.duration} min</span>
                          </>
                        )}
                      </div>
                      {exercise.notes && (
                        <p className="text-sm text-muted-foreground mt-1">{exercise.notes}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeExercise(exercise.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <Button onClick={handleSaveWorkout} className="flex-1">
                  Save Workout
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {exercises.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <PlusCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                No exercises added yet. Add your first exercise above.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
