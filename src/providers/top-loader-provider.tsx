import { Fragment } from "react";
import { ChildrenProps } from "@/types/base";
import NextTopLoader from "nextjs-toploader";

export default function TopLoaderProvider({ children }: ChildrenProps) {
    return (
        <Fragment>
            <NextTopLoader
                color="var(--color-primary)"
                initialPosition={0.2}
                crawlSpeed={200}
                height={3}
                showSpinner={false} // Clean look
                easing="ease-in-out"
                speed={200}
                crawl
            />
            {children}
        </Fragment>
    );
}
