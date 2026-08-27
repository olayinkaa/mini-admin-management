"use client";
import { ChildrenProps } from "@/types/base";
import ReactQueryProviders from "./react-query-provider";
// import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useEffectEvent, useState } from "react";
// import { Toaster } from "@/components/ui/sonner";
import TopLoaderProvider from "./top-loader-provider";

export default function RootProvider({ children }: ChildrenProps) {
  const [mounted, setMounted] = useState(false);

  const onLoad = useEffectEvent(() => {
    setMounted(true);
  });

  useEffect(() => {
    onLoad();
  }, []);

  if (!mounted) return null;

  return (
    <TopLoaderProvider>
      <ReactQueryProviders>
        {/* <TooltipProvider> */}
          {children}
          {/* <Toaster richColors position="top-right" /> */}
        {/* </TooltipProvider> */}
      </ReactQueryProviders>
    </TopLoaderProvider>
  );
}
