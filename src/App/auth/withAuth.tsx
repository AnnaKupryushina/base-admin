import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuthorizationUrl, fetchToken, isAuthenticated } from './authService';

const withAuth = (WrappedComponent: any) => {
    const ComponentWithAuth = (props: any) => {
        const location = useLocation();
        const navigate = useNavigate();

        useEffect(() => {
            const authenticateUser = async () => {
                const queryParams = new URLSearchParams(location.search);
                const code = queryParams.get('code');
                console.log('Authorization Code:', code);
                if (code) {
                    try {
                        const tokenData = await fetchToken(code);
                        console.log('Token data:', tokenData);
                        localStorage.setItem('access_token', tokenData.access_token);
                        navigate(location.pathname, { replace: true });
                        return; 
                    } catch (error) {
                        console.error('Error fetching token:', error);
                    }
                }
                if (!isAuthenticated()) {
                    try {
                        const authUrl = await getAuthorizationUrl();
                        if (typeof authUrl === 'string') {
                            window.location.href = authUrl;
                        }
                    } catch (error) {
                        console.error('Error getting authorization URL:', error);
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
