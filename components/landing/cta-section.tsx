"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Sparkles, TrendingUp, Users, ChevronRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Enhanced Gradient Background */}
          <div className="absolute inset-0 bg-linear-to-br from-primary via-purple-600 to-chart-2" />
          
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          {/* Floating elements */}
          <div className="absolute top-8 left-8 w-20 h-20 bg-white/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute bottom-8 right-8 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse delay-300" />

          <div className="relative z-10 text-center px-8 py-16 sm:py-20">
            <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              <Sparkles className="h-3 w-3 mr-1" />
              Limited Time Offer
            </Badge>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Start Your Fitness Journey
              <br />
              <span className="text-white/90">Today</span>
            </h2>
            
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10">
              Join thousands of members who are already transforming their lives. 
              Get started with a free account and unlock your full potential.
            </p>

            {/* Social Proof */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-white/90">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                    S
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                    M
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                    E
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                    50K+
                  </div>
                </div>
                <span className="text-sm font-medium">Active Members</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm font-medium">94% Success Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="text-sm font-medium">2M+ Workouts Logged</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                asChild
                className="bg-white text-primary hover:bg-white/90 border-0 shadow-2xl px-8 text-lg group"
              >
                <Link href="/register">
                  Get Started Free
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <p className="text-sm text-white/80">
                No credit card required • Free forever
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
