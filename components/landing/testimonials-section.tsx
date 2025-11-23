"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";
import Image from "next/image";
import { Star, Quote, TrendingUp, Award, Zap } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    username: "@sarahfit",
    role: "Lost 30 lbs in 4 months",
    content: "This platform completely transformed how I approach fitness. The workout tracking is intuitive, and seeing my progress visualized keeps me incredibly motivated every single day.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "30 lbs lost"
  },
  {
    name: "Marcus Rodriguez",
    username: "@marcusgains",
    role: "Strength Training Enthusiast",
    content: "The AI-powered workout recommendations are spot-on. I've gained 15 lbs of muscle and my strength has increased dramatically. Best fitness investment I've ever made.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "+15 lbs muscle"
  },
  {
    name: "Emily Chen",
    username: "@emilyruns",
    role: "Marathon Runner",
    content: "Training for my first marathon was overwhelming until I found this platform. The nutrition tracking combined with workout logging helped me achieve my best race time ever!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "PR: 3:45:22"
  },
  {
    name: "David Thompson",
    username: "@davidstrong",
    role: "CrossFit Athlete",
    content: "The comprehensive workout library and progress tracking features are game-changers. I've PR'd on all my major lifts and my endurance has never been better.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "All PRs"
  },
  {
    name: "Jessica Park",
    username: "@jessicafit",
    role: "Yoga & Wellness Coach",
    content: "As a coach, this platform helps me track my clients' progress effortlessly. The analytics are detailed yet easy to understand. Highly recommend for professionals!",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "50+ clients"
  },
  {
    name: "Alex Kim",
    username: "@alextrains",
    role: "Personal Trainer",
    content: "I've tried many fitness apps, but this one stands out. The user interface is clean, features are powerful, and my clients love how easy it is to log their workouts.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    achievement: "100+ sessions"
  }
];

const firstRow = testimonials.slice(0, testimonials.length / 2);
const secondRow = testimonials.slice(testimonials.length / 2);

const ReviewCard = ({
  image,
  name,
  username,
  content,
  rating,
  achievement,
  role,
}: {
  image: string;
  name: string;
  username: string;
  content: string;
  rating: number;
  achievement: string;
  role: string;
}) => {
  return (
    <figure
      className={cn(
        "relative w-80 cursor-pointer overflow-hidden rounded-2xl border p-6",
        "border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-300",
        "hover:shadow-2xl hover:-translate-y-1"
      )}
    >
      <div className="flex flex-col gap-4">
        {/* Header with avatar and name */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                <Image
                  className="object-cover w-full h-full"
                  width={48}
                  height={48}
                  alt={name}
                  src={image}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                <Star className="w-3 h-3 fill-primary-foreground text-primary-foreground" />
              </div>
            </div>
            <div className="flex flex-col">
              <figcaption className="text-sm font-semibold">
                {name}
              </figcaption>
              <p className="text-xs text-muted-foreground">{username}</p>
            </div>
          </div>
          
          {/* Achievement badge */}
          <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-full">
            <TrendingUp className="w-3 h-3 text-primary" />
            <span className="text-xs font-medium text-primary">{achievement}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
          ))}
        </div>

        {/* Review content */}
        <blockquote className="text-sm leading-relaxed text-muted-foreground">
          "{content}"
        </blockquote>

        {/* Role tag */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Award className="w-3 h-3" />
          <span>{role}</span>
        </div>
      </div>

      {/* Hover gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
    </figure>
  );
};

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-32 bg-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Success Stories</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Real Results from Real People
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how our platform has helped thousands achieve their fitness goals and transform their lives.
          </p>
        </div>

        {/* Marquee Reviews */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-4">
          <Marquee pauseOnHover className="[--duration:30s] mb-4">
            {firstRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:50s]">
            {secondRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          
          {/* Gradient overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-muted/20 via-muted/20 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-muted/20 via-muted/20 to-transparent" />
        </div>

        {/* Social Proof */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-card border border-border/50 rounded-full px-6 py-3 shadow-lg backdrop-blur-sm">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 4).map((testimonial, index) => (
                <div key={index} className="w-10 h-10 rounded-full overflow-hidden border-2 border-background ring-2 ring-primary/20">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">
                Join <strong className="text-primary">50,000+ members</strong> transforming their lives
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
