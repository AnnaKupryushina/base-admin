import { clientId, redirectUri, authServerUrl } from './authConfig';
import { createAsyncThunk } from '@reduxjs/toolkit';
import queryString from 'query-string';
import { $api } from 'shared/api/api';
import { authActions } from './model/slice/authSlice';

interface TokenResponse {
    access_token: string;
}

export const fetchToken = createAsyncThunk<TokenResponse, string>(
    'auth/fetchToken',
    async (code, { dispatch, rejectWithValue }) => {
        const codeVerifier = localStorage.getItem('code_verifier');
        if (!codeVerifier) {
            return rejectWithValue('Code verifier not found in local storage');
        }

        const params = queryString.stringify({
            grant_type: 'authorization_code',
            client_id: clientId,
            code: code,
            redirect_uri: redirectUri,
            code_verifier: codeVerifier
        });

        try {
            console.log('Fetching token with params:', params);
            const response = await $api.post(`${authServerUrl}/token?${params}`);
            console.log('Token Response:', response);
            const data: TokenResponse = response.data;

            if (!data.access_token) {
                console.error('Token not found', response.data);
                return rejectWithValue('Access token not found in response');
            }

            localStorage.setItem('access_token', data.access_token);
            console.log('Access token saved:', data.access_token);
            dispatch(authActions.setAuthState({ isAuthorized: true, isAuthChecked: true }));

            return data;
        } catch (error) {
            console.error('Error in fetchToken:', error);
            return rejectWithValue(error instanceof Error ? error.message : 'An error occurred');
        }
    }
);
