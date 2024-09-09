import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { AuthSchema } from '../types/authSchema';
import { fetchToken } from '../services/authService';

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
        builder.addCase(fetchToken.fulfilled, (state) => {
            state.isAuthorized = true;
            state.isAuthChecked = true;
        });
        builder.addCase(fetchToken.rejected, (state) => {
            state.isAuthorized = false;
            state.isAuthChecked = true;
        });
    }
});

export const { actions: authActions } = authorizationSlice;
export const { reducer: authReducer } = authorizationSlice;

