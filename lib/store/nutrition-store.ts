import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Meal {
  id: string;
  type: MealType;
  foodItem: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  date: string;
  time: string;
  createdAt: string;
}

interface NutritionState {
  meals: Meal[];
  calorieGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
  addMeal: (meal: Omit<Meal, 'id' | 'createdAt'>) => void;
  deleteMeal: (id: string) => void;
  updateMeal: (id: string, meal: Partial<Meal>) => void;
  setGoals: (goals: { calorieGoal?: number; proteinGoal?: number; carbsGoal?: number; fatGoal?: number }) => void;
  getMealsByDate: (date: string) => Meal[];
  getTodayTotals: () => { calories: number; protein: number; carbs: number; fat: number };
}

export const useNutritionStore = create<NutritionState>()(
  persist(
    (set, get) => ({
      meals: [],
      calorieGoal: 2000,
      proteinGoal: 150,
      carbsGoal: 250,
      fatGoal: 65,
      
      addMeal: (meal) =>
        set((state) => ({
          meals: [
            ...state.meals,
            {
              ...meal,
              id: Date.now().toString(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      
      deleteMeal: (id) =>
        set((state) => ({
          meals: state.meals.filter((m) => m.id !== id),
        })),
      
      updateMeal: (id, meal) =>
        set((state) => ({
          meals: state.meals.map((m) =>
            m.id === id ? { ...m, ...meal } : m
          ),
        })),
      
      setGoals: (goals) =>
        set((state) => ({ ...state, ...goals })),
      
      getMealsByDate: (date) => {
        const meals = get().meals;
        return meals.filter((m) => m.date === date);
      },
      
      getTodayTotals: () => {
        const today = new Date().toISOString().split('T')[0];
        const todayMeals = get().getMealsByDate(today);
        
        return todayMeals.reduce(
          (acc, meal) => ({
            calories: acc.calories + meal.calories,
            protein: acc.protein + meal.protein,
            carbs: acc.carbs + meal.carbs,
            fat: acc.fat + meal.fat,
          }),
          { calories: 0, protein: 0, carbs: 0, fat: 0 }
        );
      },
    }),
    {
      name: 'nutrition-storage',
    }
  )
);
