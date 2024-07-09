import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuthorizationUrl, fetchToken, isAuthenticated } from './authService';


const withAuth = (WrappedComponent: React.ComponentType<any>) => {
    const ComponentWithAuth: React.FC = (props) => {
        const location = useLocation();
        const navigate = useNavigate();

        useEffect(() => {
            const authenticateUser = async () => {
                console.log('Authenticating user...');
                if (!isAuthenticated()) {
                    const queryParams = new URLSearchParams(location.search);
                    const code = queryParams.get('code');
        
                    if (!code) {
                        try {
                            const authUrl = await getAuthorizationUrl();
                            console.log('Redirecting to:', authUrl);
                            if (typeof authUrl === 'string') {
                                window.location.href = authUrl;
                            }
                        } catch (error) {
                            console.error('Error getting authorization URL:', error);
                        }
                    } else {
                        try {
                            const tokenData = await fetchToken(code);
                            console.log('Token data:', tokenData);
                            localStorage.setItem('access_token', tokenData.access_token);
                            navigate(location.pathname, { replace: true });
                        } catch (error) {
                            console.error('Error fetching token:', error);
                        }
                    }
                } else {
                    console.log('User already authenticated.');
                }
            };
        
            authenticateUser();
        }, [location, navigate]);

        return isAuthenticated() ? <WrappedComponent {...props} /> : null;
    };

    return ComponentWithAuth;
};

export default withAuth;
