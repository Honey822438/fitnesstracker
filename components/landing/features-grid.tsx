"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

const features = [
  {
    title: "GymMaster Simplifying Fitness Management.",
    description: "Transform Your Fitness Journey with AI-powered workouts, personalized nutrition plans, and real-time progress tracking designed to help you achieve your goals faster.",
    items: [
      "Unique Facilities",
      "Positive Time",
      "Affordable Cost",
      "Unique Facilities"
    ],
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=700&fit=crop",
    reverse: false
  },
  {
    title: "Secure 24/7 Access, Easy and Convenient.",
    description: "Access your fitness data anytime, anywhere. Our cloud-based platform ensures your workout history, nutrition logs, and progress metrics are always available.",
    features: [
      "Continuous Availability - Train at your preferred time without restrictions",
      "Seamless Entry - Secure digital access system",
      "Mobile Access - Full app functionality on all devices",
      "Data Sync - Automatic synchronization across all your devices"
    ],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=700&fit=crop",
    reverse: true
  },
  {
    title: "AI For Seamless Gym Management.",
    description: "Experience the future of fitness with our advanced AI-powered features designed to optimize your training and nutrition.",
    aiFeatures: [
      {
        icon: "🎯",
        title: "Member Personalization",
        desc: "Custom workout plans tailored to your goals, fitness level, and preferences using machine learning algorithms."
      },
      {
        icon: "🔔",
        title: "Smart Notifications",
        desc: "Intelligent reminders based on your schedule and workout patterns to keep you consistent."
      },
      {
        icon: "📊",
        title: "Hybrid and Centralized Tracking",
        desc: "Unified dashboard combining strength, cardio, nutrition, and recovery metrics in one place."
      }
    ],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=700&fit=crop",
    reverse: false
  }
];

export function FeaturesGrid() {
  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`grid lg:grid-cols-2 gap-12 items-center ${
              feature.reverse ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Content */}
            <div className={`space-y-6 ${feature.reverse ? "lg:order-2" : ""}`}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {feature.title.split(".")[0]}
                <span className="text-muted-foreground">.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Simple List Items */}
              {feature.items && (
                <div className="grid grid-cols-2 gap-3">
                  {feature.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Feature List */}
              {feature.features && (
                <div className="space-y-3">
                  {feature.features.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <p className="text-sm text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* AI Features Cards */}
              {feature.aiFeatures && (
                <div className="space-y-4">
                  {feature.aiFeatures.map((ai, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 border border-border/50">
                      <div className="text-3xl">{ai.icon}</div>
                      <div>
                        <h4 className="font-semibold mb-1">{ai.title}</h4>
                        <p className="text-sm text-muted-foreground">{ai.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Button size="lg" asChild className="mt-4">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>

            {/* Image */}
            <div className={`relative ${feature.reverse ? "lg:order-1" : ""}`}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-card border border-border/50">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={600}
                  height={700}
                  className="object-cover w-full h-[500px]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/80 via-background/20 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className={`absolute -z-10 ${feature.reverse ? "-left-8" : "-right-8"} top-8 w-full h-full rounded-3xl bg-primary/5`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
