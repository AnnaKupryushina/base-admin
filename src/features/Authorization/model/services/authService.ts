import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import queryString from 'query-string';
import getPkce from 'oauth-pkce';

import { showErrorNotification } from 'shared/lib/helpers/notification';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { authConfig } from '../authConfig';
import { TokenService } from './tokenService';

const FULL_REDIRECT_URI = `${authConfig.REDIRECT_URI_HOST}/${authConfig.REDIRECT_URI_RELATIVE}`;

const getFetchParams = async (code: string) => {
    const codeVerifier = localStorage.getItem(authConfig.CODE_VERIFIER);

    if (codeVerifier) {
        const params = queryString.stringify({
            grant_type: 'authorization_code',
            client_id: authConfig.CLIENT_ID,
            code: code,
            redirect_uri: FULL_REDIRECT_URI,
            code_verifier: codeVerifier
        });
    
        return params;
    }

    return '';
};

const getLogoutUrl = (idToken: string) => {
    return `${authConfig.LOGOUT_URL}/logout?post_logout_redirect_uri=http://localhost:3000&id_token_hint=${idToken}`;
}

const getAuthorizationUrl = async (): Promise<string> => {
    return new Promise((resolve, reject) => {
        getPkce(43, (error, { verifier, challenge }) => {
            if (error) {
                reject(error);
                return;
            }

            localStorage.setItem(authConfig.CODE_VERIFIER, verifier);

            const params = queryString.stringify({
                client_id: authConfig.CLIENT_ID,
                response_type: 'code',
                scope: 'openid',
                redirect_uri: FULL_REDIRECT_URI,
                code_challenge: challenge,
                code_challenge_method: 'S256'
            });

            const authUrl = `${authConfig.AUTH_SERVER_URL}/authorize?${params}`;
            resolve(authUrl);
        });
    });
};

export const login = async () => {
    const authUrl = await getAuthorizationUrl();

    window.location.href = authUrl;

    return;
};

interface TokenResponse {
    access_token: string;
    id_token: string;
}

export const fetchToken = createAsyncThunk<TokenResponse, string>(
    'auth/fetchToken',
    async (code, { rejectWithValue }) => {
        const params = await getFetchParams(code);

        try {
            const response = await axios.post(`${authConfig.AUTH_SERVER_URL}/token?${params}`);
            const data: TokenResponse = response.data;

            if (!data.access_token) {
                return rejectWithValue('Not authorized');
            }

            return data;
        } catch (error) {
            showErrorNotification(error);

            return rejectWithValue(error instanceof Error ? error.message : 'Not authorized');
        }
    }
);

export const logout = createAsyncThunk<boolean, null, ThunkConfig<string>>(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            const idToken = TokenService.getIdToken();

            if (!idToken) {
                throw new Error('No ID token found');
            }

           const logoutUrl = getLogoutUrl(idToken);

            console.log('Redirecting to logout:', logoutUrl);

            window.location.href = logoutUrl;

            return true;
        } catch (error) {
            console.error('Logout failed:', error);
            
            return rejectWithValue(error instanceof Error ? error.message : 'Logout failed');
        }
    }
);


