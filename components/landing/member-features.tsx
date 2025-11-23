"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Activity, Zap, Target, Award, Clock, CreditCard, BarChart3, Users2 } from "lucide-react";

export function MemberFeatures() {
  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Premium Features</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience a streamlined fitness journey with advanced features designed for modern fitness enthusiasts.
          </p>
        </div>

        {/* Interactive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Large Feature - 24/7 Access */}
          <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2 group">
            <div className="relative h-full bg-linear-to-br from-red-500/10 via-red-500/5 to-transparent rounded-3xl p-8 border border-red-500/20 hover:border-red-500/40 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-red-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="h-16 w-16 rounded-2xl bg-red-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-red-900 dark:text-red-100">24/7 Access Control</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Smart access system allows members to enter the facility at any time using their digital membership cards.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400 group-hover:gap-3 transition-all">
                  Learn more <Activity className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Automation */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-blue-500/10 to-transparent rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-500 hover:shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-start justify-between h-full">
                <div className="flex-1">
                  <div className="h-12 w-12 rounded-xl bg-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-blue-900 dark:text-blue-100">Smart Automation</h3>
                  <p className="text-sm text-muted-foreground">Automated check-ins, billing, and class bookings</p>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Billing */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-teal-500/10 to-transparent rounded-2xl p-6 border border-teal-500/20 hover:border-teal-500/40 transition-all duration-500 hover:shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="h-12 w-12 rounded-xl bg-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1 text-teal-900 dark:text-teal-100">Integrated Billing</h3>
                  <p className="text-xs text-muted-foreground">Seamless payment processing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Point of Sale */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-purple-500/10 to-transparent rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="h-12 w-12 rounded-xl bg-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1 text-purple-900 dark:text-purple-100">Point of Sale</h3>
                  <p className="text-xs text-muted-foreground">Complete POS system</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Tracking */}
          <div className="group">
            <div className="relative h-full bg-linear-to-br from-amber-500/10 to-transparent rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-500 hover:shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="h-12 w-12 rounded-xl bg-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1 text-amber-900 dark:text-amber-100">Progress Analytics</h3>
                  <p className="text-xs text-muted-foreground">Real-time insights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Community Support */}
          <div className="sm:col-span-2 lg:col-span-3 group">
            <div className="relative h-full bg-linear-to-br from-primary/10 via-chart-2/5 to-transparent rounded-2xl p-6 border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-6 h-full">
                <div className="h-14 w-14 rounded-xl bg-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shrink-0">
                  <Users2 className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Community & Support</h3>
                  <p className="text-sm text-muted-foreground">Connect with 50,000+ members, join challenges, and get expert guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Ready to experience all premium features?</p>
          <Button size="lg" asChild className="shadow-lg">
            <Link href="/register">Start Your Free Trial</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
