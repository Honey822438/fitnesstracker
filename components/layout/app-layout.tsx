"use client";

import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();

  const isPublicPage = pathname === "/" || pathname === "/login" || pathname === "/register";
  const showSidebar = isAuthenticated && !isPublicPage;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {showSidebar && <Sidebar />}
        <main
          className={cn(
            "flex-1 min-h-[calc(100vh-4rem)]",
            showSidebar ? "md:ml-64" : ""
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

function cn(...inputs: (string | boolean | undefined)[]) {
  return inputs.filter(Boolean).join(" ");
}
