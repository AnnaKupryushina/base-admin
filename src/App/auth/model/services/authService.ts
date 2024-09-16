import { createAsyncThunk } from '@reduxjs/toolkit';

import { $api } from 'shared/api/api';
import { showErrorNotification } from 'shared/lib/helpers/notification';

import { authConfig } from '../../authConfig';

interface TokenResponse {
    access_token: string;
}

export const fetchToken = createAsyncThunk<TokenResponse, string>(
    'auth/fetchToken',
    async (params, { rejectWithValue }) => {
        try {
            console.log('Fetching token with params:', params);
            const response = await $api.post(`${authConfig.AUTH_SERVER_URL}/token?${params}`);
            const data: TokenResponse = response.data;

            if (!data.access_token) {
                console.error('Token not found', response.data);
                return rejectWithValue('Access token not found in response');
            }

            return data;
        } catch (error) {
            showErrorNotification(error);

            console.error('Error in fetchToken:', error);
            return rejectWithValue(error instanceof Error ? error.message : 'An error occurred');
        }
    }
);
