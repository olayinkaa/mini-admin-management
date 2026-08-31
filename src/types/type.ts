import { AxiosError, AxiosResponse } from "axios";
import { IApiResponse, IPagination } from "./base";

// 1. Success Response Alias
export type ApiResponse<T = any> = AxiosResponse<IApiResponse<T>>;

//  Error Response Alias

// Paginated Response Alias
export type ApiPaginatedResponse<T> = ApiResponse<IPagination<T>>;

export type ApiError<S = any> = AxiosError<IApiResponse<any>>;
