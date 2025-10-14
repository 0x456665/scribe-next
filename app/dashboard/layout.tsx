"use client";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { SideBarComponent } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Footer from "@/components/shared/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2Icon } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const dispatch = useAppDispatch();
    const router = useRouter();

    useEffect(() => {
        // Only redirect if not loading and not authenticated
        if (!isLoading && !isAuthenticated) {
            dispatch(logout()); // Clear any stale auth state
            router.push("/authentication/login");
        }
    }, [isAuthenticated, isLoading, router, dispatch]);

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
        return (
            <div>
                <Loader2Icon className="animate-spin" />
            </div>
        );
    }

    return (
        <SidebarProvider>
            <SideBarComponent />
            <div className="flex flex-col w-full min-h-screen bg-gray-100">
                <div className="flex items-center gap-2 p-4 md:hidden">
                    <SidebarTrigger />
                    <h1 className="text-lg font-semibold">Dashboard</h1>
                </div>
                <DashboardHeader />
                <main className="flex-1">{children}</main>
                <Footer />
            </div>
        </SidebarProvider>
    );
}
