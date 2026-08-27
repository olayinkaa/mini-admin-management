import { queryOptions } from "@tanstack/react-query";
import { UserAPI } from "./func";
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
