import axios from 'axios';

import { TokenService } from './tokenService';  

export const $api = axios.create({
    baseURL: __API__,
    withCredentials: true,
});

$api.defaults.withCredentials = true;

$api.interceptors.request.use((config) => {
    const token = TokenService.get();

    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
}, (error) => {

    return Promise.reject(error);
});
