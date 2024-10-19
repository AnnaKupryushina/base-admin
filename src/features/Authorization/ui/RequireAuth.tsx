import { PropsWithChildren, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { Loader } from 'shared/ui/Loader/Loader/Loader';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { TokenService } from '../model/services/tokenService';
import { authActions } from '../model/slice/authSlice';
import { login, logout } from '../model/services/authService';

export const RequireAuth = ({ children }: PropsWithChildren) => {
    const dispatch = useAppDispatch();

    const { isAuthorized, isAuthChecked } = useSelector((state: StateSchema) => state.auth);

    useEffect(() => {
        const token = TokenService.get();
       
        if (token) {
            dispatch(authActions.setAuthState({ isAuthorized: true, isAuthChecked: true }));
        } else {
            if (!isAuthorized) {
                if (!isAuthChecked) {
                    dispatch(login()); 
                } else {
                    dispatch(logout()); 
                }
            }
        }
    } , [location.pathname, isAuthChecked, isAuthorized, dispatch]);

    if (!isAuthChecked || !isAuthorized) {
        return <Loader />;
    }
    
    return children;
};
