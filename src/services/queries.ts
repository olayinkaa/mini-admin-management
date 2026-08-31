import { queryOptions } from "@tanstack/react-query";
import { BusinessTypeAPI, UserAPI } from "./func";
import QueryKeys from "./query-keys";

export const userQueries = {
    key: [QueryKeys.USERS],
    getUsers: (requestParams: Record<string, any> = {}) => {
        return queryOptions({
            queryKey: [...userQueries.key, "getUsers", requestParams],
            queryFn: () => UserAPI.getUsers(requestParams),
        });
    },
};

export const businessTypeQueries = {
    key: [QueryKeys.BUSINESS_TYPES],
    getBusinessTypes: (requestParams: Record<string, any> = {}) => {
        return queryOptions({
            queryKey: [...businessTypeQueries.key, "getBusinessTypes", requestParams],
            queryFn: () => BusinessTypeAPI.getBusinessTypes(requestParams),
        });
    },
};
