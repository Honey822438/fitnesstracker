import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  duration?: number; // in minutes
  notes?: string;
}

export interface Workout {
  id: string;
  date: string;
  exercises: Exercise[];
  createdAt: string;
}

interface WorkoutState {
  workouts: Workout[];
  addWorkout: (workout: Omit<Workout, 'id' | 'createdAt'>) => void;
  deleteWorkout: (id: string) => void;
  updateWorkout: (id: string, workout: Partial<Workout>) => void;
  getWorkoutsByDateRange: (startDate: string, endDate: string) => Workout[];
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      workouts: [],
      addWorkout: (workout) =>
        set((state) => ({
          workouts: [
            ...state.workouts,
            {
              ...workout,
              id: Date.now().toString(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      deleteWorkout: (id) =>
        set((state) => ({
          workouts: state.workouts.filter((w) => w.id !== id),
        })),
      updateWorkout: (id, workout) =>
        set((state) => ({
          workouts: state.workouts.map((w) =>
            w.id === id ? { ...w, ...workout } : w
          ),
        })),
      getWorkoutsByDateRange: (startDate, endDate) => {
        const workouts = get().workouts;
        return workouts.filter((w) => {
          const workoutDate = new Date(w.date);
          return workoutDate >= new Date(startDate) && workoutDate <= new Date(endDate);
        });
      },
    }),
    {
      name: 'workout-storage',
    }
  )
);
