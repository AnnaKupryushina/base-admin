import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';
import { AuthStatus } from '../types/authSchema';

export const getAuthorized = (state: StateSchema) => state.auth === AuthStatus.AUTHORIZED;

export const getAuthStatus = (state: StateSchema) => state.auth;
