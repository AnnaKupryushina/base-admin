import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { useAuthProvider } from './provider/useAuthProvider';
import { authActions } from 'App/auth/model/slice/authSlice';

export const AuthRoute = (): any => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const authProvider = useAuthProvider();

    useEffect(() => {
        const authenticateUser = async () => {
            const queryParams = new URLSearchParams(location.search);
            const code = queryParams.get('code');
            
            if (code) {
                try {
                    await authProvider.handleAuthCode(code);
                    dispatch(authActions.setAuthState({ isAuthorized: true, isAuthChecked: true }));
                    navigate(location.pathname, { replace: true });
                } catch (error) {
                    console.error('Error fetching token:', error);
                    dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
                }
            } else {
                console.error('Authorization code not found');
            }
        };

        authenticateUser();
    }, [dispatch, location, navigate, authProvider]);

    return null;
};
