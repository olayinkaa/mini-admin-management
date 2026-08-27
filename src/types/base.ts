export type ChildrenProps = {
  children: React.ReactNode;
};

export interface IApiResponse<T = any, S = string> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}
