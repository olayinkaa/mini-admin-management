import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "../assets/styles/globals.css";
import { cn } from "@/lib/utils";
import config from "@/config";
import RootProvider from "@/providers/root-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        template: `%s | ${config.appName}`,
        default: "",
    },
    description: "MyChange Admin UI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={cn("font-sans", inter.variable)}>
            <body
                className={cn(geistSans.variable, geistMono.variable, "antialiased", {
                    "debug-screens": config.isDevelopment,
                })}
            >
                <RootProvider>{children}</RootProvider>
            </body>
        </html>
    );
}
