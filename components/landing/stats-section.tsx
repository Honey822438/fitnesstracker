"use client";

import { Users, Activity, Target, Heart, TrendingUp, Award } from "lucide-react";

const stats = [
  { label: "Active Users", value: "50K+", icon: Users },
  { label: "Workouts Logged", value: "2M+", icon: Activity },
  { label: "Goals Achieved", value: "150K+", icon: Target },
  { label: "Community Members", value: "35K+", icon: Heart },
  { label: "Success Rate", value: "94%", icon: TrendingUp },
  { label: "Achievements Unlocked", value: "500K+", icon: Award }
];

export function StatsSection() {
  return (
    <section className="py-20 bg-linear-to-br from-primary via-primary to-chart-2 text-primary-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-white/5 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse delay-300" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Impact by the Numbers
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Join a thriving community that's achieving remarkable results every day
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="relative group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-white/20 mb-4 group-hover:bg-white/30 transition-colors">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-primary-foreground/90 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
