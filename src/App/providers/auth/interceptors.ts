// import { AxiosError, AxiosRequestConfig } from "axios";
// import { Request } from "webpack-dev-server";

// import { TokenService } from "shared/api/tokenService";

// interface RequestConfig extends AxiosRequestConfig {
//     tokenExpired?: boolean;
// }

// export const requestInterceptor = async (config: RequestConfig) => {
//     const token = TokenService.get();
//     const controller = new AbortController();
//     config.signal = controller.signal;

//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     } else {
//         config.tokenExpired = true;
//         controller.abort();
//     }

//     return config;
// };

// export const responseInterceptor = (config: RequestConfig, originalRequest: Request, error: AxiosError) => {
//     if (config.tokenExpired && error.response?.status === 401) {
//         // Logout
//         // return await refetch(originalRequest); if refresh token is available
//     }

//     return Promise.reject(error);
// };

// export const refetchWithDelay = async (originalRequest: () => void) => {
//     const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

//     return delay(500).then(() => originalRequest());
// };


// export const fetchWithHeaders = async (url: string, config: RequestConfig) => {
//     const myConfig = await requestInterceptor(config);

//     if (myConfig.tokenExpired) {
//         myConfig.tokenExpired = false;

//         //return await refetch(() => fetchWithHeaders(url, myConfig)); if refresh token is available
//         return Promise.reject({ response: { status: 401 } });
//     } else {
//         const response = await fetch(url, myConfig);

//         return response;
    
//     }
// };
export {};
