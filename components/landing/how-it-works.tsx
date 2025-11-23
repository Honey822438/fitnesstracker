"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Users, Activity, Award } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Create Your Profile",
    description: "Sign up and tell us about your fitness goals and preferences.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop"
  },
  {
    step: "02",
    title: "Log Your Activities",
    description: "Track workouts, meals, and daily progress with ease.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop"
  },
  {
    step: "03",
    title: "Achieve Your Goals",
    description: "Watch your progress and celebrate your achievements.",
    icon: Award,
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop"
  }
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">How It Works</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Start Your Journey in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and transform your fitness journey today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line for desktop */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-0.5 bg-linear-to-r from-primary via-chart-2 to-chart-3 -z-10" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <Card className="relative z-10 bg-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                {/* Image Background */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-transparent" />
                  
                  {/* Step number */}
                  <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                  </div>
                </div>

                <CardHeader className="text-center pb-8">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center -mt-8 relative z-10 border-4 border-background">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
                  <CardDescription className="text-base">{step.description}</CardDescription>
                </CardHeader>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
