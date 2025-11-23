"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "next-themes";
import { useAuthStore } from "@/lib/store/auth-store";
import { useProfileStore } from "@/lib/store/profile-store";
import { useWorkoutStore } from "@/lib/store/workout-store";
import { useNutritionStore } from "@/lib/store/nutrition-store";
import { useGoalsStore } from "@/lib/store/goals-store";
import { toast } from "sonner";
import {
  Settings as SettingsIcon,
  Palette,
  Bell,
  User,
  Database,
  LogOut,
  Trash2,
  Download,
  Moon,
  Sun,
  Monitor,
} from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuthStore();
  const { resetProfile } = useProfileStore();
  const { workouts } = useWorkoutStore();
  const { meals } = useNutritionStore();
  const { goals } = useGoalsStore();

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleResetData = () => {
    if (
      confirm(
        "Are you sure you want to reset ALL data? This will delete all workouts, meals, goals, and profile information. This action cannot be undone!"
      )
    ) {
      localStorage.clear();
      toast.success("All data has been reset");
      router.push("/onboarding");
    }
  };

  const handleExportData = () => {
    const data = {
      user,
      profile: useProfileStore.getState().profile,
      workouts,
      meals,
      goals,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fitness-data-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  const handleRequestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        setNotificationsEnabled(true);
        toast.success("Notifications enabled");
      } else {
        toast.error("Notification permission denied");
      }
    } else {
      toast.error("Notifications not supported in this browser");
    }
  };

  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Palette className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize how the app looks</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-3 block">Theme</Label>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant={theme === "light" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setTheme("light")}
                >
                  <Sun className="mr-2 h-4 w-4" />
                  Light
                </Button>
                <Button
                  variant={theme === "dark" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setTheme("dark")}
                >
                  <Moon className="mr-2 h-4 w-4" />
                  Dark
                </Button>
                <Button
                  variant={theme === "system" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setTheme("system")}
                >
                  <Monitor className="mr-2 h-4 w-4" />
                  System
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Choose your preferred color scheme
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage notification preferences</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Label>Browser Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Get reminders for workouts and meal logging
                </p>
              </div>
              <Button
                variant={notificationsEnabled ? "default" : "outline"}
                onClick={handleRequestNotificationPermission}
              >
                {notificationsEnabled ? "Enabled" : "Enable"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Note: Notifications require browser permission
            </p>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Account</CardTitle>
                <CardDescription>Manage your account details</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input value={user?.email || ""} disabled className="mt-2" />
            </div>
            <div>
              <Label>Name</Label>
              <Input value={user?.name || ""} disabled className="mt-2" />
            </div>
            <Separator className="my-4" />
            <Button variant="destructive" onClick={handleLogout} className="w-full sm:w-auto">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>Export or reset your data</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex-1">
                <Label>Export Data</Label>
                <p className="text-sm text-muted-foreground">
                  Download all your data as JSON
                </p>
              </div>
              <Button variant="outline" onClick={handleExportData}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-destructive/50 rounded-lg bg-destructive/5">
              <div className="flex-1">
                <Label className="text-destructive">Reset All Data</Label>
                <p className="text-sm text-muted-foreground">
                  Permanently delete all workouts, meals, goals, and profile data
                </p>
              </div>
              <Button variant="destructive" onClick={handleResetData}>
                <Trash2 className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">Your Data</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Workouts logged:</span>
                  <span className="font-medium text-foreground">{workouts.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Meals logged:</span>
                  <span className="font-medium text-foreground">{meals.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Goals created:</span>
                  <span className="font-medium text-foreground">{goals.length}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
