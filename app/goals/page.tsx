"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGoalsStore, type GoalType } from "@/lib/store/goals-store";
import { toast } from "sonner";
import {
  Target,
  PlusCircle,
  Trash2,
  Edit,
  Trophy,
  TrendingUp,
  Scale,
  Dumbbell,
  Flame,
  Sparkles,
} from "lucide-react";
import { format } from "date-fns";

const goalSchema = z.object({
  type: z.enum(["weight", "workout_frequency", "calorie_target", "custom"]),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  targetValue: z.number().min(0, "Target value must be positive"),
  currentValue: z.number().min(0, "Current value must be positive"),
  unit: z.string().min(1, "Unit is required"),
  targetDate: z.string().min(1, "Target date is required"),
});

type GoalFormValues = z.infer<typeof goalSchema>;

const goalTypeInfo = {
  weight: { icon: Scale, color: "text-chart-1", label: "Weight Goal" },
  workout_frequency: { icon: Dumbbell, color: "text-chart-2", label: "Workout Frequency" },
  calorie_target: { icon: Flame, color: "text-chart-3", label: "Calorie Target" },
  custom: { icon: Target, color: "text-chart-4", label: "Custom Goal" },
};

export default function GoalsPage() {
  const { goals, deleteGoal, updateProgress, completeGoal, getActiveGoals, getCompletedGoals } = useGoalsStore();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<string | null>(null);

  const activeGoals = getActiveGoals();
  const completedGoals = getCompletedGoals();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      deleteGoal(id);
      toast.success("Goal deleted");
    }
  };

  return (
    <div className="container max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Goals</h1>
        <p className="text-muted-foreground">Set and track your fitness goals</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{activeGoals.length}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-chart-2" />
              <span className="text-2xl font-bold">{completedGoals.length}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-chart-3" />
              <span className="text-2xl font-bold">
                {goals.length > 0
                  ? Math.round((completedGoals.length / goals.length) * 100)
                  : 0}
                %
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Goal Button */}
      <div className="mb-6">
        <AddGoalDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
      </div>

      {/* Goals List */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Goals ({activeGoals.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedGoals.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeGoals.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Target className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No active goals</h3>
                <p className="text-muted-foreground text-center mb-6">
                  Set your first goal to start tracking your progress
                </p>
                <Button onClick={() => setIsAddDialogOpen(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Your First Goal
                </Button>
              </CardContent>
            </Card>
          ) : (
            activeGoals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onDelete={handleDelete}
                onUpdateProgress={updateProgress}
                onEdit={setEditingGoal}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedGoals.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Trophy className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No completed goals yet</h3>
                <p className="text-muted-foreground text-center">
                  Keep working on your active goals to see them here
                </p>
              </CardContent>
            </Card>
          ) : (
            completedGoals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onDelete={handleDelete}
                onUpdateProgress={updateProgress}
                onEdit={setEditingGoal}
                isCompleted
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function GoalCard({
  goal,
  onDelete,
  onUpdateProgress,
  onEdit,
  isCompleted = false,
}: {
  goal: any;
  onDelete: (id: string) => void;
  onUpdateProgress: (id: string, value: number) => void;
  onEdit: (id: string) => void;
  isCompleted?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newValue, setNewValue] = useState(goal.currentValue.toString());

  const info = goalTypeInfo[goal.type as GoalType];
  const Icon = info.icon;
  const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);

  const handleUpdateProgress = () => {
    const value = parseFloat(newValue);
    if (!isNaN(value) && value >= 0) {
      onUpdateProgress(goal.id, value);
      setIsEditing(false);
      toast.success("Progress updated!");
    }
  };

  return (
    <Card className={isCompleted ? "bg-muted/30" : ""}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={`h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 ${isCompleted ? "opacity-60" : ""}`}>
            <Icon className={`h-6 w-6 ${info.color}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="font-semibold text-lg mb-1">{goal.title}</h3>
                {goal.description && (
                  <p className="text-sm text-muted-foreground">{goal.description}</p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="capitalize">
                    {info.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Due: {format(new Date(goal.targetDate), "MMM dd, yyyy")}
                  </span>
                </div>
              </div>
              
              {!isCompleted && (
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(goal.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">
                    Progress: {goal.currentValue} / {goal.targetValue} {goal.unit}
                  </span>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {!isCompleted && (
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Input
                        type="number"
                        value={newValue}
                        onChange={(e) => setNewValue(e.target.value)}
                        className="max-w-32"
                        placeholder="New value"
                      />
                      <Button size="sm" onClick={handleUpdateProgress}>
                        Save
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Update Progress
                    </Button>
                  )}
                </div>
              )}

              {isCompleted && goal.completedAt && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="h-4 w-4 text-chart-2" />
                  <span>Completed on {format(new Date(goal.completedAt), "MMM dd, yyyy")}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AddGoalDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { addGoal } = useGoalsStore();

  const form = useForm<GoalFormValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      currentValue: 0,
      targetValue: 0,
      unit: "",
      title: "",
      description: "",
      targetDate: "",
    },
  });

  const selectedType = form.watch("type");

  const onSubmit = (data: GoalFormValues) => {
    addGoal(data);
    toast.success("Goal created successfully!");
    form.reset();
    onOpenChange(false);
  };

  const setPresetGoal = (type: GoalType) => {
    form.setValue("type", type);
    
    switch (type) {
      case "weight":
        form.setValue("title", "Weight Goal");
        form.setValue("unit", "kg");
        break;
      case "workout_frequency":
        form.setValue("title", "Workout Frequency");
        form.setValue("unit", "workouts/week");
        break;
      case "calorie_target":
        form.setValue("title", "Daily Calorie Target");
        form.setValue("unit", "calories");
        break;
      case "custom":
        form.setValue("title", "");
        form.setValue("unit", "");
        break;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Goal
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Goal</DialogTitle>
          <DialogDescription>Set a new fitness goal to track your progress</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <FormLabel>Goal Type</FormLabel>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {(Object.keys(goalTypeInfo) as GoalType[]).map((type) => {
                  const info = goalTypeInfo[type];
                  const Icon = info.icon;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPresetGoal(type)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedType === type
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${info.color} mb-1`} />
                      <div className="text-sm font-medium">{info.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Goal Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Lose 5kg" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Add more details about your goal..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="currentValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Value</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Value</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="unit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unit</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., kg, reps, days" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} min={new Date().toISOString().split("T")[0]} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Create Goal
              </Button>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
