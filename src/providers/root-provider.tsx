"use client";
import { ChildrenProps } from "@/types/base";
import ReactQueryProviders from "./react-query-provider";
import { useState } from "react";
import TopLoaderProvider from "./top-loader-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function RootProvider({ children }: ChildrenProps) {
    // Initialize state natively. During SSR it's false, on client hydration it's true.
    // Or alternatively, render children directly if they handle their own client states.
    const [mounted] = useState(true);

    if (!mounted) return null;

    return (
        <TopLoaderProvider>
            <ReactQueryProviders>
                <TooltipProvider>
                    {children}
                    <Toaster />
                </TooltipProvider>
            </ReactQueryProviders>
        </TopLoaderProvider>
    );
}
