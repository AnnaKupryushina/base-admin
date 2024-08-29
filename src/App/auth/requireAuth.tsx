import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { Loader } from 'shared/ui/Loader/Loader/Loader';
import { useAuthProvider } from './provider/useAuthProvider';

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const authProvider = useAuthProvider();

    const isAuthorized = useSelector((state: StateSchema) => state.auth.isAuthorized);
    const isAuthChecked = useSelector((state: StateSchema) => state.auth.isAuthChecked);

    useEffect(() => {
        const authenticateUser = async () => {
            console.log('Checking authentication...');
            if (!isAuthChecked) {
                console.log('isAuthChecked is false, onLogin');
                try {
                    await authProvider.onLogin();
                } catch (error) {
                    console.error('Error during login:', error);
                }
            }
        };
    
        authenticateUser();
    }, [isAuthChecked, authProvider]);
    
    if (!isAuthChecked) {
        return <Loader />;
    }
    
    if (!isAuthorized) {
        return <Loader />;
    }
    
    return <>{children}</>;
};

export default RequireAuth;
