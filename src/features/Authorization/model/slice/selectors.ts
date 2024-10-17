import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

export const getAuthorized = (state: StateSchema) => state.auth.isAuthorized;

export const getAuthChecked = (state: StateSchema) => state.auth.isAuthChecked;
