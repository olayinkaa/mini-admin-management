import { MutationCache, QueryClient } from "@tanstack/react-query";

declare module "@tanstack/react-query" {
    interface Register {
        mutationMeta: {
            invalidateQueries?: Array<unknown[]>;
            successMessage?: string;
            errorMessage?: string;
        };
    }
}

let browserQueryClient: QueryClient | undefined = undefined;

export function createQueryClient() {
    const qc = new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                refetchOnWindowFocus: false,
                retry: 1,
            },
        },
        mutationCache: new MutationCache({
            onSuccess(data, _variables, _onMutateResult, mutation, context) {
                if (mutation.meta?.invalidateQueries) {
                    // qc.invalidateQueries({
                    //     queryKey: mutation.meta.invalidateQuery,
                    // });
                    mutation.meta?.invalidateQueries?.forEach((key) => {
                        // mutation.client is the current QueryClient instance
                        context.client.invalidateQueries({
                            queryKey: key,
                        });
                    });
                }
                console.log(data);
            },
        }),
    });
    //
    if (typeof window !== "undefined") {
        browserQueryClient = qc;
    }

    return qc;
}

export function clearQueryCache() {
    if (browserQueryClient) {
        browserQueryClient.clear();
    }
}
