import axios from "../lib/axios";

export interface userLogin {
  username: string;
  password: string;
}
export interface LoginResponse {
  success: boolean;
  message: string;
  access_token: string;
  token_type: string;
  user: {
    username?: string;
    display_name?: string;
    email?: string;
  };
}
export const loginAuth = (data: userLogin) => {
  return axios.post<LoginResponse>("/auth/login", data);
};
