import axios from "axios";
import { message } from 'antd';
const instance = axios.create({
  baseURL: "/api/v1",
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token') || '';
    if (token) {
      config.headers['Authorization'] = 'bearer ' + token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => {
    return Promise.resolve(response);
  },
  (error) => {
    if (error.response?.status === 401) {
      if (localStorage.getItem("Arts_token")) {
        localStorage?.removeItem("Arts_token");
        localStorage?.removeItem("Arts_user");
      }
      if(window.location.pathname !== '/login'){
        message.error("登录过期或者鉴权出错，请重新登录,1s后自动跳转登录页");
        setTimeout(() => {
          window.location.href = '/login';
        }, 1000);
      }
    }else{
      message.error(
        JSON.stringify(error.response.data?.["detail"]) ||
          JSON.stringify(error.response.data?.message) ||
          "服务器返回异常"
      );
    }
    return Promise.reject(error);
  }
);


export default instance;