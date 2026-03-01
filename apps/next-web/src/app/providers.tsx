"use client";

import "@/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Toaster } from "@shift-connect/ui/components/toaster";
import { Toaster as Sonner } from "@shift-connect/ui/components/sonner";
import { TooltipProvider } from "@shift-connect/ui/components/tooltip";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <ThemeProvider>
                    <LanguageProvider>
                        <AuthProvider>
                            {children}
                        </AuthProvider>
                        <Toaster />
                        <Sonner />
                    </LanguageProvider>
                </ThemeProvider>
            </TooltipProvider>
        </QueryClientProvider>
    );
}
