"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { 
  Dumbbell, 
  Apple, 
  Target, 
  BarChart3,
  Calendar,
  Users,
  Zap,
  Shield,
  Clock
} from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Workout Logging",
    description: "Track exercises, sets, reps, and duration with an intuitive interface.",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1200&fit=crop&q=80",
    size: "tall"
  },
  {
    icon: Apple,
    title: "Nutrition Tracking",
    description: "Monitor meals, calories, and macros effortlessly.",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&q=80",
    size: "short"
  },
  {
    icon: Target,
    title: "Goal Setting",
    description: "Set personalized goals and track progress in real-time.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=1000&fit=crop&q=80",
    size: "medium"
  },
  {
    icon: BarChart3,
    title: "Progress Visualization",
    description: "Beautiful charts to visualize your fitness journey.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30",
    image: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=800&h=950&fit=crop&q=80",
    size: "tall"
  },
  {
    icon: Calendar,
    title: "Smart Reminders",
    description: "Stay motivated with intelligent reminders.",
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30",
    image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800&h=700&fit=crop&q=80",
    size: "short"
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect, challenge, and grow together.",
    color: "from-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=900&fit=crop&q=80",
    size: "medium"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance for seamless tracking.",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=1100&fit=crop&q=80",
    size: "tall"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Enterprise-grade security for your data.",
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30",
    image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=650&fit=crop&q=80",
    size: "short"
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Track anywhere, anytime.",
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30",
    image: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=800&h=850&fit=crop&q=80",
    size: "medium"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm font-semibold">
            <Zap className="w-3 h-3 inline mr-1.5" />
            Core Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            Powerful Tools for Your Fitness Journey
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Everything you need to track, analyze, and achieve your fitness goals—beautifully designed and intuitively crafted.
          </p>
        </div>

        {/* Enhanced Pinterest-style Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="break-inside-avoid mb-8 group cursor-pointer"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <Card 
                className="relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-700 bg-transparent hover:scale-[1.02] hover:-translate-y-1 transform"
              >                
                <div className={`relative overflow-hidden rounded-2xl ${
                  feature.size === 'tall' ? 'h-[450px]' : 
                  feature.size === 'medium' ? 'h-[360px]' : 
                  'h-[300px]'
                }`}>
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={800}
                    height={feature.size === 'tall' ? 1200 : feature.size === 'medium' ? 900 : 700}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out"
                  />
                  
                  {/* Multi-layer gradient overlays */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-25 mix-blend-overlay transition-opacity duration-700`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30 opacity-50 group-hover:opacity-70 transition-opacity duration-700" />
                  
                  {/* Floating badge */}
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    <Badge className={`bg-gradient-to-r ${feature.color} text-white border-0 shadow-lg`}>
                      Featured
                    </Badge>
                  </div>
                  
                  {/* Content overlay with enhanced animations */}
                  <div className="absolute inset-0 p-7 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {/* Icon with enhanced effects */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-2xl group-hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] group-hover:scale-105 group-hover:-rotate-6 transition-all duration-700 relative`}>
                      <feature.icon className="w-8 h-8 text-white relative z-10" />
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-700`}></div>
                    </div>
                    
                    {/* Title with enhanced styling */}
                    <h3 className="text-2xl font-bold mb-2.5 text-white transition-all duration-500 drop-shadow-2xl tracking-tight leading-tight">
                      {feature.title}
                    </h3>
                    
                    {/* Description with smooth reveal */}
                    <p className="text-sm text-white/85 group-hover:text-white/95 transition-all duration-500 drop-shadow-lg leading-relaxed line-clamp-2 group-hover:line-clamp-none">
                      {feature.description}
                    </p>
                    
                    {/* Animated bottom line */}
                    <div className={`h-0.5 bg-gradient-to-r ${feature.color} mt-4 rounded-full w-0 group-hover:w-16 transition-all duration-700 delay-150`}></div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
      
      {/* Custom animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
