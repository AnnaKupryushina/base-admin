import { PropsWithChildren, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { AlignedLoader } from 'shared/ui/Loader/AlignedLoader/AlignedLoader';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { TokenService } from '../model/services/tokenService';
import { authActions } from '../model/slice/authSlice';
import { login, logout } from '../model/services/authService';
import { AuthStatus } from '../model/types/authSchema';
import { getAuthorized, getAuthStatus } from '../model/slice/selectors';

export const RequireAuth = ({ children }: PropsWithChildren) => {
    const dispatch = useAppDispatch();

    const authStatus = useSelector(getAuthStatus);
    const isAuthorized = useSelector(getAuthorized);

    useEffect(() => {
        const token = TokenService.get();
       
        if (token) {
            dispatch(authActions.setAuthState(AuthStatus.AUTHORIZED));
        } else {
            if (authStatus === AuthStatus.LOGIN || authStatus === AuthStatus.UNKNOWN) {
                dispatch(authActions.setAuthState(AuthStatus.LOADING));
                login(); 
            }
            else if (authStatus === AuthStatus.LOGOUT) {
                dispatch(logout()).then(() => {
                    dispatch(authActions.setAuthState(AuthStatus.LOGOUT));
                });
            }
        }
    }, [location.pathname, authStatus]);

    if (!isAuthorized) {
        return <AlignedLoader />;
    }
    
    return children;
};
