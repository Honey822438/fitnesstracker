"use client";

import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, TrendingUp, Award, Star, Sparkles, Shield, Zap } from "lucide-react";
import Image from "next/image";

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Trusted Worldwide</Badge>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Join the Fastest-Growing Fitness Community
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thousands of users trust us to track their fitness journey and achieve their goals
          </p>
        </div>

        {/* Interactive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Large Featured Card - 50K Users */}
          <div className="sm:col-span-2 lg:col-span-1 lg:row-span-2 group">
            <div className="relative h-full min-h-[280px] bg-linear-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl p-6 border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2 bg-linear-to-br from-primary to-chart-2 bg-clip-text text-transparent">
                    50,000+
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">Active Members Worldwide</div>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            </div>
          </div>

          {/* Workouts Completed */}
          <div className="group">
            <div className="relative h-full min-h-[135px] bg-card rounded-2xl p-6 border border-border/50 hover:border-chart-2/40 transition-all duration-500 hover:shadow-xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-chart-2/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center justify-between h-full">
                <div>
                  <div className="text-3xl font-bold text-chart-2 mb-1">2M+</div>
                  <div className="text-xs text-muted-foreground">Workouts Logged</div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-chart-2/20 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <TrendingUp className="h-6 w-6 text-chart-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Goals Achieved */}
          <div className="group">
            <div className="relative h-full min-h-[135px] bg-card rounded-2xl p-6 border border-border/50 hover:border-chart-3/40 transition-all duration-500 hover:shadow-xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-chart-3/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center justify-between h-full">
                <div>
                  <div className="text-3xl font-bold text-chart-3 mb-1">150K+</div>
                  <div className="text-xs text-muted-foreground">Goals Achieved</div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-chart-3/20 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <Award className="h-6 w-6 text-chart-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Rating Card with Stars */}
          <div className="group">
            <div className="relative h-full min-h-[135px] bg-linear-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-500 hover:shadow-xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center justify-between h-full">
                <div>
                  <div className="text-3xl font-bold mb-2">4.9/5</div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground">User Rating</div>
                </div>
                <Sparkles className="h-8 w-8 text-amber-500 group-hover:rotate-180 transition-transform duration-700" />
              </div>
            </div>
          </div>

          {/* AI Powered Feature */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-violet-500/10 to-purple-500/10 rounded-2xl p-6 border border-violet-500/20 hover:border-violet-500/40 transition-all duration-500 hover:shadow-xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-3 h-full">
                <div className="h-12 w-12 rounded-xl bg-violet-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <Zap className="h-6 w-6 text-violet-500" />
                </div>
                <div>
                  <div className="font-semibold mb-1 text-violet-900 dark:text-violet-100">AI-Powered</div>
                  <div className="text-xs text-muted-foreground">Smart Personalization</div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Feature */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-6 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-500 hover:shadow-xl hover:scale-[1.02] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-3 h-full">
                <div className="h-12 w-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <Shield className="h-6 w-6 text-emerald-500" />
                </div>
                <div>
                  <div className="font-semibold mb-1 text-emerald-900 dark:text-emerald-100">99.9% Uptime</div>
                  <div className="text-xs text-muted-foreground">Always Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
