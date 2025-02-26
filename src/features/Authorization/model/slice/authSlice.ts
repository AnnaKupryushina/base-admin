import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { TokenService } from '../services/tokenService';
import { AuthStatus } from '../types/authSchema';
import { fetchToken, logout } from '../services/authService';

export const authorizationSlice = createSlice({
    name: 'auth',
    initialState: AuthStatus.UNKNOWN,
    reducers: {
        setAuthState(_, action: PayloadAction<AuthStatus>) {
            return action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchToken.fulfilled, (_, action) => {
                const accessToken = action.payload.access_token;
                const idToken = action.payload.id_token;

                if (accessToken) {
                    TokenService.set(accessToken);
                    TokenService.setIdToken(idToken)

                    return AuthStatus.AUTHORIZED;
                } else {
                    return AuthStatus.LOGOUT;
                }
            })
            .addCase(fetchToken.rejected, () => AuthStatus.LOGOUT)
            .addCase(logout.fulfilled, () => {
                TokenService.remove();

                return AuthStatus.LOGOUT;
            })
            .addCase(logout.rejected, () => {
                TokenService.remove();

                return AuthStatus.LOGOUT;
            });

    }
});

export const { actions: authActions } = authorizationSlice;
export const { reducer: authReducer } = authorizationSlice;
