"use client";

import { useState } from "react";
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
import { useProfileStore } from "@/lib/store/profile-store";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

const step1Schema = z.object({
  age: z.number().min(13, "Must be at least 13 years old").max(120, "Invalid age"),
  gender: z.enum(["male", "female", "other"]),
  height: z.number().min(100, "Height must be at least 100cm").max(250, "Invalid height"),
  weight: z.number().min(30, "Weight must be at least 30kg").max(300, "Invalid weight"),
});

const step2Schema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]),
});

const step3Schema = z.object({
  goals: z.array(z.string()).min(1, "Select at least one goal"),
});

const step4Schema = z.object({
  workoutTypes: z.array(z.string()),
  dietaryRestrictions: z.array(z.string()),
});

type Step1Values = z.infer<typeof step1Schema>;
type Step2Values = z.infer<typeof step2Schema>;
type Step3Values = z.infer<typeof step3Schema>;
type Step4Values = z.infer<typeof step4Schema>;

export default function OnboardingPage() {
  const router = useRouter();
  const { updateProfile, completeOnboarding } = useProfileStore();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const handleComplete = () => {
    completeOnboarding();
    toast.success("Profile setup complete!");
    router.push("/dashboard");
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-muted/30">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <Step1
            onNext={(data) => {
              updateProfile(data);
              setCurrentStep(2);
            }}
          />
        )}
        {currentStep === 2 && (
          <Step2
            onNext={(data) => {
              updateProfile(data);
              setCurrentStep(3);
            }}
            onBack={() => setCurrentStep(1)}
          />
        )}
        {currentStep === 3 && (
          <Step3
            onNext={(data) => {
              updateProfile(data);
              setCurrentStep(4);
            }}
            onBack={() => setCurrentStep(2)}
          />
        )}
        {currentStep === 4 && (
          <Step4
            onComplete={(data) => {
              updateProfile(data);
              handleComplete();
            }}
            onBack={() => setCurrentStep(3)}
          />
        )}
      </div>
    </div>
  );
}

function Step1({ onNext }: { onNext: (data: Step1Values) => void }) {
  const form = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      age: 0,
      height: 0,
      weight: 0,
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Tell us a bit about yourself</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onNext)} className="space-y-4">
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
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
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
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit">
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function Step2({ onNext, onBack }: { onNext: (data: Step2Values) => void; onBack: () => void }) {
  const form = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fitness Level</CardTitle>
        <CardDescription>How would you describe your current fitness level?</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onNext)} className="space-y-6">
            <FormField
              control={form.control}
              name="fitnessLevel"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormControl>
                    <div className="grid gap-3">
                      {[
                        { value: "beginner", label: "Beginner", desc: "Just starting out" },
                        { value: "intermediate", label: "Intermediate", desc: "Regular exercise routine" },
                        { value: "advanced", label: "Advanced", desc: "Experienced athlete" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => field.onChange(option.value)}
                          className={`text-left p-4 rounded-lg border-2 transition-all ${
                            field.value === option.value
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-muted-foreground">{option.desc}</div>
                        </button>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button type="submit">
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function Step3({ onNext, onBack }: { onNext: (data: Step3Values) => void; onBack: () => void }) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  
  const goals = [
    "Weight Loss",
    "Muscle Gain",
    "Improve Endurance",
    "Increase Strength",
    "Better Flexibility",
    "General Health",
  ];

  const form = useForm<Step3Values>({
    resolver: zodResolver(step3Schema),
    defaultValues: { goals: [] },
  });

  const toggleGoal = (goal: string) => {
    const updated = selectedGoals.includes(goal)
      ? selectedGoals.filter((g) => g !== goal)
      : [...selectedGoals, goal];
    setSelectedGoals(updated);
    form.setValue("goals", updated);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Goals</CardTitle>
        <CardDescription>What do you want to achieve? (Select at least one)</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onNext)} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-3">
              {goals.map((goal) => (
                <Badge
                  key={goal}
                  variant={selectedGoals.includes(goal) ? "default" : "outline"}
                  className="cursor-pointer p-3 justify-center text-sm hover:scale-105 transition-transform"
                  onClick={() => toggleGoal(goal)}
                >
                  {selectedGoals.includes(goal) && (
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                  )}
                  {goal}
                </Badge>
              ))}
            </div>
            {form.formState.errors.goals && (
              <p className="text-sm text-destructive">{form.formState.errors.goals.message}</p>
            )}
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button type="submit">
                Next
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function Step4({ onComplete, onBack }: { onComplete: (data: Step4Values) => void; onBack: () => void }) {
  const [selectedWorkouts, setSelectedWorkouts] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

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

  const form = useForm<Step4Values>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      workoutTypes: [],
      dietaryRestrictions: [],
    },
  });

  const toggleWorkout = (workout: string) => {
    const updated = selectedWorkouts.includes(workout)
      ? selectedWorkouts.filter((w) => w !== workout)
      : [...selectedWorkouts, workout];
    setSelectedWorkouts(updated);
    form.setValue("workoutTypes", updated);
  };

  const toggleDietary = (dietary: string) => {
    const updated = selectedDietary.includes(dietary)
      ? selectedDietary.filter((d) => d !== dietary)
      : [...selectedDietary, dietary];
    setSelectedDietary(updated);
    form.setValue("dietaryRestrictions", updated);
  };

  const handleSubmit = () => {
    onComplete({
      workoutTypes: selectedWorkouts,
      dietaryRestrictions: selectedDietary,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferences</CardTitle>
        <CardDescription>Customize your experience (Optional)</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div>
              <h3 className="text-sm font-medium mb-3">Preferred Workout Types</h3>
              <div className="flex flex-wrap gap-2">
                {workoutTypes.map((workout) => (
                  <Badge
                    key={workout}
                    variant={selectedWorkouts.includes(workout) ? "default" : "outline"}
                    className="cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => toggleWorkout(workout)}
                  >
                    {workout}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-3">Dietary Restrictions</h3>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map((dietary) => (
                  <Badge
                    key={dietary}
                    variant={selectedDietary.includes(dietary) ? "default" : "outline"}
                    className="cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => toggleDietary(dietary)}
                  >
                    {dietary}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button type="submit">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Complete Setup
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
