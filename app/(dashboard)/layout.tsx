"use client";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { SideBarComponent } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Footer from "@/components/shared/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2Icon } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    // Only redirect if not loading and not authenticated
    if (!isLoading && !isAuthenticated) {
      router.push("/authentication/login");
    }
  }, [isAuthenticated, isLoading, router]);
  
  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2Icon className="animate-spin-slow h-8 w-8 text-purple-400" />
      </div>
    );
  }
  
  // Only render the dashboard if authenticated
  if (!isAuthenticated) {
    return null; // or a loading spinner
  }
  
  return (
    <SidebarProvider>
      <SideBarComponent />
      <div className="flex flex-col w-screen bg-gray-100">
        <DashboardHeader />
        <SidebarTrigger popover="manual" />
        {children}
        <Footer />
      </div>
    </SidebarProvider>
  );
}