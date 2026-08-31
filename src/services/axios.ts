import config from "@/config";
import axios, { AxiosInstance } from "axios";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: config.apiBaseUrl,
    timeout: config.httpTimeout,
    headers: { "Content-Type": "application/json" },
    withCredentials: true,
});

export default axiosInstance;
