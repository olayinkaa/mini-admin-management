import { mutationOptions } from "@tanstack/react-query";
import axiosInstance from "./axios";
import QueryKeys from "./query-keys";

/**
 * ==============================================================================
 * USER MUTATION
 * ==============================================================================
 */
export const userMutation = {
    deleteUser: mutationOptions({
        mutationFn: async ({ id }: { id: string }) => {
            try {
                const res = await axiosInstance.delete(`/users/${id}`);
                return res;
            } catch (error) {
                return Promise.reject(error);
            }
        },
        meta: {
            invalidateQueries: [[QueryKeys.USERS, "getUsers"]],
        },
    }),
};
