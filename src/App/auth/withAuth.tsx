import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuthorizationUrl, fetchToken, isAuthenticated } from './authService';


const withAuth = (WrappedComponent: React.ComponentType<any>) => {
    const ComponentWithAuth: React.FC = (props) => {
        const location = useLocation();
        const navigate = useNavigate();

        useEffect(() => {
            const authenticateUser = async () => {
                if (!isAuthenticated()) {
                    const queryParams = new URLSearchParams(location.search);
                    const code = queryParams.get('code');

                    if (!code) {
                        try {
                            const authUrl = await getAuthorizationUrl();
                            if (typeof authUrl === 'string') {
                                window.location.href = authUrl;
                            }
                        } catch (error) {
                            console.error('Ошибка получения URL авторизации:', error);
                        }
                    } else {
                        try {
                            const tokenData = await fetchToken(code);
                            localStorage.setItem('access_token', tokenData.access_token);
                            navigate(location.pathname, { replace: true });
                        } catch (error) {
                            console.error('Ошибка получения токена:', error);
                        }
                    }
                }
            };

            authenticateUser();
        }, [location, navigate]);

        return isAuthenticated() ? <WrappedComponent {...props} /> : null;
    };

    return ComponentWithAuth;
};

export default withAuth;
