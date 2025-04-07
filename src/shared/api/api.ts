import axios from 'axios';

import { store } from 'app/providers/StoreProvider/ui/StoreProvider';
import { logout } from 'features/Authorization/model/services/authService';
import { TokenService } from 'features/Authorization/model/services/tokenService';  

export const $api = axios.create({
    baseURL: __API__,
    withCredentials: true,
});

$api.interceptors.request.use((config) => {
    const token = TokenService.getAccessToken();

    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
}, (error) => {

    return Promise.reject(error);
});

$api.interceptors.response.use((config) => {

    return config;
}, (error) => {
    console.log(error);
    if (error.response.status === 401 && 
        error.request.responseURL !== `${__API__}/logout`) {
        //TODO handle this error
        //console.log(401, error.request.responseURL, `${__API__}logout`);

        //store.dispatch(logout());
    }

    return Promise.reject(error);
});

