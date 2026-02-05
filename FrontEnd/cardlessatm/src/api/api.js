// import axios from "axios"

// const API_BASE = "http://localhost:8090/api";

// const api = axios.create({
//     baseURL:API_BASE,
//     withCredentials:false
// });


// export function getAccessToken(){
//     return localStorage.getItem("access");
// }

// export function setAccessToken(token){
//     localStorage.setItem("access",token);
//     api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
// }

// export function clearToken(){
//     localStorage.removeItem("access");
//     delete api.defaults.headers.common['Authorization'];
// }

// api.interceptors.request.use(config =>{
//     const token = getAccessToken();
//     if(token) config.headers['Authorization'] = `Bearer ${token}`;
//     return config;
// })

// api.interceptors.response.use(res =>res,err => {
//     if(err.response && err.response.status === 401){
//         clearToken();
//         window.location.href = '/login';
//     }
//     return Promise.reject(err);
// })

// export default api;

import axios from 'axios';
import { getToken } from '../utils/storage';

const api = axios.create({
  baseURL: 'http://localhost:8090/api',
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// Automatically set token if available
const token = getToken();
if (token) setAuthToken(token);

export default api;

