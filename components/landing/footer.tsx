"use client";

import Link from "next/link";
import { Dumbbell, Github, Twitter, Linkedin, ChevronRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "API", href: "#" },
    { label: "Support", href: "#" },
    { label: "Community", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "https://github.com/Malaikaa0/Fitness-tracker-web", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Dumbbell className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">Fitness Chamber</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Your all-in-one fitness tracking platform for achieving a healthier, stronger lifestyle.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:shadow-md"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Product</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {footerLinks.product.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                    {link.label}
                    <ChevronRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                    {link.label}
                    <ChevronRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Resources</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {footerLinks.resources.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                    {link.label}
                    <ChevronRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {footerLinks.legal.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-primary transition-colors inline-flex items-center group">
                    {link.label}
                    <ChevronRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="text-center sm:text-left">
            © 2025 Fitness Chamber. Crafted with ❤️ by{" "}
            <span className="text-primary font-semibold hover:underline">Rehan Ahmed, Malaika & Omama Mubashir</span>
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors font-medium">Status</a>
            <a href="#" className="hover:text-primary transition-colors font-medium">Changelog</a>
            <a href="#" className="hover:text-primary transition-colors font-medium">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
