import { Typography } from "@/components/ui/typography";

export default function BusinessTypeHeader() {
    return (
        <div className="flex flex-col">
            <Typography size="h1" variant="primary" weight="bold">
                MyChange
            </Typography>
            <Typography size="plg">Manage your business type directory</Typography>
        </div>
    );
}
