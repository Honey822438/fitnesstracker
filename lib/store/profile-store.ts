import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  age?: number;
  gender?: 'male' | 'female' | 'other';
  height?: number; // in cm
  weight?: number; // in kg
  fitnessLevel?: 'beginner' | 'intermediate' | 'advanced';
  goals?: string[];
  workoutTypes?: string[];
  dietaryRestrictions?: string[];
  isOnboarded: boolean;
}

interface ProfileState {
  profile: UserProfile;
  updateProfile: (data: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  resetProfile: () => void;
}

const initialProfile: UserProfile = {
  isOnboarded: false,
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: initialProfile,
      updateProfile: (data) =>
        set((state) => ({
          profile: { ...state.profile, ...data },
        })),
      completeOnboarding: () =>
        set((state) => ({
          profile: { ...state.profile, isOnboarded: true },
        })),
      resetProfile: () =>
        set({ profile: initialProfile }),
    }),
    {
      name: 'profile-storage',
    }
  )
);
