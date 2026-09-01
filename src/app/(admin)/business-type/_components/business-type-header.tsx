"use client";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import useAppStore from "@/store/app-store";
import { EntityType } from "@/types/enum";

export default function BusinessTypeHeader() {
    const openCreateModal = useAppStore((state) => state.handleOpen);

    return (
        <section className="flex items-center justify-between">
            <div className="flex flex-col">
                <Typography size="h1" variant="primary" weight="bold">
                    MyChange
                </Typography>
                <Typography size="plg">Manage your business type directory</Typography>
            </div>
            <Button
                onClick={() => openCreateModal(EntityType.CREATE_BUSINESS_TYPE)}
                size={"lg"}
            >
                Create Business Type
            </Button>
        </section>
    );
}
