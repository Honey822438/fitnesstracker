"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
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
import { useAuthStore } from "@/lib/store/auth-store";
import { useProfileStore } from "@/lib/store/profile-store";
import { toast } from "sonner";
import { Save, X, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const profileSchema = z.object({
  age: z.number().min(13, "Must be at least 13 years old").max(120, "Invalid age").optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  height: z.number().min(100, "Height must be at least 100cm").max(250, "Invalid height").optional(),
  weight: z.number().min(30, "Weight must be at least 30kg").max(300, "Invalid weight").optional(),
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]).optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const goals = [
  "Weight Loss",
  "Muscle Gain",
  "Improve Endurance",
  "Increase Strength",
  "Better Flexibility",
  "General Health",
];

const workoutTypes = [
  "Cardio",
  "Strength Training",
  "Yoga",
  "HIIT",
  "Pilates",
  "Swimming",
  "Cycling",
  "Running",
];

const dietaryOptions = [
  "None",
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Keto",
  "Paleo",
];

export default function EditProfilePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { profile, updateProfile } = useProfileStore();
  const [selectedGoals, setSelectedGoals] = useState<string[]>(profile.goals || []);
  const [selectedWorkouts, setSelectedWorkouts] = useState<string[]>(profile.workoutTypes || []);
  const [selectedDietary, setSelectedDietary] = useState<string[]>(profile.dietaryRestrictions || []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      fitnessLevel: profile.fitnessLevel,
    },
  });

  const onSubmit = (data: ProfileFormValues) => {
    updateProfile({
      ...data,
      goals: selectedGoals,
      workoutTypes: selectedWorkouts,
      dietaryRestrictions: selectedDietary,
    });
    toast.success("Profile updated successfully!");
    router.push("/profile");
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const toggleWorkout = (workout: string) => {
    setSelectedWorkouts(prev =>
      prev.includes(workout) ? prev.filter(w => w !== workout) : [...prev, workout]
    );
  };

  const toggleDietary = (dietary: string) => {
    setSelectedDietary(prev =>
      prev.includes(dietary) ? prev.filter(d => d !== dietary) : [...prev, dietary]
    );
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Edit Profile</h1>
        <p className="text-muted-foreground">Update your personal information and preferences</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="25" 
                          {...field}
                          value={field.value || ''}
                          onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="170" 
                          {...field}
                          value={field.value || ''}
                          onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="70" 
                          {...field}
                          value={field.value || ''}
                          onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select fitness level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Your Goals</CardTitle>
              <CardDescription>What do you want to achieve?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {goals.map((goal) => (
                  <Badge
                    key={goal}
                    variant={selectedGoals.includes(goal) ? "default" : "outline"}
                    className="cursor-pointer px-3 py-1.5 hover:scale-105 transition-transform"
                    onClick={() => toggleGoal(goal)}
                  >
                    {selectedGoals.includes(goal) && (
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                    )}
                    {goal}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Workout Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Workout Preferences</CardTitle>
              <CardDescription>Your favorite workout types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {workoutTypes.map((type) => (
                  <Badge
                    key={type}
                    variant={selectedWorkouts.includes(type) ? "default" : "outline"}
                    className="cursor-pointer px-3 py-1.5 hover:scale-105 transition-transform"
                    onClick={() => toggleWorkout(type)}
                  >
                    {type}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Dietary Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle>Dietary Restrictions</CardTitle>
              <CardDescription>Any dietary preferences or restrictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map((dietary) => (
                  <Badge
                    key={dietary}
                    variant={selectedDietary.includes(dietary) ? "default" : "outline"}
                    className="cursor-pointer px-3 py-1.5 hover:scale-105 transition-transform"
                    onClick={() => toggleDietary(dietary)}
                  >
                    {dietary}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button type="submit" size="lg" className="flex-1">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
            <Button type="button" variant="outline" size="lg" asChild>
              <Link href="/profile">
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Link>
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
