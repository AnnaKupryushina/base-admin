import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import queryString from 'query-string';

import { showErrorNotification } from 'shared/lib/helpers/notification';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { authConfig } from '../../authConfig';
import getPkce from 'oauth-pkce';

const FULL_REDIRECT_URI = `${authConfig.REDIRECT_URI_HOST}/${authConfig.REDIRECT_URI_RELATIVE}`;

const getFetchParams = async (code: string) => {
    const codeVerifier = localStorage.getItem(authConfig.CODE_VERIFIER);

    if (!codeVerifier) {
        throw new Error('Code verifier not found in local storage');
    }

    const params = queryString.stringify({
        grant_type: 'authorization_code',
        client_id: authConfig.CLIENT_ID,
        code: code,
        redirect_uri: FULL_REDIRECT_URI,
        code_verifier: codeVerifier
    });

    return params;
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


interface TokenResponse {
    access_token: string;
}

export const fetchToken = createAsyncThunk<TokenResponse, string>(
    'auth/fetchToken',
    async (code, { rejectWithValue }) => {
        const params = await getFetchParams(code);

        try {
            const response = await axios.post(`${authConfig.AUTH_SERVER_URL}/token?${params}`);
            const data: TokenResponse = response.data;

            if (!data.access_token) {
                return rejectWithValue('Access token not found in response');
            }

            return data;
        } catch (error) {
            showErrorNotification(error);

            return rejectWithValue(error instanceof Error ? error.message : 'An error occurred');
        }
    }
);

export const login = createAsyncThunk<void, null, ThunkConfig<string>>(
    'auth/login',
    async (_, { rejectWithValue }) => {
        try {
            const authUrl = await getAuthorizationUrl();
            window.location.href = authUrl;
        } catch (error) {
            return rejectWithValue(error instanceof Error ? error.message : 'An error occurred');
        }
    }
);

export const logout = createAsyncThunk<boolean, null, ThunkConfig<string>>(
    'auth/logout',
    async (_, { rejectWithValue, extra }) => {
        try {
            await extra.api.get('/connect/logout');

            return true;
        } catch (error) {
            return rejectWithValue(error instanceof Error ? error.message : 'An error occurred');
        }
    }
);

