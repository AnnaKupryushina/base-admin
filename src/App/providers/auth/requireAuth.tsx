import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { Loader } from 'shared/ui/Loader/Loader/Loader';
import { TokenService } from 'shared/api/tokenService';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { authActions } from './model/slice/authSlice';
import { login, logout } from './model/services/authService';

export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const dispatch = useAppDispatch();

    const { isAuthorized, isAuthChecked } = useSelector((state: StateSchema) => state.auth);

    useEffect(() => {
        const authenticateUser = async () => {
            if (!isAuthorized) {
                if (!isAuthChecked) {
                    dispatch(login()); 
                } else {
                    dispatch(logout()); 
                }
            }
        };
        
        const token = TokenService.get();
       
        if (token) {
            dispatch(authActions.setAuthState({ isAuthorized: true, isAuthChecked: true }));
        } else {
            authenticateUser();
        }
    } , [location.pathname, isAuthChecked, isAuthorized, dispatch]);

    if (!isAuthChecked || !isAuthorized) {
        return <Loader />;
    }
    
    return children;
};
