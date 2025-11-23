"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useNutritionStore, type MealType } from "@/lib/store/nutrition-store";
import { format } from "date-fns";
import {
  Apple,
  PlusCircle,
  Trash2,
  TrendingUp,
  AlertCircle,
  Coffee,
  Sunrise,
  Sun,
  Moon,
} from "lucide-react";

const mealIcons: Record<MealType, any> = {
  breakfast: Sunrise,
  lunch: Sun,
  dinner: Moon,
  snack: Coffee,
};

export default function NutritionPage() {
  const {
    meals,
    calorieGoal,
    proteinGoal,
    carbsGoal,
    fatGoal,
    deleteMeal,
    getTodayTotals,
    getMealsByDate,
  } = useNutritionStore();

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const todayTotals = getTodayTotals();
  const selectedDateMeals = getMealsByDate(selectedDate);

  const mealsByType = useMemo(() => {
    const grouped: Record<MealType, typeof selectedDateMeals> = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: [],
    };

    selectedDateMeals.forEach((meal) => {
      grouped[meal.type].push(meal);
    });

    return grouped;
  }, [selectedDateMeals]);

  const caloriePercentage = (todayTotals.calories / calorieGoal) * 100;
  const isOverCalories = caloriePercentage > 100;

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this meal?")) {
      deleteMeal(id);
    }
  };

  return (
    <div className="container max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Nutrition Tracking</h1>
        <p className="text-muted-foreground">Monitor your daily food intake and macros</p>
      </div>

      {/* Daily Summary Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className={isOverCalories ? "border-destructive/50" : ""}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Calories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold">{todayTotals.calories}</span>
                <span className="text-sm text-muted-foreground">/ {calorieGoal}</span>
              </div>
              <Progress value={Math.min(caloriePercentage, 100)} />
              {isOverCalories && (
                <div className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="h-3 w-3" />
                  Over target by {todayTotals.calories - calorieGoal} cal
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Protein
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold">{todayTotals.protein}g</span>
                <span className="text-sm text-muted-foreground">/ {proteinGoal}g</span>
              </div>
              <Progress
                value={Math.min((todayTotals.protein / proteinGoal) * 100, 100)}
                className="[&>div]:bg-chart-2"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Carbs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold">{todayTotals.carbs}g</span>
                <span className="text-sm text-muted-foreground">/ {carbsGoal}g</span>
              </div>
              <Progress
                value={Math.min((todayTotals.carbs / carbsGoal) * 100, 100)}
                className="[&>div]:bg-chart-3"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Fat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold">{todayTotals.fat}g</span>
                <span className="text-sm text-muted-foreground">/ {fatGoal}g</span>
              </div>
              <Progress
                value={Math.min((todayTotals.fat / fatGoal) * 100, 100)}
                className="[&>div]:bg-chart-4"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Date Selector and Log Button */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block">Select Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            max={new Date().toISOString().split("T")[0]}
          />
        </div>
        <div className="flex items-end">
          <Button asChild className="w-full sm:w-auto">
            <Link href="/nutrition/log">
              <PlusCircle className="mr-2 h-4 w-4" />
              Log Meal
            </Link>
          </Button>
        </div>
      </div>

      {/* Meals List */}
      {selectedDateMeals.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Apple className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No meals logged</h3>
            <p className="text-muted-foreground text-center mb-6">
              Start tracking your nutrition by logging your first meal
            </p>
            <Button asChild>
              <Link href="/nutrition/log">
                <PlusCircle className="mr-2 h-4 w-4" />
                Log Your First Meal
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
            <TabsTrigger value="lunch">Lunch</TabsTrigger>
            <TabsTrigger value="dinner">Dinner</TabsTrigger>
            <TabsTrigger value="snack">Snacks</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3">
            {selectedDateMeals
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((meal) => (
                <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
              ))}
          </TabsContent>

          {(["breakfast", "lunch", "dinner", "snack"] as MealType[]).map((type) => (
            <TabsContent key={type} value={type} className="space-y-3">
              {mealsByType[type].length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <p className="text-muted-foreground">No {type} logged for this day</p>
                  </CardContent>
                </Card>
              ) : (
                mealsByType[type]
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((meal) => (
                    <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
                  ))
              )}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}

function MealCard({
  meal,
  onDelete,
}: {
  meal: {
    id: string;
    type: MealType;
    foodItem: string;
    servingSize: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    time: string;
  };
  onDelete: (id: string) => void;
}) {
  const Icon = mealIcons[meal.type];

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h4 className="font-semibold">{meal.foodItem}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="capitalize">
                    {meal.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{meal.time}</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(meal.id)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Calories:</span>
                <span className="ml-1 font-medium">{meal.calories}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Protein:</span>
                <span className="ml-1 font-medium">{meal.protein}g</span>
              </div>
              <div>
                <span className="text-muted-foreground">Carbs:</span>
                <span className="ml-1 font-medium">{meal.carbs}g</span>
              </div>
              <div>
                <span className="text-muted-foreground">Fat:</span>
                <span className="ml-1 font-medium">{meal.fat}g</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Serving: {meal.servingSize}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
