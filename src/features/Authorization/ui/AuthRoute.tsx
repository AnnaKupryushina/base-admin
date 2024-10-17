import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Loader } from 'shared/ui/Loader';

import { fetchToken } from '../model/services/authService';

export const AuthRoute = () => {
    const { search } = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const queryParams = new URLSearchParams(search);
        const code = queryParams.get('code');
        
        if (code) {
            dispatch(fetchToken(code));

            navigate('/', { replace: true });
        } else {
            setError('Authorization failed');
        }
    }, [dispatch, search, navigate]);

    return !error ? <Loader /> : <div>{error}</div>;
};
