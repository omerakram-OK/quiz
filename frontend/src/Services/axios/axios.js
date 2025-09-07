import axios from "axios";
import { baseURL } from '../../Base/baseUrl'

axios.defaults.baseURL = `${baseURL}`;



axios.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers = {
        ...config.headers,
        authorization: `Bearer ${token}`,
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);


export const axiosPrivate = axios;