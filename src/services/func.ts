import axios from "axios";

export const UserAPI = {
  getUsers: async (params: Record<string, any>) => {
    try {
      const res: any = await axios.get("/dashboard/merchant/overview", {
        params,
      });
      return res.data.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};
