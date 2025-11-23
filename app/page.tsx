"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { FeaturesSection } from "@/components/landing/features-section";
import { TrustSection } from "@/components/landing/trust-section";
import { StatsSection } from "@/components/landing/stats-section";
import { MemberFeatures } from "@/components/landing/member-features";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import InteractiveSelector from "@/components/ui/interactive-selector";
import AboutContactPage from "@/app/AboutContact/aboutcontact";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (typeof window !== "undefined" && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <HeroSection />
      <TrustSection />
      <InteractiveSelector />
      <FeaturesSection />
      <FeaturesGrid />
      <StatsSection />
      <MemberFeatures />
      <TestimonialsSection />
      <CTASection />
      <AboutContactPage />
      <Footer />
    </div>
  );
}
