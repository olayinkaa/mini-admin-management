import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/layout/sidebar/app-sidebar";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "10rem",
                } as React.CSSProperties
            }
            defaultOpen={false}
        >
            <AppSidebar collapsible="icon" variant="sidebar" />
            <SidebarInset className="overflow-y-auto">
                <div className="flex flex-1 flex-col items-center bg-white font-sans">
                    <main className="flex w-full max-w-360 flex-1 flex-col px-6 py-10 dark:bg-black">
                        {children}
                    </main>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
