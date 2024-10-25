import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Loader } from 'shared/ui/Loader';

import { fetchToken } from '../model/services/authService';
import { authActions } from '../model/slice/authSlice';
import { AuthStatus } from '../model/types/authSchema';
import { AlignedLoader } from 'shared/ui/Loader/AlignedLoader/AlignedLoader';

const AuthRoute = () => {
    const { search } = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const authotization = async () => {
            dispatch(authActions.setAuthState(AuthStatus.LOADING));
            const queryParams = new URLSearchParams(search);
            const code = queryParams.get('code');
            
            if (code) {
                await dispatch(fetchToken(code));
    
                //TODO save route to local storage and get it after authorization
                navigate('/', { replace: true });
            } else {
                setError('Authorization failed');
            }
    
        }

        authotization();
    }, [dispatch, search, navigate]);

    return !error ? <AlignedLoader /> : <div>{error}</div>;
};

export default AuthRoute;
