"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { 
  ChevronRight, 
  Zap,
  Play,
  CheckCircle
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-muted/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-chart-2/5" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8">
            <Badge variant="secondary" className="w-fit">
              <Zap className="h-3 w-3 mr-1" />
              Track. Achieve. Transform.
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Shape Your Body,{" "}
              <span className="block mt-2">
                Transform Your{" "}
                <span className="bg-linear-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent">
                  Life
                </span>
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl">
              Your all-in-one fitness companion. Track workouts, monitor progress, and achieve your goals with data-driven insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button size="lg" asChild className="group shadow-lg">
                <Link href="/register">
                  Get Started Free
                  <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="group">
                <Link href="/login">
                  Sign In
                  <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            
            {/* Key features */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>50K+ active users</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-card border border-border/50 group">
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop"
                alt="Fitness tracking platform"
                width={800}
                height={600}
                className="object-cover w-full h-[400px] sm:h-[500px] lg:h-[550px] group-hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
              
              {/* Floating stats badge */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                <div className="flex-1 bg-background/95 backdrop-blur-sm rounded-2xl p-4 border border-border/50 shadow-xl">
                  <div className="text-2xl font-bold bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">2M+</div>
                  <div className="text-xs text-muted-foreground">Workouts</div>
                </div>
                <div className="flex-1 bg-background/95 backdrop-blur-sm rounded-2xl p-4 border border-border/50 shadow-xl">
                  <div className="text-2xl font-bold bg-linear-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent">94%</div>
                  <div className="text-xs text-muted-foreground">Success</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
