import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GoalType = 'weight' | 'workout_frequency' | 'calorie_target' | 'custom';

export interface Goal {
  id: string;
  type: GoalType;
  title: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  targetDate: string;
  isCompleted: boolean;
  createdAt: string;
  completedAt?: string;
}

interface GoalsState {
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'isCompleted'>) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  completeGoal: (id: string) => void;
  updateProgress: (id: string, currentValue: number) => void;
  getActiveGoals: () => Goal[];
  getCompletedGoals: () => Goal[];
}

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set, get) => ({
      goals: [],
      
      addGoal: (goal) =>
        set((state) => ({
          goals: [
            ...state.goals,
            {
              ...goal,
              id: Date.now().toString(),
              createdAt: new Date().toISOString(),
              isCompleted: false,
            },
          ],
        })),
      
      updateGoal: (id, goal) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, ...goal } : g
          ),
        })),
      
      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),
      
      completeGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id
              ? { ...g, isCompleted: true, completedAt: new Date().toISOString() }
              : g
          ),
        })),
      
      updateProgress: (id, currentValue) =>
        set((state) => ({
          goals: state.goals.map((g) => {
            if (g.id === id) {
              const isCompleted = currentValue >= g.targetValue;
              return {
                ...g,
                currentValue,
                isCompleted,
                completedAt: isCompleted && !g.completedAt ? new Date().toISOString() : g.completedAt,
              };
            }
            return g;
          }),
        })),
      
      getActiveGoals: () => {
        const goals = get().goals;
        return goals.filter((g) => !g.isCompleted);
      },
      
      getCompletedGoals: () => {
        const goals = get().goals;
        return goals.filter((g) => g.isCompleted);
      },
    }),
    {
      name: 'goals-storage',
    }
  )
);
