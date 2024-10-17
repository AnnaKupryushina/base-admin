import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { TokenService } from 'shared/api/tokenService';

import { AuthSchema } from '../types/authSchema';
import { fetchToken, logout } from '../services/authService';

const initialState: AuthSchema = {
    isAuthorized: false,
    isAuthChecked: false,
};

export const authorizationSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuthState(state, action: PayloadAction<AuthSchema>) {
            state.isAuthorized = action.payload.isAuthorized;
            state.isAuthChecked = action.payload.isAuthChecked;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchToken.fulfilled, (state, action) => {
                const accessToken = action.payload.access_token;

                if (accessToken) {
                    TokenService.set(accessToken);
                } else {
                    throw new Error('Access token not found in the response');
                }

                state.isAuthorized = true;
                state.isAuthChecked = true;
            })
            .addCase(fetchToken.rejected, (state) => {
                state.isAuthorized = false;
                state.isAuthChecked = true;
            })
            .addCase(logout.fulfilled, (state) => {
                state.isAuthorized = false;
                state.isAuthChecked = false;

                TokenService.remove()
            })
            .addCase(logout.rejected, (state) => {
                state.isAuthorized = false;
                state.isAuthChecked = false;

                TokenService.remove()
            });

    }
});

export const { actions: authActions } = authorizationSlice;
export const { reducer: authReducer } = authorizationSlice;
