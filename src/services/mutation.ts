import { mutationOptions } from "@tanstack/react-query";
import axiosInstance from "./axios";
import QueryKeys from "./query-keys";
import { IRequestPayload } from "@/types/request";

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

/**
 * ==============================================================================
 * BUSINESS TYPE MUTATION
 * ==============================================================================
 */
export const BusinessTypeMutation = {
    createBusinessType: mutationOptions({
        mutationFn: async (data: IRequestPayload["businessType"]) => {
            try {
                const res = await axiosInstance.post("/business-types", data);
                return res;
            } catch (error) {
                return Promise.reject(error);
            }
        },
        meta: {
            invalidateQueries: [[QueryKeys.BUSINESS_TYPES, "getBusinessTypes"]],
        },
    }),
    editBusinessType: mutationOptions({
        mutationFn: async ({
            data,
            id,
        }: {
            data: IRequestPayload["businessType"];
            id: string;
        }) => {
            try {
                const res = await axiosInstance.put(`/business-types/${id}`, data);
                return res;
            } catch (error) {
                return Promise.reject(error);
            }
        },
        meta: {
            invalidateQueries: [[QueryKeys.BUSINESS_TYPES, "getBusinessTypes"]],
        },
    }),
    deleteBusinessType: mutationOptions({
        mutationFn: async ({ id }: { id: string }) => {
            try {
                const res = await axiosInstance.delete(`/business-types/${id}`);
                return res;
            } catch (error) {
                return Promise.reject(error);
            }
        },
        meta: {
            invalidateQueries: [[QueryKeys.BUSINESS_TYPES, "getBusinessTypes"]],
        },
    }),
};
