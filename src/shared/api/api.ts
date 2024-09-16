import axios from 'axios';
import { TokenService } from './tokenService';  
import { USER_LOCAL_STORAGE_KEY } from 'shared/const/localstorage';

export const $api = axios.create({
    baseURL: __API__,
    withCredentials: true,
});

$api.defaults.withCredentials = true;

$api.interceptors.request.use((config) => {
    const token = TokenService.getToken();
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
