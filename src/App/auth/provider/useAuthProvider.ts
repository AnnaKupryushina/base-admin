import { useDispatch } from 'react-redux';
import { AppDispatch } from 'app/providers';
import { AuthProvider } from './authProvider';

export const useAuthProvider = (): AuthProvider => {
    const dispatch = useDispatch<AppDispatch>();
    return new AuthProvider(dispatch);
};
