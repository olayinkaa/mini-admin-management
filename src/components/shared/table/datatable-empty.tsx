import { cn } from "@/lib/utils";
import { Typography } from "@/components/ui/typography";
import { emptyTableData } from "@/lib/empty-table-data";

interface NoDataIndicationProps {
    className?: string;
    tableName: keyof typeof emptyTableData;
}

export default function DataTableEmpty({
    className = "",
    tableName = "generic",
}: NoDataIndicationProps) {
    const data = emptyTableData[tableName];
    const Icon = data.icon;
    return (
        <div
            className={cn(
                "flex h-125 flex-col items-center justify-center gap-2 text-center",
                className
            )}
        >
            <div className="mb-0">
                <Icon className="size-14.5" />
            </div>
            <Typography size="pmd" variant="default" weight="bold">
                {data?.title}
            </Typography>
            <Typography size="psm" variant="slate" className="max-w-xs">
                {data?.description}
            </Typography>
        </div>
    );
}
