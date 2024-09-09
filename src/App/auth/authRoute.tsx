import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Loader } from 'shared/ui/Loader';

import { AuthProvider } from './provider/authProvider';
import { authActions } from './model/slice/authSlice';
import { authConfig } from './authConfig';

export const AuthRoute = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    useEffect(() => {
        const authenticateUser = async () => {
            const queryParams = new URLSearchParams(location.search);
            const code = queryParams.get('code');
            
            if (code) {
                try {
                    await AuthProvider.handleAuthCode(code);
                    navigate(authConfig.REDIRECT_URI_HOST, { replace: true });
                } catch (error) {
                    console.error('Error fetching token:', error);
                    dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
                }
            } else {
                console.error('Authorization code not found');
            }
        };

        authenticateUser();
    }, [dispatch, location, navigate]);

    return <Loader />;
};
