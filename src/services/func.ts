import axiosInstance from "./axios";
import { ApiPaginatedResponse, ApiResponse } from "@/types/type";
import { IBusinessType, IUser } from "@/types/response";

export const UserAPI = {
    getUsers: async (params: Record<string, any>) => {
        try {
            const res: ApiPaginatedResponse<IUser[]> = await axiosInstance.get("/users", {
                params,
            });
            return res.data.data;
        } catch (error) {
            return Promise.reject(error);
        }
    },
};

export const BusinessTypeAPI = {
    getBusinessTypes: async (params: Record<string, any>) => {
        try {
            const res: ApiResponse<IBusinessType[]> = await axiosInstance.get(
                "/business-types",
                {
                    params,
                }
            );
            return res.data.data;
        } catch (error) {
            return Promise.reject(error);
        }
    },
};
