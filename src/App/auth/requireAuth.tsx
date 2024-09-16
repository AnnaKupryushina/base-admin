import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { Loader } from 'shared/ui/Loader/Loader/Loader';

import { AuthProvider } from './provider/authProvider';

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const { isAuthorized, isAuthChecked } = useSelector((state: StateSchema) => state.auth);

    useEffect(() => {
        const authenticateUser = async () => {
            console.log('Checking authentication...');

            if (!isAuthChecked) {
                console.log('isAuthChecked is false, onLogin');
                try {
                    await AuthProvider.onLogin(); 
                } catch (error) {
                    console.error('Error during login:', error);
                }
            }
        };
    
        authenticateUser();
    }, [isAuthChecked]);
    
    if (!isAuthChecked || !isAuthorized) {
        return <Loader />;
    }
    
    return <>{children}</>;
};

export default RequireAuth;
