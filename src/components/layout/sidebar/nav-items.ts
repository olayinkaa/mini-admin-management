import { LucideIconsMap } from "@/lib/icon";

export type MenuList = {
    title: string;
    path: string;
    iconKey?: keyof typeof LucideIconsMap;
    subMenu?: boolean;
    subMenuItems?: MenuList[];
    isActive?: boolean;
};

export type TNavItem = {
    main: MenuList[];
    secondary: MenuList[];
};

export const NavItems = {
    main: [
        {
            title: "Users",
            path: "/users",
            iconKey: "users",
        },
        {
            title: "Business Type",
            path: "/business-type",
            iconKey: "building-2",
        },
    ],
};
