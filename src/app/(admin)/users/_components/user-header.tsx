import { Typography } from "@/components/ui/typography";

export default function UserHeader() {
    return (
        <div className="flex flex-col">
            <Typography size="h1" variant="primary" weight="bold">
                MyChange
            </Typography>
            <Typography size="plg">Manage your user directory</Typography>
        </div>
    );
}
