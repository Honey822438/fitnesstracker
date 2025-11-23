"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { useProfileStore } from "@/lib/store/profile-store";
import { useWorkoutStore } from "@/lib/store/workout-store";
import { User, Mail, Calendar, Target, Dumbbell, TrendingUp, Edit } from "lucide-react";
import { format, subDays, isAfter } from "date-fns";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { profile } = useProfileStore();
  const { workouts } = useWorkoutStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const weekAgo = subDays(new Date(), 7);
  const workoutsThisWeek = workouts.filter((w) =>
    isAfter(new Date(w.date), weekAgo)
  ).length;

  const totalExercises = workouts.reduce((sum, w) => sum + w.exercises.length, 0);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and view your stats</p>
      </div>

      {/* Profile Header */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold mb-1">{user?.name}</h2>
              <p className="text-muted-foreground flex items-center gap-2 justify-center sm:justify-start">
                <Mail className="h-4 w-4" />
                {user?.email}
              </p>
              {profile.fitnessLevel && (
                <Badge variant="secondary" className="mt-2 capitalize">
                  {profile.fitnessLevel}
                </Badge>
              )}
            </div>
            <Button variant="outline" asChild>
              <Link href="/profile/edit">
                <Edit className="mr-2 h-4 w-4" />
                Edit Profile
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.age && (
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-muted-foreground">Age</span>
                <span className="font-medium">{profile.age} years</span>
              </div>
            )}
            {profile.gender && (
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-muted-foreground">Gender</span>
                <span className="font-medium capitalize">{profile.gender}</span>
              </div>
            )}
            {profile.height && (
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-muted-foreground">Height</span>
                <span className="font-medium">{profile.height} cm</span>
              </div>
            )}
            {profile.weight && (
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-muted-foreground">Weight</span>
                <span className="font-medium">{profile.weight} kg</span>
              </div>
            )}
            {profile.fitnessLevel && (
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Fitness Level</span>
                <Badge variant="outline" className="capitalize">
                  {profile.fitnessLevel}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Activity Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-muted-foreground">Total Workouts</span>
              <span className="font-medium text-lg">{workouts.length}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-muted-foreground">This Week</span>
              <span className="font-medium text-lg">{workoutsThisWeek}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-muted-foreground">Total Exercises</span>
              <span className="font-medium text-lg">{totalExercises}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-muted-foreground">Avg per Workout</span>
              <span className="font-medium text-lg">
                {workouts.length > 0 ? (totalExercises / workouts.length).toFixed(1) : 0}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Goals */}
        {profile.goals && profile.goals.length > 0 && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Your Goals
              </CardTitle>
              <CardDescription>What you're working towards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.goals.map((goal) => (
                  <Badge key={goal} variant="default" className="px-3 py-1.5">
                    {goal}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Workout Preferences */}
        {profile.workoutTypes && profile.workoutTypes.length > 0 && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5" />
                Workout Preferences
              </CardTitle>
              <CardDescription>Your favorite workout types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.workoutTypes.map((type) => (
                  <Badge key={type} variant="secondary" className="px-3 py-1.5">
                    {type}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Dietary Restrictions */}
        {profile.dietaryRestrictions && profile.dietaryRestrictions.length > 0 && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Dietary Restrictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.dietaryRestrictions.map((restriction) => (
                  <Badge key={restriction} variant="outline" className="px-3 py-1.5">
                    {restriction}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
