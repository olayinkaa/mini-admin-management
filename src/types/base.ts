export type ChildrenProps = {
    children: React.ReactNode;
};

export interface IApiResponse<T = any> {
    success: boolean;
    statusCode: number;
    message: string;
    data: T;
}

export interface IPagination<T> {
    content: T[];
    page: number;
    size: number;
    totalPages: number;
    totalElements: number;
}
