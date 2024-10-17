import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Loader } from 'shared/ui/Loader';

import { authActions } from './model/slice/authSlice';
import { fetchToken } from './model/services/authService';

export const AuthRoute = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const code = queryParams.get('code');
        
        if (code) {
            try {
                dispatch(fetchToken(code));

                navigate('/', { replace: true });
            } catch (error) {
                console.error('Error fetching token:', error);
                dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
            }
        } else {
            console.error('Authorization code not found');
        }
    }, [dispatch, location.search, navigate]);

    return <Loader />;
};
