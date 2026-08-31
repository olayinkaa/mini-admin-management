"use client";

import { Sidebar, SidebarContent, SidebarHeader } from "@/components/ui/sidebar";
import { NavItems } from "./nav-items";
import NavMain from "./nav-main";

export default function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar className="shadow-xs" variant="floating" {...props}>
            <SidebarHeader className="pl-4"></SidebarHeader>
            <SidebarContent className="mt-5">
                <NavMain items={NavItems.main} />
            </SidebarContent>
        </Sidebar>
    );
}
